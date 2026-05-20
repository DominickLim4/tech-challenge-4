const { randomUUID } = require('crypto');

const teachers = [
  {
    id: randomUUID(),
    name: 'Ana Paula Silva',
    email: 'professor@blogapp.com',
    subject: 'matematica',
    password: '123456',
  },
  {
    id: randomUUID(),
    name: 'Carlos Eduardo Santos',
    email: 'carlos@blogapp.com',
    subject: 'historia',
    password: '123456',
  },
  {
    id: randomUUID(),
    name: 'Fernanda Costa',
    email: 'fernanda@blogapp.com',
    subject: 'ciencias',
    password: '123456',
  },
];

const students = [
  {
    id: randomUUID(),
    name: 'Lucas Oliveira',
    email: 'lucas@aluno.com',
    grade: '1º Ano',
    password: '123456',
  },
  {
    id: randomUUID(),
    name: 'Mariana Ferreira',
    email: 'mariana@aluno.com',
    grade: '2º Ano',
    password: '123456',
  },
  {
    id: randomUUID(),
    name: 'Pedro Souza',
    email: 'pedro@aluno.com',
    grade: '3º Ano',
    password: '123456',
  },
  {
    id: randomUUID(),
    name: 'Julia Lima',
    email: 'julia@aluno.com',
    grade: '1º Ano',
    password: '123456',
  },
  {
    id: randomUUID(),
    name: 'Rafael Mendes',
    email: 'rafael@aluno.com',
    grade: '2º Ano',
    password: '123456',
  },
];

const posts = [
  {
    id: randomUUID(),
    title: 'Introdução às Equações do 2º Grau',
    content:
      'Uma equação do segundo grau é uma equação polinomial de grau 2, ou seja, a maior potência da incógnita é 2. Sua forma geral é ax² + bx + c = 0, onde a, b e c são coeficientes reais e a ≠ 0.\n\nPara resolver uma equação do segundo grau, utilizamos a fórmula de Bhaskara:\nx = (-b ± √(b² - 4ac)) / 2a\n\nO discriminante Δ = b² - 4ac determina a natureza das raízes:\n- Δ > 0: duas raízes reais distintas\n- Δ = 0: duas raízes reais iguais\n- Δ < 0: sem raízes reais\n\nExemplo: resolva x² - 5x + 6 = 0\na=1, b=-5, c=6\nΔ = 25 - 24 = 1\nx = (5 ± 1) / 2 → x₁ = 3 e x₂ = 2',
    author: 'Ana Paula Silva',
    subject: 'matematica',
    createdAt: new Date('2026-05-01').toISOString(),
    updatedAt: new Date('2026-05-01').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'A Revolução Francesa e suas Consequências',
    content:
      'A Revolução Francesa (1789-1799) foi um período de transformação política e social radical na França que derrubou a monarquia, estabeleceu uma república e culminou na ascensão de Napoleão Bonaparte.\n\nAs principais causas foram:\n- Crise financeira do Estado francês\n- Desigualdade social entre os três estados\n- Influência do Iluminismo\n- Más colheitas e fome\n\nA revolução produziu documentos históricos fundamentais como a Declaração dos Direitos do Homem e do Cidadão, baseada nos ideais de Liberdade, Igualdade e Fraternidade.\n\nSuas consequências se espalharam pela Europa, inspirando movimentos revolucionários e o fim das monarquias absolutistas.',
    author: 'Carlos Eduardo Santos',
    subject: 'historia',
    createdAt: new Date('2026-05-05').toISOString(),
    updatedAt: new Date('2026-05-05').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Fotossíntese: Como as Plantas Produzem Energia',
    content:
      'A fotossíntese é o processo pelo qual as plantas, algas e algumas bactérias convertem luz solar em energia química. Ocorre principalmente nas folhas, nos cloroplastos.\n\nEquação geral:\n6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂\n\nO processo tem duas etapas principais:\n1. Fase clara (reações de luz): ocorre nos tilacoides, produz ATP e NADPH\n2. Fase escura (Ciclo de Calvin): ocorre no estroma, usa ATP e NADPH para fixar CO₂\n\nFatores que influenciam a fotossíntese:\n- Intensidade luminosa\n- Concentração de CO₂\n- Temperatura\n- Disponibilidade de água\n\nA fotossíntese é fundamental para a vida na Terra, pois produz o oxigênio que respiramos e é a base das cadeias alimentares.',
    author: 'Fernanda Costa',
    subject: 'ciencias',
    createdAt: new Date('2026-05-08').toISOString(),
    updatedAt: new Date('2026-05-08').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Dom Casmurro: Capitu Traiu ou Não?',
    content:
      'Dom Casmurro, publicado em 1899 por Machado de Assis, é considerado uma das obras máximas do Realismo brasileiro. O romance narra a história de Bentinho, conhecido como Dom Casmurro, e sua obsessão com a suposta traição de sua esposa Capitu.\n\nA questão central do romance — Capitu traiu Bentinho com seu amigo Escobar? — permanece em aberto e é um dos maiores debates da literatura brasileira.\n\nArgumentos de que traiu:\n- O narrador descreve semelhanças entre Escobar e o filho Ezequiel\n- O comportamento de Capitu no velório de Escobar\n\nArgumentos de que não traiu:\n- Bentinho é um narrador não confiável, ciumento e possessivo\n- Não há provas concretas, apenas interpretações subjetivas\n\nMachado de Assis construiu intencionalmente essa ambiguidade, deixando ao leitor a responsabilidade do julgamento.',
    author: 'Ana Paula Silva',
    subject: 'literatura',
    createdAt: new Date('2026-05-10').toISOString(),
    updatedAt: new Date('2026-05-10').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Biomas Brasileiros: Diversidade e Preservação',
    content:
      'O Brasil possui seis grandes biomas continentais, cada um com características únicas de flora, fauna e clima.\n\n1. Amazônia: maior floresta tropical do mundo, ocupa 49% do território nacional\n2. Cerrado: savana mais biodiversa do mundo, considerado hotspot de biodiversidade\n3. Mata Atlântica: um dos biomas mais ameaçados, restam apenas 12% da cobertura original\n4. Caatinga: única semiárida exclusivamente brasileira, com adaptações únicas à seca\n5. Pantanal: maior área úmida do mundo, importante para aves migratórias\n6. Pampa: campos sulinos com pastagens naturais, ameaçado pela agropecuária\n\nA preservação desses biomas é fundamental para:\n- Regulação climática\n- Ciclo hidrológico\n- Biodiversidade global\n- Povos indígenas e comunidades tradicionais',
    author: 'Carlos Eduardo Santos',
    subject: 'geografia',
    createdAt: new Date('2026-05-12').toISOString(),
    updatedAt: new Date('2026-05-12').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Aviso: Semana de Provas — Calendário Atualizado',
    content:
      'Informamos a todos os alunos que a semana de provas do segundo bimestre está confirmada para os dias 26 a 30 de maio de 2026.\n\nCalendário:\n- Segunda (26/05): Matemática — 8h às 10h\n- Terça (27/05): História — 8h às 10h\n- Quarta (28/05): Ciências — 8h às 10h\n- Quinta (29/05): Literatura — 8h às 10h\n- Sexta (30/05): Geografia — 8h às 10h\n\nMateriais permitidos:\n- Calculadora simples (apenas Matemática)\n- Caneta azul ou preta\n- Documento de identidade\n\nNão será permitido o uso de celular durante as provas. Em caso de dúvidas, procure a coordenação pedagógica.',
    author: 'Ana Paula Silva',
    subject: 'aviso',
    createdAt: new Date('2026-05-15').toISOString(),
    updatedAt: new Date('2026-05-15').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Progressão Aritmética e Geométrica',
    content:
      'As progressões são sequências numéricas com padrões regulares, fundamentais na matemática.\n\nProgressão Aritmética (PA):\n- Cada termo é obtido somando uma constante (razão r) ao anterior\n- Fórmula do termo geral: aₙ = a₁ + (n-1)·r\n- Soma dos termos: Sₙ = n·(a₁ + aₙ)/2\n- Exemplo: 2, 5, 8, 11, 14... (r = 3)\n\nProgressão Geométrica (PG):\n- Cada termo é obtido multiplicando uma constante (razão q) ao anterior\n- Fórmula do termo geral: aₙ = a₁·q^(n-1)\n- Soma dos termos: Sₙ = a₁·(qⁿ - 1)/(q - 1)\n- Exemplo: 3, 6, 12, 24, 48... (q = 2)\n\nAplicações práticas incluem juros simples (PA) e juros compostos (PG).',
    author: 'Ana Paula Silva',
    subject: 'matematica',
    createdAt: new Date('2026-05-18').toISOString(),
    updatedAt: new Date('2026-05-18').toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Segunda Guerra Mundial: Causas e Consequências',
    content:
      'A Segunda Guerra Mundial (1939-1945) foi o conflito mais devastador da história humana, envolvendo a maioria das nações do mundo e resultando em 70-85 milhões de mortes.\n\nCausas principais:\n- Ascensão do nazismo na Alemanha\n- Tratado de Versalhes humilhante após a 1ª Guerra\n- Expansionismo de Hitler\n- Política de apaziguamento das democracias ocidentais\n- Invasão da Polônia em 1939\n\nConsequências:\n- Criação da ONU para manter a paz\n- Guerra Fria entre EUA e URSS\n- Criação do Estado de Israel\n- Plano Marshall para reconstrução europeia\n- Julgamentos de Nuremberg\n- Era nuclear\n\nO Holocausto, com o extermínio de 6 milhões de judeus, permanece como um dos maiores crimes contra a humanidade.',
    author: 'Carlos Eduardo Santos',
    subject: 'historia',
    createdAt: new Date('2026-05-19').toISOString(),
    updatedAt: new Date('2026-05-19').toISOString(),
  },
];

module.exports = { teachers, students, posts };
