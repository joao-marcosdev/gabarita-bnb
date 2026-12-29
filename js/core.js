// Regras do site, sem tela e sem armazenamento: correção, revisão, simulado, estatísticas e busca.
(function (raiz, fabrica) {
  const api = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.Core = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- datas e tempo ----------
  const dois = n => String(n).padStart(2, '0');
  const escreveDia = d => `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
  const partes = dia => dia.split('-').map(Number);
  const dia = t => escreveDia(new Date(t));
  const somaDias = (d, n) => { const [a, m, x] = partes(d); return escreveDia(new Date(a, m - 1, x + n)); };
  const difDias = (a, b) => { const u = d => { const [y, m, x] = partes(d); return Date.UTC(y, m - 1, x); }; return Math.round((u(b) - u(a)) / 86400000); };

  function formatarTempo(seg) {
    seg = Math.round(seg);
    if (seg < 60) return `${seg} s`;
    const min = Math.floor(seg / 60);
    if (min < 60) return `${min} min`;
    return `${Math.floor(min / 60)} h ${dois(min % 60)} min`;
  }
  function relogio(seg) {
    seg = Math.max(0, Math.round(seg));
    return `${Math.floor(seg / 3600)}:${dois(Math.floor(seg / 60) % 60)}:${dois(seg % 60)}`;
  }

  // ---------- sorteio ----------
  function sorteador(semente) {
    let a = semente >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function embaralhar(lista, sorteio) {
    const r = lista.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(sorteio() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }

  // ---------- correção ----------
  function corrigir(prova, respostas) {
    const ce = prova.tipo === 'certoErrado';
    const erradas = [];
    const secoes = prova.secoes.map(s => {
      const r = { id: s.id, nome: s.nome, peso: s.peso, total: s.ate - s.de + 1, acertos: 0, erros: 0, brancos: 0, anuladas: 0, pontos: 0 };
      for (let n = s.de; n <= s.ate; n++) {
        const certa = prova.gabarito[n - 1], dada = respostas[n - 1];
        if (certa === '*') { r.anuladas++; r.acertos++; r.pontos += s.peso; }
        else if (!dada) r.brancos++;
        else if (dada === certa) { r.acertos++; r.pontos += s.peso; }
        else { r.erros++; erradas.push(n); if (ce) r.pontos -= s.peso; }
      }
      r.maximo = r.total * s.peso;
      return r;
    });
    const soma = (campo, lista = secoes) => lista.reduce((t, s) => t + s[campo], 0);
    const motivos = [];
    for (const regra of prova.regras || []) {
      const grupo = secoes.filter(s => regra.secoes.includes(s.id));
      const nome = regra.nome || grupo.map(s => s.nome).join(' e ');
      if (regra.tipo === 'acertos' || regra.tipo === 'pontos') {
        const feito = soma(regra.tipo, grupo);
        if (feito < regra.min) motivos.push(`${nome}: ${feito} ${Math.abs(feito) === 1 ? regra.tipo.slice(0, -1) : regra.tipo}, e o mínimo é ${regra.min}.`);
      }
      if (regra.tipo === 'naoZerar') grupo.filter(s => s.pontos <= 0).forEach(s => motivos.push(`${s.nome}: nota zero elimina.`));
    }
    return {
      secoes, erradas, motivos, aprovado: motivos.length === 0,
      pontos: soma('pontos'), maximo: soma('maximo'), acertos: soma('acertos'), erros: soma('erros'), brancos: soma('brancos')
    };
  }

  // ---------- revisão espaçada ----------
  // Errou: volta hoje. Depois, 1, 3 e 7 dias após cada acerto em dia. Quatro acertos em dia: sai da fila.
  const INTERVALOS = [0, 1, 3, 7];
  const porTempo = (a, b) => a.t - b.t || (a.q < b.q ? -1 : a.q > b.q ? 1 : 0);

  function filaRevisao(hist) {
    const fila = {};
    for (const h of hist.slice().sort(porTempo)) {
      const d = dia(h.t), f = fila[h.q];
      if (!h.c) fila[h.q] = { erros: (f ? f.erros : 0) + 1, seguidas: 0, vence: d, dominada: false, ultimo: h.t, te: h.te, r: h.r };
      else if (f && !f.dominada && d >= f.vence) {
        f.seguidas++; f.ultimo = h.t;
        if (f.seguidas >= INTERVALOS.length) f.dominada = true;
        else f.vence = somaDias(d, INTERVALOS[f.seguidas]);
      }
    }
    return fila;
  }
  function paraRevisar(hist, hoje) {
    const fila = filaRevisao(hist);
    return Object.keys(fila).filter(q => !fila[q].dominada && fila[q].vence <= hoje)
      .sort((a, b) => (fila[a].vence < fila[b].vence ? -1 : fila[a].vence > fila[b].vence ? 1 : fila[a].ultimo - fila[b].ultimo));
  }

  // ---------- montagem do simulado ----------
  function repartir(n, grupos) {
    // Divide n entre os grupos na proporção do tamanho de cada um (maiores restos).
    const total = grupos.reduce((s, g) => s + g.length, 0);
    const cotas = grupos.map((g, i) => { const v = total ? n * g.length / total : 0; return { i, q: Math.min(g.length, Math.floor(v)), resto: v - Math.floor(v) }; });
    let falta = Math.min(n, total) - cotas.reduce((s, c) => s + c.q, 0);
    const ordem = cotas.slice().sort((a, b) => b.resto - a.resto || a.i - b.i);
    while (falta > 0) for (const c of ordem) if (falta > 0 && c.q < grupos[c.i].length) { c.q++; falta--; }
    return cotas.map(c => c.q);
  }

  function montarSimulado({ questoes, temas, formato, hist, sorteio }) {
    const area = Object.fromEntries(temas.map(t => [t.id, t.area]));
    const vista = {};
    for (const h of hist) vista[h.q] = Math.max(vista[h.q] || 0, h.t);
    const usadas = new Set();
    const agrupar = (lista, chave) => { const m = new Map(); for (const q of lista) { const k = chave(q); if (!m.has(k)) m.set(k, []); m.get(k).push(q); } return [...m.values()]; };
    const menosVistas = lista => embaralhar(lista, sorteio).sort((a, b) => (vista[a.id] || 0) - (vista[b.id] || 0));
    const porAssunto = (lista, n) => {
      const grupos = embaralhar(agrupar(lista, q => q.t), sorteio);
      const cotas = repartir(n, grupos);
      return grupos.flatMap((g, i) => menosVistas(g).slice(0, cotas[i]));
    };

    const ids = [], secoes = [];
    for (const s of formato.secoes) {
      const candidatas = questoes.filter(q => !usadas.has(q.id) && (s.temas.includes(q.t) || s.temas.includes(area[q.t])));
      const comTexto = agrupar(candidatas.filter(q => q.x), q => q.x), soltas = candidatas.filter(q => !q.x);
      const escolhidas = [];
      if (comTexto.length) {
        // Cerca de três quartos da seção sai de textos longos, com até 8 questões por texto.
        const alvo = Math.max(Math.round(s.n * 0.75), s.n - soltas.length);
        const jaVistas = g => g.filter(q => vista[q.id]).length / g.length;
        const textos = embaralhar(comTexto, sorteio).sort((a, b) => jaVistas(a) - jaVistas(b));
        let falta = Math.min(alvo, s.n), restantes = Math.min(textos.length, Math.ceil(falta / 8));
        for (const g of textos) {
          if (falta <= 0) break;
          const n = Math.min(g.length, restantes > 0 ? Math.ceil(falta / restantes) : falta);
          const pegas = new Set(menosVistas(g).slice(0, n).map(q => q.id));
          escolhidas.push(...g.filter(q => pegas.has(q.id)));
          falta -= n; restantes--;
        }
      }
      escolhidas.push(...embaralhar(porAssunto(soltas, s.n - escolhidas.length), sorteio));
      escolhidas.forEach(q => usadas.add(q.id));
      secoes.push({ id: s.id, nome: s.nome, peso: s.peso, de: ids.length + 1, ate: ids.length + escolhidas.length });
      ids.push(...escolhidas.map(q => q.id));
    }
    return { ids, secoes };
  }

  // ---------- estatísticas ----------
  function estatisticas(perfil, { hoje, temas, dias = 14 }) {
    const area = Object.fromEntries(temas.map(t => [t.id, t.area]));
    const corte = perfil.zeradoEm || 0, diaCorte = corte ? dia(corte) : '';
    const hist = perfil.hist.filter(h => h.t >= corte);
    const porArea = {}, porTema = {}, porDia = {}, porModo = {}, tempoDia = {};
    const soma = (mapa, k, c) => { const x = mapa[k] || (mapa[k] = { certas: 0, erradas: 0 }); c ? x.certas++ : x.erradas++; };
    for (const h of hist) {
      if (h.te) { soma(porTema, h.te, h.c); if (area[h.te]) soma(porArea, area[h.te], h.c); }
      soma(porDia, dia(h.t), h.c);
    }
    let total = 0;
    for (const [d, aparelhos] of Object.entries(perfil.tempo || {})) {
      if (d < diaCorte) continue;
      for (const modos of Object.values(aparelhos)) for (const [m, s] of Object.entries(modos)) {
        porModo[m] = (porModo[m] || 0) + s; tempoDia[d] = (tempoDia[d] || 0) + s; total += s;
      }
    }
    const serie = [];
    for (let i = dias - 1; i >= 0; i--) {
      const d = somaDias(hoje, -i);
      serie.push({ dia: d, certas: 0, erradas: 0, ...porDia[d], tempo: tempoDia[d] || 0 });
    }
    const ativo = d => Boolean(porDia[d] || tempoDia[d]);
    let sequencia = 0;
    for (let d = ativo(hoje) ? hoje : somaDias(hoje, -1); ativo(d); d = somaDias(d, -1)) sequencia++;
    const certas = hist.filter(h => h.c).length;
    return { total: hist.length, certas, erradas: hist.length - certas, porArea, porTema, dias: serie, sequencia, tempo: { total, hoje: tempoDia[hoje] || 0, porModo } };
  }

  // ---------- juntar o mesmo perfil de dois aparelhos ----------
  // O resultado não depende da ordem e pode ser repetido sem contar nada duas vezes.
  function mesclar(a, b) {
    const unir = (x, y, chave, ordem) => {
      const m = new Map();
      for (const i of [...x, ...y]) if (!m.has(chave(i))) m.set(chave(i), i);
      return [...m.values()].sort(ordem);
    };
    const tempo = {};
    for (const p of [a, b]) for (const [d, aps] of Object.entries(p.tempo || {})) for (const [ap, modos] of Object.entries(aps)) for (const [m, s] of Object.entries(modos)) {
      const alvo = (tempo[d] || (tempo[d] = {}))[ap] || (tempo[d][ap] = {});
      alvo[m] = Math.max(alvo[m] || 0, s);
    }
    return {
      ...a,
      cfg: (b.cfg.em || 0) > (a.cfg.em || 0) ? b.cfg : a.cfg,
      zeradoEm: Math.max(a.zeradoEm || 0, b.zeradoEm || 0),
      hist: unir(a.hist, b.hist, h => h.t + '|' + h.q, porTempo),
      provas: unir(a.provas, b.provas, p => p.id, (x, y) => x.fim - y.fim || (x.id < y.id ? -1 : 1)),
      tempo
    };
  }

  // ---------- texto e busca ----------
  const escapar = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const linha = s => escapar(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/__(.+?)__/g, '<u>$1</u>');

  function marcacao(texto) {
    const saida = [];
    let tipo = '', bloco = [];
    const celulas = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
    const fechar = () => {
      if (!bloco.length) return;
      if (tipo === 'lista') saida.push(`<ul>${bloco.map(l => `<li>${linha(l.slice(2))}</li>`).join('')}</ul>`);
      else if (tipo === 'tabela') {
        const [topo, ...corpo] = bloco.map(celulas);
        saida.push(`<div class="rolavel"><table><thead><tr>${topo.map(c => c ? `<th scope="col">${linha(c)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${corpo.map(l => `<tr>${l.map(c => `<td>${linha(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      } else saida.push(`<p>${bloco.map(linha).join('<br>')}</p>`);
      bloco = [];
    };
    for (const l of String(texto).split('\n')) {
      const novo = !l.trim() ? '' : l.startsWith('- ') ? 'lista' : l.startsWith('|') ? 'tabela' : 'texto';
      if (novo !== tipo) { fechar(); tipo = novo; }
      if (novo) bloco.push(l);
    }
    fechar();
    return saida.join('');
  }

  const normalizar = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const semMarcas = s => s.replace(/\*\*|__/g, '').replace(/^- /, '').replace(/^\||\|$/g, '').replace(/\|/g, ', ');

  function buscar(termo, { temas, teoria, questoes }) {
    const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
    if (!palavras.length) return { resumos: [], questoes: [] };
    const tem = t => { const n = normalizar(t); return palavras.every(p => n.includes(p)); };
    const resumos = [];
    for (const t of temas) {
      const r = teoria[t.id];
      if (!r || !tem([t.nome, r.texto, ...r.atencao].join('\n'))) continue;
      const linhas = [...r.texto.split('\n'), ...r.atencao].filter(l => l.trim());
      const pontos = l => { const n = normalizar(l); return 2 * palavras.filter(p => n.includes(p)).length + (l.startsWith('|') ? 0 : 1); };
      const melhor = linhas.reduce((a, l) => (pontos(l) > pontos(a) ? l : a), linhas[0]);
      resumos.push({ tema: t.id, nome: t.nome, trecho: semMarcas(melhor) });
    }
    return { resumos, questoes: questoes.filter(q => tem([q.q, q.e, ...(q.a || [])].join('\n'))) };
  }

  return { dia, somaDias, difDias, formatarTempo, relogio, sorteador, embaralhar, corrigir, filaRevisao, paraRevisar, montarSimulado, estatisticas, mesclar, escapar, marcacao, normalizar, buscar };
});
