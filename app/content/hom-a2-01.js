/* HOM-A2-01 · Household Problems (A2) */
Content.register({
  id: 'HOM-A2-01',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can describe what is broken and what it is doing.', pt: 'Consigo descrever o que quebrou e o que está acontecendo.', skill: 'speaking_interaction' },
    { en: 'I can report a problem to a landlord or a repair service.', pt: 'Consigo relatar um problema ao senhorio ou a um serviço de reparo.', skill: 'speaking_production' },
    { en: 'I can say how urgent something is without exaggerating.', pt: 'Consigo dizer o quanto algo é urgente sem exagerar.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Se o chuveiro parasse de esquentar hoje, você conseguiria explicar isso em inglês por telefone? Que palavras te faltariam?',
    prompt_en: 'If your shower stopped heating today, could you explain it in English on the phone?'
  },

  audio: {
    accent: 'AmE', wpm: 132,
    lines: [
      { speaker: 'You', text: "Hi, I'm calling about apartment 4B. The heater isn't working.", me: true },
      { speaker: 'Manager', text: "Okay. Is it not turning on at all, or is it running but not heating?" },
      { speaker: 'You', text: "It turns on, but it's blowing cold air. It's been like that since Sunday.", me: true },
      { speaker: 'Manager', text: "Got it. Anything else going on in the unit?" },
      { speaker: 'You', text: "Actually yes — there's a leak under the kitchen sink. It's been dripping for a couple of days.", me: true },
      { speaker: 'Manager', text: "Is it dripping or is water pooling?" },
      { speaker: 'You', text: "Just dripping so far. I put a bucket under it.", me: true },
      { speaker: 'Manager', text: "Smart. Okay, I can get someone out Thursday morning." },
      { speaker: 'You', text: "Thursday works. The heat is the urgent one, honestly — it's pretty cold in here.", me: true },
      { speaker: 'Manager', text: "Understood. I'll flag the heater as priority." },
      { speaker: 'You', text: "I appreciate it. Should I be home, or do you have a key?", me: true },
      { speaker: 'Manager', text: "We have a key, but it's easier if you're around." }
    ]
  },

  text: {
    genre: 'article', title: 'Broken, Not Working, or Acting Up?', coverage: 95,
    body: [
      'When something breaks at home, English gives you three levels of severity, and choosing the wrong one gets you the wrong response. "[[It\'s broken]]" means it is finished — it does nothing at all. "[[It\'s not working]]" is the safe middle: it should do something and it is not. And "[[it\'s acting up]]" means it works, badly, sometimes — the most common household reality and the phrase learners almost never know.',
      'The person fixing it does not want adjectives. They want behaviour. That is why the first question is always some version of "what exactly is it doing?" So build your sentence around the verb: "it [[won\'t turn on]]", "it\'s [[making a weird noise]]", "it [[keeps shutting off]]", "it\'s [[leaking]]". Compare "the heater is bad" with "the heater turns on but it\'s blowing cold air" — only the second one can be fixed over the phone.',
      'Duration matters as much as symptom, and English wants the present perfect here: "It\'s [[been like that since]] Sunday", "it\'s been dripping [[for a couple of days]]". This tells the other person whether it is an emergency or a slow annoyance, and it is the single most useful piece of information you can add.',
      'Finally, urgency. English speakers under-state, and over-stating costs you credibility. Rather than "this is a disaster", say which item matters most: "the heat is the urgent one." If it genuinely is an emergency — flooding, gas, no heat in freezing weather — say so plainly: "this is an emergency." Save that sentence for when it is true, and it will be believed.'
    ],
    glossary: [
      { word: 'severity', en: 'how serious something is', pt: 'gravidade' },
      { word: 'under-state', en: 'describe something as less serious than it is', pt: 'minimizar, dizer menos do que é' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main advice about reporting a problem?',
      options: [
        { text: 'Describe the behaviour, not just how bad it is.', correct: true },
        { text: 'Always say it is an emergency so they come faster.', correct: false },
        { text: 'Use the most formal vocabulary you know.', correct: false }
      ], answer: 'Describe the behaviour, not just how bad it is.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "it\'s acting up" mean?',
      options: [
        { text: 'It works, badly, sometimes.', correct: true },
        { text: 'It is completely finished.', correct: false },
        { text: 'It has never worked.', correct: false }
      ], answer: 'It works, badly, sometimes.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the text say duration matters?',
      options: [
        { text: 'It tells the other person if it is an emergency or a slow annoyance.', correct: true },
        { text: 'Because repairs are charged by the day.', correct: false },
        { text: 'Because landlords legally require it.', correct: false }
      ], answer: 'It signals emergency versus slow annoyance.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does over-stating urgency cost you?',
      options: [
        { text: 'Because English speakers under-state, so exaggeration reduces credibility.', correct: true },
        { text: 'Because it is grammatically incorrect.', correct: false },
        { text: 'Because it costs more money.', correct: false }
      ], answer: 'It reduces credibility.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says you should never call something an emergency.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'Save that sentence for when it is true, and it will be believed.'
    }
  ],

  items: [
    {
      id: 'LEX-hom-notworking', form: "It's not working", type: 'chunk', ipa: '/ɪts ˌnɒt ˈwɜːkɪŋ/',
      meaning_en: 'It should function and it does not.',
      meaning_pt: 'Não está funcionando.', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      usage_note: 'A opção mais segura das três: não afirma que quebrou de vez, só que não está fazendo o que deveria. Serve para qualquer aparelho.',
      examples: [
        { en: "The heater isn't working.", pt: 'O aquecedor não está funcionando.' },
        { en: "The wifi isn't working again.", pt: 'O wifi não está funcionando de novo.' }
      ]
    },
    {
      id: 'LEX-hom-broken', form: "It's broken", type: 'chunk', ipa: '/ɪts ˈbrəʊkən/',
      meaning_en: 'It is completely non-functional or physically damaged.',
      meaning_pt: 'Está quebrado.', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      usage_note: 'Mais forte que "not working": sugere dano físico ou fim definitivo. Se ainda liga e faz alguma coisa, prefira "not working".',
      examples: [
        { en: 'The window is broken.', pt: 'A janela está quebrada.' },
        { en: "The lock is broken — it won't close.", pt: 'A fechadura está quebrada — não fecha.' }
      ]
    },
    {
      id: 'LEX-hom-actingup', form: "It's acting up", type: 'chunk', ipa: '/ɪts ˈæktɪŋ ˌʌp/',
      meaning_en: 'It works badly or unpredictably.',
      meaning_pt: 'Está dando problema. / Está com defeito.', register: 'informal', freq: 'high', functions: ['reporting_problems'],
      usage_note: 'A situação doméstica mais comum e a expressão que aprendizes menos conhecem. Serve também para dor no corpo: "my knee is acting up".',
      examples: [
        { en: "The AC has been acting up all week.", pt: 'O ar-condicionado está dando problema a semana toda.' },
        { en: "My laptop's acting up again.", pt: 'Meu notebook está dando problema de novo.' }
      ],
      source: 'Cambridge Dictionary (entrada "act up").'
    },
    {
      id: 'LEX-hom-wontturnon', form: "It won't turn on", type: 'chunk', ipa: '/ɪt ˌwəʊnt ˈtɜːn ɒn/',
      meaning_en: 'It refuses to start.',
      meaning_pt: 'Não liga.', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      pattern: "It won't + [VERBO BASE]",
      usage_note: '"Won\'t" aqui não é futuro — é recusa. Padrão muito produtivo: "it won\'t start", "it won\'t close", "it won\'t drain".',
      examples: [
        { en: "The oven won't turn on.", pt: 'O forno não liga.' },
        { en: "The door won't close properly.", pt: 'A porta não fecha direito.' }
      ]
    },
    {
      id: 'LEX-hom-thereisaleak', form: "There's a leak", type: 'chunk', ipa: '/ðeəz ə ˈliːk/',
      meaning_en: 'Water is escaping where it should not.',
      meaning_pt: 'Tem um vazamento.', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      pattern: "There's a leak + [under / in / above] + [LUGAR]",
      usage_note: '"Leak" é substantivo e verbo: "there\'s a leak" ou "it\'s leaking". Diga sempre onde — é a primeira coisa que vão perguntar.',
      examples: [
        { en: "There's a leak under the kitchen sink.", pt: 'Tem um vazamento embaixo da pia da cozinha.' },
        { en: "There's a leak in the ceiling.", pt: 'Tem um vazamento no teto.' }
      ]
    },
    {
      id: 'LEX-hom-dripping', form: "It's dripping", type: 'chunk', ipa: '/ɪts ˈdrɪpɪŋ/',
      meaning_en: 'Water is falling slowly, drop by drop.',
      meaning_pt: 'Está pingando.', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      usage_note: 'Distinção que muda a urgência: "dripping" é gota a gota (pode esperar); "pouring" ou "pooling" é água acumulando (urgente).',
      examples: [
        { en: "The tap is dripping.", pt: 'A torneira está pingando.' },
        { en: "It's been dripping for a couple of days.", pt: 'Está pingando há uns dois dias.' }
      ]
    },
    {
      id: 'LEX-hom-weirdnoise', form: "It's making a weird noise", type: 'chunk', ipa: '/ɪts ˈmeɪkɪŋ ə ˈwɪəd ˈnɔɪz/',
      meaning_en: 'It produces an unusual sound.',
      meaning_pt: 'Está fazendo um barulho estranho.', register: 'informal', freq: 'high', functions: ['reporting_problems'],
      pattern: "It's making a + [weird / loud / strange] + noise",
      usage_note: 'A colocação é "make a noise", nunca "do a noise". Se conseguir imitar o som ao telefone, faça — técnicos realmente usam isso.',
      examples: [
        { en: "The fridge is making a weird noise.", pt: 'A geladeira está fazendo um barulho estranho.' },
        { en: "It's making a loud noise when it starts.", pt: 'Faz um barulho alto quando liga.' }
      ]
    },
    {
      id: 'LEX-hom-keepsdoing', form: 'It keeps + [VERBO -ING]', type: 'grammar_pattern', ipa: '/ɪt ˈkiːps/',
      meaning_en: 'It does the problem repeatedly.',
      meaning_pt: 'Fica (fazendo) / vive (fazendo)', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      pattern: 'It keeps + [VERBO -ING]',
      usage_note: 'Descreve repetição, que é diferente de falha total — informação valiosa para quem vai consertar. Depois de "keeps", sempre -ing.',
      examples: [
        { en: 'It keeps shutting off.', pt: 'Ele fica desligando sozinho.' },
        { en: 'The wifi keeps dropping.', pt: 'O wifi fica caindo.' }
      ]
    },
    {
      id: 'LEX-hom-sincefor', form: "It's been like that since…", type: 'chunk', ipa: '/ɪts bɪn ˈlaɪk ðæt sɪns/',
      meaning_en: 'State how long the problem has lasted.',
      meaning_pt: 'Está assim desde…', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      pattern: "It's been like that + since [MOMENTO] / for [PERÍODO]",
      usage_note: '"since" marca o ponto de início (since Sunday); "for" marca a duração (for two days). Trocar os dois é o erro brasileiro clássico.',
      examples: [
        { en: "It's been like that since Sunday.", pt: 'Está assim desde domingo.' },
        { en: "It's been like that for about a week.", pt: 'Está assim há mais ou menos uma semana.' }
      ]
    },
    {
      id: 'LEX-hom-getsomeoneout', form: 'get someone out', type: 'chunk', ipa: '/ˌɡet ˈsʌmwʌn ˈaʊt/',
      meaning_en: 'Send a repair person to the property.',
      meaning_pt: 'mandar alguém (para consertar)', register: 'informal', freq: 'medium', functions: ['reporting_problems'],
      usage_note: 'Fala de senhorio ou empresa. Reconhecer importa: "I can get someone out Thursday" significa "mando um técnico quinta".',
      examples: [
        { en: 'I can get someone out Thursday morning.', pt: 'Consigo mandar alguém quinta de manhã.' },
        { en: 'Can you get someone out today?', pt: 'Dá para mandar alguém hoje?' }
      ]
    }
  ],

  recycled: ['LEX-emo-frustrated', 'LEX-dayb-apain', 'LEX-dayb-drivesmenuts', 'LEX-fun2-sorrytobother', 'LEX-fun2-wouldyoumind', 'LEX-rel3-workforme', 'LEX-ptxb-forsince'],

  grammar: {
    id: 'GRM-since-for',
    name_pt: 'since e for: o ponto de partida × a duração',
    noticing: [
      "It's been like that [[since Sunday]].",
      "It's been dripping [[for a couple of days]].",
      "I've lived here [[since March]].",
      "The heater hasn't worked [[for a week]]."
    ],
    question: 'Duas palavras para falar de tempo que continua até agora. O que vem depois de cada uma?',
    rule_pt: '**since** aponta o momento em que começou: since Sunday, since March, since I moved in. **for** mede quanto tempo durou: for two days, for a week, for a couple of hours. Teste rápido: se você consegue marcar no calendário, é "since"; se é uma quantidade de tempo, é "for". Os dois pedem present perfect, porque o problema começou antes e continua agora — por isso "it\'s been like that", não "it is like that since Sunday". Esse é um dos erros mais persistentes de brasileiros, porque o português usa "há" e "desde" com o presente simples.',
    practice: [
      { stem: "It's been like that ___ Sunday.", answer: 'since', pt: 'Está assim desde domingo.' },
      { stem: "It's been dripping ___ two days.", answer: 'for', pt: 'Está pingando há dois dias.' },
      { stem: "The heater hasn't worked ___ a week.", answer: 'for', pt: 'O aquecedor não funciona há uma semana.' },
      { stem: "I've lived here ___ March.", answer: 'since', pt: 'Moro aqui desde março.' }
    ]
  },

  pronunciation: {
    focus: '"won\'t" × "want" — dois sons que mudam completamente o sentido',
    tip_pt: 'Este par é crítico neste módulo: "It won\'t turn on" (não liga) e "I want to turn it on" (quero ligar) são situações opostas. "Won\'t" é /wəʊnt/, com ditongo longo e boca arredondada; "want" é /wɒnt/, vogal curta e aberta. Brasileiros tendem a produzir os dois igual. Treine também o "-ing" final de "dripping", "leaking", "working": em inglês o /ŋ/ é feito no fundo da boca, sem o "g" estalado que o português coloca em "-ing" de estrangeirismo.',
    minimal_pairs: [
      { a: "won't", b: 'want', ipa_a: '/wəʊnt/', ipa_b: '/wɒnt/', pt: 'não vai × querer' },
      { a: 'leak', b: 'lick', ipa_a: '/liːk/', ipa_b: '/lɪk/', pt: 'vazamento × lamber' },
      { a: 'working', b: 'walking', ipa_a: '/ˈwɜːkɪŋ/', ipa_b: '/ˈwɔːkɪŋ/', pt: 'funcionando × caminhando' },
      { a: 'heater', b: 'hitter', ipa_a: '/ˈhiːtə/', ipa_b: '/ˈhɪtə/', pt: 'aquecedor × batedor' }
    ],
    sentence: "The heater won't turn on, and there's a leak under the sink. It's been like that since Sunday."
  },

  l1: [
    {
      id: 'L1-household-since-present', category: 'grammatical',
      pt_trigger: 'Está assim desde domingo.', wrong: "It is like that since Sunday. · It is like this for two days.",
      correct_forms: ["It's been like that since Sunday.", "It's been like that for two days."],
      why_pt: 'Português usa presente com "desde" e "há". Inglês exige present perfect, porque a situação começou no passado e continua. É o erro que mais denuncia nível em relato de problema.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-hom-sincefor']
    },
    {
      id: 'L1-household-adjective-only', category: 'pragmatic',
      pt_trigger: 'O aquecedor está ruim.', wrong: 'The heater is bad. · The heater is very bad.',
      correct_forms: ["The heater turns on but it's blowing cold air.", "The heater isn't working — it won't turn on."],
      why_pt: 'Adjetivo não conserta nada: quem vai atender precisa do comportamento, não da avaliação. Descrever o que o aparelho FAZ é o que resolve o chamado por telefone.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-hom-notworking', 'LEX-hom-wontturnon']
    },
    {
      id: 'L1-household-donoise', category: 'lexical',
      pt_trigger: 'Está fazendo um barulho estranho.', wrong: 'It is doing a strange noise. · It has a strange noise.',
      correct_forms: ["It's making a weird noise.", "It's making a strange sound."],
      why_pt: 'Em português "fazer barulho" traduz-se por "make", nunca "do". "Make a noise" é colocação fixa — "do a noise" não existe em inglês.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-hom-weirdnoise']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual descreve algo que funciona MAL, mas ainda funciona?', options: ["It's acting up", "It's broken", "It won't turn on", "It's dead"], answer: "It's acting up", why: 'As outras três indicam falha total. "Acting up" é o defeito intermitente.' },
    { prompt: 'Qual informação é MAIS útil para quem vai consertar?', options: ["It turns on but blows cold air", 'The heater is very bad', "It's terrible", "I don't like it"], answer: 'It turns on but blows cold air', why: 'Descreve o comportamento. As outras são avaliações, e não ajudam no diagnóstico.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'O forno não liga de jeito nenhum. Relate.', must_use: 'LEX-hom-wontturnon', models: ["The oven won't turn on.", "The oven isn't working — it won't turn on at all."] },
    { scaffold: 'high', situation_pt: 'Tem água pingando embaixo da pia. Relate dizendo onde.', must_use: 'LEX-hom-thereisaleak', models: ["There's a leak under the kitchen sink.", "There's a leak under the sink — it's dripping."] },
    { scaffold: 'mid', situation_pt: 'O ar-condicionado liga, desliga sozinho e faz barulho. Descreva o comportamento.', must_use: 'LEX-hom-keepsdoing', models: ["It keeps shutting off, and it's making a weird noise.", "The AC keeps turning itself off. It's been acting up all week."] },
    { scaffold: 'mid', situation_pt: 'Diga há quanto tempo o problema existe, usando o ponto de início.', must_use: 'LEX-hom-sincefor', models: ["It's been like that since Sunday.", "It's been happening since last week."] },
    { scaffold: 'low', situation_pt: 'Escreva o chamado completo: identificar-se, dizer o problema com o comportamento, a duração e qual é o mais urgente.', must_use: 'LEX-hom-notworking', models: ["Hi, I'm calling about apartment 4B. The heater isn't working — it turns on but blows cold air, and it's been like that since Sunday. There's also a leak under the kitchen sink, dripping for a couple of days. The heat is the urgent one.", "Hello, this is 4B. The heater's acting up — it keeps shutting off. It's been like that for about a week. Could someone come take a look?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hi, I'm calling about apartment 4B. The heater isn't working. It turns on, but it's blowing cold air, and it's been like that since Sunday. There's also a leak under the kitchen sink — it's been dripping for a couple of days. The heat is the urgent one, honestly.",
    translation_pt: 'Oi, estou ligando sobre o apartamento 4B. O aquecedor não está funcionando. Ele liga, mas está soprando ar frio, e está assim desde domingo. Também tem um vazamento embaixo da pia da cozinha — está pingando há uns dois dias. O aquecimento é o urgente, sinceramente.',
    tips_pt: 'Repare na estrutura: problema → comportamento → duração. Repita até essa ordem sair automática, porque ao telefone, sob pressão, é ela que evita que você trave procurando adjetivo.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem de 90 palavras ao senhorio relatando dois problemas no seu apartamento. Para cada um: o que é, o que está fazendo (comportamento), há quanto tempo. No fim, diga qual é o mais urgente e proponha um horário para a visita.',
    prompt_en: 'Write a 90-word message to a landlord reporting two problems, with behaviour, duration and priority.',
    goal: 'Um relato que permita ao técnico entender o problema sem precisar ligar de volta.',
    min_length: 90,
    required_items: ['LEX-hom-notworking', 'LEX-hom-sincefor', 'LEX-hom-thereisaleak'],
    model_answers: [
      "Hi Mark, I'm writing about apartment 4B. The heater isn't working properly — it turns on but only blows cold air, and it's been like that since Sunday. There's also a leak under the kitchen sink; it's been dripping for a couple of days and I've put a bucket under it for now. The heater is the urgent one, since it's getting cold at night. Would Thursday morning work for someone to come out? I can be home any time before noon. Thanks!",
      "Hello, this is apartment 12. Two things. First, the washing machine keeps shutting off in the middle of a cycle and it's making a loud noise when it starts — it's been acting up for about two weeks. Second, there's a small leak under the bathroom sink, dripping since Monday. Neither is an emergency, but the washing machine is the one I'd prioritize. Let me know when someone could come by — mornings are easiest for me. Thank you."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: homes and living', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Vocabulário de moradia em conversa natural, com transcrição. Útil também porque o inglês britânico usa termos diferentes: "flat", "tap", "boiler".'
    },
    {
      title: 'VOA — Everyday Grammar: present perfect com since e for', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Ataca diretamente a gramática deste módulo — o par since/for com present perfect, que é o erro mais persistente ao relatar há quanto tempo algo está quebrado.'
    },
    {
      title: 'Superstore — clientes e funcionários lidando com coisas quebradas', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Superstore_(TV_series)',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Equipamento com defeito, reclamação e conserto improvisado são recorrentes na série, em fala coloquial e ritmo acessível. Legendas em inglês.'
    },
    {
      title: 'VOA — Everyday Grammar (mesma lição, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita as frases com since e for até a escolha entre os dois sair sem pensar.'
    }
  ]
});
