const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 5173);
const API_ORIGIN = process.env.API_ORIGIN || "https://universal-banking-all-services-sapi-ltsmo3.5sc6y6-2.usa-e2.cloudhub.io";
const MIME = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml"};

const server = http.createServer((req,res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
    const target = new URL(API_ORIGIN);
    const upstreamPath = url.pathname.replace(/^\/api(?=\/|$)/, "") || "/";
    const transport = target.protocol === "https:" ? require("node:https") : http;
    const proxy = transport.request({
      protocol: target.protocol,
      hostname: target.hostname,
      port: target.port || (target.protocol === "https:" ? 443 : 80),
      method: req.method,
      path: upstreamPath + url.search,
      headers: {...req.headers, host: target.host}
    }, upstream => {
      res.writeHead(upstream.statusCode || 502, upstream.headers);
      upstream.pipe(res);
    });
    proxy.on("error", error => {
      res.writeHead(502, {"content-type":"application/json; charset=utf-8"});
      res.end(JSON.stringify({error:"Cannot reach MuleSoft API",detail:error.message,apiOrigin:API_ORIGIN}));
    });
    req.pipe(proxy);
    return;
  }

  let pathname;
  try { pathname = decodeURIComponent(url.pathname); }
  catch { res.writeHead(400); res.end("Bad request"); return; }
  const requested = pathname === "/" ? "/index.html" : pathname;
  const file = path.resolve(ROOT, "." + requested);
  if (!file.startsWith(ROOT + path.sep) && file !== path.join(ROOT,"index.html")) {
    res.writeHead(403); res.end("Forbidden"); return;
  }
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404, {"content-type":"text/plain; charset=utf-8"}); res.end("Not found"); return; }
    res.writeHead(200, {"content-type":MIME[path.extname(file)] || "application/octet-stream","x-content-type-options":"nosniff"});
    res.end(data);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Universal Banking frontend: http://localhost:" + PORT);
  console.log("MuleSoft API proxy: /api -> " + API_ORIGIN);
});
