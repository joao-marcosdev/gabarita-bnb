// Perfis, respostas e tempo de estudo guardados no navegador.
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica(require('./core.js'));
  else raiz.criarStore = fabrica(raiz.Core);
})(typeof self !== 'undefined' ? self : this, function (Core) {
  'use strict';
  const PREFIXO = 'gabarita.v1.';
  const FORMATO = 'gabarita-perfil';

  return function criarStore({ local, agora = Date.now }) {
    const memoria = {};
    let guardando = Boolean(local);
    const ouvintes = new Set();

    function ler(chave) {
      let s = memoria[chave];
      if (s === undefined && local) { try { s = local.getItem(PREFIXO + chave); } catch (e) { guardando = false; } }
      try { return s ? JSON.parse(s) : null; } catch (e) { return null; }
    }
    function gravar(chave, valor) {
      const s = JSON.stringify(valor);
      if (local) {
        try { local.setItem(PREFIXO + chave, s); delete memoria[chave]; guardando = true; return; } catch (e) { /* cheio ou bloqueado: segue em memória */ }
      }
      guardando = false;
      memoria[chave] = s;
    }
    function remover(chave) {
      delete memoria[chave];
      if (local) { try { local.removeItem(PREFIXO + chave); } catch (e) { /* nada a fazer */ } }
    }
    const novoId = () => agora().toString(36) + Math.random().toString(36).slice(2, 7);

    let aparelho = ler('aparelho');
    if (!aparelho) { aparelho = 'ap' + novoId(); gravar('aparelho', aparelho); }
    const indice = () => ler('indice') || { ativo: null, perfis: [] };

    // Descarta o que veio antes de "zerar", inclusive de cópias antigas importadas depois.
    function limpar(p) {
      const corte = p.zeradoEm || 0;
      if (!corte) return p;
      const diaCorte = Core.dia(corte);
      p.hist = p.hist.filter(h => h.t > corte);
      p.provas = p.provas.filter(x => x.fim > corte);
      for (const d of Object.keys(p.tempo)) {
        if (d < diaCorte) delete p.tempo[d];
        else if (d === diaCorte) {
          for (const ap of Object.keys(p.tempo[d])) if (!ap.endsWith('~' + corte)) delete p.tempo[d][ap];
          if (!Object.keys(p.tempo[d]).length) delete p.tempo[d];
        }
      }
      return p;
    }

    let perfil = null;
    const abrir = id => { const p = id && ler('perfil.' + id); return p ? limpar(p) : null; };
    perfil = abrir(indice().ativo);

    function salvar(avisar = true) {
      if (!perfil) return;
      const salvo = ler('perfil.' + perfil.id);
      if (salvo) perfil = limpar(Core.mesclar(perfil, salvo));
      gravar('perfil.' + perfil.id, perfil);
      if (avisar) ouvintes.forEach(f => f());
    }
    function indexar(id) {
      const i = indice();
      if (!i.perfis.includes(id)) i.perfis.push(id);
      i.apagados = (i.apagados || []).filter(x => x !== id);
      i.ativo = id;
      gravar('indice', i);
    }

    const api = {
      guarda: () => guardando,
      atual: () => perfil,
      lista: () => indice().perfis.map(id => (perfil && perfil.id === id ? perfil : ler('perfil.' + id))).filter(Boolean).map(p => ({ id: p.id, nome: p.cfg.nome, cor: p.cfg.cor })),
      aoMudar: f => { ouvintes.add(f); return () => ouvintes.delete(f); },

      criar(cfg) {
        const t = agora();
        perfil = { id: novoId(), criadoEm: t, cfg: { ...cfg, em: t }, zeradoEm: 0, hist: [], provas: [], tempo: {} };
        indexar(perfil.id);
        salvar();
        return perfil;
      },
      configurar(cfg) { perfil.cfg = { ...perfil.cfg, ...cfg, em: agora() }; salvar(); },
      trocar(id) { const p = abrir(id); if (!p) return; perfil = p; indexar(id); ouvintes.forEach(f => f()); },
      apagar(id) {
        const i = indice();
        i.perfis = i.perfis.filter(x => x !== id);
        i.apagados = [...new Set([...(i.apagados || []), id])];
        if (i.ativo === id) i.ativo = i.perfis[0] || null;
        gravar('indice', i);
        ['perfil.', 'prova.', 'sessao.'].forEach(k => remover(k + id));
        perfil = abrir(i.ativo);
        ouvintes.forEach(f => f());
      },
      zerar() {
        perfil.zeradoEm = agora();
        perfil.hist = []; perfil.provas = []; perfil.tempo = {};
        salvar();
      },

      responder(resposta) { perfil.hist.push({ t: agora(), ...resposta }); salvar(); },
      responderVarias(respostas) { const t = agora(); respostas.forEach((r, i) => perfil.hist.push({ t: t + i, ...r })); salvar(); },
      tempo(modo, segundos) {
        if (!perfil || segundos <= 0) return;
        const d = Core.dia(agora());
        // No dia em que o progresso foi zerado, o tempo novo vai para uma conta à parte da antiga.
        const conta = perfil.zeradoEm && Core.dia(perfil.zeradoEm) === d ? aparelho + '~' + perfil.zeradoEm : aparelho;
        const alvo = (perfil.tempo[d] || (perfil.tempo[d] = {}))[conta] || (perfil.tempo[d][conta] = {});
        alvo[modo] = (alvo[modo] || 0) + Math.round(segundos);
        salvar(false);
      },
      guardarProva(registro) { perfil.provas.push(registro); salvar(); },

      // Rascunhos (prova ou sessão em andamento) ficam só neste aparelho.
      rascunho(tipo, valor) {
        if (!perfil) return null;
        const chave = `${tipo}.${perfil.id}`;
        if (valor === undefined) return ler(chave);
        if (valor === null) remover(chave); else gravar(chave, valor);
        return valor;
      },

      exportar: () => JSON.stringify({ formato: FORMATO, versao: 1, perfil }),
      importar(texto) {
        let d = null;
        try { d = JSON.parse(texto); } catch (e) { /* tratado abaixo */ }
        const p = d && d.formato === FORMATO && d.perfil;
        if (!p || typeof p.id !== 'string' || !p.cfg || !Array.isArray(p.hist) || !Array.isArray(p.provas) || typeof p.tempo !== 'object') throw new Error('Esse conteúdo não é um perfil do Gabarita.');
        const existente = abrir(p.id);
        perfil = existente ? limpar(Core.mesclar(existente, p)) : p;
        indexar(p.id);
        salvar();
        return { nome: perfil.cfg.nome, novo: !existente };
      },

      aparelho: () => aparelho,
      apagados: () => indice().apagados || [],
      // Usados pela sincronização: todos os perfis completos e a soma de um perfil vindo de fora, sem trocar o que está em uso.
      todos: () => indice().perfis.map(id => (perfil && perfil.id === id ? perfil : abrir(id))).filter(Boolean),
      receber(p) {
        const mesmo = perfil && perfil.id === p.id, existente = mesmo ? perfil : abrir(p.id);
        const junto = existente ? limpar(Core.mesclar(existente, p)) : limpar(p);
        gravar('perfil.' + p.id, junto);
        const i = indice();
        if (!i.perfis.includes(p.id)) i.perfis.push(p.id);
        if (mesmo || !perfil) { perfil = junto; i.ativo = p.id; }
        gravar('indice', i);
      },

      // Outra aba do mesmo navegador mexeu no perfil.
      sincronizarAba() { if (perfil) { const p = abrir(perfil.id); if (p) { perfil = limpar(Core.mesclar(perfil, p)); ouvintes.forEach(f => f()); } } }
    };
    return api;
  };
});
