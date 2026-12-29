// Resumos por assunto. "texto" aceita **negrito**, linhas com "- " e tabelas com "|". "atencao" lista os erros que a banca explora.
(function (raiz, fabrica) {
  const d = fabrica();
  if (typeof module === 'object' && module.exports) module.exports = d;
  else raiz.DADOS = Object.assign(raiz.DADOS || {}, d);
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const P = 'https://www.planalto.gov.br/ccivil_03/';
  const BC = 'https://www.bcb.gov.br/';
  const CC = ['Código Civil', P + 'leis/2002/l10406compilada.htm'];

  const teoria = {
    'pt-interp': {
      texto: `A FGV cobra menos regra e mais leitura. Quase sempre a resposta está em uma frase do texto ou na relação entre duas frases vizinhas.

- **Compreender** é localizar o que está escrito. **Interpretar** é concluir algo que o texto autoriza, sem acrescentar opinião.
- **Tese** é a ideia que o autor defende. Os exemplos servem à tese; não são a tese.
- Tipos de argumento: analogia (compara situações diferentes), autoridade (cita especialista), exemplo, dado estatístico, causa e consequência.
- **Tipos textuais**: narrar (fatos no tempo), descrever (características), expor (explicar), argumentar (defender ideia), instruir (dar ordens ou conselhos, o tipo injuntivo).
- **Vozes**: o autor pode relatar uma opinião para depois contestá-la. Relatar não é concordar.`,
      atencao: ['Alternativa verdadeira na vida real, mas que o texto não afirma.', 'Alternativa que usa as mesmas palavras do texto em outra relação de causa.', 'Palavras absolutas (sempre, só, nenhum) quando o texto fala em tendência.'],
      links: []
    },
    'pt-coesao': {
      texto: `Coesão é a ligação entre as partes do texto. Dois mecanismos dominam a prova: **retomar** (pronomes, sinônimos, termos mais gerais) e **conectar** (conjunções).

|Valor|Conectivos|
|Causa|porque, já que, visto que, como (no início)|
|Condição|se, caso, desde que, contanto que|
|Concessão|embora, ainda que, mesmo que, apesar de|
|Conclusão|portanto, logo, pois (depois do verbo)|
|Oposição|mas, porém, contudo, no entanto|
|Finalidade|para que, a fim de que|
|Proporção|à medida que, à proporção que|

- **Pois** antes do verbo explica; depois do verbo, entre vírgulas, conclui.
- **Desde que** com ideia hipotética é condição; com fato passado é tempo.
- **Orações reduzidas**: “ao chegar” = “quando chegou”; “por estar” = “porque estava”; “sem saber” = “embora não soubesse”.
- **Hiperônimo** é o termo geral (produtos) que retoma os específicos (cartões, seguros).`,
      atencao: ['Trocar conectivo de concessão por um de condição.', 'Pronome que concorda com dois termos: decida pelo sentido, não pela distância.', 'Na oração desenvolvida, o tempo do verbo precisa combinar com o resto do período.'],
      links: []
    },
    'pt-morfo': {
      texto: `- **Tempos verbais**: pretérito perfeito (fato concluído), imperfeito (hábito ou ação em curso), mais-que-perfeito (passado anterior a outro passado: “casara” = “tinha casado”), futuro do pretérito (hipótese, desejo ou cortesia).
- **Correlação**: “se trouxer, será”; “se trouxesse, seria”.
- **Formação de palavras**: derivação prefixal (**des**fazer), sufixal (leal**dade**), parassintética (**en**triste**cer**: prefixo e sufixo ao mesmo tempo), regressiva (cortar → corte) e composição (guarda-roupa).
- **Demonstrativos**: “este” para o que está perto de quem fala, para o momento atual e para o que ainda será dito; “esse” para o que já foi dito.
- **Porquês**: “por que” (pergunta ou “pela qual”), “por quê” (fim de frase), “porque” (causa), “o porquê” (substantivo).
- **Pronomes átonos**: depois de verbo terminado em som nasal, usa-se “no, na” (empobrecem-no); depois de -r, -s, -z, “lo, la” (fazê-lo).`,
      atencao: ['“Por que” que equivale a “pela qual” tem grafia igual, mas razão diferente do “por que” de pergunta.', '“Se” com futuro do subjuntivo: “se eu vir” (ver), “se eu vier” (vir).', 'Pronome de tratamento leva o verbo para a terceira pessoa.'],
      links: []
    },
    'pt-sint': {
      texto: `**Concordância**
- “Haver” no sentido de existir e “fazer” para tempo ficam no singular, junto com o auxiliar: “havia dúvidas”, “deve haver vagas”, “faz dois anos”. “Existir” varia: “existem vagas”.
- Verbo + “se” com objeto direto concorda com o termo: “estudam-se casos”. Com preposição fica no singular: “precisa-se de vagas”.
- “É proibido entrada”, mas “é proibida **a** entrada”. “Anexo” concorda: “seguem anexas as planilhas”.

**Regência**
- Assistir **a** (ver), aspirar **a** (desejar), visar **a** (pretender), obedecer **a**, preferir uma coisa **a** outra, implicar **algo** (sem “em”), lembrar algo ou lembrar-se **de** algo.

**Crase** = preposição “a” + artigo “a”
- Ocorre em horas (“às nove horas”), locuções femininas (“à vista”, “às vezes”) e quando o verbo ou nome pede “a” antes de palavra feminina com artigo.
- Não ocorre antes de palavra masculina, verbo, pronome pessoal, nem em “de segunda a sexta”.`,
      atencao: ['Trocar a palavra feminina por uma masculina: se aparecer “ao”, há crase.', '“Mais de um” leva o verbo ao singular; “os Estados Unidos”, ao plural.', 'A preposição exigida pelo verbo vai para antes do pronome relativo: “o documento **de** que preciso”.'],
      links: []
    },
    'pt-pont': {
      texto: `**A vírgula não separa** sujeito de verbo, verbo de complemento nem nome de complemento.

**A vírgula separa**
- termos intercalados (“segundo o advogado”), vocativo, aposto explicativo;
- adjunto adverbial longo no início da frase;
- orações de sujeitos diferentes ligadas por “e” (facultativa em muitos casos);
- oração adjetiva **explicativa**. Sem vírgula, a adjetiva é **restritiva** e o sentido muda: “os clientes, que pagaram, foram liberados” (todos pagaram) e “os clientes que pagaram foram liberados” (só alguns).

**Dois-pontos** anunciam explicação, enumeração ou fala. **Travessões** isolam comentário e podem ser trocados por vírgulas ou parênteses.`,
      atencao: ['Tirar a vírgula antes do “que” quase nunca é erro: costuma ser mudança de sentido.', 'Vírgula depois de sujeito longo continua errada.', 'Se abriu vírgula para intercalar, precisa fechar.'],
      links: []
    },
    'pt-sem': {
      texto: `- **Denotação** é o sentido literal; **conotação**, o figurado.
- **Figuras**: metáfora (comparação sem “como”), comparação, personificação, eufemismo (suaviza), hipérbole (exagera), antítese (opõe), pleonasmo (repete), ironia (diz o contrário), metonímia (troca por proximidade).
- **Parônimos** que mais caem: deferir (conceder) e diferir (adiar); infligir (aplicar) e infringir (violar); ratificar (confirmar) e retificar (corrigir); discriminar (separar) e descriminar (tirar o crime); mandado (ordem) e mandato (representação); cessão (ceder), seção (parte), sessão (reunião).
- **Reescrita**: confira o tempo verbal, o conectivo, a posição de palavras como “só” e “até” e o alcance do adjetivo. “Gerentes apressados” são alguns; “gerentes, por serem apressados,” são todos.
- **Variação linguística**: nenhum uso é errado por ser popular; a questão é se combina com a situação.`,
      atencao: ['A reescrita pode estar gramaticalmente certa e ainda assim mudar o sentido.', '“Só” restringe a palavra que está ao lado dele.', 'Ambiguidade costuma nascer de “seu”, “que” e gerúndio.'],
      links: []
    },
    'mat-prop': {
      texto: `- **Direta**: A = k·B. **Inversa**: A = k/B. Para achar k, use os dados da primeira situação.
- **Regra de três composta**: calcule a produção de uma pessoa por hora e multiplique. Evita erro de sentido.
- **Divisão proporcional**: some os pesos e divida o total. Se for direta a um dado e inversa a outro, o peso é dado 1 ÷ dado 2.
- **Porcentagens sucessivas**: multiplique fatores. Alta de 20% é ×1,20; desconto de 20% é ×0,80. Juntas: 0,96, queda de 4%.
- **Grupos misturados**: a porcentagem do todo é a média ponderada das porcentagens dos grupos.
- **Trabalho conjunto**: some as frações feitas por minuto. Quem faz em 6 min faz 1/6 por minuto.`,
      atencao: ['Somar e subtrair porcentagens sucessivas.', '“Proporcional ao quadrado” pede elevar antes de comparar.', 'Alta de 25% se desfaz com queda de 20%, não de 25%.'],
      links: []
    },
    'mat-est': {
      texto: `- **Média** muda com valores extremos; **mediana** (termo central da lista ordenada) resiste a eles; **moda** é o que mais se repete.
- **Variância** = média dos quadrados menos o quadrado da média. **Desvio padrão** é a raiz da variância.
- **Princípio multiplicativo**: multiplique as opções de cada etapa. Se os elementos são distintos, as opções diminuem.
- **Arranjo** (a ordem importa) e **combinação** (não importa): C(n,k) = n!/(k!·(n–k)!).
- **Probabilidade condicional**: o total passa a ser o grupo informado (“entre os que têm cartão”).
- **Binomial**: C(n,k)·pᵏ·(1–p)ⁿ⁻ᵏ. O primeiro fator conta de quantas maneiras o evento pode ocorrer.`,
      atencao: ['“Pelo menos um” costuma sair mais rápido por 1 menos a probabilidade de nenhum.', 'Esquecer o fator de combinação na binomial.', 'Usar o total geral quando o enunciado restringiu o grupo.'],
      links: []
    },
    'mat-juros': {
      texto: `- **Simples**: M = C·(1 + i·n). **Compostos**: M = C·(1 + i)ⁿ.
- **Taxa nominal** (60% ao ano com capitalização mensal) vira **efetiva** dividindo pelos períodos: 5% ao mês; no ano, 1,05¹² – 1.
- **Equivalentes** (juros compostos): (1 + i anual) = (1 + i semestral)². **Proporcionais** (juros simples): divide-se direto.
- **Taxa real**: (1 + aparente) = (1 + real)·(1 + inflação). Nunca subtraia.
- **Renda perpétua**: valor = parcela ÷ taxa.
- **Imposto na renda fixa**: 22,5% até 180 dias, 20% até 360, 17,5% até 720 e 15% acima disso, só sobre o rendimento. LCI e LCA são isentas para pessoa física.

|Potências úteis|Valor|
|1,02³|1,0612|
|1,05²|1,1025|
|1,05³|1,1576|
|1,1³|1,331|
|1,2³|1,728|`,
      atencao: ['44% ao ano não são 22% ao semestre em juros compostos: são 20%.', 'Aplicar a alíquota do imposto sobre o total resgatado.', 'Prazo e taxa em unidades diferentes.'],
      links: [['Calculadora do Cidadão (Banco Central)', BC + 'meubc/calculadoradocidadao']]
    },
    'mat-desc': {
      texto: `|Desconto|Fórmula do valor atual|
|Comercial simples (por fora)|A = N·(1 – d·n)|
|Racional simples (por dentro)|A = N/(1 + i·n)|
|Comercial composto|A = N·(1 – d)ⁿ|
|Racional composto|A = N/(1 + i)ⁿ|

- O banco usa em geral o **comercial simples**, calculado sobre o valor nominal.
- **Taxa efetiva** do desconto por fora: valor nominal ÷ valor recebido – 1. É sempre maior que a taxa de desconto.
- **Equivalência**: para comparar pagamentos em datas diferentes, leve todos para a mesma data (data focal). Para voltar no tempo, divida por (1 + i)ⁿ; para avançar, multiplique.`,
      atencao: ['Confundir por fora (sobre o nominal) com por dentro (sobre o atual).', 'Esquecer a tarifa cobrada no ato.', 'Somar parcelas de datas diferentes sem atualizar.'],
      links: []
    },
    'mat-amort': {
      texto: `**Prestação = amortização + juros**, e os juros incidem sobre o saldo devedor anterior.

|  |SAC|Price (francês)|
|Amortização|constante|crescente|
|Prestação|decrescente|constante|
|Juros|decrescentes|decrescentes|
|Total de juros|menor|maior|

- **SAC**: amortização = dívida ÷ número de prestações. A prestação cai todo mês no valor de amortização × taxa.
- Total de juros no SAC: i·D·(n + 1)/2.
- **Price**: juros da primeira prestação = dívida × taxa; o resto da prestação é amortização.
- **Custo efetivo**: compare o que foi recebido de fato com o que será pago.
- **VPL**: soma dos valores presentes menos o investimento. **TIR**: taxa que zera o VPL.`,
      atencao: ['Dividir o total por 12 no sistema Price.', 'Calcular o custo sobre o valor contratado, e não sobre o liberado.', 'Comparar lucro total sem considerar o tempo.'],
      links: []
    },
    'mat-alg': {
      texto: `- **MMC** para eventos que voltam a coincidir; **MDC** para dividir em partes iguais do maior tamanho possível.
- **Função do 1º grau** em planos e tarifas: iguale os custos e veja a partir de que ponto um passa a valer mais.
- **Função do 2º grau**: máximo ou mínimo em x = –b/(2a).
- **Exponencial e logaritmo**: se aⁿ = b, então n = log b ÷ log a.

**Lógica**
- “Se P, então Q” só é falsa com P verdadeira e Q falsa. Equivale a “se não Q, então não P” e a “não P ou Q”.
- **Negações**: de “se P, então Q” é “P e não Q”; de “P e Q” é “não P ou não Q”; de “todo A é B” é “algum A não é B”; de “algum A é B” é “nenhum A é B”.`,
      atencao: ['“Se P, então Q” não permite concluir P a partir de Q.', 'Negar “todos” com “nenhum”.', 'Responder o valor de equilíbrio quando se pede a partir de quando é mais barato.'],
      links: []
    },
    'cg-atual': {
      texto: `Fatos conferidos em 29/12/2026. Atualize perto da prova.

- **Reforma tributária** (EC 132/2023, LC 214/2025): 2026 foi ano de teste (CBS 0,9% e IBS 0,1%). Em 2027 a CBS substitui PIS e Cofins e começa o Imposto Seletivo. De 2029 a 2032 o IBS entra no lugar de ICMS e ISS; em 2033 o modelo fica completo.
- **Imposto de renda** (Lei 15.270/2025): isenção até R$ 5 mil por mês e redução até R$ 7.350, com tributação mínima para renda anual acima de R$ 600 mil.
- **Mercosul e União Europeia**: assinado em janeiro de 2026, aplicação provisória desde 1º de maio de 2026.
- **Clima**: COP30 em Belém (2025), com lançamento do Fundo Florestas Tropicais para Sempre (TFFF); COP31 em Antalya, Turquia (2026), encerrada sem acordo sobre o texto principal.
- **ECA Digital** (Lei 15.211/2025): em vigor desde março de 2026, com fiscalização da ANPD, que virou agência.
- **Sistema financeiro**: liquidação do Banco Master em novembro de 2025 e novas regras do Fundo Garantidor em 2026, sem mudança no limite de R$ 250 mil.`,
      atencao: ['CBS é federal; IBS é de estados e municípios.', 'Aplicação provisória não é o mesmo que ratificação completa.', 'Isenção do IR não significa correção de toda a tabela.'],
      links: [['Agência Brasil: economia', 'https://agenciabrasil.ebc.com.br/economia'], ['Agência IBGE Notícias', 'https://agenciadenoticias.ibge.gov.br/']]
    },
    'cg-ne': {
      texto: `**Sub-regiões**
- **Zona da Mata**: litoral úmido, cana-de-açúcar, cacau, maiores capitais e indústria.
- **Agreste**: transição entre mata e sertão, pequenas propriedades, policultura e leite (Campina Grande, Caruaru, Feira de Santana).
- **Sertão**: semiárido, caatinga, pecuária extensiva e polos irrigados.
- **Meio-Norte**: transição para a Amazônia (Maranhão e parte do Piauí), babaçu e carnaúba.

**Semiárido**: 1.477 municípios nos nove estados do Nordeste, em Minas Gerais e no Espírito Santo. Basta um critério: chuva média de até 800 mm por ano, índice de aridez de até 0,50 ou déficit hídrico diário de pelo menos 60%.

**Economia**
- **Matopiba** (Maranhão, Tocantins, Piauí e Bahia): grãos no Cerrado.
- **Petrolina e Juazeiro**: manga e uva irrigadas para exportação.
- **Energia**: maior parte da geração eólica do país; gargalo na transmissão.
- **Portos e indústria**: Pecém (CE), Suape (PE), Itaqui (MA), Camaçari (BA). A Transnordestina ligará o Piauí ao Pecém.
- População: 54,6 milhões (Censo 2022), cerca de 27% do país, com cerca de 14% do PIB.

**Sudene**: criada em 1959, extinta em 2001, recriada em 2007 (LC 125). Sede no Recife.`,
      atencao: ['Semiárido não é sinônimo de Nordeste nem de caatinga.', 'Tocantins está no Matopiba, mas é da Região Norte.', 'A integração do São Francisco retira parte da vazão; não desvia o rio.'],
      links: [['Sudene', 'https://www.gov.br/sudene/pt-br'], ['IBGE Cidades', 'https://cidades.ibge.gov.br/']]
    },
    'cg-bnb': {
      texto: `- **Natureza**: sociedade de economia mista, de capital aberto, criada pela Lei nº 1.649/1952. Sede em Fortaleza.
- **Área básica**: Região Nordeste e norte de Minas Gerais e do Espírito Santo.
- **Missão**: atuar como o banco de desenvolvimento da Região Nordeste.
- **Conselho de Administração**: sete membros (três indicados pela Fazenda, um pela Gestão, um pelos minoritários, um pelos empregados e o Presidente do Banco).
- **Crediamigo**: microcrédito produtivo e orientado urbano, para quem fatura até R$ 360 mil por ano; aval solidário no crédito em grupo.
- **Agroamigo**: microfinança rural para agricultores familiares do Pronaf, com agentes que visitam a propriedade.
- **Etene**: estudos econômicos sobre o Nordeste. **Fundeci**: apoio a pesquisa e inovação. **Centros culturais**: Fortaleza, Juazeiro do Norte e Sousa.
- **FNE** é administrado pelo banco. **FDNE** é gerido pela Sudene.
- **Estratégia ASG**, dois eixos: apoiar a sustentabilidade e a economia de baixo carbono; operar de forma ecoeficiente e socialmente responsável.`,
      atencao: ['Dizer que a área se limita aos nove estados.', 'Trocar Crediamigo (urbano) por Agroamigo (rural).', 'Trocar os gestores do FNE e do FDNE.'],
      links: [['Estatuto Social', 'https://ri.bnb.gov.br/documents/45883/145942/Estatuto+Social+do+Banco+do+Nordeste.pdf/0659f498-c27a-306c-282d-40f83dd1f14d?version=9.0&t=1746737061705&download=true'], ['Crediamigo', 'https://www.bnb.gov.br/crediamigo/sobre'], ['Agroamigo', 'https://www.bnb.gov.br/agroamigo'], ['Lei nº 1.649/1952', P + 'leis/1950-1969/L1649.htm']]
    },
    'cg-info': {
      texto: `**Excel**
- $ trava o que vem depois: B$2 trava a linha, $B2 trava a coluna, $B$2 trava tudo.
- SE, E, OU, SOMASE, CONT.SE, MÉDIASE. PROCV com FALSO busca valor exato e devolve #N/D se não achar.
- Formatação condicional destaca valores, inclusive duplicados, sem alterar os dados.

**Word**: estilos geram sumário automático; quebra de **seção** permite numeração diferente no mesmo arquivo.

**Segurança**
- **Phishing** (isca por mensagem), **ransomware** (sequestro de arquivos), **worm** (espalha-se sozinho), **trojan** (disfarçado), **keylogger** (registra o teclado).
- **Dois fatores**: algo que se sabe, algo que se tem, algo que se é. Precisa ser de tipos diferentes.
- **Backup**: completo; incremental (o que mudou desde o último backup de qualquer tipo); diferencial (o que mudou desde o último completo).
- **HTTPS** protege o trajeto dos dados, mas não garante que o site seja honesto.

**Nuvem**: SaaS (programa pronto), PaaS (ambiente para desenvolver), IaaS (máquinas e armazenamento).

**Linux**: ls (lista), cat (mostra ou junta arquivos), grep (filtra linhas), chmod (permissões), > (grava) e >> (acrescenta), | (passa a saída de um comando para outro).`,
      atencao: ['Para restaurar com diferencial, bastam o completo e o último diferencial.', 'Senha e pergunta de segurança são o mesmo tipo de fator.', 'Navegação anônima não esconde o acesso da empresa nem do provedor.'],
      links: [['Cartilha de Segurança para Internet', 'https://cartilha.cert.br/']]
    },
    'ce-sfn': {
      texto: `|Órgão normativo|Supervisor|Segmento|
|CMN|Banco Central e CVM|moeda, crédito, câmbio e capitais|
|CNSP|Susep|seguros, capitalização, previdência aberta|
|CNPC|Previc|fundos de pensão|

- **CMN**: Ministro da Fazenda (preside), Ministro do Planejamento e Orçamento e Presidente do Banco Central. **Decide**: autoriza emissões, fixa diretrizes, disciplina o crédito, define a meta de inflação.
- **Banco Central**: **executa**: emite moeda, recebe compulsório, faz redesconto, fiscaliza. Autonomia pela LC 179/2021: mandatos de quatro anos, sem vínculo com ministério.
- **Copom**: diretoria do Banco Central; oito reuniões por ano; define a meta da Selic.
- **Meta contínua** desde 2025: 3%, com tolerância de 1,5 ponto. Descumprida após **seis meses seguidos** fora da faixa.
- **Monetárias** (captam depósito à vista): bancos comerciais, múltiplos com carteira comercial, caixas e cooperativas de crédito.
- **FGC**: R$ 250 mil por CPF ou CNPJ em cada conglomerado, até R$ 1 milhão a cada quatro anos. Cobre conta, poupança, CDB, RDB, LCI e LCA. Não cobre fundos, debêntures nem ações.
- **Para reduzir a liquidez**: vender títulos, aumentar compulsório, encarecer o redesconto.`,
      atencao: ['CMN autoriza a emissão; o Banco Central emite.', 'Copom não define a meta de inflação.', 'O limite do FGC é por conglomerado, não por aplicação.'],
      links: [['Lei nº 4.595/1964', P + 'leis/l4595.htm'], ['Lei Complementar nº 179/2021', P + 'leis/lcp/lcp179.htm'], ['Composição do SFN (Banco Central)', BC + 'estabilidadefinanceira/sfn']]
    },
    'ce-cred': {
      texto: `**C’s do crédito**: caráter (vontade de pagar), capacidade (geração de caixa), capital (patrimônio), colateral (garantias), condições (cenário).

**Riscos**
- **Crédito**: o devedor não paga ou piora de qualidade.
- **Mercado**: preços, juros ou câmbio mudam contra a carteira.
- **Liquidez**: falta dinheiro na hora de pagar.
- **Operacional**: falhas de processos, pessoas, sistemas ou eventos externos; inclui o risco legal.
- **Sistêmico**: contágio entre instituições.

**Provisão**: a Resolução CMN 4.966/2021 substituiu, em 2025, a classificação de AA a H por **três estágios** de perda esperada. Atraso acima de 90 dias caracteriza ativo problemático.

**Capacidade civil**: menores de 16 anos são representados; entre 16 e 18, assistidos. Emancipação por escritura dos pais, casamento, emprego público efetivo, colação de grau ou economia própria.

**Procuração** com poderes gerais só permite administrar. Vender, hipotecar ou transigir exige **poderes especiais e expressos**.

**Tributação das empresas**: Simples (até R$ 4,8 milhões por ano), lucro presumido (até R$ 78 milhões), lucro real (obrigatório para instituições financeiras).

**Cadastro positivo**: inclusão automática, com direito de sair. **SCR**: dívidas em dia e em atraso, consultadas com autorização.`,
      atencao: ['Risco sistêmico não é falha de sistema de computador.', 'Questões antigas ainda trazem a escala de AA a H.', 'A Eireli foi extinta; existe a limitada unipessoal.'],
      links: [CC, ['Sistema de Informações de Crédito', BC + 'estabilidadefinanceira/scr'], ['Busca de normas do Banco Central', BC + 'estabilidadefinanceira/buscanormas']]
    },
    'ce-oper': {
      texto: `- **CDC**: crédito ligado à compra de um bem ou serviço, que pode servir de garantia. **Crédito pessoal**: sem destinação.
- **Consignado**: desconto em folha, menor risco, menor taxa.
- **Desconto de títulos**: o banco antecipa o valor e tem **direito de regresso** contra quem cedeu o título.
- **Conta garantida**: limite rotativo de empresas, com juros sobre o uso.
- **Vendor**: o vendedor recebe à vista e garante a dívida dos compradores. **Compror**: o comprador toma o crédito para pagar o fornecedor à vista.
- **Cartão**: rotativo só até a fatura seguinte; desde 2024 juros e encargos não passam de 100% da dívida original.
- **CET**: juros, tributos, tarifas e seguros em uma só taxa anual, informada antes da contratação.
- **Portabilidade**: o novo banco quita a dívida no antigo; valor e prazo não podem aumentar.
- **Microcrédito produtivo orientado** (Lei 13.636/2018): para atividade produtiva, com acompanhamento e aval solidário possível.
- **Superendividamento** (Lei 14.181/2021): repactuação com todos os credores, preservado o mínimo existencial, para pessoa de boa-fé.`,
      atencao: ['Factoring não é instituição financeira e, em regra, compra sem regresso.', 'Microcrédito produtivo não financia consumo.', 'Taxa de juros igual não significa custo igual.'],
      links: [['Lei nº 13.636/2018', P + '_ato2015-2018/2018/lei/L13636.htm'], ['Lei nº 14.181/2021', P + '_ato2019-2022/2021/lei/L14181.htm']]
    },
    'ce-rural': {
      texto: `**Crédito rural** (Lei 4.829/1965)
- **Custeio**: despesas do ciclo. **Investimento**: bens que duram vários ciclos. **Comercialização**: guardar e vender a safra. **Industrialização**: beneficiar o produto.
- **Pronaf**: até **quatro módulos fiscais**, mão de obra predominantemente familiar, renda mínima vinda do estabelecimento. Identificação pelo **CAF**, que substituiu a DAP.
- **Proagro**: quita o custeio em caso de perda por clima, praga ou doença.
- **CPR**: promessa de entregar produto rural. **Nota de crédito rural**: sem garantia real. **Cédula**: com garantia real.

**FNE** (Lei 7.827/1989)
- 3% do IR e do IPI vão para os fundos: **1,8% FNE**, 0,6% FNO, 0,6% FCO.
- **Metade** dos recursos do FNE vai para o Semiárido. É proibido aplicar a **fundo perdido**.
- Preferência a mini e pequenos produtores e a micro e pequenas empresas. Também financia estudantes.
- Administração: Conselho Deliberativo da Sudene, ministério da integração regional e Banco do Nordeste.

**FAT**: PIS/Pasep; paga seguro-desemprego e abono; mínimo de **28%** para o BNDES; gestão do Codefat (trabalhadores, empregadores e governo).

**BNDES Finame**: máquinas e equipamentos nacionais credenciados. Nas operações indiretas, o agente financeiro analisa e assume o risco.`,
      atencao: ['Fundos constitucionais não usam ICMS.', 'Módulo fiscal não é hectare.', 'O percentual de 40% do FAT para o BNDES é anterior a 2019.'],
      links: [['Lei nº 7.827/1989', P + 'leis/l7827.htm'], ['Lei nº 11.326/2006', P + '_ato2004-2006/2006/lei/l11326.htm'], ['Lei nº 4.829/1965', P + 'leis/l4829.htm'], ['Manual de Crédito Rural', 'https://www3.bcb.gov.br/mcr/']]
    },
    'ce-serv': {
      texto: `**Cheque** (Lei 7.357/1985): ordem à vista. Apresentação em **30 dias** (mesma praça) ou **60 dias** (outra praça); a execução prescreve 6 meses depois disso. **CCF**: motivos 12 (segunda apresentação sem fundos), 13 (conta encerrada) e 14.

**Serviços essenciais grátis**: 4 saques, 2 transferências no mesmo banco, 2 extratos, 10 folhas de cheque por mês e cartão de débito.

**Investimentos**

|Produto|Imposto (pessoa física)|FGC|
|CDB e RDB|regressivo, 22,5% a 15%|sim|
|LCI e LCA|isento|sim|
|Poupança|isento|sim|
|Fundos|come-cotas em maio e novembro|não|

- **Poupança**: Selic acima de 8,5% ao ano, 0,5% ao mês mais TR; até 8,5%, 70% da Selic mais TR.
- **CDB** é transferível; **RDB** não.
- **Fundos**: o gestor decide a carteira; o administrador responde pelo funcionamento.

**Previdência**: **PGBL** deduz até 12% da renda (modelo completo), com imposto sobre o total resgatado. **VGBL** não deduz, com imposto só sobre o rendimento. Escolha do regime até o primeiro resgate ou benefício (Lei 14.803/2024).

**Capitalização**: tradicional (devolve ao menos 100%), popular (foco em sorteio), compra programada, incentivo, filantropia premiável e instrumento de garantia.

**Seguro**: prêmio (preço), sinistro (evento), indenização, franquia, apólice. Nova lei (15.040/2024) em vigor desde dezembro de 2025: agravamento relevante do risco deve ser comunicado logo.`,
      atencao: ['Prêmio é o que o segurado paga.', 'A primeira devolução por falta de fundos não inclui no CCF.', 'Dívida com o banco não impede encerrar a conta.'],
      links: [['Lei do Cheque', P + 'leis/l7357.htm'], ['Lei nº 15.040/2024', P + '_ato2023-2026/2024/lei/L15040.htm'], ['Fundo Garantidor de Créditos', 'https://www.fgc.org.br/']]
    },
    'ce-spb': {
      texto: `- **STR**: operado pelo Banco Central; liquidação bruta em tempo real (uma ordem por vez, final e irrevogável). **Compe**: cheques, pelo saldo líquido, com bloqueio de **um dia útil**.
- **Pix**: 24 horas, todos os dias. **SPI** liquida; **DICT** guarda as chaves (até 5 por conta de pessoa física e 20 de pessoa jurídica).
- **Pix Automático** (junho de 2025): cobrança recorrente com autorização única.
- **MED**: devolução por fraude ou falha do banco, pedida em até **80 dias**. Não vale para erro de digitação nem desacordo comercial. Desde fevereiro de 2026 rastreia as contas seguintes.
- **TED**: dias úteis e horário bancário. **DOC** acabou em 2024.
- **Arranjos** (Lei 12.865/2013): instituidor (bandeira, regras), emissor (cliente), credenciador (lojista), iniciador (começa o pagamento sem tocar no dinheiro).
- Dinheiro em **conta de pagamento** é patrimônio separado: não responde por dívidas da instituição, que também não pode emprestá-lo. Não tem FGC.`,
      atencao: ['MED não serve para arrependimento.', 'Instituição de pagamento não é banco.', 'O bloqueio de cheque não depende mais do valor.'],
      links: [['Pix (Banco Central)', BC + 'estabilidadefinanceira/pix'], ['Sistema de Pagamentos Brasileiro', BC + 'estabilidadefinanceira/spb'], ['Lei nº 12.865/2013', P + '_ato2011-2014/2013/lei/l12865.htm']]
    },
    'ce-jur': {
      texto: `**Negócio jurídico**: agente capaz; objeto lícito, possível, determinado ou determinável; forma prescrita ou não proibida. **Nulo**: simulação, incapaz absoluto. **Anulável**: erro, dolo, coação, estado de perigo, lesão, fraude contra credores.

**Contratos**: **mútuo** (coisa fungível, transfere o domínio); **comodato** (infungível, gratuito, devolve a mesma coisa); **compra e venda** (nula se só uma parte fixa o preço; de pai para filho sem consentimento dos demais, anulável).

|  |Aval|Fiança|
|Onde|título de crédito|contrato escrito|
|Natureza|autônomo|acessória|
|Benefício de ordem|não tem|tem, salvo renúncia ou solidariedade|

**Garantias reais**: **penhor** (móveis, entregues ao credor, exceto rural, industrial, mercantil e de veículos); **hipoteca** (imóveis, navios e aeronaves, sem entrega do bem); **alienação fiduciária** (credor tem propriedade resolúvel; devedor, posse direta).

**Títulos**
- **Nota promissória**: promessa; sem vencimento, é à vista.
- **Duplicata**: causal; aceite obrigatório, salvo avaria, defeito ou divergência. Sem aceite, executa-se com protesto e prova da entrega.
- **Endosso**: em branco, em preto, mandato (cobrança), caução (garantia). Parcial é nulo.
- **Cédula** tem garantia real; **nota** de crédito, não. A cédula de crédito bancário aceita as duas formas.

**Escritura pública**: imóveis acima de 30 salários mínimos, salvo lei especial.`,
      atencao: ['Fiança prorrogada sem o fiador concordar pode liberá-lo.', 'Navio é bem móvel, mas se hipoteca.', 'Se a venda do bem não cobrir a dívida, o devedor paga o resto.'],
      links: [CC, ['Lei Uniforme (Decreto 57.663/1966)', P + 'decreto/antigos/d57663.htm'], ['Lei das Duplicatas', P + 'leis/l5474.htm'], ['Lei nº 10.931/2004', P + '_ato2004-2006/2004/lei/l10.931.htm']]
    },
    'ce-etica': {
      texto: `**Ética** reflete sobre os princípios; **moral** é o conjunto de costumes de um grupo.

**Código de Conduta do BNB**
- Brinde só sem valor comercial, distribuído de forma geral, e nunca da mesma origem em menos de **doze meses**.
- Terceiros não podem pagar a participação em eventos quando há interesse em decisões do banco.
- Qualquer pessoa pode denunciar, com anonimato garantido. A Comissão de Ética tem três membros titulares e aplica a **censura ética**, registrada por três anos.

**Lei Anticorrupção** (12.846/2013): responsabilidade **objetiva** da empresa. Multa de 0,1% a 20% do faturamento bruto do ano anterior ao processo, nunca menor que a vantagem obtida. O acordo de leniência pode reduzir a multa em até dois terços.

**LGPD** (13.709/2018)
- **Sensível**: raça, religião, política, sindicato, saúde, vida sexual, genética e biometria.
- **Bases legais**: consentimento é só uma delas; há contrato, obrigação legal, proteção do crédito e outras.
- **Decisão automatizada**: o titular pode pedir revisão e conhecer os critérios (art. 20).
- **Controlador** decide; **operador** executa; **encarregado** faz a ponte com o titular e a ANPD.

**Lavagem de dinheiro** (Lei 9.613/1998): colocação, ocultação e integração. A comunicação ao Coaf é sigilosa: o cliente não pode ser avisado.`,
      atencao: ['CPF é dado pessoal, mas não é sensível.', 'A responsabilidade da empresa não exclui a dos dirigentes.', 'Bloquear a conta por conta própria não é atribuição do atendente.'],
      links: [['LGPD', P + '_ato2015-2018/2018/lei/l13709.htm'], ['Lei Anticorrupção', P + '_ato2011-2014/2013/lei/l12846.htm'], ['Código de Conduta do BNB', 'https://www.bnb.gov.br/documents/45823/0/Co%CC%81digo+de+Conduta+E%CC%81tica+e+Integridade+-+Versa%CC%83o+WEB.pdf/c24a338a-10f0-bcea-f7b7-fe5459d7dcd4?version=1.0&t=1689852522056&download=true']]
    },
    'ce-dig': {
      texto: `- **Open Finance**: o cliente autoriza, para finalidade definida, e pode cancelar quando quiser. É gratuito. O limite de 12 meses do consentimento acabou.
- **Fintechs de crédito**: **SCD** empresta capital próprio; **SEP** liga quem empresta a quem toma. Nenhuma capta depósitos do público.
- **Blockchain**: blocos ligados por hash, cópias distribuídas, sem autoridade central.
- **Criptoativos** (Lei 14.478/2022): não têm curso legal nem FGC. As prestadoras de serviços dependem de autorização do Banco Central.
- **Correspondente**: age em nome e sob responsabilidade do banco.
- **Banking as a service**: banco empresta sua estrutura regulada a empresas de outros ramos. **Shadow banking**: intermediação de crédito fora da regulação bancária.
- **Funções da moeda**: meio de troca, unidade de conta, reserva de valor.
- **Segurança cibernética** (Resolução CMN 4.893/2021, atualizada em 2025): política própria, plano de resposta a incidentes, controles mínimos; nuvem é permitida com requisitos.`,
      atencao: ['Fintech não significa empresa sem regulação.', 'Comparar preços é unidade de conta; pagar é meio de troca.', 'Correspondente não cobra tarifa própria.'],
      links: [['Open Finance', BC + 'estabilidadefinanceira/openfinance'], ['Fintechs', BC + 'estabilidadefinanceira/fintechs'], ['Lei nº 14.478/2022', P + '_ato2019-2022/2022/lei/L14478.htm']]
    }
  };

  return { teoria };
});
