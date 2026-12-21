// node tools/test/launcher/hardkill-test.mjs scripts/run.cjs <package@version> [VAR:--flag]...
// Starts a real server through the launcher, waits for initialize, then kills the launcher at once
// WITHOUT closing stdin (the harshest client). Prints the server's pid tree before, and whether any
// of it is still running 6 s later. Scratch paths come from the environment the caller sets.
// Windows only (it reads the process table through PowerShell).
import { spawn, execFileSync } from 'node:child_process';

const [runMjs, ...rest] = process.argv.slice(2);
const child = spawn(process.execPath, [runMjs, ...rest], { stdio: ['pipe', 'pipe', 'pipe'] });
let out = '';
child.stdout.on('data', (d) => (out += d));
child.stderr.on('data', () => {});
child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } }) + '\n');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 240 && !out.includes('"id":1'); i++) await sleep(250);

// The launcher's descendants, from the process table.
const table = () => {
  const rows = execFileSync('powershell', ['-NoProfile', '-Command', 'Get-CimInstance Win32_Process | ForEach-Object { "$($_.ProcessId) $($_.ParentProcessId) $($_.Name)" }'], { encoding: 'utf8' });
  return rows.trim().split(/\r?\n/).map((l) => l.trim().split(' ')).map(([pid, ppid, name]) => ({ pid: Number(pid), ppid: Number(ppid), name }));
};
const t = table();
const tree = [];
const walk = (pid) => t.filter((p) => p.ppid === pid).forEach((p) => { tree.push(p); walk(p.pid); });
walk(child.pid);
console.log(`answered initialize: ${out.includes('"id":1')}; tree under the launcher: ${tree.map((p) => `${p.name}:${p.pid}`).join(', ')}`);
child.kill('SIGTERM'); // TerminateProcess on Windows, stdin left open
await sleep(6000);
const now = new Set(table().map((p) => p.pid));
const left = tree.filter((p) => now.has(p.pid));
console.log(left.length ? `RESULT: FAIL, still running: ${left.map((p) => `${p.name}:${p.pid}`).join(', ')}` : 'RESULT: PASS, the whole tree is gone');
for (const p of left) try { process.kill(p.pid); } catch {}
