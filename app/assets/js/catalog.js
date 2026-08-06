/* =========================================================
   catalog.js — as 30 categorias e os 386 módulos do Documento 3
   Formato compacto: [id, título EN, subtítulo PT, trilha C|E, pré-requisito]
   O nível é derivado do próprio id (CAT-NV-SEQ).
   ========================================================= */
(function (global) {
  'use strict';

  const CATS = [
    ['DAY', 'Cotidiano & Vida Pessoal', '#f59e0b', 'C', 'O núcleo autobiográfico: quem você é, como vive, o que faz todo dia.'],
    ['HOM', 'Casa & Moradia', '#84cc16', 'C', 'De cômodos e móveis até negociar um contrato de aluguel no exterior.'],
    ['FOO', 'Comida & Restaurantes', '#ef4444', 'C', 'Do pedido no balcão à crítica gastronômica irônica.'],
    ['SHO', 'Compras & Consumo', '#ec4899', 'C', 'Transacional nos níveis baixos, argumentativo nos altos.'],
    ['TRV', 'Viagens & Turismo', '#06b6d4', 'C', 'Linguagem transacional formulaica de aplicação garantida.'],
    ['TRA', 'Transporte & Mobilidade', '#0ea5e9', 'C', 'Do ônibus urbano às cadeias logísticas.'],
    ['HEA', 'Saúde & Bem-estar', '#10b981', 'C', 'Segurança crítica: descrever sintomas salva viagens (e vidas).'],
    ['BOD', 'Corpo, Aparência & Roupas', '#a855f7', 'C', 'Descrição de pessoas e vocabulário concreto de alta frequência.'],
    ['REL', 'Relacionamentos & Vida Social', '#f43f5e', 'C', 'Small talk é a habilidade social mais subestimada.'],
    ['EMO', 'Emoções & Personalidade', '#fb7185', 'C', 'Ampliar o léxico emocional eleva a percepção de proficiência.'],
    ['EDU', 'Educação & Universidade', '#8b5cf6', 'E', 'Do vocabulário escolar à defesa de uma pesquisa.'],
    ['WRK', 'Trabalho & Mercado de Trabalho', '#3b82f6', 'C', 'A segunda motivação mais citada — e a de maior retorno direto.'],
    ['BIZ', 'Negócios & Empreendedorismo', '#6366f1', 'E', 'Business Service List em contexto: pitch, métricas, contratos.'],
    ['FIN', 'Finanças Pessoais & Economia', '#14b8a6', 'E', 'Do câmbio na viagem à leitura de relatório macroeconômico.'],
    ['TEC', 'Tecnologia & Internet', '#22d3ee', 'C', 'Em 2026, tecnologia é vocabulário de sobrevivência, não especialidade.'],
    ['PRG', 'Computação & Programação', '#4ade80', 'E', 'Inglês de programação tem gêneros e pragmática próprios.'],
    ['AID', 'Inteligência Artificial & Dados', '#c084fc', 'E', 'Do prompt ao paper: linguagem de dados e incerteza.'],
    ['SCI', 'Ciência & Meio Ambiente', '#34d399', 'E', 'Veículo natural da passiva e do hedging científico.'],
    ['HIS', 'História & Geografia', '#d97706', 'E', 'Constrói o repertório cultural sem o qual o C1 perde referências.'],
    ['ART', 'Cultura, Arte & Literatura', '#e879f9', 'E', 'Metáfora, ironia e voz — ferramentas para leitura autêntica.'],
    ['ENT', 'Entretenimento & Mídia', '#f472b6', 'E', 'A ponte entre a plataforma e o input autônomo.'],
    ['SPT', 'Esportes & Fitness', '#65a30d', 'E', 'A tríade play/do/go e os idioms esportivos invisíveis.'],
    ['NEW', 'Notícias, Política & Sociedade', '#94a3b8', 'E', 'Ensina a linguagem do debate, nunca posições.'],
    ['GOV', 'Serviços Públicos & Burocracia', '#78716c', 'C', 'Baixa frequência conversacional, altíssimo custo de erro.'],
    ['NAT', 'Natureza, Clima & Animais', '#22c55e', 'E', 'Do small talk sobre o tempo ao debate climático.'],
    ['FUN', 'Funções, Discurso & Pragmática', '#6366f1', 'C', '⭐ Espinha dorsal. Não é sobre assunto: é sobre o que você faz com a língua.'],
    ['ACA', 'Inglês Acadêmico & Exames', '#7c3aed', 'E', 'NAWL, IMRaD, paráfrase, IELTS/TOEFL.'],
    ['PRO', 'Pronúncia, Sotaques & Variedades', '#f97316', 'C', '⭐ Espinha dorsal. Percepção antes de produção, sempre.'],
    ['CUL', 'Cultura Anglófona & Pragmática Intercultural', '#eab308', 'E', 'Entender cada palavra e perder o sentido é falha cultural, não lexical.'],
    ['PTX', 'Falsos Cognatos & Interferência PT→EN', '#06b6d4', 'C', '⭐ Espinha dorsal. O maior diferencial: sabemos que sua L1 é o português.']
  ];

  /* ---- Módulos: [id, EN, PT, trilha, pré-requisito] ---- */
  const M = {
    DAY: [
      ['DAY-P0-01', 'Survival English: Your First 20 Phrases', 'Inglês de sobrevivência: suas 20 primeiras frases', 'C', ''],
      ['DAY-A1-01', 'Introducing Yourself', 'Apresentando-se', 'C', 'to be'],
      ['DAY-A1-02', 'Numbers, Time and Dates', 'Números, horas e datas', 'C', ''],
      ['DAY-A1-03', 'My Daily Routine', 'Minha rotina diária', 'C', 'present simple'],
      ['DAY-A1-04', 'My Family', 'Minha família', 'C', 'possessivos'],
      ['DAY-A1-05', 'Days, Weeks and Making Plans', 'Dias, semanas e fazer planos', 'C', 'going to'],
      ['DAY-A1-06', 'Talking About Your Weekend', 'Falando do seu fim de semana', 'C', 'past simple'],
      ['DAY-A2-01', 'Describing Your Week in Detail', 'Descrevendo sua semana em detalhe', 'C', 'DAY-A1-06'],
      ['DAY-A2-02', 'Chores and Responsibilities', 'Tarefas e responsabilidades', 'C', 'have to'],
      ['DAY-A2-03', 'Habits: Then and Now', 'Hábitos: antes e agora', 'C', 'used to'],
      ['DAY-A2-04', 'Life Events and Milestones', 'Marcos da vida', 'C', 'present perfect'],
      ['DAY-B1-01', 'Work-Life Balance', 'Equilíbrio entre vida e trabalho', 'C', 'modais'],
      ['DAY-B1-02', 'Productivity and Procrastination', 'Produtividade e procrastinação', 'C', 'gerúndio/infinitivo'],
      ['DAY-B1-03', 'Telling Anecdotes', 'Contando causos', 'C', 'past perfect'],
      ['DAY-B1-04', 'Complaining About Everyday Annoyances', 'Reclamando de chatices do dia a dia', 'C', 'FUN-B1-02'],
      ['DAY-B1-05', 'Talking About the Future You Want', 'Falando do futuro que você quer', 'C', 'condicionais']
    ],
    HOM: [
      ['HOM-A1-01', 'Rooms and Furniture', 'Cômodos e móveis', 'C', 'there is/are'],
      ['HOM-A1-02', 'Where I Live: City, Street, Neighborhood', 'Onde eu moro: cidade, rua, bairro', 'C', 'preposições de lugar'],
      ['HOM-A2-01', 'Household Problems', 'Problemas domésticos', 'C', 'present continuous'],
      ['HOM-A2-02', 'Describing Your Ideal Home', 'Descrevendo sua casa ideal', 'C', 'comparativos'],
      ['HOM-A2-03', 'Moving House', 'Mudança de casa', 'C', 'past simple'],
      ['HOM-B1-01', 'Renting an Apartment Abroad', 'Alugando um apartamento no exterior', 'C', 'modais, HOM-A2-01'],
      ['HOM-B1-02', 'Dealing With Landlords and Neighbors', 'Lidando com senhorios e vizinhos', 'C', 'FUN-B1-03'],
      ['HOM-B1-03', 'Home Repairs and Hiring Services', 'Reparos e contratação de serviços', 'C', 'causativo have/get'],
      ['HOM-B2-01', 'Housing Markets and Cost of Living', 'Mercado imobiliário e custo de vida', 'E', 'passiva'],
      ['HOM-B2-02', 'Interior Design and Aesthetics', 'Design de interiores e estética', 'E', 'adjetivos avançados'],
      ['HOM-B2-03', 'Urban Planning and Gentrification', 'Planejamento urbano e gentrificação', 'E', 'NEW-B1-01']
    ],
    FOO: [
      ['FOO-A1-01', 'Food and Drink Basics', 'Comida e bebida: o básico', 'C', 'countable/uncountable'],
      ['FOO-A1-02', 'Ordering at a Café', 'Pedindo em um café', 'C', "I'd like"],
      ['FOO-A1-03', 'Likes and Dislikes: Food', 'Gostos e desgostos: comida', 'C', 'like + -ing'],
      ['FOO-A2-01', 'At the Restaurant: Full Experience', 'No restaurante: a experiência completa', 'C', 'FOO-A1-02'],
      ['FOO-A2-02', 'Cooking: Following a Recipe', 'Cozinhando: seguindo uma receita', 'C', 'imperativo, sequenciadores'],
      ['FOO-A2-03', 'Supermarket and Grocery Shopping', 'Supermercado e compras', 'C', 'quantificadores'],
      ['FOO-A2-04', "Something's Wrong With My Order", 'Algo está errado com meu pedido', 'C', 'FUN-A2-03'],
      ['FOO-B1-01', 'Dietary Restrictions and Allergies', 'Restrições alimentares e alergias', 'C', 'modais de obrigação'],
      ['FOO-B1-02', 'Describing Flavors and Textures', 'Descrevendo sabores e texturas', 'E', 'adjetivos de grau'],
      ['FOO-B1-03', 'Food Culture Around the World', 'Cultura alimentar pelo mundo', 'E', 'passiva'],
      ['FOO-B2-01', 'Food Systems, Sustainability and Waste', 'Sistemas alimentares, sustentabilidade e desperdício', 'E', 'SCI-B1-02'],
      ['FOO-B2-02', 'Hosting and Being Hosted: Table Etiquette', 'Recebendo e sendo recebido: etiqueta à mesa', 'E', 'CUL-B1-01'],
      ['FOO-C1-01', 'Reading Restaurant Reviews: Praise, Irony and Damning With Faint Praise', 'Lendo críticas: elogio, ironia e o elogio que destrói', 'E', 'ART-C1-01']
    ],
    SHO: [
      ['SHO-A1-01', 'Prices and Paying', 'Preços e pagamento', 'C', 'números'],
      ['SHO-A1-02', 'Clothes Shopping: Sizes and Fitting', 'Comprando roupa: tamanhos e provador', 'C', 'BOD-A1-01'],
      ['SHO-A2-01', 'Returns, Exchanges and Refunds', 'Devoluções, trocas e reembolsos', 'C', 'FUN-A2-03'],
      ['SHO-A2-02', 'Online Shopping and Delivery', 'Compras online e entrega', 'C', 'TEC-A2-01'],
      ['SHO-A2-03', 'Comparing Products', 'Comparando produtos', 'C', 'comparativos'],
      ['SHO-B1-01', 'Bargaining and Negotiating Price', 'Pechinchando e negociando preço', 'E', 'modais educados'],
      ['SHO-B1-02', 'Reading Reviews and Making Decisions', 'Lendo avaliações e decidindo', 'E', 'orações relativas'],
      ['SHO-B1-03', 'Consumer Rights and Warranties', 'Direitos do consumidor e garantias', 'E', 'GOV-A2-02'],
      ['SHO-B2-01', 'Advertising and Persuasion Techniques', 'Publicidade e técnicas de persuasão', 'E', 'FUN-B2-02'],
      ['SHO-B2-02', 'Minimalism, Overconsumption and Fast Fashion', 'Minimalismo, consumo excessivo e fast fashion', 'E', 'NEW-B1-01'],
      ['SHO-B2-03', 'Brand Identity and Marketing Language', 'Identidade de marca e linguagem de marketing', 'E', 'BIZ-B1-02']
    ],
    TRV: [
      ['TRV-A1-01', 'At the Airport: Check-in and Security', 'No aeroporto: check-in e segurança', 'C', 'imperativo'],
      ['TRV-A1-02', 'On the Plane', 'No avião', 'C', 'Can I have'],
      ['TRV-A1-03', 'Hotel Check-in', 'Check-in no hotel', 'C', "I'd like"],
      ['TRV-A1-04', 'Asking for Directions', 'Pedindo informação na rua', 'C', 'preposições, imperativo'],
      ['TRV-A2-01', 'Immigration and Customs', 'Imigração e alfândega', 'C', 'past simple, going to'],
      ['TRV-A2-02', 'Booking Accommodation Online', 'Reservando hospedagem online', 'C', 'TEC-A2-01'],
      ['TRV-A2-03', 'Renting a Car', 'Alugando um carro', 'C', 'modais'],
      ['TRV-A2-04', 'Sightseeing and Tours', 'Passeios e excursões', 'C', 'present perfect'],
      ['TRV-A2-05', 'Travel Problems: Delays, Lost Luggage', 'Problemas de viagem: atrasos, bagagem perdida', 'C', 'FUN-A2-03'],
      ['TRV-B1-01', 'Telling Travel Stories', 'Contando histórias de viagem', 'C', 'past perfect'],
      ['TRV-B1-02', 'Planning an Itinerary', 'Planejando um roteiro', 'C', 'futuros'],
      ['TRV-B1-03', 'Travel Insurance and Emergencies', 'Seguro-viagem e emergências', 'C', 'HEA-A2-01'],
      ['TRV-B1-04', 'Cultural Etiquette When Traveling', 'Etiqueta cultural em viagem', 'E', 'CUL-A2-01'],
      ['TRV-B2-01', 'Overtourism and Its Impact', 'Turismo em excesso e seu impacto', 'E', 'NEW-B1-01'],
      ['TRV-B2-02', 'Travel Writing: Describing Places Vividly', 'Escrita de viagem: descrever com vivacidade', 'E', 'ART-B1-02'],
      ['TRV-B2-03', 'Working and Living Abroad: Visas and Logistics', 'Trabalhar e morar fora: vistos e logística', 'E', 'GOV-B1-01']
    ],
    TRA: [
      ['TRA-A1-01', 'Public Transport Basics', 'Transporte público: o básico', 'C', 'preposições de tempo'],
      ['TRA-A1-02', 'Taking a Taxi or Rideshare', 'Pegando táxi ou aplicativo', 'C', 'Could you'],
      ['TRA-A2-01', 'Buying Tickets and Reading Schedules', 'Comprando passagens e lendo horários', 'C', 'horas'],
      ['TRA-A2-02', 'Driving: Signs, Rules and Roads', 'Dirigindo: placas, regras e estradas', 'C', 'modais de obrigação'],
      ['TRA-A2-03', 'Traffic and Getting Around the City', 'Trânsito e circulação na cidade', 'C', 'present continuous'],
      ['TRA-B1-01', 'Accidents and Roadside Problems', 'Acidentes e problemas na estrada', 'C', 'past continuous'],
      ['TRA-B1-02', 'Commuting and Remote Work', 'Deslocamento e trabalho remoto', 'E', 'WRK-A2-01'],
      ['TRA-B2-01', 'Urban Mobility and Public Policy', 'Mobilidade urbana e política pública', 'E', 'NEW-B1-01'],
      ['TRA-B2-02', 'Electric Vehicles and the Energy Transition', 'Veículos elétricos e transição energética', 'E', 'SCI-B1-02'],
      ['TRA-B2-03', 'Aviation, Logistics and Supply Chains', 'Aviação, logística e cadeias de suprimento', 'E', 'BIZ-B1-01']
    ],
    HEA: [
      ['HEA-A1-01', 'Parts of the Body and Basic Symptoms', 'Partes do corpo e sintomas básicos', 'C', 'I have a...'],
      ['HEA-A1-02', 'At the Pharmacy', 'Na farmácia', 'C', 'Can I have'],
      ['HEA-A2-01', "At the Doctor's: Describing Symptoms", 'No médico: descrevendo sintomas', 'C', 'present perfect, HEA-A1-01'],
      ['HEA-A2-02', 'Medical Emergencies', 'Emergências médicas', 'C', 'imperativo'],
      ['HEA-A2-03', 'Healthy Habits', 'Hábitos saudáveis', 'C', 'advérbios de frequência'],
      ['HEA-B1-01', 'Mental Health and Talking About Feelings', 'Saúde mental e falar de sentimentos', 'C', 'EMO-A2-01'],
      ['HEA-B1-02', 'Sleep, Stress and Burnout', 'Sono, estresse e burnout', 'E', 'HEA-B1-01'],
      ['HEA-B1-03', 'Health Systems: Insurance and Appointments', 'Sistemas de saúde: plano e consultas', 'C', 'GOV-A2-01'],
      ['HEA-B1-04', 'Nutrition and Diets', 'Nutrição e dietas', 'E', 'FOO-B1-01'],
      ['HEA-B2-01', 'Public Health and Epidemics', 'Saúde pública e epidemias', 'E', 'SCI-B1-01'],
      ['HEA-B2-02', 'Medical Ethics and Difficult Decisions', 'Ética médica e decisões difíceis', 'E', 'FUN-B2-03'],
      ['HEA-B2-03', 'Aging and Longevity', 'Envelhecimento e longevidade', 'E', 'SCI-B1-01'],
      ['HEA-C1-01', 'Reading Medical Literature Critically', 'Lendo literatura médica criticamente', 'E', 'ACA-B2-02'],
      ['HEA-C1-02', 'Health Misinformation and Scientific Skepticism', 'Desinformação em saúde e ceticismo científico', 'E', 'NEW-B2-02']
    ],
    BOD: [
      ['BOD-A1-01', 'Clothes and Colors', 'Roupas e cores', 'C', 'wear/put on'],
      ['BOD-A1-02', "Describing People's Appearance", 'Descrevendo a aparência das pessoas', 'C', 'have got, adjetivos'],
      ['BOD-A2-01', 'Style, Fashion and Personal Taste', 'Estilo, moda e gosto pessoal', 'E', 'comparativos'],
      ['BOD-A2-02', 'Getting a Haircut / At the Salon', 'Cortando o cabelo / no salão', 'E', 'causativo (intro)'],
      ['BOD-B1-01', 'Talking About Body Image Respectfully', 'Falando de imagem corporal com respeito', 'E', 'FUN-B1-04'],
      ['BOD-B1-02', 'Dress Codes: Work, Events, Cultures', 'Códigos de vestimenta: trabalho, eventos, culturas', 'E', 'CUL-A2-01'],
      ["BOD-B1-03", "Describing Someone You Can't Name", 'Descrevendo alguém cujo nome você não sabe', 'E', 'orações relativas'],
      ['BOD-B2-01', 'The Fashion Industry and Labor', 'A indústria da moda e o trabalho', 'E', 'SHO-B2-02'],
      ['BOD-B2-02', 'Beauty Standards Across Cultures', 'Padrões de beleza entre culturas', 'E', 'CUL-B1-02']
    ],
    REL: [
      ['REL-A1-01', 'Greetings and Goodbyes', 'Cumprimentos e despedidas', 'C', ''],
      ['REL-A1-02', 'Friends and People in My Life', 'Amigos e pessoas da minha vida', 'C', 'possessivos'],
      ['REL-A2-01', 'Small Talk: Starting and Ending Conversations', 'Small talk: começar e encerrar conversas', 'C', 'FUN-A2-01'],
      ['REL-A2-02', 'Making and Refusing Invitations', 'Fazendo e recusando convites', 'C', 'Would you like'],
      ['REL-A2-03', 'Apologizing and Making Excuses', 'Pedindo desculpa e dando justificativas', 'C', 'FUN-A2-02'],
      ['REL-B1-01', 'Dating and Romantic Relationships', 'Namoro e relacionamentos', 'E', 'present perfect cont.'],
      ['REL-B1-02', 'Conflict and Making Up', 'Conflito e reconciliação', 'E', 'reported speech'],
      ['REL-B1-03', 'Giving Advice to a Friend', 'Dando conselho a um amigo', 'C', 'should/would'],
      ['REL-B1-04', 'Family Dynamics Across Generations', 'Dinâmica familiar entre gerações', 'E', 'used to'],
      ['REL-B2-01', 'Networking and Professional Relationships', 'Networking e relações profissionais', 'E', 'WRK-B1-02'],
      ['REL-B2-02', 'Difficult Conversations', 'Conversas difíceis', 'E', 'FUN-B2-03'],
      ['REL-B2-03', 'Friendship, Loneliness and Community', 'Amizade, solidão e comunidade', 'E', 'EMO-B1-02'],
      ['REL-C1-01', 'Reading the Room: Implicature and Indirectness', 'Lendo o ambiente: implicatura e indireção', 'E', 'FUN-C1-01']
    ],
    EMO: [
      ['EMO-A2-01', 'Basic Feelings and Moods', 'Sentimentos e estados de humor', 'C', 'adjetivos -ed/-ing'],
      ['EMO-A2-02', 'Personality Adjectives', 'Adjetivos de personalidade', 'C', 'to be + adj'],
      ['EMO-B1-01', 'Expressing Degrees of Emotion', 'Expressando graus de emoção', 'C', 'advérbios de grau'],
      ['EMO-B1-02', 'Empathy and Supporting Someone', 'Empatia e apoiar alguém', 'C', 'REL-B1-03'],
      ['EMO-B1-03', 'Talking About Fear and Anxiety', 'Falando de medo e ansiedade', 'E', 'HEA-B1-01'],
      ['EMO-B1-04', 'Motivation, Ambition and Regret', 'Motivação, ambição e arrependimento', 'E', 'wish / should have'],
      ['EMO-B2-01', 'Nuanced Emotion: Beyond Happy and Sad', 'Emoção com nuance: além de happy e sad', 'E', 'EMO-B1-01'],
      ['EMO-B2-02', 'Humor, Sarcasm and Playfulness', 'Humor, sarcasmo e brincadeira', 'E', 'ENT-B1-02'],
      ['EMO-B2-03', 'Describing Character Flaws Diplomatically', 'Descrevendo defeitos com diplomacia', 'E', 'FUN-B2-01'],
      ['EMO-C1-01', 'Emotional Register in Writing', 'Registro emocional na escrita', 'E', 'ART-B2-01'],
      ['EMO-C1-02', 'Untranslatable Feelings: PT ↔ EN', 'Sentimentos intraduzíveis: PT ↔ EN', 'E', 'PTX-B2-01']
    ],
    EDU: [
      ['EDU-A2-01', 'School Subjects and Student Life', 'Matérias escolares e vida de estudante', 'E', 'present simple'],
      ['EDU-A2-02', 'Talking About Your Studies', 'Falando dos seus estudos', 'E', 'past simple'],
      ['EDU-B1-01', 'Applying to a University Abroad', 'Candidatando-se a uma universidade no exterior', 'E', 'GOV-A2-01'],
      ['EDU-B1-02', 'Campus Life and Student Services', 'Vida no campus e serviços estudantis', 'E', 'EDU-B1-01'],
      ['EDU-B1-03', 'Taking Notes in English', 'Fazendo anotações em inglês', 'E', 'ACA-B1-01'],
      ['EDU-B1-04', 'Group Projects and Collaboration', 'Trabalhos em grupo e colaboração', 'E', 'FUN-B1-01'],
      ['EDU-B2-01', 'Academic Writing: Structure of an Essay', 'Escrita acadêmica: estrutura do ensaio', 'E', 'ACA-B1-02'],
      ['EDU-B2-02', 'Understanding Lectures', 'Entendendo aulas expositivas', 'E', 'ACA-B1-01'],
      ['EDU-B2-03', 'Citing, Paraphrasing and Plagiarism', 'Citação, paráfrase e plágio', 'E', 'ACA-B2-01'],
      ['EDU-B2-04', 'Education Systems Compared', 'Sistemas educacionais comparados', 'E', 'NEW-B1-01'],
      ['EDU-C1-01', 'Supervision, Feedback and Defending Your Work', 'Orientação, feedback e defesa do trabalho', 'E', 'ACA-B2-03'],
      ['EDU-C1-02', 'Writing a Research Proposal', 'Escrevendo um projeto de pesquisa', 'E', 'ACA-C1-01'],
      ['EDU-C1-03', 'Debates in Education Policy', 'Debates em política educacional', 'E', 'NEW-B2-01']
    ],
    WRK: [
      ['WRK-A2-01', 'Jobs and Workplaces', 'Profissões e locais de trabalho', 'C', 'present simple'],
      ['WRK-A2-02', 'Describing What You Do', 'Descrevendo o que você faz', 'C', 'WRK-A2-01'],
      ['WRK-A2-03', 'Office Basics and Daily Tasks', 'Escritório: o básico e tarefas diárias', 'C', 'present continuous'],
      ['WRK-B1-01', 'Writing Professional Emails', 'Escrevendo e-mails profissionais', 'C', 'FUN-B1-05'],
      ['WRK-B1-02', 'Job Interviews: Answering Common Questions', 'Entrevistas: respondendo perguntas comuns', 'C', 'present perfect'],
      ['WRK-B1-03', 'Writing a CV and LinkedIn Profile', 'Escrevendo currículo e perfil no LinkedIn', 'C', 'WRK-B1-02'],
      ['WRK-B1-04', 'Meetings: Participating and Interrupting', 'Reuniões: participar e interromper', 'C', 'FUN-B1-01'],
      ['WRK-B1-05', 'Remote Work and Async Communication', 'Trabalho remoto e comunicação assíncrona', 'C', 'TEC-A2-02'],
      ['WRK-B1-06', 'Giving and Receiving Feedback', 'Dando e recebendo feedback', 'C', 'FUN-B1-04'],
      ['WRK-B2-01', 'Presenting to a Team', 'Apresentando para um time', 'C', 'FUN-B2-02'],
      ['WRK-B2-02', 'Negotiating Salary and Conditions', 'Negociando salário e condições', 'E', 'BIZ-B1-03'],
      ['WRK-B2-03', 'Managing Conflict at Work', 'Gerenciando conflito no trabalho', 'E', 'REL-B2-02'],
      ['WRK-B2-04', 'Performance Reviews and Career Growth', 'Avaliação de desempenho e carreira', 'E', 'WRK-B1-06'],
      ['WRK-B2-05', 'Corporate Jargon: What It Means and When to Avoid It', 'Jargão corporativo: o que significa e quando evitar', 'E', 'BIZ-B1-02'],
      ['WRK-C1-01', 'Leading Meetings and Facilitating', 'Conduzindo reuniões e facilitando', 'E', 'WRK-B2-01'],
      ['WRK-C1-02', 'Crisis Communication', 'Comunicação de crise', 'E', 'FUN-C1-02'],
      ['WRK-C1-03', 'Cross-Cultural Teams', 'Times multiculturais', 'E', 'CUL-B2-01']
    ],
    BIZ: [
      ['BIZ-B1-01', 'Companies, Roles and Structures', 'Empresas, cargos e estruturas', 'E', 'WRK-A2-01'],
      ['BIZ-B1-02', 'Products, Services and Value Propositions', 'Produtos, serviços e proposta de valor', 'E', 'BIZ-B1-01'],
      ['BIZ-B1-03', 'Basic Negotiation Language', 'Linguagem básica de negociação', 'E', 'FUN-B1-03'],
      ['BIZ-B1-04', 'Customer Service and Support', 'Atendimento e suporte ao cliente', 'E', 'FUN-A2-03'],
      ['BIZ-B2-01', 'Startups, Funding and Pitching', 'Startups, captação e pitch', 'E', 'FIN-B1-02'],
      ['BIZ-B2-02', 'Business Metrics and Reporting', 'Métricas de negócio e relatórios', 'E', 'AID-B1-01'],
      ['BIZ-B2-03', 'Contracts and Agreements', 'Contratos e acordos', 'E', 'GOV-B1-02'],
      ['BIZ-B2-04', 'Marketing and Growth', 'Marketing e crescimento', 'E', 'SHO-B2-03'],
      ['BIZ-B2-05', 'Supply Chain and Operations', 'Cadeia de suprimentos e operações', 'E', 'TRA-B2-03'],
      ['BIZ-C1-01', 'Strategic Discussions and Trade-offs', 'Discussões estratégicas e trade-offs', 'E', 'FUN-C1-01'],
      ['BIZ-C1-02', 'Investor Relations and Earnings Calls', 'Relações com investidores e earnings calls', 'E', 'FIN-B2-02'],
      ['BIZ-C1-03', 'Business Ethics and Compliance', 'Ética empresarial e compliance', 'E', 'NEW-B2-03'],
      ['BIZ-C1-04', 'Reading Annual Reports', 'Lendo relatórios anuais', 'E', 'ACA-B2-02']
    ],
    FIN: [
      ['FIN-A2-01', 'Money, Currency and Exchange', 'Dinheiro, moeda e câmbio', 'E', 'números'],
      ['FIN-A2-02', 'At the Bank', 'No banco', 'E', 'modais'],
      ['FIN-B1-01', 'Budgeting and Saving', 'Orçamento e poupança', 'E', 'quantificadores'],
      ['FIN-B1-02', 'Credit, Debt and Loans', 'Crédito, dívida e empréstimos', 'E', 'FIN-A2-02'],
      ['FIN-B1-03', 'Taxes and Payslips', 'Impostos e holerite', 'E', 'GOV-A2-02'],
      ['FIN-B2-01', 'Investing: Stocks, Funds and Risk', 'Investimentos: ações, fundos e risco', 'E', 'FIN-B1-02'],
      ['FIN-B2-02', 'Reading Financial News', 'Lendo notícias financeiras', 'E', 'NEW-B1-02'],
      ['FIN-B2-03', 'Inflation, Interest and Central Banks', 'Inflação, juros e bancos centrais', 'E', 'FIN-B2-02'],
      ['FIN-B2-04', 'Cryptocurrency and Digital Assets', 'Criptomoedas e ativos digitais', 'E', 'TEC-B1-03'],
      ['FIN-C1-01', 'Economic Argument and Data Interpretation', 'Argumento econômico e interpretação de dados', 'E', 'AID-B2-01'],
      ['FIN-C1-02', 'Inequality and Economic Policy', 'Desigualdade e política econômica', 'E', 'NEW-B2-01'],
      ['FIN-C1-03', 'Financial Fraud and Risk Language', 'Fraude financeira e linguagem de risco', 'E', 'BIZ-C1-03']
    ],
    TEC: [
      ['TEC-A1-01', 'Devices and Basic Actions', 'Dispositivos e ações básicas', 'C', 'imperativo'],
      ['TEC-A2-01', 'Apps, Accounts and Passwords', 'Apps, contas e senhas', 'C', 'TEC-A1-01'],
      ['TEC-A2-02', 'Messaging, Emojis and Netiquette', 'Mensagens, emojis e netiqueta', 'C', 'REL-A2-01'],
      ['TEC-A2-03', 'Social Media Basics', 'Redes sociais: o básico', 'C', 'TEC-A2-02'],
      ['TEC-B1-01', 'Troubleshooting: When Things Break', 'Resolvendo problemas: quando algo quebra', 'C', 'FUN-B1-02'],
      ['TEC-B1-02', 'Privacy, Data and Cookies', 'Privacidade, dados e cookies', 'C', 'modais de obrigação'],
      ['TEC-B1-03', 'The Internet: How It Works', 'A internet: como funciona', 'E', 'passiva'],
      ['TEC-B1-04', 'Video Calls and Online Meetings', 'Videochamadas e reuniões online', 'C', 'WRK-B1-04'],
      ['TEC-B2-01', 'Cybersecurity and Scams', 'Cibersegurança e golpes', 'E', 'TEC-B1-02'],
      ['TEC-B2-02', 'Social Media, Algorithms and Attention', 'Redes sociais, algoritmos e atenção', 'E', 'NEW-B1-03'],
      ['TEC-B2-03', 'Reading Technical Documentation', 'Lendo documentação técnica', 'E', 'PRG-B1-02'],
      ['TEC-B2-04', 'Tech Products: Reviews and Specs', 'Produtos de tecnologia: reviews e specs', 'E', 'SHO-B1-02'],
      ['TEC-C1-01', 'Tech Regulation and Digital Rights', 'Regulação de tecnologia e direitos digitais', 'E', 'NEW-B2-01'],
      ['TEC-C1-02', 'Writing About Technology for Non-Experts', 'Escrevendo sobre tecnologia para leigos', 'E', 'ACA-C1-02']
    ],
    PRG: [
      ['PRG-A2-01', 'Programming Vocabulary: The Absolute Basics', 'Vocabulário de programação: o essencial', 'E', 'TEC-A1-01'],
      ['PRG-A2-02', 'Reading Error Messages', 'Lendo mensagens de erro', 'E', 'imperativo'],
      ['PRG-B1-01', 'Describing What Your Code Does', 'Descrevendo o que seu código faz', 'E', 'present simple, passiva'],
      ['PRG-B1-02', 'Reading Documentation and READMEs', 'Lendo documentação e READMEs', 'E', 'PRG-A2-01'],
      ['PRG-B1-03', 'Version Control: Commits, Branches, Merges', 'Controle de versão: commits, branches, merges', 'E', 'PRG-B1-01'],
      ['PRG-B1-04', 'Asking Good Technical Questions', 'Fazendo boas perguntas técnicas', 'E', 'FUN-B1-02'],
      ['PRG-B1-05', 'Daily Standups and Sprint Rituals', 'Dailies e rituais de sprint', 'E', 'WRK-B1-04'],
      ['PRG-B2-01', 'Writing Issues and Bug Reports', 'Escrevendo issues e relatórios de bug', 'E', 'PRG-A2-02'],
      ['PRG-B2-02', 'Code Review: Giving Feedback Diplomatically', 'Code review: feedback com diplomacia', 'E', 'WRK-B1-06'],
      ['PRG-B2-03', 'Technical Interviews and Whiteboarding', 'Entrevistas técnicas e whiteboarding', 'E', 'WRK-B1-02'],
      ['PRG-B2-04', 'Architecture and System Design Discussions', 'Arquitetura e discussões de system design', 'E', 'FUN-B2-01'],
      ['PRG-B2-05', 'Databases and Data Modeling', 'Bancos de dados e modelagem', 'E', 'AID-B1-01'],
      ['PRG-C1-01', 'Writing an RFC / Design Document', 'Escrevendo um RFC / design doc', 'E', 'ACA-C1-01'],
      ['PRG-C1-02', 'Open Source: Contributing and Community Norms', 'Open source: contribuir e normas da comunidade', 'E', 'CUL-B2-01'],
      ['PRG-C1-03', 'Explaining Technical Trade-offs to Stakeholders', 'Explicando trade-offs técnicos a stakeholders', 'E', 'TEC-C1-02']
    ],
    AID: [
      ['AID-B1-01', 'Data Basics: Numbers, Charts and Trends', 'Dados: números, gráficos e tendências', 'E', 'comparativos'],
      ['AID-B1-02', 'AI in Everyday Life', 'IA no dia a dia', 'E', 'TEC-B1-01'],
      ['AID-B1-03', 'Talking to AI: Prompts and Instructions', 'Falando com IA: prompts e instruções', 'E', 'imperativo'],
      ['AID-B2-01', 'Describing Data and Statistics Precisely', 'Descrevendo dados e estatísticas com precisão', 'E', 'AID-B1-01'],
      ['AID-B2-02', 'How Machine Learning Works', 'Como funciona o aprendizado de máquina', 'E', 'passiva, PRG-B1-01'],
      ['AID-B2-03', 'AI Ethics: Bias, Fairness, Accountability', 'Ética em IA: viés, justiça, responsabilidade', 'E', 'NEW-B1-03'],
      ['AID-B2-04', 'AI and the Future of Work', 'IA e o futuro do trabalho', 'E', 'WRK-B2-04'],
      ['AID-B2-05', 'Evaluating AI Claims Critically', 'Avaliando alegações sobre IA criticamente', 'E', 'SCI-B2-01'],
      ['AID-C1-01', 'Reading AI Research Papers', 'Lendo papers de pesquisa em IA', 'E', 'ACA-B2-02'],
      ['AID-C1-02', 'AI Regulation and Policy Debate', 'Regulação de IA e debate político', 'E', 'TEC-C1-01'],
      ['AID-C1-03', 'Explaining AI to Non-Technical Audiences', 'Explicando IA para público não técnico', 'E', 'TEC-C1-02'],
      ['AID-C1-04', 'The Language of Uncertainty in Science and AI', 'A linguagem da incerteza na ciência e na IA', 'E', 'SCI-C1-01']
    ],
    SCI: [
      ['SCI-A2-01', 'The Natural World: Basic Science Words', 'O mundo natural: palavras básicas de ciência', 'E', 'NAT-A1-01'],
      ['SCI-A2-02', 'Weather and Climate Basics', 'Tempo e clima: o básico', 'E', 'NAT-A1-02'],
      ['SCI-B1-01', 'How Things Work: Explaining Processes', 'Como as coisas funcionam: explicando processos', 'E', 'passiva, sequenciadores'],
      ['SCI-B1-02', 'Climate Change: Causes and Effects', 'Mudança climática: causas e efeitos', 'E', 'causa/efeito'],
      ['SCI-B1-03', 'Space and Exploration', 'Espaço e exploração', 'E', 'SCI-A2-01'],
      ['SCI-B2-01', 'The Scientific Method and Evidence', 'Método científico e evidência', 'E', 'ACA-B1-02'],
      ['SCI-B2-02', 'Biology, Genetics and Health Science', 'Biologia, genética e ciências da saúde', 'E', 'HEA-B2-01'],
      ['SCI-B2-03', 'Energy, Sustainability and Trade-offs', 'Energia, sustentabilidade e trade-offs', 'E', 'SCI-B1-02'],
      ['SCI-B2-04', 'Physics and Big Ideas', 'Física e grandes ideias', 'E', 'SCI-B1-03'],
      ['SCI-B2-05', 'Conservation and Biodiversity', 'Conservação e biodiversidade', 'E', 'NAT-B1-01'],
      ['SCI-C1-01', 'Hedging in Scientific Writing', 'Hedging na escrita científica', 'E', 'ACA-B2-01'],
      ['SCI-C1-02', 'Science Communication and Popularization', 'Divulgação científica', 'E', 'SCI-C1-01'],
      ['SCI-C1-03', 'Controversies in Science', 'Controvérsias na ciência', 'E', 'NEW-B2-02']
    ],
    HIS: [
      ['HIS-A2-01', 'Countries, Nationalities and Places', 'Países, nacionalidades e lugares', 'E', ''],
      ['HIS-A2-02', 'Talking About the Past: Personal History', 'Falando do passado: história pessoal', 'E', 'past simple'],
      ['HIS-B1-01', 'Landmarks and Famous Places', 'Marcos e lugares famosos', 'E', 'passiva'],
      ['HIS-B1-02', 'Timelines and Historical Narrative', 'Linhas do tempo e narrativa histórica', 'E', 'past perfect'],
      ['HIS-B1-03', 'Geography: Maps, Regions and Borders', 'Geografia: mapas, regiões e fronteiras', 'E', 'HIS-A2-01'],
      ['HIS-B2-01', 'Major Historical Periods (Overview)', 'Grandes períodos históricos (panorama)', 'E', 'HIS-B1-02'],
      ['HIS-B2-02', 'Migration and Diasporas', 'Migração e diásporas', 'E', 'NEW-B1-01'],
      ['HIS-B2-03', 'Colonialism and Its Legacies', 'Colonialismo e seus legados', 'E', 'HIS-B2-01'],
      ['HIS-C1-01', 'Reading Historical Sources', 'Lendo fontes históricas', 'E', 'ACA-B2-02'],
      ['HIS-C1-02', 'Historiography: How History Is Written', 'Historiografia: como a história é escrita', 'E', 'HIS-C1-01'],
      ['HIS-C1-03', 'Memory, Monuments and Public Debate', 'Memória, monumentos e debate público', 'E', 'NEW-B2-01']
    ],
    ART: [
      ['ART-A2-01', 'Music and Musical Taste', 'Música e gosto musical', 'E', 'like + -ing'],
      ['ART-A2-02', 'Describing Images and Art', 'Descrevendo imagens e arte', 'E', 'there is/are, preposições'],
      ["ART-B1-01", "Talking About Books You've Read", 'Falando de livros que você leu', 'E', 'present perfect'],
      ['ART-B1-02', 'Descriptive Writing: Places and Atmosphere', 'Escrita descritiva: lugares e atmosfera', 'E', 'adjetivos, advérbios'],
      ['ART-B1-03', 'Museums, Galleries and Cultural Outings', 'Museus, galerias e programas culturais', 'E', 'TRV-A2-04'],
      ['ART-B2-01', 'Literary Devices: Metaphor, Irony, Voice', 'Recursos literários: metáfora, ironia, voz', 'E', 'ART-B1-02'],
      ['ART-B2-02', 'Reviewing and Critiquing', 'Resenhando e criticando', 'E', 'FUN-B2-01'],
      ['ART-B2-03', 'Poetry and Song Lyrics as Language Input', 'Poesia e letras de música como input', 'E', 'PRO-B1-02'],
      ['ART-B2-04', 'Photography, Design and Visual Language', 'Fotografia, design e linguagem visual', 'E', 'ART-A2-02'],
      ['ART-C1-01', 'Reading Contemporary Fiction', 'Lendo ficção contemporânea', 'E', 'ART-B2-01'],
      ['ART-C1-02', 'Writing Creatively in English', 'Escrevendo criativamente em inglês', 'E', 'ART-B2-02'],
      ['ART-C1-03', 'Cultural Criticism and Essayistic Writing', 'Crítica cultural e escrita ensaística', 'E', 'ACA-C1-02']
    ],
    ENT: [
      ['ENT-A1-01', 'Free Time and Hobbies', 'Tempo livre e hobbies', 'C', 'like + -ing'],
      ['ENT-A2-01', 'Movies and TV: Genres and Opinions', 'Cinema e TV: gêneros e opiniões', 'E', 'adjetivos de opinião'],
      ['ENT-A2-02', 'How to Watch Series in English (Strategy)', 'Como assistir séries em inglês (estratégia)', 'C', ''],
      ['ENT-B1-01', 'Telling the Plot of a Film or Book', 'Contando o enredo de um filme ou livro', 'E', 'past simple, presente narrativo'],
      ['ENT-B1-02', 'Understanding Humor and Jokes', 'Entendendo humor e piadas', 'E', 'EMO-B1-01'],
      ['ENT-B1-03', 'Video Games and Gaming Culture', 'Videogames e cultura gamer', 'E', 'TEC-A2-01'],
      ['ENT-B1-04', 'Podcasts: How to Use Them to Learn', 'Podcasts: como usar para aprender', 'C', 'ENT-A2-02'],
      ['ENT-B2-01', 'Streaming, Fandoms and Online Culture', 'Streaming, fandoms e cultura online', 'E', 'TEC-B2-02'],
      ['ENT-B2-02', 'Analyzing a Film or Series Critically', 'Analisando um filme ou série criticamente', 'E', 'ART-B2-02'],
      ['ENT-B2-03', 'Stand-up Comedy: Timing and Cultural Reference', 'Stand-up: timing e referência cultural', 'E', 'ENT-B1-02'],
      ['ENT-B2-04', 'Sports Broadcasting and Commentary', 'Transmissão e narração esportiva', 'E', 'SPT-B1-01'],
      ['ENT-C1-01', 'Media Literacy: Framing and Bias', 'Alfabetização midiática: enquadramento e viés', 'E', 'NEW-B2-02'],
      ['ENT-C1-02', 'Understanding Regional Humor (UK/US/AU)', 'Entendendo o humor regional (UK/US/AU)', 'E', 'CUL-B2-02']
    ],
    SPT: [
      ['SPT-A1-01', 'Sports and Activities', 'Esportes e atividades', 'E', 'play/do/go + esporte'],
      ['SPT-A2-01', 'At the Gym', 'Na academia', 'E', 'imperativo'],
      ['SPT-A2-02', 'Talking About a Match', 'Falando de uma partida', 'E', 'past simple'],
      ['SPT-B1-01', 'Rules of the Game', 'As regras do jogo', 'E', 'modais de obrigação'],
      ['SPT-B1-02', 'Fitness Goals and Training Plans', 'Metas de treino e planos', 'E', 'futuros'],
      ['SPT-B1-03', 'Injuries and Recovery', 'Lesões e recuperação', 'E', 'HEA-A2-01'],
      ['SPT-B2-01', 'Sports Idioms in Everyday English', 'Idioms esportivos no inglês do dia a dia', 'E', 'FUN-B2-04'],
      ['SPT-B2-02', 'The Business of Sports', 'O negócio do esporte', 'E', 'BIZ-B1-01'],
      ['SPT-B2-03', 'Doping, Ethics and Fair Play', 'Doping, ética e fair play', 'E', 'NEW-B1-03'],
      ['SPT-B2-04', 'Sports, Identity and Nationalism', 'Esporte, identidade e nacionalismo', 'E', 'HIS-B2-02'],
      ['SPT-B2-05', 'Outdoor Activities and Adventure', 'Atividades ao ar livre e aventura', 'E', 'NAT-B1-01']
    ],
    NEW: [
      ['NEW-B1-01', 'Reading the News: Headlines and Structure', 'Lendo notícias: manchetes e estrutura', 'E', 'passiva'],
      ['NEW-B1-02', 'Following a News Story Over Time', 'Acompanhando uma notícia ao longo do tempo', 'E', 'NEW-B1-01'],
      ['NEW-B1-03', 'Society: Issues People Talk About', 'Sociedade: assuntos que as pessoas discutem', 'E', 'opinião, hedging'],
      ['NEW-B2-01', 'Structuring an Argument', 'Estruturando um argumento', 'E', 'FUN-B2-01'],
      ['NEW-B2-02', 'Fact, Opinion and Misinformation', 'Fato, opinião e desinformação', 'E', 'NEW-B1-01'],
      ['NEW-B2-03', 'Law, Rights and Justice', 'Lei, direitos e justiça', 'E', 'GOV-B1-02'],
      ['NEW-B2-04', 'Politics: Systems and Vocabulary', 'Política: sistemas e vocabulário', 'E', 'GOV-A2-01'],
      ['NEW-B2-05', 'Work, Inequality and Social Policy', 'Trabalho, desigualdade e política social', 'E', 'FIN-C1-02'],
      ['NEW-B2-06', 'Environment and Policy Trade-offs', 'Meio ambiente e trade-offs de política', 'E', 'SCI-B2-03'],
      ['NEW-C1-01', 'Debating: Concession, Rebuttal, Steel-manning', 'Debate: concessão, refutação, steel-manning', 'E', 'NEW-B2-01'],
      ['NEW-C1-02', 'Editorials and Opinion Columns', 'Editoriais e colunas de opinião', 'E', 'ART-C1-03'],
      ['NEW-C1-03', 'Diplomatic and Institutional Language', 'Linguagem diplomática e institucional', 'E', 'FUN-C1-02'],
      ['NEW-C1-04', 'Reading Between the Lines: Framing', 'Lendo nas entrelinhas: enquadramento', 'E', 'ENT-C1-01']
    ],
    GOV: [
      ['GOV-A2-01', 'Filling In Forms and Applications', 'Preenchendo formulários e inscrições', 'C', 'dados pessoais'],
      ['GOV-A2-02', 'Understanding Official Instructions', 'Entendendo instruções oficiais', 'C', 'imperativo, modais'],
      ['GOV-B1-01', 'Visas, Residency and Immigration', 'Vistos, residência e imigração', 'C', 'GOV-A2-01'],
      ['GOV-B1-02', 'Legal Basics: Contracts and Terms of Service', 'Noções jurídicas: contratos e termos de uso', 'C', 'passiva, modais'],
      ['GOV-B1-03', 'Police, Reporting and Emergencies', 'Polícia, boletins e emergências', 'C', 'past simple, HEA-A2-02'],
      ['GOV-B1-04', 'Healthcare and Insurance Bureaucracy', 'Burocracia de saúde e seguro', 'C', 'HEA-B1-03'],
      ['GOV-B2-01', 'Writing Formal Letters and Appeals', 'Escrevendo cartas formais e recursos', 'C', 'FUN-B2-05'],
      ['GOV-B2-02', 'Understanding Legalese', 'Entendendo o juridiquês', 'E', 'GOV-B1-02'],
      ['GOV-B2-03', 'Public Services and Utilities', 'Serviços públicos e concessionárias', 'E', 'HOM-B1-02'],
      ['GOV-B2-04', 'Complaints to Institutions', 'Reclamações a instituições', 'E', 'GOV-B2-01']
    ],
    NAT: [
      ['NAT-A1-01', 'Animals and Pets', 'Animais e bichos de estimação', 'E', 'have got'],
      ['NAT-A1-02', 'Weather and Seasons', 'Tempo e estações do ano', 'C', "It's + adj"],
      ['NAT-A2-01', 'Landscapes and Natural Places', 'Paisagens e lugares naturais', 'E', 'there is/are'],
      ['NAT-A2-02', 'Plants, Gardens and Growing Things', 'Plantas, jardins e cultivo', 'E', 'present simple'],
      ['NAT-B1-01', 'Ecosystems and Wildlife', 'Ecossistemas e vida selvagem', 'E', 'SCI-A2-01'],
      ['NAT-B1-02', 'Extreme Weather and Natural Disasters', 'Clima extremo e desastres naturais', 'E', 'past simple, passiva'],
      ['NAT-B1-03', 'Outdoor Life: Camping, Hiking, Nature', 'Vida ao ar livre: camping, trilha, natureza', 'E', 'NAT-A2-01'],
      ['NAT-B2-01', 'Animal Ethics and Human-Animal Relations', 'Ética animal e relação humano-animal', 'E', 'NEW-B1-03'],
      ['NAT-B2-02', 'Climate Adaptation and Resilience', 'Adaptação climática e resiliência', 'E', 'SCI-B1-02'],
      ['NAT-B2-03', 'Nature Writing and Description', 'Escrita sobre a natureza', 'E', 'ART-B1-02']
    ],
    FUN: [
      ['FUN-A1-01', 'Asking for Help and Repetition', 'Pedindo ajuda e repetição', 'C', ''],
      ['FUN-A1-02', 'Please, Thanks, Sorry: Politeness Basics', 'Please, thanks, sorry: polidez básica', 'C', ''],
      ['FUN-A1-03', 'Yes / No / Maybe: Answering Naturally', 'Sim / não / talvez: respondendo naturalmente', 'C', ''],
      ['FUN-A2-01', 'Starting, Keeping and Ending a Conversation', 'Começar, manter e encerrar uma conversa', 'C', 'REL-A2-01'],
      ['FUN-A2-02', 'Apologizing Properly', 'Pedindo desculpa do jeito certo', 'C', 'FUN-A1-02'],
      ['FUN-A2-03', 'Making Requests and Complaints Politely', 'Pedidos e reclamações com educação', 'C', 'modais'],
      ['FUN-A2-04', 'Agreeing and Disagreeing Softly', 'Concordar e discordar com suavidade', 'C', 'FUN-A2-03'],
      ['FUN-B1-01', 'Interrupting and Taking the Floor', 'Interrompendo e tomando a palavra', 'C', 'FUN-A2-01'],
      ['FUN-B1-02', 'Explaining a Problem Clearly', 'Explicando um problema com clareza', 'C', 'sequenciadores'],
      ['FUN-B1-03', 'Suggesting, Persuading and Negotiating', 'Sugerir, persuadir e negociar', 'C', 'modais, condicionais'],
      ['FUN-B1-04', 'Giving Bad News and Softening It', 'Dando má notícia e suavizando', 'C', 'FUN-A2-03'],
      ['FUN-B1-05', 'Register: Formal vs Informal', 'Registro: formal x informal', 'C', ''],
      ['FUN-B1-06', 'Fillers and Buying Time', 'Muletas e ganhar tempo (well…, I mean…)', 'C', ''],
      ['FUN-B1-07', 'Checking Understanding and Clarifying', 'Checando entendimento e esclarecendo', 'C', 'FUN-A1-01'],
      ['FUN-B2-01', 'Structuring an Opinion With Evidence', 'Estruturando opinião com evidência', 'C', 'NEW-B2-01'],
      ['FUN-B2-02', 'Presenting: Signposting and Transitions', 'Apresentando: sinalização e transições', 'C', 'FUN-B1-02'],
      ['FUN-B2-03', 'Hedging: Saying Things Cautiously', 'Hedging: dizer as coisas com cautela', 'C', 'FUN-B1-04'],
      ['FUN-B2-04', 'Idiomatic Fluency: When to Use Idioms', 'Fluência idiomática: quando usar idioms', 'C', ''],
      ['FUN-B2-05', 'Formal Written Register', 'Registro escrito formal', 'C', 'FUN-B1-05'],
      ['FUN-C1-01', 'Implicature: Saying Without Saying', 'Implicatura: dizer sem dizer', 'C', 'FUN-B2-03'],
      ['FUN-C1-02', 'Diplomatic and High-Stakes Language', 'Linguagem diplomática e de alto risco', 'C', 'FUN-C1-01']
    ],
    ACA: [
      ['ACA-B1-01', 'Academic Listening: Lectures and Note-taking', 'Listening acadêmico: aulas e anotações', 'E', 'EDU-B1-03'],
      ['ACA-B1-02', 'Academic Reading Strategies: Skim and Scan', 'Estratégias de leitura acadêmica: skim e scan', 'E', ''],
      ['ACA-B2-01', 'The Academic Word List in Use', 'A Academic Word List em uso', 'E', 'ACA-B1-02'],
      ['ACA-B2-02', 'Reading Research Papers: Structure (IMRaD)', 'Lendo papers: estrutura (IMRaD)', 'E', 'ACA-B2-01'],
      ['ACA-B2-03', 'Summarizing and Paraphrasing', 'Resumindo e parafraseando', 'E', 'EDU-B2-03'],
      ['ACA-B2-04', 'Describing Data, Charts and Trends', 'Descrevendo dados, gráficos e tendências', 'E', 'AID-B2-01'],
      ['ACA-B2-05', 'Exam Prep: IELTS/TOEFL Task Types', 'Preparação: tipos de tarefa IELTS/TOEFL', 'E', ''],
      ['ACA-B2-06', 'Exam Speaking: Structuring Answers Under Time', 'Speaking de exame: estruturar sob tempo', 'E', 'ACA-B2-05'],
      ['ACA-B2-07', 'Exam Writing: Task 1 and Task 2', 'Writing de exame: Task 1 e Task 2', 'E', 'ACA-B2-05'],
      ['ACA-C1-01', 'Writing an Academic Argument', 'Escrevendo um argumento acadêmico', 'E', 'ACA-B2-03'],
      ['ACA-C1-02', 'Academic Register and Nominalization', 'Registro acadêmico e nominalização', 'E', 'FUN-B2-05'],
      ['ACA-C1-03', 'Peer Review and Critique', 'Revisão por pares e crítica', 'E', 'ACA-C1-01'],
      ['ACA-C1-04', 'Presenting at a Conference', 'Apresentando em congresso', 'E', 'WRK-B2-01']
    ],
    PRO: [
      ["PRO-A1-01", "The Sounds English Has and Portuguese Doesn't", 'Os sons que o inglês tem e o português não', 'C', 'panorama'],
      ['PRO-A1-02', '/θ/ and /ð/: think, this', 'As fricativas dentais: think, this', 'C', 'fricativas dentais'],
      ['PRO-A1-03', 'No Extra Vowels: stop, speak, desk', 'Sem vogal extra: stop, speak, desk', 'C', 'epêntese'],
      ['PRO-A1-04', 'Word Stress: Where the Beat Falls', 'Acento tônico: onde cai a batida', 'C', 'acento lexical'],
      ['PRO-A2-01', '/ɪ/ vs /iː/: ship / sheep', 'Vogais tensas e frouxas: ship / sheep', 'C', 'vogais'],
      ['PRO-A2-02', '/æ/ vs /ɛ/: bad / bed', 'Vogais: bad / bed', 'C', 'vogais'],
      ['PRO-A2-03', 'The -ed Ending: /t/ /d/ /ɪd/', 'A terminação -ed: /t/ /d/ /ɪd/', 'C', 'morfofonologia'],
      ['PRO-A2-04', 'The -s Ending: /s/ /z/ /ɪz/', 'A terminação -s: /s/ /z/ /ɪz/', 'C', 'morfofonologia'],
      ["PRO-B1-01", "The Schwa /ə/: English's Most Common Sound", 'O schwa /ə/: o som mais comum do inglês', 'C', 'redução vocálica'],
      ['PRO-B1-02', 'Stress-Timing: The Rhythm of English', 'Ritmo acentual: a batida do inglês', 'C', 'prosódia'],
      ['PRO-B1-03', 'Connected Speech: Linking and Elision', 'Fala conectada: ligação e elisão', 'C', 'fala conectada'],
      ['PRO-B2-01', 'Weak Forms and Fast Speech', 'Formas fracas e fala rápida', 'C', 'redução'],
      ['PRO-B2-02', 'Intonation: Questions, Lists, Attitude', 'Entonação: perguntas, listas, atitude', 'C', 'entonação'],
      ['PRO-C1-01', 'Accents: US, UK, AU, IE, IN, ZA', 'Sotaques: US, UK, AU, IE, IN, ZA', 'C', 'variedades'],
      ['PRO-C1-02', 'Contrastive Stress and Implication', 'Acento contrastivo e implicação', 'C', 'prosódia semântica']
    ],
    CUL: [
      ['CUL-A2-01', 'Holidays and Celebrations in English-Speaking Countries', 'Feriados e celebrações nos países anglófonos', 'E', 'HIS-A2-01'],
      ['CUL-A2-02', 'Everyday Customs: What Surprises Brazilians', 'Costumes do dia a dia: o que surpreende brasileiros', 'E', ''],
      ['CUL-B1-01', 'Politeness Across Cultures', 'Polidez entre culturas', 'E', 'FUN-A2-03'],
      ['CUL-B1-02', 'Small Talk Topics: Safe and Unsafe', 'Assuntos de small talk: seguros e arriscados', 'E', 'REL-A2-01'],
      ['CUL-B2-01', 'Directness: US vs UK vs Brazil', 'Franqueza: EUA x Reino Unido x Brasil', 'E', 'CUL-B1-01'],
      ['CUL-B2-02', 'British vs American English', 'Inglês britânico x americano', 'E', 'PRO-C1-01'],
      ['CUL-B2-03', 'Workplace Culture in English-Speaking Countries', 'Cultura de trabalho nos países anglófonos', 'E', 'WRK-B2-04'],
      ['CUL-B2-04', 'Cultural References: What Everyone Is Assumed to Know', 'Referências culturais: o que se pressupõe que todos saibam', 'E', 'ENT-B1-01'],
      ['CUL-C1-01', 'Understanding Understatement and Irony (esp. UK)', 'Entendendo o eufemismo e a ironia (esp. UK)', 'E', 'FUN-C1-01'],
      ['CUL-C1-02', 'Taboo, Swearing and Register Limits', 'Tabu, palavrão e limites de registro', 'E', 'FUN-B1-05'],
      ['CUL-C1-03', 'Being a Non-Native Speaker: Identity and Confidence', 'Ser falante não nativo: identidade e confiança', 'E', '']
    ],
    PTX: [
      ['PTX-A1-01', 'I have 25 years: Age, Hunger, Cold', 'I have 25 years: idade, fome, frio', 'C', 'to be x ter'],
      ['PTX-A1-02', 'The Missing Subject: Is very good', 'O sujeito que sumiu: Is very good', 'C', 'sujeito obrigatório'],
      ['PTX-A1-03', 'False Friends Level 1: pretend, push, actually', 'Falsos cognatos nível 1: pretend, push, actually', 'C', 'falsos cognatos'],
      ['PTX-A2-01', 'Do / Make / Take / Get: The Four Traps', 'Do / make / take / get: as quatro armadilhas', 'C', 'colocação'],
      ['PTX-A2-02', 'Bored vs Boring: -ed / -ing Adjectives', 'Bored x boring: adjetivos -ed / -ing', 'C', 'morfologia'],
      ['PTX-A2-03', 'False Friends Level 2: college, parents, library', 'Falsos cognatos nível 2: college, parents, library', 'C', 'falsos cognatos'],
      ['PTX-B1-01', 'Present Perfect vs Past Simple: Why PT Confuses You', 'Present perfect x past simple: por que o português confunde', 'C', 'aspecto'],
      ["PTX-B1-02", "Prepositions That Don't Match", 'Preposições que não batem', 'C', 'regência'],
      ['PTX-B1-03', 'Word Order: Adjectives, Adverbs, Questions', 'Ordem das palavras: adjetivos, advérbios, perguntas', 'C', 'sintaxe'],
      ['PTX-B1-04', 'Uncountable Nouns: informations, advices', 'Incontáveis: informations, advices', 'C', 'contabilidade'],
      ['PTX-B2-01', 'False Friends Level 3: eventually, sensible, comprehensive', 'Falsos cognatos nível 3: eventually, sensible, comprehensive', 'C', 'falsos cognatos'],
      ['PTX-B2-02', 'Translating Brazilian Concepts: saudade, jeitinho', 'Traduzindo conceitos brasileiros: saudade, jeitinho', 'C', 'circunlóquio'],
      ['PTX-C1-01', 'Sounding Brazilian: Residual Traces at C1', 'Sotaque residual: os últimos traços no C1', 'C', 'diagnóstico']
    ]
  };

  /* ---------- Construção do índice ---------- */
  const LEVELS = ['preA1', 'A1', 'A2', 'B1', 'B2', 'C1'];
  const LEVEL_LABEL = { preA1: 'Pre-A1', A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1' };
  const LEVEL_DESC = {
    preA1: 'Aterrissagem. Primeiras frases de sobrevivência, sem gramática.',
    A1: 'Frases simples, apoio visual, vocabulário de altíssima frequência. 500–800 famílias de palavras.',
    A2: 'Mais diálogo, mais variedade, passado e futuro em uso real. ~1.500 famílias.',
    B1: 'Conversação natural, phrasal verbs, narrativa com anterioridade. 2.500–3.000 famílias.',
    B2: 'Textos complexos, argumentação, hedging, vocabulário profissional. 4.000–5.000 famílias.',
    C1: 'Conteúdo de nativo: implicatura, ironia, debate, literatura. 7.000–8.000 famílias.'
  };

  function levelOf(id) {
    const p = id.split('-')[1];
    return p === 'P0' ? 'preA1' : p;
  }

  const BY_ID = {};
  const ALL = [];
  const CAT_INDEX = {};

  CATS.forEach((c, i) => {
    CAT_INDEX[c[0]] = { id: c[0], name: c[1], color: c[2], layer: c[3], desc: c[4], order: i, modules: [] };
  });

  Object.keys(M).forEach(cat => {
    M[cat].forEach((row, i) => {
      const mod = {
        id: row[0], titleEn: row[1], titlePt: row[2],
        track: row[3] === 'C' ? 'core' : 'elective',
        prereq: row[4] || '',
        cat, level: levelOf(row[0]), seq: i,
        variant: cat === 'PRO' ? 'pronunciation_lab' : cat === 'PTX' ? 'contrast_lab' : 'standard'
      };
      BY_ID[mod.id] = mod;
      ALL.push(mod);
      CAT_INDEX[cat].modules.push(mod);
    });
  });

  const levelRank = l => LEVELS.indexOf(l);
  ALL.sort((a, b) => levelRank(a.level) - levelRank(b.level) || CAT_INDEX[a.cat].order - CAT_INDEX[b.cat].order || a.seq - b.seq);

  function byLevel(level) { return ALL.filter(m => m.level === level); }
  function count() { return ALL.length; }
  function catsOf(level) {
    const seen = {};
    byLevel(level).forEach(m => seen[m.cat] = true);
    return Object.keys(seen).map(k => CAT_INDEX[k]).sort((a, b) => a.order - b.order);
  }

  /* Módulo está disponível? Pré-requisito de módulo explícito precisa estar concluído. */
  function isAvailable(mod) {
    if (!Content.has(mod.id)) return false;
    const pr = mod.prereq;
    if (pr && /^[A-Z]{3}-(A1|A2|B1|B2|C1|P0)-\d\d$/.test(pr)) {
      const st = Store.S.modules[pr];
      if (Content.has(pr) && (!st || st.status !== 'done')) return false;
    }
    return true;
  }

  /* Recomendação 2 Central : 1 Eletivo (Doc 3 §1.1) */
  function recommend(n) {
    n = n || 3;
    const S = Store.S;
    const lvl = S.profile.level || 'A1';
    const rank = levelRank(lvl);
    const pool = ALL.filter(m => Content.has(m.id)
      && (!S.modules[m.id] || S.modules[m.id].status !== 'done')
      && Math.abs(levelRank(m.level) - rank) <= 1
      && isAvailable(m));
    const core = pool.filter(m => m.track === 'core');
    const elec = pool.filter(m => m.track === 'elective');
    const out = [];
    let ci = 0, ei = 0;
    while (out.length < n && (ci < core.length || ei < elec.length)) {
      if (out.length % 3 === 2 && ei < elec.length) out.push(elec[ei++]);
      else if (ci < core.length) out.push(core[ci++]);
      else if (ei < elec.length) out.push(elec[ei++]);
      else break;
    }
    return out;
  }

  global.Catalog = {
    CATS: CAT_INDEX, LEVELS, LEVEL_LABEL, LEVEL_DESC,
    ALL, BY_ID, byLevel, catsOf, count, levelOf, levelRank, isAvailable, recommend,
    get(id) { return BY_ID[id]; }
  };
})(window);
