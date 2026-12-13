// Runs a list of MCP calls against one server over stdio, with no Claude in between, and prints each
// result's text and pictures (kind, size, first bytes). The command line runs through `cmd /c`.
//   node tools/test/mcp-steps.cjs "<command line>" <steps.json>
// steps.json: [{"list": ["tool", ...]} | {"call": "tool", "args": {...}, "save": "<file for its picture>"}]
const { spawn } = require("child_process");
const fs = require("fs");
const steps = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
const server = spawn("cmd", ["/c", process.argv[2]], { env: process.env });
let buffer = "";
let id = 1;
const waiting = new Map();
const send = (m) => server.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...m }) + "\n");
const request = (method, params) => new Promise((resolve) => { const n = id++; waiting.set(n, resolve); send({ id: n, method, params }); });
server.stderr.on("data", (d) => process.stderr.write(d));
server.stdout.on("data", (d) => {
  buffer += d;
  let i;
  while ((i = buffer.indexOf("\n")) >= 0) {
    const line = buffer.slice(0, i).trim();
    buffer = buffer.slice(i + 1);
    if (!line) continue;
    const m = JSON.parse(line);
    if (m.id !== undefined && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
    else if (m.method === "roots/list") send({ id: m.id, result: { roots: [] } });
  }
});
(async () => {
  await request("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "probe", version: "0" } });
  send({ method: "notifications/initialized" });
  for (const s of steps) {
    if (s.list) {
      const r = await request("tools/list", {});
      for (const t of r.result.tools.filter((t) => s.list.includes(t.name))) console.log(t.name, JSON.stringify(t.inputSchema, null, 1).slice(0, 3000));
      continue;
    }
    const r = await request("tools/call", { name: s.call, arguments: s.args ?? {} });
    if (r.error) { console.log(`${s.call}: protocol error ${JSON.stringify(r.error)}`); continue; }
    console.log(`=== ${s.call}: isError=${!!r.result.isError}`);
    for (const c of r.result.content) {
      if (c.type === "text") console.log("text:", c.text.slice(0, 600));
      else if (c.type === "image") {
        const bytes = Buffer.from(c.data, "base64");
        console.log(`image: ${c.mimeType}, ${bytes.length} bytes, starts ${bytes.subarray(0, 8).toString("hex")}`);
        if (s.save) fs.writeFileSync(s.save, bytes);
      } else console.log(c.type);
    }
  }
  server.kill();
  process.exit(0);
})();
