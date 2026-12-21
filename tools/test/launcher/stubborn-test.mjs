// Checks that scripts/run.cjs stops a server's whole tree. The fake server in ./stubborn answers
// initialize and tools/list, ignores stdin closing and SIGTERM, and starts a grandchild that sleeps.
//
//   node tools/test/launcher/stubborn-test.mjs <close|sdk|sigterm> [--node18]
//
//   close    the client closes stdin and never stops the launcher: the server stays, by design
//   sdk      as the MCP SDK's client: stdin closed, 2 s, SIGTERM (TerminateProcess on Windows), 2 s, SIGKILL
//   sigterm  SIGTERM to the launcher (TerminateProcess on Windows) without closing stdin first: the
//            fake server ignores the stdin close Node does when the launcher ends, so only the
//            launcher's own stop (the job object on Windows, the process group on POSIX) clears it
//   --node18 lower the launcher's Node floor to 18 in the test copy (WSL's distro Node)
//
// It runs a copy of the launcher, written next to this file's scratch folder, that starts the fake
// server's program directly instead of asking npx, so only the start and stop are tested.
// Exits 0 when the launcher exited and neither the server nor its grandchild is left.
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..', '..');
const how = process.argv[2];
if (!['close', 'sdk', 'sigterm'].includes(how)) {
  console.error('usage: node stubborn-test.mjs <close|sdk|sigterm> [--node18]');
  process.exit(2);
}
let launcher = readFileSync(join(root, 'scripts', 'run.cjs'), 'utf8');
const resolveLine = 'var server = resolveServer(npxCli);';
if (!launcher.includes(resolveLine)) throw new Error('run.cjs changed: no "' + resolveLine + '" line to replace');
launcher = launcher.replace(resolveLine, 'var server = ' + JSON.stringify(join(here, 'stubborn', 'bin', 'server.js')) + ';');
if (process.argv.includes('--node18')) launcher = launcher.replace('var MIN_NODE = 20;', 'var MIN_NODE = 18;');
const scratch = join(tmpdir(), 'edgechat-probe');
mkdirSync(scratch, { recursive: true });
const copy = join(scratch, 'run-stubborn-test.cjs');
writeFileSync(copy, launcher);

const child = spawn(process.execPath, [copy, 'stubborn-server@1.0.0'], { stdio: ['pipe', 'pipe', 'pipe'] });
let err = '';
let out = '';
child.stderr.on('data', (d) => (err += d));
child.stdout.on('data', (d) => (out += d));
const send = (m) => child.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
const alive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

send({ id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } });
send({ id: 2, method: 'tools/list', params: {} });
for (let i = 0; i < 120 && !out.includes('"id":2'); i++) await sleep(500);
const m = /pid (\d+), grandchild (\d+)/.exec(err);
console.log(`answered tools/list: ${out.includes('"id":2')}; server ${m?.[1]}, grandchild ${m?.[2]}`);
if (!m) {
  console.log(err);
  process.exit(1);
}
const [server, grandchild] = [Number(m[1]), Number(m[2])];
let launcherExit = null;
child.on('exit', (code, signal) => (launcherExit = `${code ?? signal}`));
const t0 = Date.now();
if (how === 'close') child.stdin.end();
else if (how === 'sdk') {
  // As the MCP SDK's client: stdin closed, 2 s, SIGTERM, 2 s, SIGKILL.
  child.stdin.end();
  await sleep(2000);
  if (launcherExit === null) child.kill('SIGTERM');
  await sleep(2000);
  if (launcherExit === null) child.kill('SIGKILL');
} else child.kill('SIGTERM');
for (let i = 0; i < 40 && launcherExit === null; i++) await sleep(250);
for (let i = 0; i < 40 && (alive(server) || alive(grandchild)); i++) await sleep(250);
console.log(`stop by ${how}: launcher exited (${launcherExit}) within ${((Date.now() - t0) / 1000).toFixed(1)} s; server alive ${alive(server)}, grandchild alive ${alive(grandchild)}`);
const failed = alive(server) || alive(grandchild) || launcherExit === null;
console.log(failed ? `RESULT: FAIL (left behind)${how === 'close' ? ', as designed for close' : ''}` : 'RESULT: PASS (tree gone)');
for (const pid of [server, grandchild]) if (alive(pid)) try { process.kill(pid, 'SIGKILL'); } catch {}
if (launcherExit === null) child.kill('SIGKILL');
process.exit(failed ? 1 : 0);
