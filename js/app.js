// Telas do Gabarita BNB.
(function () {
  'use strict';
  const { concurso, areas, temas, formatos, provas, outrosConcursos, teoria, questoes, textos } = window.DADOS;
  const C = window.Core;
  let local = null;
  try { local = window.localStorage; } catch (e) { /* bloqueado: segue sem guardar */ }
  const store = window.criarStore({ local });
  const nuvem = window.Nuvem;
  const noClaude = Boolean(window.claude && window.claude.use);

  // ---------- utilidades ----------
  const $ = (s, r = document) => r.querySelector(s);
  const principal = $('#conteudo'), painel = $('#painel');
  const esc = C.escapar;
  const LETRAS = ['A', 'B', 'C', 'D', 'E'];
  const hoje = () => C.dia(Date.now());
  const porId = new Map(questoes.map(q => [q.id, q]));
  const temaDe = new Map(temas.map(t => [t.id, t]));
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const pct = (a, b) => (b ? Math.round(100 * a / b) : 0);
  const curta = dia => { const [, m, d] = dia.split('-'); return `${d}/${m}`; };
  const longa = dia => { const [a, m, d] = dia.split('-'); return `${d}/${m}/${a}`; };
  const externo = (url, texto, classe = '') => `<a href="${esc(url)}" target="_blank" rel="noopener"${classe ? ` class="${classe}"` : ''}>${esc(texto)}</a>`;
  const bolha = (v, classe = '') => `<span class="bolha ${classe}"><span>${v}</span></span>`;
  const medidor = (cheias, total = 10, rotulo = '') => `<span class="medidor" role="img" aria-label="${esc(rotulo)}">${Array.from({ length: total }, (_, i) => `<i${i < cheias ? ' class="cheia"' : ''}></i>`).join('')}</span>`;
  const inicial = nome => esc((nome || '?').trim().slice(0, 1).toUpperCase());

  let relogioAviso;
  function avisar(texto) {
    const a = $('#aviso');
    a.textContent = texto;
    a.classList.add('visivel');
    clearTimeout(relogioAviso);
    relogioAviso = setTimeout(() => a.classList.remove('visivel'), 3800);
  }

  // Questões de prova oficial não têm o texto copiado: levam ao caderno da banca.
  function assuntoOficial(p, n) {
    const a = p.assuntos.find(x => (typeof x[1] === 'number' ? n >= x[0] && n <= x[1] : x[0] === n)) || [n, null, ''];
    const faixa = typeof a[1] === 'number';
    return { tema: faixa ? a[2] : a[1], rotulo: faixa ? a[3] : a[2], nota: faixa ? a[4] : a[3] };
  }
  function questao(id) {
    if (!id.startsWith('of:')) {
      const q = porId.get(id);
      return q && { ...q, opcoes: LETRAS, certa: LETRAS[q.c], titulo: q.q };
    }
    const [, provaId, n] = id.split(':');
    const p = provas.find(x => x.id === provaId);
    if (!p) return null;
    const a = assuntoOficial(p, +n);
    return {
      id, t: a.tema, oficial: p, numero: +n, opcoes: p.tipo === 'certoErrado' ? ['C', 'E'] : LETRAS, certa: p.gabarito[n - 1],
      titulo: `Questão ${n} da prova da banca ${p.banca} de ${p.ano}`, rotulo: a.rotulo, nota: a.nota, b: a.rotulo,
      caderno: p.pdf2 && +n > 50 ? p.pdf2 : p.pdf
    };
  }
  const resumoDe = q => (q.oficial ? `${q.titulo}: ${q.rotulo}` : q.q.replace(/\*\*|__/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' '));

  // ---------- tempo de estudo ----------
  let modo = null, acumulado = 0, ultimaAcao = Date.now();
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { ultimaAcao = Date.now(); }, { passive: true, capture: true }));
  function descarregar() { if (acumulado > 0 && modo) store.tempo(modo, acumulado); acumulado = 0; }
  function contarEm(novo) { if (novo !== modo) { descarregar(); modo = novo; } }
  setInterval(() => {
    if (!modo || !store.atual()) return;
    if (modo === 'prova') baterRelogio();
    const paciencia = (modo === 'prova' ? 20 : 4) * 60000;
    if (document.hidden || Date.now() - ultimaAcao > paciencia) return;
    if (++acumulado >= 15) descarregar();
  }, 1000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { descarregar(); guardarProva(); } });
  addEventListener('pagehide', () => { descarregar(); guardarProva(); });

  // ---------- rotas ----------
  const telas = {};
  const ir = destino => { if (location.hash === '#' + destino) desenhar(); else location.hash = destino; };
  let quieto = false;
  function desenhar() {
    let rota = 'inicio';
    try { rota = decodeURIComponent(location.hash.slice(1)) || 'inicio'; } catch (e) { /* endereço inválido */ }
    if (rota === 'conteudo') return;
    const corte = rota.indexOf('-');
    let nome = corte < 0 ? rota : rota.slice(0, corte);
    const arg = corte < 0 ? '' : rota.slice(corte + 1);
    if (!telas[nome]) nome = 'inicio';
    if (!store.atual() && nome !== 'sobre') nome = 'identificar';
    if (nome !== 'fazer') pausarRelogio();
    contarEm({ tema: 'estudo', sessao: sessao && sessao.modo, fazer: 'prova' }[nome] || null);
    if (painel.open) painel.close();
    document.body.classList.toggle('provando', nome === 'fazer');
    const titulo = telas[nome](arg);
    if (titulo === false) return;
    document.title = titulo ? `${titulo} | Gabarita BNB` : 'Gabarita BNB';
    const atual = { tema: 'estudar', sessao: sessao && sessao.modo === 'revisao' ? 'revisar' : 'estudar', capa: 'prova', fazer: 'prova', resultado: 'prova' }[nome] || nome;
    document.querySelectorAll('.menu a, .abas a').forEach(a => { if (a.getAttribute('href') === '#' + atual) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    topo();
    if (quieto) return;
    window.scrollTo(0, 0);
    principal.focus({ preventScroll: true });
  }
  // Chegou progresso de outro aparelho: atualiza a tela sem tirar a pessoa do lugar nem apagar o que ela digita.
  function aoSincronizar() {
    topo();
    const entrada = $('[data-form="criar"]', principal);
    if (entrada && !store.atual()) { const n = $('[data-procurando]'); if (n) n.remove(); return; }
    if (painel.open || !(entrada || /^#?(inicio|perfil|revisar|estudar)?$/.test(location.hash))) return;
    const y = window.scrollY;
    quieto = !entrada;
    desenhar();
    if (quieto) window.scrollTo(0, y);
    quieto = false;
  }
  function topo() {
    const p = store.atual(), conta = $('[data-conta]');
    conta.hidden = !p;
    if (p) {
      conta.innerHTML = `<span class="inicial">${inicial(p.cfg.nome)}</span><span>${esc(p.cfg.nome)}</span>`;
      conta.setAttribute('aria-label', `Perfil de ${p.cfg.nome}`);
      document.documentElement.dataset.caneta = p.cfg.cor === 'preta' ? 'preta' : 'azul';
    }
    const n = p ? C.paraRevisar(p.hist, hoje()).length : 0;
    document.querySelectorAll('[data-contador]').forEach(c => { c.hidden = !n; c.textContent = n > 99 ? '99+' : n; });
  }
  const mostrar = html => { principal.innerHTML = html; };
  const numeros = () => C.estatisticas(store.atual(), { hoje: hoje(), temas });

  // ---------- perfil novo ----------
  const camposPerfil = (cfg = {}) => `
    <div class="campo"><label for="f-nome">Nome</label>
      <input id="f-nome" name="nome" class="caixinhas" maxlength="14" required autocomplete="given-name" value="${esc(cfg.nome || '')}"></div>
    <div class="campo"><label for="f-data">Data da prova</label>
      <input id="f-data" name="dataProva" type="date" value="${esc(cfg.dataProva || '')}">
      <small>Deixe em branco enquanto o edital não sair.</small></div>
    <div class="campo"><label for="f-meta">Meta de questões por dia</label>
      <select id="f-meta" name="meta">${[10, 20, 30, 50, 80].map(n => `<option value="${n}"${n === (cfg.meta || 20) ? ' selected' : ''}>${n} questões</option>`).join('')}</select></div>
    <fieldset class="campo"><legend>Cor da caneta</legend><div class="canetas">
      ${['azul', 'preta'].map(c => `<label><input type="radio" name="cor" value="${c}"${(cfg.cor || 'azul') === c ? ' checked' : ''}><span class="bolha ${c}"></span>${c === 'azul' ? 'Azul' : 'Preta'}</label>`).join('')}
    </div></fieldset>`;

  telas.identificar = () => {
    mostrar(`<div class="entrada">
      <div><h1>Estude para o Banco do Nordeste marcando o cartão, como no dia da prova</h1>
        <p>São ${questoes.length} questões no estilo da FGV, resumos de ${temas.length} assuntos e ${provas.length} provas anteriores do banco com correção pelo gabarito oficial.</p>
        <p>O que você errar volta na revisão até ficar dominado.</p>
        ${nuvem.procurando() ? '<p class="fraco" data-procurando>Procurando seu perfil na sua conta Claude…</p>' : ''}
        <p><button class="simples" data-acao="trazer">Já uso em outro aparelho: trazer meu perfil</button></p></div>
      <form class="papel" data-form="criar"><h2>Identificação do candidato</h2>${camposPerfil()}
        <button class="botao">Criar perfil</button></form></div>`);
    return 'Criar perfil';
  };
  telas.novo = telas.identificar;

  // ---------- início ----------
  telas.inicio = () => {
    const p = store.atual(), e = numeros(), fila = C.paraRevisar(p.hist, hoje());
    const rascunho = store.rascunho('prova'), feitasHoje = e.dias.at(-1).certas + e.dias.at(-1).erradas;
    const fracos = temas.map(t => ({ ...t, ...(e.porTema[t.id] || { certas: 0, erradas: 0 }) })).filter(t => t.certas + t.erradas >= 3).sort((a, b) => a.certas / (a.certas + a.erradas) - b.certas / (b.certas + b.erradas));
    const fraco = fracos[0];
    let chamada;
    if (rascunho) chamada = [`Sua prova está pausada`, `${rascunho.nome}: ${plural(rascunho.respostas.filter(Boolean).length, 'questão marcada', 'questões marcadas')} e ${C.formatarTempo(rascunho.restante)} de prova pela frente.`, `<a class="botao" href="#fazer">Continuar a prova</a>`];
    else if (fila.length) chamada = [fila.length === 1 ? 'Uma questão que você errou está esperando' : `Revise as ${fila.length} questões que você errou`, 'A revisão traz só os seus erros. Cada acerto afasta a questão por mais dias, até ela sair da lista.', `<button class="botao" data-acao="revisar-fila">Revisar agora</button>`];
    else if (!e.total) chamada = [`Vamos começar, ${esc(p.cfg.nome)}`, 'Um simulado curto mostra em uma hora onde você está forte e onde precisa estudar.', `<a class="botao" href="#capa-curto">Fazer simulado curto</a>`];
    else if (fraco && fraco.certas / (fraco.certas + fraco.erradas) < .8) chamada = [`Hora de reforçar ${esc(fraco.nome)}`, `É o assunto em que você mais erra: ${plural(fraco.certas, 'acerto', 'acertos')} em ${fraco.certas + fraco.erradas} questões.`, `<a class="botao" href="#tema-${fraco.id}">Estudar o assunto</a>`];
    else chamada = ['Nada para revisar hoje', 'Continue com um assunto novo ou teste seu tempo em um simulado.', `<a class="botao" href="#estudar">Escolher assunto</a>`];

    const falta = p.cfg.dataProva ? C.difDias(hoje(), p.cfg.dataProva) : null;
    const quando = falta === null ? `<button class="simples" data-acao="editar-perfil">Informar a data</button>` : falta > 0 ? `${longa(p.cfg.dataProva)}, em ${plural(falta, 'dia', 'dias')}` : falta === 0 ? 'É hoje. Boa prova!' : longa(p.cfg.dataProva);
    const semana = e.dias.slice(-7);
    const dias = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    const diaSemana = d => { const [a, m, x] = d.split('-').map(Number); return dias[new Date(a, m - 1, x).getDay()]; };

    mostrar(`
      <div class="identificacao">
        <div><dl><dt>Candidato</dt><dd>${esc(p.cfg.nome)}</dd></dl></div>
        <div><dl><dt>Concurso</dt><dd>${esc(concurso.nome)}, ${esc(concurso.cargo)}</dd></dl></div>
        <div><dl><dt>Data da prova</dt><dd>${quando}</dd></dl></div>
      </div>
      <div class="inicio">
        <section class="chamada"><h1>${chamada[0]}</h1><p>${chamada[1]}</p>
          <div class="acoes">${chamada[2]}<a class="botao claro" href="#prova">Ver provas e simulados</a></div>
          <div class="hoje"><h2>Hoje</h2>
            <p>${plural(feitasHoje, 'questão respondida', 'questões respondidas')} de ${p.cfg.meta || 20}${e.tempo.hoje >= 60 ? `, com ${C.formatarTempo(e.tempo.hoje)} de estudo` : ''}.</p>
            ${medidor(Math.min(10, Math.floor(10 * feitasHoje / (p.cfg.meta || 20))), 10, `${pct(feitasHoje, p.cfg.meta || 20)}% da meta de hoje`)}
            <ul class="semana" aria-label="Dias estudados na última semana">${semana.map(d => { const fez = d.certas + d.erradas + d.tempo > 0; return `<li><span class="bolha ${fez ? 'cheia' : ''}" aria-hidden="true"></span><span>${d.dia === hoje() ? 'hoje' : diaSemana(d.dia)}</span><span hidden>${fez ? 'estudou' : 'não estudou'}</span></li>`; }).join('')}</ul>
          </div>
        </section>
        <section class="papel desempenho" aria-labelledby="t-desempenho"><h2 id="t-desempenho">Seu desempenho por assunto</h2>
          ${areas.map(a => `<h3>${esc(a.nome)}</h3>${temas.filter(t => t.area === a.id).map(t => linhaTema(t, e)).join('')}`).join('')}
          <p class="pequeno fraco" style="margin:16px 0 0">Cada bolha cheia vale 10% de acerto. Toque em um assunto para estudar.</p>
        </section>
      </div>
      <section class="situacao"><h2>Situação do concurso</h2>
        <p>${esc(concurso.situacao)} ${esc(concurso.vagas)} ${externo(concurso.noticia[1], concurso.noticia[0])}.</p>
        <p class="fraco pequeno">Conferido em ${longa(concurso.conferidoEm)}. Acompanhe em ${concurso.acompanhar.map(l => externo(l[1], l[0])).join(' e ')}.</p>
      </section>`);
    return '';
  };
  function linhaTema(t, e) {
    const x = e.porTema[t.id] || { certas: 0, erradas: 0 }, n = x.certas + x.erradas;
    return `<a class="linha-tema" href="#tema-${t.id}"><span class="nome">${esc(t.nome)}</span>${medidor(n ? Math.round(10 * x.certas / n) : 0, 10, n ? `${pct(x.certas, n)}% de acerto em ${plural(n, 'resposta', 'respostas')}` : 'ainda sem respostas')}</a>`;
  }

  // ---------- estudar ----------
  telas.estudar = () => {
    const e = numeros(), feitas = new Set(store.atual().hist.map(h => h.q));
    mostrar(`<div class="cabeca"><h1>Escolha um assunto</h1><p>Leia o resumo, responda e veja na hora se acertou.</p></div>
      ${areas.map(a => `<section class="bloco"><div class="bloco-topo"><h2>${esc(a.nome)}</h2><button class="simples" data-acao="misturar" data-area="${a.id}">Misturar 20 questões</button></div>
        <ul class="itens">${temas.filter(t => t.area === a.id).map(t => {
          const qs = questoes.filter(q => q.t === t.id), n = qs.filter(q => feitas.has(q.id)).length, x = e.porTema[t.id] || { certas: 0, erradas: 0 }, r = x.certas + x.erradas;
          return `<li><a class="item" href="#tema-${t.id}"><strong>${esc(t.nome)}</strong><span class="fraco num">${n} de ${qs.length} feitas</span>${medidor(r ? Math.round(10 * x.certas / r) : 0, 10, r ? `${pct(x.certas, r)}% de acerto` : 'ainda sem respostas')}</a></li>`;
        }).join('')}</ul></section>`).join('')}`);
    return 'Estudar';
  };

  const resumo = id => {
    const r = teoria[id];
    return `<div class="resumo">${C.marcacao(r.texto)}</div>
      <div class="atencao"><h3>O que costuma derrubar</h3><ul>${r.atencao.map(a => `<li>${C.marcacao(a).replace(/^<p>|<\/p>$/g, '')}</li>`).join('')}</ul></div>
      ${r.links.length ? `<h3>Para conferir na fonte</h3><ul>${r.links.map(l => `<li>${externo(l[1], l[0])}</li>`).join('')}</ul>` : ''}`;
  };
  telas.tema = id => {
    const t = temaDe.get(id);
    if (!t) { ir('estudar'); return false; }
    const n = questoes.filter(q => q.t === id).length;
    const botao = `<button class="botao" data-acao="treinar" data-tema="${id}">Responder as ${n} questões</button>`;
    mostrar(`<div class="leitura-longa"><div class="cabeca"><a href="#estudar">Todos os assuntos</a><h1 style="margin-top:12px">${esc(t.nome)}</h1><div class="acoes">${botao}</div></div>
      ${resumo(id)}<div class="acoes">${botao}</div></div>`);
    return t.nome;
  };

  // ---------- sessão de questões (estudo e revisão) ----------
  let sessao = null, inicioQuestao = 0;
  function comecarSessao(modoSessao, titulo, ids) {
    if (!ids.length) { avisar('Não há questões para mostrar aqui.'); return; }
    sessao = { modo: modoSessao, titulo, ids, i: 0, respostas: {} };
    store.rascunho('sessao', sessao);
    ir('sessao');
  }
  telas.sessao = () => {
    if (!sessao) { sessao = store.rascunho('sessao'); contarEm(sessao && sessao.modo); }
    if (!sessao) { ir('estudar'); return false; }
    if (sessao.i >= sessao.ids.length) return fimSessao();
    const id = sessao.ids[sessao.i], q = questao(id), r = sessao.respostas[id] || {};
    if (!q) { sessao.i++; return telas.sessao(); }
    if (!r.primeira) inicioQuestao = Date.now();
    const marcas = `<span class="medidor" role="img" aria-label="Questão ${sessao.i + 1} de ${sessao.ids.length}">${sessao.ids.map((x, i) => { const y = sessao.respostas[x]; return `<i class="${y && y.primeira ? (y.acertou ? 'certa' : 'errada') : ''}${i === sessao.i ? ' agora' : ''}"></i>`; }).join('')}</span>`;
    const corpo = `<article class="questao">
        <p class="fraco">${q.t ? esc(temaDe.get(q.t).nome) : esc(q.rotulo)}${sessao.modo === 'revisao' ? `, errada ${plural((C.filaRevisao(store.atual().hist)[id] || { erros: 1 }).erros, 'vez', 'vezes')}` : ''}</p>
        ${corpoQuestao(q, { marcada: r.marcada, corrigida: r.corrigida, revelada: r.revelada, riscadas: r.riscadas })}
        ${r.corrigida ? retorno(q, r) : ''}
        <div class="navegacao">
          ${r.corrigida ? `<span></span><button class="botao" data-acao="proxima">${sessao.i + 1 < sessao.ids.length ? 'Próxima questão' : 'Ver resultado'}</button>`
            : `<button class="botao claro" data-acao="pular-questao">Pular</button><button class="botao" data-acao="responder"${r.marcada ? '' : ' disabled'}>Responder</button>`}
        </div></article>`;
    mostrar(`<div class="trilho"><strong class="num">${sessao.i + 1} de ${sessao.ids.length}</strong>${marcas}<button class="simples" data-acao="encerrar-sessao">Encerrar</button></div>${comTexto(q, corpo)}`);
    return sessao.titulo;
  };
  const comTexto = (q, corpo) => (q.x ? `<div class="com-texto"><details class="leitura" open><summary>${esc(textos[q.x].titulo)}</summary>${C.marcacao(textos[q.x].corpo)}</details>${corpo}</div>` : corpo);

  function corpoQuestao(q, { marcada, corrigida, revelada, riscadas = [] } = {}) {
    const enunciado = q.oficial
      ? `<div class="enunciado"><p><strong>${esc(q.titulo)}</strong></p><p>Assunto: ${esc(q.rotulo)}. O enunciado está no caderno oficial.</p><p>${externo(q.caderno, 'Abrir o caderno em PDF')}</p></div>`
      : `<div class="enunciado">${C.marcacao(q.q)}</div>`;
    const nomes = q.oficial && q.opcoes.length === 2 ? { C: 'Certo', E: 'Errado' } : {};
    return `${enunciado}<ul class="alternativas" role="radiogroup" aria-label="Alternativas">${q.opcoes.map((v, i) => {
      const certa = corrigida && v === q.certa && (marcada === q.certa || revelada), errada = corrigida && v === marcada && v !== q.certa;
      return `<li class="${certa ? 'acertou' : errada ? 'errou' : ''}${riscadas.includes(v) ? ' riscada' : ''}">
        <button class="alt" role="radio" aria-checked="${v === marcada}" data-acao="marcar" data-v="${v}"${corrigida ? ' disabled' : ''}>${bolha(v)}<span>${q.oficial ? (nomes[v] || `Alternativa ${v}`) : C.marcacao(q.a[i]).replace(/^<p>|<\/p>$/g, '')}${certa ? '<span class="selo">✓ certa</span>' : errada ? '<span class="selo">✕ sua resposta</span>' : ''}</span></button>
        ${corrigida || q.opcoes.length === 2 ? '' : `<button class="riscar" data-acao="riscar" data-v="${v}" aria-pressed="${riscadas.includes(v)}" aria-label="Riscar a alternativa ${v}" title="Riscar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M7 7.500C8 5.500 10 5 12 5c2.500 0 4 1 4.500 2.500M7 16c.5 2 2.500 3 5 3s5-1 5-3.500"/></svg></button>`}</li>`;
    }).join('')}</ul>`;
  }
  const explicar = q => (q.oficial
    ? `<p>Gabarito oficial: <strong>${q.certa === '*' ? 'anulada' : q.certa}</strong>. A banca não publica comentário da questão.${q.nota ? ' ' + esc(q.nota) : ''}</p>`
    : `${C.marcacao(q.e)}${q.r ? `<p>Fonte: ${externo(q.r[1], q.r[0])}.</p>` : ''}`);
  function retorno(q, r) {
    const acertou = r.marcada === q.certa;
    if (acertou) return `<div class="retorno certo" role="status"><h2>${r.acertou ? 'Certo' : 'Agora sim'}</h2><details${r.acertou ? '' : ' open'}><summary>Ver explicação</summary><div class="explicacao">${explicar(q)}</div></details></div>`;
    return `<div class="retorno errado" role="status"><h2>Errado</h2>
      ${r.revelada ? `<div class="explicacao">${explicar(q)}</div>` : '<p>Antes de ver a resposta, tente descobrir onde está o erro.</p>'}
      <div class="acoes"><button class="botao" data-acao="pesquisar-erro" data-id="${esc(q.id)}">Pesquisar o erro</button>
      ${r.revelada ? '' : '<button class="botao claro" data-acao="tentar">Tentar de novo</button><button class="botao claro" data-acao="revelar">Ver resposta</button>'}</div></div>`;
  }
  function responderSessao() {
    const id = sessao.ids[sessao.i], q = questao(id), r = sessao.respostas[id];
    if (!r || !r.marcada || r.corrigida) return;
    r.corrigida = true;
    if (!r.primeira) {
      r.primeira = r.marcada; r.acertou = r.marcada === q.certa;
      store.responder({ q: id, te: q.t || null, r: r.marcada, c: r.acertou ? 1 : 0, s: Math.min(900, Math.round((Date.now() - inicioQuestao) / 1000)), m: sessao.modo });
    }
    redesenharSessao('.retorno');
  }
  function redesenharSessao(foco) {
    store.rascunho('sessao', sessao);
    const y = window.scrollY;
    telas.sessao(); topo();
    window.scrollTo(0, y);
    const alvo = foco && $(foco);
    if (alvo) { alvo.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); const b = $('button', alvo) || alvo; b.focus && b.focus({ preventScroll: true }); }
  }
  function fimSessao() {
    const feitas = sessao.ids.filter(id => sessao.respostas[id] && sessao.respostas[id].primeira), erradas = feitas.filter(id => !sessao.respostas[id].acertou);
    const s = sessao;
    store.rascunho('sessao', null);
    contarEm(null);
    mostrar(`<div class="cabeca"><h1>${!feitas.length ? 'Nenhuma questão respondida' : erradas.length ? `Você errou ${erradas.length} de ${feitas.length}` : feitas.length === 1 ? 'Você acertou a questão' : `Você acertou as ${feitas.length}`}</h1>
      <p>${erradas.length ? 'As erradas já estão na sua revisão. Veja cada uma abaixo.' : feitas.length ? 'Nada novo entrou na revisão.' : 'Escolha um assunto quando quiser recomeçar.'}</p>
      <div class="acoes">${erradas.length ? '<button class="botao" data-acao="refazer-erradas">Refazer as erradas</button>' : ''}<a class="botao claro" href="#${s.modo === 'revisao' ? 'revisar' : 'estudar'}">${s.modo === 'revisao' ? 'Voltar para a revisão' : 'Escolher outro assunto'}</a></div></div>
      ${listaErradas(erradas.map(id => ({ id, marcada: s.respostas[id].primeira })))}`);
    ultimasErradas = erradas;
    sessao = null;
    return 'Resultado';
  }
  let ultimasErradas = [];

  function listaErradas(itens) {
    if (!itens.length) return '';
    return `<ul class="erradas">${itens.map(({ id, marcada, numero }) => {
      const q = questao(id);
      if (!q) return '';
      const i = q.opcoes.indexOf(marcada);
      const dita = q.oficial ? (q.opcoes.length === 2 ? { C: 'Certo', E: 'Errado' }[marcada] : `alternativa ${marcada}`) : C.marcacao(q.a[i]).replace(/^<p>|<\/p>$/g, '');
      return `<li data-questao="${esc(id)}"><p class="fraco">${numero ? `Questão ${numero}, ` : ''}${q.t ? esc(temaDe.get(q.t).nome) : esc(q.rotulo)}</p>
        ${q.x ? `<details class="reler"><summary>Texto: ${esc(textos[q.x].titulo)}</summary><div class="corpo">${C.marcacao(textos[q.x].corpo)}</div></details>` : ''}
        ${q.oficial ? `<div class="enunciado"><p><strong>${esc(q.rotulo)}</strong></p><p>${externo(q.caderno, `Reler a questão ${q.numero} no caderno`)}</p></div>` : `<div class="enunciado">${C.marcacao(q.q)}</div><details class="reler"><summary>Ver todas as alternativas</summary><ol>${q.a.map(a => `<li>${C.marcacao(a).replace(/^<p>|<\/p>$/g, '')}</li>`).join('')}</ol></details>`}
        <p class="marcou"><strong>✕ Você marcou ${marcada}:</strong> ${dita}</p>
        <div class="explicacao" data-explicacao hidden></div>
        <div class="acoes"><button class="botao" data-acao="pesquisar-erro" data-id="${esc(id)}">Pesquisar o erro</button><button class="botao claro" data-acao="abrir-explicacao" data-id="${esc(id)}">Ver resposta</button></div></li>`;
    }).join('')}</ul>`;
  }
  const respostaCompleta = q => `<p><strong>Resposta certa: ${q.certa === '*' ? 'anulada' : q.certa}${q.oficial ? '' : ')'}</strong> ${q.oficial ? '' : C.marcacao(q.a[q.c]).replace(/^<p>|<\/p>$/g, '')}</p>${explicar(q)}`;

  // ---------- revisar ----------
  telas.revisar = () => {
    const p = store.atual(), fila = C.filaRevisao(p.hist), venc = C.paraRevisar(p.hist, hoje());
    const abertas = Object.keys(fila).filter(id => !fila[id].dominada && questao(id)).sort((a, b) => fila[a].vence.localeCompare(fila[b].vence));
    const dominadas = Object.values(fila).filter(f => f.dominada).length;
    if (!abertas.length) {
      mostrar(`<div class="cabeca"><h1>Revisão</h1></div><div class="vazio"><h2>${dominadas ? 'Você dominou tudo o que havia errado' : 'Sua lista de erros está vazia'}</h2><p style="margin-top:8px">${dominadas ? `Foram ${plural(dominadas, 'questão', 'questões')}. ` : ''}Quando você errar uma questão no estudo ou na prova, ela aparece aqui.</p><p><a class="botao" href="#estudar">Escolher assunto</a></p></div>`);
      return 'Revisar';
    }
    const prox = abertas.find(id => fila[id].vence > hoje());
    mostrar(`<div class="cabeca"><h1>${venc.length ? `${plural(venc.length, 'questão', 'questões')} para revisar hoje` : 'Nada vence hoje'}</h1>
      <p>Aqui entram somente as questões que você errou. ${venc.length ? 'Acertando, cada uma volta em 1, 3 e 7 dias; no quarto acerto, sai da lista.' : `A próxima volta em ${longa(fila[prox].vence)}, mas você pode adiantar a leitura.`}</p>
      <div class="acoes">${venc.length ? '<button class="botao" data-acao="revisar-fila">Revisar agora</button>' : '<button class="botao" data-acao="revisar-todas">Refazer todas</button>'}</div></div>
      ${areas.map(a => {
        const ids = abertas.filter(id => { const t = temaDe.get(questao(id).t); return t && t.area === a.id; });
        return ids.length ? grupoErros(a.nome, ids, fila, `data-area="${a.id}"`) : '';
      }).join('')}
      ${(ids => (ids.length ? grupoErros('Tecnologia da informação', ids, fila, 'data-area="ti"') : ''))(abertas.filter(id => !questao(id).t))}
      ${dominadas ? `<p class="fraco">${plural(dominadas, 'questão já dominada', 'questões já dominadas')}.</p>` : ''}`);
    return 'Revisar';
  };
  const grupoErros = (nome, ids, fila, dado) => `<section class="bloco"><div class="bloco-topo"><h2>${esc(nome)}</h2><button class="simples" data-acao="revisar-area" ${dado}>Refazer ${ids.length === 1 ? 'esta' : `estas ${ids.length}`}</button></div><ul class="itens">${ids.map(id => {
    const q = questao(id), f = fila[id], texto = resumoDe(q);
    return `<li><div class="item"><div>${esc(texto.length > 150 ? texto.slice(0, 147).trimEnd() + '…' : texto)}<br><span class="fraco pequeno" style="white-space:normal">${q.t ? esc(temaDe.get(q.t).nome) + ', ' : ''}errada ${plural(f.erros, 'vez', 'vezes')}, volta ${f.vence <= hoje() ? 'hoje' : 'em ' + curta(f.vence)}</span></div><button class="simples" data-acao="pesquisar-erro" data-id="${esc(id)}">Pesquisar</button></div></li>`;
  }).join('')}</ul></section>`;

  // ---------- painel: pesquisar o erro ----------
  const cabecaPainel = t => `<div class="painel-topo"><h2 id="painel-titulo">${esc(t)}</h2><button class="fechar" data-acao="fechar" aria-label="Fechar">×</button></div>`;
  function abrirPainel(html, caixa = false) {
    painel.classList.toggle('caixa', caixa);
    painel.innerHTML = `<div class="painel-dentro">${html}</div>`;
    if (!painel.open) painel.showModal();
    painel.scrollTop = 0;
  }
  const enderecos = termo => {
    const t = encodeURIComponent(termo);
    return [['Google', `https://www.google.com/search?q=${t}`], ['YouTube, em aulas', `https://www.youtube.com/results?search_query=${t}`], ['Leis no Planalto', `https://www.google.com/search?q=${encodeURIComponent('site:planalto.gov.br ' + termo)}`], ['Banco Central', `https://www.google.com/search?q=${encodeURIComponent('site:bcb.gov.br ' + termo)}`]];
  };
  const linksBusca = termo => enderecos(termo).map(l => `<li>${externo(l[1], l[0])}</li>`).join('');
  function ultimaResposta(id) {
    if (sessao && sessao.respostas[id]) return sessao.respostas[id].marcada;
    const h = store.atual().hist.filter(x => x.q === id && !x.c).at(-1);
    return h && h.r;
  }
  function pesquisarErro(id) {
    const q = questao(id), v = ultimaResposta(id), i = q.opcoes.indexOf(v);
    abrirPainel(`${cabecaPainel('Onde está o erro?')}
      ${v ? `<p class="marcou"><strong>Você marcou ${v}${q.oficial ? '' : ')'}</strong> ${q.oficial ? '' : C.marcacao(q.a[i]).replace(/^<p>|<\/p>$/g, '')}</p>` : ''}
      <h3>Pesquisar na internet</h3>
      <div class="campo"><label for="termo-erro">O que procurar</label><input id="termo-erro" data-termo value="${esc(q.b)}"></div>
      <ul data-links>${linksBusca(q.b)}</ul>
      ${q.r ? `<h3>Fonte oficial</h3><p>${externo(q.r[1], q.r[0])}</p>` : ''}
      ${q.oficial ? `<h3>Caderno da prova</h3><p>${externo(q.caderno, `Reler a questão ${q.numero}`)}</p>` : `<p><button class="simples" data-acao="copiar-questao" data-id="${esc(id)}">Copiar a questão para perguntar a alguém</button></p>`}
      ${q.t ? `<h3>Resumo do site: ${esc(temaDe.get(q.t).nome)}</h3>${resumo(q.t)}` : ''}
      <details class="retorno errado"><summary><strong>Já pesquisei, quero ver a resposta</strong></summary><div class="explicacao">${respostaCompleta(q)}</div></details>`);
  }
  function confirmar({ titulo, texto, sim, nao = 'Voltar' }) {
    return new Promise(resolve => {
      abrirPainel(`${cabecaPainel(titulo)}${texto}<div class="acoes"><button class="botao" data-confirma="1">${esc(sim)}</button><button class="botao claro" data-confirma="0">${esc(nao)}</button></div>`, true);
      const fim = valor => { painel.removeEventListener('click', clique); painel.removeEventListener('close', fechou); if (painel.open) painel.close(); resolve(valor); };
      const clique = ev => { const b = ev.target.closest('[data-confirma]'); if (b) fim(b.dataset.confirma === '1'); };
      const fechou = () => fim(false);
      painel.addEventListener('click', clique);
      painel.addEventListener('close', fechou);
    });
  }

  // ---------- escolher prova ----------
  const horas = min => (min % 60 ? `${Math.floor(min / 60)}h${min % 60}` : `${min / 60} ${min === 60 ? 'hora' : 'horas'}`);
  telas.prova = () => {
    const rascunho = store.rascunho('prova'), feitas = store.atual().provas.slice().reverse();
    mostrar(`<div class="cabeca"><h1>Faça uma prova</h1><p>O relógio corre, a correção só aparece no fim e valem os pesos e os mínimos do edital.</p></div>
      ${rascunho ? `<div class="papel bloco"><h2>Prova pausada</h2><p>${esc(rascunho.nome)}, com ${C.formatarTempo(rascunho.restante)} restantes.</p><div class="acoes"><a class="botao" href="#fazer">Continuar</a><button class="botao claro" data-acao="descartar-prova">Descartar</button></div></div>` : ''}
      <section class="bloco"><h2>Provas reais do banco</h2><p class="fraco">Você lê o caderno no site da banca e marca o cartão aqui. A correção usa o gabarito oficial.</p>
        <div class="provas">${provas.map((p, i) => `<div class="opcao${i ? '' : ' principal'}"><h3>${esc(p.banca)} ${p.ano}</h3><p>${esc(p.cargo)}</p><p class="dados">${p.gabarito.length} ${p.tipo === 'certoErrado' ? 'itens' : 'questões'}, ${horas(p.minutos)}. ${esc(p.destaque)}.</p><a class="botao${i ? ' claro' : ''}" href="#capa-${p.id}">Fazer esta prova</a></div>`).join('')}</div></section>
      <section class="bloco"><h2>Simulados com questões inéditas</h2><p class="fraco">Questões escritas para este site, sorteadas entre as que você ainda não respondeu.</p>
        <div class="provas">${formatos.map(f => `<div class="opcao"><h3>${esc(f.nome)}</h3><p class="dados">${esc(f.base)}</p><a class="botao claro" href="#capa-${f.id}">Fazer simulado</a></div>`).join('')}</div></section>
      ${feitas.length ? `<section class="bloco"><div class="bloco-topo"><h2>Provas que você já fez</h2></div>${historicoProvas(feitas)}</section>` : ''}`);
    return 'Prova';
  };
  const historicoProvas = lista => `<ul class="itens">${lista.map(r => `<li><a class="item" href="#resultado-${r.id}"><strong>${esc(r.nome)}</strong><span class="fraco num">${longa(C.dia(r.fim))}</span><span class="num">${r.pontos} de ${r.maximo} pontos</span></a></li>`).join('')}</ul>`;

  telas.capa = id => {
    const f = formatos.find(x => x.id === id), p = provas.find(x => x.id === id);
    if (!f && !p) { ir('prova'); return false; }
    const x = f || p, ce = p && p.tipo === 'certoErrado';
    const secoes = f ? f.secoes.map(s => ({ nome: s.nome, n: s.n, peso: s.peso, id: s.id })) : p.secoes.map(s => ({ nome: s.nome, n: s.ate - s.de + 1, peso: s.peso, id: s.id }));
    const nomeSecoes = r => r.nome || secoes.filter(s => r.secoes.includes(s.id)).map(s => s.nome).join(' e ');
    const nome = f ? f.nome : `${p.banca} ${p.ano}, ${p.cargo}`;
    mostrar(`<div class="leitura-longa"><div class="cabeca"><a href="#prova">Todas as provas</a><h1 style="margin-top:12px">${esc(nome)}</h1>
        <p>${f ? esc(f.base) + (f.fonte ? ` ${externo(f.fonte[1], f.fonte[0])}.` : '') : `Aplicada em ${longa(p.aplicada)}. ${esc(p.caderno)}. ${esc(p.aviso || '')}`}</p></div>
      <div class="papel"><h2>Leia antes de começar</h2>
        <div class="rolavel"><table class="tabela-larga"><thead><tr><th scope="col">Matéria</th><th scope="col">${ce ? 'Itens' : 'Questões'}</th><th scope="col">Peso</th></tr></thead><tbody>${secoes.map(s => `<tr><td>${esc(s.nome)}</td><td class="num">${s.n}</td><td class="num">${s.peso}</td></tr>`).join('')}</tbody></table></div>
        <ul><li>Tempo de prova: ${horas(x.minutos)}.</li>
          ${x.regras.map(r => `<li>${r.tipo === 'naoZerar' ? 'Zerar qualquer matéria elimina.' : `${esc(nomeSecoes(r))}: mínimo de ${r.min} ${r.tipo === 'acertos' ? 'acertos' : 'pontos'}.`}</li>`).join('')}
          ${p ? '<li>Abra o caderno oficial em outra aba ou no computador e marque as respostas no cartão.</li>' : '<li>Marque as alternativas na questão ou direto no cartão-resposta.</li>'}
          <li>Você pode pausar. No dia da prova, não vai poder.</li></ul>
        <div class="acoes"><button class="botao" data-acao="comecar-prova" data-id="${esc(id)}">Começar a prova</button>${p ? externo(p.pdf, p.pdf2 ? 'Abrir caderno, itens 1 a 50' : 'Abrir caderno oficial', 'botao claro') : ''}${p && p.pdf2 ? externo(p.pdf2, 'Abrir itens 51 a 120', 'botao claro') : ''}</div>
      </div></div>`);
    return nome;
  };

  // ---------- prova em andamento ----------
  let prova = null, prazo = null, desdeQuestao = Date.now();
  async function comecarProva(id) {
    if (store.rascunho('prova') && !(await confirmar({ titulo: 'Já existe uma prova pausada', texto: '<p>Começar outra apaga as marcações da prova pausada.</p>', sim: 'Começar outra' }))) return;
    const f = formatos.find(x => x.id === id), p = provas.find(x => x.id === id);
    const base = { id: Date.now().toString(36), ref: id, minutos: (f || p).minutos, restante: (f || p).minutos * 60, inicio: Date.now(), marcadas: {}, riscadas: {}, tempos: {}, atual: 1 };
    if (f) {
      const s = C.montarSimulado({ questoes, temas, formato: f, hist: store.atual().hist, sorteio: C.sorteador(Date.now() % 4294967296) });
      prova = { ...base, origem: 'simulado', nome: f.nome, tipo: 'multipla', ids: s.ids, secoes: s.secoes, regras: f.regras, gabarito: s.ids.map(x => LETRAS[porId.get(x).c]).join('') };
    } else prova = { ...base, origem: 'oficial', nome: `${p.banca} ${p.ano}, ${p.cargo}`, tipo: p.tipo, secoes: p.secoes, regras: p.regras, gabarito: p.gabarito };
    prova.respostas = Array(prova.gabarito.length).fill(null);
    store.rascunho('prova', prova);
    ir('fazer');
  }
  const idNaProva = (r, n) => (r.origem === 'oficial' ? `of:${r.ref}:${n}` : r.ids[n - 1]);
  function guardarProva() { if (prova && prazo) { prova.restante = Math.max(0, Math.round((prazo - Date.now()) / 1000)); store.rascunho('prova', prova); } }
  function pausarRelogio() { if (prazo) { guardarProva(); prazo = null; } }
  function baterRelogio() {
    if (!prova || !prazo) return;
    const falta = Math.round((prazo - Date.now()) / 1000), r = $('[data-relogio]');
    if (r) { r.textContent = C.relogio(falta); r.classList.toggle('acabando', falta < 600); }
    if (falta % 5 === 0) guardarProva();
    if (falta <= 0) { avisar('Tempo esgotado. A prova foi entregue.'); entregar(); }
  }
  telas.fazer = () => {
    prova = store.rascunho('prova');
    if (!prova) { ir('prova'); return false; }
    if (!prazo) prazo = Date.now() + prova.restante * 1000;
    desdeQuestao = Date.now();
    const oficial = prova.origem === 'oficial', p = oficial && provas.find(x => x.id === prova.ref);
    mostrar(`<div class="barra-prova"><span class="titulo">${esc(prova.nome)}</span><span class="relogio" data-relogio aria-label="Tempo restante">${C.relogio(prova.restante)}</span>
        ${oficial ? '' : '<button class="botao claro abrir-cartao" data-acao="abrir-cartao">Cartão</button>'}<button class="botao claro" data-acao="pausar">Pausar</button><button class="botao" data-acao="entregar">Entregar</button></div>
      <div class="em-prova${oficial ? ' so-cartao' : ''}">
        <div data-lugar-questao>${oficial ? `<h1 style="font-size:1.6rem">Leia no caderno, marque no cartão</h1><p style="margin-top:12px">${externo(p.pdf, p.pdf2 ? 'Abrir itens 1 a 50' : 'Abrir o caderno oficial', 'botao')}</p>${p.pdf2 ? `<p>${externo(p.pdf2, 'Abrir itens 51 a 120', 'botao')}</p>` : ''}<p>No computador, deixe o PDF ao lado desta janela. No celular, alterne entre as abas: o relógio continua correndo.</p><p class="fraco">Confira se o caderno é o ${esc(p.caderno.toLowerCase())}. ${esc(p.aviso || '')}</p>` : ''}</div>
        <div class="lado" data-lugar-cartao></div></div>`);
    if (!oficial) desenharQuestao();
    desenharCartao();
    return prova.nome;
  };
  function desenharQuestao() {
    const n = prova.atual, q = questao(prova.ids[n - 1]), total = prova.ids.length, sec = prova.secoes.find(s => n >= s.de && n <= s.ate);
    const duvida = prova.marcadas[n];
    $('[data-lugar-questao]').innerHTML = comTexto(q, `<article class="questao"><p><strong>Questão ${n}</strong> <span class="fraco">de ${total}, ${esc(sec.nome)}</span></p>
      ${corpoQuestao(q, { marcada: prova.respostas[n - 1], riscadas: prova.riscadas[n] })}
      <div class="navegacao"><button class="botao claro" data-acao="ir-questao" data-n="${n - 1}"${n === 1 ? ' disabled' : ''}>Anterior</button>
        <button class="botao claro" data-acao="duvida" aria-pressed="${Boolean(duvida)}">${duvida ? 'Tirar a dúvida' : 'Marcar dúvida'}</button>
        <button class="botao" data-acao="ir-questao" data-n="${n + 1}"${n === total ? ' disabled' : ''}>Próxima</button></div></article>`);
  }
  function cartaoHtml(r, { corrigido = false, gabarito = false } = {}) {
    const opcoes = r.tipo === 'certoErrado' ? ['C', 'E'] : LETRAS, feitas = r.respostas.filter(Boolean).length;
    return `<div class="cartao"><div class="cartao-topo"><h2>Cartão-resposta</h2><span class="num">${corrigido ? `${r.acertos} certas` : `${feitas} de ${r.respostas.length}`}</span></div>
      <div class="colunas">${r.secoes.map(s => `<h3>${esc(s.nome)}</h3>${Array.from({ length: s.ate - s.de + 1 }, (_, k) => {
        const n = s.de + k, v = r.respostas[n - 1], certa = r.gabarito[n - 1];
        return `<div class="linha-q${!corrigido && r.origem !== 'oficial' && n === r.atual ? ' atual' : ''}" data-linha="${n}">${r.origem === 'oficial' || corrigido ? `<span class="ir">${n}</span>` : `<button class="ir" data-acao="ir-questao" data-n="${n}" aria-label="Ir para a questão ${n}">${n}${r.marcadas[n] ? '<span class="duvida" title="Dúvida"> ?</span>' : ''}</button>`}
          <span class="bolhas" role="radiogroup" aria-label="Questão ${n}">${opcoes.map(o => (corrigido
            ? `<span class="bolha ${v === o ? (certa === o || certa === '*' ? 'ok' : 'nao') : ''}${gabarito && certa === o ? ' gab' : ''}"><span>${o}</span></span>`
            : `<button class="bolha" role="radio" aria-checked="${v === o}" aria-label="${o}" data-acao="marcar-cartao" data-n="${n}" data-v="${o}"><span>${o}</span></button>`)).join('')}</span>${corrigido && certa === '*' ? '<span class="nota">anulada</span>' : ''}</div>`;
      }).join('')}`).join('')}</div></div>`;
  }
  function desenharCartao() {
    const lugar = $('[data-lugar-cartao]');
    if (!lugar) return;
    const caixa = $('.cartao', lugar), y = caixa ? caixa.scrollTop : 0;
    lugar.innerHTML = cartaoHtml(prova);
    const nova = $('.cartao', lugar);
    nova.scrollTop = y;
    const linha = $('.linha-q.atual', nova);
    if (linha && nova.scrollHeight > nova.clientHeight) { const a = linha.offsetTop - nova.offsetTop; if (a < nova.scrollTop + 60 || a > nova.scrollTop + nova.clientHeight - 60) nova.scrollTop = a - nova.clientHeight / 2; }
  }
  function atualizarLinha(n) {
    // Troca só a linha marcada, para não perder o foco nem a posição da rolagem.
    document.querySelectorAll(`[data-linha="${n}"] .bolha`).forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === prova.respostas[n - 1])));
    document.querySelectorAll('.cartao-topo .num').forEach(x => { x.textContent = `${prova.respostas.filter(Boolean).length} de ${prova.respostas.length}`; });
  }
  function somarTempoQuestao() {
    if (prova.origem === 'oficial') return;
    prova.tempos[prova.atual] = (prova.tempos[prova.atual] || 0) + Math.min(900, Math.round((Date.now() - desdeQuestao) / 1000));
    desdeQuestao = Date.now();
  }
  function irQuestao(n) {
    if (n < 1 || n > prova.gabarito.length || prova.origem === 'oficial') return;
    somarTempoQuestao();
    prova.atual = n;
    guardarProva();
    if (painel.open) painel.close();
    desenharQuestao(); desenharCartao();
    window.scrollTo(0, 0);
  }
  function marcarProva(n, v) {
    prova.respostas[n - 1] = prova.respostas[n - 1] === v ? null : v;
    guardarProva();
    atualizarLinha(n);
    if (prova.origem !== 'oficial' && n === prova.atual) document.querySelectorAll('.alt').forEach(b => b.setAttribute('aria-checked', String(b.dataset.v === prova.respostas[n - 1])));
  }
  async function pedirEntrega() {
    const vazias = prova.respostas.filter(r => !r).length;
    if (await confirmar({ titulo: 'Entregar a prova?', texto: `<p>${vazias ? `Há ${plural(vazias, 'questão em branco', 'questões em branco')}.` : 'Todas as questões estão marcadas.'} Depois de entregar, não dá para mudar as respostas.</p>`, sim: 'Entregar', nao: 'Continuar a prova' })) entregar();
  }
  function entregar() {
    somarTempoQuestao(); guardarProva(); descarregar();
    const r = C.corrigir(prova, prova.respostas), fim = Date.now();
    const respostas = [];
    prova.respostas.forEach((v, i) => {
      const certa = prova.gabarito[i];
      if (!v || certa === '*') return;
      const id = idNaProva(prova, i + 1), q = questao(id);
      respostas.push({ q: id, te: q.t || null, r: v, c: v === certa ? 1 : 0, s: prova.tempos[i + 1] || 0, m: 'prova' });
    });
    const registro = { id: prova.id, fim, origem: prova.origem, ref: prova.ref, nome: prova.nome, tipo: prova.tipo, ids: prova.ids, secoes: prova.secoes, regras: prova.regras, gabarito: prova.gabarito, respostas: prova.respostas, usado: prova.minutos * 60 - prova.restante, pontos: r.pontos, maximo: r.maximo, aprovado: r.aprovado };
    prazo = null;
    store.rascunho('prova', null);
    prova = null;
    store.guardarProva(registro);
    if (respostas.length) store.responderVarias(respostas);
    ir('resultado-' + registro.id);
  }

  // ---------- resultado ----------
  telas.resultado = id => {
    const reg = store.atual().provas.find(x => x.id === id);
    if (!reg) { ir('prova'); return false; }
    const r = C.corrigir(reg, reg.respostas), erradas = r.erradas.map(n => ({ id: idNaProva(reg, n), marcada: reg.respostas[n - 1], numero: n }));
    ultimasErradas = erradas.map(x => x.id);
    mostrar(`<div class="cabeca"><a href="#prova">Todas as provas</a><h1 style="margin-top:12px;font-size:1.5rem">${esc(reg.nome)}</h1>
        <p class="nota-final"><b class="num">${r.pontos}</b><span>de ${r.maximo} pontos</span></p>
        <p class="situacao-final ${r.aprovado ? 'sim' : 'nao'}">${r.aprovado ? '✓ Atingiu os mínimos do edital' : '✕ Ficou abaixo do mínimo'}</p>
        ${r.motivos.length ? `<ul>${r.motivos.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
        <p class="fraco">Feita em ${longa(C.dia(reg.fim))}, em ${C.formatarTempo(reg.usado)}. ${plural(r.acertos, 'acerto', 'acertos')}, ${plural(r.erros, 'erro', 'erros')} e ${plural(r.brancos, 'em branco', 'em branco')}.</p></div>
      <div class="rolavel"><table class="tabela-larga"><thead><tr><th scope="col">Matéria</th><th scope="col">Certas</th><th scope="col">Erradas</th><th scope="col">Em branco</th><th scope="col">Pontos</th></tr></thead><tbody>${r.secoes.map(s => `<tr><td>${esc(s.nome)}</td><td class="num">${s.acertos}</td><td class="num">${s.erros}</td><td class="num">${s.brancos}</td><td class="num">${s.pontos} de ${s.maximo}</td></tr>`).join('')}</tbody></table></div>
      <section class="bloco" style="margin-top:34px"><h2>${erradas.length ? `O que você errou (${erradas.length})` : 'Você não errou nenhuma'}</h2>
        ${erradas.length ? `<p>Só os erros aparecem aqui, e todos já entraram na revisão.</p><div class="acoes" style="margin:0 0 18px"><button class="botao" data-acao="refazer-erradas">Refazer as erradas</button></div>${listaErradas(erradas)}` : ''}</section>
      <details class="tabela" data-cartao-final="${esc(id)}"><summary>Ver o cartão-resposta corrigido</summary><p style="margin-top:10px"><button class="botao claro" data-acao="mostrar-gabarito" data-id="${esc(id)}">Mostrar o gabarito</button></p><div class="so-cartao" data-cartao-corrigido>${cartaoHtml({ ...reg, acertos: r.acertos }, { corrigido: true })}</div></details>`);
    return 'Resultado';
  };

  // ---------- provas anteriores ----------
  telas.antigas = () => {
    mostrar(`<div class="cabeca"><h1>Provas anteriores do Banco do Nordeste</h1><p>Editais, cadernos e gabaritos nos sites oficiais. A de 2014 merece atenção: foi feita pela FGV, que organiza o próximo concurso.</p></div>
      ${provas.map(p => `<section class="bloco"><div class="bloco-topo"><h2>${esc(p.banca)} ${p.ano}</h2><a href="#capa-${p.id}">Fazer esta prova</a></div>
        <p style="margin-top:12px">${esc(p.cargo)}, aplicada em ${longa(p.aplicada)}. ${p.gabarito.length} ${p.tipo === 'certoErrado' ? 'itens de certo ou errado' : 'questões de múltipla escolha'}.</p>${p.aviso ? `<p class="fraco">${esc(p.aviso)}</p>` : ''}
        <ul>${p.documentos.map(d => `<li>${externo(d[1], d[0])}</li>`).join('')}</ul></section>`).join('')}
      <section class="bloco"><div class="bloco-topo"><h2>Outros concursos</h2></div><ul style="margin-top:12px">${outrosConcursos.map(o => `<li>${esc(o.banca)} ${o.ano}, ${esc(o.cargo)}: ${externo(o.link, 'página do banco')}</li>`).join('')}</ul></section>`);
    return 'Provas anteriores';
  };

  // ---------- pesquisar ----------
  let termoAtual = '';
  telas.pesquisar = () => {
    mostrar(`<div class="cabeca"><h1>Pesquisar</h1><p>Procure um termo nos resumos e nas questões do site ou leve a busca para a internet.</p></div>
      <form class="busca" data-form="busca" role="search"><input id="busca" name="q" type="search" aria-label="O que você quer entender?" placeholder="Ex.: alienação fiduciária" value="${esc(termoAtual)}"><button class="botao">Pesquisar</button></form><div data-achados></div>`);
    if (termoAtual) achados(termoAtual); else $('#busca').focus({ preventScroll: true });
    return 'Pesquisar';
  };
  function achados(termo) {
    termoAtual = termo.trim();
    const r = C.buscar(termoAtual, { temas, teoria, questoes }), lugar = $('[data-achados]');
    if (!termoAtual) { lugar.innerHTML = ''; return; }
    lugar.innerHTML = `${r.resumos.length ? `<section class="bloco"><div class="bloco-topo"><h2>Nos resumos</h2></div><ul class="itens">${r.resumos.map(x => `<li><a class="item" href="#tema-${x.tema}"><div><strong>${esc(x.nome)}</strong><br>${esc(x.trecho)}</div></a></li>`).join('')}</ul></section>` : ''}
      ${r.questoes.length ? `<section class="bloco"><div class="bloco-topo"><h2>${plural(r.questoes.length, 'questão encontrada', 'questões encontradas')}</h2><button class="simples" data-acao="treinar-achadas">Responder ${r.questoes.length === 1 ? 'a questão' : 'estas questões'}</button></div><ul class="itens">${r.questoes.slice(0, 12).map(q => `<li><div class="item">${esc(resumoDe(q).slice(0, 170))}…</div></li>`).join('')}</ul></section>` : ''}
      ${!r.resumos.length && !r.questoes.length ? `<p>Nada no site sobre “${esc(termoAtual)}”. Tente uma palavra só ou procure na internet.</p>` : ''}
      <section class="bloco"><div class="bloco-topo"><h2>Na internet</h2></div><ul style="margin-top:12px">${linksBusca(termoAtual)}</ul></section>`;
  }

  // ---------- perfil ----------
  telas.perfil = () => {
    const p = store.atual(), e = numeros(), lista = store.lista(), sincroniza = nuvem.ativa();
    const maxQ = Math.max(5, ...e.dias.map(d => d.certas + d.erradas)), maxT = Math.max(600, ...e.dias.map(d => d.tempo));
    const eixo = `<div class="eixo" aria-hidden="true">${e.dias.map((d, i) => `<span>${(e.dias.length - 1 - i) % 3 === 0 ? curta(d.dia) : ''}</span>`).join('')}</div>`;
    const nomesModo = { estudo: 'estudo', revisao: 'revisão', prova: 'provas' };
    const tempos = Object.entries(e.tempo.porModo).filter(x => x[1]).map(([m, s]) => `${C.formatarTempo(s)} de ${nomesModo[m] || m}`);
    mostrar(`<div class="cabeca"><h1>${esc(p.cfg.nome)}</h1></div>
      ${e.total || e.tempo.total ? `<p class="frase">Você respondeu <b>${plural(e.total, 'questão', 'questões')}</b> em <b>${C.formatarTempo(e.tempo.total)}</b> de estudo: <b>${plural(e.certas, 'certa', 'certas')}</b> e <b>${plural(e.erradas, 'errada', 'erradas')}</b>, ou ${pct(e.certas, e.total)}% de acerto.</p>
      <p class="fraco">${e.sequencia > 1 ? `${e.sequencia} dias seguidos de estudo. ` : ''}${tempos.length ? `Tempo dividido em ${tempos.join(', ')}.` : ''}</p>
      <div class="graficos">
        <section class="grafico"><h2>Questões por dia</h2><p class="legenda"><span><i class="fundo-certo"></i>certas</span><span><i class="fundo-errado"></i>erradas</span></p>
          <div class="barras">${e.dias.map(d => { const t = d.certas + d.erradas, rot = `${curta(d.dia)}: ${plural(d.certas, 'certa', 'certas')} e ${plural(d.erradas, 'errada', 'erradas')}`; return `<button class="barra" aria-label="${rot}"><span class="dica">${rot}</span>${d.erradas ? `<i class="fundo-errado" style="height:${92 * d.erradas / maxQ}%"></i>` : ''}${d.certas ? `<i class="fundo-certo" style="height:${92 * d.certas / maxQ}%"></i>` : ''}${t ? '' : ''}</button>`; }).join('')}</div>${eixo}
          <details class="tabela"><summary>Ver em tabela</summary><div class="rolavel"><table><thead><tr><th scope="col">Dia</th><th scope="col">Certas</th><th scope="col">Erradas</th></tr></thead><tbody>${e.dias.filter(d => d.certas + d.erradas).map(d => `<tr><td>${longa(d.dia)}</td><td class="num">${d.certas}</td><td class="num">${d.erradas}</td></tr>`).join('') || '<tr><td colspan="3">Sem respostas nos últimos 14 dias</td></tr>'}</tbody></table></div></details></section>
        <section class="grafico"><h2>Tempo de estudo por dia</h2><p class="legenda fraco">Só conta com o site aberto e em uso</p>
          <div class="barras">${e.dias.map(d => { const rot = `${curta(d.dia)}: ${C.formatarTempo(d.tempo)}`; return `<button class="barra" aria-label="${rot}"><span class="dica">${rot}</span>${d.tempo ? `<i class="fundo-tempo" style="height:${Math.max(2, 92 * d.tempo / maxT)}%"></i>` : ''}</button>`; }).join('')}</div>${eixo}
          <details class="tabela"><summary>Ver em tabela</summary><div class="rolavel"><table><thead><tr><th scope="col">Dia</th><th scope="col">Tempo</th></tr></thead><tbody>${e.dias.filter(d => d.tempo).map(d => `<tr><td>${longa(d.dia)}</td><td class="num">${C.formatarTempo(d.tempo)}</td></tr>`).join('') || '<tr><td colspan="2">Sem estudo nos últimos 14 dias</td></tr>'}</tbody></table></div></details></section>
      </div>
      <section class="bloco"><div class="bloco-topo"><h2>Por matéria</h2></div><div class="rolavel"><table class="tabela-larga"><thead><tr><th scope="col">Matéria</th><th scope="col">Certas</th><th scope="col">Erradas</th><th scope="col">Acerto</th></tr></thead><tbody>${areas.map(a => { const x = e.porArea[a.id] || { certas: 0, erradas: 0 }, n = x.certas + x.erradas; return `<tr><td>${esc(a.nome)}</td><td class="num">${x.certas}</td><td class="num">${x.erradas}</td><td class="num">${n ? pct(x.certas, n) + '%' : 'sem respostas'}</td></tr>`; }).join('')}</tbody></table></div></section>` : `<div class="vazio bloco"><h2>Suas estatísticas aparecem aqui</h2><p style="margin-top:8px">Responda a primeira questão para começar a medir acertos, erros e tempo de estudo.</p><p><a class="botao" href="#estudar">Escolher assunto</a></p></div>`}
      ${p.provas.length ? `<section class="bloco"><div class="bloco-topo"><h2>Provas feitas</h2></div>${historicoProvas(p.provas.slice().reverse())}</section>` : ''}
      <section class="bloco"><div class="bloco-topo"><h2>Usar em outro aparelho</h2></div>
        <p style="margin-top:12px">${sincroniza ? 'Seu progresso é sincronizado pela sua conta Claude. Abra este mesmo endereço no outro aparelho, com a mesma conta.' : 'O progresso fica guardado só neste navegador. Para somar celular e computador, envie o perfil de um e traga no outro. Pode repetir quando quiser: nada é contado duas vezes.'}</p>
        <div class="acoes"><button class="botao" data-acao="levar">Enviar meu perfil</button><button class="botao claro" data-acao="trazer">Trazer de outro aparelho</button></div></section>
      <section class="bloco"><div class="bloco-topo"><h2>Perfis neste aparelho</h2></div>
        <ul class="perfis">${lista.map(x => `<li><span class="inicial">${inicial(x.nome)}</span><span class="nome">${esc(x.nome)}</span>${x.id === p.id ? '<span class="fraco">em uso</span>' : `<button class="simples" data-acao="trocar-perfil" data-id="${esc(x.id)}">Usar este</button>`}</li>`).join('')}</ul>
        <div class="acoes"><button class="botao claro" data-acao="novo-perfil">Criar outro perfil</button><button class="botao claro" data-acao="editar-perfil">Editar ${esc(p.cfg.nome)}</button></div>
        <p style="margin-top:18px"><button class="simples" data-acao="zerar">Zerar meu progresso</button><br><button class="simples" data-acao="apagar-perfil">Apagar este perfil</button></p></section>
      ${store.guarda() ? '' : '<p class="erro-campo">Este navegador não está deixando o site guardar dados. O progresso some ao fechar a página: envie seu perfil para não perder.</p>'}`);
    return 'Perfil';
  };
  function editarPerfil(novo) {
    abrirPainel(`${cabecaPainel(novo ? 'Criar outro perfil' : 'Editar perfil')}<form data-form="${novo ? 'criar' : 'editar'}">${camposPerfil(novo ? {} : store.atual().cfg)}<button class="botao">${novo ? 'Criar perfil' : 'Salvar'}</button></form>`);
  }
  const nomeArquivo = () => `gabarita-${C.normalizar(store.atual().cfg.nome).replace(/[^a-z0-9]+/g, '-')}-${hoje()}.json`;
  function levar() {
    const podeEnviar = !noClaude && navigator.canShare && navigator.canShare({ files: [new File(['{}'], 'a.json', { type: 'application/json' })] });
    abrirPainel(`${cabecaPainel('Enviar meu perfil')}<p>Mande o ${noClaude ? 'texto' : 'arquivo'} para o outro aparelho, por mensagem ou e-mail. Lá, abra o Gabarita e toque em “Trazer de outro aparelho”.</p>
      <div class="acoes">${podeEnviar ? '<button class="botao" data-acao="compartilhar">Enviar arquivo</button>' : ''}${noClaude ? '' : `<button class="botao${podeEnviar ? ' claro' : ''}" data-acao="baixar">Baixar arquivo</button>`}<button class="botao${noClaude ? '' : ' claro'}" data-acao="copiar-perfil">Copiar como texto</button></div>`);
  }
  function trazer() {
    abrirPainel(`${cabecaPainel('Trazer meu perfil')}<p>Escolha o arquivo que veio do outro aparelho ou cole o texto copiado. Se o perfil já existir aqui, os dois são somados.</p>
      <form data-form="importar"><div class="campo"><label for="f-arquivo">Arquivo do perfil</label><input id="f-arquivo" type="file" accept=".json,application/json"></div>
      <div class="campo"><label for="f-texto">Ou cole o texto</label><textarea id="f-texto" name="texto"></textarea></div><p class="erro-campo" data-erro hidden></p><button class="botao">Trazer perfil</button></form>`);
  }
  function importar(texto) {
    try {
      const r = store.importar(texto);
      painel.close(); sessao = null;
      avisar(r.novo ? `Perfil de ${r.nome} trazido para este aparelho.` : `Progresso de ${r.nome} somado.`);
      ir('inicio'); desenhar();
    } catch (e) { const x = $('[data-erro]'); if (x) { x.hidden = false; x.textContent = 'Isso não é um perfil do Gabarita. Confira se copiou o texto inteiro ou escolha o arquivo .json.'; } }
  }

  // ---------- sobre ----------
  telas.sobre = () => {
    mostrar(`<div class="leitura-longa"><div class="cabeca"><h1>De onde vêm as questões</h1></div>
      <h2>Questões inéditas</h2><p>As ${questoes.length} questões de estudo e de simulado foram escritas com ajuda de inteligência artificial, com base nos programas de 2014, 2018 e 2024 e no estilo da última prova da FGV para o banco. Não são questões oficiais. Os cálculos das questões de matemática foram refeitos por programa, e as principais mudanças recentes nas regras foram pesquisadas em ${longa(concurso.conferidoEm)}. As demais regras não tiveram uma conferência à parte. Pode haver erro: na dúvida, vale a fonte.</p>
      <h2>Provas reais</h2><p>O texto das provas pertence às bancas e não é copiado aqui. O site leva ao caderno oficial e corrige suas marcações pelo gabarito definitivo, com as questões anuladas contadas para todos, como mandam os editais.</p>
      <h2>Quando o edital sair</h2><p>O formato, os pesos e o programa podem mudar. Até lá, o simulado segue a prova de 2014, a última da FGV para o banco.</p>
      <h2>Seus dados</h2><p>${nuvem.ativa() ? 'Nome, respostas e tempo de estudo ficam neste navegador e na sua área privada desta página no Claude, que só a sua conta lê.' : 'Nome, respostas e tempo de estudo ficam no seu navegador. O site não tem servidor próprio e não envia essas informações a ninguém. Limpar os dados do navegador apaga o progresso: envie seu perfil de vez em quando para ter uma cópia.'}</p>
      <p class="fraco">Site independente, sem vínculo com o Banco do Nordeste, a FGV, a Cesgranrio ou o Cebraspe.</p></div>`);
    return 'Sobre';
  };

  // ---------- ações ----------
  const idsDe = f => questoes.filter(f).map(q => q.id);
  const sorteadas = (ids, n) => { const vistas = {}; store.atual().hist.forEach(h => { vistas[h.q] = h.t; }); return C.embaralhar(ids, Math.random).sort((a, b) => (vistas[a] || 0) - (vistas[b] || 0)).slice(0, n); };
  // Mantém juntas as questões do mesmo texto.
  const agruparTextos = ids => { const ordem = {}; ids.forEach((id, i) => { const x = porId.get(id) && porId.get(id).x; if (x && !(x in ordem)) ordem[x] = i; }); return ids.map((id, i) => [id, porId.get(id) && porId.get(id).x ? ordem[porId.get(id).x] : i]).sort((a, b) => a[1] - b[1]).map(x => x[0]); };
  async function copiar(texto, ok) { try { await navigator.clipboard.writeText(texto); avisar(ok); } catch (e) { avisar('O navegador não deixou copiar. Selecione e copie à mão.'); } }

  const acoes = {
    pular: () => principal.focus(),
    fechar: () => painel.close(),
    trazer, levar,
    'editar-perfil': () => editarPerfil(false),
    'novo-perfil': () => editarPerfil(true),
    'trocar-perfil': b => { descarregar(); sessao = null; prova = null; store.trocar(b.dataset.id); avisar(`Agora com o perfil de ${store.atual().cfg.nome}.`); desenhar(); },
    async zerar() { if (await confirmar({ titulo: 'Zerar o progresso?', texto: '<p>Apaga respostas, revisões, provas e tempo de estudo deste perfil. Não dá para desfazer.</p>', sim: 'Zerar progresso' })) { sessao = null; store.rascunho('sessao', null); store.rascunho('prova', null); store.zerar(); avisar('Progresso zerado.'); desenhar(); } },
    async 'apagar-perfil'() { const p = store.atual(); if (await confirmar({ titulo: `Apagar o perfil de ${p.cfg.nome}?`, texto: '<p>O perfil e todo o progresso saem deste aparelho. Não dá para desfazer.</p>', sim: 'Apagar perfil' })) { sessao = null; prova = null; store.apagar(p.id); avisar('Perfil apagado.'); ir('inicio'); desenhar(); } },
    treinar: b => comecarSessao('estudo', temaDe.get(b.dataset.tema).nome, agruparTextos(sorteadas(idsDe(q => q.t === b.dataset.tema), 99))),
    misturar: b => { const a = areas.find(x => x.id === b.dataset.area); comecarSessao('estudo', a.nome, agruparTextos(sorteadas(idsDe(q => temaDe.get(q.t).area === a.id), 20))); },
    'treinar-achadas': () => comecarSessao('estudo', `Pesquisa: ${termoAtual}`, C.buscar(termoAtual, { temas, teoria, questoes }).questoes.map(q => q.id)),
    'revisar-fila': () => comecarSessao('revisao', 'Revisão de hoje', C.paraRevisar(store.atual().hist, hoje()).filter(questao)),
    'revisar-todas': () => { const f = C.filaRevisao(store.atual().hist); comecarSessao('revisao', 'Revisão', Object.keys(f).filter(id => !f[id].dominada && questao(id))); },
    'revisar-area': b => { const f = C.filaRevisao(store.atual().hist); comecarSessao('revisao', 'Revisão', Object.keys(f).filter(id => { const q = questao(id); return q && !f[id].dominada && (q.t ? temaDe.get(q.t).area : 'ti') === b.dataset.area; })); },
    'refazer-erradas': () => comecarSessao('revisao', 'Refazer as erradas', ultimasErradas.slice()),
    marcar: b => {
      if (location.hash === '#fazer') { marcarProva(prova.atual, b.dataset.v); return; }
      const id = sessao.ids[sessao.i], r = sessao.respostas[id] || (sessao.respostas[id] = {});
      r.marcada = b.dataset.v;
      document.querySelectorAll('.alt').forEach(x => x.setAttribute('aria-checked', String(x.dataset.v === r.marcada)));
      const ok = $('[data-acao="responder"]'); if (ok) ok.disabled = false;
    },
    riscar: b => {
      const v = b.dataset.v, naProva = location.hash === '#fazer';
      const dono = naProva ? prova.riscadas : (sessao.respostas[sessao.ids[sessao.i]] || (sessao.respostas[sessao.ids[sessao.i]] = {}));
      const chave = naProva ? prova.atual : 'riscadas', atual = dono[chave] || [];
      dono[chave] = atual.includes(v) ? atual.filter(x => x !== v) : [...atual, v];
      b.closest('li').classList.toggle('riscada', dono[chave].includes(v));
      b.setAttribute('aria-pressed', String(dono[chave].includes(v)));
      if (naProva) guardarProva();
    },
    responder: responderSessao,
    'pular-questao': () => { sessao.i++; store.rascunho('sessao', sessao); desenhar(); },
    proxima: () => { sessao.i++; store.rascunho('sessao', sessao); desenhar(); },
    'encerrar-sessao': () => { sessao.i = sessao.ids.length; desenhar(); },
    tentar: () => { const r = sessao.respostas[sessao.ids[sessao.i]]; r.riscadas = [...(r.riscadas || []), r.marcada]; r.marcada = null; r.corrigida = false; redesenharSessao('.alternativas'); },
    revelar: () => { sessao.respostas[sessao.ids[sessao.i]].revelada = true; redesenharSessao('.retorno'); },
    'pesquisar-erro': b => pesquisarErro(b.dataset.id),
    'abrir-explicacao': b => { const li = b.closest('[data-questao]'), x = $('[data-explicacao]', li); x.innerHTML = respostaCompleta(questao(b.dataset.id)); x.hidden = false; b.remove(); },
    'copiar-questao': b => { const q = questao(b.dataset.id), limpo = s => s.replace(/\*\*|__/g, ''); copiar(`${q.x ? textos[q.x].corpo + '\n\n' : ''}${limpo(q.q)}\n\n${q.a.map((a, i) => `${LETRAS[i]}) ${limpo(a)}`).join('\n')}\n\nMarquei ${ultimaResposta(q.id) || 'uma alternativa errada'} e errei. Explique onde está o erro.`, 'Questão copiada.'); },
    'comecar-prova': b => comecarProva(b.dataset.id),
    async 'descartar-prova'() { if (await confirmar({ titulo: 'Descartar a prova pausada?', texto: '<p>As marcações serão perdidas e a prova não entra nas estatísticas.</p>', sim: 'Descartar' })) { prova = null; store.rascunho('prova', null); desenhar(); } },
    'ir-questao': b => irQuestao(+b.dataset.n),
    'marcar-cartao': b => marcarProva(+b.dataset.n, b.dataset.v),
    duvida: () => { const n = prova.atual; if (prova.marcadas[n]) delete prova.marcadas[n]; else prova.marcadas[n] = 1; guardarProva(); desenharQuestao(); desenharCartao(); },
    'abrir-cartao': () => abrirPainel(`${cabecaPainel('Cartão-resposta')}${cartaoHtml(prova).replace('<h2>Cartão-resposta</h2>', '<span>Toque no número para ir à questão</span>')}`),
    pausar: () => { pausarRelogio(); avisar('Prova pausada. Suas marcações estão guardadas.'); ir('prova'); },
    entregar: pedirEntrega,
    'mostrar-gabarito': b => { const reg = store.atual().provas.find(x => x.id === b.dataset.id); $('[data-cartao-corrigido]').innerHTML = cartaoHtml({ ...reg, acertos: C.corrigir(reg, reg.respostas).acertos }, { corrigido: true, gabarito: true }); b.remove(); },
    async compartilhar() { try { await navigator.share({ files: [new File([store.exportar()], nomeArquivo(), { type: 'application/json' })], title: 'Meu perfil do Gabarita' }); } catch (e) { /* a pessoa desistiu */ } },
    baixar: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([store.exportar()], { type: 'application/json' })); a.download = nomeArquivo(); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); avisar('Arquivo do perfil baixado.'); },
    'copiar-perfil': () => copiar(store.exportar(), 'Perfil copiado. Cole no outro aparelho.')
  };
  document.addEventListener('click', ev => {
    if (ev.target === painel) { painel.close(); return; }
    const b = ev.target.closest('[data-acao]');
    if (!b || b.disabled) return;
    if (b.dataset.acao === 'pular') ev.preventDefault();
    acoes[b.dataset.acao](b);
  });
  document.addEventListener('submit', ev => {
    const f = ev.target.closest('[data-form]');
    if (!f) return;
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    const cfg = () => ({ nome: d.nome.trim(), dataProva: d.dataProva || '', meta: +d.meta, cor: d.cor });
    if (f.dataset.form === 'criar') { if (!d.nome.trim()) return; descarregar(); sessao = null; store.criar(cfg()); if (painel.open) painel.close(); avisar(`Perfil de ${store.atual().cfg.nome} criado.`); ir('inicio'); desenhar(); }
    if (f.dataset.form === 'editar') { if (!d.nome.trim()) return; store.configurar(cfg()); painel.close(); avisar('Perfil salvo.'); desenhar(); }
    if (f.dataset.form === 'busca') achados(d.q);
    if (f.dataset.form === 'importar') { const arq = $('#f-arquivo').files[0]; if (arq) arq.text().then(importar); else importar(d.texto); }
  });
  document.addEventListener('input', ev => { if (ev.target.matches('[data-termo]')) $('[data-links]').innerHTML = linksBusca(ev.target.value); });
  document.addEventListener('keydown', ev => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || painel.open || /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    const naProva = location.hash === '#fazer' && prova && prova.origem !== 'oficial', naSessao = location.hash === '#sessao' && sessao;
    if (!naProva && !naSessao) return;
    const alt = $(`.alt[data-v="${ev.key.toUpperCase()}"]:not(:disabled)`);
    if (ev.key.length === 1 && alt) { alt.click(); alt.focus({ preventScroll: true }); }
    else if (naProva && ev.key === 'ArrowRight') irQuestao(prova.atual + 1);
    else if (naProva && ev.key === 'ArrowLeft') irQuestao(prova.atual - 1);
  });

  addEventListener('hashchange', desenhar);
  addEventListener('storage', ev => { if (ev.key && ev.key.startsWith('gabarita.')) { store.sincronizarAba(); topo(); } });
  nuvem.ligar(store, aoSincronizar);
  desenhar();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
