/* PTX-A1-01 · "I have 25 years": Age, Hunger, Cold (A1) — Contrast Lab */
Content.register({
  id: 'PTX-A1-01',
  minutes: 11, difficulty: 1,

  objectives: [
    { en: 'I can talk about my age, hunger, thirst and temperature correctly.', pt: 'Consigo falar de idade, fome, sede e temperatura sem erro.', skill: 'speaking_production' },
    { en: 'I can spot the "have" trap when I hear it in my own speech.', pt: 'Consigo perceber a armadilha do "have" na minha própria fala.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Traduza mentalmente antes de continuar: "Eu tenho 25 anos e estou com fome."',
    prompt_en: 'Translate in your head: "Eu tenho 25 anos e estou com fome."'
  },

  audio: {
    accent: 'AmE', wpm: 115,
    lines: [
      { speaker: 'Ana', text: "How old are you?" },
      { speaker: 'You', text: "I'm twenty-five.", me: true },
      { speaker: 'Ana', text: 'Really? I thought you were older. Are you hungry?' },
      { speaker: 'You', text: "I'm starving, actually. And I'm really thirsty.", me: true },
      { speaker: 'Ana', text: 'Same here. Are you cold? You look cold.' },
      { speaker: 'You', text: "I'm freezing. This place is freezing.", me: true },
      { speaker: 'Ana', text: "Let's go somewhere warm. I'm scared you'll get sick." },
      { speaker: 'You', text: "I'm fine, don't worry. But yes — let's go. I'm in a hurry anyway.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The verb that changes sides', coverage: 97,
    body: [
      'Portuguese says "ter" where English says "be". That is the whole rule, and it costs Brazilian learners more errors than any other single thing at A1.',
      '"Tenho 25 anos" becomes [[I\'m 25]] — not "I have 25 years". "Estou com fome" becomes [[I\'m hungry]] — not "I have hunger". Cold, hot, thirsty, scared, sleepy, right, wrong: all of them take "be" in English.',
      'The reason is that English treats these as states of the person, not as possessions. You do not own hunger; you are in a hungry state. Portuguese treats the same things as something you carry.',
      'There is one important exception, and it is worth knowing: pain. English does say "I have a headache" and "I have a cold". Those are things you {{catch}} or carry, so "have" survives there.',
      'Once you notice this pattern, it stops being twenty separate errors and becomes one.'
    ],
    glossary: [
      { word: 'catch', en: 'get an illness from somewhere', pt: 'pegar (uma doença)' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the single rule the text describes?',
      options: [
        { text: 'Portuguese "ter" often becomes English "be".', correct: true },
        { text: 'English has no verb "to have".', correct: false },
        { text: 'Age is always expressed with numbers.', correct: false }
      ], answer: 'Portuguese "ter" often becomes English "be".'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the exception mentioned?',
      options: [
        { text: 'Pain and illness keep "have".', correct: true },
        { text: 'Age keeps "have".', correct: false },
        { text: 'Cold keeps "have".', correct: false }
      ], answer: 'Pain and illness keep "have".', evidence: 'English does say "I have a headache".'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say the error "becomes one" instead of twenty?',
      options: [
        { text: 'Because all these errors come from the same underlying pattern.', correct: true },
        { text: 'Because there is only one word to memorize.', correct: false },
        { text: 'Because Brazilians only make one mistake.', correct: false }
      ], answer: 'Because all these errors come from the same underlying pattern.'
    }
  ],

  items: [
    {
      id: 'LEX-ptx-imtwentyfive', form: "I'm twenty-five", type: 'grammar_pattern', ipa: '/aɪm ˌtwenti ˈfaɪv/',
      meaning_en: 'State your age with "be", not "have".', meaning_pt: 'Eu tenho 25 anos.',
      pattern: "I'm + [NÚMERO] (+ years old)", register: 'neutral', freq: 'high',
      usage_note: '"years old" é opcional e menos usado na fala do que se imagina. "I\'m 25" basta.',
      common_errors: ['I have 25 years', 'I have 25 years old'],
      accept: ["I'm 25", 'I am twenty-five', 'I am 25'],
      examples: [
        { en: "I'm twenty-five.", pt: 'Eu tenho 25 anos.' },
        { en: "She's thirty-two years old.", pt: 'Ela tem 32 anos.' }
      ]
    },
    {
      id: 'LEX-ptx-howoldareyou', form: 'How old are you?', type: 'chunk', ipa: '/ˌhaʊ ˈəʊld ə juː/',
      meaning_en: 'Ask someone\'s age.', meaning_pt: 'Quantos anos você tem?',
      register: 'neutral', freq: 'high',
      usage_note: 'Literalmente "quão velho você é". Perguntar idade é socialmente delicado em muitos contextos anglófonos — cuidado.',
      common_errors: ['How many years do you have?', 'How much age you have?'],
      examples: [
        { en: 'How old are you?', pt: 'Quantos anos você tem?' },
        { en: 'How old is your daughter?', pt: 'Quantos anos tem sua filha?' }
      ]
    },
    {
      id: 'LEX-ptx-imhungry', form: "I'm hungry", type: 'grammar_pattern', ipa: '/aɪm ˈhʌŋɡri/',
      meaning_en: 'Say you need to eat.', meaning_pt: 'Estou com fome.',
      register: 'neutral', freq: 'high',
      usage_note: 'Nunca "I have hunger". Para intensificar, use "I\'m starving" — hiperbólico e muito comum.',
      common_errors: ['I have hunger', 'I am with hunger'],
      examples: [
        { en: "I'm hungry — let's get something to eat.", pt: 'Estou com fome — vamos comer alguma coisa.' },
        { en: "I'm starving, actually.", pt: 'Estou morrendo de fome, na verdade.' }
      ]
    },
    {
      id: 'LEX-ptx-imthirsty', form: "I'm thirsty", type: 'grammar_pattern', ipa: '/aɪm ˈθɜːsti/',
      meaning_en: 'Say you need to drink.', meaning_pt: 'Estou com sede.',
      register: 'neutral', freq: 'high',
      usage_note: 'Começa com /θ/ — o mesmo som de "think". Se sair "tirsty", vira outra coisa.',
      common_errors: ['I have thirst', 'I am with thirst'],
      examples: [
        { en: "I'm thirsty — could I get some water?", pt: 'Estou com sede — poderia me trazer água?' },
        { en: "I'm really thirsty.", pt: 'Estou com muita sede.' },
        { en: 'Are you thirsty?', pt: 'Você está com sede?' }
      ]
    },
    {
      id: 'LEX-ptx-imcold', form: "I'm cold", type: 'grammar_pattern', ipa: '/aɪm ˈkəʊld/',
      meaning_en: 'Say you feel cold.', meaning_pt: 'Estou com frio.',
      register: 'neutral', freq: 'high',
      usage_note: 'Cuidado com a ambiguidade: "I\'m cold" (sinto frio) × "It\'s cold" (o lugar está frio). Para exagerar: "I\'m freezing".',
      common_errors: ['I have cold', 'I am with cold', "I'm with cold"],
      examples: [
        { en: "I'm cold. Can we close the window?", pt: 'Estou com frio. Podemos fechar a janela?' },
        { en: "I'm freezing in here.", pt: 'Estou congelando aqui dentro.' }
      ]
    },
    {
      id: 'LEX-ptx-imscared', form: "I'm scared", type: 'grammar_pattern', ipa: '/aɪm ˈskeəd/',
      meaning_en: 'Say you feel fear.', meaning_pt: 'Estou com medo.',
      pattern: "I'm scared of + [SUBSTANTIVO] / I'm scared + [ORAÇÃO]",
      register: 'informal', freq: 'high',
      usage_note: '"I have fear" existe em inglês literário, mas na fala normal é sempre "I\'m scared" ou "I\'m afraid".',
      common_errors: ['I have fear', 'I have afraid'],
      examples: [
        { en: "I'm scared of flying.", pt: 'Tenho medo de voar.' },
        { en: "I'm scared you'll get sick.", pt: 'Estou com medo de você ficar doente.' }
      ]
    },
    {
      id: 'LEX-ptx-inahurry', form: "I'm in a hurry", type: 'chunk', ipa: '/aɪm ɪn ə ˈhʌri/',
      meaning_en: 'Say you need to be fast.', meaning_pt: 'Estou com pressa.',
      register: 'neutral', freq: 'high',
      usage_note: 'Note o artigo "a" — obrigatório. "I have hurry" não existe.',
      common_errors: ['I have hurry', "I'm in hurry"],
      examples: [
        { en: "Sorry, I'm in a hurry.", pt: 'Desculpa, estou com pressa.' },
        { en: "I'm in a hurry — can we talk later?", pt: 'Estou com pressa — podemos falar depois?' }
      ]
    },
    {
      id: 'LEX-ptx-imright', form: "You're right", type: 'grammar_pattern', ipa: '/jɔː ˈraɪt/',
      meaning_en: 'Agree that someone is correct.', meaning_pt: 'Você tem razão.',
      register: 'neutral', freq: 'high', functions: ['agreeing'],
      usage_note: '"Você tem razão" com "ter" em português; com "be" em inglês. O mesmo vale para "You\'re wrong".',
      common_errors: ['You have reason', 'You have right'],
      examples: [
        { en: "You're right, I hadn't thought of that.", pt: 'Você tem razão, não tinha pensado nisso.' },
        { en: "You're absolutely right.", pt: 'Você tem toda razão.' }
      ]
    },
    {
      id: 'LEX-ptx-haveaheadache', form: 'I have a headache', type: 'chunk', ipa: '/aɪ hæv ə ˈhedeɪk/',
      meaning_en: 'Say you have pain in your head — the exception where "have" survives.',
      meaning_pt: 'Estou com dor de cabeça.', register: 'neutral', freq: 'high',
      usage_note: 'A exceção que confirma a regra: dor e doença usam "have". "I have a cold", "I have a fever", "I have a stomachache".',
      common_errors: ["I'm with headache", 'I am headache'],
      examples: [
        { en: 'I have a headache — I need to lie down.', pt: 'Estou com dor de cabeça — preciso deitar.' },
        { en: 'She has a cold.', pt: 'Ela está resfriada.' }
      ],
      collocation: { a: 'have', b: 'a headache' }
    },
    {
      id: 'LEX-ptx-samehere', form: 'Same here', type: 'chunk', ipa: '/ˌseɪm ˈhɪə/',
      meaning_en: 'Me too — for a state or opinion.', meaning_pt: 'Comigo também. / Idem.',
      register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Funciona depois de frases positivas E negativas, o que é uma vantagem prática sobre "Me too" / "Me neither".',
      examples: [
        { en: "— I'm starving. — Same here.", pt: '— Estou morrendo de fome. — Eu também.' },
        { en: "— I don't like this. — Same here.", pt: '— Não gosto disso. — Nem eu.' }
      ]
    }
  ],

  recycled: ['LEX-a1-ima', 'LEX-p0-imfrom', 'LEX-a1-howaboutyou'],

  grammar: {
    id: 'GRM-be-states',
    name_pt: 'Estados: "be" em inglês, "ter/estar com" em português',
    noticing: [
      "[[I'm]] twenty-five.",
      "[[I'm]] starving, actually.",
      "[[I'm]] freezing.",
      "[[You're]] right."
    ],
    question: 'Traduza as quatro para o português. Qual verbo aparece nas suas traduções — e qual aparece nas frases em inglês?',
    rule_pt: 'Inglês usa "be" para estados da pessoa: idade, fome, sede, frio, calor, medo, sono, pressa, razão. Português usa "ter" ou "estar com" nos mesmos casos. Não é uma lista de exceções — é um padrão único que se aplica a dezenas de situações. A exceção são dores e doenças, que mantêm "have": a headache, a cold, a fever. Regra prática: se for um estado passageiro do corpo ou da mente, tente "I\'m" antes de "I have".',
    practice: [
      { stem: "___ twenty-five years old.", answer: "I'm", alts: ['I am'], pt: 'Eu tenho 25 anos.' },
      { stem: "Are you ___? Let's eat.", answer: 'hungry', pt: 'Você está com fome? Vamos comer.' },
      { stem: "I ___ a headache.", answer: 'have', pt: 'Estou com dor de cabeça.' },
      { stem: "You ___ right — I was wrong.", answer: 'are', alts: ["'re"], pt: 'Você tem razão — eu estava errado.' }
    ]
  },

  pronunciation: {
    focus: 'A contração "I\'m" não é opcional na fala',
    tip_pt: 'Nativos quase nunca dizem "I am" na fala corrente. Dizem /aɪm/, uma sílaba. Falar "I am hungry" separado soa a robô ou a ênfase forte.',
    minimal_pairs: [
      { a: "I'm hungry", b: 'I am hungry', ipa_a: '/aɪm ˈhʌŋɡri/', ipa_b: '/aɪ ˈæm ˈhʌŋɡri/', pt: 'a segunda só se você quiser enfatizar' },
      { a: "You're right", b: 'You are right', ipa_a: '/jɔː ˈraɪt/', ipa_b: '/juː ɑː ˈraɪt/', pt: 'contração é o padrão' }
    ],
    sentence: "I'm twenty-five, I'm hungry, and I'm in a hurry."
  },

  l1: [
    {
      id: 'L1-age-with-have', category: 'tense_aspect',
      pt_trigger: 'Eu tenho 25 anos.', wrong: 'I have 25 years.',
      correct_forms: ["I'm 25.", "I'm 25 years old."],
      why_pt: 'Português trata idade como posse; inglês trata como estado. É o erro número 1 de iniciantes brasileiros e um dos mais fáceis de eliminar de vez.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx-imtwentyfive', 'LEX-ptx-howoldareyou']
    },
    {
      id: 'L1-hunger-with-have', category: 'collocation',
      pt_trigger: 'Estou com fome.', wrong: 'I have hunger.',
      correct_forms: ["I'm hungry.", "I'm starving."],
      why_pt: 'Mesmo padrão: fome, sede, frio, calor, medo, sono e pressa são estados em inglês, não posses.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx-imhungry', 'LEX-ptx-imthirsty']
    },
    {
      id: 'L1-you-have-reason', category: 'collocation',
      pt_trigger: 'Você tem razão.', wrong: 'You have reason.',
      correct_forms: ["You're right.", "That's a good point."],
      why_pt: '"Reason" em inglês é "motivo", não "razão" no sentido de estar certo. A frase inteira muda de verbo e de substantivo.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx-imright']
    },
    {
      id: 'L1-cold-ambiguity', category: 'collocation',
      pt_trigger: 'Está frio aqui.', wrong: "I'm cold here (querendo dizer que o LUGAR está frio).",
      correct_forms: ["It's cold in here.", "I'm cold." ],
      why_pt: 'Inglês separa o estado da pessoa ("I\'m cold") do estado do ambiente ("It\'s cold"). Português usa "está frio" para os dois.',
      severity: 'sounds_foreign', related: ['LEX-ptx-imcold']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas usa "have" corretamente em inglês?', options: ['I have 25 years', 'I have hunger', 'I have a headache', 'I have cold'], answer: 'I have a headache', why: 'Dor e doença são a exceção: mantêm "have". Todas as outras precisam de "be".' },
    { prompt: 'Qual não é um estado que usa "be" em inglês?', options: ['hungry', 'thirsty', 'scared', 'a fever'], answer: 'a fever', why: '"I have a fever" — doença fica com "have".' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém pergunta sua idade. Responda.', must_use: 'LEX-ptx-imtwentyfive', models: ["I'm twenty-five.", "I'm 25 years old."] },
    { scaffold: 'high', situation_pt: 'Você não come há oito horas. Diga como está.', must_use: 'LEX-ptx-imhungry', models: ["I'm really hungry.", "I'm starving."] },
    { scaffold: 'mid', situation_pt: 'Um amigo diz algo com que você concorda totalmente. Reconheça que ele está certo.', must_use: 'LEX-ptx-imright', models: ["You're right.", "You're absolutely right — I hadn't thought of that."] },
    { scaffold: 'mid', situation_pt: 'Você precisa sair rápido e alguém quer conversar.', must_use: 'LEX-ptx-inahurry', models: ["Sorry, I'm in a hurry — can we talk later?", "I'm in a hurry right now, sorry."] },
    { scaffold: 'low', situation_pt: 'Descreva o seu estado agora em três frases: idade, como está o corpo e como está o ambiente. Cuidado com o verbo de cada uma.', must_use: 'LEX-ptx-imcold', models: ["I'm thirty. I'm cold and a bit tired. It's cold in this room too.", "I'm 25, I'm hungry, and I'm cold — it's freezing in here."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "How old are you? I'm twenty-five. Are you hungry? I'm starving, actually. And I'm really thirsty. Are you cold? I'm freezing. I'm in a hurry anyway. You're right — let's go.",
    translation_pt: 'Quantos anos você tem? Tenho 25. Está com fome? Estou morrendo de fome, na verdade. E estou com muita sede. Está com frio? Estou congelando. Estou com pressa de qualquer jeito. Você tem razão — vamos.',
    tips_pt: 'Repare que "I\'m" sai colado, como uma sílaba só. Repita rápido, várias vezes: é a repetição em velocidade que apaga o "I have" da sua boca.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva 5 frases sobre você agora: idade, fome, sede, temperatura e pressa. Depois releia caçando qualquer "have" que não devia estar ali.',
    prompt_en: 'Write five sentences about your current state.',
    goal: 'Cinco frases sem nenhum "have" indevido.',
    min_length: 35,
    required_items: ['LEX-ptx-imtwentyfive', 'LEX-ptx-imhungry', 'LEX-ptx-imcold'],
    model_answers: [
      "I'm thirty-one. I'm hungry because I skipped lunch, and I'm thirsty too. I'm a bit cold — it's freezing in this office. And I'm in a hurry, because I have a meeting in ten minutes.",
      "I'm 25. I'm not hungry yet, but I'm very thirsty. I'm cold, so I'm wearing a jacket. I have a slight headache, but I'm fine."
    ]
  },

  resources: [
    {
      title: 'VOA — Everyday Grammar: the verb "be"', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A1–A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Trata o verbo "be" em contextos variados. Como o erro do "have" é estrutural, reencontrar "be" em muitos contextos diferentes é o que consolida.'
    },
    {
      title: 'Friends — qualquer episódio ("I\'m starving", "I\'m freezing"...)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Fome, frio e idade com "be" aparecem o tempo todo em conversa espontânea — bom teste para ver se o padrão "grudou" fora do módulo.'
    },
    {
      title: 'VOA — Everyday Grammar: the verb "be" (mesma lição, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A1–A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata — repita as frases com "be" até o padrão sair automático, sem traduzir de "ter".'
    }
  ]
});
