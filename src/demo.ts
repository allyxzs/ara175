import { simular, type Campanha, type Resultado } from "./marketing.ts";

/** Campanha fictícia fixa da demonstração (determinística). */
export function campanhaDemo(): Campanha {
  return {
    persona: {
      nome: "Lia, dona de confeitaria",
      dor: "vende bem no fim de semana, mas a semana é parada",
      desejo: "encomendas de bolo durante a semana toda",
    },
    mensagem: {
      promessa: "Bolo de aniversário pronto em 24h, sem você sair de casa",
      beneficio: "você encomenda pelo celular e recebe no horário da festa",
      chamada: "Peça pelo WhatsApp",
    },
    ticket_medio: 180,
    canais: [
      { nome: "Instagram", alcance: 8000, custo: 240, taxa_clique_pct: 2.4, taxa_conversao_pct: 6 },
      { nome: "WhatsApp (lista)", alcance: 900, custo: 0, taxa_clique_pct: 18, taxa_conversao_pct: 9 },
      { nome: "Google (busca)", alcance: 1500, custo: 300, taxa_clique_pct: 5, taxa_conversao_pct: 8 },
      { nome: "Parceria com salões", alcance: 600, custo: 90, taxa_clique_pct: 7, taxa_conversao_pct: 12 },
    ],
  };
}

export function resultadoDemo(): Resultado {
  return simular(campanhaDemo());
}
