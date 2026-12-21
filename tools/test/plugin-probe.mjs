// Starts the plugin's stdio servers as .claude-plugin/plugin.json describes them, with no shell, the
// way Claude Code does: ${CLAUDE_PLUGIN_ROOT} becomes this checkout, and each ${user_config.*} the
// value given with --set. For each server: initialize, tools/list, then one read when --read is
// given. Works the same on Windows, Linux and macOS.
//
//   node tools/test/plugin-probe.mjs [--real] [--read] [--set option=value]... [--timeout <s>] [server]...
//
// SAFE BY DEFAULT: game_path, edgedeck_library and redbridge_exe point into a scratch folder (an
// empty fake game folder, an empty library, no REDbridge), so no server reaches the real game folder
// or mod library. An empty option would not do: the servers then find the real ones themselves
// (Steam, the library's default folder, REDcode's settings). --real leaves every option empty, as a
// user with nothing set has it: only with the owner's go, and never with --read.
//
// Each server is stopped as an MCP client does it: stdin closed, then its process tree killed if it
// is still there after 8 s. With no server named, every stdio server. Prints one line per server and
// exits 0 only when every server answered tools/list (and the read, with --read), wrote nothing but
// JSON to stdout and exited when asked.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const manifest = JSON.parse(readFileSync(join(root, '.claude-plugin', 'plugin.json'), 'utf8'));

// One call per server that only reads, as docs/testing.md's probes use.
const READS = {
  redcode: ['bridge_info', {}],
  edgedeck: ['edgedeck_list', {}],
  edgemat: ['mat_library', {}],
  edgefab: ['fab_tripo', { action: 'status' }],
  edgehack: ['hack_find', { query: 'overheat' }],
  edgequest: ['quest_find', { query: 'The Rescue' }],
  edgemap: ['map_marker_kinds', {}],
};

const argv = process.argv.slice(2);
const set = {};
let read = false;
let real = false;
let timeout = 180;
const wanted = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--read') read = true;
  else if (argv[i] === '--real') real = true;
  else if (argv[i] === '--set') {
    const [k, ...v] = argv[++i].split('=');
    set[k] = v.join('=');
  } else if (argv[i] === '--timeout') timeout = Number(argv[++i]);
  else wanted.push(argv[i]);
}
if (real && read) {
  console.error('--real with --read would read the real game and library: refused');
  process.exit(2);
}
if (!real) {
  const scratch = join(tmpdir(), 'edgechat-probe');
  const defaults = {
    game_path: join(scratch, 'fake-game'),
    edgedeck_library: join(scratch, 'library'),
    redbridge_exe: join(scratch, 'no-redbridge', 'REDbridge.exe'),
  };
  for (const [k, v] of Object.entries(defaults)) {
    set[k] ??= v;
    if (k !== 'redbridge_exe') mkdirSync(set[k], { recursive: true });
  }
}

const fill = (s) =>
  s.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, root).replace(/\$\{user_config\.([a-z_]+)\}/g, (_, k) => set[k] ?? '');

function probe(name, entry) {
  return new Promise((done) => {
    const env = { ...process.env };
    for (const [k, v] of Object.entries(entry.env ?? {})) env[k] = fill(v);
    const started = Date.now();
    const child = spawn(fill(entry.command), (entry.args ?? []).map(fill), { env, stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '';
    let err = '';
    let tools = null;
    let readResult = null;
    let notJson = 0;
    let finished = false;
    let exited = false;
    const killTree = () => {
      if (exited || !child.pid) return;
      if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
      else child.kill('SIGKILL');
    };
    const finish = (verdict, detail) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      const seconds = ((Date.now() - started) / 1000).toFixed(1);
      // Stop it as a client does: close stdin and wait; kill the tree only if it stays.
      const stopStarted = Date.now();
      const report = (stopped) => {
        clearTimeout(force);
        done({ name, verdict: stopped === 'by itself' || verdict === 'fail' ? verdict : 'fail', detail: [detail, `stopped ${stopped} in ${((Date.now() - stopStarted) / 1000).toFixed(1)} s`].filter(Boolean).join('; '), seconds, tools, readResult, notJson, stderr: err.trim().split('\n').slice(-4).join(' | ') });
      };
      const force = setTimeout(() => {
        killTree();
        report('only when killed');
      }, 8000);
      if (exited) return report('by itself');
      child.once('exit', () => report('by itself'));
      child.stdin.end();
    };
    const timer = setTimeout(() => finish('fail', `no answer in ${timeout} s`), timeout * 1000);
    const send = (m) => child.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
    child.on('error', (e) => finish('fail', `could not start ${entry.command}: ${e.code ?? e.message}`));
    child.on('exit', (code) => {
      exited = true;
      finish('fail', `exited with ${code} before answering`);
    });
    child.stderr.on('data', (d) => (err += d));
    child.stdout.on('data', (d) => {
      out += d;
      let i;
      while ((i = out.indexOf('\n')) >= 0) {
        const line = out.slice(0, i).trim();
        out = out.slice(i + 1);
        if (!line) continue;
        let m;
        try {
          m = JSON.parse(line);
        } catch {
          notJson++;
          continue;
        }
        if (m.id === 1) {
          send({ method: 'notifications/initialized' });
          send({ id: 2, method: 'tools/list', params: {} });
        } else if (m.id === 2) {
          tools = m.result?.tools?.length ?? 0;
          if (!read || !READS[name]) return finish(notJson ? 'fail' : 'pass', notJson ? `${notJson} lines on stdout that are not JSON` : '');
          const [tool, args] = READS[name];
          send({ id: 3, method: 'tools/call', params: { name: tool, arguments: args } });
        } else if (m.id === 3) {
          const r = m.result ?? m.error;
          const text = (r?.content ?? []).map((c) => c.text ?? `[${c.type}]`).join(' ').replace(/\s+/g, ' ');
          readResult = `${READS[name][0]}: ${m.error || r?.isError ? 'error' : 'ok'}: ${text.slice(0, 160)}`;
          finish(notJson || m.error || r?.isError ? 'fail' : 'pass', notJson ? `${notJson} lines on stdout that are not JSON` : '');
        }
      }
    });
    send({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'plugin-probe', version: '1' } } });
  });
}

const servers = Object.entries(manifest.mcpServers).filter(([n, e]) => e.command && (wanted.length === 0 || wanted.includes(n)));
console.log(`plugin ${manifest.version}, ${process.platform}, node ${process.version}: ${servers.length} stdio servers`);
let failed = 0;
for (const [name, entry] of servers) {
  const r = await probe(name, entry);
  if (r.verdict !== 'pass') failed++;
  console.log(`${r.verdict.toUpperCase()} ${name} (${r.seconds} s): ${r.tools ?? '-'} tools${r.readResult ? `; ${r.readResult}` : ''}${r.detail ? `; ${r.detail}` : ''}`);
  if (r.verdict !== 'pass' && r.stderr) console.log(`  stderr: ${r.stderr.slice(0, 400)}`);
}
process.exit(failed ? 1 : 0);
