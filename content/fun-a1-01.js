/* FUN-A1-01 · Asking for Help and Repetition (A1) — categoria FUN, espinha dorsal */
Content.register({
  id: 'FUN-A1-01',
  minutes: 14, difficulty: 1,

  objectives: [
    { en: 'I can keep a conversation going when I don\'t understand.', pt: 'Consigo manter a conversa mesmo sem entender.', skill: 'speaking_interaction' },
    { en: 'I can ask for a word I don\'t know without switching to Portuguese.', pt: 'Consigo pedir uma palavra que não sei sem recorrer ao português.', skill: 'speaking_interaction' },
    { en: 'I can check that the other person understood me.', pt: 'Consigo checar se a outra pessoa me entendeu.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Quando você não entende alguém em inglês, o que você costuma fazer?',
    prompt_en: "When you don't understand someone in English, what do you usually do?",
    options: ['Finjo que entendi', 'Peço para repetir', 'Mudo para o português', 'Fico em silêncio']
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Clerk', text: "You'll need to fill this out and bring proof of residency." },
      { speaker: 'You', text: "Sorry, I didn't catch that. Could you say it again?", me: true },
      { speaker: 'Clerk', text: 'Sure. Fill this out, and bring proof of residency.' },
      { speaker: 'You', text: "What does 'residency' mean?", me: true },
      { speaker: 'Clerk', text: 'It means where you live — an electricity bill, a rental contract, something like that.' },
      { speaker: 'You', text: "Oh, I see. So I need a document with my address. Is that right?", me: true },
      { speaker: 'Clerk', text: "Exactly." },
      { speaker: 'You', text: "One more thing — how do you say 'conta de luz' in English?", me: true },
      { speaker: 'Clerk', text: "An electricity bill, or just a utility bill." },
      { speaker: 'You', text: 'Got it. Thank you — that really helps.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The four sentences that save every conversation', coverage: 96,
    body: [
      'Most learners think fluency means never getting lost. It does not. Fluent people get lost constantly — they just have a way out.',
      'There are four ways out. The first is [[I didn\'t catch that]], for when you heard nothing. The second is [[What does … mean?]], for when you heard a word but not its sense. The third is [[How do you say … in English?]], for when the word is missing on your side. The fourth is [[Is that right?]], for when you think you understood but want to be sure.',
      'What these four have in common is that they keep you inside English. The moment you switch to Portuguese, the conversation ends and the learning stops. The moment you say "I didn\'t catch that", the other person repeats — and you get a second, slower exposure to exactly the language you needed.',
      'This is not a beginner\'s trick you grow out of. Advanced speakers use these constantly. What changes with level is not whether you ask — it is how {{smoothly}} you ask.'
    ],
    glossary: [
      { word: 'smoothly', en: 'in an easy, natural way, without difficulty', pt: 'com naturalidade, sem esforço' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say fluency really is?',
      options: [
        { text: 'Never getting lost in a conversation.', correct: false },
        { text: 'Having a way out when you do get lost.', correct: true },
        { text: 'Speaking as fast as a native.', correct: false }
      ], answer: 'Having a way out when you do get lost.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which phrase do you use when the word is missing on your side?',
      options: [
        { text: 'How do you say … in English?', correct: true },
        { text: "I didn't catch that.", correct: false },
        { text: 'Is that right?', correct: false }
      ], answer: 'How do you say … in English?'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does switching to Portuguese hurt you, according to the text?',
      options: [
        { text: 'Because it is impolite.', correct: false },
        { text: 'Because it ends the conversation and removes the second exposure.', correct: true },
        { text: 'Because the other person will be offended.', correct: false }
      ], answer: 'It ends the conversation and removes the second exposure.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks these phrases are only for beginners.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'Advanced speakers use these constantly.'
    }
  ],

  items: [
    {
      id: 'LEX-fun-didntcatch', form: "I didn't catch that", type: 'chunk', ipa: '/aɪ ˈdɪdnt ˈkætʃ ðæt/',
      meaning_en: "I didn't hear or follow what you just said.", meaning_pt: 'Não peguei o que você disse.',
      register: 'informal', freq: 'high', functions: ['clarifying'],
      usage_note: 'Muito mais natural que "I didn\'t understand" quando o problema foi audição, não sentido. "catch" aqui é "captar".',
      common_errors: ["I didn't catched that", "I don't catch that"],
      examples: [
        { en: "Sorry, I didn't catch that. Could you say it again?", pt: 'Desculpa, não peguei. Pode repetir?' },
        { en: "I didn't catch your name.", pt: 'Não peguei o seu nome.' }
      ]
    },
    {
      id: 'LEX-fun-whatdoesmean', form: 'What does … mean?', type: 'chunk', ipa: '/ˌwɒt dəz … ˈmiːn/',
      meaning_en: 'Ask for the meaning of a word.', meaning_pt: 'O que significa…?',
      pattern: 'What does + [PALAVRA] + mean?', register: 'neutral', freq: 'high', functions: ['clarifying'],
      usage_note: 'Ordem fixa: "What does X mean?" — nunca "What means X?". O verbo "mean" vai no fim.',
      common_errors: ['What means residency?', 'What does mean residency?'],
      examples: [
        { en: "What does 'residency' mean?", pt: 'O que significa "residency"?' },
        { en: 'What does that word mean?', pt: 'O que aquela palavra significa?' }
      ]
    },
    {
      id: 'LEX-fun-howdoyousay', form: 'How do you say … in English?', type: 'chunk', ipa: '/ˌhaʊ dʒuː ˈseɪ … ɪn ˈɪŋɡlɪʃ/',
      meaning_en: 'Ask for a word you don\'t know.', meaning_pt: 'Como se diz … em inglês?',
      pattern: 'How do you say + [PALAVRA EM PT] + in English?', register: 'neutral', freq: 'high', functions: ['clarifying'],
      usage_note: 'Esta frase mantém você dentro do inglês mesmo quando falta vocabulário. É o oposto de trocar de idioma.',
      common_errors: ['How I say', 'How do you speak "conta de luz"?'],
      examples: [
        { en: "How do you say 'conta de luz' in English?", pt: 'Como se diz "conta de luz" em inglês?' },
        { en: "How do you say this in English?", pt: 'Como se diz isso em inglês?' }
      ]
    },
    {
      id: 'LEX-fun-isthatright', form: 'Is that right?', type: 'chunk', ipa: '/ˌɪz ðæt ˈraɪt/',
      meaning_en: 'Check that your understanding is correct.', meaning_pt: 'É isso mesmo?',
      register: 'neutral', freq: 'high', functions: ['checking_understanding'],
      usage_note: 'Use depois de reformular com suas palavras. É a técnica mais eficiente que existe: você mostra o que entendeu e a pessoa corrige o que falta.',
      examples: [
        { en: 'So I need a document with my address. Is that right?', pt: 'Então preciso de um documento com meu endereço. É isso?' },
        { en: 'You want it by Friday — is that right?', pt: 'Você quer isso até sexta — é isso mesmo?' }
      ]
    },
    {
      id: 'LEX-fun-couldyouspell', form: 'Could you spell that?', type: 'chunk', ipa: '/kʊd juː ˈspel ðæt/',
      meaning_en: 'Ask someone to say the letters of a word.', meaning_pt: 'Pode soletrar?',
      register: 'neutral', freq: 'high', functions: ['clarifying'],
      usage_note: 'Indispensável para nomes, e-mails e endereços. Em inglês, soletrar em voz alta é rotina — não é sinal de fraqueza.',
      examples: [
        { en: 'Could you spell that, please?', pt: 'Pode soletrar, por favor?' },
        { en: 'Could you spell your last name?', pt: 'Pode soletrar seu sobrenome?' }
      ]
    },
    {
      id: 'LEX-fun-onemorething', form: 'One more thing', type: 'chunk', ipa: '/ˌwʌn mɔː ˈθɪŋ/',
      meaning_en: 'Introduce a final question or comment.', meaning_pt: 'Mais uma coisa.',
      register: 'informal', freq: 'high', functions: ['organising_talk'],
      usage_note: 'Avisa a pessoa que você vai falar mais um pouco — evita que ela encerre a conversa antes de você terminar.',
      examples: [
        { en: 'One more thing — what time do you close?', pt: 'Mais uma coisa: que horas vocês fecham?' },
        { en: 'Sorry, one more thing. Do I need my passport?', pt: 'Desculpa, mais uma coisa. Preciso do passaporte?' }
      ]
    },
    {
      id: 'LEX-fun-gotit', form: 'Got it', type: 'chunk', ipa: '/ˈɡɒt ɪt/',
      meaning_en: 'I understand now.', meaning_pt: 'Entendi. / Saquei.',
      register: 'informal', freq: 'high', functions: ['confirming'],
      usage_note: 'Curto e muito frequente. Mais formal: "I see" ou "Understood".',
      examples: [
        { en: 'Got it. Thank you.', pt: 'Entendi. Obrigado.' },
        { en: 'Got it — so it\'s the second door on the left.', pt: 'Entendi — é a segunda porta à esquerda.' }
      ]
    },
    {
      id: 'LEX-fun-isee', form: 'Oh, I see', type: 'chunk', ipa: '/əʊ aɪ ˈsiː/',
      meaning_en: 'Signal that something just became clear.', meaning_pt: 'Ah, entendi.',
      register: 'neutral', freq: 'high', functions: ['confirming'],
      usage_note: '"see" aqui é "entender", não "ver". Serve também para ganhar meio segundo enquanto você processa.',
      examples: [
        { en: 'Oh, I see. So it\'s free for students.', pt: 'Ah, entendi. Então é grátis para estudantes.' },
        { en: 'I see. That makes sense.', pt: 'Entendi. Faz sentido.' }
      ]
    },
    {
      id: 'LEX-fun-thatreallyhelps', form: 'That really helps', type: 'chunk', ipa: '/ðæt ˈrɪəli ˈhelps/',
      meaning_en: 'Thank someone for useful information.', meaning_pt: 'Isso ajuda muito.',
      register: 'neutral', freq: 'mid', functions: ['thanking'],
      usage_note: 'Fecha a interação de forma calorosa sem repetir "thank you" pela terceira vez.',
      examples: [
        { en: 'Thank you — that really helps.', pt: 'Obrigado — isso ajuda muito.' },
        { en: "That really helps, thanks a lot.", pt: 'Ajuda muito, muito obrigado.' }
      ]
    },
    {
      id: 'LEX-fun-somethinglikethat', form: 'something like that', type: 'chunk', ipa: '/ˈsʌmθɪŋ laɪk ðæt/',
      meaning_en: 'Approximately that — used when you can\'t be precise.',
      meaning_pt: 'algo assim / uma coisa desse tipo', register: 'informal', freq: 'high', functions: ['hedging'],
      usage_note: 'Salva você quando falta a palavra exata: descreva por perto e feche com "something like that".',
      examples: [
        { en: 'An electricity bill, a rental contract, something like that.', pt: 'Uma conta de luz, um contrato de aluguel, algo assim.' },
        { en: "It's a kind of soup — something like that.", pt: 'É um tipo de sopa, algo assim.' }
      ]
    }
  ],

  recycled: ['LEX-p0-dontunderstand', 'LEX-p0-sayagain', 'LEX-p0-slowly', 'LEX-p0-excuseme'],

  grammar: {
    id: 'GRM-questions-word-order',
    name_pt: 'A ordem das perguntas em inglês: por que "What means this?" está errado',
    noticing: [
      "[[What does]] 'residency' [[mean]]?",
      "[[How do you say]] this in English?",
      "[[Could you]] say it again?",
      "[[Is that]] right?"
    ],
    question: 'Compare "What does it mean?" com "O que isso significa?". Qual palavra aparece em inglês que não existe na frase em português?',
    rule_pt: 'Perguntas em inglês precisam de um verbo auxiliar antes do sujeito: do, does, did, can, could, is, are. O verbo principal fica depois do sujeito, na forma base. Por isso é "What does this word mean?" e não "What means this word?". O português forma pergunta só com entonação e ordem, sem auxiliar — daí o erro. Exceção: quando a palavra interrogativa JÁ é o sujeito, o auxiliar some ("Who called you?").',
    practice: [
      { stem: "What ___ this word mean?", answer: 'does', pt: 'O que essa palavra significa?' },
      { stem: "How ___ you say this in English?", answer: 'do', pt: 'Como se diz isso em inglês?' },
      { stem: "___ you spell that, please?", answer: 'Could', alts: ['Can'], pt: 'Pode soletrar, por favor?' },
      { stem: "Where ___ she work?", answer: 'does', pt: 'Onde ela trabalha?' }
    ]
  },

  pronunciation: {
    focus: 'A pergunta que sobe e a pergunta que desce',
    tip_pt: 'Perguntas de sim/não sobem no fim ("Is that right? ↗"). Perguntas com what/how/where descem ("What does it mean? ↘"). Subir numa pergunta com what soa inseguro ou irritado.',
    minimal_pairs: [
      { a: 'Is that right? ↗', b: 'Is that right. ↘', ipa_a: 'pergunta genuína', ipa_b: 'soa a acusação', pt: 'a entonação muda a intenção' },
      { a: 'What does it mean? ↘', b: 'What does it mean? ↗', ipa_a: 'pergunta normal', ipa_b: 'soa a espanto ou impaciência', pt: 'descer é o padrão' }
    ],
    sentence: 'What does it mean? Is that right?'
  },

  l1: [
    {
      id: 'L1-what-means', category: 'word_order',
      pt_trigger: 'O que significa "residency"?', wrong: "What means 'residency'?",
      correct_forms: ["What does 'residency' mean?", "What's the meaning of 'residency'?"],
      why_pt: 'O português forma pergunta sem auxiliar. O inglês precisa de "does", e o verbo "mean" vai para o fim. É o erro de ordem de palavras mais frequente em iniciantes brasileiros.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-fun-whatdoesmean']
    },
    {
      id: 'L1-how-say', category: 'word_order',
      pt_trigger: 'Como se diz isso em inglês?', wrong: 'How say this in English?',
      correct_forms: ['How do you say this in English?'],
      why_pt: 'O "se" impessoal do português vira "you" em inglês, e o auxiliar "do" é obrigatório.',
      severity: 'sounds_foreign', related: ['LEX-fun-howdoyousay']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual não serve quando você NÃO OUVIU o que a pessoa falou?', options: ["I didn't catch that.", 'Sorry, could you say that again?', 'Could you speak more slowly?', "What does 'bill' mean?"], answer: "What does 'bill' mean?", why: 'Essa é para quando você ouviu a palavra mas não sabe o sentido — problema diferente.' },
    { prompt: 'Qual não é uma forma de confirmar que entendeu?', options: ['Got it.', 'Oh, I see.', 'Is that right?', 'One more thing.'], answer: 'One more thing.', why: 'Essa abre um assunto novo, não confirma entendimento.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'A pessoa falou rápido demais e você não ouviu nada.', must_use: 'LEX-fun-didntcatch', models: ["Sorry, I didn't catch that.", "I didn't catch that — could you say it again?"] },
    { scaffold: 'high', situation_pt: 'Você ouviu a palavra "deposit" mas não sabe o que é.', must_use: 'LEX-fun-whatdoesmean', models: ["What does 'deposit' mean?", "Sorry, what does 'deposit' mean?"] },
    { scaffold: 'mid', situation_pt: 'Você precisa da palavra em inglês para "boleto" e não sabe.', must_use: 'LEX-fun-howdoyousay', models: ["How do you say 'boleto' in English?", "Sorry, how do you say this in English?"] },
    { scaffold: 'mid', situation_pt: 'Você acha que entendeu: precisa entregar o formulário até sexta. Confirme.', must_use: 'LEX-fun-isthatright', models: ['So I need to hand it in by Friday. Is that right?', 'I have to return it on Friday — is that right?'] },
    { scaffold: 'low', situation_pt: 'Você não sabe a palavra "chaveiro" (a pessoa que faz chaves). Descreva por aproximação e feche com uma expressão de aproximação.', must_use: 'LEX-fun-somethinglikethat', models: ["It's a person who makes keys — a locksmith, or something like that.", "Someone who fixes locks and makes keys, something like that."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Sorry, I didn't catch that. Could you say it again? What does 'residency' mean? Oh, I see. So I need a document with my address. Is that right? One more thing — how do you say this in English? Got it. Thank you, that really helps.",
    translation_pt: 'Desculpa, não peguei. Pode repetir? O que significa "residency"? Ah, entendi. Então preciso de um documento com meu endereço. É isso? Mais uma coisa: como se diz isso em inglês? Entendi. Obrigado, isso ajuda muito.',
    tips_pt: 'Estas frases precisam sair sem pensar, porque você vai usá-las justamente nos momentos em que estiver travado. Repita até virarem reflexo.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva um diálogo curto em que você não entende três coisas diferentes — uma que você não ouviu, uma palavra que não conhece, e uma que você quer confirmar — e resolve as três sem sair do inglês.',
    prompt_en: 'Write a short dialogue where you get lost three times and recover each time.',
    goal: 'Terminar a conversa com a informação que você precisava.',
    min_length: 60,
    required_items: ['LEX-fun-didntcatch', 'LEX-fun-whatdoesmean', 'LEX-fun-isthatright'],
    model_answers: [
      "— You'll need to submit the form and pay a deposit.\n— Sorry, I didn't catch that. Could you say it again?\n— Submit the form and pay a deposit.\n— What does 'deposit' mean?\n— Money you pay first and get back later.\n— Oh, I see. So I pay now and you return it at the end. Is that right?\n— Exactly.\n— Got it. Thank you, that really helps."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios de 3 minutos sobre uma expressão de cada vez, com transcrição. Formato curto o bastante para virar hábito diário.'
    },
    {
      title: 'VOA — Everyday Grammar: asking questions', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Ataca diretamente a ordem de palavras em perguntas — o erro estrutural que este módulo trabalhou.'
    },
    {
      title: 'Extra English — qualquer episódio (mal-entendidos entre os personagens)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Sitcom para aprendizes: os personagens frequentemente não entendem algo e pedem para repetir — o chunk-alvo deste módulo em ação constante.'
    },
    {
      title: 'VOA — Everyday Grammar: asking questions (mesma lição, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, ritmo controlado, transcrição exata — repita as perguntas de pedido de repetição frase por frase.'
    }
  ]
});
