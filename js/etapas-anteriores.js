/* Fichas de etapas anteriores, só para consulta na aba Ficha (v1.60).
   - Perfil "app": js/fichas-anteriores.js, gerado por scripts/aplicar-ficha.mjs a partir de fichas/etapa-NN.json.
     Carregado à parte (import dinâmico) para não atrasar a abertura; fica no cache offline como os outros módulos.
   - Perfil "planilha" (outra pessoa): só as fichas que este aparelho já recebeu da planilha dela (S.fichasGuardadas).
     As fichas do app nunca aparecem nesse perfil. */
import { FICHA, S } from "./estado.js";
import { nav, render } from "./navegacao.js";

let doApp = [];
import("./fichas-anteriores.js").then(m => { doApp = m.FICHAS_ANTERIORES; if(nav.tab==="ficha") render(); })
  .catch(e => console.warn("Fichas anteriores indisponíveis:", e));

export function fichasAnteriores(){
  const fs = S.fichaFonte==="planilha" ? Object.values(S.fichasGuardadas || {}) : doApp;
  return fs.filter(f => f.etapa < FICHA.etapa).sort((a,b) => b.etapa - a.etapa);
}
