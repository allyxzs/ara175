import assert from "node:assert/strict";
import test from "node:test";
import { campanhaDemo, resultadoDemo } from "../src/demo.ts";
import { scoreMensagem, simular } from "../src/marketing.ts";

test("demo determinística com funil conferido", () => {
  const a = resultadoDemo();
  const b = resultadoDemo();
  assert.deepEqual(a, b);
  assert.equal(a.alcance_total, 11000);
  assert.equal(a.cliques_total, 471);
  assert.equal(a.conversoes_total, 37.14);
  assert.equal(a.receita_total, 6685.2);
  assert.equal(a.custo_total, 630);
  assert.equal(a.score_mensagem, 100);
});

test("melhor canal é o de maior ROI", () => {
  const r = resultadoDemo();
  // WhatsApp custa 0 (ROI 0 na nossa convenção); parceria rende mais.
  assert.equal(r.melhor_canal, "Parceria com salões");
});

test("score da mensagem pune promessa vaga e CTA sem verbo", () => {
  const c = campanhaDemo();
  c.mensagem = { promessa: "bolo", beneficio: "", chamada: "clique aqui" };
  assert.ok(scoreMensagem(c) < 50);
});

test("canal no prejuízo gera alerta", () => {
  const c = campanhaDemo();
  c.canais = [{ nome: "Rádio cara", alcance: 1000, custo: 5000, taxa_clique_pct: 1, taxa_conversao_pct: 5 }];
  const r = simular(c);
  assert.ok(r.alertas.some((a) => a.includes("prejuízo")));
});

test("entradas inválidas lançam erro", () => {
  const c = campanhaDemo();
  assert.throws(() => simular({ ...c, ticket_medio: 0 }));
  assert.throws(() => simular({ ...c, canais: [] }));
  assert.throws(() => simular({
    ...c,
    canais: [{ nome: "X", alcance: 10, custo: 0, taxa_clique_pct: 101, taxa_conversao_pct: 1 }],
  }));
});
