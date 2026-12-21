// Starts one of EDGEchat's MCP servers through npx, the same way on Windows, Linux and macOS.
// The plugin's entries run `node <plugin>/scripts/run.mjs <package@version> [VAR:--flag]...`:
// `node` is a real program everywhere, where `npx` is a .cmd file on Windows that only a shell
// can start (the reason for the old `cmd /c npx ...`, which Linux and macOS do not have).
//
//   VAR:--flag   pass `--flag <value of VAR>` to the server when VAR is set and not empty, so an
//                unset plugin option adds nothing (edgedeck-mcp takes its folders only as flags).
//
// stdout is the MCP channel: this script never writes to it. The server inherits stdin, stdout
// and stderr, so nothing is copied in between. Messages go to stderr, which Claude Code logs.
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

const child = spawn(command, args, options);
child.on('error', (err) => {
  say(err.code === 'ENOENT' ? `${command} was not found: install Node.js ${MIN_NODE} or newer, with npm` : String(err.message));
  process.exit(1);
});
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => child.kill(signal));
}
child.on('exit', (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
