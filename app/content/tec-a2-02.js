/* TEC-A2-02 · Messaging, Emojis and Netiquette (A2) */
Content.register({
  id: 'TEC-A2-02',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can write natural text messages in English.', pt: 'Consigo escrever mensagens naturais em inglês.', skill: 'writing' },
    { en: 'I can understand common abbreviations and what they signal.', pt: 'Consigo entender abreviações comuns e o que elas sinalizam.', skill: 'reading' },
    { en: 'I can tell when a message sounds cold without meaning to.', pt: 'Consigo perceber quando uma mensagem soa fria sem querer.', skill: 'writing' }
  ],

  warmup: {
    prompt_pt: 'Você manda "Ok." para um amigo estrangeiro e ele acha que você ficou bravo. Já aconteceu? Por que você acha que acontece?',
    prompt_en: 'You text "Ok." and your friend thinks you are annoyed. Why do you think that happens?'
  },

  audio: {
    accent: 'AmE', wpm: 140,
    lines: [
      { speaker: 'Jo', text: "Hey, did you get my message about Saturday?" },
      { speaker: 'You', text: "I did! Sorry, I meant to reply and forgot.", me: true },
      { speaker: 'Jo', text: "No worries. So are you in?" },
      { speaker: 'You', text: "Yeah, I'm in. What time again?", me: true },
      { speaker: 'Jo', text: "Around seven. I'll text you the address." },
      { speaker: 'You', text: "Perfect. Btw, is Ana coming?", me: true },
      { speaker: 'Jo', text: "She said maybe. She left me on read, honestly." },
      { speaker: 'You', text: "Ha! Classic. I'll ping her later.", me: true },
      { speaker: 'Jo', text: "Thanks. Oh, and don't reply just 'ok' to her." },
      { speaker: 'You', text: "Why not?", me: true },
      { speaker: 'Jo', text: "She reads it as passive aggressive. Add an emoji or something." },
      { speaker: 'You', text: "Noted. I'll send 'sounds good!' instead.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Why "Ok." Sounds Angry', coverage: 95,
    body: [
      'Written English in messages follows rules nobody teaches, and breaking them makes you sound cold, rude or sarcastic when you meant none of it. This is not slang for its own sake — it is how tone survives when there is no face and no voice.',
      'Start with the most consequential rule: a full stop after a short reply reads as annoyance. "[[Ok.]]" and "Fine." feel clipped and final to a native reader, while "ok!", "okay :)" or just "[[sounds good]]" feel warm. Length works the same way — one-word answers to a friendly message read as distance, so English texting compensates by adding exclamation marks, emojis or an extra few words. The person who writes only "Yes." is not being efficient; they are being read as irritated.',
      'The common abbreviations are worth knowing because they are everywhere: [[btw]] (by the way), [[idk]] (I don\'t know), [[imo]] (in my opinion), [[asap]] (as soon as possible), [[nvm]] (never mind), [[rn]] (right now), [[tbh]] (to be honest). Two warnings: [[lol]] no longer means real laughter — it mostly just softens a sentence — and abbreviations belong in casual messages only. In a work email they read as careless.',
      'Then the social vocabulary of messaging itself. "[[Left me on read]]" means someone saw your message and never replied. To "[[ghost]]" someone is to disappear from a conversation entirely. To "[[ping]]" someone is to send a quick message to get their attention, and it is common in both friendly and work contexts. "[[Double text]]" is sending a second message before getting a reply, which some people worry about and most people do anyway.',
      'One genuinely useful repair phrase: "[[sorry, I meant to reply]]". Everyone forgets messages, and English has a standard, blame-free way of coming back after days of silence. It works, and it is far better than pretending you never saw it.',
      'Finally, the emoji rule that surprises learners. In English-speaking workplaces, a thumbs-up 👍 is neutral and normal from a colleague — but among some younger speakers it reads as dismissive, the visual equivalent of "Ok.". When in doubt, words are safer than symbols.'
    ],
    glossary: [
      { word: 'clipped', en: 'short in a way that suggests irritation', pt: 'seco, cortante' },
      { word: 'passive aggressive', en: 'expressing annoyance indirectly', pt: 'passivo-agressivo' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do messaging rules matter, according to the text?',
      options: [
        { text: 'Because tone has to survive without a face or a voice.', correct: true },
        { text: 'Because slang is fashionable.', correct: false },
        { text: 'Because messages must always be short.', correct: false }
      ], answer: 'Tone must survive without face or voice.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does "Ok." sound annoyed?',
      options: [
        { text: 'The full stop makes it read as clipped and final.', correct: true },
        { text: 'Because it is too informal.', correct: false },
        { text: 'Because it is grammatically wrong.', correct: false }
      ], answer: 'The full stop reads as clipped.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "left me on read" mean?',
      options: [
        { text: 'They saw the message and never replied.', correct: true },
        { text: 'They blocked you.', correct: false },
        { text: 'They replied very late.', correct: false }
      ], answer: 'Saw it, never replied.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does the text say about "lol" today?',
      options: [
        { text: 'It mostly softens a sentence rather than meaning real laughter.', correct: true },
        { text: 'It always means genuine laughter.', correct: false },
        { text: 'It is only used in work emails.', correct: false }
      ], answer: 'It softens a sentence.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say one-word answers read as distance?',
      options: [
        { text: 'Because English texting compensates for missing tone with extra warmth.', correct: true },
        { text: 'Because short messages are hard to read.', correct: false },
        { text: 'Because native speakers write very long messages.', correct: false }
      ], answer: 'Texting compensates for missing tone.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says a thumbs-up emoji is read the same way by everyone.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'among some younger speakers it reads as dismissive'
    }
  ],

  items: [
    {
      id: 'LEX-tec2-soundsgood', form: 'Sounds good!', type: 'chunk', ipa: '/ˌsaʊndz ˈɡʊd/',
      meaning_en: 'Warm agreement — the friendly alternative to "ok".',
      meaning_pt: 'Boa! / Por mim, ótimo!', register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'A resposta que substitui "Ok." sem soar fria. Também "sounds great", "works for me", "perfect".',
      examples: [
        { en: "— Seven at my place? — Sounds good!", pt: '— Sete horas na minha casa? — Boa!' },
        { en: 'Sounds good, see you then.', pt: 'Combinado, até lá.' }
      ]
    },
    {
      id: 'LEX-tec2-btw', form: 'btw (by the way)', type: 'chunk', ipa: '/ˌbaɪ ðə ˈweɪ/',
      meaning_en: 'Introduce a side topic.',
      meaning_pt: 'a propósito / aliás', register: 'informal', freq: 'high', functions: ['messaging'],
      usage_note: 'Uma das abreviações mais comuns. Só em mensagem casual — num e-mail de trabalho, escreva por extenso.',
      examples: [
        { en: 'Btw, is Ana coming?', pt: 'A propósito, a Ana vem?' },
        { en: 'By the way, I got your email.', pt: 'Aliás, recebi seu e-mail.' }
      ]
    },
    {
      id: 'LEX-tec2-idk', form: 'idk (I don\'t know)', type: 'chunk', ipa: '/aɪ ˌdəʊnt ˈnəʊ/',
      meaning_en: 'Express uncertainty in a message.',
      meaning_pt: 'sei lá / não sei', register: 'informal', freq: 'high', functions: ['messaging'],
      usage_note: 'Da mesma família de "dunno" na fala. Frequentemente acompanhado de sugestão: "idk, maybe Friday?".',
      examples: [
        { en: 'idk, what do you think?', pt: 'Sei lá, o que você acha?' },
        { en: "idk yet, I'll check tonight.", pt: 'Ainda não sei, vejo hoje à noite.' }
      ]
    },
    {
      id: 'LEX-tec2-tbh', form: 'tbh (to be honest)', type: 'chunk', ipa: '/tə biː ˈɒnɪst/',
      meaning_en: 'Signal a frank opinion.',
      meaning_pt: 'sinceramente / pra ser honesto', register: 'informal', freq: 'high', functions: ['messaging', 'hedging'],
      usage_note: 'Suaviza opinião possivelmente indesejada. ⚠️ Lembre que o "h" de "honest" é MUDO: /ˈɒnɪst/.',
      examples: [
        { en: "tbh I'd rather stay in.", pt: 'Sinceramente, prefiro ficar em casa.' },
        { en: 'To be honest, I forgot.', pt: 'Pra ser honesto, eu esqueci.' }
      ]
    },
    {
      id: 'LEX-tec2-asap', form: 'asap (as soon as possible)', type: 'chunk', ipa: '/eɪ es eɪ ˈpiː/',
      meaning_en: 'Urgently, at the earliest opportunity.',
      meaning_pt: 'o quanto antes', register: 'informal', freq: 'high', functions: ['messaging'],
      usage_note: 'Lida letra a letra ou como "ei-sap". ⚠️ Soa exigente — num pedido educado, prefira "when you get a chance".',
      examples: [
        { en: 'Could you send it asap?', pt: 'Pode mandar o quanto antes?' },
        { en: "I'll do it asap.", pt: 'Faço o quanto antes.' }
      ]
    },
    {
      id: 'LEX-tec2-leftmeonread', form: 'left me on read', type: 'chunk', ipa: '/ˌleft miː ɒn ˈred/',
      meaning_en: 'Saw the message and did not reply.',
      meaning_pt: 'me deixou no vácuo (visualizou e não respondeu)', register: 'informal', freq: 'high', functions: ['messaging'],
      usage_note: '"Read" aqui é particípio, pronunciado /red/, não /riːd/. Expressão recente e muito usada entre jovens.',
      examples: [
        { en: 'She left me on read, honestly.', pt: 'Ela me deixou no vácuo, sinceramente.' },
        { en: 'He read it and never replied.', pt: 'Ele viu e nunca respondeu.' }
      ]
    },
    {
      id: 'LEX-tec2-ghost', form: 'to ghost someone', type: 'chunk', ipa: '/tə ˈɡəʊst/',
      meaning_en: 'Disappear from a conversation without explanation.',
      meaning_pt: 'sumir / dar um perdido', register: 'informal', freq: 'high', functions: ['messaging'],
      usage_note: 'Mais forte que "left on read": é desaparecer de vez. Usado sobretudo em contexto de namoro, mas também com amigos.',
      examples: [
        { en: 'He ghosted me after two dates.', pt: 'Ele sumiu depois de dois encontros.' },
        { en: "I didn't ghost you, I swear — I was just busy.", pt: 'Eu não sumi, juro — só estava ocupado.' }
      ]
    },
    {
      id: 'LEX-tec2-ping', form: 'to ping someone', type: 'chunk', ipa: '/tə ˈpɪŋ/',
      meaning_en: 'Send a quick message to get attention.',
      meaning_pt: 'dar um toque / chamar', register: 'informal', freq: 'high', functions: ['messaging'],
      usage_note: 'Serve em contexto de amizade e de trabalho. Sugere mensagem curta e sem cerimônia: "I\'ll ping you when I\'m there".',
      examples: [
        { en: "I'll ping her later.", pt: 'Vou dar um toque nela mais tarde.' },
        { en: 'Ping me when you arrive.', pt: 'Me chama quando chegar.' }
      ]
    },
    {
      id: 'LEX-tec2-imeanttoreply', form: 'Sorry, I meant to reply', type: 'chunk', ipa: '/ˈsɒri aɪ ˌment tə rɪˈplaɪ/',
      meaning_en: 'Apologise for a late reply without excuses.',
      meaning_pt: 'Desculpa, eu ia responder', register: 'informal', freq: 'high', functions: ['apologising'],
      usage_note: '"Meant to" = tive a intenção mas não fiz. Fórmula padrão e sem culpa para voltar depois de dias em silêncio.',
      examples: [
        { en: 'Sorry, I meant to reply and forgot.', pt: 'Desculpa, eu ia responder e esqueci.' },
        { en: "Sorry for the late reply — I meant to answer yesterday.", pt: 'Desculpa a demora — eu ia responder ontem.' }
      ]
    },
    {
      id: 'LEX-tec2-noted', form: 'Noted', type: 'chunk', ipa: '/ˈnəʊtɪd/',
      meaning_en: 'I have understood and registered that.',
      meaning_pt: 'Anotado. / Entendido.', register: 'informal', freq: 'medium', functions: ['confirming'],
      usage_note: '⚠️ Cuidado com o tom: entre amigos é neutro, mas sozinho e seco num contexto de trabalho pode soar frio como "Ok.".',
      examples: [
        { en: "Noted. I'll send 'sounds good' instead.", pt: 'Anotado. Vou mandar "boa" no lugar.' },
        { en: 'Noted, thanks!', pt: 'Entendido, obrigado!' }
      ]
    }
  ],

  recycled: ['LEX-prob-dunno', 'LEX-prob-kinda', 'LEX-rel3-imin', 'LEX-day5-illtextyou', 'LEX-tec-login', 'LEX-fun3-worksforme', 'LEX-p0-noproblem'],

  grammar: {
    id: 'GRM-meant-to',
    name_pt: '"meant to", "supposed to", "about to": intenção, obrigação e iminência',
    noticing: [
      "I [[meant to]] reply and forgot.",
      "We were [[supposed to]] meet at seven.",
      "I was [[about to]] text you.",
      "You're [[not supposed to]] use abbreviations at work."
    ],
    question: 'Três estruturas com "to". Uma é intenção não cumprida, outra é obrigação, outra é algo prestes a acontecer. Qual é qual?',
    rule_pt: 'Três padrões muito frequentes em mensagem, todos com verbo base depois de "to". **meant to** = eu pretendia, mas não fiz: "I meant to reply" (e não respondi). **supposed to** = era esperado, por regra ou combinação: "we were supposed to meet at seven" (e talvez não tenhamos encontrado). **about to** = prestes a: "I was about to text you" (ia fazer naquele instante). O erro brasileiro típico é usar o passado simples e perder a nuance: dizer "I forgot to reply" não comunica que você teve a intenção, e é justamente essa intenção que torna o pedido de desculpa aceitável em inglês.',
    practice: [
      { stem: "I ___ to reply but I forgot.", answer: 'meant', pt: 'Eu ia responder mas esqueci.' },
      { stem: "We were ___ to meet at seven.", answer: 'supposed', pt: 'A gente era para se encontrar às sete.' },
      { stem: "I was ___ to text you!", answer: 'about', pt: 'Eu ia te mandar mensagem agora!' },
      { stem: "You're not ___ to use slang in a work email.", answer: 'supposed', pt: 'Não é para usar gíria em e-mail de trabalho.' }
    ]
  },

  pronunciation: {
    focus: 'Abreviações quando ditas em voz alta, e o "read" que muda de som',
    tip_pt: 'Algumas abreviações escritas migraram para a fala, e cada uma tem sua regra. "ASAP" pode ser lida letra a letra ou como palavra ("ei-sap"). "LOL" quase sempre é lida como palavra, /lɒl/. Já "btw", "idk" e "tbh" praticamente só existem escritas — dizer as letras em voz alta soa estranho. E a armadilha sonora do módulo: em "left me on read", o "read" é o PARTICÍPIO e soa /red/, igual à cor "red" — não /riːd/ como o infinitivo.',
    minimal_pairs: [
      { a: 'read (particípio)', b: 'read (infinitivo)', ipa_a: '/red/', ipa_b: '/riːd/', pt: 'mesma grafia, sons diferentes' },
      { a: 'honest (h mudo)', b: 'honest (com h)', ipa_a: '/ˈɒnɪst/', ipa_b: '/ˈhɒnɪst/', pt: 'o "h" não se pronuncia' },
      { a: 'ghost', b: 'gost', ipa_a: '/ɡəʊst/', ipa_b: '/ɡɒst/', pt: 'ditongo /əʊ/, o "h" é mudo' },
      { a: 'meant', b: 'mean', ipa_a: '/ment/', ipa_b: '/miːn/', pt: 'passado tem vogal curta' }
    ],
    sentence: "Sorry, I meant to reply — she left me on read, tbh. I'll ping her later."
  },

  l1: [
    {
      id: 'L1-messaging-cold-ok', category: 'pragmatic',
      pt_trigger: 'Responder "Ok" ou "Sim" a um convite de amigo.', wrong: 'Ok. · Yes. · Fine.',
      correct_forms: ['Sounds good!', 'Yeah, I\'m in!', 'Perfect, see you then :)'],
      why_pt: 'Em português "Ok" é neutro. Em inglês escrito, resposta de uma palavra com ponto final lê-se como irritação. O custo de acrescentar duas palavras ou um emoji é zero; o custo de não acrescentar é ser lido como bravo.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-tec2-soundsgood']
    },
    {
      id: 'L1-messaging-abbrev-at-work', category: 'register',
      pt_trigger: 'Escrever para o chefe.', wrong: 'Hi, idk if you saw my email, could you check asap? tbh it\'s urgent',
      correct_forms: ["Hi, I'm not sure if you saw my email — could you take a look when you get a chance? It's fairly urgent."],
      why_pt: 'Abreviações de mensagem em e-mail profissional passam descuido, do mesmo modo que "vc" numa carta formal em português. E "asap" com o chefe soa exigente.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-tec2-btw', 'LEX-tec2-asap']
    },
    {
      id: 'L1-messaging-forgot-vs-meant', category: 'pragmatic',
      pt_trigger: 'Desculpa, esqueci de responder.', wrong: 'Sorry, I forgot to answer you.',
      correct_forms: ['Sorry, I meant to reply and forgot.', 'Sorry for the late reply!'],
      why_pt: 'Não está errado, mas "I forgot" sozinho soa como se a pessoa não importasse. "I meant to reply" comunica que você tinha intenção — é essa nuance que faz o pedido de desculpa funcionar.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-tec2-imeanttoreply']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual resposta soa FRIA para um amigo?', options: ['Ok.', 'Sounds good!', "Yeah, I'm in!", 'Perfect, see you then'], answer: 'Ok.', why: 'Uma palavra com ponto final lê-se como irritação em inglês escrito.' },
    { prompt: 'Qual NÃO cabe num e-mail de trabalho?', options: ['tbh', 'To be honest', 'I think', 'In my opinion'], answer: 'tbh', why: 'Abreviações de mensagem passam descuido em contexto profissional.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um amigo propõe sábado às sete. Aceite sem soar frio.', must_use: 'LEX-tec2-soundsgood', models: ['Sounds good! See you then.', "Sounds good — I'm in!"] },
    { scaffold: 'high', situation_pt: 'Você sumiu por três dias. Volte à conversa.', must_use: 'LEX-tec2-imeanttoreply', models: ['Sorry, I meant to reply and forgot!', 'Sorry for the late reply — I meant to answer on Monday.'] },
    { scaffold: 'mid', situation_pt: 'Diga que vai falar com alguém depois, usando gíria de mensagem.', must_use: 'LEX-tec2-ping', models: ["I'll ping her later.", "I'll ping him tonight and let you know."] },
    { scaffold: 'mid', situation_pt: 'Dê uma opinião sincera suavizada, numa mensagem casual.', must_use: 'LEX-tec2-tbh', models: ["tbh I'd rather stay in this weekend.", "tbh, idk if I can make it."] },
    { scaffold: 'low', situation_pt: 'Escreva uma conversa de mensagens de 6 a 8 linhas entre amigos, usando pelo menos três abreviações e evitando qualquer resposta que soe fria.', must_use: 'LEX-tec2-btw', models: ["— Hey, did you get my msg about Saturday? — I did! Sorry, I meant to reply and forgot 😅 — No worries! So are you in? — Yeah I'm in! What time again? — Around 7, I'll text you the address. — Perfect. Btw is Ana coming? — She said maybe, tbh she left me on read — Ha! Classic. I'll ping her later. — Sounds good!", "— hey! long time — I know, sorry, I meant to reply weeks ago 😬 — lol no worries. free this weekend? — idk yet, I'll check tonight and ping you — sounds good! btw did you move already? — yeah, last month! tbh it was exhausting"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I did! Sorry, I meant to reply and forgot. Yeah, I'm in. What time again? Perfect. Btw, is Ana coming? Ha! Classic. I'll ping her later. Noted. I'll send 'sounds good' instead.",
    translation_pt: 'Recebi! Desculpa, eu ia responder e esqueci. Sim, tô dentro. Que horas mesmo? Perfeito. A propósito, a Ana vem? Ha! Clássico. Vou dar um toque nela depois. Anotado. Vou mandar "boa" no lugar.',
    tips_pt: 'Repare que "btw" e "tbh" são ditos por extenso quando falados, mesmo sendo abreviados por escrito. Repita mantendo o ritmo leve — mensagem casual falada em voz alta soa rápida e sem pausas cerimoniosas.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva DUAS versões da mesma mensagem, com 60 palavras no total. Primeiro para um amigo, em registro casual com abreviações e calor. Depois a mesma informação para o seu chefe, sem abreviações e sem soar frio. O conteúdo: você não vai poder ir a um compromisso de sábado e precisa remarcar.',
    prompt_en: 'Write the same message twice: once to a friend (casual) and once to your boss (professional).',
    goal: 'Perceber na prática que o conteúdo é o mesmo e o registro muda tudo.',
    min_length: 60,
    required_items: ['LEX-tec2-imeanttoreply', 'LEX-tec2-soundsgood', 'LEX-tec2-tbh'],
    model_answers: [
      "TO A FRIEND:\nHey! Sorry, I meant to reply earlier 😅 tbh I don't think I can make Saturday anymore — something came up with my family. Btw are you free the week after? Idk your schedule but I'd love to reschedule. Ping me whenever!\n\nTO MY BOSS:\nHi Marina,\nApologies for the slow reply. Unfortunately I won't be able to attend Saturday's session — a family commitment came up. Would the following weekend work instead? I'm free on both days and happy to fit around your schedule.\nThanks for understanding,\nAndré",
      "TO A FRIEND:\nhey!! sorry, meant to reply yesterday and totally forgot 🙈 can't do Saturday anymore tbh, I'm covering a shift. free the week after? sounds good either way, just ping me\n\nTO MY BOSS:\nHi Tom,\nSorry for the delay in getting back to you. I'm afraid I can no longer make Saturday, as I've been asked to cover a shift. Could we move it to the following week? I'm available any day that suits you. Thanks!"
    ]
  },

  resources: [
    {
      title: 'BBC — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios de 3 minutos sobre uma expressão coloquial de cada vez, muitas delas nascidas em redes sociais. Formato curto e com transcrição.'
    },
    {
      title: 'BBC — 6 Minute English: social media and language', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Vários episódios discutem como a escrita digital mudou o inglês — o tema exato deste módulo, discutido por nativos.'
    },
    {
      title: 'Ted Lasso — mensagens e mal-entendidos de tom entre personagens', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Ted_Lasso',
      level: 'B1', duration: '30 min', accent: 'AmE', transcript: false,
      why_pt: 'A série gira em torno de tom e mal-entendido entre culturas — americanos e britânicos lendo a mesma mensagem de formas opostas. Dicção clara e legendas em inglês.'
    },
    {
      title: 'BBC — The English We Speak (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Falante único e transcrição exata. Repita atento ao "read" /red/ e ao "honest" sem h.'
    }
  ]
});
