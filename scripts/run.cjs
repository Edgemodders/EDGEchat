// Starts one of EDGEchat's MCP servers, the same way on Windows, Linux and macOS.
// The plugin's entries run `node <plugin>/scripts/run.cjs <package@version> [VAR:--flag]...`:
// `node` is a real program everywhere, where `npx` is a .cmd file on Windows that only a shell can
// start (the reason for the old `cmd /c npx ...`, which Linux and macOS do not have).
//
//   VAR:--flag   pass `--flag <value of VAR>` to the server when VAR is set and not empty, so an
//                unset plugin option adds nothing (edgedeck-mcp takes its folders only as flags).
//
// How: npm's own npx installs the package into its cache (once; later starts find it at once), then
// the server's program runs as this script's direct child, with the client's stdin, stdout and
// stderr. No npx or shell stays in between, so:
// - on Windows, Node's job object ends the server the moment this script ends, however it ends;
// - on Linux and macOS the server runs in its own process group, which this script stops when the
//   client stops it (SIGTERM, SIGINT, SIGHUP) and when it exits.
// A server ends by itself when the client closes stdin; nothing here cuts a running call short.
//
// stdout is the MCP channel: this script never writes to it. Its messages go to stderr, which
// Claude Code logs. Old syntax on purpose (no ?., ??, import), so an old Node still reads the file
// and prints the version message below rather than a syntax error.
'use strict';
var childProcess = require('child_process');
var fs = require('fs');
var os = require('os');
var path = require('path');

var MIN_NODE = 20; // what every EDGE server asks for
function say(message) {
  process.stderr.write('EDGEchat run: ' + message + '\n');
}

var major = Number(process.versions.node.split('.')[0]);
if (major < MIN_NODE) {
  say('Node.js ' + MIN_NODE + ' or newer is needed; this is ' + process.version + ' at ' + process.execPath + '. Install a newer Node.js, then restart Claude Code.');
  process.exit(1);
}

var argv = process.argv.slice(2);
var pkg = argv[0];
if (!pkg) {
  say('usage: node run.cjs <package@version> [VAR:--flag]...');
  process.exit(2);
}
var serverArgs = [];
for (var i = 1; i < argv.length; i++) {
  var m = /^([A-Za-z_][A-Za-z0-9_]*):(--[A-Za-z0-9][A-Za-z0-9-]*)$/.exec(argv[i]);
  if (!m) {
    say('not VAR:--flag: ' + argv[i]);
    process.exit(2);
  }
  if (process.env[m[1]]) serverArgs.push(m[2], process.env[m[1]]);
}
var at = pkg.lastIndexOf('@');
var pkgName = at > 0 ? pkg.slice(0, at) : pkg;
var pkgVersion = at > 0 ? pkg.slice(at + 1) : '';

// npm's own npx script, run by this node: no shell, and not an older `npx` earlier on the PATH (the
// retired standalone npx package, which has no -y).
function findNpxCli() {
  var nodeDir = path.dirname(process.execPath);
  var candidates = [
    path.join(nodeDir, 'node_modules', 'npm', 'bin', 'npx-cli.js'), // Windows installer, nvm-windows, Volta, scoop
    path.join(nodeDir, '..', 'lib', 'node_modules', 'npm', 'bin', 'npx-cli.js'), // nodejs.org, nvm, NodeSource
    path.join(nodeDir, '..', 'libexec', 'lib', 'node_modules', 'npm', 'bin', 'npx-cli.js'), // Homebrew's node formula
    '/usr/share/nodejs/npm/bin/npx-cli.js', // Debian and Ubuntu's own packages
  ];
  // An npx on the PATH that is npm's (a link or a .cmd beside npm): follow it to its npx-cli.js.
  var dirs = (process.env.PATH || '').split(path.delimiter);
  for (var d = 0; d < dirs.length; d++) {
    if (!dirs[d]) continue;
    candidates.push(path.join(dirs[d], 'node_modules', 'npm', 'bin', 'npx-cli.js'));
    try {
      var real = fs.realpathSync(path.join(dirs[d], 'npx'));
      if (/npx-cli\.js$/.test(real)) candidates.push(real);
    } catch (e) {
      // no npx here
    }
  }
  for (var c = 0; c < candidates.length; c++) if (fs.existsSync(candidates[c])) return candidates[c];
  return null;
}

// Where the installed package is: remembered per package@version, else asked of npx, which installs
// it if needed and runs a command with the package's .bin folder on the PATH.
var cacheDir = process.platform === 'win32'
  ? path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'EDGEchat', 'run')
  : path.join(process.env.XDG_CACHE_HOME || path.join(os.homedir(), '.cache'), 'edgechat', 'run');
var cacheFile = path.join(cacheDir, pkg.replace(/[^A-Za-z0-9.@-]+/g, '_') + '.json');

// The published package in npx's own cache (`.../_npx/<hash>/node_modules/<name>`), with the right
// name and version: never a project's own copy (a workspace build or a dependency), which npx would
// otherwise use when it runs in that project's folder.
function isPublishedCopy(dir) {
  if (!/[\\/]_npx[\\/][^\\/]+[\\/]node_modules[\\/]/.test(dir)) return false;
  try {
    var json = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    return json.name === pkgName && (!pkgVersion || json.version === pkgVersion);
  } catch (e) {
    return false;
  }
}

function packageDirFromPath(searchPath) {
  var parts = searchPath.split(path.delimiter);
  for (var p = 0; p < parts.length; p++) {
    if (!/node_modules[\\/]\.bin[\\/]?$/.test(parts[p])) continue;
    var dir = path.join.apply(path, [parts[p], '..'].concat(pkgName.split('/')));
    if (isPublishedCopy(dir)) return dir;
  }
  return null;
}

function binOf(dir) {
  var json = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  var bin = json.bin;
  if (typeof bin === 'object' && bin) {
    var short = pkgName.split('/').pop();
    bin = bin[short] || bin[Object.keys(bin)[0]];
  }
  if (typeof bin !== 'string') return null;
  var file = path.join(dir, bin);
  return /\.(c|m)?js$/.test(file) && fs.existsSync(file) ? file : null;
}

var installFailed = false;

function resolveServer(npxCli) {
  try {
    var cached = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
    // Checked again each time: the package must still be the published one, at this version.
    if (cached.pkg === pkg && cached.dir && isPublishedCopy(cached.dir)) {
      var known = binOf(cached.dir);
      if (known) return known;
    }
  } catch (e) {
    // not remembered yet
  }
  // npx runs in a folder of its own (an empty package.json stops npm looking further up), so a
  // project's own copy of the server is never found; it installs the published package.
  var home = path.join(cacheDir, 'npx-home');
  try {
    fs.mkdirSync(home, { recursive: true });
    if (!fs.existsSync(path.join(home, 'package.json'))) fs.writeFileSync(path.join(home, 'package.json'), '{ "name": "edgechat-run", "private": true }\n');
  } catch (e) {
    home = os.tmpdir();
  }
  var r = childProcess.spawnSync(process.execPath, [npxCli, '-y', '-p', pkg, '-c', 'node -p process.env.PATH'], {
    cwd: home,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'], // npx's own output stays off the MCP channel
    windowsHide: true,
    // On Windows, outside this script's job object: a client that stops the launcher during the
    // first download does not cut npm's install short (as under the old `cmd /c npx`).
    detached: process.platform === 'win32',
  });
  if (r.status !== 0 || !r.stdout) {
    installFailed = true;
    return null;
  }
  var dir = packageDirFromPath(r.stdout.trim());
  var file = dir && binOf(dir);
  if (!file) return null;
  if (pkgVersion) {
    try {
      fs.mkdirSync(cacheDir, { recursive: true });
      fs.writeFileSync(cacheFile, JSON.stringify({ pkg: pkg, dir: dir }) + '\n');
    } catch (e) {
      // only a cache
    }
  }
  return file;
}

var npxCli = findNpxCli();
if (!npxCli) {
  say('npm was not found beside Node.js ' + process.version + ' (' + process.execPath + '). Install Node.js ' + MIN_NODE + ' or newer with npm, then restart Claude Code.');
  process.exit(1);
}
var server = resolveServer(npxCli);
var command = process.execPath;
var args;
if (server) {
  args = [server].concat(serverArgs);
} else {
  // Could not find the program: let npx run it (it stays in between, so on Windows a hard stop of
  // this script may leave the server running until it sees stdin close).
  say(installFailed
    ? 'npx could not install ' + pkg + " (see npm's lines above: often no network, a proxy, or the registry); trying once more through npx"
    : 'could not find ' + pkg + "'s program in npx's cache; starting it through npx");
  args = [npxCli, '-y', pkg].concat(serverArgs.length ? ['--'].concat(serverArgs) : []);
}

var posix = process.platform !== 'win32';
var child = childProcess.spawn(command, args, { stdio: 'inherit', detached: posix, windowsHide: true });
var stopping = false;

function stopGroup(signal) {
  if (!posix || !child.pid) return;
  try {
    process.kill(-child.pid, signal); // the server and anything it started, also after it exited itself
  } catch (e) {
    // the group is gone
  }
}

child.on('error', function (err) {
  say('could not start ' + command + ': ' + err.message);
  process.exit(1);
});
child.on('exit', function (code, signal) {
  process.exit(code !== null ? code : signal ? 1 : 0);
});
['SIGINT', 'SIGTERM', 'SIGHUP'].forEach(function (signal) {
  process.on(signal, function () {
    if (stopping) return;
    stopping = true;
    if (posix) stopGroup('SIGTERM');
    else child.kill();
    // Force within a second: a client sends SIGKILL about 2 s after its SIGTERM, and then this
    // script can no longer stop the group.
    setTimeout(function () {
      stopGroup('SIGKILL');
      process.exit(1);
    }, 1000).unref();
  });
});
process.on('exit', function () {
  stopGroup('SIGKILL');
});
