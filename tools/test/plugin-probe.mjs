// Starts the plugin's stdio servers as .claude-plugin/plugin.json describes them, with no shell, the
// way Claude Code does: ${CLAUDE_PLUGIN_ROOT} becomes this checkout, and each ${user_config.*} the
// value given with --set. For each server: initialize, tools/list, then one read when --read is
// given. Works the same on Windows, Linux and macOS.
//
//   node tools/test/plugin-probe.mjs [--real] [--read] [--set option=value]... [--timeout <s>] [server]...
//
// SAFE BY DEFAULT: game_path, edgedeck_library and redbridge_exe point into a scratch folder: a fake
// game folder that passes the servers' check (an empty bin/x64/Cyberpunk2077.exe), an empty library,
// and an empty REDbridge.exe that cannot start. No server then reaches the real game folder, mod
// library or REDbridge. An empty option, or a path that fails a check, would not do: the servers
// then find the real ones themselves (Steam, the library's default folder, REDcode's settings).
// --real leaves every option empty, as a user with nothing set has it: only with the owner's go,
// and never with --read.
//
// Each server is stopped as the MCP SDK's client does it: stdin closed, 2 s, SIGTERM, 2 s, SIGKILL.
// A server passes only if it exited by itself when stdin closed and left no process running (the
// processes under the launcher are noted after initialize). With no server named, every stdio
// server. Prints one line per server; exits 0 only when every server passed.
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
  // The fake game folder must pass the servers' own check (bin/x64/Cyberpunk2077.exe), and the
  // REDbridge path must exist: a path that fails a check makes a server fall back to finding the
  // real game or REDbridge itself (the review of 2026-12-21). Both files are empty, so nothing runs.
  const scratch = join(tmpdir(), 'edgechat-probe');
  for (const k of ['game_path', 'edgedeck_library', 'redbridge_exe']) {
    if (set[k] === '') {
      console.error(`--set ${k}= (empty) would let the servers find the real one: give a scratch path, or leave it out`);
      process.exit(2);
    }
  }
  set.game_path ??= join(scratch, 'fake-game');
  set.edgedeck_library ??= join(scratch, 'library');
  set.redbridge_exe ??= join(scratch, 'no-redbridge', 'REDbridge.exe');
  mkdirSync(join(set.game_path, 'bin', 'x64'), { recursive: true });
  const exe = join(set.game_path, 'bin', 'x64', 'Cyberpunk2077.exe');
  if (!existsSync(exe)) writeFileSync(exe, '');
  mkdirSync(set.edgedeck_library, { recursive: true });
  mkdirSync(dirname(set.redbridge_exe), { recursive: true });
  if (!existsSync(set.redbridge_exe)) writeFileSync(set.redbridge_exe, '');
  console.log(`scratch paths: game ${set.game_path}, library ${set.edgedeck_library}, REDbridge ${set.redbridge_exe}`);
}

// The processes under a pid, from the process table (to check later that none is left). Only those
// started after `since` (ms) count: Windows keeps a dead parent's id in ParentProcessId and reuses
// ids, so an older, unrelated program can look like a child.
function descendants(rootPid, since) {
  const now = Date.now();
  const rows = process.platform === 'win32'
    ? execFileSync('powershell', ['-NoProfile', '-Command', 'Get-CimInstance Win32_Process | ForEach-Object { "$($_.ProcessId) $($_.ParentProcessId) $([long](($_.CreationDate.ToUniversalTime() - [datetime]\'1970-01-01\').TotalMilliseconds))" }'], { encoding: 'utf8' })
    : execFileSync('ps', ['-A', '-o', 'pid=,ppid=,etimes='], { encoding: 'utf8' });
  const table = rows.trim().split(/\r?\n/).map((l) => l.trim().split(/\s+/).map(Number))
    .map(([pid, ppid, t]) => ({ pid, ppid, started: process.platform === 'win32' ? t : now - t * 1000 }))
    .filter((p) => p.started >= since - 2000); // ps counts whole seconds
  const out = [];
  const walk = (pid) => table.filter((p) => p.ppid === pid).forEach((p) => { out.push(p.pid); walk(p.pid); });
  walk(rootPid);
  return out;
}
const alive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};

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
    let tree = [];
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const finish = async (verdict, detail) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      const seconds = ((Date.now() - started) / 1000).toFixed(1);
      // Stop it as the MCP SDK's client does: close stdin, wait 2 s, SIGTERM, wait 2 s, SIGKILL.
      // Then nothing that ran under the launcher may be left.
      // A second look just before the stop, for anything the server started since initialize.
      if (child.pid && !exited) tree = [...new Set([...tree, ...descendants(child.pid, started)])];
      const stopStarted = Date.now();
      let how = 'by itself';
      child.stdin.end();
      for (let t = 0; t < 20 && !exited; t++) await sleep(100);
      if (!exited) {
        how = 'after SIGTERM';
        child.kill('SIGTERM');
        for (let t = 0; t < 20 && !exited; t++) await sleep(100);
      }
      if (!exited) {
        how = 'only after SIGKILL';
        child.kill('SIGKILL');
        for (let t = 0; t < 20 && !exited; t++) await sleep(100);
      }
      await sleep(1500);
      const left = tree.filter(alive);
      const stopNote = `stopped ${how} in ${((Date.now() - stopStarted) / 1000).toFixed(1)} s${left.length ? `; LEFT RUNNING: ${left.join(', ')}` : ', nothing left'}`;
      for (const pid of left) try { process.kill(pid, 'SIGKILL'); } catch {}
      const bad = verdict === 'fail' || how !== 'by itself' || left.length > 0;
      done({ name, verdict: bad ? 'fail' : 'pass', detail: [detail, stopNote].filter(Boolean).join('; '), seconds, tools, readResult, notJson, stderr: err.trim().split('\n').slice(-4).join(' | ') });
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
          tree = descendants(child.pid, started);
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
