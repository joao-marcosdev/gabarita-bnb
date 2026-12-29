// Provas oficiais anteriores do Banco do Nordeste.
// Aqui ficam só os endereços dos documentos, o gabarito e o assunto de cada questão.
// O texto das questões não é copiado: o caderno abre no site da própria banca.
// "*" no gabarito = questão anulada (ponto para todos, conforme os três editais).
(function (raiz, fabrica) {
  const d = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = d;
  else raiz.DADOS = Object.assign(raiz.DADOS || {}, d);
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const FGV = 'https://conhecimento.fgv.br/sites/default/files/concursos/';
  const CEB = 'https://cdn.cebraspe.org.br/concursos/BANCO_DO_NORDESTE_18/arquivos/';
  const CES = 'https://concursos.cesgranrio.org.br/media/gpoweb-prd-hibrido3/eventos/10/conteudos/';

  const provas = [
    {
      id: 'fgv-2014', ano: 2014, banca: 'FGV', cargo: 'Analista Bancário 1', caderno: 'Tipo 1 (branca)',
      aplicada: '2014-06-08', tipo: 'multipla', minutos: 240,
      destaque: 'Mesma banca do próximo concurso',
      pdf: FGV + 'analista_bancario_1_ab1001_tipo_1.pdf',
      documentos: [
        ['Edital', FGV + 'edital_versao_bnb_2014_05_07.pdf'],
        ['Caderno tipo 1', FGV + 'analista_bancario_1_ab1001_tipo_1.pdf'],
        ['Caderno tipo 2', FGV + 'analista_bancario_1_ab1001_tipo_2.pdf'],
        ['Caderno tipo 3', FGV + 'analista_bancario_1_ab1001_tipo_3.pdf'],
        ['Caderno tipo 4', FGV + 'analista_bancario_1_ab1001_tipo_4.pdf'],
        ['Gabarito definitivo', FGV + 'bnb14_gabarito_definitivo.pdf'],
        ['Página do concurso', 'https://conhecimento.fgv.br/concursos/bancodonordeste']
      ],
      gabarito: 'AACDCBCBEDBCDECECABB' + 'EDEDBBDECACCDCEACBCB' + 'CEEDCEDEADBACEBDB*DE' + 'DCCEA*CADEBADCCABABE',
      secoes: [
        { id: 'pt', nome: 'Língua Portuguesa', de: 1, ate: 20, peso: 2 },
        { id: 'mat', nome: 'Matemática', de: 21, ate: 35, peso: 1 },
        { id: 'cg', nome: 'Conhecimentos Gerais', de: 36, ate: 50, peso: 1 },
        { id: 'ce', nome: 'Conhecimentos Específicos', de: 51, ate: 80, peso: 2 }
      ],
      regras: [
        { tipo: 'acertos', secoes: ['pt'], min: 10 },
        { tipo: 'acertos', secoes: ['mat'], min: 8 },
        { tipo: 'acertos', secoes: ['cg'], min: 8 },
        { tipo: 'acertos', secoes: ['ce'], min: 15 }
      ],
      assuntos: [
        [1, 'pt-interp', 'Intenção geral do texto'], [2, 'pt-interp', 'Função de um fato citado no texto'],
        [3, 'pt-sem', 'Sentido denotativo e figurado'], [4, 'pt-morfo', 'Ortografia: emprego de SC'],
        [5, 'pt-coesao', 'Substituição de “desde que”'], [6, 'pt-coesao', 'Expressão modalizadora'],
        [7, 'pt-interp', 'Comentário sobre trecho do texto'], [8, 'pt-coesao', 'Oração reduzida e desenvolvida'],
        [9, 'pt-morfo', 'Pronomes de tratamento'], [10, 'pt-interp', 'Informação do texto'],
        [11, 'pt-coesao', 'Oposição com “mas”'], [12, 'pt-coesao', 'Ordem dos termos e coerência'],
        [13, 'pt-interp', 'Posição do autor'], [14, 'pt-interp', 'Fato e opinião'],
        [15, 'pt-morfo', 'Emprego do demonstrativo “este”'], [16, 'pt-interp', 'Leitura de charge'],
        [17, 'pt-interp', 'Oposições na charge'], [18, 'pt-morfo', 'Formação de palavras sem sufixo'],
        [19, 'pt-morfo', 'Abreviatura dos meses'], [20, 'pt-morfo', 'Pronome oblíquo após verbo no plural'],
        [21, 'mat-prop', 'Grandezas proporcionais'], [22, 'mat-est', 'Probabilidade com notas de dinheiro'],
        [23, 'mat-juros', 'Saldo devedor do cartão'], [24, 'mat-juros', 'Renda perpétua'],
        [25, 'mat-prop', 'Regra de três composta'], [26, 'mat-prop', 'Divisão proporcional às idades'],
        [27, 'mat-est', 'Média ponderada de salários'], [28, 'mat-est', 'Probabilidade de acertar senha'],
        [29, 'mat-juros', 'Taxa nominal e efetiva'], [30, 'mat-prop', 'Porcentagem em grupos'],
        [31, 'mat-desc', 'Desconto comercial composto'], [32, 'mat-juros', 'Taxa anual equivalente'],
        [33, 'mat-amort', 'Prestação no SAC'], [34, 'mat-desc', 'Preço à vista equivalente'],
        [35, 'mat-juros', 'Taxa real e aparente'],
        [36, 'cg-atual', 'Eleições na América Latina (2014)'], [37, 'cg-ne', 'Biomas: caatinga e cerrado'],
        [38, 'cg-atual', 'Economia dos Estados Unidos'], [39, 'cg-atual', 'Meta de inflação', 'Em 2014 a meta era de 4,5%, com tolerância de 2 pontos. Hoje o centro é 3%, com tolerância de 1,5 ponto e verificação contínua.'],
        [40, 'cg-ne', 'Crescimento do PIB do Nordeste'], [41, 'cg-bnb', 'Natureza e área de atuação do banco'],
        [42, 'cg-ne', 'Desertificação no semiárido'], [43, 'cg-info', 'Pesquisa por voz'],
        [44, 'cg-bnb', 'Instrumentos de atuação do banco'], [45, 'cg-info', 'Excel: formatação condicional'],
        [46, 'cg-info', 'Equações no Word e no Writer'], [47, 'cg-info', 'Linux: comando cat'],
        [48, 'cg-info', 'Tabelas em editor de texto'], [49, 'cg-info', 'Excel: referências copiadas'],
        [50, 'cg-info', 'Gerenciador de tarefas do Windows'],
        [51, 'ce-sfn', 'Intermediários e instituições auxiliares'], [52, 'ce-sfn', 'Atribuições do Banco Central'],
        [53, 'ce-jur', 'Bens que podem ser objeto de penhor'], [54, 'ce-sfn', 'Composição do CMN'],
        [55, 'ce-spb', 'Sistema de Pagamentos Brasileiro'], [56, 'ce-sfn', 'Entidades do sistema normativo'],
        [57, 'ce-jur', 'Sociedade limitada'], [58, 'ce-serv', 'Serviços bancários (anulada)'],
        [59, 'ce-cred', 'C’s do crédito'], [60, 'ce-serv', 'Receitas de serviços e tarifas'],
        [61, 'ce-jur', 'Comodato e mútuo'], [62, 'ce-cred', 'Obrigação de publicar demonstrações'],
        [63, 'ce-jur', 'Aval e fiança'], [64, 'ce-sfn', 'Instituições monetárias'],
        [65, 'ce-serv', 'Tributação do PGBL'], [66, 'ce-serv', 'CCF (anulada)'],
        [67, 'ce-jur', 'Compra e venda'], [68, 'ce-sfn', 'Objetivos do CMN'],
        [69, 'ce-jur', 'Cédula e nota de crédito comercial'], [70, 'ce-jur', 'Títulos de crédito'],
        [71, 'ce-cred', 'Análise de crédito de pessoa física'], [72, 'ce-oper', 'Desconto de duplicatas e protesto'],
        [73, 'ce-cred', 'Conta de menor relativamente incapaz'], [74, 'ce-serv', 'Cheque', 'O valor citado na questão está desatualizado: hoje a identificação do beneficiário é exigida em cheques acima de R$ 100.'],
        [75, 'ce-jur', 'Nota promissória sem lugar de emissão'], [76, 'ce-jur', 'Alienação fiduciária'],
        [77, 'ce-jur', 'Fiança e prorrogação de prazo'], [78, 'ce-rural', 'Fundo Constitucional do Nordeste'],
        [79, 'ce-jur', 'Hipoteca e escritura pública'], [80, 'ce-jur', 'Endosso feito ao banco sacado']
      ]
    },
    {
      id: 'cesgranrio-2024', ano: 2024, banca: 'Cesgranrio', cargo: 'Analista Bancário 1', caderno: 'Gabarito 2',
      aplicada: '2024-04-28', tipo: 'multipla', minutos: 240,
      destaque: 'Prova mais recente do banco',
      pdf: CES + '3d3bcfee-b58e-45bd-863a-a4c5b9af1eb5.pdf?sv=2025-01-05&se=2035-07-05T08%3A32%3A33Z&sr=c&sp=r&sig=ZXIymQdDT0HTKvfnC1PkLUCFE6IVHhuEaltrVA23ZPY%3D',
      documentos: [
        ['Edital', 'https://www.bnb.gov.br/documents/45807/5758094/Edital+n%C2%BA+1+-+Abertura+de+concurso+p%C3%BAblico+2024.pdf/e7c60060-0998-fce8-b122-d916e0b7085b?version=1.0&t=1706270846871'],
        ['Caderno (gabarito 2)', CES + '3d3bcfee-b58e-45bd-863a-a4c5b9af1eb5.pdf?sv=2025-01-05&se=2035-07-05T08%3A32%3A33Z&sr=c&sp=r&sig=ZXIymQdDT0HTKvfnC1PkLUCFE6IVHhuEaltrVA23ZPY%3D'],
        ['Gabarito preliminar', CES + 'a85913e1-e12d-45f7-8f93-687fa6941183.pdf?sv=2025-01-05&se=2035-07-05T08%3A32%3A33Z&sr=c&sp=r&sig=ZXIymQdDT0HTKvfnC1PkLUCFE6IVHhuEaltrVA23ZPY%3D'],
        ['Gabarito alterado em 13/05/2024 (cópia no QConcursos)', 'https://arquivos.qconcursos.com/prova/arquivo_gabarito/108279/cesgranrio-2024-bnb-analista-bancario-gabarito.pdf']
      ],
      aviso: 'A correção usa o gabarito alterado em 13/05/2024: a questão 52 foi anulada e a 55 passou de D para B.',
      gabarito: 'BDECDBEADE' + 'CEADBBBEDC' + 'CBECDCABDA' + 'EAADDCCEBC' + 'ABCCEBAEAC' + 'D*DEBADBAB',
      secoes: [
        { id: 'pt', nome: 'Língua Portuguesa', de: 1, ate: 10, peso: 1 },
        { id: 'mat', nome: 'Matemática e raciocínio lógico', de: 11, ate: 20, peso: 1 },
        { id: 'ce', nome: 'Conhecimentos Bancários', de: 21, ate: 60, peso: 2 }
      ],
      regras: [
        { tipo: 'pontos', secoes: ['pt', 'mat'], min: 10, nome: 'Conhecimentos Básicos' },
        { tipo: 'pontos', secoes: ['ce'], min: 40 },
        { tipo: 'pontos', secoes: ['pt', 'mat', 'ce'], min: 50, nome: 'Total da prova' },
        { tipo: 'naoZerar', secoes: ['pt', 'mat', 'ce'] }
      ],
      assuntos: [
        [1, 'pt-coesao', 'Valor de tempo entre orações'], [2, 'pt-morfo', 'Futuro do pretérito com valor de desejo'],
        [3, 'pt-interp', 'Sentimento expresso no texto'], [4, 'pt-interp', 'Tema central da crônica'],
        [5, 'pt-sem', 'Linguagem informal'], [6, 'pt-sem', 'Sentido de “sucedâneo”'],
        [7, 'pt-coesao', 'Retomada de ideia no texto'], [8, 'pt-pont', 'Emprego da vírgula'],
        [9, 'pt-interp', 'Oposição de ideias'], [10, 'pt-sint', 'Concordância verbal'],
        [11, 'mat-prop', 'Porcentagem: achar o total'], [12, 'mat-prop', 'Divisão proporcional'],
        [13, 'mat-alg', 'Crescimento exponencial e logaritmo'], [14, 'mat-alg', 'Resto de divisão'],
        [15, 'mat-alg', 'Sistema de equações'], [16, 'mat-est', 'Combinações com restrição'],
        [17, 'mat-alg', 'Sistema linear 3 x 3'], [18, 'mat-est', 'Probabilidade com letras'],
        [19, 'mat-prop', 'Aumentos e desconto sucessivos'], [20, 'mat-juros', 'Taxas equivalentes'],
        [21, 'ce-sfn', 'Copom e taxa Selic'], [22, 'ce-sfn', 'Banco Central e CVM'],
        [23, 'ce-sfn', 'Instituições financeiras federais'], [24, 'ce-dig', 'Open Finance'],
        [25, 'ce-dig', 'Novas tecnologias e regulação'], [26, 'ce-dig', 'SCD e SEP'],
        [27, 'ce-dig', 'Blockchain'], [28, 'ce-spb', 'Pix e TED'],
        [29, 'ce-dig', 'Shadow banking'], [30, 'ce-serv', 'CDB e Fundo Garantidor'],
        [31, 'ce-dig', 'Funções da moeda'], [32, 'ce-serv', 'Serviços essenciais gratuitos'],
        [33, 'ce-serv', 'Rendimento da poupança'], [34, 'ce-serv', 'Tipos de fundo de investimento'],
        [35, 'ce-serv', 'Recibo de Depósito Bancário'], [36, 'ce-etica', 'Integridade e alta administração'],
        [37, 'ce-etica', 'Comissão de Ética do banco'], [38, 'ce-serv', 'Título de capitalização'],
        [39, 'ce-etica', 'Gestão da ética'], [40, 'ce-serv', 'Rentabilidade líquida de imposto'],
        [41, 'ce-etica', 'Eixos da estratégia ASG'], [42, 'ce-serv', 'PGBL e VGBL'],
        [43, 'ce-serv', 'Riscos excluídos do seguro'], [44, 'ce-etica', 'Responsabilidade socioambiental'],
        [45, 'ce-spb', 'Instituições de pagamento'], [46, 'ce-etica', 'Canal de denúncias'],
        [47, 'ce-etica', 'Brindes e hospitalidade'], [48, 'ce-etica', 'LGPD: dados sensíveis'],
        [49, 'ce-spb', 'Contas que podem fazer Pix'], [50, 'ce-rural', 'Pronaf'],
        [51, 'ce-etica', 'Lei Anticorrupção'], [52, 'ce-rural', 'FAT (anulada)', 'A alternativa que falava em 40% para o BNDES estava desatualizada: desde a Emenda Constitucional nº 103/2019 o mínimo é 28%.'],
        [53, 'ce-oper', 'Desconto de duplicatas'], [54, 'ce-rural', 'BNDES Finame'],
        [55, 'ce-rural', 'Fundos constitucionais', 'O gabarito mudou de D para B depois dos recursos: a base dos fundos é a arrecadação de IR e IPI, não a de ICMS.'],
        [56, 'ce-oper', 'Operações de crédito do setor público'], [57, 'ce-cred', 'Risco de mercado'],
        [58, 'ce-rural', 'Características do FNE'], [59, 'ce-oper', 'Desconto de título'],
        [60, 'ce-rural', 'Recursos controlados e livres']
      ]
    },
    {
      id: 'cebraspe-2018', ano: 2018, banca: 'Cebraspe', cargo: 'Analista Bancário 1', caderno: 'Caderno único',
      aplicada: '2018-12-02', tipo: 'certoErrado', minutos: 210,
      destaque: 'Certo ou errado, com desconto por erro',
      pdf: CEB + 'MATRIZ_424_BNB002__PAG_6.PDF',
      documentos: [
        ['Edital', CEB + 'ED_1_2018_BNB_18_Abertura.pdf'],
        ['Caderno de prova', CEB + 'MATRIZ_424_BNB002__PAG_6.PDF'],
        ['Gabarito definitivo', CEB + 'GAB_DEFINITIVO_424_BNB_002_00_MATRIZ.PDF'],
        ['Justificativas de alteração', CEB + 'BNB_18_JUSTIFICATIVAS_DE_ALTERAES_DE_GABARITO.PDF'],
        ['Página do concurso', 'https://cdn.cebraspe.org.br/concursos/BANCO_DO_NORDESTE_18']
      ],
      aviso: 'Cada acerto vale 1 ponto, cada erro desconta 1 ponto e item em branco vale zero.',
      gabarito: 'ECCE*EEEECC*ECECECEE' + 'ECEEEEEEEECEECCCEECE' + 'EECECCCCEECCCEECECEC' + 'ECCECCECEC*EC*CEEECE' + 'CECCEECECCCCEECCECCE' + 'CEECCECEECEEEEEEECEC',
      secoes: [
        { id: 'pt', nome: 'Língua Portuguesa', de: 1, ate: 25, peso: 1 },
        { id: 'cg', nome: 'Conhecimentos Gerais', de: 26, ate: 60, peso: 1 },
        { id: 'ce', nome: 'Conhecimentos Bancários', de: 61, ate: 104, peso: 1 },
        { id: 'mat', nome: 'Matemática', de: 105, ate: 120, peso: 1 }
      ],
      regras: [{ tipo: 'pontos', secoes: ['pt', 'cg', 'ce', 'mat'], min: 36, nome: 'Total da prova' }],
      assuntos: [
        [1, 4, 'pt-interp', 'Compreensão e tipo de texto'], [5, 'pt-sem', 'Substituição de forma verbal'],
        [6, 'pt-pont', 'Inserção de vírgula'], [7, 'pt-pont', 'Emprego dos travessões'],
        [8, 'pt-sem', 'Exclusão de “apenas”'], [9, 'pt-sint', 'Crase facultativa ou obrigatória'],
        [10, 'pt-morfo', 'Troca de tempo verbal'], [11, 15, 'pt-sem', 'Reescrita de trechos'],
        [16, 17, 'pt-interp', 'Inferência'], [18, 'pt-morfo', 'Acentuação gráfica'],
        [19, 'pt-coesao', 'Valor de “assim”'], [20, 'pt-morfo', 'Troca de modo verbal'],
        [21, 'pt-pont', 'Expressão entre vírgulas'], [22, 23, 'pt-sem', 'Reescrita de trechos'],
        [24, 'pt-interp', 'Sentido de “regular”'], [25, 'pt-coesao', 'Valor de “contudo”'],
        [26, 31, 'cg-atual', 'Coreia do Norte e Coreia do Sul (2018)'], [32, 37, 'cg-ne', 'Território e economia do Nordeste'],
        [38, 47, 'cg-bnb', 'BNB, FNE e FDNE'], [48, 50, 'cg-info', 'Linux'], [51, 52, 'cg-info', 'Word'],
        [53, 54, 'cg-info', 'Protocolos de e-mail'], [55, 56, 'cg-info', 'Navegador Firefox'],
        [57, 58, 'cg-info', 'Pesquisa no Google'], [59, 60, 'cg-info', 'Vírus e outras ameaças'],
        [61, 62, 'ce-cred', 'Risco de mercado, de crédito e operacional'], [63, 64, 'ce-rural', 'FNE'],
        [65, 'ce-oper', 'Crédito direto ao consumidor'], [66, 'ce-oper', 'Desconto por fora'],
        [67, 'ce-rural', 'Finalidades do crédito rural'], [68, 69, 'ce-cred', 'C’s do crédito'],
        [70, 71, 'ce-sfn', 'Banco Central e instituições federais'], [72, 'ce-sfn', 'Sociedade de crédito ao microempreendedor'],
        [73, 74, 'ce-oper', 'Microcrédito'], [75, 77, 'ce-serv', 'Abertura e encerramento de conta'],
        [78, 79, 'ce-serv', 'Exclusão do CCF'], [80, 81, 'ce-serv', 'Depósitos à vista, CDB e RDB'],
        [82, 'ce-serv', 'Poupança'], [83, 'ce-serv', 'Capitalização'], [84, 'ce-serv', 'Fundos referenciados'],
        [85, 86, 'ce-serv', 'PGBL e VGBL'], [87, 'ce-spb', 'Compe'],
        [88, 'ce-spb', 'Bloqueio de cheque', 'Regra antiga: o prazo de bloqueio hoje é de um dia útil, qualquer que seja o valor.'],
        [89, 90, 'ce-spb', 'Selic e STR'], [91, 92, 'ce-jur', 'Aval e fiança'], [93, 94, 'ce-jur', 'Cheque'],
        [95, 'ce-jur', 'Nota promissória'], [96, 'ce-jur', 'Triplicata'], [97, 99, 'ce-jur', 'Contratos'],
        [100, 101, 'ce-jur', 'Cédulas e notas de crédito'], [102, 103, 'ce-jur', 'Penhor e hipoteca'],
        [104, 'ce-jur', 'Ato jurídico perfeito'], [105, 106, 'mat-alg', 'Equação logarítmica e função do 2º grau'],
        [107, 108, 'mat-alg', 'Múltiplos e divisores'], [109, 112, 'mat-est', 'Contagem e probabilidade'],
        [113, 'mat-est', 'Média ponderada'], [114, 'mat-prop', 'Regra de três composta'],
        [115, 'mat-prop', 'Divisão proporcional'], [116, 'mat-prop', 'Porcentagem de aumento'],
        [117, 'mat-amort', 'Custo efetivo total'], [118, 'mat-juros', 'Taxa real e inflação'],
        [119, 'mat-juros', 'Tempo de aplicação com logaritmo'], [120, 'mat-amort', 'Sistemas de amortização']
      ]
    },
    {
      id: 'cebraspe-2018-ti', ano: 2018, banca: 'Cebraspe', cargo: 'Especialista Técnico: Analista de Sistema', caderno: 'Dois cadernos: itens 1 a 50 e 51 a 120',
      aplicada: '2018-12-02', tipo: 'certoErrado', minutos: 270,
      destaque: 'Nível superior, área de tecnologia',
      pdf: CEB + 'MATRIZ_424_BNBCB1__PAG_4.PDF',
      pdf2: CEB + 'MATRIZ_424_BNB001__PAG_5.PDF',
      documentos: [
        ['Edital', CEB + 'ED_1_2018_BNB_18_Abertura.pdf'],
        ['Caderno, itens 1 a 50', CEB + 'MATRIZ_424_BNBCB1__PAG_4.PDF'],
        ['Caderno, itens 51 a 120', CEB + 'MATRIZ_424_BNB001__PAG_5.PDF'],
        ['Gabarito, itens 1 a 50', CEB + 'GAB_DEFINITIVO_424_BNB_CB1_00_MATRIZ.PDF'],
        ['Gabarito, itens 51 a 120', CEB + 'GAB_DEFINITIVO_424_BNB_001_00_MATRIZ.PDF'],
        ['Prova discursiva', CEB + '424_BNB_001_DISC_01.PDF']
      ],
      aviso: 'Cada acerto vale 1 ponto, cada erro desconta 1 ponto e item em branco vale zero. O tempo oficial de 4h30 incluía uma redação, que não é corrigida aqui.',
      gabarito: 'CEECEEECEECEEEECCEEC' + 'CCCEEEECECCCCEECEEEE' + 'CCECECECECEEECCECECC' + 'CCCECCEC*CCCCEEEEEEE' + 'ECCECECECECECECECECE' + 'CECEECEECEECEEECCCEC',
      secoes: [
        { id: 'pt', nome: 'Língua Portuguesa', de: 1, ate: 25, peso: 1 },
        { id: 'mat', nome: 'Raciocínio lógico e matemática', de: 26, ate: 50, peso: 1 },
        { id: 'ti', nome: 'Tecnologia da informação', de: 51, ate: 120, peso: 1 }
      ],
      regras: [
        { tipo: 'pontos', secoes: ['pt', 'mat'], min: 10, nome: 'Conhecimentos Básicos' },
        { tipo: 'pontos', secoes: ['ti'], min: 21 },
        { tipo: 'pontos', secoes: ['pt', 'mat', 'ti'], min: 36, nome: 'Total da prova' }
      ],
      assuntos: [
        [1, 25, 'pt-interp', 'Compreensão de textos e aspectos linguísticos'], [26, 29, 'mat-alg', 'Sequências'], [30, 32, 'mat-alg', 'Associação lógica'],
        [33, 35, 'mat-est', 'Probabilidade'], [36, 44, 'mat-est', 'Contagem e tabelas'], [45, 50, 'mat-alg', 'Lógica proposicional'],
        [51, 52, null, 'Algoritmos e orientação a objetos'], [53, 55, null, 'Web services e DevOps'], [56, 57, null, 'Segurança no desenvolvimento'],
        [58, 59, null, 'Criptografia e ICP-Brasil'], [60, 63, null, 'Algoritmos e linguagens'], [64, 67, null, 'Estruturas de dados'],
        [68, 70, null, 'Arquitetura de software'], [71, 76, null, 'Qualidade e pontos de função'], [77, 79, null, 'Bancos de dados'],
        [80, 82, null, 'Testes de software'], [83, 85, null, 'Engenharia de requisitos'], [86, 88, null, 'Métodos ágeis'],
        [89, 91, null, 'Análise e projeto orientados a objetos'], [92, 94, null, 'Programação orientada a objetos'], [95, 97, null, 'Interface com o usuário'],
        [98, 100, null, 'Nuvem e processos de negócio'], [101, 103, null, 'Kanban e Scrum'], [104, 106, null, 'ITIL'],
        [107, 109, null, 'DNS'], [110, 112, null, 'Firewall'], [113, 115, null, 'Modelos de nuvem'],
        [116, 118, null, 'Sistemas de arquivos'], [119, 120, null, 'Protocolos de roteamento']
      ]
    }
  ];


  // Outros concursos do banco sem caderno completo em endereço oficial estável.
  const outrosConcursos = [
    { ano: 2010, banca: 'ACEP', cargo: 'Analista Bancário 1, Analista Técnico 1 e Especialista Técnico 1', link: 'https://www.bnb.gov.br/acesso-a-informacao/empregados/concurso-publico-de-2010' }
  ];

  return { provas, outrosConcursos };
});
