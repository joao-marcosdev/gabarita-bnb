// Configuração do concurso, das matérias e dos formatos de simulado.
// Para acompanhar o edital novo, basta ajustar "concurso" e "formatos" neste arquivo.
(function (raiz, fabrica) {
  const d = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = d;
  else raiz.DADOS = Object.assign(raiz.DADOS || {}, d);
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const concurso = {
    id: 'bnb-2027',
    sigla: 'BNB',
    nome: 'Banco do Nordeste 2027',
    cargo: 'Analista Bancário',
    banca: 'FGV',
    conferidoEm: '2026-12-29',
    situacao: 'O edital ainda não saiu. O banco assinou contrato com a FGV em 23/12/2026.',
    vagas: '186 vagas imediatas e 558 para cadastro de reserva, somados todos os cargos.',
    noticia: ['Comunicado do Banco do Nordeste', 'https://www.bnb.gov.br/imprensa/noticias/-/asset_publisher/QGdgGhxvRtMv/content/banco-do-nordeste-anuncia-concurso-p%C3%BAblico-para-provimento-de-vagas-de-n%C3%ADveis-m%C3%A9dio-e-superior/44540'],
    acompanhar: [
      ['Concursos da FGV', 'https://conhecimento.fgv.br/concursos'],
      ['Concursos do Banco do Nordeste', 'https://www.bnb.gov.br/acesso-a-informacao/empregados-e-concursos']
    ]
  };

  const areas = [
    { id: 'pt', nome: 'Língua Portuguesa', curto: 'Português' },
    { id: 'mat', nome: 'Matemática e raciocínio lógico', curto: 'Matemática' },
    { id: 'cg', nome: 'Conhecimentos Gerais', curto: 'Gerais' },
    { id: 'ce', nome: 'Conhecimentos Específicos', curto: 'Específicos' }
  ];

  const temas = [
    { id: 'pt-interp', area: 'pt', nome: 'Interpretação de texto' },
    { id: 'pt-coesao', area: 'pt', nome: 'Coesão e conectivos' },
    { id: 'pt-morfo', area: 'pt', nome: 'Classes, verbos e formação de palavras' },
    { id: 'pt-sint', area: 'pt', nome: 'Concordância, regência e crase' },
    { id: 'pt-pont', area: 'pt', nome: 'Pontuação' },
    { id: 'pt-sem', area: 'pt', nome: 'Semântica e reescrita' },
    { id: 'mat-prop', area: 'mat', nome: 'Proporção e porcentagem' },
    { id: 'mat-est', area: 'mat', nome: 'Estatística e probabilidade' },
    { id: 'mat-juros', area: 'mat', nome: 'Juros e taxas' },
    { id: 'mat-desc', area: 'mat', nome: 'Descontos e equivalência de capitais' },
    { id: 'mat-amort', area: 'mat', nome: 'Amortização, custo efetivo e retorno' },
    { id: 'mat-alg', area: 'mat', nome: 'Números, funções e lógica' },
    { id: 'cg-atual', area: 'cg', nome: 'Atualidades' },
    { id: 'cg-ne', area: 'cg', nome: 'Nordeste: território e economia' },
    { id: 'cg-bnb', area: 'cg', nome: 'O Banco do Nordeste' },
    { id: 'cg-info', area: 'cg', nome: 'Informática e segurança' },
    { id: 'ce-sfn', area: 'ce', nome: 'Sistema Financeiro Nacional' },
    { id: 'ce-cred', area: 'ce', nome: 'Cadastro, crédito e riscos' },
    { id: 'ce-oper', area: 'ce', nome: 'Operações de crédito' },
    { id: 'ce-rural', area: 'ce', nome: 'Crédito rural, FNE, BNDES e FAT' },
    { id: 'ce-serv', area: 'ce', nome: 'Contas, investimentos e seguros' },
    { id: 'ce-spb', area: 'ce', nome: 'SPB, Pix e meios de pagamento' },
    { id: 'ce-jur', area: 'ce', nome: 'Contratos, garantias e títulos' },
    { id: 'ce-etica', area: 'ce', nome: 'Ética, integridade e LGPD' },
    { id: 'ce-dig', area: 'ce', nome: 'Bancos na era digital' }
  ];

  const formatos = [
    {
      id: 'fgv', nome: 'Simulado completo, formato FGV', questoes: 80, minutos: 240,
      base: 'Mesma estrutura da última prova que a FGV fez para o banco: 80 questões, pesos 2, 1, 1 e 2 e mínimo de acertos em cada matéria.',
      fonte: ['Edital de 2014', 'https://conhecimento.fgv.br/sites/default/files/concursos/edital_versao_bnb_2014_05_07.pdf'],
      secoes: [
        { id: 'pt', nome: 'Língua Portuguesa', n: 20, peso: 2, temas: ['pt'] },
        { id: 'mat', nome: 'Matemática', n: 15, peso: 1, temas: ['mat'] },
        { id: 'cg', nome: 'Conhecimentos Gerais', n: 15, peso: 1, temas: ['cg'] },
        { id: 'ce', nome: 'Conhecimentos Específicos', n: 30, peso: 2, temas: ['ce'] }
      ],
      regras: [
        { tipo: 'acertos', secoes: ['pt'], min: 10 },
        { tipo: 'acertos', secoes: ['mat'], min: 8 },
        { tipo: 'acertos', secoes: ['cg'], min: 8 },
        { tipo: 'acertos', secoes: ['ce'], min: 15 }
      ]
    },
    {
      id: 'recente', nome: 'Simulado no formato de 2024', questoes: 60, minutos: 240,
      base: 'Estrutura do concurso mais recente do banco: 60 questões, com dois terços da prova em conhecimentos bancários.',
      fonte: ['Edital de 2024', 'https://www.bnb.gov.br/documents/45807/5758094/Edital+n%C2%BA+1+-+Abertura+de+concurso+p%C3%BAblico+2024.pdf/e7c60060-0998-fce8-b122-d916e0b7085b?version=1.0&t=1706270846871'],
      secoes: [
        { id: 'pt', nome: 'Língua Portuguesa', n: 10, peso: 1, temas: ['pt'] },
        { id: 'mat', nome: 'Matemática', n: 10, peso: 1, temas: ['mat'] },
        { id: 'ce', nome: 'Conhecimentos Bancários', n: 40, peso: 2, temas: ['ce', 'cg-bnb'] }
      ],
      regras: [
        { tipo: 'pontos', secoes: ['pt', 'mat'], min: 10, nome: 'Conhecimentos Básicos' },
        { tipo: 'pontos', secoes: ['ce'], min: 40 },
        { tipo: 'pontos', secoes: ['pt', 'mat', 'ce'], min: 50, nome: 'Total da prova' },
        { tipo: 'naoZerar', secoes: ['pt', 'mat', 'ce'] }
      ]
    },
    {
      id: 'curto', nome: 'Simulado curto', questoes: 20, minutos: 60,
      base: 'Vinte questões na mesma proporção da prova da FGV, para um intervalo de uma hora.',
      secoes: [
        { id: 'pt', nome: 'Língua Portuguesa', n: 5, peso: 2, temas: ['pt'] },
        { id: 'mat', nome: 'Matemática', n: 4, peso: 1, temas: ['mat'] },
        { id: 'cg', nome: 'Conhecimentos Gerais', n: 4, peso: 1, temas: ['cg'] },
        { id: 'ce', nome: 'Conhecimentos Específicos', n: 7, peso: 2, temas: ['ce'] }
      ],
      regras: [{ tipo: 'pontos', secoes: ['pt', 'mat', 'cg', 'ce'], min: 16, nome: 'Total da prova' }]
    }
  ];

  return { concurso, areas, temas, formatos };
});
