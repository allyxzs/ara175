import { createServer, type Server } from "node:http";
import { resultadoDemo } from "./demo.ts";
import { simular, type Campanha } from "./marketing.ts";
import { paginaHTML } from "./pagina.ts";

export const PORTA = 1750;

function json(res: import("node:http").ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

/** Servidor local: página, health, demo e simulação. */
export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(paginaHTML());
    } else if (req.method === "GET" && url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara175", porta: PORTA });
    } else if (req.method === "GET" && url === "/api/demo") {
      json(res, 200, resultadoDemo());
    } else if (req.method === "POST" && url === "/api/simular") {
      let corpo = "";
      req.on("data", (trecho) => { corpo += trecho; });
      req.on("end", () => {
        try {
          const campanha = JSON.parse(corpo) as Campanha;
          json(res, 200, simular(campanha));
        } catch (erro) {
          res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
          res.end(erro instanceof Error ? erro.message : "JSON inválido");
        }
      });
    } else {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("não encontrado");
    }
  });
}

export function servir(porta: number = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 175 em http://127.0.0.1:${porta} (só nesta máquina)`);
  });
  return servidor;
}
