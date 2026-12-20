import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const types = {
  ".html": "text/html; charset=utf-8", ".txt": "text/plain", ".js": "text/javascript",
  ".css": "text/css", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2",
};

// No fallback to the root index: an incorrect Pages prefix should fail the test.
createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  if (pathname.startsWith("/uvie-web/")) {
    const file = resolve(root, pathname.slice(10), pathname.endsWith("/") ? "index.html" : "");
    if (file.startsWith(root + sep)) {
      try {
        const data = await readFile(file);
        res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
        res.end(data);
        return;
      } catch { /* A missing file should return a real HTTP 404. */ }
    }
  }
  res.writeHead(404).end();
}).listen(4817, "127.0.0.1");
