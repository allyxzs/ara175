import assert from "node:assert/strict";
import test from "node:test";
import { graficoSVG } from "../src/grafico.ts";

test("gráfico determinístico com os canais da demo", () => {
  assert.equal(graficoSVG(), graficoSVG());
  assert.ok(graficoSVG().includes("Conversões por canal"));
  assert.ok(graficoSVG().includes("Instagram"));
});
