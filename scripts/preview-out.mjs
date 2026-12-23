import fs from "fs";
import http from "http";
import path from "path";

const OUT_DIR = path.resolve("out");
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

function parseHeaders() {
  const headersPath = path.join(OUT_DIR, "_headers");
  if (!fs.existsSync(headersPath)) return {};
  const raw = fs.readFileSync(headersPath, "utf8");
  const headers = {};
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t === "/*") continue;
    const i = t.indexOf(":");
    if (i > 0) headers[t.slice(0, i).trim()] = t.slice(i + 1).trim();
  }
  return headers;
}

const secHeaders = parseHeaders();

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || "/").split("?")[0]);
  let filePath = path.join(
    OUT_DIR,
    reqPath === "/"
      ? "index.html"
      : reqPath.endsWith("/")
      ? path.join(reqPath, "index.html")
      : reqPath
  );

  if (!fs.existsSync(filePath) && fs.existsSync(filePath + ".html")) {
    filePath += ".html";
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    const idx = path.join(filePath, "index.html");
    if (fs.existsSync(idx)) filePath = idx;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const notFound = path.join(OUT_DIR, "404.html");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", ...secHeaders });
    if (fs.existsSync(notFound)) {
      fs.createReadStream(notFound).pipe(res);
    } else {
      res.end("404 Not Found");
    }
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    ...secHeaders,
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`RSP Wellness static out/ preview running at http://localhost:${PORT}`);
});
