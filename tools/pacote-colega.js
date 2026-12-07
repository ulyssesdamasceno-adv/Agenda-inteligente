#!/usr/bin/env node
/*
 * Monta a cópia da agenda para um colega: a mesma página, sem o nome e a logo do dono e sem nenhum dado.
 *
 *   node tools/pacote-colega.js <pasta de saída>
 *
 * A pasta de saída não pode existir ou tem de estar vazia. Para o arquivo .zip, depois:
 *   (cd <pasta de saída> && zip -r -X "../Agenda Inteligente - pacote para colega.zip" .)
 *
 * O que entra no pacote: agenda.html com as TROCAS abaixo, a logo genérica e os textos da pasta colega/,
 * tools/prazo.js e tests/prazos.test.js. A montagem para se sobrar algo pessoal em qualquer arquivo.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const RAIZ = path.join(__dirname, "..");

/* Trocas em agenda.html. Cada trecho da esquerda tem de aparecer exatamente uma vez. */
const TROCAS = [
  ["<title>Agenda Dr. Ulysses</title>", "<title>Agenda Meu Escritório</title>"],
  ['alt="Ulysses Damasceno, Advogado"', 'alt="Meu Escritório, Advocacia"'],
  ["Os acrescentados pelo Doutor ficam", "Os acrescentados pelo usuário ficam"],
];

/* Origem no repositório e destino no pacote. agenda.html entra à parte, depois das trocas. */
const ARQUIVOS = [
  ["colega/COMO-INSTALAR.txt", "COMO-INSTALAR.txt"],
  ["colega/INSTRUCOES-DO-CLAUDE.md", "CLAUDE.md"],
  ["colega/logo.webp", "logo.webp"],
  ["tools/prazo.js", "tools/prazo.js"],
  ["tests/prazos.test.js", "tests/prazos.test.js"],
];

/* Nada disto pode aparecer nos textos do pacote: nome do dono, endereço de página, e-mail, projeto no GitHub. */
const PROIBIDO = [
  [/ulysses/i, "nome do dono"],
  [/damasceno/i, "nome do dono"],
  [/doutor/i, "tratamento do dono"],
  [/claude\.ai\/(code\/)?artifact\//i, "endereço de página"],
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, "e-mail"],
  [/github\.com\/[\w-]+/i, "projeto no GitHub"],
];

function paginaNeutra(html) {
  let saida = html;
  for (const [de, para] of TROCAS) {
    const vezes = saida.split(de).length - 1;
    if (vezes !== 1) throw new Error("Trecho esperado 1 vez em agenda.html, achado " + vezes + ": " + de);
    saida = saida.replace(de, para);
  }
  return saida;
}

/* Grupos de dados que a página usa: db.collection("grupo") e db.doc("grupo/documento"). */
function gruposDaPagina(html) {
  const grupos = new Set();
  const re = /\.(?:collection|doc)\("([a-z]+)(?:\/[a-z]+)?"\)/g;
  let m;
  while ((m = re.exec(html))) grupos.add(m[1]);
  return [...grupos].sort();
}

function conferirTexto(nome, texto) {
  for (const [re, oQue] of PROIBIDO) {
    const m = texto.match(re);
    if (m) throw new Error("Sobrou " + oQue + " em " + nome + ": " + m[0]);
  }
}

function montar(destino) {
  if (fs.existsSync(destino) && fs.readdirSync(destino).length) throw new Error("A pasta de saída tem de estar vazia: " + destino);
  const html = fs.readFileSync(path.join(RAIZ, "agenda.html"), "utf8");
  const instrucoes = fs.readFileSync(path.join(RAIZ, "colega", "INSTRUCOES-DO-CLAUDE.md"), "utf8");

  // As instruções do colega têm de citar todos os grupos que a página usa; senão ficaram para trás.
  const faltam = gruposDaPagina(html).filter((g) => !instrucoes.includes("`" + g + "`"));
  if (faltam.length) throw new Error("colega/INSTRUCOES-DO-CLAUDE.md não cita o(s) grupo(s): " + faltam.join(", "));

  const gravados = [];
  const gravar = (rel, conteudo) => {
    const alvo = path.join(destino, rel);
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.writeFileSync(alvo, conteudo);
    gravados.push(rel);
  };

  gravar("agenda.html", paginaNeutra(html));
  for (const [origem, rel] of ARQUIVOS) gravar(rel, fs.readFileSync(path.join(RAIZ, origem)));

  for (const rel of gravados) {
    if (/\.(html|md|txt|js)$/.test(rel)) conferirTexto(rel, fs.readFileSync(path.join(destino, rel), "utf8"));
  }

  // O pacote tem de funcionar sozinho: a contagem de prazos é testada dentro dele.
  execFileSync(process.execPath, [path.join(destino, "tests", "prazos.test.js")], { stdio: "pipe" });
  return gravados.sort();
}

module.exports = { montar, paginaNeutra, gruposDaPagina, TROCAS, ARQUIVOS, PROIBIDO };

if (require.main === module) {
  const destino = process.argv[2];
  if (!destino) { console.error("Uso: node tools/pacote-colega.js <pasta de saída>"); process.exit(1); }
  try {
    const lista = montar(path.resolve(destino));
    console.log("Pacote montado em " + path.resolve(destino) + ":");
    lista.forEach((f) => console.log("  " + f));
  } catch (e) {
    console.error("Não montei o pacote. " + e.message);
    process.exit(1);
  }
}
