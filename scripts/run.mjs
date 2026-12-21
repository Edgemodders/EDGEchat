// Starts one of EDGEchat's MCP servers through npx, the same way on Windows, Linux and macOS.
// The plugin's entries run `node <plugin>/scripts/run.mjs <package@version> [VAR:--flag]...`:
// `node` is a real program everywhere, where `npx` is a .cmd file on Windows that only a shell
// can start (the reason for the old `cmd /c npx ...`, which Linux and macOS do not have).
//
//   VAR:--flag   pass `--flag <value of VAR>` to the server when VAR is set and not empty, so an
//                unset plugin option adds nothing (edgedeck-mcp takes its folders only as flags).
//
// stdout is the MCP channel: this script never writes to it. The server writes stdout and stderr
// itself; stdin passes through this script (see below). Messages go to stderr, which Claude Code
// logs. When the client closes stdin, or stops this script with a signal, the server's whole
// process tree is stopped with it, so no server is left running after its session.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const MIN_NODE = 20; // what every EDGE server asks for
const say = (message) => process.stderr.write(`EDGEchat run.mjs: ${message}\n`);

const major = Number(process.versions.node.split('.')[0]);
if (major < MIN_NODE) {
  say(`Node.js ${MIN_NODE} or newer is needed; this is ${process.version} at ${process.execPath}. Install a newer Node.js, then restart Claude Code.`);
  process.exit(1);
}

const [pkg, ...extras] = process.argv.slice(2);
if (!pkg) {
  say('usage: node run.mjs <package@version> [VAR:--flag]...');
  process.exit(2);
}

const serverArgs = [];
for (const extra of extras) {
  const m = /^([A-Za-z_][A-Za-z0-9_]*):(--[A-Za-z0-9][A-Za-z0-9-]*)$/.exec(extra);
  if (!m) {
    say(`not VAR:--flag: ${extra}`);
    process.exit(2);
  }
  const value = process.env[m[1]];
  if (value) serverArgs.push(m[2], value);
}
const npxArgs = ['-y', pkg, ...(serverArgs.length ? ['--', ...serverArgs] : [])];

// npm's own npx script, started by this node: no shell, so a path with spaces or a character a
// shell treats specially stays one argument, and an older `npx` earlier on the PATH (the retired
// standalone npx package, which has no -y) is not picked up.
const nodeDir = dirname(process.execPath);
const npxCli = [
  join(nodeDir, 'node_modules', 'npm', 'bin', 'npx-cli.js'), // Windows installer, nvm-windows
  join(nodeDir, '..', 'lib', 'node_modules', 'npm', 'bin', 'npx-cli.js'), // nodejs.org, nvm, NodeSource, Homebrew
  '/usr/share/nodejs/npm/bin/npx-cli.js', // Debian and Ubuntu's own nodejs and npm packages
].find((file) => existsSync(file));

let command;
let args;
let options = { stdio: 'inherit' };
if (npxCli) {
  command = process.execPath;
  args = [npxCli, ...npxArgs];
} else if (process.platform === 'win32') {
  // No npm beside this node (a version manager's shim): npx.cmd through cmd.exe, quoted.
  const quote = (a) => (/[\s"&|<>^()]/.test(a) ? `"${a.replace(/"/g, '""')}"` : a);
  command = process.env.ComSpec || 'cmd.exe';
  args = ['/d', '/s', '/c', `"${['npx', ...npxArgs].map(quote).join(' ')}"`];
  options = { ...options, windowsVerbatimArguments: true };
} else {
  // No npm found beside this node: whatever npx the PATH gives.
  command = 'npx';
  args = npxArgs;
}

// stdin is passed on by this script, not inherited, so it sees the client close it: the MCP way to
// stop a stdio server. On POSIX the server runs in its own process group, so the whole tree (npx,
// the server, anything it started) can be stopped at once; on Windows taskkill /T does that.
options = { ...options, stdio: ['pipe', 'inherit', 'inherit'], detached: process.platform !== 'win32' };
const child = spawn(command, args, options);
let exited = false;
let taskkill = false;

function stopTree(force) {
  if (!child.pid) return;
  try {
    if (process.platform === 'win32') {
      // taskkill /T takes about 3 s to walk the tree, so it runs on its own, once, and finishes even
      // when the client kills this script meanwhile. Not after the child exited: Windows may give
      // its pid to another program.
      if (exited || taskkill) return;
      taskkill = true;
      spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true, detached: true }).unref();
    } else {
      // The whole process group, also after npx itself exited: a server under it may still run.
      process.kill(-child.pid, force ? 'SIGKILL' : 'SIGTERM');
    }
  } catch {
    // already gone
  }
}

child.on('error', (err) => {
  say(err.code === 'ENOENT' ? `${command} was not found: install Node.js ${MIN_NODE} or newer, with npm` : String(err.message));
  process.exit(1);
});
child.on('exit', (code, signal) => {
  exited = true;
  process.exit(code ?? (signal ? 1 : 0));
});
child.stdin.on('error', () => {}); // the server went away mid-write: its exit says the rest

process.stdin.pipe(child.stdin);
process.stdin.on('end', () => {
  // The client closed stdin. A server that does not exit by itself soon is stopped, then forced,
  // well before the client's own deadline: the MCP SDK waits 2 s, then kills this script. On
  // Windows that also ends npx (Node's job object), and taskkill can no longer find the server
  // under it, so taskkill must have walked the tree by then: it starts after 0.5 s (the EDGE
  // servers exit within 0.6 s of stdin closing, 2026-12-21).
  const soon = process.platform === 'win32' ? 500 : 1000;
  setTimeout(() => stopTree(false), soon).unref();
  setTimeout(() => stopTree(true), soon + 500).unref();
});
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => {
    stopTree(false);
    setTimeout(() => {
      stopTree(true);
      process.exit(1);
    }, 2000).unref();
  });
}
process.on('exit', () => stopTree(true));
