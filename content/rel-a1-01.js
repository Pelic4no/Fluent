/* REL-A1-01 · Greetings and Goodbyes (A1) */
Content.register({
  id: 'REL-A1-01',
  minutes: 15, difficulty: 1,

  objectives: [
    { en: 'I can greet people correctly in different situations.', pt: 'Consigo cumprimentar em diferentes situações.', skill: 'speaking_interaction' },
    { en: 'I can answer "How are you?" like a native, not like a textbook.', pt: 'Consigo responder "How are you?" como nativo, não como livro didático.', skill: 'speaking_interaction' },
    { en: 'I can end a conversation without it feeling abrupt.', pt: 'Consigo encerrar uma conversa sem soar brusco.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Alguém diz "How are you?" na rua, passando por você. Qual a resposta certa?',
    prompt_en: 'Someone says "How are you?" as they walk past. What do you say?',
    options: ['I am fine, thank you, and you?', 'Good, thanks!', 'Conto minha semana', 'Nada — sigo andando']
  },

  audio: {
    accent: 'AmE', wpm: 125,
    lines: [
      { speaker: 'Kim', text: 'Hey! How\'s it going?' },
      { speaker: 'You', text: 'Good, thanks. How about you?', me: true },
      { speaker: 'Kim', text: 'Not bad. Busy week, but I can\'t complain.' },
      { speaker: 'You', text: 'I know the feeling. How was your weekend?', me: true },
      { speaker: 'Kim', text: 'Pretty quiet, actually. I just stayed home. You?' },
      { speaker: 'You', text: 'Same here. I needed it.', me: true },
      { speaker: 'Kim', text: 'Yeah, definitely. Anyway, I should get going — I\'ve got a call at two.' },
      { speaker: 'You', text: 'Sure, no worries. Good to see you.', me: true },
      { speaker: 'Kim', text: 'You too! Take care.' },
      { speaker: 'You', text: 'See you around.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'How are you? is not a question', coverage: 96,
    body: [
      'The first thing to understand about English greetings is that [[How are you?]] is not really a question. It is the second half of "hello". The expected answer is short, positive and immediately returned: "Good, thanks. [[How about you?]]"',
      'Learners who answer honestly and at length — describing their week, their back pain, their commute — are not being rude. They are answering a question that was never asked. Native speakers do the same thing in the opposite direction when they learn Portuguese and take "tudo bem?" literally.',
      'The second thing is that goodbyes have a warning shot. English speakers do not simply stop talking. They signal the end first: "[[I should get going]]", "Anyway…", "I\'ll let you go." Then they close: "[[Take care]]", "[[Good to see you]]", "[[See you around]]".',
      'Skipping the warning shot is what makes a learner\'s goodbye feel abrupt. It is not the words — it is the missing step. And the fix costs one sentence.'
    ],
    glossary: [
      { word: 'commute', en: 'the daily journey between home and work', pt: 'deslocamento diário até o trabalho' },
      { word: 'abrupt', en: 'sudden and unfriendly', pt: 'brusco' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main point about "How are you?"',
      options: [
        { text: 'It is a greeting, not a real question.', correct: true },
        { text: 'It should always be answered honestly.', correct: false },
        { text: 'It is only used by close friends.', correct: false }
      ], answer: 'It is a greeting, not a real question.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is a "warning shot" in a goodbye?',
      options: [
        { text: 'A sentence that signals the conversation is ending.', correct: true },
        { text: 'A joke told before leaving.', correct: false },
        { text: 'An apology.', correct: false }
      ], answer: 'A sentence that signals the conversation is ending.', evidence: 'They signal the end first.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer mention "tudo bem?"',
      options: [
        { text: 'To show the same misunderstanding happens in both directions.', correct: true },
        { text: 'To criticise Portuguese speakers.', correct: false },
        { text: 'Because it is a translation of "How are you?".', correct: false }
      ], answer: 'To show the same misunderstanding happens in both directions.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks learners who answer at length are being rude.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'They are not being rude.'
    }
  ],

  items: [
    {
      id: 'LEX-rel-howsitgoing', form: "How's it going?", type: 'chunk', ipa: '/ˌhaʊz ɪt ˈɡəʊɪŋ/',
      meaning_en: 'An informal greeting — the same as "How are you?"', meaning_pt: 'Como vai? / E aí?',
      register: 'informal', freq: 'high', functions: ['greeting'],
      usage_note: 'Não é sobre o andamento de alguma coisa — é só "oi". A resposta é curta: "Good", "Not bad", "Pretty good".',
      common_errors: ['How is going?', "How's going it?"],
      examples: [
        { en: "Hey! How's it going?", pt: 'Oi! Como vai?' },
        { en: "How's it going? — Good, thanks.", pt: 'Como vai? — Bem, obrigado.' }
      ]
    },
    {
      id: 'LEX-rel-goodthanks', form: 'Good, thanks', type: 'chunk', ipa: '/ˈɡʊd ˈθæŋks/',
      meaning_en: 'The standard short answer to a greeting.', meaning_pt: 'Bem, obrigado.',
      register: 'informal', freq: 'high', functions: ['responding'],
      usage_note: '"I am fine, thank you, and you?" é gramaticalmente perfeito e soa a livro de 1985. Na vida real: "Good, thanks. How about you?"',
      common_errors: ['I am fine, thank you (rígido demais)', 'Good, thank you very much'],
      examples: [
        { en: 'Good, thanks. How about you?', pt: 'Bem, obrigado. E você?' },
        { en: "Good, thanks — busy, but good.", pt: 'Bem, obrigado — corrido, mas bem.' }
      ]
    },
    {
      id: 'LEX-rel-notbad', form: 'Not bad', type: 'chunk', ipa: '/ˌnɒt ˈbæd/',
      meaning_en: 'Fine, actually quite good — English understatement.', meaning_pt: 'Nada mal. / Vou bem.',
      register: 'informal', freq: 'high', functions: ['responding'],
      usage_note: 'Cuidado: "not bad" em inglês costuma significar BOM, não medíocre. É understatement, especialmente britânico.',
      examples: [
        { en: 'Not bad. Busy week, but I can\'t complain.', pt: 'Vou bem. Semana corrida, mas não posso reclamar.' },
        { en: "— How was the film? — Not bad!", pt: '— Como foi o filme? — Bem bom!' }
      ]
    },
    {
      id: 'LEX-rel-cantcomplain', form: "I can't complain", type: 'chunk', ipa: '/aɪ kɑːnt kəmˈpleɪn/',
      meaning_en: 'Things are fine — a modest, friendly answer.', meaning_pt: 'Não posso reclamar.',
      register: 'informal', freq: 'mid', functions: ['responding'],
      usage_note: 'Transmite modéstia e boa vontade ao mesmo tempo. Muito usado depois de mencionar algo pesado.',
      examples: [
        { en: "Busy week, but I can't complain.", pt: 'Semana corrida, mas não posso reclamar.' },
        { en: "Work is hard right now, but I can't complain.", pt: 'O trabalho está pesado, mas não posso reclamar.' }
      ]
    },
    {
      id: 'LEX-rel-iknowthefeeling', form: 'I know the feeling', type: 'chunk', ipa: '/aɪ ˈnəʊ ðə ˈfiːlɪŋ/',
      meaning_en: 'Show you have experienced the same thing.', meaning_pt: 'Sei bem como é.',
      register: 'informal', freq: 'mid', functions: ['empathising'],
      usage_note: 'Um dos jeitos mais baratos de soar natural: mostra empatia sem exigir vocabulário novo.',
      examples: [
        { en: 'I know the feeling. Mine was the same.', pt: 'Sei bem como é. O meu foi igual.' },
        { en: "Long week? I know the feeling.", pt: 'Semana longa? Sei bem como é.' }
      ]
    },
    {
      id: 'LEX-rel-ishouldgetgoing', form: 'I should get going', type: 'chunk', ipa: '/aɪ ʃəd ɡet ˈɡəʊɪŋ/',
      meaning_en: 'Signal politely that you are about to leave.', meaning_pt: 'Preciso ir andando.',
      register: 'informal', freq: 'high', functions: ['closing'],
      usage_note: 'É o "tiro de aviso" antes da despedida. Sem ele, o adeus soa brusco. Sempre acompanhado de um motivo curto.',
      common_errors: ['I need to go now (correto, mas mais seco)', 'I go now'],
      examples: [
        { en: "Anyway, I should get going — I've got a call at two.", pt: 'Enfim, preciso ir — tenho uma ligação às duas.' },
        { en: 'I should get going, it\'s late.', pt: 'Preciso ir andando, está tarde.' }
      ]
    },
    {
      id: 'LEX-rel-goodtoseeyou', form: 'Good to see you', type: 'chunk', ipa: '/ˌɡʊd tə ˈsiː juː/',
      meaning_en: 'Warm goodbye to someone you already know.', meaning_pt: 'Bom te ver.',
      register: 'neutral', freq: 'high', functions: ['closing'],
      usage_note: 'Use com quem você já conhece. Para quem você acabou de conhecer, é "Nice to meet you".',
      common_errors: ['Nice to meet you (para alguém que você já conhece)'],
      examples: [
        { en: 'Good to see you. Take care.', pt: 'Bom te ver. Se cuida.' },
        { en: 'It was good to see you again.', pt: 'Foi bom te ver de novo.' }
      ]
    },
    {
      id: 'LEX-rel-takecare', form: 'Take care', type: 'chunk', ipa: '/ˌteɪk ˈkeə/',
      meaning_en: 'A warm, common goodbye.', meaning_pt: 'Se cuida.',
      register: 'informal', freq: 'high', functions: ['closing'],
      usage_note: 'Serve tanto para amigos quanto para colegas. Neutro e caloroso ao mesmo tempo.',
      examples: [
        { en: 'Take care! See you next week.', pt: 'Se cuida! Até semana que vem.' },
        { en: 'Take care of yourself.', pt: 'Cuide-se.' }
      ]
    },
    {
      id: 'LEX-rel-seeyouaround', form: 'See you around', type: 'chunk', ipa: '/ˌsiː juː əˈraʊnd/',
      meaning_en: 'Goodbye, with no specific next meeting planned.',
      meaning_pt: 'A gente se vê por aí.', register: 'informal', freq: 'high', functions: ['closing'],
      usage_note: 'Use quando não há próximo encontro marcado. Se houver: "See you on Friday", "See you then".',
      examples: [
        { en: 'See you around!', pt: 'A gente se vê por aí!' },
        { en: 'Alright, see you around.', pt: 'Beleza, a gente se vê.' }
      ]
    },
    {
      id: 'LEX-rel-noworries', form: 'No worries', type: 'chunk', ipa: '/ˌnəʊ ˈwʌriz/',
      meaning_en: "It's fine — don't apologise.", meaning_pt: 'Tranquilo. / Sem problema.',
      register: 'informal', freq: 'high', functions: ['reassuring'],
      usage_note: 'Originalmente australiano, hoje universal. Serve como "de nada" e como "não tem problema".',
      examples: [
        { en: 'Sure, no worries.', pt: 'Claro, tranquilo.' },
        { en: "— Sorry I'm late! — No worries.", pt: '— Desculpa o atraso! — Sem problema.' }
      ]
    }
  ],

  recycled: ['LEX-a1-howaboutyou', 'LEX-p0-nicetomeet', 'LEX-ptx-samehere', 'LEX-a1-sofar'],

  grammar: {
    id: 'GRM-short-answers',
    name_pt: 'Respostas curtas: por que o inglês não repete a frase inteira',
    noticing: [
      "— How's it going? — [[Good, thanks.]]",
      "— How was your weekend? — [[Pretty quiet, actually.]]",
      "— Busy? — [[Not bad.]]",
      "— See you Friday? — [[Sure.]]"
    ],
    question: 'Nenhuma dessas respostas é uma frase completa. Isso é preguiça, ou é regra?',
    rule_pt: 'Em conversa, o inglês responde com o mínimo necessário. Repetir a estrutura da pergunta ("I am fine, thank you, and how are you?") soa a exercício de escola, não a conversa. A resposta natural pega só a palavra-chave e devolve a pergunta com uma expressão curta: "How about you?", "You?", "And yourself?". Isso não é informalidade — é o padrão em qualquer registro. O que muda com a formalidade é o vocabulário, não o tamanho.',
    practice: [
      { stem: "— How's it going? — ___, thanks.", answer: 'Good', alts: ['Not bad', 'Fine'], pt: '— Como vai? — Bem, obrigado.' },
      { stem: "— How was your weekend? — Pretty quiet. ___?", answer: 'You', alts: ['How about you', 'And you'], pt: '— E o seu?' },
      { stem: "— Sorry I'm late! — No ___.", answer: 'worries', alts: ['problem'], pt: '— Sem problema.' },
      { stem: "I should get ___ — I have a call.", answer: 'going', pt: 'Preciso ir andando — tenho uma ligação.' }
    ]
  },

  pronunciation: {
    focus: 'A entonação que faz "How are you?" soar como saudação e não como interrogatório',
    tip_pt: 'Na saudação, "How are you?" desce no fim e sai rápido, quase colado: /haʊəˈjuː/. Se você separa as três palavras e sobe no fim, soa como se estivesse genuinamente preocupado com a saúde da pessoa.',
    minimal_pairs: [
      { a: "How are you? ↘ (rápido)", b: 'How ARE you? ↗ (lento)', ipa_a: 'saudação', ipa_b: 'preocupação real', pt: 'a mesma frase, duas funções' },
      { a: "How's it going?", b: 'Howzit going?', ipa_a: '/haʊz ɪt ˈɡəʊɪŋ/', ipa_b: '/ˈhaʊzɪt ˈɡəʊɪŋ/', pt: 'na fala vira um bloco' }
    ],
    sentence: "Hey, how's it going? Good, thanks — how about you?"
  },

  l1: [
    {
      id: 'L1-fine-thank-you', category: 'pragmatic',
      pt_trigger: 'Estou bem, obrigado, e você?', wrong: 'I am fine, thank you, and you?',
      correct_forms: ['Good, thanks. How about you?', 'Not bad — you?'],
      why_pt: 'Não está errado, mas é a frase que todo curso ensina e nenhum nativo usa em conversa espontânea. Marca imediatamente "aluno de inglês". A versão real é mais curta e usa contrações.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-rel-goodthanks']
    },
    {
      id: 'L1-abrupt-goodbye', category: 'pragmatic',
      pt_trigger: 'Tenho que ir. Tchau.', wrong: 'I go now. Bye.',
      correct_forms: ["I should get going — good to see you. Take care!", "Anyway, I'll let you go. See you around."],
      why_pt: 'Falta o "tiro de aviso". Em inglês, encerrar sem sinalizar antes soa a desinteresse ou irritação. Uma frase resolve.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-rel-ishouldgetgoing']
    },
    {
      id: 'L1-nice-to-meet-again', category: 'pragmatic',
      pt_trigger: 'Prazer em ver você de novo.', wrong: 'Nice to meet you again.',
      correct_forms: ['Good to see you again.', 'Nice to see you again.'],
      why_pt: '"meet" é para a primeira vez. Da segunda em diante é "see". Erro pequeno e muito notado.',
      severity: 'sounds_foreign', related: ['LEX-rel-goodtoseeyou']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual não é uma despedida?', options: ['Take care', 'See you around', 'Good to see you', "How's it going?"], answer: "How's it going?", why: 'É saudação de abertura, não de fechamento.' },
    { prompt: 'Qual resposta a "How are you?" soa de livro didático?', options: ['Good, thanks.', 'Not bad.', 'I am fine, thank you, and you?', "Can't complain."], answer: 'I am fine, thank you, and you?', why: 'Gramaticalmente perfeita, socialmente datada. Nativos contraem e encurtam.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um colega diz "How\'s it going?". Responda e devolva.', must_use: 'LEX-rel-goodthanks', models: ['Good, thanks. How about you?', 'Good, thanks — you?'] },
    { scaffold: 'high', situation_pt: 'Alguém conta que teve uma semana pesada. Mostre que você entende.', must_use: 'LEX-rel-iknowthefeeling', models: ['I know the feeling.', 'I know the feeling — same here.'] },
    { scaffold: 'mid', situation_pt: 'Você está numa conversa mas precisa sair. Avise antes de se despedir.', must_use: 'LEX-rel-ishouldgetgoing', models: ["Anyway, I should get going — I've got a meeting.", "I should get going, but it was good to see you."] },
    { scaffold: 'mid', situation_pt: 'Encerre a conversa de forma calorosa com alguém que você já conhecia.', must_use: 'LEX-rel-goodtoseeyou', models: ['Good to see you. Take care!', 'Good to see you — see you around.'] },
    { scaffold: 'low', situation_pt: 'Escreva a despedida completa: aviso + motivo + fechamento caloroso, em duas frases.', must_use: 'LEX-rel-takecare', models: ["Anyway, I should get going — I've got a call at two. Good to see you, take care!", "I'll let you go. Take care, and see you around."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hey! How's it going? Good, thanks. How about you? Not bad. Busy week, but I can't complain. I know the feeling. Anyway, I should get going. Good to see you. Take care! See you around.",
    translation_pt: 'Oi! Como vai? Bem, obrigado. E você? Vou bem. Semana corrida, mas não posso reclamar. Sei bem como é. Enfim, preciso ir. Bom te ver. Se cuida! A gente se vê.',
    tips_pt: 'Este é o esqueleto completo de uma conversa social de 20 segundos: abrir, trocar, fechar. Repita até o ritmo ficar automático — a fluência aqui é de velocidade, não de vocabulário.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva um diálogo curto: você encontra um colega no corredor, trocam duas ou três falas e se despedem. Inclua o "tiro de aviso" antes da despedida.',
    prompt_en: 'Write a short corridor conversation with a proper closing.',
    goal: 'Uma conversa que começa e termina sem soar brusca.',
    min_length: 55,
    required_items: ['LEX-rel-howsitgoing', 'LEX-rel-goodthanks', 'LEX-rel-ishouldgetgoing'],
    model_answers: [
      "— Hey! How's it going?\n— Good, thanks. How about you?\n— Not bad. Long week, but I can't complain.\n— I know the feeling.\n— Anyway, I should get going — I've got a call at two.\n— Sure, no worries. Good to see you.\n— You too. Take care!",
      "— Morning! How's it going?\n— Pretty good, thanks — you?\n— Same here. Busy, but fine.\n— Listen, I should get going, I'm late for a meeting. Good to see you!\n— Take care. See you around."
    ]
  },

  resources: [
    {
      title: 'BBC — The English We Speak: greetings and small talk', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Expressões coloquiais explicadas em 3 minutos, com transcrição. Ideal para ver as mesmas funções em inglês britânico.'
    },
    {
      title: 'VOA — Let\'s Learn English: greetings', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/4729',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Repetição das mesmas fórmulas em situações levemente diferentes — que é exatamente o que fixa saudação como bloco.'
    },
    {
      title: 'Extra English — qualquer episódio (cumprimentos entre os personagens)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Feita para aprendizes: os personagens se cumprimentam e se despedem com muita frequência, em ritmo compreensível.'
    },
    {
      title: 'BBC — The English We Speak (mesma lição, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Falante único por trecho, áudio limpo e transcrição exata — perfeito para o primeiro shadowing em inglês britânico.'
    }
  ]
});
