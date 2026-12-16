import assert from "node:assert/strict";
import test from "node:test";
import { campanhaDemo } from "../src/demo.ts";
import { criarServidor } from "../src/servidor.ts";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  const porta = typeof endereco === "object" && endereco ? endereco.port : 0;
  try {
    await fn(`http://127.0.0.1:${porta}`);
  } finally {
    servidor.close();
  }
}

test("health, demo e página", async () => {
  await comServidor(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json() as Record<string, unknown>;
    assert.deepEqual(health, { ok: true, agente: "ara175", porta: 1750 });
    const demo = await (await fetch(`${base}/api/demo`)).json() as Record<string, unknown>;
    assert.equal(demo.persona, "Lia, dona de confeitaria");
    const pagina = await (await fetch(`${base}/`)).text();
    assert.ok(pagina.includes("Marketing Essencial"));
  });
});

test("POST /api/simular calcula e rejeita inválido", async () => {
  await comServidor(async (base) => {
    const ok = await fetch(`${base}/api/simular`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(campanhaDemo()),
    });
    assert.equal(ok.status, 200);
    const corpo = await ok.json() as Record<string, unknown>;
    assert.equal(corpo.conversoes_total, 37.14);
    const ruim = await fetch(`${base}/api/simular`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ persona: { nome: "" } }),
    });
    assert.equal(ruim.status, 400);
  });
});
