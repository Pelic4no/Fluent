/* DAY-A1-01 · Introducing Yourself (A1) */
Content.register({
  id: 'DAY-A1-01',
  minutes: 16, difficulty: 1,

  objectives: [
    { en: 'I can introduce myself: name, origin, job and where I live.', pt: 'Consigo me apresentar: nome, origem, trabalho e onde moro.', skill: 'speaking_production' },
    { en: 'I can ask the same questions back and keep the conversation going.', pt: 'Consigo devolver as mesmas perguntas e manter a conversa.', skill: 'speaking_interaction' },
    { en: 'I can understand a short self-introduction spoken at normal speed.', pt: 'Consigo entender uma apresentação curta em velocidade normal.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Em quantos segundos você se apresenta em português? Agora imagine fazer o mesmo em inglês.',
    prompt_en: 'How long does it take you to introduce yourself in Portuguese?',
    options: ['5 segundos', '15 segundos', '30 segundos', 'Depende de quem pergunta']
  },

  audio: {
    accent: 'AmE', wpm: 110,
    lines: [
      { speaker: 'Maya', text: "Hi, I don't think we've met. I'm Maya." },
      { speaker: 'André', text: "Hi Maya, I'm André. Nice to meet you.", me: true },
      { speaker: 'Maya', text: 'Nice to meet you too. So, what do you do?' },
      { speaker: 'André', text: "I work in tech. I'm a developer. How about you?", me: true },
      { speaker: 'Maya', text: "Oh, cool. I'm a teacher. I teach math at a high school." },
      { speaker: 'André', text: "That sounds tough. Where are you from originally?", me: true },
      { speaker: 'Maya', text: "I'm originally from Chicago, but I live in Austin now. And you?" },
      { speaker: 'André', text: "I'm from Brazil. I've been here for two months.", me: true },
      { speaker: 'Maya', text: 'Two months! How do you like it so far?' },
      { speaker: 'André', text: "I love it, actually. It's very different, but in a good way.", me: true }
    ]
  },

  text: {
    genre: 'post', title: 'The 30-second version of you', coverage: 96,
    body: [
      'Every English speaker has a 30-second version of themselves. It comes out at parties, at work, at the airport. It is almost always the same four pieces: name, job, where you are from, and one small extra thing.',
      'The extra thing matters more than people expect. "[[I work in]] tech" is information. "I work in tech, and I\'m learning to cook" is a conversation. The second half gives the other person somewhere to go.',
      'Notice the order, too. English speakers usually give the small answer first and the detail second: "[[I\'m a]] teacher. I teach math at a high school." Not the whole story at once. The other person asks for the rest — that is how the conversation keeps moving.',
      'And when someone asks [[What do you do?]], they are not asking what you are doing right now. They are asking about your job. It is one of the first {{misunderstandings}} learners have.'
    ],
    glossary: [
      { word: 'misunderstandings', en: 'situations where people understand something wrongly', pt: 'mal-entendidos' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the text mainly about?',
      options: [
        { text: 'How to write a formal CV.', correct: false },
        { text: 'How native speakers structure a short self-introduction.', correct: true, feedback: 'Isso — a estrutura, não só o vocabulário.' },
        { text: 'Why learning English is difficult.', correct: false }
      ], answer: 'How native speakers structure a short self-introduction.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "What do you do?" ask about?',
      options: [
        { text: 'Your job.', correct: true },
        { text: 'What you are doing at this moment.', correct: false, feedback: 'Essa seria "What are you doing?" — a diferença de tempo verbal muda tudo.' },
        { text: 'Your hobbies.', correct: false }
      ], answer: 'Your job.', evidence: 'They are asking about your job.'
    },
    {
      depth: 'explicit_detail', format: 'true_false_notgiven', stem: 'The text says you should tell your whole story at once.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'Not the whole story at once.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer prefer "I work in tech, and I\'m learning to cook"?',
      options: [
        { text: 'Because it is longer.', correct: false },
        { text: 'Because it gives the other person something to ask about.', correct: true, feedback: 'É a lógica da conversa: você entrega um gancho.' },
        { text: 'Because cooking is more interesting than tech.', correct: false }
      ], answer: 'It gives the other person something to ask about.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'In the dialogue, how does André feel about the new country?',
      options: [
        { text: 'Positive, though he notices differences.', correct: true },
        { text: 'Disappointed.', correct: false },
        { text: 'Completely neutral.', correct: false }
      ], answer: 'Positive, though he notices differences.', evidence: "I love it, actually. It's very different, but in a good way."
    }
  ],

  items: [
    {
      id: 'LEX-a1-whatdoyoudo', form: 'What do you do?', type: 'chunk', ipa: '/ˌwɒt dʒuː ˈduː/',
      meaning_en: 'A standard question about someone\'s job.', meaning_pt: 'O que você faz? (profissão)',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'Não é "o que você está fazendo". Essa seria "What are you doing?" — cuidado, o erro é embaraçoso.',
      common_errors: ['What you do?', 'What do you make?'],
      examples: [
        { en: 'So, what do you do?', pt: 'Então, o que você faz?' },
        { en: 'What do you do for a living?', pt: 'Do que você trabalha?' }
      ]
    },
    {
      id: 'LEX-a1-iworkin', form: 'I work in', type: 'chunk', ipa: '/aɪ ˈwɜːk ɪn/',
      meaning_en: 'Say your field or sector.', meaning_pt: 'Eu trabalho na área de…',
      pattern: 'I work in + [ÁREA]', register: 'neutral', freq: 'high',
      usage_note: '"in" para área (tech, finance, education); "at" para empresa (I work at Google); "as" para cargo (I work as a designer).',
      common_errors: ['I work on tech', 'I work in Google'],
      examples: [
        { en: 'I work in tech.', pt: 'Eu trabalho com tecnologia.' },
        { en: 'I work in education, at a public school.', pt: 'Trabalho na área de educação, numa escola pública.' }
      ],
      collocation: { a: 'work', b: 'in tech' }
    },
    {
      id: 'LEX-a1-ima', form: "I'm a", type: 'grammar_pattern', ipa: '/aɪm ə/',
      meaning_en: 'State your profession — English needs the article.', meaning_pt: 'Eu sou (um/uma)…',
      pattern: "I'm a/an + [PROFISSÃO]", register: 'neutral', freq: 'high',
      usage_note: 'Em português dizemos "sou professor". Em inglês o artigo é obrigatório: "I\'m a teacher".',
      common_errors: ['I am teacher', "I'm developer"],
      examples: [
        { en: "I'm a developer.", pt: 'Eu sou desenvolvedor.' },
        { en: "I'm an engineer.", pt: 'Eu sou engenheiro.' }
      ]
    },
    {
      id: 'LEX-a1-howaboutyou', form: 'How about you?', type: 'chunk', ipa: '/ˌhaʊ əˈbaʊt juː/',
      meaning_en: 'Return the same question to the other person.', meaning_pt: 'E você?',
      register: 'informal', freq: 'high', functions: ['keeping_conversation'],
      usage_note: 'É o motor da conversa: devolve a pergunta sem repeti-la inteira. "And you?" também serve.',
      common_errors: ['And you? (correto, mas mais seco)', 'What about of you?'],
      examples: [
        { en: "I'm a developer. How about you?", pt: 'Eu sou desenvolvedor. E você?' },
        { en: 'I love it here. How about you?', pt: 'Eu adoro aqui. E você?' }
      ]
    },
    {
      id: 'LEX-a1-whereareyoufrom', form: 'Where are you from?', type: 'chunk', ipa: '/ˌweər ə juː ˈfrɒm/',
      meaning_en: 'Ask about someone\'s country or city of origin.', meaning_pt: 'De onde você é?',
      register: 'neutral', freq: 'high',
      common_errors: ['From where you are?', 'Where you from? (fala muito informal)'],
      examples: [
        { en: 'Where are you from?', pt: 'De onde você é?' },
        { en: 'Where are you from originally?', pt: 'De onde você é originalmente?' }
      ]
    },
    {
      id: 'LEX-a1-ilivein', form: 'I live in', type: 'chunk', ipa: '/aɪ ˈlɪv ɪn/',
      meaning_en: 'Say where your home is now.', meaning_pt: 'Eu moro em…',
      pattern: 'I live in + [CIDADE/PAÍS]', register: 'neutral', freq: 'high',
      usage_note: '"live in" para cidade/país, "live on" para rua, "live at" para endereço completo.',
      common_errors: ['I live at São Paulo', 'I living in Brazil'],
      examples: [
        { en: 'I live in São Paulo.', pt: 'Eu moro em São Paulo.' },
        { en: 'I live in Brazil, but I work for an American company.', pt: 'Moro no Brasil, mas trabalho para uma empresa americana.' }
      ],
      collocation: { a: 'live', b: 'in São Paulo' }
    },
    {
      id: 'LEX-a1-nicetomeetyoutoo', form: 'Nice to meet you too', type: 'chunk', ipa: '/naɪs tə ˈmiːt juː ˈtuː/',
      meaning_en: 'The standard reply when someone says "Nice to meet you".',
      meaning_pt: 'Prazer em conhecer você também.', register: 'neutral', freq: 'high',
      usage_note: 'O "too" vai no fim. "Too nice to meet you" significa outra coisa completamente.',
      examples: [
        { en: 'Nice to meet you too, Maya.', pt: 'Prazer em conhecer você também, Maya.' }
      ]
    },
    {
      id: 'LEX-a1-sofar', form: 'so far', type: 'chunk', ipa: '/ˌsəʊ ˈfɑː/',
      meaning_en: 'Up to now — the situation could still change.', meaning_pt: 'até agora',
      register: 'neutral', freq: 'high',
      usage_note: 'Sempre no fim da frase. Carrega a ideia de "e pode mudar" — é um dos chunks mais úteis do inglês.',
      examples: [
        { en: 'How do you like it so far?', pt: 'O que você está achando até agora?' },
        { en: "So far, so good.", pt: 'Até agora, tudo bem.' }
      ]
    },
    {
      id: 'LEX-a1-inagoodway', form: 'in a good way', type: 'chunk', ipa: '/ɪn ə ˈɡʊd weɪ/',
      meaning_en: 'Signals that something surprising is actually positive.',
      meaning_pt: 'no bom sentido', register: 'informal', freq: 'mid',
      usage_note: 'Serve para desfazer ambiguidade depois de um adjetivo neutro como "different" ou "intense".',
      examples: [
        { en: "It's very different, but in a good way.", pt: 'É bem diferente, mas no bom sentido.' },
        { en: "She's intense — in a good way.", pt: 'Ela é intensa, no bom sentido.' }
      ]
    },
    {
      id: 'LEX-a1-thatsoundstough', form: 'That sounds tough', type: 'chunk', ipa: '/ðæt ˈsaʊndz ˈtʌf/',
      meaning_en: 'Show that you find what the person described difficult.',
      meaning_pt: 'Parece puxado / difícil.', register: 'informal', freq: 'high', functions: ['empathising'],
      pattern: 'That sounds + [ADJETIVO]',
      usage_note: '"sound" aqui não é ouvir: é "parecer, pelo que você descreveu". O padrão "That sounds + adjetivo" é ouro para reagir sem ter muito o que dizer.',
      common_errors: ['That seems tough (correto mas menos idiomático em fala)', 'It sound tough'],
      examples: [
        { en: 'That sounds tough. How do you manage?', pt: 'Parece puxado. Como você dá conta?' },
        { en: 'That sounds great!', pt: 'Isso parece ótimo!' }
      ]
    }
  ],

  recycled: ['LEX-p0-nicetomeet', 'LEX-p0-imfrom', 'LEX-p0-alittle', 'LEX-p0-whatsyourname'],

  grammar: {
    id: 'GRM-to-be-present',
    name_pt: 'O verbo "to be" e o sujeito obrigatório',
    noticing: [
      "[[I'm]] Maya.",
      "[[I'm a]] teacher.",
      "[[I'm]] originally from Chicago.",
      "It[['s]] very different."
    ],
    question: 'Olhe as quatro frases. O que aparece em TODAS elas e some quando a gente traduz para o português?',
    rule_pt: 'O inglês exige sujeito e exige o verbo "to be". Em português, "Sou professor" e "É diferente" funcionam sem sujeito e às vezes sem artigo. Em inglês, cada frase precisa de: sujeito (I, it, she…) + verbo (am, is, are) + artigo antes de profissão (a/an). Por isso "Is very good" e "I teacher" soam quebrados para um nativo — não é falta de vocabulário, é falta de estrutura obrigatória. Na fala, quase sempre se usa a forma contraída: I\'m, it\'s, you\'re, she\'s.',
    practice: [
      { stem: "___ a developer.", answer: "I'm", alts: ['I am'], pt: 'Eu sou desenvolvedor.' },
      { stem: "___ very different here.", answer: "It's", alts: ['It is'], pt: 'É bem diferente aqui.' },
      { stem: "Where ___ you from?", answer: 'are', pt: 'De onde você é?' },
      { stem: "She ___ a teacher at a high school.", answer: 'is', alts: ["'s"], pt: 'Ela é professora numa escola.' }
    ]
  },

  pronunciation: {
    focus: 'Sílaba tônica em cognatos: o inglês não acentua onde o português acentua',
    tip_pt: 'Palavras parecidas nas duas línguas costumam ter a tônica em lugares diferentes. Errar a tônica derruba mais a compreensão do que errar um som.',
    minimal_pairs: [
      { a: 'HO-tel (PT)', b: 'ho-TEL (EN)', ipa_a: '/oˈtɛw/', ipa_b: '/həʊˈtel/', pt: 'em inglês a força vai na segunda sílaba' },
      { a: 'com-for-TA-ble (PT)', b: 'COMF-ta-ble (EN)', ipa_a: '—', ipa_b: '/ˈkʌmftəbl/', pt: 'inglês come uma sílaba inteira' },
      { a: 'a-DULT (PT)', b: 'A-dult (EN)', ipa_a: '—', ipa_b: '/ˈædʌlt/', pt: 'americano puxa para a primeira' }
    ],
    sentence: "I'm comfortable at this hotel — I'm an adult now."
  },

  l1: [
    {
      id: 'L1-profession-article', category: 'article',
      pt_trigger: 'Eu sou professor.', wrong: 'I am teacher.',
      correct_forms: ["I'm a teacher.", "I'm an engineer."],
      why_pt: 'Português dispensa o artigo antes de profissão; inglês exige. É um erro que não impede o sentido, mas marca o falante imediatamente como estrangeiro.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-a1-ima']
    },
    {
      id: 'L1-what-are-you-doing', category: 'tense_aspect',
      pt_trigger: 'O que você faz? (profissão)', wrong: 'What are you doing?',
      correct_forms: ['What do you do?'],
      why_pt: 'O presente simples em inglês fala do que é permanente (sua profissão); o contínuo fala do agora. Perguntar "What are you doing?" numa festa soa como "o que você está aprontando aí?".',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-a1-whatdoyoudo']
    },
    {
      id: 'L1-work-preposition', category: 'preposition',
      pt_trigger: 'Eu trabalho na Google.', wrong: 'I work in Google.',
      correct_forms: ['I work at Google.', 'I work in tech.'],
      why_pt: 'O português usa "em" para tudo. O inglês separa: "at" + empresa, "in" + setor, "as" + cargo.',
      severity: 'sounds_foreign', related: ['LEX-a1-iworkin']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual não combina com "I work ___"?', options: ['in tech', 'at Google', 'as a designer', 'on teacher'], answer: 'on teacher', why: '"on" se usa para projetos: I work on a new app. Para cargo é "as a".' },
    { prompt: 'Qual não é uma resposta natural a "How about you?"', options: ["I'm a nurse.", "I'm from Brazil.", 'I live in Lisbon.', 'Yes, please.'], answer: 'Yes, please.', why: '"How about you?" devolve a pergunta anterior — pede informação, não um sim/não.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém pergunta o que você faz. Responda com sua área.', must_use: 'LEX-a1-iworkin', models: ['I work in tech.', 'I work in finance, at a small company.'] },
    { scaffold: 'high', situation_pt: 'Diga sua profissão em uma frase completa.', must_use: 'LEX-a1-ima', models: ["I'm a developer.", "I'm a student and I work part-time."] },
    { scaffold: 'mid', situation_pt: 'Você contou onde trabalha. Agora devolva a pergunta para a outra pessoa.', must_use: 'LEX-a1-howaboutyou', models: ['I work in tech. How about you?', "I'm a teacher. How about you?"] },
    { scaffold: 'mid', situation_pt: 'A pessoa diz que trabalha 12 horas por dia. Reaja com empatia.', must_use: 'LEX-a1-thatsoundstough', models: ['Wow, that sounds tough.', 'That sounds tough. How do you manage?'] },
    { scaffold: 'low', situation_pt: 'Você mudou de país há um mês. Alguém pergunta o que você está achando. Responda de forma positiva mas honesta.', must_use: 'LEX-a1-sofar', models: ["So far, I love it. It's very different, but in a good way.", "So far, so good — I'm still getting used to it."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hi, I don't think we've met. I'm Maya. So, what do you do? I work in tech — I'm a developer. How about you? I'm originally from Chicago, but I live in Austin now. How do you like it so far?",
    translation_pt: 'Oi, acho que a gente não se conhece. Sou a Maya. Então, o que você faz? Trabalho com tecnologia — sou desenvolvedor. E você? Sou de Chicago originalmente, mas moro em Austin agora. O que você está achando até agora?',
    tips_pt: 'Repare que "what do you do" sai como um bloco só: /wɒdʒuːduː/. Não tente separar as palavras — imite o bloco inteiro.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva a sua versão de 30 segundos: nome, profissão, de onde você é, onde mora e uma coisa a mais que dê gancho para a conversa continuar.',
    prompt_en: 'Write your own 30-second introduction.',
    goal: 'Um texto que alguém poderia responder com uma pergunta natural.',
    min_length: 40,
    required_items: ['LEX-a1-ima', 'LEX-a1-ilivein', 'LEX-a1-howaboutyou'],
    model_answers: [
      "Hi, I'm André. I'm a developer — I work in tech, mostly with web apps. I'm from Brazil and I live in São Paulo. I'm also learning to cook, badly. How about you?",
      "My name's André. I'm a software engineer. I'm from Brazil, but I live in Lisbon now. I moved here six months ago, and so far I love it. How about you — are you from around here?"
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English Lesson 2: Hello, I\'m Anna', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello-i-am-anna/3230167.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Apresentações repetidas em contextos ligeiramente diferentes — exatamente o tipo de repetição variada que fixa chunk em A1.'
    },
    {
      title: 'BBC — English at Work: introductions', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'A2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Mesmo campo lexical, registro profissional e sotaque britânico. Bom para variar o contexto do que você acabou de aprender.'
    },
    {
      title: 'Friends — "The One Where Monica Gets a Roommate" (piloto)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'O piloto é literalmente sobre personagens se apresentando e contando de onde vêm e o que fazem. Assista com legendas em inglês, não em português.'
    },
    {
      title: 'VOA — Let\'s Learn English Lesson 2 (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello-i-am-anna/3230167.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um único locutor por trecho, fala pausada e transcrição exata: ideal para o primeiro shadowing de frases de apresentação pessoal.'
    }
  ]
});
