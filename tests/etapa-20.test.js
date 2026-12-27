/* v1.60: bi-set alternado, técnicas da etapa 20 (top + back-off, myo-reps, escada 3/7) e etapas anteriores na aba Ficha. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { validarNormalizada } from "../js/tecnicas.js";
import { metodoDe, parDe } from "../js/recursos.js";
import { notaPrescricao, seriesDe, tempoDaSerie, tempoDe } from "../js/series.js";
import { FICHAS_ANTERIORES } from "../js/fichas-anteriores.js";
import { FICHA_EMBUTIDA } from "../js/ficha-atual.js";

const ler = arq => fs.readFileSync(new URL(arq, import.meta.url), "utf8");
const f20 = () => JSON.parse(ler("../fichas/etapa-20.json"));
const item = (L, nome) => f20().fases["2"][L].itens.find(x => x.nome.startsWith(nome));

test("etapa 20 passa no validador, sem avisos", () => { const r = validarNormalizada(f20()); assert.deepEqual([r.erros, r.avisos], [[], []]); });

test("bi-set alternado: cada exercício aponta para o par; par quebrado é erro", () => {
  const f = f20(), its = f.fases["1"].A.itens, i = its.findIndex(x => x.nome.startsWith("Supino 30°"));
  assert.equal(parDe(its, i), i+1); assert.equal(parDe(its, i+1), i); assert.equal(parDe(its, 1), -1);
  its[i+1].series = 2; its[i+1].series_detalhe.pop();
  assert.match(validarNormalizada(f).erros.join(), /número de séries diferente/);
  its.splice(i+1, 1);
  assert.match(validarNormalizada(f).erros.join(), /sem o par logo depois/);
});

test("top + back-off: séries pesadas e leve com cargas separadas, e a redução na orientação", () => {
  const it = item("A", "Supino reto");
  assert.deepEqual(seriesDe(it).map(s => s.tag), ["pesado","pesado","pesado","leve"]);
  assert.equal(notaPrescricao(it), "Série leve com −25% da carga");
});

test("myo-reps, escada 3/7 e rest-pause só na última viram cronômetro de partes", () => {
  assert.deepEqual(tempoDe(item("A", "Crossover")).partes.map(p => p.pausa ?? p.rot), ["12–15 reps",15,"4–5 reps",15,"4–5 reps",15,"4–5 reps"]);
  assert.deepEqual(tempoDe(item("C", "Rosca direta")).partes.map(p => p.pausa ?? p.rot), ["3 reps",15,"4 reps",15,"5 reps",15,"6 reps",15,"7 reps"]);
  const fl = item("B", "Mesa ou cadeira"); assert.equal(tempoDaSerie(fl, 1), null); assert.equal(tempoDaSerie(fl, 2).partes.length, 3);
  assert.equal(metodoDe(item("A", "Elevação lateral")), "Bi-set");
  assert.equal(tempoDe(item("D", "Cadeira extensora")), null);   // "1 s de pico" é cadência
});

test("etapas anteriores: iguais às fichas/etapa-NN.json menores que a atual, e nunca no perfil da planilha", () => {
  const esperadas = fs.readdirSync(new URL("../fichas/", import.meta.url)).map(n => +n.match(/^etapa-(\d+)\.json$/)?.[1]).filter(n => n < FICHA_EMBUTIDA.etapa).sort((a,b) => b-a);
  assert.deepEqual(FICHAS_ANTERIORES.map(f => f.etapa), esperadas);
  for(const f of FICHAS_ANTERIORES) assert.deepEqual(f, JSON.parse(ler(`../fichas/etapa-${String(f.etapa).padStart(2,"0")}.json`)));
  assert.match(ler("../js/etapas-anteriores.js"), /S\.fichaFonte==="planilha" \? Object\.values\(S\.fichasGuardadas \|\| \{\}\) : doApp/);
});

test("ficha pública não traz dados pessoais", () => assert.doesNotMatch(ler("../fichas/etapa-20.json"), /\d+ anos|FC máx|sem treinar/i));
