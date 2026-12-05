// Teste automático do Meu Treino (roda no GitHub antes de gerar o APK).
// Abre o app num celular simulado, com o banco Supabase de mentira, e confere
// os fluxos principais. Uso: node testes/app.test.mjs
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const RAIZ = new URL("..", import.meta.url).pathname;
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2" };
const servidor = createServer(async (req, res) => {
  const caminho = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^\/+/, "") || "index.html";
  try { const dados = await readFile(join(RAIZ, caminho)); res.writeHead(200, { "content-type": TIPOS[extname(caminho)] || "application/octet-stream" }); res.end(dados); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => servidor.listen(0, "127.0.0.1", r));
const BASE = "http://127.0.0.1:" + servidor.address().port + "/";

let falhas = 0;
const ok = (cond, txt) => { console.log((cond ? "ok    " : "FALHOU") + "  " + txt); if (!cond) falhas++; };

const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const dia = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
const dow = (new Date().getDay() + 6) % 7;
const segPassada = iso(dia(-dow - 7)), segRetrasada = iso(dia(-dow - 14));

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const enviados = [];
// o Caio fechou o treino de hoje, seja qual for o dia (todas as séries de todos os exercícios do plano)
const TODOS = ["Agachamento","Supino reto","Remada curvada","Desenvolvimento","Rosca direta","Prancha","Levantamento terra romeno","Barra fixa (ou puxada)","Supino inclinado","Afundo","Elevação lateral","Tríceps na corda","Leg press","Supino com halteres","Remada baixa","Desenvolvimento com halteres","Panturrilha em pé","Abdominal"];
const caioHoje = Object.fromEntries(TODOS.map(n => [n, 9]));
Object.assign(caioHoje, { _feito: true, _ini: Date.now() - 5400e3, _fim: Date.now() - 3600e3, _min: 25 });
const caio = { v: 4, feitos: { [iso(dia(0))]: caioHoje }, cargas: { "Agachamento": [{ d: segPassada, kg: 35 }] }, peso: [], prot: {}, plano: null, atualizado: Date.now(), cutucou: null, notas: {}, reacoes: {} };
await ctx.route("https://ntwexkakvpmbtyvcrpqm.supabase.co/**", async r => {
  const q = r.request();
  ok(q.headers()["x-sala"] === "abcde-fghij-kmnpq-rstuv", "o banco recebe o código da dupla no cabeçalho x-sala");
  if (q.method() === "GET") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify([{ pessoa: "caio", dados: caio, atualizado: new Date().toISOString() }]) });
  enviados.push(JSON.parse(q.postData()));
  return r.fulfill({ status: 201, body: "" });
});
await ctx.route("https://api.github.com/**", r => r.fulfill({ status: 200, contentType: "application/json", body: "{}" }));
const page = await ctx.newPage();
const erros = [];
page.on("pageerror", e => erros.push(e.message));
page.on("console", m => { if (m.type() === "error") erros.push(m.text()); });

// 1. primeira vez: escolhe quem é, com o código da dupla
await page.goto(BASE);
await page.evaluate(([a, b]) => {
  localStorage.setItem("meu-treino-v3:wl", JSON.stringify({ v: 4, feitos: { [a]: { "Agachamento": 3, _sens: { "Agachamento": "facil" } }, [b]: { "Agachamento": 3 } },
    cargas: { "Agachamento": [{ d: b, kg: 27.5 }, { d: a, kg: 30 }] }, peso: [], prot: {}, plano: null, atualizado: 1 }));
  localStorage.setItem("mt-herdado", '"wl"');
}, [segPassada, segRetrasada]);
await page.reload();
ok(await page.isVisible("#v-quem"), "sem pessoa escolhida, abre a tela Quem treina");
await page.fill("#qCodigo", "abcde-fghij-kmnpq-rstuv");
await page.click(".quem-btn >> nth=0");
await page.waitForTimeout(500);
ok(await page.isVisible("#v-hoje"), "depois de escolher, abre o treino do dia");
ok((await page.textContent("#quem")) === "WL", "mostra o nome de quem usa");

// 2. segunda-feira desta semana: sugestão de carga (na última vez "sobrou")
await page.click(".dia-b >> nth=0");
await page.waitForTimeout(200);
const sug = await page.textContent(".sug");
ok(/Suba pra 32,5 kg/.test(sug || ""), "sugere subir 2,5 kg depois de um \"Sobrou\" (" + (sug || "").trim().slice(0, 40) + ")");

// 3. marca todas as séries da segunda: treino pago
const series = await page.$$(".serie");
for (const s of series) { const n = +(await s.textContent()); const ativas = await s.getAttribute("aria-pressed"); if (ativas !== "true") await s.click(); }
// cada clique marca até aquela série; garante que todas ficaram marcadas
const marcadas = await page.$$eval(".serie", bs => bs.every(b => b.getAttribute("aria-pressed") === "true"));
ok(marcadas, "todas as séries ficaram marcadas");
ok(await page.isVisible(".pago"), "aparece o Tá pago! ao fechar o treino");
ok(await page.$eval(".dia-b >> nth=0", b => !!b.querySelector(".anilha.feito")).catch(() => false) || await page.$$eval(".dia-b", bs => !!bs[0].querySelector(".anilha.feito")), "a anilha da segunda fica cheia na barra");
await page.click("#timerX").catch(() => {});

// 4. carga nova acima do recorde: selo de recorde
await page.click(".kg >> nth=0 >> button[aria-label='Aumentar carga']");
await page.waitForTimeout(100);
ok(await page.isVisible(".selo-rec >> nth=0"), "carga acima do recorde mostra o selo Recorde");

// 5. calculadora de anilhas
await page.click("text=Anilhas >> nth=0");
const anilhaTxt = await page.textContent(".anilhas-box");
ok(/De cada lado/.test(anilhaTxt), "a calculadora diz quantas anilhas vão de cada lado");

// 6. sincronização: o que foi marcado sobe pro banco
await page.waitForTimeout(2200);
const ultimo = enviados[enviados.length - 1];
ok(ultimo && ultimo.pessoa === "wl" && ultimo.sala === "abcde-fghij-kmnpq-rstuv", "envia os dados do WL pro banco com o código certo");

// 7. o parceiro pagou hoje: aviso com botão de boa
await page.goto(BASE + "#hoje"); await page.reload(); await page.waitForTimeout(800);
if (dow !== 6) ok(/Caio (correu|pagou)/.test(await page.textContent("#avisos")), "avisa que o Caio pagou o treino hoje");

// 8. todas as telas abrem sem erro
for (const v of ["cartao", "ex/Agachamento", "corpo", "dupla", "ajustes"]) {
  await page.goto(BASE + "#" + v); await page.waitForTimeout(400);
  const id = v.startsWith("ex/") ? "v-ex" : "v-" + v;
  ok(await page.isVisible("#" + id), "a tela " + v + " abre");
}
ok(/Mural da dupla/.test(await page.textContent("#v-dupla")), "a aba Dupla mostra o mural");
await page.goto(BASE + "#ex/Agachamento"); await page.waitForTimeout(300);
ok(/repetição máxima/.test(await page.textContent("#v-ex")), "a tela do exercício mostra recorde e 1RM estimado");

// 9. proteína: busca, soma, lista do dia e alimento próprio
await page.goto(BASE + "#corpo"); await page.waitForTimeout(300);
await page.fill("#protBusca", "frang");
ok(/Frango \(peito\)/.test(await page.textContent("#protLista")), "a busca de comida acha o frango");
await page.click("#protLista .chip >> text=Frango (peito)");
await page.fill("#protBusca", "");
await page.click("#protLista .chip >> text=Ovo"); await page.click("#protLista .chip >> text=Ovo");
ok(/^43/.test(await page.textContent("#protTot")), "frango + 2 ovos somam 43 g");
ok(/Ovo × 2/.test(await page.textContent("#comido")), "a lista do dia junta os ovos");
await page.click("#comido li:has-text('Ovo') button");
ok(/^37/.test(await page.textContent("#protTot")), "o botão − tira um ovo");
await page.click(".outro summary"); await page.fill("#protNome", "Marmita"); await page.fill("#protIn", "30"); await page.click("#protSalvar");
await page.click("#protTodos");
ok(/Seus alimentos/.test(await page.textContent("#protLista")) && /^67/.test(await page.textContent("#protTot")), "alimento próprio soma e entra na lista");

// 10. trocar o treino de hoje com outro dia da semana (e desfazer)
await page.goto(BASE + "#hoje"); await page.waitForTimeout(300);
const btTroca = await page.$("text=Não dá hoje? Trocar com outro dia");
if (btTroca) {
  const antes = await page.textContent("#ficha h2");
  await btTroca.click();
  await page.click(".troca-lista .chip >> nth=0"); await page.waitForTimeout(200);
  const depois = await page.textContent("#ficha h2");
  ok(depois !== antes, "a troca muda o treino de hoje (" + antes + " virou " + depois + ")");
  await page.click("text=/Desfazer a troca/"); await page.waitForTimeout(200);
  ok((await page.textContent("#ficha h2")) === antes, "desfazer a troca volta o treino de hoje");
}

// 10a. cronômetro do treino de hoje: começar, pausar, continuar, terminar
await page.goto(BASE + "#hoje"); await page.reload(); await page.waitForTimeout(400);
const btComecar = await page.$("text=/^Começar (treino|corrida)$/");
if (btComecar) {
  await btComecar.click(); await page.waitForTimeout(2200);
  const t1 = await page.textContent(".crono .crono-t");
  ok(await page.isVisible(".crono.rodando") && /^0:0[1-3]$/.test(t1), "começar liga o relógio do treino (" + t1 + ")");
  await page.click(".crono >> text=Pausar"); const tp = await page.textContent(".crono .crono-t");
  await page.waitForTimeout(1500);
  ok(await page.isVisible(".crono.pausado") && (await page.textContent(".crono .crono-t")) === tp, "pausar congela o tempo");
  await page.click(".crono >> text=Continuar"); await page.waitForTimeout(1600);
  ok((await page.textContent(".crono .crono-t")) !== tp, "continuar volta a contar");
  await page.click(".crono >> text=Terminar");
  if (await page.isVisible(".crono >> text=/Toque de novo/")) await page.click(".crono >> text=/Toque de novo/");
  await page.waitForTimeout(200);
  ok(/Tempo total/.test(await page.textContent(".crono")), "terminar fecha o tempo total");
  await page.reload(); await page.waitForTimeout(400);
  ok(/Tempo total/.test(await page.textContent(".crono")), "o tempo fica guardado depois de reabrir");
  const ret = await page.$(".crono >> text=Retomar"); if (ret) await ret.click();
  const des = await page.$("text=Feita. Toque pra desfazer"); if (des) await des.click();
}

// 10b. pular o treino de um dia (quarta) e desfazer
await page.goto(BASE + "#hoje"); await page.waitForTimeout(300);
await page.click(".dia-b >> nth=2"); await page.waitForTimeout(200);
await page.click("text=/^Pular (o treino de hoje|este treino)$/");
await page.click(".card.pular .chip >> text=Sem tempo");
await page.click("text=Pular mesmo"); await page.waitForTimeout(200);
ok(/Pulado/.test(await page.textContent("#ficha")) && /Sem tempo/.test(await page.textContent("#ficha")), "pular o treino mostra Pulado com o motivo");
ok(await page.$$eval(".dia-b", bs => !!bs[2].querySelector(".anilha.folga")), "o dia pulado fica riscado na barra");
await page.click("text=Desfazer: vou treinar"); await page.waitForTimeout(200);
ok(await page.isVisible("text=/^Pular (o treino de hoje|este treino)$/"), "desfazer o pulo volta o treino");

// 10c. a aba Dupla avisa se o parceiro está com o app antigo (os dados do Caio aqui não têm "troca")
await page.goto(BASE + "#dupla"); await page.waitForTimeout(400);
ok(/Caio ainda está com o app antigo/.test(await page.textContent("#v-dupla")), "avisa que o Caio precisa atualizar o app");

// 11. cintura no Corpo
await page.goto(BASE + "#corpo"); await page.waitForTimeout(300);
await page.fill("#cintIn", "84"); await page.click("#cintBtn"); await page.waitForTimeout(200);
ok(/84/.test(await page.textContent("#cintAtual")), "anota a cintura na aba Corpo");

// 12. planilha com o histórico e modo escuro
await page.goto(BASE + "#ajustes"); await page.waitForTimeout(300);
const [baixado] = await Promise.all([page.waitForEvent("download"), page.click("#csvBtn")]);
const csv = await readFile(await baixado.path(), "utf8");
ok(/^\uFEFFData;Dia;O quê/.test(csv) && /Agachamento;3 de 3;30;Sobrou/.test(csv) && /Corpo;.*;84;/.test(csv), "a planilha traz treinos, cargas e cintura");
await page.click("#temaBtns >> text=Escuro");
ok(await page.evaluate(() => document.documentElement.dataset.tema === "escuro" && getComputedStyle(document.body).backgroundColor === "rgb(14, 18, 24)"), "o modo escuro troca as cores");
await page.reload(); await page.waitForTimeout(300);
ok(await page.evaluate(() => document.documentElement.dataset.tema) === "escuro", "o modo escuro continua depois de reabrir");
await page.click("#temaBtns >> text=Claro");

// 13. o plano novo (a partir de segunda, 07/12): 3 treinos de 4 exercícios e 2 corridas
{
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p2 = await c2.newPage();
  await p2.clock.install({ time: new Date("2026-12-07T08:00:00") });
  await p2.goto(BASE);
  await p2.evaluate(() => { localStorage.setItem("mt-eu", '"wl"'); localStorage.setItem("meu-treino-v3:wl", JSON.stringify({ v: 4, feitos: {}, cargas: {}, peso: [], prot: {}, plano: null, atualizado: 1 })); });
  await p2.reload(); await p2.waitForTimeout(500);
  ok(/0 de 5 treinos/.test(await p2.textContent("#v-hoje")), "o plano novo tem 5 compromissos por semana");
  const dias = [];
  for (let i = 0; i < 7; i++) { await p2.click(".dia-b >> nth=" + i); await p2.waitForTimeout(150); dias.push({ t: await p2.textContent("#ficha h2"), n: await p2.$$eval("#ficha .serie", b => b.length), ex: await p2.$$eval("#ficha ol.ex > li", l => l.length) }); }
  ok(dias.slice(0, 5).map(d => d.t).join("|") === "Treino A|Corrida e caminhada|Treino B|Corrida e caminhada|Treino C", "segunda a sexta: A, corrida, B, corrida, C (" + dias.map(d => d.t).join(", ") + ")");
  ok([0, 2, 4].every(i => dias[i].ex === 4), "cada treino de academia tem 4 exercícios");
  await c2.close();
}

ok(erros.length === 0, "nenhum erro no console" + (erros.length ? ": " + erros.join(" | ") : ""));
await browser.close();
servidor.close();
console.log(falhas ? "\n" + falhas + " falha(s)" : "\nTudo certo.");
process.exit(falhas ? 1 : 0);
