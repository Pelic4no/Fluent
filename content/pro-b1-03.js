/* PRO-B1-03 · Connected Speech: Linking and Elision (B1) — Pronunciation Lab */
Content.register({
  id: 'PRO-B1-03',
  minutes: 12, difficulty: 3,

  objectives: [
    { en: 'I can recognize "gonna," "wanna," "gotta" and similar reduced forms at natural speed.', pt: 'Consigo reconhecer "gonna", "wanna", "gotta" e formas parecidas na velocidade natural.', skill: 'listening' },
    { en: 'I can explain why these forms belong only in speech, never in writing.', pt: 'Consigo explicar por que essas formas só existem na fala, nunca na escrita.', skill: 'listening' },
    { en: 'I can use two or three of these forms naturally without overusing them.', pt: 'Consigo usar duas ou três dessas formas naturalmente, sem exagerar.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Você já teve a sensação de "conhecer" uma palavra em inglês mas não reconhecê-la quando alguém fala rápido? O que você acha que "whaddaya" significa?',
    prompt_en: 'Have you ever "known" an English word but not recognized it in fast speech? What do you think "whaddaya" means?'
  },

  audio: {
    accent: 'AmE', wpm: 118,
    lines: [
      { speaker: 'Jess', text: "Hey! How's it going?" },
      { speaker: 'Sam', text: "Pretty good, thanks. A little busy today, but kinda looking forward to the weekend. What are you up to?" },
      { speaker: 'Jess', text: "Not sure yet. I'm gonna check the weather first — if it's nice I wanna go hiking." },
      { speaker: 'Sam', text: "Nice. I gotta finish a work thing on Saturday, but I hafta be done by one." },
      { speaker: 'Jess', text: "No problem. Wanna grab lunch before that?" },
      { speaker: 'Sam', text: "Yeah, sounds good. Dunno if it'll rain, 'cause the app keeps changing its mind." },
      { speaker: 'Jess', text: "Whaddaya think — should we bring an umbrella just in case?" },
      { speaker: 'Sam', text: "Probably a good idea. Oh, can you gimme a ride? My car's at the shop." },
      { speaker: 'Jess', text: "Sure, no problem. Lemme know where to pick you up." },
      { speaker: 'Sam', text: 'Take care — see you Saturday!' }
    ]
  },

  text: {
    genre: 'article', title: "Why Native Speakers Don't Say \"Going To\"", coverage: 95,
    body: [
      'Open a podcast or watch an interview in English, and you will almost never hear someone say "I am going to call you." You will hear "I\'m gonna call you." This is not lazy or incorrect English — it is how the rhythm of spoken English naturally compresses small, unstressed words.',
      'The pattern is everywhere. "Want to" becomes "wanna" ("I wanna go home"). "Got to" and "have to" become "gotta" and "hafta" ("I gotta go," "I hafta finish this first"). "Kind of" shrinks to "kinda" ("I\'m kinda tired"). Even whole phrases compress: "What are you going to do?" turns into "Whaddaya gonna do?", and "don\'t know" collapses into "dunno."',
      'There is one rule that matters more than any pronunciation detail: these forms belong to speech, not to writing. Write "gonna" in a work email and it reads as careless, not casual. Say "going to" in every sentence of a relaxed conversation, and you will sound like you are reading from a {{textbook}} — technically correct, but stiff.',
      'You do not need to produce all of these to sound natural. What you need first is to recognize them instantly when a native speaker uses them — because at normal speed, they will, constantly. "Because" often shrinks to "\'cause." "Let me" becomes "lemme," "give me" becomes "gimme." None of it is slang exactly; it is just what stress-timed English does to words nobody is emphasizing.'
    ],
    glossary: [
      { word: 'textbook', en: 'a book used to study a subject — here, meaning "unnaturally formal"', pt: 'livro didático (aqui: "engessado", artificial)' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is this text mainly about?',
      options: [
        { text: 'Why and how English compresses common words in fast, natural speech.', correct: true },
        { text: 'A list of American slang words young people use.', correct: false },
        { text: 'Grammar rules for the future tense.', correct: false }
      ], answer: 'Why and how English compresses common words in fast, natural speech.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'According to the text, where should you NOT write "gonna"?',
      options: [
        { text: 'In a work email.', correct: true },
        { text: 'In a text message to a friend.', correct: false },
        { text: 'In spoken conversation.', correct: false }
      ], answer: 'In a work email.', evidence: 'Write "gonna" in a work email and it reads as careless, not casual.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why do these reduced forms exist, according to the text?',
      options: [
        { text: 'Because the rhythm of spoken English compresses small, unstressed words.', correct: true },
        { text: 'Because native speakers never learned the full forms.', correct: false },
        { text: 'Because they are easier to spell.', correct: false }
      ], answer: 'Because the rhythm of spoken English compresses small, unstressed words.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The writer believes learners must use all of these forms themselves to sound natural.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'You do not need to produce all of these to sound natural. What you need first is to recognize them.'
    }
  ],

  items: [
    {
      id: 'LEX-prob-gonna', form: 'gonna', type: 'chunk', ipa: '/ˈɡʌnə/',
      meaning_en: 'Informal spoken reduction of "going to."', meaning_pt: '"vou" / "vai" (redução falada de "going to")',
      register: 'informal', freq: 'high', functions: ['future_plans'],
      usage_note: 'Só na fala e em mensagens bem informais. Nunca em e-mail de trabalho, redação ou qualquer texto formal — ali é sempre "going to" por extenso.',
      examples: [
        { en: "I'm gonna call you tonight.", pt: 'Eu vou te ligar hoje à noite.' },
        { en: "It's gonna rain later.", pt: 'Vai chover mais tarde.' }
      ],
      source: 'Cambridge Dictionary (entrada "gonna"); Rachel\'s English — "How to Pronounce Gonna and Wanna."'
    },
    {
      id: 'LEX-prob-wanna', form: 'wanna', type: 'chunk', ipa: '/ˈwʌnə/',
      meaning_en: 'Informal spoken reduction of "want to."', meaning_pt: '"quero" / "quer" (redução falada de "want to")',
      register: 'informal', freq: 'high', functions: ['desire'],
      usage_note: 'Só funciona quando o sujeito de "want" e o verbo seguinte são a mesma pessoa: "I wanna go" ✅. Não existe "I wanna you go" — nesse caso continua "I want you to go".',
      examples: [
        { en: 'Wanna grab lunch?', pt: 'Quer almoçar?' },
        { en: "I dunno if I wanna go out tonight.", pt: 'Não sei se eu quero sair hoje à noite.' }
      ],
      source: 'Cambridge Dictionary (entrada "wanna"); Merriam-Webster (entrada "wanna").'
    },
    {
      id: 'LEX-prob-gotta', form: 'gotta', type: 'chunk', ipa: '/ˈɡɑːtə/',
      meaning_en: 'Informal spoken reduction of "(have) got to," meaning "must."', meaning_pt: '"tenho que" (redução falada de "got to")',
      register: 'informal', freq: 'high', functions: ['obligation'],
      usage_note: 'O "t" no meio costuma soar como uma batida rápida de "d" (flap) em inglês americano — daí parecer "gadda" no ouvido de um brasileiro.',
      examples: [
        { en: 'I gotta go, sorry!', pt: 'Eu tenho que ir, desculpa!' },
        { en: "We've gotta finish this by Friday.", pt: 'A gente tem que terminar isso até sexta.' }
      ],
      source: 'Cambridge Dictionary (entrada "gotta"); Oxford Learner\'s Dictionaries.'
    },
    {
      id: 'LEX-prob-hafta', form: 'hafta', type: 'chunk', ipa: '/ˈhæftə/',
      meaning_en: 'Informal spoken reduction of "have to," meaning "must."', meaning_pt: '"tenho que" (redução falada de "have to")',
      register: 'informal', freq: 'high', functions: ['obligation'],
      usage_note: 'Note que o "v" de "have" vira "f" na redução — é por isso que "hafta" não se parece nada com "have" na escrita.',
      examples: [
        { en: 'I hafta be at work by nine.', pt: 'Eu tenho que estar no trabalho até as nove.' },
        { en: "Does she hafta come too?", pt: 'Ela também tem que vir?' }
      ],
      source: 'Rachel\'s English — pronunciation guide for reductions and linking.'
    },
    {
      id: 'LEX-prob-kinda', form: 'kinda', type: 'chunk', ipa: '/ˈkaɪndə/',
      meaning_en: 'Informal spoken reduction of "kind of," meaning "somewhat."', meaning_pt: '"meio", "meio que" (redução falada de "kind of")',
      register: 'informal', freq: 'high', functions: ['hedging'],
      usage_note: 'Funciona como amortecedor (hedge) parecido com "a little", mas mais casual — "a little" pode ir num e-mail neutro, "kinda" não.',
      examples: [
        { en: "I'm kinda tired.", pt: 'Estou meio cansado.' },
        { en: 'That movie was kinda boring.', pt: 'Aquele filme foi meio chato.' }
      ],
      source: 'Cambridge Dictionary (entrada "kinda").'
    },
    {
      id: 'LEX-prob-dunno', form: 'dunno', type: 'chunk', ipa: '/dəˈnoʊ/',
      meaning_en: 'Informal spoken reduction of "(I) don\'t know."', meaning_pt: '"sei lá", "não sei" (redução falada de "don\'t know")',
      register: 'informal', freq: 'high', functions: ['uncertainty'],
      usage_note: 'Quase sempre substitui só "I don\'t know" — não use para outras pessoas ("she dunno" não existe; seria "she doesn\'t know").',
      examples: [
        { en: 'Dunno, maybe.', pt: 'Sei lá, talvez.' },
        { en: "I dunno what time it starts.", pt: 'Não sei que horas começa.' }
      ],
      source: 'Cambridge Dictionary (entrada "dunno").'
    },
    {
      id: 'LEX-prob-cause', form: "'cause", type: 'chunk', ipa: '/kəz/',
      meaning_en: 'Informal spoken reduction of "because."', meaning_pt: '"pq", "porque" (redução falada de "because")',
      register: 'informal', freq: 'high', functions: ['giving_reasons'],
      usage_note: 'Escrito, é "\'cause" com apóstrofo (nunca "cuz" em contexto sério). Falado, é tão reduzido que quase vira só "kz".',
      examples: [
        { en: "I'm staying in, 'cause I'm exhausted.", pt: 'Vou ficar em casa, porque estou exausto.' },
        { en: "'Cause I said so.", pt: 'Porque eu falei.' }
      ],
      source: 'Merriam-Webster (entrada "cause", uso informal de "because").'
    },
    {
      id: 'LEX-prob-whaddaya', form: 'whaddaya', type: 'chunk', ipa: '/ˈwʌdəjə/',
      meaning_en: 'Informal spoken reduction of "what do you" or "what are you."', meaning_pt: '"o que que você" (redução falada de "what do you" / "what are you")',
      register: 'informal', freq: 'medium', functions: ['asking_opinion'],
      usage_note: 'A forma mais extrema do módulo — praticamente irreconhecível na escrita se você não souber que existe. Foco 100% em RECONHECER, não em produzir.',
      examples: [
        { en: 'Whaddaya think?', pt: 'O que você acha?' },
        { en: 'Whaddaya doing later?', pt: 'O que você vai fazer mais tarde?' }
      ],
      source: 'Referenciado no Documento 4 §3 desta plataforma como exemplo canônico de fala conectada.'
    },
    {
      id: 'LEX-prob-gimme', form: 'gimme', type: 'chunk', ipa: '/ˈɡɪmi/',
      meaning_en: 'Informal spoken reduction of "give me."', meaning_pt: '"me dá" (redução falada de "give me")',
      register: 'informal', freq: 'medium', functions: ['requests'],
      usage_note: 'Direto e informal — perfeito entre amigos, mas soa exigente/rude num contexto que pede educação (aí é "Could you give me...?").',
      examples: [
        { en: 'Gimme a second.', pt: 'Me dá um segundo.' },
        { en: 'Can you gimme a hand with this?', pt: 'Pode me dar uma mãozinha com isso?' }
      ],
      source: 'Cambridge Dictionary (entrada "gimme").'
    },
    {
      id: 'LEX-prob-lemme', form: 'lemme', type: 'chunk', ipa: '/ˈlemi/',
      meaning_en: 'Informal spoken reduction of "let me."', meaning_pt: '"deixa eu" (redução falada de "let me")',
      register: 'informal', freq: 'medium', functions: ['requests'],
      usage_note: 'Combina bem com verbos curtos: "lemme know", "lemme check", "lemme think" — quase um chunk fixo nesses casos.',
      examples: [
        { en: 'Lemme know if you need anything.', pt: 'Me avisa se precisar de alguma coisa.' },
        { en: 'Lemme check my calendar.', pt: 'Deixa eu ver minha agenda.' }
      ],
      source: 'Cambridge Dictionary (entrada "lemme").'
    }
  ],

  recycled: ['LEX-rel-howsitgoing', 'LEX-p0-noproblem', 'LEX-p0-alittle', 'LEX-rel-takecare', 'LEX-emo-lookingforwardto'],

  pronunciation: {
    focus: 'Formas fracas e fala conectada — reconhecer a versão reduzida da forma completa que você já conhece',
    tip_pt: 'O objetivo aqui é o oposto do módulo PRO-A1-03: lá você removia vogais extras que sua boca inventava; aqui você aprende a RECONHECER vogais e consoantes que o inglês nativo já removeu de propósito. Ouça cada par abaixo — primeiro a versão completa e cuidadosa, depois a versão natural e rápida — e note que é a mesma frase, não uma palavra nova.',
    minimal_pairs: [
      { a: 'going to', b: 'gonna', ipa_a: '/ˈɡoʊɪŋ tuː/', ipa_b: '/ˈɡʌnə/', pt: 'forma completa (escrita) × forma falada natural' },
      { a: 'want to', b: 'wanna', ipa_a: '/wɑnt tuː/', ipa_b: '/ˈwʌnə/', pt: 'forma completa × forma falada natural' },
      { a: 'got to', b: 'gotta', ipa_a: '/ɡɑːt tuː/', ipa_b: '/ˈɡɑːtə/', pt: 'forma completa × forma falada natural' },
      { a: 'don\'t know', b: 'dunno', ipa_a: '/doʊnt noʊ/', ipa_b: '/dəˈnoʊ/', pt: 'forma completa × forma falada natural' },
      { a: 'what do you', b: 'whaddaya', ipa_a: '/wʌt duː juː/', ipa_b: '/ˈwʌdəjə/', pt: 'forma completa × forma falada natural' }
    ],
    sentence: "I'm gonna check if I wanna go, but I gotta ask what time — dunno yet."
  },

  l1: [
    {
      id: 'L1-reductions-listening-gap', category: 'listening_decoding',
      pt_trigger: 'Ouvir "gonna", "wanna", "gotta" pela primeira vez em áudio rápido.', wrong: 'Travar ou pedir para repetir mesmo já sabendo "going to", "want to", "got to" por escrito.',
      correct_forms: ['Reconhecer que gonna = going to, wanna = want to, gotta = got to — no ouvido, não só no papel.'],
      why_pt: 'Você "sabe" a palavra por escrito mas seu ouvido nunca foi treinado para a versão falada — é o mesmo problema descrito no Documento 4 §3 (som↔grafia), só que na direção forma-reduzida→forma-completa.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-prob-gonna', 'LEX-prob-wanna', 'LEX-prob-gotta']
    },
    {
      id: 'L1-reductions-wrong-register', category: 'register',
      pt_trigger: 'Escrever "gonna" ou "wanna" num e-mail, numa redação ou numa mensagem para o chefe.', wrong: "I'm gonna send the report tomorrow. (num e-mail profissional)",
      correct_forms: ["I'm going to send the report tomorrow. (escrita, qualquer registro)", "I'm gonna send it tomorrow. (só fala/chat bem informal)"],
      why_pt: 'Filmes, séries e letras de música mostram essas formas o tempo todo, então parecem "normais" para escrever também — mas para um leitor nativo, "gonna" num e-mail de trabalho soa tão fora de lugar quanto "vc" numa carta formal em português.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-prob-gonna', 'LEX-prob-wanna']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas você PODE escrever num e-mail de trabalho neutro?', options: ['going to', 'gonna', 'wanna', 'gotta'], answer: 'going to', why: 'É a única forma completa. As outras três são exclusivamente faladas ou de chat bem informal.' },
    { prompt: 'Qual destas NÃO é uma redução de "have to" ou "has to"?', options: ['hafta', 'gotta', 'kinda', 'gotta finish'], answer: 'kinda', why: '"Kinda" reduz "kind of" (um advérbio de intensidade), não uma obrigação. As outras giram em torno de "ter que".' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga para um amigo que você vai ligar mais tarde, usando a forma reduzida.', must_use: 'LEX-prob-gonna', models: ["I'm gonna call you later.", "We're gonna be late."] },
    { scaffold: 'mid', situation_pt: 'Um amigo pergunta se vocês vão almoçar juntos. Aceite usando uma forma reduzida e diga que também tem que sair cedo.', must_use: 'LEX-prob-wanna', models: ["Yeah, wanna grab lunch at noon? I gotta leave by two though.", "Sure, I wanna go — but I hafta be back by one."] },
    { scaffold: 'low', situation_pt: 'Escreva uma fala curta e natural entre amigos que use pelo menos três formas reduzidas diferentes deste módulo — depois diga em voz alta.', must_use: 'LEX-prob-dunno', models: ["Dunno, maybe. Lemme check and I'll text you 'cause I gotta run.", "I kinda wanna stay in, dunno, I'm a little tired."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I'm gonna check the weather first — if it's nice I wanna go hiking. I gotta finish a work thing on Saturday, but I hafta be done by one. Dunno if it'll rain, 'cause the app keeps changing its mind.",
    translation_pt: 'Eu vou checar o tempo primeiro — se estiver bom eu quero ir fazer trilha. Eu tenho que terminar uma coisa do trabalho no sábado, mas tenho que terminar até a uma. Não sei se vai chover, porque o aplicativo fica mudando de ideia.',
    tips_pt: 'Não tente separar "gonna" em duas sílabas cuidadosas — deixe as palavras grudarem exatamente como no áudio. Errar "bonito" (falar rápido e reduzido) é mais valioso aqui do que acertar "feio" (falar devagar e completo).'
  },

  resources: [
    {
      title: 'Rachel\'s English — How to Pronounce "Gonna" and "Wanna"', provider: 'youtube', media: 'video', role: 'listening',
      url: 'https://rachelsenglish.com/pronounce-gonna-wanna/',
      level: 'B1–B2', duration: '6 min', accent: 'AmE', transcript: true,
      why_pt: 'O canal de referência mundial para redução e fala conectada em inglês americano — e esta página é exatamente sobre os dois primeiros itens deste módulo, com vídeo articulado devagar e depois em velocidade normal.'
    },
    {
      title: 'BBC Learning English — Pronunciation', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A1–B1', duration: '2 min', accent: 'BrE', transcript: true,
      why_pt: 'Contraponto britânico: o inglês britânico também reduz essas formas, mas com timbre vocálico diferente — vale comparar os dois sotaques no mesmo fenômeno.'
    },
    {
      title: 'Friends — qualquer episódio (fala rápida e coloquial entre amigos)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'B1–B2', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Poucas séries têm tanta densidade de "gonna/wanna/gotta" por minuto quanto esta. Assista um trecho pequeno duas vezes: primeiro sem legenda, depois com legenda em inglês para confirmar o que você reconheceu de ouvido.'
    }
  ]
  // Sem recurso externo de shadowing aqui de propósito: o áudio do próprio módulo (acima)
  // é a única fonte que garante EXATAMENTE os dez alvos deste módulo concentrados em poucas
  // frases curtas — nenhuma fonte externa tem essa densidade (Doc 6 §3.2).
});
