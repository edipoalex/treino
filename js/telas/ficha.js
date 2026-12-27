import { E, FICHA } from "../estado.js";
import { fichasAnteriores } from "../etapas-anteriores.js";
import { nav, render } from "../navegacao.js";
import { faseAtual, minutos, proxima, totalMin, voltasDo } from "../progresso.js";
import { fmtMin, plate } from "../ui.js";
import { $, esc } from "../util.js";

export let fichaModo="completo";
export function viewFicha(){
  // etapa em consulta: a atual (ficha em uso) ou uma anterior, só para leitura (v1.60)
  const antigas = fichasAnteriores(), F = antigas.find(f=>f.etapa===nav.fichaEtapa) || FICHA, atual = F===FICHA;
  const letras = Object.keys(F.fases["1"] || Object.values(F.fases)[0]);
  nav.fichaFase ??= faseAtual(); nav.fichaLetra ??= (E.atual?.letra || proxima());
  if(!F.fases[nav.fichaFase]) nav.fichaFase = Object.keys(F.fases)[0];
  if(!F.fases[nav.fichaFase][nav.fichaLetra]) nav.fichaLetra = letras[0];
  const base = F.fases[nav.fichaFase][nav.fichaLetra];
  if(!base.express) fichaModo="completo";
  const t = {...base, itens: (fichaModo==="express" ? base.express : base.itens).filter(it=>!voltasDo(it) || voltasDo(it).length)};
  const pv = !!F.progressao, sem = pv ? F.progressao.fases_voltas : F.fases_semanas;
  const un = pv ? ["volta","voltas"] : ["sem.","sem."];
  const semTxt = a => `${pv ? un[a.length>1?1:0] : "sem."} ${a.length>1 ? `${a.slice(0,-1).join(", ")} e ${a[a.length-1]}` : a[0]}`;
  $("#view").innerHTML = `
  <h1 class="page">Ficha completa</h1>
  <p class="sub">Sequência ${letras.join(", ")}. Treino corrido, sem ligação com o dia da semana.</p>
  ${antigas.length?`<div class="fx-etapas" role="group" aria-label="Etapa">${[FICHA,...antigas].map((f,k)=>`<button data-etapa="${f.etapa}" aria-pressed="${f===F}"><b>Etapa ${f.etapa}</b><small>${k?"Anterior":"Atual"}</small></button>`).join("")}</div>`:""}
  ${atual?"":`<p class="fx-aviso" role="status"><span>Só para consulta. O treino do dia segue a etapa ${FICHA.etapa}.</span><button data-etapa="${FICHA.etapa}">Voltar</button></p>`}
  <div class="seg" role="group" aria-label="Fase">
    ${Object.keys(F.fases).map(f=>`<button data-fase="${f}" aria-pressed="${f===nav.fichaFase}">Fase ${f} (${sem[f].length>1?`${un[1]} ${sem[f][0]}–${sem[f][sem[f].length-1]}`:`${un[0]} ${sem[f][0]}`})</button>`).join("")}
  </div>
  ${base.express?`<div class="mt-3 seg" role="group" aria-label="Versão">${["completo","express"].map(m=>`<button data-fmodo="${m}" aria-pressed="${fichaModo===m}">${m==="completo"?"Completo":"Express"}</button>`).join("")}</div>`:""}
  <div class="letters" role="group" aria-label="Treino">${letras.map(l=>`<button data-l="${l}" aria-pressed="${l===nav.fichaLetra}" aria-label="Treino ${l}">${plate(l,"sm")}</button>`).join("")}</div>
  <p class="mt-2 meta"><strong class="tx-tinta">Treino ${nav.fichaLetra}:</strong> ${esc(t.foco)}</p>
  <div class="table">
    ${t.itens.map(it=>`<div class="trow"><span class="t">${esc(it.nome)}${voltasDo(it)&&voltasDo(it).length?` <span class="ml-1 chip">${semTxt(voltasDo(it))}</span>`:""}</span><span class="min">${fmtMin(minutos(it))}</span>
      <span class="m">${esc(it.prescricao)}${it.series?`. Descanso ${it.descanso}s`:""}${it.obs?`. ${esc(it.obs)}`:""}</span></div>`).join("")}
    <div class="total"><span>Tempo estimado da sessão</span><span class="min">${fmtMin(totalMin(t))}</span></div>
  </div>`;
  document.querySelectorAll("[data-etapa]").forEach(b=>b.onclick=()=>{nav.fichaEtapa=+b.dataset.etapa;render();});
  document.querySelectorAll("[data-fase]").forEach(b=>b.onclick=()=>{nav.fichaFase=b.dataset.fase;render();});
  document.querySelectorAll("[data-fmodo]").forEach(b=>b.onclick=()=>{fichaModo=b.dataset.fmodo;render();});
  document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{nav.fichaLetra=b.dataset.l;render();});
}
