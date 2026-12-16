import { resultadoDemo } from "./demo.ts";

/** SVG determinístico: conversões estimadas por canal na demo. */
export function graficoSVG(): string {
  const r = resultadoDemo();
  const cores = ["#c084fc", "#f472b6", "#a855f7", "#e879f9"];
  const max = Math.max(...r.canais.map((c) => c.conversoes));
  const linhas: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="820" height="360" viewBox="0 0 820 360">`,
    `<rect width="820" height="360" fill="#14091f"/>`,
    `<text x="40" y="52" font-family="sans-serif" font-size="26" font-weight="bold" fill="#faf5ff">Conversões por canal — ${r.persona}</text>`,
    `<text x="40" y="84" font-family="sans-serif" font-size="16" fill="#c4b5fd">funil simulado: ${r.alcance_total} de alcance → ${r.cliques_total} cliques → ${r.conversoes_total} conversões</text>`,
  ];
  r.canais.forEach((c, i) => {
    const y = 118 + i * 56;
    const largura = (c.conversoes / max * 460).toFixed(1);
    linhas.push(`<text x="40" y="${y + 20}" font-family="sans-serif" font-size="15" fill="#faf5ff">${c.nome}</text>`);
    linhas.push(`<rect x="240" y="${y}" width="460" height="26" rx="13" fill="#2e1a47"/>`);
    linhas.push(`<rect x="240" y="${y}" width="${largura}" height="26" rx="13" fill="${cores[i % cores.length]}"/>`);
    linhas.push(`<text x="712" y="${y + 20}" font-family="sans-serif" font-size="15" fill="#faf5ff">${c.conversoes}</text>`);
  });
  linhas.push(`<text x="40" y="348" font-family="sans-serif" font-size="13" fill="#8b7bb8">ARA 175 · Marketing Essencial — gerado pelo comando grafico</text>`);
  linhas.push(`</svg>`);
  return linhas.join("\n") + "\n";
}
