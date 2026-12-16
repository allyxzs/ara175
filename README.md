<p align="center">
  <img src="assets/demo.gif" width="820" alt="Funil escuro roxo do ARA 175 enchendo de cima para baixo: 11.000 de alcance, 471 cliques e 37,14 conversões, com os canais ao lado">
</p>

<p align="center">
  <img src="assets/logo.svg" width="96" alt="Funil roxo-rosa neon sobre fundo escuro, símbolo do ARA 175">
</p>

<h1 align="center">ARA 175 — Marketing Essencial</h1>

<p align="center"><em>Público certo, mensagem clara, canal que se paga.</em></p>

<p align="center">
  <img src="assets/print.png" width="820" alt="Dashboard escuro roxo com funil de três degraus em neon rosa e cartão de vidro com os canais e suas conversões">
</p>

O **Marketing Essencial** ensina o trio básico de quem está começando
— **público, mensagem e canais** — simulando tudo **na sua máquina**:
você monta a persona (nome, dor, desejo), escreve a mensagem
(promessa, benefício e chamada) e informa os canais com alcance,
custo e taxas; ele devolve o **funil** (alcance → cliques →
conversões), custo por conversão, receita e ROI por canal, o melhor
canal e um **score de clareza da mensagem**.

É o agente **175**, da família ARA **1xx de Fundamentos &
Aprendizado**: TypeScript no Node 22+, sem nuvem, sem conta, sem
telemetria.

## A demonstração

`./bin/ara175 demo` simula a campanha fictícia fixa da "Lia, dona de
confeitaria" ([`exemplo/campanha-exemplo.json`](exemplo/campanha-exemplo.json))
e imprime sempre os mesmos valores:

| Medida | Valor |
|---|---|
| Funil | **11.000** de alcance → **471** cliques → **37,14** conversões |
| Receita simulada | **R$ 6.685,20** (ticket de R$ 180) |
| Custo total | **R$ 630,00** · ROI geral **961%** |
| Melhor canal | **Parceria com salões** (ROI 908%, custo/conversão R$ 17,86) |
| Score da mensagem | **100/100** |

<p align="center">
  <img src="assets/grafico.svg" width="820" alt="Gráfico gerado pelo próprio código com as conversões estimadas por canal">
</p>

## Como rodar

Requer Node 22.18+ (type stripping nativo, zero dependências).

```sh
./bin/ara175 demo
./bin/ara175 simular exemplo/campanha-exemplo.json
./bin/ara175 grafico > assets/grafico.svg
./bin/ara175 serve                             # http://127.0.0.1:1750
./bin/ara175 --version
make check                                     # testes + gráfico + demo
```

A página em `127.0.0.1:1750` tem persona, mensagem e canais editáveis
à esquerda e o funil em degraus de neon à direita. Nada sai da sua
máquina — o servidor escuta só em `127.0.0.1`.

## API local

| Rota | O que faz |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara175","porta":1750}` |
| `GET /api/demo` | simulação de demonstração em JSON |
| `POST /api/simular` | simula uma campanha (JSON como o do exemplo) |

## Testes

```sh
make test   # node --test tests/*.test.ts
```

Os testes cobrem o funil da demo, melhor canal, score da mensagem,
alerta de canal no prejuízo, entradas inválidas, gráfico
determinístico e o servidor (health, demo, POST e página).

## Privacidade e ressalva

Local e privado: sem rede externa, sem CDN, sem telemetria, zero
dependências. Taxas de clique e conversão são **chutes para
aprender**: comece com orçamento pequeno, meça o real por 1–2 semanas
e só então escale o canal que se pagou de verdade.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
