/* FUN-A2-04 · Agreeing and Disagreeing Softly (A2) */
Content.register({
  id: 'FUN-A2-04',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can agree in more ways than saying "yes".', pt: 'Consigo concordar de outras formas além de dizer "sim".', skill: 'speaking_interaction' },
    { en: 'I can disagree without sounding aggressive.', pt: 'Consigo discordar sem soar agressivo.', skill: 'speaking_interaction' },
    { en: 'I can partly agree — the most useful move in English.', pt: 'Consigo concordar em parte — o movimento mais útil do inglês.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Alguém diz algo que você acha errado. Em português você diria "não, não é bem assim". Como você diria isso em inglês sem soar grosso?',
    prompt_en: 'Someone says something you think is wrong. How do you push back in English without sounding rude?'
  },

  audio: {
    accent: 'AmE', wpm: 145,
    lines: [
      { speaker: 'Rui', text: "I think remote work is just better for everyone." },
      { speaker: 'You', text: "Yeah, I see what you mean. It saves so much time.", me: true },
      { speaker: 'Rui', text: "Exactly. No commute, no interruptions." },
      { speaker: 'You', text: "True. Although I'd say it depends on the job, doesn't it?", me: true },
      { speaker: 'Rui', text: "How do you mean?" },
      { speaker: 'You', text: "Well, some teams really need to be in the same room.", me: true },
      { speaker: 'Rui', text: "Hmm, fair point. But most of that could be a call." },
      { speaker: 'You', text: "That's fair. I guess I'd say it works for some roles, not all.", me: true },
      { speaker: 'Rui', text: "Yeah, I'd go along with that." },
      { speaker: 'You', text: "And honestly, new people struggle more remotely.", me: true },
      { speaker: 'Rui', text: "I hadn't thought of that, actually." },
      { speaker: 'You', text: "It's just my experience. You might be right overall.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Nobody Says "I Disagree"', coverage: 95,
    body: [
      'Ask a learner to disagree in English and you will usually get "I disagree" or "You are wrong." Both are grammatically flawless, and both land far harder than intended. Native speakers almost never say either in ordinary conversation.',
      'What they do instead has a shape: agree first, then turn. "I [[see what you mean]], [[although]] I\'d say it depends on the job." "That\'s a [[fair point]], [[but]] most of that could be a call." The pattern is so consistent that the word "although" or "but" is practically a signal that disagreement is coming — and because you have already acknowledged the other person, they hear the second half as a contribution rather than an attack.',
      'This move is called [[partial agreement]], and it is the single most useful thing in this module. "[[I\'d say]] it works for some roles, not all" is a real disagreement, but it sounds like collaboration. English conversation is built on it, and learners who master it stop sounding blunt overnight.',
      'For agreeing, there is a whole ladder beyond "yes". "[[Exactly]]" and "[[absolutely]]" are strong. "[[That\'s true]]" and "[[fair enough]]" are moderate. "[[I\'d go along with that]]" signals you accept it without full enthusiasm. Choosing the right strength is how you show what you actually think without saying it directly.',
      'When you do need to push back harder, English softens it with hedges you already know: "[[I\'m not sure I agree]]", "[[I see it differently]]", "[[I take your point, but]]…". Notice that none of them contain the word "wrong". Telling someone they are wrong is reserved for facts, not opinions — and even then, "actually, I think it\'s…" does the job.',
      'One last move that costs nothing and buys a lot: conceding at the end. "[[You might be right]]", "[[I hadn\'t thought of that]]", "[[it\'s just my experience]]". These leave the other person room to be right too, and in English that is not weakness — it is what a confident speaker sounds like.'
    ],
    glossary: [
      { word: 'land', en: 'have an effect on the listener', pt: 'soar, cair (no ouvido do outro)' },
      { word: 'concede', en: 'admit the other person may have a point', pt: 'ceder, conceder' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What shape does English disagreement usually take?',
      options: [
        { text: 'Agree first, then turn.', correct: true },
        { text: 'State your position, then defend it.', correct: false },
        { text: 'Ask a question, then stay silent.', correct: false }
      ], answer: 'Agree first, then turn.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does acknowledging the other person first work?',
      options: [
        { text: 'They hear the second half as a contribution, not an attack.', correct: true },
        { text: 'It makes the sentence grammatically correct.', correct: false },
        { text: 'It is required in formal English.', correct: false }
      ], answer: 'It reframes disagreement as contribution.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which of these is a MODERATE agreement?',
      options: [
        { text: "Fair enough.", correct: true },
        { text: 'Absolutely!', correct: false },
        { text: "I'm not sure I agree.", correct: false }
      ], answer: 'Fair enough.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When is telling someone they are "wrong" acceptable?',
      options: [
        { text: 'For facts, not opinions.', correct: true },
        { text: 'Never, in any situation.', correct: false },
        { text: 'Only with close friends.', correct: false }
      ], answer: 'For facts, not opinions.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say conceding is not weakness?',
      options: [
        { text: 'Because in English it is what a confident speaker sounds like.', correct: true },
        { text: 'Because it ends the conversation faster.', correct: false },
        { text: 'Because it is grammatically simpler.', correct: false }
      ], answer: 'It signals confidence.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says "I disagree" is grammatically incorrect.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'Both are grammatically flawless, and both land far harder than intended.'
    }
  ],

  items: [
    {
      id: 'LEX-fun4-iseewhatyoumean', form: 'I see what you mean', type: 'chunk', ipa: '/aɪ ˈsiː wɒt juː ˈmiːn/',
      meaning_en: 'Acknowledge the other person\'s point before responding.',
      meaning_pt: 'Entendo o que você quer dizer.', register: 'neutral', freq: 'high', functions: ['agreeing'],
      usage_note: 'A abertura padrão da discordância suave. Não significa que você concorda — só que entendeu, o que já basta para desarmar.',
      examples: [
        { en: "I see what you mean, although I'd say it depends.", pt: 'Entendo o que você quer dizer, embora eu diria que depende.' },
        { en: 'I see what you mean. Have you considered the cost?', pt: 'Entendo. Você considerou o custo?' }
      ]
    },
    {
      id: 'LEX-fun4-idsay', form: "I'd say…", type: 'chunk', ipa: '/aɪd ˈseɪ/',
      meaning_en: 'Offer an opinion, softened.',
      meaning_pt: 'Eu diria que…', register: 'neutral', freq: 'high', functions: ['opinion', 'hedging'],
      pattern: "I'd say + [ORAÇÃO]",
      usage_note: 'O condicional suaviza: apresenta a opinião como uma leitura possível, não como verdade. Muito mais usado que "In my opinion".',
      examples: [
        { en: "I'd say it depends on the job.", pt: 'Eu diria que depende do trabalho.' },
        { en: "I'd say it works for some roles, not all.", pt: 'Eu diria que funciona para alguns cargos, não todos.' }
      ]
    },
    {
      id: 'LEX-fun4-fairpoint', form: "That's a fair point", type: 'chunk', ipa: '/ˌðæts ə ˈfeə ˈpɔɪnt/',
      meaning_en: 'Acknowledge the strength of an argument.',
      meaning_pt: 'É um bom argumento. / Faz sentido.', register: 'neutral', freq: 'high', functions: ['agreeing'],
      usage_note: 'Concede sem entregar a discussão. Frequentemente seguido de "but". Também "fair enough" e só "fair point".',
      examples: [
        { en: 'Hmm, fair point. But most of that could be a call.', pt: 'Hmm, bom argumento. Mas boa parte disso poderia ser uma ligação.' },
        { en: "That's a fair point, I hadn't considered it.", pt: 'É um bom argumento, eu não tinha considerado.' }
      ]
    },
    {
      id: 'LEX-fun4-although', form: 'although / though', type: 'chunk', ipa: '/ɔːlˈðəʊ/',
      meaning_en: 'Introduce a contrast after agreeing.',
      meaning_pt: 'embora / só que', register: 'neutral', freq: 'high', functions: ['disagreeing'],
      usage_note: 'A dobradiça da discordância suave. "Though" no FIM da frase é muito comum na fala: "It works, though."',
      examples: [
        { en: "I agree, although it depends on the team.", pt: 'Concordo, embora dependa da equipe.' },
        { en: "It's expensive, though.", pt: 'Só que é caro.' }
      ]
    },
    {
      id: 'LEX-fun4-imnotsureiagree', form: "I'm not sure I agree", type: 'chunk', ipa: '/aɪm ˌnɒt ˈʃʊər aɪ əˈɡriː/',
      meaning_en: 'Disagree, softened by doubt.',
      meaning_pt: 'Não sei se concordo.', register: 'neutral', freq: 'high', functions: ['disagreeing'],
      usage_note: 'A discordância direta mais educada disponível. Bem mais suave que "I disagree", porque coloca a dúvida em você, não o erro no outro.',
      examples: [
        { en: "I'm not sure I agree with that.", pt: 'Não sei se concordo com isso.' },
        { en: "I'm not sure I agree, to be honest.", pt: 'Não sei se concordo, sinceramente.' }
      ]
    },
    {
      id: 'LEX-fun4-iseeitdifferently', form: 'I see it differently', type: 'chunk', ipa: '/aɪ ˈsiː ɪt ˈdɪfrəntli/',
      meaning_en: 'State a different view without saying anyone is wrong.',
      meaning_pt: 'Eu vejo de outro jeito.', register: 'neutral', freq: 'medium', functions: ['disagreeing'],
      usage_note: 'Coloca as duas posições como leituras legítimas. Excelente em contexto de trabalho, onde "you\'re wrong" seria muito custoso.',
      examples: [
        { en: 'I see it a bit differently, actually.', pt: 'Eu vejo um pouco diferente, na verdade.' },
        { en: 'I take your point, but I see it differently.', pt: 'Entendo seu ponto, mas vejo de outro jeito.' }
      ]
    },
    {
      id: 'LEX-fun4-exactly', form: 'Exactly / Absolutely', type: 'chunk', ipa: '/ɪɡˈzæktli/',
      meaning_en: 'Strong agreement.',
      meaning_pt: 'Exatamente! / Com certeza!', register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Resposta completa sozinha e muito comum. ⚠️ "Exactly" tem o /ɡz/ no meio: /ɪɡˈzæktli/, não "ek-SAT-li".',
      examples: [
        { en: '— No commute, no interruptions. — Exactly.', pt: '— Sem trajeto, sem interrupções. — Exatamente.' },
        { en: 'Absolutely, I agree completely.', pt: 'Com certeza, concordo totalmente.' }
      ]
    },
    {
      id: 'LEX-fun4-idgoalongwiththat', form: "I'd go along with that", type: 'chunk', ipa: '/aɪd ˌɡəʊ əˈlɒŋ wɪð ˈðæt/',
      meaning_en: 'Accept a position without full enthusiasm.',
      meaning_pt: 'Por mim, tudo bem. / Eu aceito isso.', register: 'informal', freq: 'medium', functions: ['agreeing'],
      usage_note: 'Concordância morna e honesta: aceita sem fingir entusiasmo. Muito útil em reunião, onde entusiasmo falso é percebido.',
      examples: [
        { en: "Yeah, I'd go along with that.", pt: 'É, por mim tudo bem.' },
        { en: "I'd go along with that for now.", pt: 'Eu aceitaria isso por enquanto.' }
      ]
    },
    {
      id: 'LEX-fun4-youmightberight', form: 'You might be right', type: 'chunk', ipa: '/juː maɪt biː ˈraɪt/',
      meaning_en: 'Concede that the other person may have a point.',
      meaning_pt: 'Você pode ter razão.', register: 'neutral', freq: 'high', functions: ['conceding'],
      usage_note: 'Fecha a discordância sem derrota nem vitória. Deixa a conversa aberta e é sinal de confiança, não de fraqueza, em inglês.',
      examples: [
        { en: "It's just my experience. You might be right overall.", pt: 'É só a minha experiência. Você pode ter razão no geral.' },
        { en: 'You might be right — let me think about it.', pt: 'Você pode ter razão — deixa eu pensar.' }
      ]
    },
    {
      id: 'LEX-fun4-ihadntthoughtofthat', form: "I hadn't thought of that", type: 'chunk', ipa: '/aɪ ˌhædnt ˈθɔːt əv ðæt/',
      meaning_en: 'Admit the other person raised something new.',
      meaning_pt: 'Eu não tinha pensado nisso.', register: 'neutral', freq: 'high', functions: ['conceding'],
      usage_note: 'Past perfect porque se refere a antes daquele momento. Elogia o argumento do outro sem entregar a sua posição.',
      examples: [
        { en: "I hadn't thought of that, actually.", pt: 'Eu não tinha pensado nisso, na verdade.' },
        { en: "That's true — I hadn't thought of it that way.", pt: 'É verdade — não tinha pensado por esse lado.' }
      ]
    }
  ],

  recycled: ['LEX-hedge-tobehonest', 'LEX-relb-itsuptoyou', 'LEX-relb-haveyouthoughtabout', 'LEX-emo-thatmakessense', 'LEX-fun3-imnotsure', 'LEX-day3r-itdepends', 'LEX-prob-kinda'],

  grammar: {
    id: 'GRM-would-softening',
    name_pt: '"would" como amortecedor: I\'d say, I\'d go, I\'d rather',
    noticing: [
      "[[I'd say]] it depends on the job.",
      "[[I'd go along]] with that.",
      "[[I'd argue]] the opposite, actually.",
      "[[I wouldn't say]] that's always true."
    ],
    question: 'Nenhuma dessas frases é hipotética. Então por que "would"?',
    rule_pt: 'Além do uso condicional, o **would** funciona como amortecedor de opinião. Compare: "It depends on the job" é uma afirmação sobre o mundo; "**I\'d say** it depends on the job" é uma afirmação sobre a sua leitura do mundo — e por isso é mais fácil de contestar sem conflito. O mesmo vale para "I\'d argue", "I\'d go along with", e para a negativa "I wouldn\'t say", que é a forma mais educada de dizer que algo não procede. Na fala, é sempre contraído: "I\'d", nunca "I would". Português também suaviza com o futuro do pretérito ("eu diria"), então a intuição existe — o que falta é o hábito de usá-la em inglês.',
    practice: [
      { stem: "___ say it depends on the situation.", answer: "I'd", alts: ['I would'], pt: 'Eu diria que depende da situação.' },
      { stem: "I ___ say that's always true.", answer: "wouldn't", pt: 'Eu não diria que isso é sempre verdade.' },
      { stem: "I'd go ___ with that.", answer: 'along', pt: 'Por mim, tudo bem.' },
      { stem: "You ___ be right, actually.", answer: 'might', pt: 'Você pode ter razão, na verdade.' }
    ]
  },

  pronunciation: {
    focus: 'A entonação da discordância: a curva importa mais que as palavras',
    tip_pt: 'Aqui a melodia carrega a diplomacia. Na discordância suave, a primeira parte (a concordância) tem entonação PLANA ou levemente descendente, e o "although/but" vem com uma leve SUBIDA que avisa que há mais por vir. Se você disser a primeira parte com entonação de ponto final, o "but" seguinte soa como emboscada. Repare também em "exactly" /ɪɡˈzæktli/, com /ɡz/ no meio, e em "although" /ɔːlˈðəʊ/, com o /ð/ sonoro e a tônica na segunda sílaba.',
    minimal_pairs: [
      { a: 'I see what you mean, although… ↗', b: 'I see what you mean. ↘ Although…', ipa_a: 'contínuo, anuncia contraste', ipa_b: 'soa a emboscada', pt: 'a curva muda tudo' },
      { a: 'exactly', b: 'eksatly', ipa_a: '/ɪɡˈzæktli/', ipa_b: '/ekˈsætli/', pt: 'o "x" soa /ɡz/' },
      { a: 'although', b: 'altough', ipa_a: '/ɔːlˈðəʊ/', ipa_b: '/ˈɔːltəʊ/', pt: '/ð/ sonoro, tônica na 2ª' },
      { a: "I'd say", b: 'I would say', ipa_a: '/aɪd ˈseɪ/', ipa_b: '/aɪ wʊd ˈseɪ/', pt: 'real × livro' }
    ],
    sentence: "I see what you mean, although I'd say it depends. That's a fair point, though — you might be right."
  },

  l1: [
    {
      id: 'L1-disagree-direct', category: 'pragmatic',
      pt_trigger: 'Discordar de alguém numa conversa.', wrong: "I disagree. · You're wrong. · No, it's not like that.",
      correct_forms: ["I see what you mean, although I'd say…", "I'm not sure I agree, actually.", 'I see it a bit differently.'],
      why_pt: 'Em português, "não é bem assim" é neutro entre colegas. A tradução direta para inglês soa confrontadora, porque o inglês espera o reconhecimento antes da objeção.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-fun4-iseewhatyoumean', 'LEX-fun4-imnotsureiagree']
    },
    {
      id: 'L1-disagree-in-my-opinion', category: 'register',
      pt_trigger: 'Na minha opinião, isso é caro.', wrong: 'In my opinion, this is expensive. (em conversa casual)',
      correct_forms: ["I'd say it's expensive.", "It's a bit expensive, I think."],
      why_pt: 'Não está errado, mas "In my opinion" soa a redação escolar na conversa. Nativos usam "I\'d say", "I think" ou simplesmente afirmam com um hedge.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-fun4-idsay']
    },
    {
      id: 'L1-disagree-i-agree-with-you-but', category: 'grammatical',
      pt_trigger: 'Concordo contigo, mas…', wrong: 'I agree with you, but... (repetido em toda discordância) · I am agree.',
      correct_forms: ['I take your point, but…', "That's a fair point, although…", "I agree — I'd just add that…"],
      why_pt: 'Dois problemas: "I am agree" é erro frequente porque em português "estar de acordo" usa verbo de ligação; e repetir sempre a mesma fórmula soa mecânico. O inglês tem uma escada inteira de opções.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-fun4-fairpoint', 'LEX-fun4-although']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual soa MAIS agressivo?', options: ["You're wrong", "I'm not sure I agree", 'I see it differently', "That's a fair point, although…"], answer: "You're wrong", why: 'Nomeia o erro no outro. As demais colocam a diferença como leitura, não como falha.' },
    { prompt: 'Qual é uma concordância MORNA (sem entusiasmo)?', options: ["I'd go along with that", 'Exactly!', 'Absolutely!', 'Definitely!'], answer: "I'd go along with that", why: 'Aceita sem entusiasmo. As outras três são concordância forte.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém diz que trabalho remoto é melhor para todos. Reconheça antes de responder.', must_use: 'LEX-fun4-iseewhatyoumean', models: ['I see what you mean. It does save a lot of time.', 'I see what you mean — that\'s true for a lot of jobs.'] },
    { scaffold: 'high', situation_pt: 'Agora acrescente sua ressalva, sem soar confrontador.', must_use: 'LEX-fun4-although', models: ["…although I'd say it depends on the job.", "…though I'm not sure it works for every team."] },
    { scaffold: 'mid', situation_pt: 'O outro deu um argumento bom que você não tinha considerado. Reconheça.', must_use: 'LEX-fun4-ihadntthoughtofthat', models: ["That's a fair point — I hadn't thought of that.", "I hadn't thought of that, actually. Good point."] },
    { scaffold: 'mid', situation_pt: 'Você discorda de verdade, mas quer manter a conversa amigável.', must_use: 'LEX-fun4-imnotsureiagree', models: ["I'm not sure I agree, to be honest. I see it a bit differently.", "I take your point, but I'm not sure I agree."] },
    { scaffold: 'low', situation_pt: 'Escreva uma discussão amigável de 8 linhas sobre um tema polêmico leve. Use: concordância forte, concordância parcial com "although", uma discordância suave e uma concessão final.', must_use: 'LEX-fun4-youmightberight', models: ["— I think remote work is just better for everyone. — Yeah, I see what you mean. It saves so much time. — Exactly, no commute. — True. Although I'd say it depends on the job, doesn't it? — How do you mean? — Well, some teams really need to be in the same room. — Hmm, fair point. But most of that could be a call. — That's fair. I'd say it works for some roles, not all. — Yeah, I'd go along with that. — And new people struggle more remotely. — I hadn't thought of that. — It's just my experience. You might be right overall.", "— Cities are better than small towns, no question. — I see what you mean, there's more to do. — Exactly. — Although I'd say it depends what you want. — Fair point. — I'm not sure I agree that it's 'no question', honestly. I see it differently. — You might be right. I hadn't thought about the cost side."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Yeah, I see what you mean. It saves so much time. True. Although I'd say it depends on the job, doesn't it? Well, some teams really need to be in the same room. That's fair. I'd say it works for some roles, not all. It's just my experience. You might be right overall.",
    translation_pt: 'É, entendo o que você quer dizer. Economiza muito tempo. Verdade. Embora eu diria que depende do trabalho, não é? Bom, algumas equipes realmente precisam estar na mesma sala. É justo. Eu diria que funciona para alguns cargos, não todos. É só a minha experiência. Você pode ter razão no geral.',
    tips_pt: 'Repare que a discordância aparece só na terceira frase, depois de duas concordâncias. Repita mantendo essa ordem — inverter (objeção primeiro) é exatamente o que faz o brasileiro soar duro em inglês.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Um colega escreve dizendo que a equipe deveria voltar ao escritório cinco dias por semana. Você discorda em parte. Responda em 110 palavras usando os quatro movimentos: reconhecer o ponto dele, concordar com algo específico, introduzir sua ressalva com "although" ou "but", e conceder no final que ele pode ter razão em algum aspecto.',
    prompt_en: 'Reply in 110 words disagreeing partly with a colleague, using the four moves.',
    goal: 'Uma discordância que preserve a relação e ainda assim deixe sua posição clara.',
    min_length: 110,
    required_items: ['LEX-fun4-iseewhatyoumean', 'LEX-fun4-idsay', 'LEX-fun4-youmightberight'],
    model_answers: [
      "Hi Rui,\n\nThanks for putting this together — I see what you mean about the team feeling disconnected, and I'd agree that the onboarding problem is real. New people definitely struggle more remotely.\n\nThat said, I'd say five days might be more than we need. Most of our collaboration happens in the two days when everyone is already in, and the other three tend to be heads-down work that goes better at home.\n\nWould a three-day hybrid get us most of the benefit? I'm not sure I'd support a full return, but you might be right that two days isn't enough.\n\nHappy to discuss on Thursday.\n\nAndré",
      "Hi,\n\nI see what you mean — the office does make quick conversations easier, and that's a fair point about junior team members.\n\nAlthough I'd say the problem might be scheduling rather than location. When we're all in on the same two days, we get the benefit; when it's random, we don't.\n\nI'm not sure I agree that five days is the answer, but I'd go along with fixing two shared days as a start. You might be right that we need more face time than we have now — I just wouldn't jump straight to full-time.\n\nWhat do you think?"
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: debating and opinions', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores discordam um do outro em todo episódio, sempre pelo caminho suave. É este módulo em uso real, com transcrição.'
    },
    {
      title: 'TED Talks — palestras sobre desacordo e diálogo', provider: 'ted', media: 'video', role: 'listening',
      url: 'https://www.ted.com/topics/communication',
      level: 'B1–B2', duration: '12 min', accent: 'variado', transcript: true,
      why_pt: 'Palestrantes reconhecem contra-argumentos o tempo todo antes de refutá-los — a estrutura exata deste módulo, em nível mais alto.'
    },
    {
      title: 'The Good Place — personagens discordando sobre o que é certo', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Good_Place',
      level: 'B1–B2', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Uma sitcom inteira sobre ética, em que quase todo diálogo é uma discordância educada. Ritmo acessível e legendas em inglês.'
    },
    {
      title: 'BBC — 6 Minute English (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Transcrição oficial e falantes isoláveis. Repita atento à ENTONAÇÃO antes do "although" — é ela que evita o efeito de emboscada.'
    }
  ]
});
