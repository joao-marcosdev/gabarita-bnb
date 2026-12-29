// Sincronização entre aparelhos, usada só quando o site é aberto como artefato no claude.ai.
// Cada aparelho grava nos próprios documentos, na área privada de quem está usando; a soma é feita na leitura.
(function (raiz, fabrica) {
  const api = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.Nuvem = api.criarNuvem({ claude: raiz.claude });
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Texto igual para objetos iguais, qualquer que seja a ordem dos campos.
  const estavel = v => (Array.isArray(v) ? `[${v.map(estavel).join()}]` : v && typeof v === 'object' ? `{${Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => JSON.stringify(k) + ':' + estavel(v[k])).join()}}` : JSON.stringify(v));

  function criarNuvem({ claude, demora = 3000 }) {
    let ativa = false, procurando = Boolean(claude && typeof claude.use === 'function');
    let store, colecao, aoReceber, meu, espera, enviando = false, denovo = false;
    const enviado = new Map();

    function documentos() {
      const saida = new Map();
      for (const p of store.todos()) {
        saida.set(`perfil~${p.id}~${meu}`, { tipo: 'perfil', perfil: p.id, criadoEm: p.criadoEm || 0, cfg: p.cfg, zeradoEm: p.zeradoEm || 0, tempo: p.tempo });
        const dias = {};
        for (const h of p.hist) { const d = new Date(h.t).toISOString().slice(0, 10); (dias[d] || (dias[d] = [])).push(h); }
        for (const [d, hist] of Object.entries(dias)) saida.set(`dia~${p.id}~${d}~${meu}`, { tipo: 'dia', perfil: p.id, hist });
        for (const x of p.provas) saida.set(`prova~${p.id}~${x.id}`, { tipo: 'prova', perfil: p.id, prova: x });
      }
      for (const id of store.apagados()) saida.set(`apagado~${id}`, { tipo: 'apagado', perfil: id });
      return saida;
    }

    async function enviar() {
      if (enviando) { denovo = true; return; }
      enviando = true;
      try {
        for (const [id, corpo] of documentos()) {
          const texto = estavel(corpo);
          if (enviado.get(id) === texto) continue;
          await colecao.doc(id).set(corpo);
          enviado.set(id, texto);
        }
        for (const morto of store.apagados()) for (const id of [...enviado.keys()]) {
          if (id.split('~')[1] === morto && !id.startsWith('apagado~')) { await colecao.doc(id).delete(); enviado.delete(id); }
        }
      } catch (e) { /* sem conexão ou sem permissão: tenta na próxima mudança */ }
      enviando = false;
      if (denovo) { denovo = false; agendar(); }
    }
    function agendar() { clearTimeout(espera); espera = setTimeout(enviar, demora); }

    function receber(foto) {
      const partes = {}, mortos = new Set();
      let mudou = false;
      for (const { type, doc } of foto.docChanges()) {
        if (type === 'removed') { enviado.delete(doc.id); continue; }
        const d = JSON.parse(JSON.stringify(doc.data())), texto = estavel(d);
        if (enviado.get(doc.id) === texto) continue;
        enviado.set(doc.id, texto);
        if (d.tipo === 'apagado') { mortos.add(d.perfil); continue; }
        const p = partes[d.perfil] || (partes[d.perfil] = { hist: [], provas: [], perfis: [] });
        if (d.tipo === 'perfil') p.perfis.push(d);
        if (d.tipo === 'dia') p.hist.push(...d.hist);
        if (d.tipo === 'prova') p.provas.push(d.prova);
      }
      for (const id of mortos) if (store.todos().some(p => p.id === id)) { store.apagar(id); mudou = true; }
      const locais = new Map(store.todos().map(p => [p.id, p])), fora = new Set(store.apagados());
      for (const [id, x] of Object.entries(partes)) {
        if (mortos.has(id) || fora.has(id)) continue;
        const base = locais.get(id);
        const cabecas = x.perfis.length ? x.perfis : base ? [{ criadoEm: base.criadoEm, cfg: base.cfg, zeradoEm: base.zeradoEm, tempo: {} }] : [];
        cabecas.forEach((c, i) => { store.receber({ id, criadoEm: c.criadoEm, cfg: c.cfg, zeradoEm: c.zeradoEm, tempo: c.tempo, hist: i ? [] : x.hist, provas: i ? [] : x.provas }); mudou = true; });
      }
      const primeira = procurando;
      procurando = false;
      if (mudou || primeira) aoReceber();
      agendar();
    }

    async function ligar(s, f) {
      store = s; aoReceber = f;
      if (!procurando) return;
      const desistir = setTimeout(() => { if (procurando) { procurando = false; aoReceber(); } }, 10000);
      if (desistir.unref) desistir.unref();
      try {
        const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
        const id = db && user && await user.id();
        if (!id) throw new Error('sem conta');
        meu = store.aparelho();
        colecao = db.collection('data/users/' + id);
        ativa = true;
        colecao.onSnapshot(receber, () => { ativa = false; });
        store.aoMudar(agendar);
        if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden) enviar(); });
      } catch (e) { procurando = false; aoReceber(); }
    }
    return { ativa: () => ativa, procurando: () => procurando, ligar };
  }
  return { criarNuvem };
});
