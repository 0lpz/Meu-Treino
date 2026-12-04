// Monta a pasta www/ que vai dentro do app Android.
// Copia o site, troca a versão e liga as bibliotecas do Capacitor.
// Uso: node app/montar-www.mjs [numero-da-versao]
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, copyFileSync } from "node:fs";

const versao = process.argv[2] || process.env.VERSAO || "dev";
rmSync("www", { recursive: true, force: true });
mkdirSync("www/cap", { recursive: true });
cpSync("img", "www/img", { recursive: true });
cpSync("fonts", "www/fonts", { recursive: true });

const libs = [
  ["@capacitor/core/dist/capacitor.js", "capacitor.js"],
  ["@capacitor/app/dist/plugin.js", "app.js"],
  ["@capacitor/haptics/dist/plugin.js", "haptics.js"],
  ["@capacitor/local-notifications/dist/plugin.js", "local-notifications.js"],
  ["@capacitor-community/keep-awake/dist/plugin.js", "keep-awake.js"],
  ["@capacitor/share/dist/plugin.js", "share.js"],
  ["@capacitor/synapse/dist/synapse.js", "synapse.js"],
  [null, "synapse-ponte.js"],
  ["@capacitor/filesystem/dist/plugin.js", "filesystem.js"],
];
for (const [de, para] of libs) {
  if (de) copyFileSync("node_modules/" + de, "www/cap/" + para);
  /* o plugin de arquivos espera um global "synapse"; a biblioteca cria "outsystemsSynapse" */
  else writeFileSync("www/cap/" + para, "var synapse = window.outsystemsSynapse;\n");
}

let html = readFileSync("index.html", "utf8");
const tags = libs.map(([, f]) => `<script src="cap/${f}"></script>`).join("\n");
if (!html.includes("<!--CAPACITOR-->")) throw new Error("index.html sem o marcador <!--CAPACITOR-->");
if (!html.includes('const VERSAO = "dev";')) throw new Error("index.html sem a linha da VERSAO");
html = html.replace("<!--CAPACITOR-->", tags).replace('const VERSAO = "dev";', `const VERSAO = "${versao.replace(/[^0-9A-Za-z.-]/g, "")}";`);
writeFileSync("www/index.html", html);
console.log("www pronto, versão " + versao);
