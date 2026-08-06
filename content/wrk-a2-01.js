/* WRK-A2-01 · Jobs and Workplaces (A2) */
Content.register({
  id: 'WRK-A2-01',
  minutes: 16, difficulty: 2,

  objectives: [
    { en: 'I can describe my job, my team and what I am responsible for.', pt: 'Consigo descrever meu trabalho, meu time e do que sou responsável.', skill: 'speaking_production' },
    { en: 'I can talk about my working day and my company.', pt: 'Consigo falar do meu dia de trabalho e da minha empresa.', skill: 'speaking_production' },
    { en: 'I can understand someone describing their job at normal speed.', pt: 'Consigo entender alguém descrevendo o trabalho em velocidade normal.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Alguém pergunta: "So what do you do?" — quanto tempo você levaria para responder em inglês?',
    prompt_en: 'How long would it take you to answer "What do you do?"',
    options: ['Respondo na hora', 'Uns segundos pensando', 'Travo', 'Respondo, mas com 3 palavras']
  },

  audio: {
    accent: 'AmE', wpm: 135,
    lines: [
      { speaker: 'Dan', text: 'So what do you do, exactly? I know you work in tech, but that covers a lot.' },
      { speaker: 'You', text: "I'm a back-end developer. I'm in charge of the payments system.", me: true },
      { speaker: 'Dan', text: 'Nice. Big team?' },
      { speaker: 'You', text: "Not really. There are six of us. I report to the tech lead, and we work closely with the product team.", me: true },
      { speaker: 'Dan', text: 'And what does a normal day look like?' },
      { speaker: 'You', text: "We have a standup at nine, then I'm mostly heads-down until lunch. Afternoons are meetings, unfortunately.", me: true },
      { speaker: 'Dan', text: 'Sounds familiar. Do you enjoy it?' },
      { speaker: 'You', text: "Most of the time, yeah. The work is interesting. The deadlines are less fun.", me: true },
      { speaker: 'Dan', text: 'Ha. How long have you been there?' },
      { speaker: 'You', text: "About two years. I'm due for a review next month, actually.", me: true }
    ]
  },

  text: {
    genre: 'email', title: 'Introducing yourself to a new team', coverage: 95,
    body: [
      'Subject: Hello from the new back-end dev',
      'Hi everyone,',
      'I\'m André, and I joined the payments team on Monday. A quick introduction so you know who to blame.',
      'I\'ve been working as a back-end developer for about six years, mostly in fintech. Before this I was at a smaller company, where I [[was in charge of]] the whole API layer — which sounds impressive until you learn there were three of us.',
      'Here, I [[report to]] Marina, and I\'ll [[be working closely with]] the product team on the new checkout flow. My first job is to understand why the retry logic exists before I try to change it. I\'ve been told there is a story behind it.',
      'A bit about how I work: I\'m [[heads-down]] in the mornings and much better at meetings after lunch. If something is urgent, message me directly rather than emailing — I check messages far more often.',
      'Please [[feel free to]] grab me if you need anything, especially in the first few weeks when I still have the excuse of being new.',
      'Looking forward to working with you all.',
      'André'
    ],
    glossary: [
      { word: 'fintech', en: 'the financial technology industry', pt: 'setor de tecnologia financeira' },
      { word: 'retry logic', en: 'code that repeats a failed operation', pt: 'lógica de nova tentativa' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the purpose of this email?',
      options: [
        { text: 'To introduce himself and explain how he works.', correct: true },
        { text: 'To report a technical problem.', correct: false },
        { text: 'To request a meeting.', correct: false }
      ], answer: 'To introduce himself and explain how he works.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Who does André report to?',
      options: [{ text: 'Marina', correct: true }, { text: 'The product team', correct: false }, { text: 'Nobody — he leads the team', correct: false }],
      answer: 'Marina', evidence: 'I report to Marina'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How does he prefer to be contacted about urgent things?',
      options: [{ text: 'Direct message', correct: true }, { text: 'Email', correct: false }, { text: 'In a meeting', correct: false }],
      answer: 'Direct message', evidence: 'message me directly rather than emailing'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does he mention "there were three of us"?',
      options: [
        { text: 'To be modest about a title that sounds bigger than it was.', correct: true },
        { text: 'To complain about his old company.', correct: false },
        { text: 'To explain why he left.', correct: false }
      ], answer: 'To be modest about a title that sounds bigger than it was.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How would you describe the tone of the email?',
      options: [
        { text: 'Friendly and lightly self-deprecating.', correct: true },
        { text: 'Formal and distant.', correct: false },
        { text: 'Anxious.', correct: false }
      ], answer: 'Friendly and lightly self-deprecating.'
    }
  ],

  items: [
    {
      id: 'LEX-wrk-inchargeof', form: 'be in charge of', type: 'chunk', ipa: '/biː ɪn ˈtʃɑːdʒ əv/',
      meaning_en: 'Have responsibility for something or someone.',
      meaning_pt: 'ser responsável por', register: 'neutral', freq: 'high',
      pattern: 'be in charge of + [ÁREA / PESSOAS]',
      usage_note: 'Preposição fixa: "of". "In charge for" não existe. Sinônimo: "be responsible for".',
      common_errors: ['in charge for', 'in charge to'],
      examples: [
        { en: "I'm in charge of the payments system.", pt: 'Sou responsável pelo sistema de pagamentos.' },
        { en: 'She was in charge of a team of ten.', pt: 'Ela era responsável por um time de dez pessoas.' }
      ],
      collocation: { a: 'in charge', b: 'of the project' }
    },
    {
      id: 'LEX-wrk-reportto', form: 'report to', type: 'phrasal_verb', ipa: '/rɪˈpɔːt tuː/',
      meaning_en: 'Have someone as your direct manager.', meaning_pt: 'se reportar a, ter como chefe direto',
      register: 'neutral', freq: 'high',
      pattern: 'report to + [PESSOA / CARGO]',
      usage_note: 'Nada a ver com fazer relatórios. É pura hierarquia: quem é seu chefe direto.',
      common_errors: ['report for', 'answer to my boss (correto mas mais informal)'],
      examples: [
        { en: 'I report to the tech lead.', pt: 'Eu me reporto ao líder técnico.' },
        { en: 'Who do you report to?', pt: 'Quem é seu chefe direto?' }
      ]
    },
    {
      id: 'LEX-wrk-workcloselywith', form: 'work closely with', type: 'collocation', ipa: '/wɜːk ˈkləʊsli wɪð/',
      meaning_en: 'Collaborate a lot with a person or team.',
      meaning_pt: 'trabalhar em contato próximo com', register: 'neutral', freq: 'high',
      usage_note: '"closely" é a colocação padrão com "work". "Work near" seria proximidade física, outra coisa.',
      common_errors: ['work close with', 'work together with (redundante)'],
      examples: [
        { en: 'We work closely with the product team.', pt: 'Trabalhamos em contato próximo com o time de produto.' },
        { en: "I'll be working closely with Marina.", pt: 'Vou trabalhar bem próximo da Marina.' }
      ],
      collocation: { a: 'work', b: 'closely with' }
    },
    {
      id: 'LEX-wrk-thereareofus', form: 'There are … of us', type: 'grammar_pattern', ipa: '/ðeər ɑː … əv ˈʌs/',
      meaning_en: 'Say how many people are in your group.',
      meaning_pt: 'Somos … pessoas.', register: 'informal', freq: 'high',
      pattern: 'There are + [NÚMERO] + of us',
      usage_note: 'O português diz "somos seis"; o inglês não aceita "we are six" nesse sentido — soa como idade ou pontuação.',
      common_errors: ['We are six', 'We are six people'],
      examples: [
        { en: 'There are six of us on the team.', pt: 'Somos seis no time.' },
        { en: 'There were only three of us in the office.', pt: 'Só tinha nós três no escritório.' }
      ]
    },
    {
      id: 'LEX-wrk-headsdown', form: 'heads-down', type: 'idiom', ipa: '/ˌhedz ˈdaʊn/',
      meaning_en: 'Focused, doing deep work without interruptions.',
      meaning_pt: 'concentrado, na produção', register: 'informal', freq: 'mid', domains: ['tech'],
      usage_note: 'Muito comum em ambientes de tecnologia. "Heads-down time" é o bloco protegido de foco.',
      examples: [
        { en: "I'm mostly heads-down until lunch.", pt: 'Fico concentrado até a hora do almoço.' },
        { en: 'I need a couple of heads-down hours.', pt: 'Preciso de umas duas horas de foco.' }
      ]
    },
    {
      id: 'LEX-wrk-whatdoesadaylooklike', form: 'What does a normal day look like?', type: 'chunk', ipa: '/wɒt dəz ə ˈnɔːml ˈdeɪ lʊk ˈlaɪk/',
      meaning_en: 'Ask someone to describe their routine.',
      meaning_pt: 'Como é um dia normal?', register: 'informal', freq: 'high',
      pattern: 'What does + [SUBSTANTIVO] + look like?',
      usage_note: 'O padrão "What does X look like?" é altamente produtivo no trabalho: "What does the timeline look like?", "What does the budget look like?"',
      common_errors: ['How is a normal day?', 'What is a normal day like? (correto, mas menos usado em fala)'],
      examples: [
        { en: 'What does a normal day look like for you?', pt: 'Como é um dia normal para você?' },
        { en: 'What does the roadmap look like?', pt: 'Como está o roadmap?' }
      ]
    },
    {
      id: 'LEX-wrk-howlonghaveyoubeen', form: 'How long have you been there?', type: 'chunk', ipa: '/ˌhaʊ ˈlɒŋ həv juː biːn ðeə/',
      meaning_en: 'Ask about duration up to now.', meaning_pt: 'Há quanto tempo você está aí?',
      register: 'neutral', freq: 'high',
      usage_note: 'Present perfect obrigatório: a situação começou no passado e continua. "How long are you there?" está errado.',
      common_errors: ['How long are you there?', 'How much time you are there?'],
      examples: [
        { en: 'How long have you been there?', pt: 'Há quanto tempo você está lá?' },
        { en: "I've been there for about two years.", pt: 'Estou lá há uns dois anos.' }
      ]
    },
    {
      id: 'LEX-wrk-feelfreeto', form: 'feel free to', type: 'chunk', ipa: '/ˌfiːl ˈfriː tuː/',
      meaning_en: 'Invite someone to do something without hesitation.',
      meaning_pt: 'fique à vontade para', register: 'neutral', freq: 'high', functions: ['inviting'],
      pattern: 'feel free to + [VERBO BASE]',
      usage_note: 'Aqui vem infinitivo, não -ing. Muito frequente no fim de e-mails profissionais.',
      common_errors: ['feel free of asking', 'feel free asking'],
      examples: [
        { en: 'Please feel free to grab me if you need anything.', pt: 'Fique à vontade para me chamar se precisar de algo.' },
        { en: 'Feel free to reach out any time.', pt: 'Fique à vontade para entrar em contato quando quiser.' }
      ]
    },
    {
      id: 'LEX-wrk-mostofthetime', form: 'most of the time', type: 'chunk', ipa: '/ˈməʊst əv ðə ˈtaɪm/',
      meaning_en: 'Usually, but not always — a hedge.', meaning_pt: 'na maior parte do tempo',
      register: 'informal', freq: 'high', functions: ['hedging'],
      usage_note: 'Torna qualquer afirmação mais honesta e menos absoluta. Muito útil quando você não quer exagerar.',
      examples: [
        { en: 'Most of the time, yeah. The work is interesting.', pt: 'Na maior parte do tempo, sim. O trabalho é interessante.' },
        { en: "It works most of the time.", pt: 'Funciona na maior parte das vezes.' }
      ]
    },
    {
      id: 'LEX-wrk-duefor', form: 'be due for', type: 'chunk', ipa: '/biː ˈdjuː fɔː/',
      meaning_en: 'Be scheduled to receive or have something soon.',
      meaning_pt: 'estar na hora de / ter direito a em breve', register: 'neutral', freq: 'mid',
      pattern: 'be due for + [SUBSTANTIVO]',
      usage_note: 'Também aparece como "be due to + verbo" (estar previsto para). Nos dois casos, é sobre algo já agendado.',
      examples: [
        { en: "I'm due for a review next month.", pt: 'Minha avaliação está marcada para o mês que vem.' },
        { en: "The report is due on Friday.", pt: 'O relatório vence na sexta.' }
      ]
    }
  ],

  recycled: ['LEX-a1-iworkin', 'LEX-a1-ima', 'LEX-a1-whatdoyoudo', 'LEX-emo-lookingforwardto', 'LEX-a1-howaboutyou'],

  grammar: {
    id: 'GRM-present-perfect-duration',
    name_pt: 'Present perfect com "for" e "since": o tempo que ainda não acabou',
    noticing: [
      "[[How long have you been]] there?",
      "[[I've been working]] as a developer for about six years.",
      "[[I've been told]] there is a story behind it.",
      "About two years."
    ],
    question: 'Todas falam de tempo. Por que "I\'ve been working" e não "I work" nem "I worked"?',
    rule_pt: 'Quando algo começou no passado e continua até agora, o inglês usa present perfect: "I\'ve worked here for two years" ou "I\'ve been working here for two years". O presente simples ("I work here for two years") está errado porque o presente simples não mede duração. O passado ("I worked here for two years") diz que acabou. Use "for" com um período (for two years, for six months) e "since" com um ponto de partida (since 2023, since Monday). O português usa "há/desde" com o presente, e é daí que vem o erro.',
    practice: [
      { stem: "I've been here ___ two years.", answer: 'for', pt: 'Estou aqui há dois anos.' },
      { stem: "She's worked here ___ 2019.", answer: 'since', pt: 'Ela trabalha aqui desde 2019.' },
      { stem: "How long ___ you been there?", answer: 'have', pt: 'Há quanto tempo você está lá?' },
      { stem: "I'm in ___ of the payments system.", answer: 'charge', pt: 'Sou responsável pelo sistema de pagamentos.' }
    ]
  },

  pronunciation: {
    focus: 'A contração "I\'ve" e o "been" fraco',
    tip_pt: 'Na fala real, "I have been" vira /aɪvbɪn/ — três palavras, um sopro. "Been" quase sempre é fraco: /bɪn/, não /biːn/. Se você pronuncia tudo forte, a frase soa a leitura em voz alta.',
    minimal_pairs: [
      { a: "I've been", b: 'I have been', ipa_a: '/aɪv bɪn/', ipa_b: '/aɪ hæv biːn/', pt: 'contraído é o padrão' },
      { a: 'for two years', b: 'fə two years', ipa_a: '/fɔː/', ipa_b: '/fə/', pt: '"for" átono vira schwa' }
    ],
    sentence: "I've been working here for about two years."
  },

  l1: [
    {
      id: 'L1-we-are-six', category: 'word_order',
      pt_trigger: 'Somos seis no time.', wrong: 'We are six in the team.',
      correct_forms: ['There are six of us on the team.', "There are six people on the team."],
      why_pt: 'Português usa "somos + número". Inglês precisa de "there are X of us". "We are six" soa como idade ou placar.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-wrk-thereareofus']
    },
    {
      id: 'L1-how-long-present', category: 'tense_aspect',
      pt_trigger: 'Trabalho aqui há dois anos.', wrong: 'I work here for two years.',
      correct_forms: ["I've worked here for two years.", "I've been working here for two years."],
      why_pt: 'Português usa presente + "há". Inglês exige present perfect para duração que continua. É o erro estrutural mais persistente de brasileiros — vale um módulo só dele (PTX-B1-01).',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-wrk-howlonghaveyoubeen']
    },
    {
      id: 'L1-charge-for', category: 'preposition',
      pt_trigger: 'Sou responsável pelo projeto.', wrong: "I'm in charge for the project.",
      correct_forms: ["I'm in charge of the project.", "I'm responsible for the project."],
      why_pt: 'Duas expressões, duas preposições: "in charge OF" mas "responsible FOR". Misturar as duas é quase automático para quem traduz do português.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-wrk-inchargeof']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual não combina com "work"?', options: ['closely with', 'on a project', 'in tech', 'in charge for'], answer: 'in charge for', why: 'A colocação é "in charge OF" — e nem se usa com "work" logo em seguida.' },
    { prompt: 'Qual não é uma pergunta sobre trabalho?', options: ['What do you do?', 'Who do you report to?', 'What does a normal day look like?', 'How much is it?'], answer: 'How much is it?', why: 'É pergunta de preço, não de trabalho.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga qual é a sua área de responsabilidade no trabalho.', must_use: 'LEX-wrk-inchargeof', models: ["I'm in charge of the payments system.", "I'm in charge of a small team."] },
    { scaffold: 'high', situation_pt: 'Diga quantas pessoas há no seu time.', must_use: 'LEX-wrk-thereareofus', models: ['There are six of us.', 'There are about twelve of us on the team.'] },
    { scaffold: 'mid', situation_pt: 'Explique com quem você colabora no dia a dia.', must_use: 'LEX-wrk-workcloselywith', models: ['I work closely with the product team.', 'I work closely with designers and QA.'] },
    { scaffold: 'mid', situation_pt: 'Termine um e-mail de apresentação convidando as pessoas a te procurarem.', must_use: 'LEX-wrk-feelfreeto', models: ['Feel free to reach out any time.', 'Please feel free to grab me if you need anything.'] },
    { scaffold: 'low', situation_pt: 'Alguém pergunta "So what do you do?". Responda em três frases: cargo, responsabilidade e tamanho do time.', must_use: 'LEX-wrk-inchargeof', models: ["I'm a back-end developer. I'm in charge of the payments system, and I work closely with the product team. There are six of us.", "I work in tech — I'm a data analyst. I'm in charge of the reporting side, and there are four of us in the team."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I'm a back-end developer. I'm in charge of the payments system. There are six of us. I report to the tech lead, and we work closely with the product team. Most of the time, yeah — the work is interesting. I've been there about two years.",
    translation_pt: 'Sou desenvolvedor back-end. Sou responsável pelo sistema de pagamentos. Somos seis. Me reporto ao líder técnico, e trabalhamos em contato próximo com o time de produto. Na maior parte do tempo, sim — o trabalho é interessante. Estou lá há uns dois anos.',
    tips_pt: 'Este é literalmente o seu texto de apresentação profissional. Adapte para a sua realidade e repita até sair sem pensar — é a resposta mais previsível de qualquer conversa de trabalho.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva o seu e-mail de apresentação a um time novo (100 palavras): quem você é, do que é responsável, com quem vai trabalhar próximo e como as pessoas devem te contatar.',
    prompt_en: 'Write your introduction email to a new team.',
    goal: 'Um e-mail que um colega leria e saberia exatamente como trabalhar com você.',
    min_length: 100,
    required_items: ['LEX-wrk-inchargeof', 'LEX-wrk-workcloselywith', 'LEX-wrk-feelfreeto'],
    model_answers: [
      "Hi everyone,\n\nI'm André and I joined the platform team on Monday. I've been working as a back-end developer for six years, mostly in fintech.\n\nHere, I'll be in charge of the payments service, and I'll be working closely with the product and QA teams on the new checkout flow.\n\nA note on how I work: I'm heads-down in the mornings and much better at meetings after lunch. If something is urgent, message me directly — I check messages far more often than email.\n\nPlease feel free to reach out any time. Looking forward to working with you all.\n\nAndré",
      "Hello team,\n\nI'm André, the new data analyst. There are four of us in the analytics group now, and I report to Marina.\n\nI'll be in charge of the weekly reporting and I'll work closely with sales on forecasting.\n\nFeel free to grab me with any questions — especially in the first weeks, while being new is still a valid excuse.\n\nBest,\nAndré"
    ]
  },

  resources: [
    {
      title: 'BBC — English at Work (série completa)', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Série narrativa passada num escritório: você acompanha os mesmos personagens e o vocabulário se repete naturalmente entre episódios. Reciclagem embutida.'
    },
    {
      title: 'VOA — Business English / workplace vocabulary', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Vocabulário de trabalho em inglês americano com fala controlada e transcrição — o contraponto ao britânico da BBC.'
    },
    {
      title: 'The Office (US) — qualquer episódio', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Office_(American_TV_series)',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'A sitcom de escritório mais indicada por professores de inglês: reuniões, cargos, e-mails e o dia a dia de trabalho em ritmo acessível. Legendas em inglês.'
    },
    {
      title: 'BBC — English at Work (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Áudio limpo, transcrição exata, personagens fixos — escolha as falas de um só personagem por vez e repita.'
    }
  ]
});
