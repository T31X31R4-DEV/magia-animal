import { build } from "esbuild"; import http from "node:http"; import fs from "node:fs"; import { createRequire } from "node:module";
// node retratos.mjs [lista] [--ver]  → app/static/album/*.webp   (precisa do playwright)
const S = "../app/static/", { chromium } = createRequire(process.env.PW || "/opt/node22/lib/node_modules/")("playwright");
await build({ entryPoints: ["retratos.js"], bundle: true, format: "esm", outfile: "/tmp/retratos.js" });
const srv = http.createServer((q, a) => { const c = q.url.split("?")[0]; if (c === "/") { a.setHeader("content-type", "text/html"); return a.end('<body><script type="module" src="/r.js"></script>'); } if (c === "/r.js") { a.setHeader("content-type", "text/javascript"); return a.end(fs.readFileSync("/tmp/retratos.js")); } if (c.endsWith(".js")) a.setHeader("content-type", "text/javascript"); if (c.endsWith(".bin")) a.setHeader("content-encoding", "gzip"); try { a.end(fs.readFileSync(S + c)); } catch { a.statusCode = 404; a.end(); } }).listen(0);
const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), g = await b.newPage(); g.on("console", (m) => m.type() === "error" && console.log(m.text())); g.on("pageerror", (e) => console.log("ERRO", e.message));
await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.waitForFunction("window.pronto");
const { RECEITAS } = await import("./bichos3d.js"), lista = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2].split(",") : Object.keys(RECEITAS); fs.mkdirSync(S + "album", { recursive: true });
for (const n of lista) { const u = await g.evaluate(([n, gi, mo]) => window.foto(n, gi, null, mo), [n, +(process.env.GIRO || -.62), process.env.MODO || "calmo"]); fs.writeFileSync((process.env.SAIDA || S + "album/") + n + ".webp", Buffer.from(u.split(",")[1], "base64")); }
await b.close(); srv.close();
