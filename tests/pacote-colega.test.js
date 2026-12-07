/* Testes da cópia para colega. Rodar com: node tests/pacote-colega.test.js */
"use strict";
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { montar, paginaNeutra, gruposDaPagina, PROIBIDO } = require("../tools/pacote-colega.js");

const RAIZ = path.join(__dirname, "..");
const original = fs.readFileSync(path.join(RAIZ, "agenda.html"), "utf8");
const destino = fs.mkdtempSync(path.join(os.tmpdir(), "pacote-colega-"));

try {
  const lista = montar(destino);

  // O que vai no pacote, e nada além disso
  assert.deepStrictEqual(lista, ["CLAUDE.md", "COMO-INSTALAR.txt", "agenda.html", "logo.webp", "tests/prazos.test.js", "tools/prazo.js"]);

  // A página do colega é a mesma página: só mudam o título, o texto da logo e um comentário
  const neutra = fs.readFileSync(path.join(destino, "agenda.html"), "utf8");
  const a = original.split("\n"), b = neutra.split("\n");
  assert.strictEqual(a.length, b.length, "a página do colega tem de ter as mesmas linhas");
  const mudou = a.map((linha, i) => (linha === b[i] ? 0 : i + 1)).filter(Boolean);
  assert.strictEqual(mudou.length, 3, "só três linhas podem mudar; mudaram: " + mudou.join(", "));
  assert.ok(neutra.startsWith("<title>Agenda Meu Escritório</title>"));
  assert.ok(neutra.includes('alt="Meu Escritório, Advocacia"'));

  // A contagem de prazos é idêntica
  const calc = (html) => html.match(/<script id="calc">([\s\S]*?)<\/script>/)[1];
  assert.strictEqual(calc(neutra), calc(original));

  // Nada pessoal em nenhum texto do pacote
  for (const rel of lista.filter((f) => !f.endsWith(".webp"))) {
    const texto = fs.readFileSync(path.join(destino, rel), "utf8");
    for (const [re, oQue] of PROIBIDO) assert.ok(!re.test(texto), "sobrou " + oQue + " em " + rel);
  }

  // A logo do pacote é a genérica, não a do dono
  const logoPacote = fs.readFileSync(path.join(destino, "logo.webp"));
  assert.ok(logoPacote.equals(fs.readFileSync(path.join(RAIZ, "colega", "logo.webp"))));
  assert.ok(!logoPacote.equals(fs.readFileSync(path.join(RAIZ, "logo.webp"))));

  // As instruções do colega citam todos os grupos de dados que a página usa
  const instrucoes = fs.readFileSync(path.join(destino, "CLAUDE.md"), "utf8");
  const grupos = gruposDaPagina(original);
  assert.deepStrictEqual(grupos, ["agendamentos", "audiencias", "compromissos", "feriados", "notas", "prazos", "presidios", "tarefas"]);
  for (const g of grupos) assert.ok(instrucoes.includes("`" + g + "`"), "as instruções do colega não citam " + g);

  // A montagem recusa página em que um trecho esperado sumiu ou se repetiu, e pasta de saída ocupada
  assert.throws(() => paginaNeutra(original.replace("Agenda Dr. Ulysses", "Agenda")), /achado 0/);
  assert.throws(() => paginaNeutra(original + '\n<img alt="Ulysses Damasceno, Advogado">'), /achado 2/);
  assert.throws(() => montar(destino), /vazia/);

  console.log("ok: a cópia para colega sai completa, sem nada pessoal e com a mesma contagem de prazos");
} finally {
  fs.rmSync(destino, { recursive: true, force: true });
}
