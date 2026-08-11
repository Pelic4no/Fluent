/* NAT-A1-02 · Weather and Seasons (A1) — trilha central, natureza
   Depende de PTX-A1-02: todo este módulo é o "it" vazio em ação. */
Content.register({
  id: 'NAT-A1-02',
  minutes: 13, difficulty: 1,

  objectives: [
    { en: 'I can ask and answer what the weather is like.', pt: 'Consigo perguntar e responder como está o tempo.', skill: 'speaking_interaction' },
    { en: 'I can start a conversation with a stranger about the weather.', pt: 'Consigo puxar conversa com um desconhecido falando do tempo.', skill: 'speaking_interaction' },
    { en: 'I can say what the seasons are like where I live.', pt: 'Consigo dizer como são as estações onde eu moro.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Como está o tempo aí agora, neste momento?',
    prompt_en: "What's the weather like right now?",
    options: ['Sol', 'Nublado', 'Chovendo', 'Frio']
  },

  audio: {
    accent: 'BrE', wpm: 115,
    lines: [
      { speaker: 'Neighbour', text: 'Morning. Bit chilly today, isn’t it?' },
      { speaker: 'You', text: "It is. It's freezing compared to yesterday.", me: true },
      { speaker: 'Neighbour', text: 'And it was boiling hot on Monday. Mad.' },
      { speaker: 'You', text: "I know. What's the weather like at the weekend, do you know?", me: true },
      { speaker: 'Neighbour', text: "It's supposed to rain on Saturday. Sunday looks better." },
      { speaker: 'You', text: "Right. I'll take an umbrella tomorrow, then.", me: true },
      { speaker: 'Neighbour', text: "Good idea. It was pouring last night — did you hear it?" },
      { speaker: 'You', text: "I did. But look — it's clearing up now.", me: true },
      { speaker: 'Neighbour', text: 'So it is. What a lovely day it turned into.' },
      { speaker: 'You', text: "In the summer it's like this every day where I'm from.", me: true },
      { speaker: 'Neighbour', text: 'Now you are just showing off.' }
    ]
  },

  text: {
    genre: 'article', title: 'Why strangers talk about the rain', coverage: 96,
    body: [
      'Foreign visitors to Britain notice it within a day: people talk about the weather constantly, and they do not seem to be exchanging information. "[[Bit chilly today]], isn\'t it?" is said to someone who is standing outside in the same weather and already knows.',
      'That is the point. The weather is the safest possible subject: it belongs to nobody, offends nobody, and everybody has an opinion about it. In English-speaking countries it is the standard way to open a conversation with a stranger — at a bus stop, in a lift, in a queue.',
      'So learning ten weather phrases is not learning about weather. It is learning how to start talking to people.',
      'Two things make it easy. First, almost every sentence begins with "it": [[It\'s raining]], it\'s cold, [[it\'s clearing up]]. Second, English exaggerates freely. Nobody thinks you mean it literally when you say "[[it\'s freezing]]" at ten degrees or "[[it\'s boiling]]" at twenty-eight. Understating it — "the temperature is rather low" — sounds odd, almost {{robotic}}.',
      'The reply matters as much as the opening. Agreeing keeps it going: "It is, isn\'t it?" Adding one detail keeps it going longer: "It is. It was pouring last night."'
    ],
    glossary: [
      { word: 'robotic', en: 'stiff and unnatural, like a machine', pt: 'robótico, mecânico' }
    ],
    translation_pt: 'Visitantes estrangeiros na Grã-Bretanha notam em um dia: as pessoas falam do tempo o tempo todo, e não parecem estar trocando informação. "Bit chilly today, isn\'t it?" é dito a alguém que está do lado de fora no mesmo tempo e já sabe. E é justamente esse o ponto. O tempo é o assunto mais seguro que existe: não é de ninguém, não ofende ninguém, e todo mundo tem opinião. Em países de língua inglesa é a maneira padrão de abrir conversa com um desconhecido — no ponto de ônibus, no elevador, na fila. Então aprender dez frases sobre o tempo não é aprender sobre o tempo. É aprender a começar a falar com as pessoas. Duas coisas facilitam. Primeiro, quase toda frase começa com "it": It\'s raining, it\'s cold, it\'s clearing up. Segundo, o inglês exagera à vontade. Ninguém acha que você fala literalmente ao dizer "it\'s freezing" a dez graus ou "it\'s boiling" a vinte e oito. Amenizar — "the temperature is rather low" — soa estranho, quase robótico. A resposta importa tanto quanto a abertura. Concordar mantém a conversa: "It is, isn\'t it?" Acrescentar um detalhe mantém por mais tempo: "It is. It was pouring last night."'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'According to the article, why do English speakers talk about the weather?',
      options: [
        { text: 'To exchange useful information.', correct: false, feedback: 'O texto diz o contrário: quem ouve já sabe como está o tempo.' },
        { text: 'Because it is a safe way to open a conversation.', correct: true },
        { text: 'Because the weather changes very fast.', correct: false }
      ], answer: 'Because it is a safe way to open a conversation.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which word starts almost every weather sentence?',
      options: [
        { text: 'there', correct: false },
        { text: 'it', correct: true },
        { text: 'the', correct: false }
      ], answer: 'it', evidence: 'almost every sentence begins with "it"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does the writer say about understating the weather?',
      options: [
        { text: 'It is the polite option.', correct: false },
        { text: 'It sounds odd, almost robotic.', correct: true },
        { text: 'It is the British way.', correct: false }
      ], answer: 'It sounds odd, almost robotic.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say learning weather phrases is not really about weather?',
      options: [
        { text: 'Because the forecasts are usually wrong.', correct: false },
        { text: 'Because these phrases are the tool for starting conversations with strangers.', correct: true },
        { text: 'Because weather words are easy.', correct: false }
      ], answer: 'Because these phrases are the tool for starting conversations with strangers.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks you should reply to a weather comment with just "yes".',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'Adding one detail keeps it going longer.'
    }
  ],

  items: [
    {
      id: 'LEX-nat-whatstheweatherlike', form: "What's the weather like?", type: 'chunk',
      ipa: '/wɒts ðə ˈweðə laɪk/',
      meaning_en: 'Ask about the weather.', meaning_pt: 'Como está o tempo?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'O "like" no fim é obrigatório e não se traduz. Sem ele, "What\'s the weather?" soa incompleto. Mesma estrutura serve para tudo: "What\'s your new job like?"',
      common_errors: ["How is the weather like?", "What's the weather?"],
      examples: [
        { en: "What's the weather like at the weekend, do you know?", pt: 'Como fica o tempo no fim de semana, você sabe?' },
        { en: "What's the weather like in Rio in July?", pt: 'Como é o tempo no Rio em julho?' }
      ],
      cloze: 'the weather like'
    },
    {
      id: 'LEX-nat-bitchilly', form: 'Bit chilly today', type: 'chunk', ipa: '/bɪt ˈtʃɪli təˈdeɪ/',
      meaning_en: 'Say it is a little cold — a standard conversation opener.', meaning_pt: 'Meio friozinho hoje.',
      register: 'informal', freq: 'high', functions: ['opening_conversation'],
      usage_note: 'Muito britânico. O "a" some na fala ("Bit chilly", não "A bit chilly"), e a frase quase sempre vem com "isn\'t it?" no fim, pedindo concordância.',
      examples: [
        { en: "Bit chilly today, isn't it?", pt: 'Meio friozinho hoje, né?' },
        { en: "Bit chilly this morning.", pt: 'Meio friozinho hoje de manhã.' }
      ],
      collocation: { a: 'bit', b: 'chilly' },
      cloze: 'Bit chilly'
    },
    {
      id: 'LEX-nat-itsfreezing', form: "It's freezing", type: 'chunk', ipa: '/ɪts ˈfriːzɪŋ/',
      meaning_en: 'Say it is very cold.', meaning_pt: 'Está congelando / Está um gelo.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Exagero normal: usa-se a dez graus, não a zero. Ninguém entende literalmente. O oposto exagerado é "It\'s boiling".',
      common_errors: ['Is freezing', "I'm freezing cold weather"],
      examples: [
        { en: "It's freezing compared to yesterday.", pt: 'Está um gelo comparado a ontem.' },
        { en: "Close the window — it's freezing.", pt: 'Fecha a janela — está congelando.' }
      ]
    },
    {
      id: 'LEX-nat-itsboilinghot', form: "It's boiling hot", type: 'chunk', ipa: '/ɪts ˈbɔɪlɪŋ ˈhɒt/',
      meaning_en: 'Say it is very hot.', meaning_pt: 'Está um calor infernal.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Também se diz só "It\'s boiling". Para calor húmido e pesado, "It\'s muggy". Para calor agradável, "It\'s lovely and warm".',
      common_errors: ['Is boiling hot', "It's very hot boiling"],
      examples: [
        { en: 'It was boiling hot on Monday.', pt: 'Estava um calor infernal na segunda.' },
        { en: "It's boiling hot in here — can we open a window?", pt: 'Está um calor infernal aqui — dá para abrir a janela?' }
      ]
    },
    {
      id: 'LEX-nat-itspouring', form: "It's pouring", type: 'chunk', ipa: '/ɪts ˈpɔːrɪŋ/',
      meaning_en: 'Say it is raining very hard.', meaning_pt: 'Está caindo o mundo / Chovendo muito.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Mais forte que "It\'s raining". Também "It\'s pouring down". A expressão "raining cats and dogs" que se ensina nos livros praticamente ninguém usa — evite.',
      common_errors: ['Is pouring', "It's pouring rain heavy"],
      examples: [
        { en: 'It was pouring last night — did you hear it?', pt: 'Estava caindo o mundo ontem à noite — você ouviu?' },
        { en: "Don't go out now, it's pouring.", pt: 'Não sai agora, está chovendo muito.' }
      ]
    },
    {
      id: 'LEX-nat-itsclearingup', form: "It's clearing up", type: 'chunk', ipa: '/ɪts ˈklɪərɪŋ ʌp/',
      meaning_en: 'Say the bad weather is ending.', meaning_pt: 'Está abrindo o tempo.',
      register: 'informal', freq: 'mid', functions: ['describing'],
      usage_note: 'Phrasal verb: "clear up" é o tempo melhorando. Não confundir com "clear up a mess", que é arrumar bagunça.',
      examples: [
        { en: "But look — it's clearing up now.", pt: 'Mas olha — está abrindo agora.' },
        { en: "It's clearing up, so we can walk.", pt: 'Está abrindo, então dá para ir a pé.' }
      ],
      cloze: 'clearing up'
    },
    {
      id: 'LEX-nat-itssupposedtorain', form: "It's supposed to rain", type: 'chunk',
      pattern: "It's supposed to + [VERBO]",
      ipa: '/ɪts səˈpəʊzd tə ˈreɪn/',
      meaning_en: 'Say what the forecast says.', meaning_pt: 'É para chover / Dizem que vai chover.',
      register: 'informal', freq: 'high', functions: ['predicting'],
      usage_note: 'A forma coloquial de citar a previsão sem se comprometer. Mais formal: "The forecast says it will rain."',
      common_errors: ["It's supposed to raining", 'Is supposed to rain'],
      examples: [
        { en: "It's supposed to rain on Saturday.", pt: 'É para chover no sábado.' },
        { en: "It's supposed to be sunny tomorrow.", pt: 'É para fazer sol amanhã.' }
      ],
      cloze: 'supposed to rain'
    },
    {
      id: 'LEX-nat-takeanumbrella', form: 'take an umbrella', type: 'chunk', ipa: '/ˈteɪk ən ʌmˈbrelə/',
      meaning_en: 'Bring an umbrella with you.', meaning_pt: 'levar um guarda-chuva',
      register: 'neutral', freq: 'high', functions: ['advising'],
      usage_note: 'Em inglês se "take" (leva contigo) o guarda-chuva, não se "carry". E a tônica de umbrella é na sílaba do meio: um-BREL-la.',
      common_errors: ['carry an umbrella', 'take a umbrella'],
      examples: [
        { en: "I'll take an umbrella tomorrow, then.", pt: 'Vou levar um guarda-chuva amanhã, então.' },
        { en: "Take an umbrella — it's supposed to rain.", pt: 'Leva um guarda-chuva — é para chover.' }
      ],
      collocation: { a: 'take', b: 'an umbrella' }
    },
    {
      id: 'LEX-nat-whatalovelyday', form: 'What a lovely day', type: 'chunk', ipa: '/wɒt ə ˈlʌvli ˈdeɪ/',
      meaning_en: 'Comment happily on good weather.', meaning_pt: 'Que dia lindo!',
      register: 'informal', freq: 'high', functions: ['opening_conversation'],
      usage_note: 'Estrutura exclamativa com "What a + adjetivo + substantivo". Sem o "a" a frase quebra: "What lovely day" está errado.',
      common_errors: ['What lovely day', 'What a lovely day it is beautiful'],
      examples: [
        { en: 'What a lovely day it turned into.', pt: 'Que dia lindo ficou.' },
        { en: 'What a lovely day! Shall we walk?', pt: 'Que dia lindo! Vamos a pé?' }
      ],
      cloze: 'What a lovely day'
    },
    {
      id: 'LEX-nat-inthesummer', form: 'in the summer', type: 'chunk', pattern: 'in the + [ESTAÇÃO]',
      ipa: '/ɪn ðə ˈsʌmə/',
      meaning_en: 'Say when something happens, by season.', meaning_pt: 'no verão',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Estações levam "in": in the summer, in the winter. Meses também levam "in" (in July), mas dias levam "on" (on Saturday) e horas levam "at" (at six).',
      common_errors: ['on the summer', 'in summer time'],
      examples: [
        { en: "In the summer it's like this every day where I'm from.", pt: 'No verão é assim todo dia lá de onde eu venho.' },
        { en: 'It rains a lot in the winter.', pt: 'Chove muito no inverno.' }
      ]
    }
  ],

  recycled: ['LEX-ptx2-itsraining', 'LEX-ptx2-itsnotfar', 'LEX-rel-howsitgoing', 'LEX-day5-areyoufreethis', 'LEX-day2-onthe'],

  grammar: {
    id: 'GRM-weather-it-prepositions',
    name_pt: 'O "it" do tempo e as preposições in / on / at',
    noticing: [
      "[[It's]] freezing compared to yesterday.",
      "[[It's]] supposed to rain [[on]] Saturday.",
      "[[In the]] summer it's like this every day.",
      "It was pouring last night."
    ],
    question: 'Nas frases acima, o que vem antes de todos os verbos de clima? E qual preposição aparece antes de "Saturday" e qual antes de "summer"?',
    rule_pt: 'Todo verbo de clima em inglês precisa do sujeito "it", que não se traduz: It\'s raining. It was pouring. It\'s supposed to snow. Dizer "Is raining" é o erro mais comum de brasileiros neste tema. Para o tempo cronológico, três preposições dividem o trabalho: "in" para períodos longos — in the summer, in July, in 2026; "on" para dias e datas — on Saturday, on 3 May; "at" para horas e alguns pontos fixos — at six, at night, at the weekend no inglês britânico. Uma regra prática: quanto mais curto o período, mais curta a preposição.',
    practice: [
      { stem: '___ freezing today.', answer: "It's", alts: ['It is'], pt: 'Está um gelo hoje.' },
      { stem: "It's supposed to rain ___ Saturday.", answer: 'on', pt: 'É para chover no sábado.' },
      { stem: 'It rains a lot ___ the winter.', answer: 'in', pt: 'Chove muito no inverno.' },
      { stem: 'It was pouring ___ night.', answer: 'last', alts: ['at'], pt: 'Estava chovendo muito ontem à noite.' },
      { stem: '___ a lovely day!', answer: 'What', pt: 'Que dia lindo!' }
    ]
  },

  pronunciation: {
    focus: 'A terminação -ing sem o "g" solto no fim',
    tip_pt: 'Todas as palavras deste módulo terminam em -ing: raining, pouring, freezing, boiling, clearing. O som final é /ŋ/, feito no fundo da boca, e o "g" NÃO se solta depois. O brasileiro tende a produzir "raining-ui" ou "rainin-g". Deixe o ar sair pelo nariz e pare — sem vogal, sem estalo.',
    minimal_pairs: [
      { a: 'raining', b: 'raining-ui', ipa_a: '/ˈreɪnɪŋ/', ipa_b: '/ˈreɪnɪŋɡi/ ✗', pt: 'nada depois do /ŋ/' },
      { a: 'thing', b: 'thin', ipa_a: '/θɪŋ/', ipa_b: '/θɪn/', pt: '/ŋ/ no fundo × /n/ na frente' },
      { a: 'sun', b: 'sung', ipa_a: '/sʌn/', ipa_b: '/sʌŋ/', pt: 'a mesma diferença, outro par' }
    ],
    sentence: "It's raining, it's pouring, and it's freezing — but it's clearing up."
  },

  l1: [
    {
      id: 'L1-weather-no-subject', category: 'pronoun_drop',
      pt_trigger: 'Está chovendo muito.', wrong: 'Is raining a lot.',
      correct_forms: ["It's raining a lot.", "It's pouring."],
      why_pt: 'Em português o verbo de clima não tem sujeito nenhum ("chove", "está chovendo"). Em inglês, a posição do sujeito não pode ficar vazia, e o preenchimento é o "it" sem significado.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-nat-itspouring', 'LEX-nat-itsfreezing']
    },
    {
      id: 'L1-how-is-like', category: 'word_order',
      pt_trigger: 'Como está o tempo?', wrong: 'How is the weather like?',
      correct_forms: ["What's the weather like?", "How's the weather?"],
      why_pt: 'Misturam-se duas perguntas certas: "How\'s the weather?" e "What\'s the weather like?". O "like" só combina com "what", nunca com "how" — e é um dos erros mais persistentes de brasileiros, porque as duas soam plausíveis.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-nat-whatstheweatherlike']
    },
    {
      id: 'L1-season-preposition', category: 'preposition',
      pt_trigger: 'no verão', wrong: 'on the summer',
      correct_forms: ['in the summer', 'in summer'],
      why_pt: 'O português usa "no/na" para tudo — no verão, no sábado, na segunda. O inglês divide entre in, on e at conforme o tamanho do período, e o brasileiro escolhe pelo som, não pela regra.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-nat-inthesummer']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO descreve frio?', options: ["It's freezing.", 'Bit chilly today.', "It's boiling hot.", "It's cold out."], answer: "It's boiling hot.", why: 'Essa descreve calor extremo — é o oposto das outras três.' },
    { prompt: 'Qual NÃO serve para puxar conversa com um desconhecido?', options: ['Bit chilly today, isn\'t it?', 'What a lovely day!', "Lovely weather, isn't it?", 'How much do you earn?'], answer: 'How much do you earn?', why: 'O tempo é o assunto seguro justamente por não ser pessoal. Salário é o extremo oposto.' },
    { prompt: 'Qual preposição NÃO combina com "the summer"?', options: ['in', 'on', 'during', 'over'], answer: 'on', why: 'Estações levam "in": in the summer. "On" é para dias e datas.' }
  ],

  sorting: {
    title: 'Frio, calor ou chuva?',
    bins: [
      { key: 'cold', label: 'Frio' },
      { key: 'hot', label: 'Calor' },
      { key: 'rain', label: 'Chuva e mudança' }
    ],
    tokens: [
      { text: "It's freezing.", bin: 'cold', lexId: 'LEX-nat-itsfreezing' },
      { text: 'Bit chilly today.', bin: 'cold', lexId: 'LEX-nat-bitchilly' },
      { text: "It's boiling hot.", bin: 'hot', lexId: 'LEX-nat-itsboilinghot' },
      { text: 'What a lovely day!', bin: 'hot', lexId: 'LEX-nat-whatalovelyday' },
      { text: "It's pouring.", bin: 'rain', lexId: 'LEX-nat-itspouring' },
      { text: "It's supposed to rain.", bin: 'rain', lexId: 'LEX-nat-itssupposedtorain' },
      { text: "It's clearing up.", bin: 'rain', lexId: 'LEX-nat-itsclearingup' },
      { text: 'Take an umbrella.', bin: 'rain', lexId: 'LEX-nat-takeanumbrella' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você quer saber como vai estar o tempo no fim de semana.', must_use: 'LEX-nat-whatstheweatherlike', models: ["What's the weather like at the weekend?", "Do you know what the weather's like tomorrow?"] },
    { scaffold: 'high', situation_pt: 'Está muito frio e você quer comentar com o vizinho no elevador.', must_use: 'LEX-nat-itsfreezing', models: ["It's freezing today, isn't it?", "Morning — it's freezing out there."] },
    { scaffold: 'mid', situation_pt: 'Um amigo vai sair e a previsão é de chuva. Avise e aconselhe.', must_use: 'LEX-nat-takeanumbrella', models: ["It's supposed to rain — take an umbrella.", "Take an umbrella, it was pouring this morning."] },
    { scaffold: 'mid', situation_pt: 'Choveu a manhã toda e agora o sol apareceu. Comente.', must_use: 'LEX-nat-itsclearingup', models: ["Look — it's clearing up.", "It's clearing up, so we can walk after all."] },
    { scaffold: 'low', situation_pt: 'Um colega estrangeiro pergunta como é o clima na sua cidade nas diferentes estações. Responda em duas ou três frases.', must_use: 'LEX-nat-inthesummer', models: ["In the summer it's boiling hot and it rains almost every afternoon. In the winter it's mild — it never really gets cold.", "In the summer it's lovely, but in the winter it's chilly and it pours for weeks."] },
    { scaffold: 'low', situation_pt: 'Você está numa fila com um desconhecido num dia lindo. Puxe conversa e mantenha-a viva por mais uma frase.', must_use: 'LEX-nat-whatalovelyday', models: ["What a lovely day! It's supposed to stay like this all week, apparently.", "What a lovely day — it was pouring yesterday, wasn't it?"] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Bit chilly today, isn't it? It's freezing compared to yesterday, and it was boiling hot on Monday. It's supposed to rain on Saturday, so I'll take an umbrella. It was pouring last night — did you hear it? But look, it's clearing up now. What a lovely day it turned into.",
    translation_pt: 'Meio friozinho hoje, né? Está um gelo comparado a ontem, e estava um calor infernal na segunda. É para chover no sábado, então vou levar um guarda-chuva. Estava caindo o mundo ontem à noite — você ouviu? Mas olha, está abrindo agora. Que dia lindo ficou.',
    tips_pt: 'Este trecho inteiro é uma conversa de elevador plausível. Repare que cada frase começa com "It\'s" ou "It was" — mantenha a redução, mas nunca apague o sujeito. E cuide dos finais em -ing: pouring, clearing, sem vogal depois.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se descrevendo o clima da sua cidade nas quatro estações para alguém que nunca esteve no Brasil, e termine dizendo qual é a sua época preferida e por quê.',
    prompt_en: 'Describe the weather where you live across the seasons, and say which is your favourite.',
    goal: 'Falar 45 segundos sem omitir o "it" e usando in/on corretamente.',
    min_length: 45,
    required_items: ['LEX-nat-inthesummer', 'LEX-nat-itsboilinghot', 'LEX-nat-itspouring', 'LEX-nat-itsfreezing'],
    model_answers: [
      "Where I live, the seasons aren't very different. In the summer it's boiling hot — thirty-five degrees some days — and it pours almost every afternoon for an hour. In the winter it never really gets cold; people say it's freezing at eighteen degrees, which always makes visitors laugh. My favourite is probably the end of winter. It's chilly in the morning, it clears up by ten, and you can walk everywhere without an umbrella."
    ]
  },

  resources: [
    {
      title: 'BBC Weather — forecast videos', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/weather',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: false,
      why_pt: 'Previsão real, com o vocabulário deste módulo repetido diariamente e apoio visual do mapa — dá para entender bem antes de entender tudo.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English: What Are You Doing?', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Diálogos curtos de nível A1 cheios de "it\'s" + adjetivo, que é a estrutura central deste módulo, com transcrição para conferir cada frase.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata. Notícias sobre tempestades e ondas de calor aparecem toda semana e reaproveitam exatamente este vocabulário.'
    }
  ]
});
