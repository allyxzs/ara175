// Página do ARA 175: escuro roxo, vidro, neon rosa/roxo,
// funil e canais como herói (layout em funil, diferente do 174).
export function paginaHTML(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 175 — Marketing Essencial</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#faf5ff;
background:radial-gradient(900px 520px at 10% -10%,#4c1d95 0,transparent 60%),
radial-gradient(760px 460px at 105% 110%,#701a4d 0,transparent 55%),#14091f;min-height:100vh}
header{display:flex;align-items:center;gap:14px;padding:22px 30px;flex-wrap:wrap}
.logo{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#ec4899);
display:grid;place-items:center;font-weight:900;font-size:18px;box-shadow:0 0 30px #a855f788}
h1{font-size:26px;margin:0}h1 small{display:block;font-size:13px;color:#c4b5fd;font-weight:500}
nav{margin-left:auto;display:flex;gap:8px}
nav span{padding:8px 16px;border-radius:999px;border:1px solid #ffffff22;background:#ffffff10;backdrop-filter:blur(8px);font-size:13px}
nav span.ativo{background:linear-gradient(90deg,#a855f7,#ec4899);font-weight:700;border:0}
main{padding:6px 30px 34px;display:grid;grid-template-columns:400px 1fr;gap:18px}
@media(max-width:900px){main{grid-template-columns:1fr}}
.col{background:#ffffff0d;border:1px solid #ffffff20;border-radius:24px;padding:22px;backdrop-filter:blur(14px)}
.col h2{margin:0 0 4px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#f0abfc}
.col p.sub{margin:0 0 8px;color:#c4b5fd;font-size:13px}
label{display:block;font-size:12px;color:#c4b5fd;margin:12px 0 4px}
input{width:100%;background:#00000055;border:1px solid #ffffff26;border-radius:12px;color:#faf5ff;padding:10px 12px;font:inherit;font-size:14px}
input:focus{outline:2px solid #e879f9;border-color:transparent}
.canal{border:1px solid #ffffff1c;border-radius:16px;padding:12px;margin-top:12px;background:#00000033}
.canal b{color:#f0abfc}
.grade{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px}
button{margin-top:18px;width:100%;padding:14px;border:0;border-radius:14px;font:inherit;font-weight:800;
background:linear-gradient(90deg,#a855f7,#ec4899);color:#fff;cursor:pointer;box-shadow:0 6px 26px #a855f766}
.funil{display:grid;gap:10px;justify-items:center;margin:10px 0 20px}
.degrau{border-radius:18px;padding:16px 22px;text-align:center;border:1px solid #ffffff2a;backdrop-filter:blur(10px)}
.degrau b{font-size:40px;display:block;line-height:1.05}
.degrau span{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:#e9d5ff}
.d1{width:100%;background:linear-gradient(90deg,#7c3aed88,#a855f755)}
.d2{width:72%;background:linear-gradient(90deg,#a855f788,#d946ef55)}
.d3{width:46%;background:linear-gradient(90deg,#ec489988,#f472b655);box-shadow:0 0 34px #ec489955}
table{width:100%;border-collapse:collapse;font-size:14px}
th,td{padding:10px 8px;text-align:right;border-bottom:1px solid #ffffff1a}
th:first-child,td:first-child{text-align:left}
th{color:#c4b5fd;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.melhor{color:#f0abfc;font-weight:800}
.resumo{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px}
.metrica{background:#00000044;border:1px solid #ffffff1a;border-radius:16px;padding:12px}
.metrica b{font-size:21px;display:block}.metrica span{font-size:11px;color:#c4b5fd;text-transform:uppercase;letter-spacing:.08em}
.alerta{background:#ec48991f;border:1px solid #ec489966;border-radius:14px;padding:10px 14px;font-size:13px;margin-top:10px}
.rec{font-size:14px;color:#e9d5ff;margin:6px 0}
footer{padding:0 30px 26px;color:#8b7bb8;font-size:13px}
</style></head><body>
<header><div class="logo">175</div>
<h1>Marketing Essencial<small>público, mensagem e canais para iniciantes — tudo nesta máquina</small></h1>
<nav><span class="ativo">Funil</span><span>Persona</span><span>Canais</span></nav></header>
<main>
<section class="col"><h2>Persona + mensagem</h2><p class="sub">Quem é, qual a dor, e o que você promete?</p>
<label>Persona</label><input id="persona" value="Lia, dona de confeitaria">
<label>Dor</label><input id="dor" value="vende bem no fim de semana, mas a semana é parada">
<label>Desejo</label><input id="desejo" value="encomendas de bolo durante a semana toda">
<label>Promessa</label><input id="promessa" value="Bolo de aniversário pronto em 24h, sem você sair de casa">
<label>Benefício</label><input id="beneficio" value="você encomenda pelo celular e recebe no horário da festa">
<label>Chamada (CTA)</label><input id="chamada" value="Peça pelo WhatsApp">
<label>Ticket médio (R$)</label><input id="ticket" type="number" value="180">
<div id="canais"></div>
<button id="simular">Simular alcance por canal</button></section>
<section class="col"><h2>Funil simulado</h2><p class="sub">Alcance → cliques → conversões, somando os canais.</p>
<div class="funil">
<div class="degrau d1"><b id="f-alcance">–</b><span>alcance</span></div>
<div class="degrau d2"><b id="f-cliques">–</b><span>cliques / respostas</span></div>
<div class="degrau d3"><b id="f-conversoes">–</b><span>conversões</span></div>
</div>
<table><thead><tr><th>Canal</th><th>Conversões</th><th>Custo/conversão</th><th>Receita</th><th>ROI</th></tr></thead>
<tbody id="tabela"></tbody></table>
<div class="resumo" id="resumo"></div>
<div id="alertas"></div><div id="recs"></div></section>
</main>
<footer>ARA 175 · local e privado em 127.0.0.1:1750 · nenhum dado sai desta máquina · simulação para aprender: teste pequeno e meça o real.</footer>
<script>
const $=id=>document.getElementById(id);
const reais=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const CANAIS=[['Instagram',8000,240,2.4,6],['WhatsApp (lista)',900,0,18,9],
['Google (busca)',1500,300,5,8],['Parceria com salões',600,90,7,12]];
$('canais').innerHTML=CANAIS.map((c,i)=>
 '<div class="canal"><b>'+c[0]+'</b><div class="grade">'+
 ['alcance','custo R$','clique %','conversão %'].map((r,j)=>
 '<div><label>'+r+'</label><input id="canal-'+i+'-'+j+'" type="number" step="any" value="'+c[j+1]+'"></div>').join('')+'</div></div>').join('');
async function simular(){
  const corpo={persona:{nome:$('persona').value,dor:$('dor').value,desejo:$('desejo').value},
    mensagem:{promessa:$('promessa').value,beneficio:$('beneficio').value,chamada:$('chamada').value},
    ticket_medio:parseFloat($('ticket').value)||0,
    canais:CANAIS.map((c,i)=>({nome:c[0],
      alcance:parseFloat($('canal-'+i+'-0').value)||0,custo:parseFloat($('canal-'+i+'-1').value)||0,
      taxa_clique_pct:parseFloat($('canal-'+i+'-2').value)||0,
      taxa_conversao_pct:parseFloat($('canal-'+i+'-3').value)||0}))};
  const r=await fetch('/api/simular',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(corpo)});
  if(!r.ok){$('alertas').innerHTML='<div class="alerta">'+await r.text()+'</div>';return;}
  const d=await r.json();
  $('f-alcance').textContent=d.alcance_total.toLocaleString('pt-BR');
  $('f-cliques').textContent=d.cliques_total.toLocaleString('pt-BR');
  $('f-conversoes').textContent=d.conversoes_total.toLocaleString('pt-BR');
  $('tabela').innerHTML=d.canais.map(c=>'<tr'+(c.nome===d.melhor_canal?' class="melhor"':'')+'><td>'+c.nome+
    (c.nome===d.melhor_canal?' ★':'' )+'</td><td>'+c.conversoes+'</td><td>'+reais(c.custo_por_conversao)+
    '</td><td>'+reais(c.receita)+'</td><td>'+c.roi_pct.toFixed(0)+'%</td></tr>').join('');
  $('resumo').innerHTML=[['Receita simulada',reais(d.receita_total)],['Custo total',reais(d.custo_total)],
    ['ROI geral',d.roi_pct.toFixed(0)+'%'],['Melhor canal',d.melhor_canal],
    ['Score da mensagem',d.score_mensagem+'/100'],['Persona',d.persona]]
    .map(([n,v])=>'<div class="metrica"><b>'+v+'</b><span>'+n+'</span></div>').join('');
  $('alertas').innerHTML=d.alertas.map(a=>'<div class="alerta">⚠ '+a+'</div>').join('');
  $('recs').innerHTML=d.recomendacoes.map(x=>'<p class="rec">→ '+x+'</p>').join('');
}
$('simular').addEventListener('click',simular);simular();
</script></body></html>`;
}
