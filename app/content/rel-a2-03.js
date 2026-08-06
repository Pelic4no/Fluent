/* REL-A2-03 · Apologizing and Making Excuses (A2) */
Content.register({
  id: 'REL-A2-03',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can apologize at the right intensity for how big the mistake was.', pt: 'Consigo pedir desculpa na intensidade certa para o tamanho do erro.', skill: 'speaking_interaction' },
    { en: 'I can explain what happened without sounding like I am inventing excuses.', pt: 'Consigo explicar o que houve sem parecer que estou inventando desculpa.', skill: 'speaking_interaction' },
    { en: 'I can accept someone else\'s apology naturally.', pt: 'Consigo aceitar o pedido de desculpa de alguém com naturalidade.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você esqueceu de responder a mensagem de um amigo por três dias. O que você escreve quando finalmente responde?',
    prompt_en: 'You forgot to reply to a friend for three days. What do you write when you finally do?'
  },

  audio: {
    accent: 'AmE', wpm: 128,
    lines: [
      { speaker: 'You', text: "Hey, I'm so sorry about yesterday. I completely forgot we were meeting.", me: true },
      { speaker: 'Dani', text: "Oh, don't worry about it. I figured something came up." },
      { speaker: 'You', text: "It totally slipped my mind. I feel awful — you waited, right?", me: true },
      { speaker: 'Dani', text: "Like twenty minutes. It's fine, honestly. I got coffee and answered emails." },
      { speaker: 'You', text: "Still. My bad. Let me make it up to you — coffee's on me next time.", me: true },
      { speaker: 'Dani', text: "Deal. But seriously, it happens to everyone." },
      { speaker: 'You', text: "Thanks for being cool about it. Are you free Thursday?", me: true },
      { speaker: 'Dani', text: "Thursday works. And hey — no hard feelings, okay?" },
      { speaker: 'You', text: "None at all. I'll set three alarms this time.", me: true },
      { speaker: 'Dani', text: "Ha! See you Thursday." }
    ]
  },

  text: {
    genre: 'article', title: 'Sorry Has a Volume Dial', coverage: 95,
    body: [
      'English apologies come in sizes, and using the wrong size is more noticeable than using the wrong word. For something tiny — bumping into someone, mishearing a name — the correct apology is one word: "Sorry." Adding "I am terribly sorry, please forgive me" to a small mistake does not make you sound polite. It makes the situation strange, because the size of the apology tells the listener how big the problem was.',
      'For a real mistake, the volume goes up: "I\'m [[so sorry]]", "[[I feel awful]]", "[[My bad]]" among friends. And here is the part learners skip — English apologies usually name the mistake. Not "sorry for everything", but "sorry I forgot", "sorry I\'m late", "sorry about yesterday". Naming it is what makes the apology sound sincere rather than automatic.',
      'Then comes the explanation, and there is a trap. Brazilians often over-explain, because in Portuguese a long justification shows you care. In English, a long justification shifts the focus from "I did something wrong" to "it was not really my fault" — and it reads as defensive. The safe explanations are short and admit fault: "[[It slipped my mind]]", "[[Something came up]]", "I lost track of time."',
      'Finally, offer repair: "Let me [[make it up to you]]." And when you are on the receiving end, the reply is almost always minimizing, not gracious acceptance. "[[Don\'t worry about it]]", "[[It happens]]", "[[No hard feelings]]." Saying "I accept your apology" is technically correct and sounds cold enough to make things worse.'
    ],
    glossary: [
      { word: 'defensive', en: 'acting like you are protecting yourself from blame', pt: 'na defensiva' },
      { word: 'minimizing', en: 'making something seem smaller or less serious', pt: 'minimizando' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main idea of the text?',
      options: [
        { text: 'The size of an apology must match the size of the mistake.', correct: true },
        { text: 'You should always apologize as much as possible.', correct: false },
        { text: 'Apologies in English are optional.', correct: false }
      ], answer: 'The size of an apology must match the size of the mistake.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What makes an apology sound sincere rather than automatic?',
      options: [
        { text: 'Naming the specific mistake.', correct: true },
        { text: 'Using the longest phrase you know.', correct: false },
        { text: 'Repeating "sorry" several times.', correct: false }
      ], answer: 'Naming the specific mistake.', evidence: 'Naming it is what makes the apology sound sincere rather than automatic.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why is a long explanation risky in English?',
      options: [
        { text: 'It shifts focus to "it was not my fault" and reads as defensive.', correct: true },
        { text: 'It is grammatically difficult.', correct: false },
        { text: 'It takes too much of the listener\'s time.', correct: false }
      ], answer: 'It reads as defensive.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the text say "I accept your apology" can make things worse?',
      options: [
        { text: 'Because English speakers normally minimize instead of formally accepting.', correct: true },
        { text: 'Because it is grammatically incorrect.', correct: false },
        { text: 'Because it is too informal.', correct: false }
      ], answer: 'Because English speakers normally minimize instead.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks a big apology for a small mistake shows good manners.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'It makes the situation strange.'
    }
  ],

  items: [
    {
      id: 'LEX-rel4-mybad', form: 'My bad', type: 'chunk', ipa: '/ˌmaɪ ˈbæd/',
      meaning_en: 'Casual admission of a small mistake — "that was my fault."',
      meaning_pt: 'Foi mal. / Culpa minha.', register: 'informal', freq: 'high', functions: ['apologizing'],
      usage_note: 'Só entre amigos e colegas próximos. Num contexto profissional sério ou com desconhecido, use "Sorry, that was my mistake" — "My bad" ali soa displicente.',
      examples: [
        { en: "Oh, my bad — I grabbed the wrong one.", pt: 'Ah, foi mal — peguei o errado.' },
        { en: "My bad. I'll fix it.", pt: 'Culpa minha. Eu arrumo.' }
      ],
      source: 'Cambridge Dictionary (entrada "my bad").'
    },
    {
      id: 'LEX-rel4-sosorry', form: "I'm so sorry about…", type: 'chunk', ipa: '/aɪm ˌsəʊ ˈsɒri əˈbaʊt/',
      meaning_en: 'A sincere apology that names what went wrong.',
      meaning_pt: 'Sinto muito por…', register: 'neutral', freq: 'high', functions: ['apologizing'],
      pattern: "I'm so sorry about + [SUBSTANTIVO] / I'm so sorry I + [VERBO PASSADO]",
      usage_note: 'O "about" pede substantivo ("about yesterday"); sem ele, vem uma oração ("I\'m so sorry I forgot"). Nomear o erro é o que separa desculpa sincera de desculpa automática.',
      examples: [
        { en: "I'm so sorry about yesterday.", pt: 'Sinto muito por ontem.' },
        { en: "I'm so sorry I missed your call.", pt: 'Sinto muito por ter perdido sua ligação.' }
      ]
    },
    {
      id: 'LEX-rel4-ifeelawful', form: 'I feel awful', type: 'chunk', ipa: '/aɪ fiːl ˈɔːfl/',
      meaning_en: 'Express genuine guilt about what you did.',
      meaning_pt: 'Me sinto péssimo.', register: 'informal', freq: 'high', functions: ['apologizing'],
      usage_note: 'Aumenta o volume da desculpa mostrando emoção, não repetindo "sorry". Reserve para erros que de fato incomodaram alguém — em erro pequeno, soa exagerado.',
      examples: [
        { en: "I feel awful — you waited all that time.", pt: 'Me sinto péssimo — você esperou todo esse tempo.' },
        { en: "I feel awful about missing it.", pt: 'Me sinto péssimo por ter perdido.' }
      ]
    },
    {
      id: 'LEX-rel4-slippedmymind', form: 'It slipped my mind', type: 'chunk', ipa: '/ɪt ˌslɪpt maɪ ˈmaɪnd/',
      meaning_en: 'I forgot — it left my memory without me noticing.',
      meaning_pt: 'Me fugiu da cabeça. / Passou batido.', register: 'neutral', freq: 'high', functions: ['apologizing', 'explaining'],
      usage_note: 'Mais elegante que "I forgot" porque admite a falha sem soar descuidado — sugere acidente, não desinteresse. Sempre no passado.',
      examples: [
        { en: 'Sorry, it completely slipped my mind.', pt: 'Desculpa, me fugiu completamente da cabeça.' },
        { en: 'It slipped my mind that we were meeting.', pt: 'Me fugiu da cabeça que a gente ia se encontrar.' }
      ],
      source: 'Oxford Learner\'s Dictionaries (entrada "slip someone\'s mind").'
    },
    {
      id: 'LEX-rel4-somethingcameup', form: 'Something came up', type: 'chunk', ipa: '/ˌsʌmθɪŋ keɪm ˈʌp/',
      meaning_en: 'An unexpected commitment appeared and changed my plans.',
      meaning_pt: 'Surgiu um imprevisto.', register: 'neutral', freq: 'high', functions: ['explaining', 'refusing'],
      usage_note: 'Vago de propósito e socialmente aceito — ninguém pede detalhes. Serve tanto para desculpa depois quanto para cancelar antes.',
      examples: [
        { en: "Sorry, something came up at work.", pt: 'Desculpa, surgiu um imprevisto no trabalho.' },
        { en: "I can't make it tonight — something came up.", pt: 'Não vou conseguir hoje à noite — surgiu um imprevisto.' }
      ]
    },
    {
      id: 'LEX-rel4-makeituptoyou', form: 'make it up to you', type: 'chunk', ipa: '/ˌmeɪk ɪt ˈʌp tə juː/',
      meaning_en: 'Do something good to compensate for the mistake.',
      meaning_pt: 'compensar / recompensar você', register: 'informal', freq: 'high', functions: ['apologizing'],
      pattern: 'Let me make it up to you + [OFERTA CONCRETA]',
      usage_note: 'É o "reparo" da desculpa. Funciona muito melhor com uma oferta concreta logo depois ("coffee\'s on me") — sozinha, soa vaga.',
      examples: [
        { en: "Let me make it up to you — dinner's on me.", pt: 'Deixa eu compensar — o jantar é por minha conta.' },
        { en: "I'll make it up to you, I promise.", pt: 'Eu vou compensar, prometo.' }
      ]
    },
    {
      id: 'LEX-rel4-dontworryaboutit', form: "Don't worry about it", type: 'chunk', ipa: '/ˌdəʊnt ˈwʌri əˈbaʊt ɪt/',
      meaning_en: 'The standard way to accept an apology by minimizing it.',
      meaning_pt: 'Não esquenta. / Deixa pra lá.', register: 'informal', freq: 'high', functions: ['reassuring'],
      usage_note: 'Aceitar desculpa em inglês é minimizar, não conceder perdão. "I accept your apology" é gramaticalmente perfeito e socialmente gelado.',
      examples: [
        { en: "Don't worry about it, honestly.", pt: 'Não esquenta, sério.' },
        { en: "— I'm so sorry! — Don't worry about it.", pt: '— Sinto muito! — Não esquenta.' }
      ]
    },
    {
      id: 'LEX-rel4-ithappens', form: 'It happens', type: 'chunk', ipa: '/ɪt ˈhæpənz/',
      meaning_en: 'This is a normal thing that occurs to everyone.',
      meaning_pt: 'Acontece.', register: 'informal', freq: 'high', functions: ['reassuring'],
      usage_note: 'Duas palavras que fazem muito trabalho: normalizam o erro e encerram o assunto. Frequentemente vem com "to everyone".',
      examples: [
        { en: "It happens. Don't worry about it.", pt: 'Acontece. Não esquenta.' },
        { en: 'It happens to everyone.', pt: 'Acontece com todo mundo.' }
      ]
    },
    {
      id: 'LEX-rel4-nohardfeelings', form: 'No hard feelings', type: 'chunk', ipa: '/ˌnəʊ ˌhɑːd ˈfiːlɪŋz/',
      meaning_en: 'There is no resentment left between us.',
      meaning_pt: 'Sem ressentimentos. / Tudo certo entre a gente.', register: 'informal', freq: 'medium', functions: ['reassuring'],
      usage_note: 'Fecha o assunto de vez, e serve nos dois sentidos: quem errou pergunta ("No hard feelings?") e quem foi prejudicado tranquiliza ("No hard feelings.").',
      examples: [
        { en: 'No hard feelings, okay?', pt: 'Sem ressentimentos, tá?' },
        { en: '— No hard feelings? — None at all.', pt: '— Sem ressentimentos? — Nenhum.' }
      ]
    },
    {
      id: 'LEX-rel4-losttrackoftime', form: 'I lost track of time', type: 'chunk', ipa: '/aɪ ˌlɒst ˈtræk əv taɪm/',
      meaning_en: 'I did not notice how late it had become.',
      meaning_pt: 'Perdi a noção do tempo.', register: 'neutral', freq: 'high', functions: ['explaining'],
      usage_note: 'A explicação padrão para atraso. Admite a falha sem culpar terceiros — por isso soa honesta, diferente de "the traffic was terrible".',
      examples: [
        { en: "Sorry I'm late — I lost track of time.", pt: 'Desculpa o atraso — perdi a noção do tempo.' },
        { en: 'I was reading and lost track of time.', pt: 'Eu estava lendo e perdi a noção do tempo.' }
      ]
    }
  ],

  recycled: ['LEX-p0-noproblem', 'LEX-rel-noworries', 'LEX-rel3-areyoufree', 'LEX-rel3-workforme', 'LEX-fun2-imafraid', 'LEX-prob-gonna'],

  grammar: {
    id: 'GRM-sorry-for-about',
    name_pt: 'Sorry about, sorry for, sorry I — três encaixes diferentes',
    noticing: [
      "I'm so sorry [[about yesterday]].",
      "Sorry [[for the delay]].",
      "I'm sorry [[I forgot]].",
      "Sorry [[about that]]."
    ],
    question: 'Depois de "sorry" aparecem "about", "for" e nada. O que vem depois de cada um?',
    rule_pt: 'Três encaixes, e a escolha depende do que vem depois. **Sorry about + substantivo/pronome** para um evento ou situação: "sorry about yesterday", "sorry about that". **Sorry for + substantivo ou verbo -ing** para o efeito que você causou: "sorry for the delay", "sorry for interrupting". **Sorry + oração** (sem preposição) quando você vai dizer o que fez: "sorry I forgot", "sorry I\'m late". O erro brasileiro mais comum é usar "sorry for" com oração ("sorry for I forgot") — nesse caso a preposição some.',
    practice: [
      { stem: "I'm so sorry ___ yesterday.", answer: 'about', pt: 'Sinto muito por ontem.' },
      { stem: "Sorry ___ the delay.", answer: 'for', pt: 'Desculpe pela demora.' },
      { stem: "Sorry ___ late — I lost track of time.", answer: "I'm", pt: 'Desculpa o atraso — perdi a noção do tempo.' },
      { stem: "Sorry ___ interrupting.", answer: 'for', pt: 'Desculpa interromper.' }
    ]
  },

  pronunciation: {
    focus: 'A desculpa é entonação antes de ser vocabulário',
    tip_pt: 'A mesma palavra "sorry" pode significar arrependimento real, "com licença" ou até irritação — o que decide é a melodia. Desculpa sincera: "sorry" alongado, voz caindo, volume baixo. Desculpa pequena e automática: rápido, curto, quase sem emoção. Se você diz um erro grande com a entonação do erro pequeno, soa a pouco caso — e é o erro mais comum de brasileiro em inglês, porque em português o tom de desculpa é mais uniforme.',
    minimal_pairs: [
      { a: 'Sorry. (rápido, plano)', b: "I'm SO sorry. (lento, caindo)", ipa_a: 'erro mínimo', ipa_b: 'erro real', pt: 'a mesma palavra, dois tamanhos' },
      { a: 'My bad', b: 'I feel awful', ipa_a: '/ˌmaɪ ˈbæd/', ipa_b: '/aɪ fiːl ˈɔːfl/', pt: 'entre amigos × culpa genuína' },
      { a: 'It slipped my mind', b: 'I forgot', ipa_a: '/ɪt ˌslɪpt maɪ ˈmaɪnd/', ipa_b: '/aɪ fəˈɡɒt/', pt: 'acidente × descuido' }
    ],
    sentence: "I'm so sorry about yesterday — it completely slipped my mind. I feel awful. Let me make it up to you."
  },

  l1: [
    {
      id: 'L1-apology-overexplain', category: 'pragmatic',
      pt_trigger: 'Justificar longamente por que você faltou.', wrong: "Sorry, but the traffic was terrible and then my phone died and my boss called and…",
      correct_forms: ["I'm so sorry — it slipped my mind.", "Sorry I'm late, I lost track of time."],
      why_pt: 'Em português, explicação detalhada demonstra consideração. Em inglês, ela transfere a culpa para as circunstâncias e soa na defensiva. Explicação curta que admite a falha é mais forte.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-rel4-slippedmymind', 'LEX-rel4-losttrackoftime']
    },
    {
      id: 'L1-apology-accept-formal', category: 'pragmatic',
      pt_trigger: 'Aceitar o pedido de desculpa de alguém.', wrong: 'I accept your apology. · I forgive you.',
      correct_forms: ["Don't worry about it.", 'It happens. No hard feelings.'],
      why_pt: 'Aceitar formalmente implica que houve mesmo uma ofensa séria — o que aumenta o peso em vez de aliviar. O padrão em inglês é minimizar, não perdoar solenemente.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-rel4-dontworryaboutit', 'LEX-rel4-ithappens']
    },
    {
      id: 'L1-sorry-for-clause', category: 'grammatical',
      pt_trigger: 'Desculpa por eu ter esquecido.', wrong: 'Sorry for I forgot. · Sorry for I am late.',
      correct_forms: ['Sorry I forgot.', "Sorry I'm late.", 'Sorry for forgetting.'],
      why_pt: 'Em português "por" aceita oração ("por eu ter esquecido"). Em inglês, "for" só aceita substantivo ou verbo -ing. Com oração completa, a preposição desaparece.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-rel4-sosorry']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas NÃO serve para aceitar uma desculpa?', options: ["Don't worry about it", 'It happens', 'No hard feelings', 'I feel awful'], answer: 'I feel awful', why: 'É de quem errou, não de quem perdoa. As outras três minimizam o erro do outro.' },
    { prompt: 'Qual desculpa soa displicente num e-mail profissional?', options: ['My bad', "I'm so sorry about the delay", 'Apologies for the delay', 'Sorry I missed that'], answer: 'My bad', why: 'É informal demais para o registro profissional — ali soa descuidado em vez de casual.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você esbarrou em alguém no corredor. Peça desculpa no tamanho certo.', must_use: 'LEX-rel4-mybad', models: ['Oh, sorry! My bad.', 'My bad — you okay?'] },
    { scaffold: 'high', situation_pt: 'Um amigo se desculpa por ter esquecido de te responder. Tranquilize-o.', must_use: 'LEX-rel4-dontworryaboutit', models: ["Don't worry about it.", "Don't worry about it — it happens."] },
    { scaffold: 'mid', situation_pt: 'Você faltou a um encontro. Peça desculpa nomeando o erro e explique em cinco palavras.', must_use: 'LEX-rel4-slippedmymind', models: ["I'm so sorry about yesterday — it completely slipped my mind.", "Sorry I missed it, it slipped my mind entirely."] },
    { scaffold: 'mid', situation_pt: 'Depois de se desculpar, ofereça uma compensação concreta.', must_use: 'LEX-rel4-makeituptoyou', models: ["Let me make it up to you — coffee's on me.", "I'll make it up to you. Dinner Thursday?"] },
    { scaffold: 'low', situation_pt: 'Escreva a desculpa completa em quatro movimentos: nomear o erro, mostrar culpa, explicar curto e oferecer reparo.', must_use: 'LEX-rel4-ifeelawful', models: ["I'm so sorry about yesterday. I feel awful — it completely slipped my mind. Let me make it up to you, coffee's on me next time.", "Sorry I missed our call. I feel awful. Something came up at work and I lost track of time. Let me make it up to you."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hey, I'm so sorry about yesterday. I completely forgot we were meeting. It totally slipped my mind. I feel awful. My bad — let me make it up to you, coffee's on me next time. Thanks for being cool about it.",
    translation_pt: 'Ei, sinto muito por ontem. Esqueci completamente que a gente ia se encontrar. Me fugiu totalmente da cabeça. Me sinto péssimo. Foi mal — deixa eu compensar, o café é por minha conta na próxima. Obrigado por ser tranquilo com isso.',
    tips_pt: 'Imite a queda de voz em "I feel awful" e a rapidez em "My bad". Se você disser as duas com a mesma melodia, a desculpa perde o efeito — em inglês, o tamanho do arrependimento está na entonação.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem de 70 palavras para um amigo a quem você prometeu ajuda no fim de semana e simplesmente esqueceu. Use os quatro movimentos: nomear o erro, mostrar culpa, explicar curto, oferecer reparo.',
    prompt_en: 'Write a 70-word message apologizing to a friend you forgot to help at the weekend.',
    goal: 'Uma desculpa que resolve a situação sem soar defensiva.',
    min_length: 70,
    required_items: ['LEX-rel4-sosorry', 'LEX-rel4-slippedmymind', 'LEX-rel4-makeituptoyou'],
    model_answers: [
      "Hey, I'm so sorry about Saturday. I said I'd help you move and it completely slipped my mind — I feel awful. Something came up early in the week and I never put it in my calendar, which is no excuse. Let me make it up to you: I'm free all next weekend, and lunch is on me. Really sorry.",
      "I'm so sorry about the weekend. I totally forgot I'd promised to help, and I feel awful about it — you were counting on me. It slipped my mind completely. Let me make it up to you. I can come by any evening this week, and I'll bring dinner. Sorry again."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: apologies and politeness', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os britânicos pedem desculpa por tudo, inclusive por coisas que não fizeram — ouvir isso em contexto real calibra o quanto é normal em inglês, e onde o exagero começa.'
    },
    {
      title: 'The Good Place — os personagens se desculpando o tempo todo', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Good_Place',
      level: 'B1–B2', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Uma série literalmente sobre ética e consertar o que se fez de errado — desculpas, justificativas e reparos aparecem em quase toda cena, em ritmo de fala acessível.'
    },
    {
      title: 'Ted Lasso — conflitos resolvidos com conversa', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Ted_Lasso',
      level: 'A2–B1', duration: '30 min', accent: 'AmE', transcript: false,
      why_pt: 'Boa parte dos episódios termina com alguém admitindo um erro e consertando a relação. Dicção clara e vocabulário emocional simples — ideal para este módulo.'
    },
    {
      title: 'BBC — 6 Minute English (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Transcrição oficial e falantes isoláveis. Repita só as frases de desculpa, focando na queda de entonação — é ela que carrega a sinceridade.'
    }
  ]
});
