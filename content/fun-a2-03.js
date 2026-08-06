/* FUN-A2-03 · Making Requests and Complaints Politely (A2) — FUN, espinha dorsal */
Content.register({
  id: 'FUN-A2-03',
  minutes: 18, difficulty: 3,

  objectives: [
    { en: 'I can ask for something without sounding demanding.', pt: 'Consigo pedir algo sem soar exigente.', skill: 'speaking_interaction' },
    { en: 'I can complain and still get what I want.', pt: 'Consigo reclamar e ainda assim conseguir o que quero.', skill: 'speaking_interaction' },
    { en: 'I can hear the difference between a soft and a hard request.', pt: 'Consigo ouvir a diferença entre um pedido suave e um duro.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Sua comida veio fria. Em português você diria "essa comida está fria". Qual seria a versão em inglês que NÃO soa agressiva?',
    prompt_en: 'Your food arrived cold. What do you say?',
    options: ['This food is cold.', "Sorry, I think this is a bit cold.", 'I want another one.', 'This is unacceptable.']
  },

  audio: {
    accent: 'BrE', wpm: 130,
    lines: [
      { speaker: 'Guest', text: "Excuse me, sorry to bother you — would you mind having a look at this?" },
      { speaker: 'Staff', text: 'Of course. What seems to be the problem?' },
      { speaker: 'Guest', text: "I'm afraid the heating isn't working. The room's a bit cold." },
      { speaker: 'Staff', text: "Oh, I'm so sorry about that. Let me check with maintenance." },
      { speaker: 'Guest', text: "Thanks. I don't want to make a fuss, but I couldn't really sleep last night." },
      { speaker: 'Staff', text: 'No, I completely understand. That\'s not acceptable.' },
      { speaker: 'Guest', text: "Would it be possible to move to another room, if there's one free?" },
      { speaker: 'Staff', text: 'Let me see what I can do. Could you give me five minutes?' },
      { speaker: 'Guest', text: 'Of course, no rush. Thanks for sorting it out.' }
    ]
  },

  text: {
    genre: 'article', title: 'Why the polite version is longer', coverage: 95,
    body: [
      'English speakers say a great deal to ask for very little. "Give me a pen" becomes "Sorry, [[would you mind]] lending me a pen?" — three extra words that do not add meaning. They add distance.',
      'This is not decoration. In English, the length of a request is a rough measure of how much you are imposing. A small favour gets a short form. A large one gets a long one. Ask for something big with a short form and you sound entitled; ask for something tiny with a very long form and you sound anxious or sarcastic.',
      'Complaints work the same way, with one addition: you separate the problem from the person. "[[I\'m afraid]] the heating isn\'t working" describes a fact. "You didn\'t fix the heating" accuses someone. The first gets it fixed faster.',
      'The phrase [[I don\'t want to make a fuss, but…]] is a good example of what English does here. It admits the complaint is coming, apologises for it in advance, and then delivers it anyway. Portuguese rarely needs this layer — which is exactly why Brazilian learners sound blunt in English without ever intending to.',
      'One last piece: the closing. [[Thanks for sorting it out]] said before the problem is solved is not naive. It is a way of assuming good faith, and it makes the other person want to help.'
    ],
    glossary: [
      { word: 'imposing', en: 'asking someone to do something that costs them effort', pt: 'incomodar, dar trabalho' },
      { word: 'entitled', en: 'acting as if you deserve special treatment', pt: 'metido a dono da razão' },
      { word: 'blunt', en: 'direct in a way that can seem rude', pt: 'seco, direto demais' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the length of a request signal in English?',
      options: [
        { text: 'How much you are imposing on the other person.', correct: true },
        { text: 'How educated the speaker is.', correct: false },
        { text: 'How urgent the situation is.', correct: false }
      ], answer: 'How much you are imposing.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the key move when complaining?',
      options: [
        { text: 'Separating the problem from the person.', correct: true },
        { text: 'Raising your voice.', correct: false },
        { text: 'Naming who is responsible.', correct: false }
      ], answer: 'Separating the problem from the person.', evidence: 'you separate the problem from the person'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why do Brazilian learners "sound blunt without intending to"?',
      options: [
        { text: 'Because Portuguese does not require the same mitigating layer.', correct: true },
        { text: 'Because they speak too loudly.', correct: false },
        { text: 'Because they do not know enough vocabulary.', correct: false }
      ], answer: 'Because Portuguese does not require the same mitigating layer.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How does the writer view "Thanks for sorting it out" said in advance?',
      options: [
        { text: 'As a smart way of assuming good faith.', correct: true },
        { text: 'As naive and risky.', correct: false },
        { text: 'As too formal for most situations.', correct: false }
      ], answer: 'As a smart way of assuming good faith.', evidence: 'It is not naive.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text says a very long form is always safer.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'ask for something tiny with a very long form and you sound anxious or sarcastic'
    }
  ],

  items: [
    {
      id: 'LEX-fun2-wouldyoumind', form: 'Would you mind', type: 'chunk', ipa: '/wʊd juː ˈmaɪnd/',
      meaning_en: 'A soft way to ask someone to do something.', meaning_pt: 'Você se importaria de…?',
      pattern: 'Would you mind + [VERBO -ING]?', register: 'formal', freq: 'high', functions: ['requesting'],
      usage_note: 'Depois de "mind" vem sempre o verbo em -ing, nunca o infinitivo. E atenção: a resposta positiva é "No, not at all" — "no" quer dizer sim.',
      common_errors: ['Would you mind to help me?', 'Do you mind to open the window?'],
      examples: [
        { en: 'Would you mind having a look at this?', pt: 'Você se importaria de dar uma olhada nisso?' },
        { en: 'Would you mind closing the window?', pt: 'Você se importaria de fechar a janela?' }
      ],
      collocation: { a: 'Would you mind', b: 'closing the window?' }
    },
    {
      id: 'LEX-fun2-imafraid', form: "I'm afraid", type: 'discourse_marker', ipa: '/aɪm əˈfreɪd/',
      meaning_en: 'A polite cushion before bad news or a complaint.',
      meaning_pt: 'Infelizmente… / Receio que…', register: 'neutral', freq: 'high', functions: ['complaining', 'refusing'],
      pattern: "I'm afraid + [ORAÇÃO]",
      usage_note: 'Não tem relação com medo. É um amortecedor de polidez. Em português a gente vai direto ao ponto; em inglês, ir direto num contexto de serviço soa agressivo.',
      common_errors: ['I have fear that', 'I am afraid of the heating is broken'],
      examples: [
        { en: "I'm afraid the heating isn't working.", pt: 'Infelizmente o aquecimento não está funcionando.' },
        { en: "I'm afraid I can't make it tomorrow.", pt: 'Infelizmente não vou conseguir ir amanhã.' }
      ]
    },
    {
      id: 'LEX-fun2-sorrytobother', form: 'Sorry to bother you', type: 'chunk', ipa: '/ˈsɒri tə ˈbɒðə juː/',
      meaning_en: 'Open an interruption politely.', meaning_pt: 'Desculpa incomodar.',
      register: 'neutral', freq: 'high', functions: ['getting_attention'],
      usage_note: 'Abre praticamente qualquer pedido a um desconhecido ou a alguém ocupado. Custa dois segundos e muda o tom da interação inteira.',
      examples: [
        { en: 'Sorry to bother you — could I ask you something?', pt: 'Desculpa incomodar — posso te perguntar uma coisa?' },
        { en: 'Sorry to bother you at this hour.', pt: 'Desculpa incomodar a essa hora.' }
      ]
    },
    {
      id: 'LEX-fun2-wouldbepossible', form: 'Would it be possible to', type: 'chunk', ipa: '/wʊd ɪt biː ˈpɒsəbl tuː/',
      meaning_en: 'A formal, very soft request.', meaning_pt: 'Seria possível…?',
      pattern: 'Would it be possible to + [VERBO BASE]?', register: 'formal', freq: 'high', functions: ['requesting'],
      usage_note: 'Para pedidos que dão trabalho de verdade: trocar de quarto, adiar prazo, pedir exceção. Para pedir sal na mesa seria exagero.',
      common_errors: ['Would be possible to change?', 'Is possible to change the room?'],
      examples: [
        { en: 'Would it be possible to move to another room?', pt: 'Seria possível mudar para outro quarto?' },
        { en: 'Would it be possible to reschedule the meeting?', pt: 'Seria possível remarcar a reunião?' }
      ]
    },
    {
      id: 'LEX-fun2-abit', form: 'a bit', type: 'chunk', ipa: '/ə ˈbɪt/',
      meaning_en: 'Slightly — used to soften a criticism.', meaning_pt: 'um pouco',
      register: 'informal', freq: 'high', functions: ['hedging'],
      pattern: 'a bit + [ADJETIVO]',
      usage_note: 'É um mitigador, não uma medida. "The room\'s a bit cold" muitas vezes significa que está gelado. Britânicos usam isso o tempo todo.',
      examples: [
        { en: "The room's a bit cold.", pt: 'O quarto está um pouco frio.' },
        { en: "This is a bit expensive, isn't it?", pt: 'Está um pouco caro, não está?' }
      ]
    },
    {
      id: 'LEX-fun2-makeafuss', form: "I don't want to make a fuss, but", type: 'chunk', ipa: '/aɪ dəʊnt wɒnt tə ˌmeɪk ə ˈfʌs bət/',
      meaning_en: 'Signal that a complaint is coming and that you are being reasonable.',
      meaning_pt: 'Não quero fazer drama, mas…', register: 'informal', freq: 'mid', functions: ['complaining'],
      usage_note: 'Faz três coisas de uma vez: avisa que vem reclamação, se desculpa por ela e a entrega mesmo assim.',
      examples: [
        { en: "I don't want to make a fuss, but I couldn't sleep last night.", pt: 'Não quero fazer drama, mas eu não consegui dormir ontem.' },
        { en: "I don't want to make a fuss, but this isn't what I ordered.", pt: 'Não quero fazer drama, mas não foi isso que eu pedi.' }
      ],
      collocation: { a: 'make', b: 'a fuss' }
    },
    {
      id: 'LEX-fun2-whatseemstobe', form: 'What seems to be the problem?', type: 'chunk', ipa: '/wɒt ˈsiːmz tə biː ðə ˈprɒbləm/',
      meaning_en: 'How staff ask what is wrong, softly.', meaning_pt: 'Qual parece ser o problema?',
      register: 'formal', freq: 'high',
      usage_note: 'Você reconhece, não produz. O "seems" tira a acusação da pergunta — ninguém está sendo culpado ainda.',
      examples: [
        { en: 'Of course. What seems to be the problem?', pt: 'Claro. Qual parece ser o problema?' }
      ]
    },
    {
      id: 'LEX-fun2-letmesee', form: 'Let me see what I can do', type: 'chunk', ipa: '/let miː ˈsiː wɒt aɪ kən ˈduː/',
      meaning_en: 'Promise effort without promising a result.',
      meaning_pt: 'Vou ver o que consigo fazer.', register: 'neutral', freq: 'high', functions: ['hedging'],
      usage_note: 'Útil dos dois lados do balcão: você também vai precisar disso quando não puder garantir nada.',
      examples: [
        { en: 'Let me see what I can do.', pt: 'Vou ver o que consigo fazer.' },
        { en: "I can't promise, but let me see what I can do.", pt: 'Não posso prometer, mas vou ver o que consigo.' }
      ]
    },
    {
      id: 'LEX-fun2-norush', form: 'No rush', type: 'chunk', ipa: '/ˌnəʊ ˈrʌʃ/',
      meaning_en: 'There is no hurry — take your time.', meaning_pt: 'Sem pressa.',
      register: 'informal', freq: 'high', functions: ['reassuring'],
      usage_note: 'Reduz a tensão imediatamente depois de um pedido. Sinaliza que você é razoável.',
      examples: [
        { en: 'Of course, no rush.', pt: 'Claro, sem pressa.' },
        { en: 'Take your time, no rush.', pt: 'Pode levar o tempo que precisar, sem pressa.' }
      ]
    },
    {
      id: 'LEX-fun2-sortitout', form: 'sort it out', type: 'phrasal_verb', ipa: '/ˌsɔːt ɪt ˈaʊt/',
      meaning_en: 'Solve a problem or organise a mess.', meaning_pt: 'resolver, dar um jeito',
      register: 'informal', freq: 'high', variety: 'BrE',
      pattern: 'sort + [OBJETO] + out',
      usage_note: 'Muito britânico e muito frequente. O objeto vai no meio quando é pronome: "sort it out", nunca "sort out it".',
      common_errors: ['sort out it', 'solve it out'],
      examples: [
        { en: 'Thanks for sorting it out.', pt: 'Obrigado por resolver isso.' },
        { en: "Don't worry, we'll sort it out.", pt: 'Não se preocupe, a gente resolve.' }
      ]
    }
  ],

  recycled: ['LEX-foo-idlike', 'LEX-foo-couldihave', 'LEX-p0-excuseme', 'LEX-fun-isthatright', 'LEX-rel-noworries'],

  grammar: {
    id: 'GRM-modals-polite-requests',
    name_pt: 'A escada da polidez: do direto ao muito indireto',
    noticing: [
      "[[Can you]] open the window?",
      "[[Could you]] open the window, please?",
      "[[Would you mind]] opening the window?",
      "[[Would it be possible to]] open the window?"
    ],
    question: 'As quatro pedem a mesma coisa. O que muda de uma para a outra — e por que existiriam quatro versões se todas funcionam?',
    rule_pt: 'Inglês tem uma escada de polidez, e cada degrau corresponde a um tamanho de favor. "Can you" é para favores triviais entre pessoas próximas. "Could you" é o padrão neutro seguro. "Would you mind + -ing" já é claramente educado. "Would it be possible to" é para pedidos que dão trabalho real. Errar o degrau para baixo soa exigente; errar muito para cima soa sarcástico. Na dúvida com um desconhecido, use "Could you" e acrescente "please" — funciona em 90% das situações.',
    practice: [
      { stem: "Would you mind ___ the door?", answer: 'closing', alts: ['shutting'], pt: 'Você se importaria de fechar a porta?' },
      { stem: "___ it be possible to change my seat?", answer: 'Would', pt: 'Seria possível trocar meu assento?' },
      { stem: "___ afraid this isn't what I ordered.", answer: "I'm", alts: ['I am'], pt: 'Infelizmente não foi isso que eu pedi.' },
      { stem: "The room's ___ bit cold.", answer: 'a', pt: 'O quarto está um pouco frio.' }
    ]
  },

  pronunciation: {
    focus: 'A entonação que separa pedido de exigência',
    tip_pt: 'Em inglês, o pedido educado sobe levemente no fim e a voz fica mais leve. A mesma frase dita em tom plano e descendente vira ordem. Brasileiros tendem a usar tom plano — em português a educação já está nas palavras, então a voz não precisa trabalhar.',
    minimal_pairs: [
      { a: 'Could you help me? ↗', b: 'Could you help me. ↘', ipa_a: 'pedido', ipa_b: 'exigência', pt: 'a entonação carrega a polidez' },
      { a: "I'm afraid ↘ (suave)", b: "I'm AFRAID ↗ (enfático)", ipa_a: 'amortecedor', ipa_b: 'soa irritado', pt: 'não enfatize o afraid' }
    ],
    sentence: "Sorry to bother you — would you mind having a look at this?"
  },

  l1: [
    {
      id: 'L1-i-want-directness', category: 'pragmatic',
      pt_trigger: 'Eu quero outro quarto. / Tem um problema aqui.', wrong: 'I want another room. There is a problem here.',
      correct_forms: ["I'm afraid there's a problem with the room — would it be possible to move to another one?", "Sorry to bother you, but the heating isn't working."],
      why_pt: 'O português brasileiro admite pedidos diretos em contexto de serviço sem soar rude. O inglês exige mitigação. Este é um erro pragmático, não gramatical — por isso passa despercebido e fossiliza.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-fun2-imafraid', 'LEX-fun2-wouldbepossible']
    },
    {
      id: 'L1-mind-infinitive', category: 'morphology',
      pt_trigger: 'Você se importaria de abrir a janela?', wrong: 'Would you mind to open the window?',
      correct_forms: ['Would you mind opening the window?'],
      why_pt: 'Depois de "mind" o verbo vai em -ing, sempre. O português usa "de + infinitivo" e o aluno transfere a estrutura.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-fun2-wouldyoumind']
    },
    {
      id: 'L1-sort-out-it', category: 'word_order',
      pt_trigger: 'Vamos resolver isso.', wrong: "We'll sort out it.",
      correct_forms: ["We'll sort it out."],
      why_pt: 'Em phrasal verbs separáveis, o pronome objeto vai obrigatoriamente no meio. Com substantivo, pode ir nos dois lugares: "sort out the problem" ou "sort the problem out".',
      severity: 'sounds_foreign', related: ['LEX-fun2-sortitout']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual pedido é forte demais para um favor pequeno entre colegas?', options: ['Can you pass me that?', 'Could you pass me that?', 'Would it be possible for you to pass me that?', 'Pass me that, please.'], answer: 'Would it be possible for you to pass me that?', why: 'Degrau alto demais para um favor mínimo — soa sarcástico ou ansioso.' },
    { prompt: 'Qual NÃO é um amortecedor de polidez?', options: ["I'm afraid", 'Sorry to bother you', 'a bit', 'This is unacceptable'], answer: 'This is unacceptable', why: 'É escalada, não mitigação — reserve para quando a mitigação já falhou duas vezes.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Peça ao seu colega para fechar a janela, de forma educada.', must_use: 'LEX-fun2-wouldyoumind', models: ['Would you mind closing the window?', 'Would you mind shutting the window? It\'s a bit cold.'] },
    { scaffold: 'high', situation_pt: 'O wi-fi do hotel não funciona. Avise a recepção sem acusar ninguém.', must_use: 'LEX-fun2-imafraid', models: ["I'm afraid the wi-fi isn't working in my room.", "Sorry, I'm afraid the wi-fi isn't working."] },
    { scaffold: 'mid', situation_pt: 'Você quer trocar de quarto. É um pedido que dá trabalho — escolha o degrau certo da escada.', must_use: 'LEX-fun2-wouldbepossible', models: ['Would it be possible to move to another room?', 'Would it be possible to change rooms, if there\'s one free?'] },
    { scaffold: 'mid', situation_pt: 'Você vai reclamar de barulho no quarto ao lado, mas quer parecer razoável.', must_use: 'LEX-fun2-makeafuss', models: ["I don't want to make a fuss, but the room next door was very loud last night.", "I don't want to make a fuss, but I couldn't really sleep."] },
    { scaffold: 'low', situation_pt: 'Você pediu um prato sem cebola e veio com cebola. Reclame de forma que o garçom queira te ajudar.', must_use: 'LEX-fun2-imafraid', models: ["Sorry to bother you — I'm afraid there's been a mistake. I asked for it without onion. Would it be possible to change it?", "I'm afraid this has onion in it — I did ask for it without. Sorry to be a pain."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Excuse me, sorry to bother you — would you mind having a look at this? I'm afraid the heating isn't working. The room's a bit cold. I don't want to make a fuss, but I couldn't really sleep last night. Would it be possible to move to another room? Of course, no rush. Thanks for sorting it out.",
    translation_pt: 'Com licença, desculpa incomodar — você se importaria de dar uma olhada nisso? Infelizmente o aquecimento não está funcionando. O quarto está um pouco frio. Não quero fazer drama, mas não consegui dormir direito ontem. Seria possível mudar para outro quarto? Claro, sem pressa. Obrigado por resolver isso.',
    tips_pt: 'Repare como a voz fica leve e sobe no fim dos pedidos. Copie a melodia antes de copiar os sons — é a melodia que carrega a educação aqui.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem de 80 palavras para a recepção do hotel: o ar-condicionado não funciona, você não dormiu, e você gostaria de trocar de quarto. Reclame de forma que a pessoa QUEIRA te ajudar.',
    prompt_en: 'Write a polite complaint to hotel reception.',
    goal: 'Uma reclamação que resolve o problema sem criar um inimigo.',
    min_length: 80,
    required_items: ['LEX-fun2-imafraid', 'LEX-fun2-wouldbepossible', 'LEX-fun2-makeafuss'],
    model_answers: [
      "Hello,\n\nSorry to bother you. I'm afraid the air conditioning in room 302 isn't working — the room got very warm overnight and I couldn't really sleep. I don't want to make a fuss, but it's been like this since I arrived.\n\nWould it be possible to move to another room, if you have one free? If not, could someone have a look at the unit today?\n\nNo rush, and thanks in advance for sorting it out.\n\nBest,\nAndré",
      "Hi,\n\nI'm afraid I've had a problem with the air conditioning in 302 — it doesn't seem to be working at all. I don't want to make a fuss, but I didn't sleep much last night.\n\nWould it be possible to change rooms? I'd really appreciate it. Thanks for sorting it out.\n\nAndré"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English: complaining', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Formato de 6 minutos com transcrição e vocabulário destacado. O inglês britânico é onde a mitigação é mais forte — ouvir nativos fazendo isso é mais eficaz que qualquer explicação.'
    },
    {
      title: 'VOA — Everyday Grammar: polite requests with modals', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'A mesma escada de polidez em inglês americano, que é ligeiramente mais direto que o britânico. Comparar as duas variedades esclarece o que é regra e o que é cultura.'
    },
    {
      title: 'Superstore — qualquer episódio (clientes reclamando no balcão)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Superstore_(TV_series)',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Sitcom passada dentro de uma loja: pedidos, reclamações e atendimento ao cliente em quase toda cena. Assista com legendas em inglês.'
    },
    {
      title: 'BBC 6 Minute English (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Dois falantes alternados, mas cada um limpo e isolável — corte por falante e repita só as falas de um deles por vez.'
    }
  ]
});
