// Trilha: módulos, tópicos, complementos, fontes e atualizações legais.
// Tópico = [título, [seções das apostilas], chave do complemento opcional]
window.VERIFIED_AT = '22/12/2026';

window.REFS = {
  cp: ['Código Penal (compilado)', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm'],
  cpp: ['Código de Processo Penal (compilado)', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm'],
  lep: ['Lei de Execução Penal (compilada)', 'https://www.planalto.gov.br/ccivil_03/leis/l7210compilado.htm'],
  l12030: ['Lei 12.030/2009 – perícias oficiais', 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12030.htm'],
  l12845: ['Lei 12.845/2013 – atendimento à violência sexual', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12845.htm'],
  l15516: ['Lei 15.516/2026 – protocolo intersetorial', 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/l15516.htm'],
  l15295: ['Lei 15.295/2025 – perfil genético', 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15295.htm'],
  l13787: ['Lei 13.787/2018 – prontuário digital', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13787.htm'],
  l10216: ['Lei 10.216/2001 – saúde mental', 'https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10216.htm'],
  l13146: ['Lei 13.146/2015 – Estatuto da Pessoa com Deficiência', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm'],
  l13431: ['Lei 13.431/2017 – escuta especializada', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13431.htm'],
  l8213: ['Lei 8.213/1991 – benefícios previdenciários', 'https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm'],
  l11907: ['Lei 11.907/2009 – carreira de perito médico', 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l11907.htm'],
  l12842: ['Lei 12.842/2013 – ato médico', 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12842.htm'],
  cpc: ['Código de Processo Civil', 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm'],
  cem: ['Código de Ética Médica – Res. CFM 2.217/2018', 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2018/2217_2018.pdf'],
  r2430: ['Res. CFM 2.430/2025 – ato médico pericial', 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2025/2430_2025.pdf'],
  r2381: ['Res. CFM 2.381/2024 – documentos médicos', 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2024/2381_2024.pdf'],
  r1779: ['Res. CFM 1.779/2005 – declaração de óbito', 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2005/1779_2005.pdf'],
  r2173: ['Res. CFM 2.173/2017 – morte encefálica', 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2017/2173_2017.pdf'],
  r1638: ['Res. CFM 1.638/2002 – prontuário médico', 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2002/1638_2002.pdf'],
  r1821: ['Res. CFM 1.821/2007 – guarda e digitalização', 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2007/1821_2007.pdf'],
  cnj487: ['Res. CNJ 487/2023 – Política Antimanicomial', 'https://atos.cnj.jus.br/atos/detalhar/4960'],
  stf: ['Portal do STF (acompanhar processos)', 'https://portal.stf.jus.br/'],
  editalma: ['Edital 1/2026 – Perícia Oficial do Maranhão (Cebraspe)', 'https://www.cebraspe.org.br/concursos/PERICIA_OFICIAL_MA_26'],
};

window.MODULES = [
  { id: 1, name: 'Fundamentos da Medicina Legal', short: 'Fundamentos', area: 'Medicina Legal', topics: [
    ['Conceito e definição de Medicina Legal', ['1.2', '3.1']],
    ['História da Medicina Legal', ['1.4']],
    ['Relação entre Medicina e Direito', ['3.2']],
    ['Áreas de atuação do médico-legista', ['3.1', '1.5']],
    ['Perícia médica e perícia criminal', ['1.3', '1.6']],
    ['Documentos médico-legais', ['3.3', '15.1']],
    ['Ética médica aplicada à perícia', ['18.11', '3.7'], 'etica'],
    ['Responsabilidade profissional', ['3.7', '18.5']],
    ['Legislação médico-legal brasileira', ['18.10']],
  ] },
  { id: 2, name: 'Criminalística e Perícia Criminal', short: 'Criminalística', area: 'Criminalística', topics: [
    ['Conceitos de criminalística', ['1.1', '1.3']],
    ['Local de crime', ['2.1', '2.2']],
    ['Preservação e isolamento do local', ['2.3', '2.4']],
    ['Cadeia de custódia', ['2.9']],
    ['Vestígios e evidências', ['1.7', '1.8', '1.9']],
    ['Coleta e preservação de materiais biológicos', ['2.6', '2.7', '2.8', '13.3']],
    ['Identificação de vestígios', ['2.11', '2.12', '16.3']],
    ['Fotografia pericial', ['2.5']],
    ['Laudo pericial', ['2.14', '2.10', '15.2']],
    ['Atuação do perito criminal', ['1.5', '1.10', '1.11']],
    ['Integração entre Medicina Legal e investigação criminal', ['16.2', '16.5', '1.6']],
  ] },
  { id: 3, name: 'Tanatologia Forense', short: 'Tanatologia', area: 'Tanatologia', topics: [
    ['Conceito de morte', ['6.1']],
    ['Diagnóstico médico-legal da morte', ['6.1', '6.2']],
    ['Morte natural, violenta e suspeita', ['6.10', '7.5']],
    ['Fenômenos cadavéricos', ['6.3']],
    ['Fenômenos abióticos imediatos e consecutivos', ['6.3', '6.4', '6.5', '6.6', '6.7']],
    ['Fenômenos transformativos', ['6.8', '10.2']],
    ['Cronotanatognose', ['6.9']],
    ['Estimativa do intervalo pós-morte', ['6.9', '10.3', '10.9']],
    ['Necropsia médico-legal', ['2.13', '7.1', '7.2', '7.3', '7.4', '7.6', '7.7']],
    ['Morte súbita', ['7.5'], 'morteSubita'],
    ['Morte por causas externas', ['7.5', '18.7', '18.8', '12.1', '12.4', '12.5', '12.6', '12.8', '12.9', '12.10']],
    ['Declaração e certificação do óbito', ['3.3', '6.10'], 'declaracaoObito'],
  ] },
  { id: 4, name: 'Traumatologia Forense', short: 'Traumatologia', area: 'Traumatologia', topics: [
    ['Conceito de lesão corporal', ['4.1']],
    ['Instrumentos e energias vulnerantes', ['4.2', '4.3']],
    ['Lesões por ação contundente', ['4.6']],
    ['Lesões cortantes', ['4.5']],
    ['Lesões perfurantes', ['4.4']],
    ['Lesões perfurocontundentes', ['4.9', '5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7', '5.8', '5.9', '5.10', '5.11', '5.12', '5.13', '5.14']],
    ['Lesões cortocontundentes', ['4.8', '4.7']],
    ['Lesões térmicas', ['4.12'], 'termicas'],
    ['Lesões elétricas', ['4.12'], 'eletricas'],
    ['Lesões químicas', ['12.2'], 'quimicas'],
    ['Asfixiologia forense', ['11.1', '11.2', '11.3', '11.4', '11.5', '11.7', '11.8', '11.10']],
    ['Afogamento', ['11.6']],
    ['Queimaduras', ['4.12'], 'queimaduras'],
    ['Avaliação médico-legal das lesões', ['4.10', '4.11', '4.14']],
    ['Classificação das lesões corporais segundo o Código Penal', ['4.13']],
  ] },
  { id: 5, name: 'Antropologia Forense', short: 'Antropologia', area: 'Antropologia Forense', topics: [
    ['Conceitos fundamentais', ['9.1', '9.2', '9.3']],
    ['Identificação humana', ['9.12', '18.6', '13.1', '13.2', '13.4', '13.9']],
    ['Antropometria', ['9.7'], 'antropometria'],
    ['Identificação de restos esqueletizados', ['9.3', '9.4', '9.11', '10.8']],
    ['Estimativa de idade biológica', ['9.6', '14.4']],
    ['Estimativa de sexo biológico', ['9.5']],
    ['Estimativa de estatura', ['9.7']],
    ['Análise craniana', ['9.5', '9.8', '9.10']],
    ['Análise da pelve', ['9.5', '9.6']],
    ['Identificação odontológica', ['14.1', '14.2', '14.3', '14.5', '14.7']],
    ['Particularidades ósseas', ['9.9', '9.10']],
    ['Tafonomia', ['10.1', '10.2', '10.3', '10.5', '10.6', '10.7']],
    ['Reconstrução facial forense', [], 'reconstrucaoFacial'],
    ['Perfil biológico', ['9.5', '9.6', '9.7', '9.8']],
    ['Identificação de indivíduos em desastres de massa', ['18.9', '14.6', '13.6']],
    ['Limitações e probabilidades na identificação humana', ['9.13', '13.5', '13.8']],
  ] },
  { id: 6, name: 'Sexologia Forense', short: 'Sexologia', area: 'Sexologia Forense', topics: [
    ['Conceitos fundamentais', ['18.1']],
    ['Crimes contra a dignidade sexual', ['18.1']],
    ['Exame de violência sexual', ['18.3']],
    ['Vestígios biológicos', ['13.3', '2.11']],
    ['Coleta e preservação de evidências', ['18.3', '13.3', '2.7']],
    ['Gravidez e aborto sob perspectiva médico-legal', ['18.2']],
    ['Infanticídio', ['18.2']],
    ['Aspectos legais e periciais', ['18.3', '18.1'], 'violenciaLei'],
    ['Atendimento humanizado às vítimas', ['18.3'], 'humanizado'],
  ] },
  { id: 7, name: 'Psiquiatria Forense', short: 'Psiquiatria', area: 'Psiquiatria Forense', topics: [
    ['Imputabilidade penal', ['18.4', '18.5']],
    ['Inimputabilidade', ['18.4'], 'criterioBiopsicologico'],
    ['Semi-imputabilidade', ['18.4'], 'semi'],
    ['Capacidade civil', ['18.4']],
    ['Responsabilidade penal', ['18.5']],
    ['Transtornos mentais e repercussões jurídicas', ['18.4'], 'transtornos'],
    ['Periculosidade e suas limitações conceituais', [], 'periculosidade'],
    ['Medidas de segurança', ['18.4'], 'medidaSeguranca'],
    ['Perícia psiquiátrica', ['18.4'], 'periciaPsiquiatrica'],
    ['Avaliação da capacidade de entendimento e autodeterminação', ['18.4'], 'criterioBiopsicologico'],
  ] },
  { id: 8, name: 'Perícia Médico-Legal', short: 'Perícia', area: 'Perícia Médico-Legal', topics: [
    ['Organização da perícia', ['3.4', '3.5'], 'organizacao'],
    ['Anamnese médico-legal', ['3.5'], 'anamnese'],
    ['Exame pericial', ['3.5', '15.3']],
    ['Avaliação de incapacidade', [], 'incapacidade'],
    ['Perícia de lesões corporais', ['3.5', '4.13', '4.14']],
    ['Perícia em violência sexual', ['18.3']],
    ['Perícia psiquiátrica', ['18.4'], 'periciaPsiquiatrica'],
    ['Perícia indireta', ['3.4'], 'indireta'],
    ['Laudo médico-legal', ['15.2', '15.3', '15.4', '3.9']],
    ['Parecer técnico', ['15.1', '15.7']],
    ['Quesitos periciais', ['3.5', '3.6', '7.6']],
    ['Discussão e conclusão pericial', ['15.5', '15.6', '15.8', '16.6', '16.9', '16.10', '16.11', '16.12', '16.15']],
    ['Assistência técnica', ['15.7'], 'assistencia'],
    ['Responsabilidade do perito', ['3.7', '3.8', '15.9', '15.10']],
  ] },
  { id: 9, name: 'Documentos Médico-Legais e Legislação', short: 'Documentos e leis', area: 'Legislação', topics: [
    ['Atestados', ['3.3'], 'atestados'],
    ['Declarações', [], 'declaracoes'],
    ['Relatórios médicos', ['3.3', '15.1'], 'relatorios'],
    ['Laudos periciais', ['15.1', '15.2']],
    ['Pareceres', ['3.3', '15.1']],
    ['Prontuário médico', [], 'prontuario'],
    ['Código de Ética Médica', ['18.11']],
    ['Código Penal', ['18.10', '4.13', '18.1']],
    ['Código de Processo Penal', ['3.4', '18.10']],
    ['Legislação relacionada à perícia', ['18.10', '1.5'], 'leiPericia'],
    ['Normas brasileiras de cadeia de custódia', ['2.9', '13.7']],
    ['Legislação sobre violência sexual e direitos humanos', ['18.3'], 'direitosHumanos'],
  ] },
];

// Complementos: temas que as apostilas não cobrem ou cobrem em poucas linhas.
window.SUPPS = {
  etica: { refs: ['r2430', 'cem', 'l12842'], html: `
<p>A <b>Resolução CFM 2.430/2025</b> é a norma atual do ato médico pericial. Ela revogou as Resoluções 1.497/1998 e 2.325/2022.</p>
<ul><li>A perícia médica é ato <b>privativo do médico</b> (arts. 2º e 3º).</li>
<li>A finalidade é <b>avaliativa, não terapêutica</b>: não há relação médico-paciente clássica (art. 5º, §§ 1º e 3º).</li>
<li>A responsabilidade é <b>personalíssima</b>: não se transfere a terceiros (art. 5º, § 6º).</li>
<li>O sigilo alcança todos os que participam do ato (art. 5º, § 8º).</li>
<li>Gravar ou filmar o exame depende de <b>anuência prévia</b>, e a gravação deve constar do laudo (art. 14).</li></ul>
<p>Continua valendo o capítulo XI do Código de Ética Médica (arts. 92 a 98), explicado na apostila.</p>` },

  morteSubita: { refs: ['r1779'], html: `
<p><b>Conceito:</b> morte natural e <b>inesperada</b>, instantânea ou poucas horas após o início dos sintomas. O limite de tempo varia entre autores: é comum usar 1 hora quando há testemunha e 24 horas desde que a pessoa foi vista bem.</p>
<p><b>Súbita não é sinônimo de suspeita.</b> Ela se torna suspeita quando falta uma explicação ou quando o contexto levanta dúvida.</p>
<ul><li><b>Causa mais frequente:</b> cardiovascular. Acima dos 35 anos predomina a doença coronariana. Nos mais jovens, pense em cardiomiopatias, miocardite, anomalia coronariana e canalopatias.</li>
<li><b>Outras:</b> tromboembolismo pulmonar, hemorragia subaracnóidea, ruptura de aneurisma, epilepsia.</li>
<li><b>Lactente:</b> a síndrome da morte súbita do lactente é diagnóstico de <b>exclusão</b>, em menor de 1 ano, depois de necropsia completa, exame do local e revisão da história clínica.</li></ul>
<p><b>Perícia:</b> necropsia completa, histologia do coração e do sistema de condução, toxicologia e, quando nada é encontrado, estudo genético ("autópsia molecular"). Coração normal não exclui arritmia: escreva "causa indeterminada após exames", nunca "parada cardíaca".</p>` },

  declaracaoObito: { refs: ['r1779', 'r2381'], html: `
<p>Quem emite a Declaração de Óbito (DO), conforme a <b>Res. CFM 1.779/2005</b>:</p>
<table><tr><th>Situação</th><th>Quem emite</th></tr>
<tr><td>Morte natural <b>com</b> assistência</td><td>médico assistente ou substituto da instituição</td></tr>
<tr><td>Morte natural <b>sem</b> assistência, com SVO</td><td>médicos do Serviço de Verificação de Óbitos</td></tr>
<tr><td>Morte natural <b>sem</b> assistência, sem SVO</td><td>médico do serviço público mais próximo; na falta, qualquer médico da localidade</td></tr>
<tr><td><b>Violenta ou não natural</b></td><td>serviço médico-legal, obrigatoriamente</td></tr>
<tr><td>Morte fetal</td><td>médico que assistiu a mãe, se gestação ≥ 20 semanas, peso ≥ 500 g e/ou estatura ≥ 25 cm</td></tr></table>
<p>Onde houver <b>um único médico</b>, ele é o responsável pela DO.</p>
<p><b>Causa da morte:</b> na Parte I, a última linha preenchida é a <b>causa básica</b> (a doença ou o evento que iniciou a sequência) e a primeira é a causa terminal. A Parte II traz condições que contribuíram. "Parada cardiorrespiratória" não é causa.</p>` },

  termicas: { refs: [], html: `
<p><b>Calor difuso (termonoses):</b> <b>insolação</b>, com exposição direta ao sol, e <b>intermação</b>, em ambiente quente e mal ventilado. O corpo não consegue dissipar calor; há hipertermia, alteração da consciência e falência de órgãos. Os achados de necropsia são inespecíficos: o diagnóstico depende do contexto.</p>
<p><b>Calor direto:</b> queimaduras (veja o tópico próprio).</p>
<p><b>Frio:</b> localmente causa <b>geladuras</b>, com eritema, bolhas e necrose em graus crescentes. De forma sistêmica causa <b>hipotermia</b>. Achados sugestivos: livores de tom róseo, erosões gástricas (manchas de Wischnewski) e, às vezes, corpo despido (desnudamento paradoxal), que pode ser confundido com violência sexual.</p>
<p><b>Cuidado na conclusão:</b> livores róseos também aparecem em corpo refrigerado e na intoxicação por monóxido de carbono.</p>` },

  eletricas: { refs: [], html: `
<table><tr><th>Origem</th><th>Termo</th><th>Achado típico</th></tr>
<tr><td>Natural (raio)</td><td><b>fulminação</b> se mata, <b>fulguração</b> se apenas lesiona</td><td>figuras de Lichtenberg, que somem em horas</td></tr>
<tr><td>Artificial</td><td><b>eletroplessão</b></td><td>marca elétrica de Jellinek na entrada; pode haver metalização da pele</td></tr></table>
<p><b>Como mata:</b> fibrilação ventricular (típica da baixa tensão), contração dos músculos respiratórios com asfixia, lesão do centro respiratório e queimaduras graves (alta tensão).</p>
<p><b>Limitação importante:</b> a marca elétrica <b>pode faltar</b>, sobretudo em pele molhada e contato amplo (banho, piscina). Sem marca, o diagnóstico depende do local: fonte de energia, isolamento, piso molhado, medição do equipamento. O laudo deve dizer isso.</p>
<p><b>Segurança:</b> ninguém se aproxima do corpo antes de confirmar o desligamento da energia.</p>` },

  quimicas: { refs: [], html: `
<p><b>Cáusticos</b> lesam por contato; <b>venenos</b> agem depois de absorvidos (toxicologia).</p>
<table><tr><th></th><th>Ácidos</th><th>Bases (álcalis)</th></tr>
<tr><td>Necrose</td><td>de <b>coagulação</b></td><td>de <b>liquefação</b></td></tr>
<tr><td>Escara</td><td>seca, firme, tende a limitar a penetração</td><td>mole, úmida, untuosa, tende a ser mais profunda</td></tr>
<tr><td>Exemplo</td><td>sulfúrico (escura), nítrico (amarelada)</td><td>soda cáustica</td></tr></table>
<p><b>Vitriolagem:</b> lançar substância corrosiva em alguém, em geral no rosto. Costuma discutir <b>deformidade permanente</b> (CP art. 129, § 2º, IV) e perda de função (visão).</p>
<p><b>Perícia:</b> descreva o padrão de escorrimento e respingos (indica a posição da vítima), teste o pH, guarde as roupas em recipiente adequado, colha amostra antes da lavagem quando isso <b>não atrasar o socorro</b>. Ingestão: procure lesões em lábios, boca e esôfago.</p>` },

  queimaduras: { refs: ['cp'], html: `
<p><b>Extensão (regra dos nove, adulto):</b> cabeça e pescoço 9%; cada membro superior 9%; tronco anterior 18%; tronco posterior 18%; cada membro inferior 18%; períneo 1%. Em <b>crianças</b> a proporção muda: use a tabela de Lund e Browder.</p>
<p><b>Estava viva no fogo?</b></p>
<ul><li><b>Fuligem nas vias aéreas</b> abaixo das cordas vocais (sinal de Montalti).</li>
<li><b>Carboxi-hemoglobina</b> elevada.</li>
<li>Bolhas com líquido rico em proteínas e halo de eritema (sinal de Chambert).</li></ul>
<p><b>A ausência não prova o contrário:</b> morte muito rápida (explosão, chama direta) pode não deixar fuligem nem COHb alta.</p>
<p><b>Artefatos do calor que imitam violência:</b> posição de boxeador, fendas na pele, fraturas por calor e <b>hematoma extradural térmico</b>.</p>
<p><b>Padrão que alerta para maus-tratos:</b> escaldadura com limite nítido "em luva" ou "em meia", simétrica, sem respingos, sugere imersão forçada. Compare com o relato e notifique.</p>` },

  antropometria: { refs: [], html: `
<p><b>Antropometria</b> é a medição sistemática do corpo ou do esqueleto.</p>
<ul><li><b>Bertillon (Paris, fim do século XIX):</b> primeiro sistema policial de identificação, com medidas ósseas, fotografia padronizada e "retrato falado". Falhou por erro de medição e por pessoas com medidas semelhantes.</li>
<li><b>Substituição:</b> a datiloscopia (Vucetich, Galton-Henry) atende melhor aos requisitos de unicidade e imutabilidade.</li>
<li><b>Hoje:</b> medidas com paquímetro, compasso e tábua osteométrica alimentam fórmulas de <b>sexo, estatura e idade</b>.</li></ul>
<p><b>Boas práticas:</b> repetir a medida, informar o instrumento, calcular o erro, escolher fórmula de população próxima e apresentar <b>intervalo</b>. Fórmula estrangeira em brasileiro exige ressalva no laudo.</p>` },

  reconstrucaoFacial: { refs: [], html: `
<p>Também chamada <b>aproximação facial</b>, termo mais honesto: produz um rosto <b>possível</b> a partir do crânio.</p>
<ol><li>Definir antes o perfil biológico (sexo, idade, ancestralidade provável, estatura).</li>
<li>Colocar marcadores de espessura de tecidos moles em pontos craniométricos.</li>
<li>Reconstruir músculos e pele, manualmente ou por computador (tomografia e modelagem 3D).</li>
<li>Estimar olhos, nariz e boca por relações anatômicas. Cabelo, cor da pele e dos olhos <b>não</b> saem do crânio.</li></ol>
<p><b>Para que serve:</b> gerar pistas. Divulga-se a imagem para que alguém sugira um nome.</p>
<p><b>Para que não serve: não identifica ninguém.</b> A identidade depende de método primário (digitais, odontologia ou DNA). A sobreposição crânio-foto ajuda principalmente a <b>excluir</b>.</p>
<p>No laudo: "imagem aproximada, com finalidade de divulgação; não constitui identificação".</p>` },

  violenciaLei: { refs: ['l15516', 'l12845', 'cp', 'l13431'], html: `
<p><b>Lei 15.516, de 22/09/2026</b> criou o Protocolo Intersetorial de Atendimento e Resposta Integrada. Pontos que mudam a perícia:</p>
<ul><li>O serviço de saúde preserva vestígios e <b>encaminha o material ao órgão de perícia oficial</b> (art. 4º, III e IV).</li>
<li>Exame de corpo de delito com <b>prioridade máxima</b>; se a vítima não puder ir, <b>o perito vai até ela</b> (V e VI).</li>
<li>Onde não houver perícia oficial, perito não oficial nomeado (VII).</li>
<li>Laudo em até <b>10 dias corridos</b>, prorrogável conforme o CPP (VIII).</li>
<li>Nova redação da Lei 12.845/2013: coleta para <b>toxicológico</b> se indicado, comunicação à autoridade policial em <b>24 horas</b> e exame de DNA com inclusão no Banco Nacional mesmo sem autor identificado.</li>
<li>Descumprir o protocolo e revitimizar pode configurar <b>violência institucional</b> (art. 6º).</li></ul>
<p>No <b>estupro de vulnerável</b>, a Lei 15.353/2026 deixou expresso que a presunção de vulnerabilidade é <b>absoluta</b> (CP art. 217-A, § 4º-A).</p>` },

  humanizado: { refs: ['l15516', 'l12845', 'l13431'], html: `
<p><b>Ordem de prioridade:</b> segurança e saúde primeiro, prova depois. As profilaxias têm prazo.</p>
<ul><li><b>Ambiente:</b> sala reservada, com privacidade e atendimento multidisciplinar (Lei 15.516/2026, art. 4º, § 2º).</li>
<li><b>Informação:</b> explicar cada etapa e os direitos em linguagem clara.</li>
<li><b>Consentimento por etapa:</b> a pessoa pode aceitar uma parte do exame e recusar outra, e pode parar a qualquer momento.</li>
<li><b>Relato único:</b> perguntar só o necessário para orientar o exame. Criança e adolescente: escuta especializada e depoimento especial (Lei 13.431/2017).</li>
<li><b>Linguagem:</b> registrar "refere", nunca "alega" com tom de descrença. Não comentar roupa, comportamento ou vida sexual anterior.</li></ul>
<p><b>Não condicione o cuidado ao boletim de ocorrência:</b> o atendimento é obrigatório e imediato no SUS.</p>` },

  criterioBiopsicologico: { refs: ['cp'], html: `
<p>O Brasil adota o critério <b>biopsicológico</b> (CP art. 26). São três perguntas, e todas precisam de resposta:</p>
<ol><li><b>Causal:</b> havia doença mental ou desenvolvimento mental incompleto ou retardado?</li>
<li><b>Cronológico:</b> isso existia <b>ao tempo da ação ou omissão</b>?</li>
<li><b>Consequencial:</b> por causa disso, a pessoa era inteiramente incapaz de <b>entender</b> o caráter ilícito <b>ou</b> de <b>determinar-se</b> conforme esse entendimento?</li></ol>
<p><b>Diagnóstico sozinho não basta.</b> Uma pessoa com esquizofrenia pode ter agido com plena capacidade em um fato sem relação com sintomas.</p>
<p><b>Indícios úteis:</b> planejamento, ocultação do ato, relato imediato, tratamento em curso, sintomas documentados na época, comportamento logo antes e depois. São elementos de análise, não provas isoladas.</p>
<p>O perito responde sobre os três pontos; <b>quem declara a inimputabilidade é o juiz</b>.</p>` },

  semi: { refs: ['cp'], html: `
<p><b>CP art. 26, parágrafo único:</b> por <b>perturbação da saúde mental</b> ou desenvolvimento mental incompleto ou retardado, o agente <b>não era inteiramente capaz</b>. A capacidade estava reduzida, não abolida.</p>
<ul><li>Consequência: a pena <b>pode</b> ser reduzida de um a dois terços.</li>
<li>Se houver necessidade de tratamento especial, a pena pode ser <b>substituída</b> por internação ou tratamento ambulatorial (art. 98).</li>
<li>Sistema <b>vicariante</b>: pena reduzida <b>ou</b> medida de segurança, nunca as duas somadas.</li></ul>
<p>Na prática é a conclusão mais difícil: exige mostrar <b>em que</b> a capacidade estava diminuída e com base em quê.</p>` },

  transtornos: { refs: ['cp', 'l13146'], html: `
<table><tr><th>Condição</th><th>O que a perícia examina</th></tr>
<tr><td>Transtornos psicóticos</td><td>delírio ou alucinação ligados diretamente ao fato</td></tr>
<tr><td>Transtorno bipolar</td><td>fase (mania, depressão grave) na data do fato</td></tr>
<tr><td>Deficiência intelectual</td><td>grau, adaptação, compreensão concreta daquele ato</td></tr>
<tr><td>Demências</td><td>estágio na época; capacidade para testar e contratar</td></tr>
<tr><td>Dependência química</td><td>intoxicação, abstinência ou psicose associada; origem da embriaguez (CP art. 28)</td></tr>
<tr><td>Transtornos da personalidade</td><td>em regra o entendimento está preservado; discute-se a autodeterminação caso a caso</td></tr></table>
<p><b>Não existe tabela "diagnóstico = inimputável".</b></p>
<p><b>Área civil:</b> deficiência não retira, por si, a capacidade civil (Lei 13.146/2015). A perícia avalia atos específicos e o apoio de que a pessoa precisa.</p>
<p><b>Evite o estigma:</b> a maioria das pessoas com transtorno mental não comete violência e é mais frequentemente vítima.</p>` },

  periculosidade: { refs: ['cp', 'cnj487', 'l10216'], html: `
<p><b>É conceito jurídico, não diagnóstico médico.</b> O Código Penal liga a duração da medida de segurança à "cessação de periculosidade" verificada por perícia médica (art. 97, § 1º).</p>
<p><b>Limitações que você deve saber explicar:</b></p>
<ul><li>Prever comportamento individual tem erro alto. Instrumentos estruturados estimam risco de <b>grupos</b>, por prazo limitado.</li>
<li>O risco é <b>dinâmico</b>: muda com tratamento, moradia, uso de substâncias e rede de apoio.</li>
<li>Superestimar o risco prolonga privação de liberdade; o falso-positivo tem custo humano.</li>
<li>Equiparar transtorno mental a perigo é estigma sem base científica.</li></ul>
<p><b>Como escrever melhor:</b> descreva fatores de risco e de proteção, o contexto, o prazo da avaliação e o que reduziria o risco. Em vez de "é perigoso", use "no contexto X, os fatores A e B aumentam o risco; o acompanhamento C tende a reduzi-lo".</p>` },

  medidaSeguranca: { refs: ['cp', 'cnj487', 'l10216', 'stf'], html: `
<ul><li><b>Espécies (CP art. 96):</b> internação e tratamento ambulatorial.</li>
<li><b>Prazo mínimo:</b> 1 a 3 anos (art. 97, § 1º), com perícia ao fim do prazo e depois anual (§ 2º).</li>
<li><b>Prazo máximo:</b> a lei diz "indeterminado", mas a <b>Súmula 527 do STJ</b> limita ao máximo da pena abstrata do crime.</li>
<li><b>Lei 10.216/2001:</b> internação só quando os recursos extra-hospitalares forem insuficientes.</li>
<li><b>Res. CNJ 487/2023 (Política Antimanicomial):</b> prioriza o tratamento ambulatorial (art. 12), trata a internação como excepcional (art. 13) e prevê interdição e fechamento dos estabelecimentos de custódia (art. 18, com prazos alterados pela Res. 572/2024).</li></ul>
<p><b>Ponto em aberto:</b> a validade da Res. 487 é discutida no STF (ADIs 7.389, 7.454 e 7.566 e ADPF 1.076). O relator votou pela validade, e o julgamento foi suspenso por pedido de vista em julho de 2025. Na conferência de 22/12/2026 não foi localizada decisão final. Confira o portal do STF antes de citar.</p>` },

  periciaPsiquiatrica: { refs: ['cpp', 'r2430'], html: `
<p><b>Incidente de insanidade mental (CPP arts. 149 a 154):</b> instaurado pelo juiz quando há dúvida sobre a integridade mental do acusado.</p>
<p><b>Roteiro:</b> leitura dos autos → explicação da finalidade e dos limites do sigilo → história de vida e de tratamento → exame do estado mental → relato do fato → informações de terceiros e prontuários → discussão → resposta aos quesitos.</p>
<p><b>Exame do estado mental:</b> aparência e atitude, consciência, orientação, atenção, memória, linguagem, pensamento (curso e conteúdo), sensopercepção, humor e afeto, vontade e psicomotricidade, juízo crítico, inteligência.</p>
<p><b>Simulação</b> (finge), <b>dissimulação</b> (esconde) e <b>metassimulação</b> (exagera o que tem). Suspeite pela incoerência entre relato, comportamento observado e documentos. Nunca conclua por um sinal só.</p>
<p><b>Estado atual × estado na época do fato:</b> são duas avaliações distintas. Escreva as duas.</p>` },

  organizacao: { refs: ['r2430', 'cpp', 'l12030'], html: `
<p>Tipos definidos pela <b>Res. CFM 2.430/2025, art. 7º</b>:</p>
<table><tr><th>Perícia</th><th>Onde ocorre</th></tr>
<tr><td>Médico-legal e forense oficial</td><td>IML e órgãos periciais oficiais; instrui investigação e processo criminal</td></tr>
<tr><td>Médico-judicial</td><td>determinada pelo juiz, em qualquer ramo da Justiça</td></tr>
<tr><td>Médico-previdenciária</td><td>INSS</td></tr>
<tr><td>Médico-administrativa</td><td>administração pública (exceto INSS) ou privada</td></tr></table>
<p><b>Antes de começar:</b> quem requisitou? qual a pergunta? tenho competência técnica? há impedimento ou suspeição (CPP arts. 279 e 280; CEM art. 93)? quais documentos faltam?</p>
<p><b>Conteúdo obrigatório do laudo (art. 8º):</b> metodologia, objeto da perícia, análise técnica e científica e resposta aos quesitos, quando houver.</p>` },

  anamnese: { refs: ['r2430'], html: `
<p>Difere da anamnese clínica porque a pessoa tem um <b>interesse</b> no resultado e o perito não a trata.</p>
<ol><li><b>Identifique e informe:</b> confira o documento, explique quem você é, a finalidade do exame e que o conteúdo irá para o laudo.</li>
<li><b>Relato livre primeiro:</b> registre com as palavras da pessoa, entre aspas ou com "refere que".</li>
<li><b>Depois, o necessário:</b> data e hora, mecanismo, instrumento, posição, sintomas, atendimento médico, afastamento das atividades.</li>
<li><b>Antecedentes que mudam a leitura:</b> lesões anteriores, cirurgias, anticoagulante, doenças ósseas ou de pele.</li>
<li><b>Compare</b> relato, exame e documentos. Discordância se registra, não se resolve no lugar do juiz.</li></ol>
<p><b>Evite perguntas que induzem:</b> "Ele bateu com o cabo da vassoura?" → "Com o que foi?"</p>
<p>O histórico <b>não é prova</b>: não o repita na conclusão como se fosse achado.</p>` },

  incapacidade: { refs: ['l8213', 'cp', 'r2430'], html: `
<p><b>Doença não é o mesmo que incapacidade.</b> Avalia-se a repercussão da doença sobre uma <b>função</b> e uma <b>atividade</b>.</p>
<table><tr><th>Eixo</th><th>Opções</th></tr>
<tr><td>Grau</td><td>parcial ou total</td></tr>
<tr><td>Duração</td><td>temporária ou permanente</td></tr>
<tr><td>Abrangência</td><td>uniprofissional, multiprofissional ou omniprofissional</td></tr></table>
<p><b>Datas que o laudo previdenciário fixa:</b> DID (início da doença) e DII (início da incapacidade). Podem ser muito distantes entre si.</p>
<p><b>Três conceitos que se confundem:</b></p>
<ul><li><b>Penal:</b> "incapacidade para as <b>ocupações habituais</b> por mais de 30 dias" (CP art. 129, § 1º, I). Vale para criança e aposentado.</li>
<li><b>Penal gravíssima:</b> "incapacidade permanente para <b>o trabalho</b>" (§ 2º, I).</li>
<li><b>Previdenciário:</b> incapacidade para o trabalho ou atividade habitual do segurado (Lei 8.213/1991, arts. 42 e 59).</li></ul>
<p>A avaliação <b>atual</b> de capacidade não pode ser feita por perícia indireta ou a distância fora das hipóteses da Res. CFM 2.430/2025 (arts. 18 e 19).</p>` },

  indireta: { refs: ['cpp', 'r2430'], html: `
<p>É a perícia feita sobre <b>documentos</b>, porque os vestígios desapareceram ou a pessoa não pode ser examinada: prontuário, ficha de atendimento, fotos, exames de imagem.</p>
<p><b>Limites da Res. CFM 2.430/2025, art. 18, § 2º</b> (uso de telemedicina e perícia indireta). Não cabe quando envolver:</p>
<ul><li>dano pessoal não documentado antes em prontuário;</li><li>quantificação do dano;</li><li>avaliação atual de capacidades, inclusive laborativa;</li><li>questões que exijam exame presencial.</li></ul>
<p><b>Como redigir:</b> liste cada documento (data, autor, serviço), diga o que ele permite e o que <b>não</b> permite concluir, e atribua a descrição à fonte: "segundo a ficha de atendimento de…".</p>
<p>Prontuário pobre leva a conclusão limitada. "Sem elementos para afirmar" é resposta técnica correta.</p>` },

  assistencia: { refs: ['cpp', 'cpc', 'r2430'], html: `
<p><b>Assistente técnico</b> é o profissional de confiança da <b>parte</b>. Não é imparcial, mas deve ser <b>honesto e técnico</b>.</p>
<ul><li><b>Processo penal (CPP art. 159, §§ 3º a 5º):</b> as partes podem formular quesitos e indicar assistente, que atua depois da admissão pelo juiz e da conclusão dos exames e do laudo oficial.</li>
<li><b>Processo civil (CPC):</b> indicação e quesitos em 15 dias da nomeação (art. 465, § 1º); assistentes não se sujeitam a impedimento ou suspeição (art. 466, § 1º); parecer em 15 dias da intimação do laudo (art. 477, § 1º).</li></ul>
<p><b>O que faz:</b> elabora quesitos, acompanha a perícia, analisa o laudo e emite <b>parecer técnico</b>.</p>
<p><b>Assistência remota:</b> possível se o perito estiver presencialmente com o periciado e com autorização deste (Res. CFM 2.430/2025, art. 20).</p>
<p><b>Limite ético:</b> é vedado receber valor vinculado ao sucesso da causa na função de perito ou auditor (CEM art. 96).</p>` },

  atestados: { refs: ['r2381', 'cp'], html: `
<p>A norma atual é a <b>Res. CFM 2.381/2024</b>, que <b>revogou a Res. 1.658/2002</b> citada na apostila.</p>
<p><b>Todo documento médico deve ter, no mínimo (art. 2º, § 1º):</b> nome e CRM/UF; RQE, quando houver; nome e CPF do paciente; data; assinatura (qualificada, se eletrônico); contato profissional e endereço.</p>
<ul><li><b>Atestado de afastamento:</b> informa a quantidade de dias.</li>
<li><b>Atestado de acompanhamento:</b> confirma a presença de quem acompanhou o paciente.</li>
<li><b>Atestado de saúde ocupacional (ASO):</b> aptidão para o trabalho, conforme a NR-7.</li></ul>
<p><b>Diagnóstico ou CID</b> só por justa causa, dever legal ou pedido do paciente, registrado no atestado e no prontuário (art. 5º, §§ 3º e 4º).</p>
<p><b>Identificação:</b> conferir documento oficial com foto (art. 3º, redação restabelecida pela Res. 2.475/2026).</p>
<p>Atestado falso é crime do médico (CP art. 302).</p>` },

  declaracoes: { refs: ['r2381', 'r1779'], html: `
<ul><li><b>Declaração de comparecimento:</b> fornecida pelo setor administrativo do serviço ou pelo médico, <b>sem recomendar afastamento</b>. Pode justificar falta se o empregador aceitar.</li>
<li><b>Declaração de óbito:</b> documento médico com valor médico-legal e sanitário. Quem emite em cada situação está no tópico de Tanatologia.</li></ul>
<p><b>Atestado × declaração:</b> o atestado afirma um fato médico e suas consequências; a declaração de comparecimento só informa que a pessoa esteve no serviço.</p>` },

  relatorios: { refs: ['r2381'], html: `
<p>A Res. CFM 2.381/2024 distingue (art. 4º):</p>
<ul><li><b>Relatório médico circunstanciado:</b> emitido por quem atende ou atendeu o paciente. Traz data de início, evolução, tratamento e prognóstico; diagnóstico só com autorização.</li>
<li><b>Relatório médico especializado:</b> pedido para fins de perícia; acrescenta discussão técnica, literatura e conclusão sobre o que se quer comprovar.</li></ul>
<p><b>Não confunda</b> com o <b>relatório médico-legal</b> da doutrina (auto ou laudo), que descreve uma perícia.</p>
<p>O médico assistente não preenche formulário que caracterize perícia para benefício fiscal do próprio paciente (art. 6º): quem trata não é perito.</p>` },

  prontuario: { refs: ['r1638', 'r1821', 'l13787', 'cem'], html: `
<p><b>Conceito (Res. CFM 1.638/2002):</b> documento único, com informações, sinais e imagens sobre a saúde do paciente e a assistência prestada; tem caráter legal, sigiloso e científico.</p>
<ul><li><b>É do paciente</b> quanto ao conteúdo; a instituição guarda.</li>
<li><b>Guarda mínima:</b> 20 anos a partir do último registro, para papel e digitalizado (Lei 13.787/2018, art. 6º).</li>
<li><b>Digitalização:</b> Res. CFM 1.821/2007, alterada pela 2.218/2018, e Lei 13.787/2018.</li>
<li><b>Sigilo:</b> liberação com autorização do paciente, por ordem judicial ou para defesa do próprio médico (CEM art. 89).</li></ul>
<p><b>Valor pericial:</b> é a principal fonte da perícia indireta e da avaliação de conduta médica. Verifique data e hora, autoria, rasuras, lacunas e coerência entre evolução, prescrição e exames.</p>
<p>Na perícia judicial, o perito pode pedir ao juízo que requisite a cópia, em caráter confidencial (Res. CFM 2.430/2025, art. 10).</p>` },

  leiPericia: { refs: ['l12030', 'cpp', 'r2430', 'l12842'], html: `
<ul><li><b>Lei 12.030/2009:</b> autonomia técnica, científica e funcional; <b>concurso público</b> com formação específica (art. 2º). São peritos oficiais de natureza criminal: <b>peritos criminais, médico-legistas e odontolegistas</b> (art. 5º).</li>
<li><b>CPP arts. 158 a 184:</b> exame de corpo de delito, cadeia de custódia, perito oficial, laudo e prazos.</li>
<li><b>Lei 12.842/2013:</b> define os atos privativos do médico, entre eles a perícia médica.</li>
<li><b>Res. CFM 2.430/2025:</b> regras éticas e técnicas do ato médico pericial.</li></ul>
<p>Cada estado organiza sua perícia (Polícia Civil, Polícia Científica ou órgão autônomo). Consulte a lei orgânica local.</p>` },

  direitosHumanos: { refs: ['l15516', 'l12845', 'l13431', 'cem'], html: `
<p><b>Violência sexual:</b> Leis 12.845/2013 (com a redação de 2026), 13.431/2017, 14.245/2021 e 15.516/2026; Decreto 7.958/2013.</p>
<p><b>Tortura e pessoas privadas de liberdade:</b></p>
<ul><li><b>Lei 9.455/1997</b> define o crime de tortura.</li>
<li><b>Lei 12.847/2013</b> criou o Sistema Nacional de Prevenção e Combate à Tortura.</li>
<li><b>Protocolo de Istambul (ONU):</b> referência para documentar tortura. Recomenda exame físico e <b>psicológico</b>, privado, sem a presença de agentes de custódia.</li>
<li><b>Protocolo de Minnesota (ONU):</b> investigação de mortes potencialmente ilegais.</li>
<li><b>CEM art. 95:</b> veda exame de corpo de delito dentro de delegacias, unidades militares, casas de detenção e presídios.</li></ul>
<p><b>Graus de consistência usados no Protocolo de Istambul:</b> não consistente, consistente, altamente consistente, típico e diagnóstico. A ausência de lesões <b>não</b> afasta tortura.</p>` },
};

// Mudanças localizadas ao comparar as apostilas com o texto vigente.
window.UPDATES = [
  { id: 'u1', title: 'Documentos médicos: a Res. CFM 1.658/2002 foi revogada', date: '2024', secs: ['3.3'], mods: [1, 9], ref: 'r2381',
    text: 'Onde a apostila cita a Res. CFM 1.658/2002 (atestados), use a <b>Res. CFM 2.381/2024</b>. O art. 3º voltou à redação original com a Res. 2.475/2026.' },
  { id: 'u2', title: 'Perfil genético: vale para todo condenado em regime inicial fechado', date: '2025', secs: ['13.7'], mods: [5, 9], ref: 'l15295',
    text: 'A <b>Lei 15.295/2025</b> mudou o art. 9º-A da LEP: a coleta é obrigatória para o <b>condenado à pena de reclusão em regime inicial fechado</b>, no ingresso, sem lista de crimes. A recusa continua sendo falta grave (§ 8º). Também ampliou a coleta na identificação criminal (Lei 12.037/2009, arts. 3º e 5º).' },
  { id: 'u3', title: 'Estupro de vulnerável: penas maiores e presunção absoluta', date: '2025–2026', secs: ['18.1'], mods: [6, 9], ref: 'cp',
    text: 'A <b>Lei 15.280/2025</b> elevou a pena do art. 217-A para <b>10 a 18 anos</b> de reclusão e multa. A <b>Lei 15.353/2026</b> incluiu o § 4º-A: a presunção de vulnerabilidade é <b>absoluta</b>.' },
  { id: 'u4', title: 'Violência sexual: novo protocolo nacional', date: '22/09/2026', secs: ['18.3', '13.3'], mods: [2, 6, 8, 9], ref: 'l15516',
    text: 'A <b>Lei 15.516/2026</b> criou o protocolo intersetorial e alterou a Lei 12.845/2013: comunicação à polícia em <b>24 horas</b>, coleta para toxicológico se indicado, DNA para o Banco Nacional e laudo em até <b>10 dias corridos</b>, prorrogável conforme o CPP.' },
  { id: 'u5', title: 'Vicaricídio: novo crime no Código Penal', date: '2026', secs: ['18.10'], mods: [1, 3, 9], ref: 'cp',
    text: 'A <b>Lei 15.384/2026</b> incluiu o art. 121-B: matar descendente, ascendente, dependente ou pessoa sob responsabilidade da mulher <b>para causar sofrimento a ela</b>, em contexto de violência doméstica. Pena: 20 a 40 anos de reclusão.' },
  { id: 'u6', title: 'Lesão corporal: penas e hipóteses alteradas', date: '2024–2026', secs: ['4.13'], mods: [4, 8, 9], ref: 'cp',
    text: 'A divisão em leve, grave e gravíssima (§§ 1º e 2º) <b>não mudou</b>. Mudaram as formas específicas: violência doméstica (§ 9º) e contra a mulher por razões da condição do sexo feminino (§ 13) têm pena de <b>2 a 5 anos</b> de reclusão (Lei 14.994/2024). Há aumentos novos no § 12 (Lei 15.159/2025) e nos §§ 3º-A e 8º-A (Lei 15.358/2026).' },
  { id: 'u7', title: 'Ato médico pericial: nova resolução do CFM', date: '2025', secs: ['3.7', '18.11'], mods: [1, 8, 9], ref: 'r2430',
    text: 'A <b>Res. CFM 2.430/2025</b> passou a reger a perícia médica, com regras sobre laudo, gravação do exame, acompanhantes e telemedicina.' },
  { id: 'u8', title: 'Medidas de segurança: política do CNJ em discussão no STF', date: 'em aberto', secs: ['18.4'], mods: [7], ref: 'cnj487',
    text: 'A <b>Res. CNJ 487/2023</b> prioriza o tratamento ambulatorial. A validade está em julgamento no STF (ADI 7.389 e outras), suspenso por pedido de vista. <b>Trate como tema em aberto.</b>' },
  { id: 'u9', title: 'Aborto legal: situação no STF', date: 'em aberto', secs: ['18.2'], mods: [6], ref: 'stf',
    text: 'As hipóteses do art. 128 e a ADPF 54 continuam valendo. A ADPF 442 (descriminalização até 12 semanas) e a ADPF 1.207 (atuação da enfermagem) <b>não tinham julgamento de mérito localizado</b> em 22/12/2026. A liminar de 2025 que autorizava a enfermagem foi derrubada pelo Plenário.' },
];
