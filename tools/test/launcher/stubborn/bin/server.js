#!/usr/bin/env node
// A fake MCP server for the launcher test: answers initialize and tools/list, ignores a closed stdin
// and SIGTERM, and starts a grandchild that sleeps, so only a whole-tree kill clears it.
const { spawn } = require('child_process');
const kid = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
process.stderr.write(`stubborn: pid ${process.pid}, grandchild ${kid.pid}\n`);
process.on('SIGTERM', () => process.stderr.write('stubborn: ignoring SIGTERM\n'));
let buf = '';
process.stdin.on('data', (d) => {
  buf += d;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (!line) continue;
    const m = JSON.parse(line);
    const reply = (result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: m.id, result }) + '\n');
    if (m.method === 'initialize') reply({ protocolVersion: '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'stubborn', version: '1.0.0' } });
    else if (m.method === 'tools/list') reply({ tools: [{ name: 'noop', inputSchema: { type: 'object' } }] });
  }
});
process.stdin.on('end', () => process.stderr.write('stubborn: stdin closed, staying\n'));
setInterval(() => {}, 1000);
