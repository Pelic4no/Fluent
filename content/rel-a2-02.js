/* REL-A2-02 · Making and Refusing Invitations (A2) */
Content.register({
  id: 'REL-A2-02',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can invite someone casually without sounding formal or awkward.', pt: 'Consigo convidar alguém de forma casual, sem soar formal nem esquisito.', skill: 'speaking_interaction' },
    { en: 'I can accept an invitation with real enthusiasm.', pt: 'Consigo aceitar um convite com entusiasmo de verdade.', skill: 'speaking_interaction' },
    { en: 'I can say no without damaging the relationship.', pt: 'Consigo dizer não sem estragar a relação.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Pense na última vez que você recusou um convite em português. Você disse só "não posso"? Ou acrescentou alguma coisa antes e depois?',
    prompt_en: 'The last time you turned down an invitation, did you just say no — or did you add something around it?'
  },

  audio: {
    accent: 'AmE', wpm: 132,
    lines: [
      { speaker: 'Chris', text: "Hey, a few of us are grabbing dinner Friday. You wanna come?" },
      { speaker: 'You', text: "Ooh, I'd love to, but I've got my sister's thing that night. Bad timing.", me: true },
      { speaker: 'Chris', text: "No worries at all. Next time." },
      { speaker: 'You', text: "Can I take a rain check? I really do wanna go.", me: true },
      { speaker: 'Chris', text: "For sure. We do this like once a month anyway." },
      { speaker: 'You', text: "Perfect. Count me in for the next one.", me: true },
      { speaker: 'Chris', text: "Cool. Oh — are you free Sunday? A bunch of us are hiking." },
      { speaker: 'You', text: "Sunday works. I'm down. What time?", me: true },
      { speaker: 'Chris', text: "Early, like eight. Is that too brutal?" },
      { speaker: 'You', text: "Nah, I'm in. I'll text you Saturday to confirm.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'How to Say No in English Without Sounding Cold', coverage: 95,
    body: [
      'Inviting people in English is easier than learners expect. You do not need "Would you like to accompany me to dinner?" Almost every real invitation is short and casual: "[[Do you wanna]] grab dinner?", "[[Are you free]] Sunday?", "A few of us are going — you in?" The casual form is not rude. It is the default, and the formal version can actually create distance you did not intend.',
      'Accepting is even simpler. "[[I\'m down]]" and "[[I\'m in]]" both mean yes with enthusiasm, and both are extremely common in American English. "[[Count me in]]" is the same idea, slightly stronger. What matters is that you sound positive — a flat "yes, okay" reads as reluctant, even when you are genuinely happy to go.',
      'Refusing is where it gets delicate, and where a direct translation from Portuguese does the most damage. "No, I can\'t" is grammatically fine and socially cold. English wraps a refusal in three parts: regret, reason, repair. Regret is "[[I\'d love to, but]]…" Reason is short and vague — "I\'ve got a thing that night" is a complete and acceptable explanation. Repair is the part Brazilians most often drop: "[[Can I take a rain check?]]" or "Count me in for the next one."',
      'That third part is doing the real work. Without it, the other person cannot tell whether you are busy or simply not interested, and after two refusals they stop asking. The repair signals "the answer is no, the relationship is fine" — and it costs you five words.'
    ],
    glossary: [
      { word: 'reluctant', en: 'not wanting to do something', pt: 'relutante, a contragosto' },
      { word: 'repair', en: 'here: the phrase that protects the relationship after a refusal', pt: 'reparo (a frase que preserva a relação)' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What are the three parts of an English refusal, according to the text?',
      options: [
        { text: 'Regret, reason, repair.', correct: true },
        { text: 'Apology, excuse, apology again.', correct: false },
        { text: 'A firm no, then a change of subject.', correct: false }
      ], answer: 'Regret, reason, repair.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How detailed does the reason need to be?',
      options: [
        { text: 'Short and vague — "I\'ve got a thing that night" is enough.', correct: true },
        { text: 'Very detailed, or it sounds like a lie.', correct: false },
        { text: 'It must include the exact time and place.', correct: false }
      ], answer: 'Short and vague.', evidence: '"I\'ve got a thing that night" is a complete and acceptable explanation.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which part do Brazilian learners most often leave out?',
      options: [
        { text: 'The repair.', correct: true },
        { text: 'The regret.', correct: false },
        { text: 'The reason.', correct: false }
      ], answer: 'The repair.', evidence: 'Repair is the part Brazilians most often drop.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the text say the repair matters so much?',
      options: [
        { text: 'Without it, people cannot tell if you are busy or uninterested, and stop inviting you.', correct: true },
        { text: 'Because it makes the refusal legally binding.', correct: false },
        { text: 'Because it makes the invitation formal.', correct: false }
      ], answer: 'Without it, people stop asking.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks the formal invitation style is the safest choice.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'the formal version can actually create distance you did not intend.'
    }
  ],

  items: [
    {
      id: 'LEX-rel3-doyouwanna', form: 'Do you wanna…?', type: 'chunk', ipa: '/dʒə ˈwɒnə/',
      meaning_en: 'The standard casual invitation: "would you like to…?"',
      meaning_pt: 'Você quer…? / Bora…?', register: 'informal', freq: 'high', functions: ['inviting'],
      pattern: 'Do you wanna + [VERBO BASE]?',
      usage_note: 'Na fala rápida, "Do you" quase some: soa como "d\'you wanna" ou só "wanna grab lunch?". Escrever "wanna" só em chat informal — no resto, "want to".',
      examples: [
        { en: 'Do you wanna grab dinner Friday?', pt: 'Você quer jantar sexta?' },
        { en: 'Wanna come with us?', pt: 'Quer vir com a gente?' }
      ]
    },
    {
      id: 'LEX-rel3-areyoufree', form: 'Are you free…?', type: 'chunk', ipa: '/ə juː ˈfriː/',
      meaning_en: 'Ask whether someone is available at a given time.',
      meaning_pt: 'Você está livre…?', register: 'neutral', freq: 'high', functions: ['inviting'],
      pattern: 'Are you free + [DIA / HORÁRIO]?',
      usage_note: 'Serve tanto para amigos quanto para trabalho — é o convite mais versátil do módulo. Note: "free" aqui é disponível, não gratuito.',
      examples: [
        { en: 'Are you free Sunday?', pt: 'Você está livre domingo?' },
        { en: 'Are you free around seven?', pt: 'Você está livre lá pelas sete?' }
      ]
    },
    {
      id: 'LEX-rel3-imdown', form: "I'm down", type: 'chunk', ipa: '/aɪm ˈdaʊn/',
      meaning_en: 'Casual, enthusiastic yes — "I want to do that."',
      meaning_pt: 'Tô dentro. / Bora.', register: 'informal', freq: 'high', functions: ['accepting'],
      usage_note: 'Apesar de "down", não tem nada de negativo nem triste — é entusiasmo. Muito comum em AmE entre amigos; evite em contexto profissional.',
      examples: [
        { en: "— Wanna get pizza? — I'm down.", pt: '— Quer comer pizza? — Tô dentro.' },
        { en: "I'm down for whatever.", pt: 'Tô dentro pra qualquer coisa.' }
      ],
      source: 'Merriam-Webster (entrada "down", sentido informal "ready and willing").'
    },
    {
      id: 'LEX-rel3-imin', form: "I'm in", type: 'chunk', ipa: '/aɪm ˈɪn/',
      meaning_en: 'I will join — count me as participating.',
      meaning_pt: 'Tô dentro. / Vou sim.', register: 'informal', freq: 'high', functions: ['accepting'],
      usage_note: 'Praticamente sinônimo de "I\'m down", mas soa um pouco mais neutro e funciona também em plano de trabalho ("I\'m in for the Tuesday session").',
      examples: [
        { en: "Count me in — I'm in.", pt: 'Pode contar comigo — tô dentro.' },
        { en: "If you're going, I'm in.", pt: 'Se você vai, eu vou.' }
      ]
    },
    {
      id: 'LEX-rel3-countmein', form: 'Count me in', type: 'chunk', ipa: '/ˌkaʊnt miː ˈɪn/',
      meaning_en: 'Include me in the plan.',
      meaning_pt: 'Pode contar comigo.', register: 'informal', freq: 'high', functions: ['accepting'],
      usage_note: 'Ótimo para aceitar convites futuros ou coletivos ("count me in for the next one"). O oposto existe e é igualmente comum: "count me out".',
      examples: [
        { en: 'Count me in for the next one.', pt: 'Pode contar comigo na próxima.' },
        { en: "Dinner Friday? Count me in.", pt: 'Jantar sexta? Pode contar comigo.' }
      ]
    },
    {
      id: 'LEX-rel3-idlovetobut', form: "I'd love to, but…", type: 'chunk', ipa: '/aɪd ˈlʌv tuː bʌt/',
      meaning_en: 'The standard soft opening of a refusal.',
      meaning_pt: 'Eu adoraria, mas…', register: 'neutral', freq: 'high', functions: ['refusing'],
      pattern: "I'd love to, but + [MOTIVO CURTO]",
      usage_note: 'É a peça mais importante da recusa. Sem ela, "I can\'t" soa seco. O "but" já avisa que vem um não — ninguém se ilude.',
      examples: [
        { en: "I'd love to, but I've got something that night.", pt: 'Eu adoraria, mas tenho um compromisso naquela noite.' },
        { en: "I'd love to, but I'm out of town.", pt: 'Eu adoraria, mas vou estar viajando.' }
      ]
    },
    {
      id: 'LEX-rel3-igotathing', form: "I've got a thing", type: 'chunk', ipa: '/aɪv ɡɒt ə ˈθɪŋ/',
      meaning_en: 'A deliberately vague way to say you have another commitment.',
      meaning_pt: 'Tenho um compromisso. / Tenho uma parada.', register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: 'A vagueza é intencional e socialmente aceita — você não deve explicações detalhadas. Detalhar demais é que soa a desculpa inventada.',
      examples: [
        { en: "I've got a thing Friday night.", pt: 'Tenho um compromisso sexta à noite.' },
        { en: "Sorry, I've got a family thing.", pt: 'Desculpa, tenho um compromisso de família.' }
      ]
    },
    {
      id: 'LEX-rel3-raincheck', form: 'Can I take a rain check?', type: 'chunk', ipa: '/kən aɪ teɪk ə ˈreɪn tʃek/',
      meaning_en: 'I cannot come now, but I want to accept the same invitation later.',
      meaning_pt: 'Fica pra próxima? / Posso deixar pra outra vez?', register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: 'Vem do beisebol: ingresso de jogo cancelado por chuva, válido para outra data. Nada a ver com previsão do tempo — é a peça de "reparo" da recusa.',
      examples: [
        { en: 'Can I take a rain check?', pt: 'Fica pra próxima?' },
        { en: "I'll have to take a rain check on tonight.", pt: 'Vou ter que deixar hoje à noite pra outra vez.' }
      ],
      source: 'Cambridge Dictionary (entrada "rain check").'
    },
    {
      id: 'LEX-rel3-nexttime', form: 'Next time', type: 'chunk', ipa: '/ˌnekst ˈtaɪm/',
      meaning_en: 'A short, friendly way to accept someone\'s refusal.',
      meaning_pt: 'Fica pra próxima.', register: 'informal', freq: 'high', functions: ['refusing', 'reassuring'],
      usage_note: 'É a resposta padrão de quem convidou, ao ouvir um não. Curta de propósito: alongar faria o outro se sentir culpado.',
      examples: [
        { en: 'No worries — next time.', pt: 'Tranquilo — fica pra próxima.' },
        { en: 'Next time for sure!', pt: 'Na próxima com certeza!' }
      ]
    },
    {
      id: 'LEX-rel3-workforme', form: 'works for me', type: 'chunk', ipa: '/ˈwɜːks fə miː/',
      meaning_en: 'That time or plan is convenient for me.',
      meaning_pt: 'Por mim, tudo bem. / Funciona pra mim.', register: 'neutral', freq: 'high', functions: ['accepting', 'making_plans'],
      pattern: '[DIA / HORÁRIO] + works for me',
      usage_note: 'Funciona igualmente bem com amigos e no trabalho — é a forma mais eficiente de confirmar horário sem repetir a frase inteira.',
      examples: [
        { en: 'Sunday works for me.', pt: 'Domingo funciona pra mim.' },
        { en: 'Eight works for me — see you then.', pt: 'Oito funciona pra mim — até lá.' }
      ]
    }
  ],

  recycled: ['LEX-prob-wanna', 'LEX-prob-gonna', 'LEX-rel-noworries', 'LEX-rel2-catchup', 'LEX-rel2-comeby', 'LEX-p0-thankyou'],

  grammar: {
    id: 'GRM-would-love-to',
    name_pt: '"I\'d love to" e o infinitivo que some no fim',
    noticing: [
      "— Wanna come? — [[I'd love to.]]",
      "[[I'd love to, but]] I've got a thing.",
      "— Are you free Sunday? — [[I'd like to,]] but I can't.",
      "I really do [[wanna go]]."
    ],
    question: 'Em "I\'d love to", onde está o verbo principal? Por que a frase termina em "to" e parece incompleta?',
    rule_pt: 'Quando o verbo já está claro pelo contexto, o inglês corta tudo depois de "to" e para ali. "Would you like to come?" → "I\'d love to." (subentende-se "come"). Isso se chama infinitivo reduzido, e é obrigatório na conversa — repetir o verbo inteiro ("I would love to come to the dinner") soa pesado e um pouco formal demais. Regra prática: mantenha o "to" e corte o resto. Só um caso não leva "to": depois de "I\'m down" e "I\'m in", que não pedem verbo nenhum.',
    practice: [
      { stem: "— Wanna grab coffee? — I'd love ___.", answer: 'to', pt: '— Quer tomar um café? — Eu adoraria.' },
      { stem: "I'd love to, ___ I've got a thing that night.", answer: 'but', pt: 'Eu adoraria, mas tenho um compromisso.' },
      { stem: "— Are you free Sunday? — Sunday ___ for me.", answer: 'works', pt: '— Livre domingo? — Domingo funciona pra mim.' },
      { stem: "Count me ___ for the next one.", answer: 'in', pt: 'Pode contar comigo na próxima.' }
    ]
  },

  pronunciation: {
    focus: 'O convite inteiro vira um bloco: "Do you wanna" some quase completamente',
    tip_pt: 'Ninguém diz "Do you want to come?" com quatro palavras separadas. O bloco inteiro colapsa para algo como "d\'ya wanna come?" — e às vezes só "wanna come?". O mesmo acontece com a recusa: "I would love to" nunca aparece por extenso, é sempre "I\'d love to". Treine ouvindo o par: à esquerda a versão de livro, à direita o que sai de uma boca nativa.',
    minimal_pairs: [
      { a: 'Do you want to come?', b: "D'ya wanna come?", ipa_a: '/duː juː wɒnt tuː ˈkʌm/', ipa_b: '/dʒə ˈwɒnə kʌm/', pt: 'livro × real' },
      { a: 'I would love to', b: "I'd love to", ipa_a: '/aɪ wʊd lʌv tuː/', ipa_b: '/aɪd ˈlʌv tuː/', pt: 'livro × real' },
      { a: 'I have got a thing', b: "I've got a thing", ipa_a: '/aɪ hæv ɡɒt ə θɪŋ/', ipa_b: '/aɪv ɡɒt ə ˈθɪŋ/', pt: 'livro × real' },
      { a: "I'm down", b: "I'm in", ipa_a: '/aɪm ˈdaʊn/', ipa_b: '/aɪm ˈɪn/', pt: 'dois "sins" quase idênticos' }
    ],
    sentence: "D'ya wanna grab dinner Friday? I'd love to, but I've got a thing. Can I take a rain check?"
  },

  l1: [
    {
      id: 'L1-refusal-bare-no', category: 'pragmatic',
      pt_trigger: 'Recusar um convite dizendo só que não pode.', wrong: "No, I can't. · I can't go.",
      correct_forms: ["I'd love to, but I've got a thing that night. Can I take a rain check?", "Ah, I can't that day — but count me in for the next one."],
      why_pt: 'Em português, "não vou poder" já vem com entonação e contexto que suavizam. Em inglês escrito ou dito com neutralidade, "I can\'t" sozinho lê-se como desinteresse. Faltam a lamentação na frente e o reparo atrás.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-rel3-idlovetobut', 'LEX-rel3-raincheck']
    },
    {
      id: 'L1-refusal-overexplain', category: 'pragmatic',
      pt_trigger: 'Justificar a recusa em detalhes para não parecer grosseiro.', wrong: "I can't because my cousin is arriving at 6pm and then we have to drive to my aunt's house and…",
      correct_forms: ["I'd love to, but I've got a family thing.", "Can't that night — family stuff. Rain check?"],
      why_pt: 'O impulso é bom, mas o efeito é inverso: em inglês, explicação longa demais soa a desculpa inventada. A vagueza ("a thing", "family stuff") é o padrão educado.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-rel3-igotathing']
    },
    {
      id: 'L1-invite-too-formal', category: 'register',
      pt_trigger: 'Convidar um amigo para jantar.', wrong: 'Would you like to accompany me to dinner? · Do you accept to have dinner with me?',
      correct_forms: ['Wanna grab dinner Friday?', 'Are you free Friday? A few of us are getting dinner.'],
      why_pt: '"Accompany" existe, mas pertence a convite formal ou escrito. Entre amigos, a formalidade cria distância — o efeito é o oposto do pretendido. E "accept to" não existe em inglês.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-rel3-doyouwanna', 'LEX-rel3-areyoufree']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas NÃO é uma forma de aceitar?', options: ["I'm down", "I'm in", 'Count me in', 'Can I take a rain check?'], answer: 'Can I take a rain check?', why: 'É recusa com reparo — adia para outra vez. As outras três aceitam na hora.' },
    { prompt: 'Qual recusa está incompleta em inglês?', options: ["No, I can't.", "I'd love to, but I've got a thing.", "Can't that night — rain check?", "I'd love to, but I'm away. Next time!"], answer: "No, I can't.", why: 'Falta a lamentação na frente e o reparo atrás. Sozinha, soa a desinteresse.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Convide um amigo para jantar na sexta, de forma casual.', must_use: 'LEX-rel3-doyouwanna', models: ['Do you wanna grab dinner Friday?', 'Wanna get dinner on Friday?'] },
    { scaffold: 'high', situation_pt: 'Alguém te chama para uma trilha domingo e você quer muito ir. Aceite com entusiasmo.', must_use: 'LEX-rel3-imdown', models: ["I'm down! What time?", "Sunday? I'm down."] },
    { scaffold: 'mid', situation_pt: 'Você não pode ir à festa de sábado. Recuse começando pela lamentação.', must_use: 'LEX-rel3-idlovetobut', models: ["I'd love to, but I've got a thing Saturday.", "I'd love to, but I'm out of town that weekend."] },
    { scaffold: 'mid', situation_pt: 'Você acabou de recusar. Agora acrescente o reparo, para deixar claro que quer ser convidado de novo.', must_use: 'LEX-rel3-raincheck', models: ['Can I take a rain check?', 'Rain check? I really do wanna go.'] },
    { scaffold: 'low', situation_pt: 'Escreva a recusa completa em três movimentos — lamentação, motivo curto e reparo — em duas frases.', must_use: 'LEX-rel3-igotathing', models: ["Ah, I'd love to, but I've got a thing that night. Can I take a rain check?", "I'd love to, but I've got a family thing Saturday — count me in for the next one though!"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hey, a few of us are grabbing dinner Friday. You wanna come? Ooh, I'd love to, but I've got a thing that night. Bad timing. Can I take a rain check? For sure — next time. Perfect, count me in for the next one.",
    translation_pt: 'Ei, alguns de nós vão jantar sexta. Quer vir? Ah, eu adoraria, mas tenho um compromisso naquela noite. Que timing ruim. Fica pra próxima? Com certeza — na próxima. Perfeito, pode contar comigo na próxima.',
    tips_pt: 'Preste atenção no "Ooh" do começo: esse som de lamentação genuína faz metade do trabalho social da recusa. Recusar em inglês é tanto entonação quanto palavra — repita imitando a emoção, não só as sílabas.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma troca de mensagens de 4 a 6 falas: um amigo te convida para algo, você recusa em três movimentos (lamentação, motivo, reparo) e ele responde. Depois ele convida para outra coisa e você aceita.',
    prompt_en: 'Write a short message exchange: one refusal (with repair) and one enthusiastic acceptance.',
    goal: 'Uma recusa que deixa claro que você quer ser convidado de novo.',
    min_length: 60,
    required_items: ['LEX-rel3-idlovetobut', 'LEX-rel3-raincheck', 'LEX-rel3-imdown'],
    model_answers: [
      "— Hey, we're grabbing dinner Friday. Wanna come?\n— Ooh, I'd love to, but I've got a family thing that night. Can I take a rain check?\n— No worries, next time!\n— Please do. Actually, are you free Sunday?\n— Yeah, Sunday works for me.\n— Perfect, I'm down. I'll text you Saturday.",
      "— A few of us are going to that new place Friday. You in?\n— I'd love to, but I've got a thing. Bad timing. Rain check?\n— For sure.\n— Count me in for the next one though — I really do wanna go.\n— Cool, we do this every month. Sunday hike?\n— Sunday works. I'm in."
    ]
  },

  resources: [
    {
      title: 'BBC — The English We Speak: convites e expressões sociais', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Muitos episódios cobrem exatamente esse tipo de expressão idiomática social. O contraponto britânico importa aqui: o "não" britânico é ainda mais indireto que o americano.'
    },
    {
      title: 'Brooklyn Nine-Nine — os convites entre colegas', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Brooklyn_Nine-Nine',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Fala rápida e muito coloquial entre colegas que também são amigos — "I\'m in", "I\'m down" e recusas com desculpa aparecem constantemente. Legendas em inglês.'
    },
    {
      title: 'Friends — os planos que sempre dão errado', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Metade dos episódios gira em torno de alguém convidando, aceitando ou furando um compromisso. É o campo lexical deste módulo em estado puro.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único, ritmo controlado e transcrição exata — o formato certo para repetir convites e recusas até a entonação de lamentação sair natural.'
    }
  ]
});
