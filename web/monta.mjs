// Monta o jogo: junta os scripts, esculpe os bichos (binário compactado) e copia as fontes.   npm i && npm run monta
import { build } from "esbuild"; import { gzipSync } from "node:zlib"; import fs from "node:fs";
import { gera } from "./massa.js"; import { RECEITAS } from "./bichos3d.js"; import { empacota } from "./pacote.js";
const S = "../app/static/"; fs.mkdirSync(S + "bichos", { recursive: true });
fs.copyFileSync("espera.js", S + "espera.js");
await build({ entryPoints: { jogo: "jogo.js", escultor: "escultor.js" }, bundle: true, minify: true, format: "esm", target: "es2021", outdir: S, legalComments: "none" });
for (const p of ["500", "700", "800"]) for (const l of ["latin", "latin-ext"]) if (l === "latin") fs.copyFileSync(`node_modules/@fontsource/baloo-2/files/baloo-2-${l}-${p}-normal.woff2`, S + `baloo-${p}.woff2`);
fs.copyFileSync("node_modules/@fontsource/baloo-2/LICENSE", S + "baloo-LICENCA.txt"); fs.copyFileSync("node_modules/three/LICENSE", S + "three-LICENCA.txt");
if (!process.argv.includes("--sem-bichos")) {
  let t = 0;
  for (const [k, f] of Object.entries(RECEITAS)) { const r = f(), b = gzipSync(empacota(gera(r.massa, r.ossos, 84)), { level: 9 }); t += b.length; fs.writeFileSync(S + `bichos/${k}.bin`, b); }
  console.log("bichos:", (t / 1e6).toFixed(1), "MB");
}
