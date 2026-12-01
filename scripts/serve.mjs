import { createServer } from "node:http";
import { readFileSync, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "..");
const port = Number(process.env.PORT || 4180);
const types = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".svg":"image/svg+xml", ".png":"image/png", ".ico":"image/x-icon", ".webmanifest":"application/manifest+json" };

createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const file = resolve(root, pathname === "/" ? "index.html" : pathname.slice(1));
  if (!file.startsWith(`${root}${sep}`) || !isFile(file)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return response.end("Não encontrado.");
  }
  response.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "X-Content-Type-Options": "nosniff" });
  response.end(readFileSync(file));
}).listen(port, "127.0.0.1", () => console.log(`ClassAtrium v0.2.0 em http://127.0.0.1:${port}`));

function isFile(file) { try { return statSync(file).isFile(); } catch { return false; } }
