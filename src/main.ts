import { readFileSync } from "node:fs";
import { resultadoDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { formataReais, simular, type Campanha, type Resultado } from "./marketing.ts";
import { servir } from "./servidor.ts";

const VERSAO = "1.0.0";

function imprime(r: Resultado): void {
  console.log(`Persona: ${r.persona} · score da mensagem: ${r.score_mensagem}/100`);
  console.log(`Funil: ${r.alcance_total} de alcance → ${r.cliques_total} cliques → ${r.conversoes_total} conversões`);
  for (const c of r.canais) {
    const estrela = c.nome === r.melhor_canal ? " ★" : "";
    console.log(`  ${c.nome}${estrela}: ${c.conversoes} conversões · receita ${formataReais(c.receita)} · custo/conversão ${formataReais(c.custo_por_conversao)} · ROI ${c.roi_pct.toFixed(0)}%`);
  }
  console.log(`Total: receita ${formataReais(r.receita_total)} · custo ${formataReais(r.custo_total)} · ROI ${r.roi_pct.toFixed(0)}% · melhor canal: ${r.melhor_canal}`);
  for (const a of r.alertas) console.log(`⚠ ${a}`);
  for (const rec of r.recomendacoes) console.log(`→ ${rec}`);
}

const comando = process.argv[2];
try {
  if (comando === "--version" || comando === "version") {
    console.log(`ara175 ${VERSAO}`);
  } else if (comando === "demo") {
    console.log("Demonstração determinística (campanha fictícia fixa):");
    imprime(resultadoDemo());
  } else if (comando === "simular") {
    const arquivo = process.argv[3];
    if (!arquivo) throw new Error("informe o arquivo JSON da campanha");
    imprime(simular(JSON.parse(readFileSync(arquivo, "utf-8")) as Campanha));
  } else if (comando === "grafico") {
    process.stdout.write(graficoSVG());
  } else if (comando === "serve") {
    servir();
  } else {
    console.log("ARA 175 — Marketing Essencial");
    console.log("Uso: ara175 <demo|simular ARQUIVO.json|grafico|serve|--version>");
    if (comando) process.exit(2);
  }
} catch (erro) {
  console.error(erro instanceof Error ? erro.message : String(erro));
  process.exit(1);
}
