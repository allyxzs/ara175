// Núcleo do ARA 175 — Marketing Essencial.
// Persona + mensagem + canais: simula o funil (alcance → cliques →
// conversões), custo por clique/conversão, receita e ROI por canal,
// e pontua a clareza da mensagem. Tudo local, zero dependências.

export interface Persona {
  nome: string;
  dor: string;
  desejo: string;
}

export interface Mensagem {
  promessa: string;
  beneficio: string;
  chamada: string; // CTA: o próximo passo pedido
}

export interface Canal {
  nome: string;
  alcance: number; // pessoas alcançadas
  custo: number; // R$ investidos no canal
  taxa_clique_pct: number; // % do alcance que clica/responde
  taxa_conversao_pct: number; // % dos cliques que compram
}

export interface Campanha {
  persona: Persona;
  mensagem: Mensagem;
  ticket_medio: number; // R$ por compra
  canais: Canal[];
}

export interface CanalCalculado extends Canal {
  cliques: number;
  conversoes: number;
  custo_por_clique: number;
  custo_por_conversao: number;
  receita: number;
  roi_pct: number;
}

export interface Resultado {
  persona: string;
  canais: CanalCalculado[];
  alcance_total: number;
  cliques_total: number;
  conversoes_total: number;
  custo_total: number;
  receita_total: number;
  roi_pct: number;
  melhor_canal: string;
  score_mensagem: number;
  alertas: string[];
  recomendacoes: string[];
}

const r2 = (v: number): number => Math.round(v * 100) / 100;

const VERBOS_CTA = ["peça", "peca", "compre", "chame", "agende", "reserve",
  "experimente", "garanta", "baixe", "assine", "venha", "fale"];

/** Pontua a mensagem 0–100: promessa curta e clara, benefício
 *  concreto, chamada com verbo de ação e persona com dor nomeada. */
export function scoreMensagem(c: Campanha): number {
  let score = 0;
  const promessa = c.mensagem.promessa.trim();
  if (promessa.length >= 12 && promessa.length <= 90) score += 30;
  else if (promessa.length > 0) score += 12;
  if (c.mensagem.beneficio.trim().length >= 12) score += 25;
  const chamada = c.mensagem.chamada.trim().toLowerCase();
  if (VERBOS_CTA.some((v) => chamada.startsWith(v))) score += 25;
  else if (chamada.length > 0) score += 10;
  if (c.persona.nome.trim() && c.persona.dor.trim().length >= 10) score += 20;
  return score;
}

export function simular(c: Campanha): Resultado {
  if (!c.persona?.nome?.trim()) throw new Error("a persona precisa de um nome");
  if (!c.mensagem?.promessa?.trim()) throw new Error("escreva a promessa da mensagem");
  if (!(c.ticket_medio > 0)) throw new Error("o ticket médio precisa ser maior que zero");
  if (!Array.isArray(c.canais) || c.canais.length === 0) {
    throw new Error("informe pelo menos um canal");
  }
  for (const canal of c.canais) {
    if (!canal.nome?.trim()) throw new Error("todo canal precisa de nome");
    if (canal.alcance < 0 || canal.custo < 0) {
      throw new Error(`canal ${canal.nome}: alcance e custo não podem ser negativos`);
    }
    if (canal.taxa_clique_pct < 0 || canal.taxa_clique_pct > 100 ||
        canal.taxa_conversao_pct < 0 || canal.taxa_conversao_pct > 100) {
      throw new Error(`canal ${canal.nome}: taxas são percentuais entre 0 e 100`);
    }
  }

  const canais: CanalCalculado[] = c.canais.map((canal) => {
    const cliques = canal.alcance * canal.taxa_clique_pct / 100;
    const conversoes = cliques * canal.taxa_conversao_pct / 100;
    const receita = conversoes * c.ticket_medio;
    return {
      ...canal,
      cliques: r2(cliques),
      conversoes: r2(conversoes),
      custo_por_clique: cliques > 0 ? r2(canal.custo / cliques) : 0,
      custo_por_conversao: conversoes > 0 ? r2(canal.custo / conversoes) : 0,
      receita: r2(receita),
      roi_pct: canal.custo > 0 ? r2((receita - canal.custo) / canal.custo * 100) : 0,
    };
  });

  const soma = (f: (x: CanalCalculado) => number): number =>
    r2(canais.reduce((acc, x) => acc + f(x), 0));
  const custoTotal = soma((x) => x.custo);
  const receitaTotal = soma((x) => x.receita);
  const melhor = [...canais].sort((a, b) => b.roi_pct - a.roi_pct)[0];
  const score = scoreMensagem(c);

  const alertas: string[] = [];
  for (const canal of canais) {
    if (canal.custo > 0 && canal.roi_pct < 0) {
      alertas.push(`${canal.nome} dá prejuízo na simulação (ROI ${canal.roi_pct.toFixed(0)}%): reduza o custo ou melhore a conversão antes de escalar`);
    }
    if (canal.alcance > 0 && canal.taxa_clique_pct < 0.5) {
      alertas.push(`${canal.nome} tem clique muito baixo (${canal.taxa_clique_pct}%): a mensagem pode não estar falando com a persona`);
    }
  }
  if (score < 60) {
    alertas.push("mensagem fraca: promessa curta, benefício concreto e chamada com verbo de ação sobem o score");
  }

  const recomendacoes: string[] = [
    `comece pelo canal de melhor retorno simulado (${melhor.nome}) com orçamento pequeno de teste`,
    "meça cliques e conversões reais por 1–2 semanas e compare com a simulação",
    "fale com 5 pessoas da persona e repita a promessa: se elas não entenderem de primeira, simplifique",
  ];

  return {
    persona: c.persona.nome,
    canais,
    alcance_total: soma((x) => x.alcance),
    cliques_total: soma((x) => x.cliques),
    conversoes_total: soma((x) => x.conversoes),
    custo_total: custoTotal,
    receita_total: receitaTotal,
    roi_pct: custoTotal > 0 ? r2((receitaTotal - custoTotal) / custoTotal * 100) : 0,
    melhor_canal: melhor.nome,
    score_mensagem: score,
    alertas,
    recomendacoes,
  };
}

export function formataReais(v: number): string {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
