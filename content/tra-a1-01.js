/* TRA-A1-01 · Public Transport Basics (A1) — trilha central, transporte */
Content.register({
  id: 'TRA-A1-01',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can ask which bus or train goes where I need.', pt: 'Consigo perguntar qual ônibus ou trem vai onde preciso.', skill: 'speaking_interaction' },
    { en: 'I can understand and give directions inside a station.', pt: 'Consigo entender e dar orientações dentro de uma estação.', skill: 'listening' },
    { en: 'I can say how I travel and how long it takes.', pt: 'Consigo dizer como eu viajo e quanto tempo leva.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Como você vai ao trabalho ou à escola na maioria dos dias?',
    prompt_en: 'How do you get to work or school most days?',
    options: ['De ônibus', 'De metrô', 'De carro', 'A pé ou de bicicleta']
  },

  audio: {
    accent: 'BrE', wpm: 120,
    lines: [
      { speaker: 'You', text: 'Excuse me — does this bus go to the museum?', me: true },
      { speaker: 'Driver', text: 'No, love. You want the 41. This one goes the other way.' },
      { speaker: 'You', text: 'Ah, thanks. Where can I catch the 41?', me: true },
      { speaker: 'Driver', text: 'Across the road, at the stop by the bank.' },
      { speaker: 'You', text: 'Got it. How often does it run?', me: true },
      { speaker: 'Driver', text: 'Every ten minutes or so. You won\'t wait long.' },
      { speaker: 'You', text: 'And do I need a ticket, or can I tap my card?', me: true },
      { speaker: 'Driver', text: 'Just tap your card when you get on.' },
      { speaker: 'You', text: 'Perfect. How many stops is it?', me: true },
      { speaker: 'Driver', text: 'About six. The driver will call it out.' },
      { speaker: 'You', text: 'Thanks a lot — you\'ve been really helpful.', me: true },
      { speaker: 'Driver', text: 'No worries. Mind the step on your way off.' }
    ]
  },

  text: {
    genre: 'article', title: 'Six questions that unlock any transport system', coverage: 96,
    body: [
      'You can survive a foreign city with a map and no language at all — until something goes wrong. The train is cancelled, the bus takes an unexpected turn, the ticket machine refuses your card. That is the moment vocabulary stops being decorative.',
      'The good news is that the whole domain runs on about six questions, and they barely change from city to city.',
      'The first is [[Does this bus go to]] — the question that saves you from a forty-minute journey in the wrong direction. Note the word order: the auxiliary "does" comes first, and the main verb "go" stays in its base form.',
      'The second is [[Where can I catch]] the bus, or the train. English uses "catch" for getting on a service that is leaving — you catch a bus, catch a train, catch a flight. "Take" also works and is more neutral.',
      'The third is [[How often does it run?]] The verb for a scheduled service is "run": the bus runs every ten minutes, the train runs until midnight. It is not "pass" or "come", though both are understood.',
      'The fourth is [[How many stops]] — because in most systems nobody tells you when to get off unless you ask. And the fifth and sixth are the pair that ends every journey: [[get on]] and [[get off]].',
      'Those two are worth pausing on. English uses "get on" and "get off" for buses, trains, planes and bikes — anything you can walk onto or straddle. But for cars and taxis it switches to "get in" and "get out of", because you fold yourself into those. Portuguese uses "entrar" and "sair" for all of them, which is why this distinction has to be learned {{deliberately}} rather than guessed.'
    ],
    glossary: [
      { word: 'deliberately', en: 'on purpose, with conscious effort', pt: 'deliberadamente, de propósito' }
    ],
    translation_pt: 'Dá para sobreviver numa cidade estrangeira com um mapa e nenhuma língua — até algo dar errado. O trem é cancelado, o ônibus faz uma curva inesperada, a máquina de bilhetes recusa seu cartão. Esse é o momento em que vocabulário deixa de ser decorativo. A boa notícia é que o domínio inteiro roda sobre umas seis perguntas, e elas quase não mudam de cidade para cidade. A primeira é "Does this bus go to" — a pergunta que te salva de uma viagem de quarenta minutos na direção errada. Repare na ordem: o auxiliar "does" vem primeiro, e o verbo principal "go" fica na forma base. A segunda é "Where can I catch" o ônibus, ou o trem. O inglês usa "catch" para embarcar num serviço que está partindo — you catch a bus, catch a train, catch a flight. "Take" também funciona e é mais neutro. A terceira é "How often does it run?". O verbo para um serviço com horário é "run": the bus runs every ten minutes, the train runs until midnight. Não é "pass" nem "come", embora os dois sejam entendidos. A quarta é "How many stops" — porque na maioria dos sistemas ninguém avisa quando descer se você não perguntar. E a quinta e a sexta são o par que encerra toda viagem: "get on" e "get off". Estas duas merecem uma pausa. O inglês usa "get on" e "get off" para ônibus, trens, aviões e bicicletas — qualquer coisa em que você sobe ou monta. Mas para carros e táxis muda para "get in" e "get out of", porque você se dobra para dentro deles. O português usa "entrar" e "sair" para todos, e é por isso que essa distinção tem de ser aprendida deliberadamente, não adivinhada.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'When does transport vocabulary become essential, according to the writer?',
      options: [
        { text: 'When you first arrive in a city.', correct: false },
        { text: 'When something goes wrong with the journey.', correct: true, feedback: 'Isso: com tudo funcionando, um mapa basta.' },
        { text: 'When you want to sound polite.', correct: false }
      ], answer: 'When something goes wrong with the journey.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which verb does English use for a scheduled service?',
      options: [
        { text: 'run', correct: true },
        { text: 'pass', correct: false },
        { text: 'come', correct: false }
      ], answer: 'run', evidence: 'The verb for a scheduled service is "run"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which pair do you use for a taxi?',
      options: [
        { text: 'get on / get off', correct: false },
        { text: 'get in / get out of', correct: true },
        { text: 'enter / exit', correct: false }
      ], answer: 'get in / get out of'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say the get on/get in distinction must be learned deliberately?',
      options: [
        { text: 'Because Portuguese uses one pair of verbs for all vehicles.', correct: true },
        { text: 'Because the words sound similar.', correct: false },
        { text: 'Because native speakers disagree about it.', correct: false }
      ], answer: 'Because Portuguese uses one pair of verbs for all vehicles.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks transport vocabulary is large and hard to master.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'the whole domain runs on about six questions'
    }
  ],

  items: [
    {
      id: 'LEX-tra1-doesthisbusgoto', form: 'Does this bus go to', type: 'chunk',
      pattern: 'Does this + [ÔNIBUS / TREM] + go to + [LUGAR]?',
      ipa: '/dəz ðɪs ˈbʌs ɡəʊ tuː/',
      meaning_en: 'Check that a service goes where you need.', meaning_pt: 'Este ônibus vai para…?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'Auxiliar "does" primeiro, verbo "go" na forma base — nunca "goes" depois de "does". A pergunta que evita a viagem errada.',
      common_errors: ['This bus goes to the museum?', 'Does this bus goes to'],
      examples: [
        { en: 'Excuse me — does this bus go to the museum?', pt: 'Com licença — este ônibus vai para o museu?' },
        { en: 'Does this train go to the airport?', pt: 'Este trem vai para o aeroporto?' }
      ],
      cloze: 'Does this bus go to'
    },
    {
      id: 'LEX-tra1-wherecanicatch', form: 'Where can I catch', type: 'chunk',
      pattern: 'Where can I catch + [O ÔNIBUS / O TREM]?',
      ipa: '/weə kən aɪ ˈkætʃ/',
      meaning_en: 'Ask where to board a service.', meaning_pt: 'Onde eu pego…?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: '"Catch" para serviços que partem: catch a bus, catch a train, catch a flight. "Take" também serve e é mais neutro. Nunca "get the bus in where".',
      common_errors: ['Where I can catch the bus?', 'Where do I pick the bus?'],
      examples: [
        { en: 'Where can I catch the 41?', pt: 'Onde eu pego o 41?' },
        { en: 'Where can I catch a taxi around here?', pt: 'Onde eu pego um táxi por aqui?' }
      ],
      cloze: 'Where can I catch'
    },
    {
      id: 'LEX-tra1-howoftendoesitrun', form: 'How often does it run?', type: 'chunk',
      ipa: '/ˈhaʊ ˈɒfn dəz ɪt ˈrʌn/',
      meaning_en: 'Ask about frequency of a service.', meaning_pt: 'De quanto em quanto tempo passa?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: '"Run" é o verbo dos serviços com horário. Resposta típica: "Every ten minutes." O "t" de "often" é opcional: /ˈɒfn/ ou /ˈɒftən/.',
      common_errors: ['How often it passes?', 'How much time it takes to come?'],
      examples: [
        { en: 'How often does it run?', pt: 'De quanto em quanto tempo passa?' },
        { en: 'How often do the trains run at night?', pt: 'De quanto em quanto tempo os trens passam à noite?' }
      ],
      cloze: 'How often does it run'
    },
    {
      id: 'LEX-tra1-everytenminutes', form: 'every ten minutes', type: 'chunk',
      pattern: 'every + [NÚMERO] + minutes',
      ipa: '/ˈevri ˈten ˈmɪnɪts/',
      meaning_en: 'Say how frequently something happens.', meaning_pt: 'a cada dez minutos',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"Every" fica no singular, o número no plural: every ten minutes, every two hours. Acrescente "or so" para aproximar: "every ten minutes or so".',
      common_errors: ['each ten minutes', 'every ten minute'],
      examples: [
        { en: 'Every ten minutes or so. You won\'t wait long.', pt: 'A cada dez minutos mais ou menos. Você não vai esperar muito.' },
        { en: 'The train runs every twenty minutes.', pt: 'O trem passa a cada vinte minutos.' }
      ]
    },
    {
      id: 'LEX-tra1-howmanystops', form: 'How many stops is it?', type: 'chunk',
      ipa: '/ˈhaʊ ˈmeni ˈstɒps ɪz ɪt/',
      meaning_en: 'Ask how many stops before you get off.', meaning_pt: 'São quantas paradas?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Pergunta essencial em sistema desconhecido — na maioria deles ninguém avisa. Variante: "How many stops to the museum?"',
      common_errors: ['How many stops it is?', 'How much stops?'],
      examples: [
        { en: 'How many stops is it?', pt: 'São quantas paradas?' },
        { en: 'How many stops to the centre?', pt: 'Quantas paradas até o centro?' }
      ],
      cloze: 'How many stops'
    },
    {
      id: 'LEX-tra1-geton', form: 'get on', type: 'phrasal_verb', pattern: 'get on + [O ÔNIBUS / O TREM]',
      ipa: '/ɡet ˈɒn/',
      meaning_en: 'Board a bus, train, plane or bike.', meaning_pt: 'embarcar, subir (no ônibus, trem)',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: '"On" para veículos em que você anda ou monta: bus, train, plane, bike. Para carro e táxi é "get in". O português não faz essa distinção.',
      common_errors: ['enter the bus', 'get in the bus'],
      examples: [
        { en: 'Just tap your card when you get on.', pt: 'É só encostar o cartão quando entrar.' },
        { en: 'I got on at the second stop.', pt: 'Entrei na segunda parada.' }
      ]
    },
    {
      id: 'LEX-tra1-getoff', form: 'get off', type: 'phrasal_verb', pattern: 'get off + [O ÔNIBUS / O TREM]',
      ipa: '/ɡet ˈɒf/',
      meaning_en: 'Leave a bus, train, plane or bike.', meaning_pt: 'descer, desembarcar',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'O par de "get on". Para carro e táxi: "get out of". Frase útil: "Where do I get off?"',
      common_errors: ['exit the bus', 'get out of the bus'],
      examples: [
        { en: 'Where do I get off for the museum?', pt: 'Onde eu desço para o museu?' },
        { en: 'Mind the step when you get off.', pt: 'Cuidado com o degrau ao descer.' }
      ]
    },
    {
      id: 'LEX-tra1-tapyourcard', form: 'tap your card', type: 'chunk', ipa: '/ˈtæp jɔː ˈkɑːd/',
      meaning_en: 'Touch your card on the reader to pay.', meaning_pt: 'encostar o cartão',
      register: 'informal', freq: 'high', functions: ['instructing'],
      usage_note: 'O verbo padrão do pagamento por aproximação, no transporte e nas lojas. Também "tap in" ao entrar e "tap out" ao sair, em sistemas que cobram por trecho.',
      common_errors: ['pass your card', 'touch the card'],
      examples: [
        { en: 'Just tap your card when you get on.', pt: 'É só encostar o cartão quando entrar.' },
        { en: 'Do I tap my card or buy a ticket?', pt: 'Eu encosto o cartão ou compro um bilhete?' }
      ]
    },
    {
      id: 'LEX-tra1-bymetro', form: 'by metro', type: 'chunk', pattern: 'by + [MEIO DE TRANSPORTE]',
      ipa: '/baɪ ˈmetrəʊ/',
      meaning_en: 'Say which means of transport you use.', meaning_pt: 'de metrô',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Depois de "by" o transporte vai sem artigo: by bus, by car, by train, by plane. A exceção que todo mundo esquece: a pé é "on foot", não "by foot".',
      common_errors: ['by the metro', 'by foot', 'with the bus'],
      examples: [
        { en: 'About forty minutes by metro.', pt: 'Uns quarenta minutos de metrô.' },
        { en: 'I go to work by bus.', pt: 'Vou ao trabalho de ônibus.' }
      ]
    },
    {
      id: 'LEX-tra1-youvebeenreallyhelpful', form: "You've been really helpful", type: 'chunk',
      ipa: '/juːv biːn ˈrɪəli ˈhelpfl/',
      meaning_en: 'Thank someone warmly for practical help.', meaning_pt: 'Você me ajudou muito.',
      register: 'neutral', freq: 'high', functions: ['thanking'],
      usage_note: 'Fecha bem a interação com desconhecidos que te orientaram. Mais caloroso que repetir "thank you" pela terceira vez.',
      common_errors: ['You was very helpful', 'You are very helpful (para algo já concluído)'],
      examples: [
        { en: "Thanks a lot — you've been really helpful.", pt: 'Muito obrigado — você me ajudou muito.' },
        { en: "You've been really helpful, thank you.", pt: 'Você me ajudou muito, obrigado.' }
      ]
    }
  ],

  recycled: ['LEX-p0-excuseme', 'LEX-fun-couldyouspell', 'LEX-sho-cashorcard', 'LEX-hom2-ittakesabout', 'LEX-pol-thanksalot'],

  grammar: {
    id: 'GRM-questions-auxiliary-transport',
    name_pt: 'Perguntas com auxiliar: does, can, do',
    noticing: [
      '[[Does]] this bus [[go]] to the museum?',
      'Where [[can]] I [[catch]] the 41?',
      'How often [[does]] it [[run]]?',
      '[[Do]] I need a ticket?'
    ],
    question: 'Nas quatro perguntas, o que aparece antes do sujeito? E o verbo principal que vem depois está em que forma?',
    rule_pt: 'Perguntas em inglês precisam de um auxiliar antes do sujeito, e o verbo principal fica na forma base: Does this bus go? (nunca "goes"), Do I need? Can I catch? How often does it run? O português forma pergunta só com entonação — "Este ônibus vai ao museu?" — e por isso o brasileiro tende a dizer "This bus goes to the museum?", que soa a afirmação com cara de dúvida. Com palavra interrogativa, a ordem é: pergunta + auxiliar + sujeito + verbo. Where can I catch…? How many stops is it? A única exceção é quando a palavra interrogativa já é o sujeito: "What happened?"',
    practice: [
      { stem: '___ this bus go to the centre?', answer: 'Does', pt: 'Este ônibus vai ao centro?' },
      { stem: 'Where ___ I catch the train?', answer: 'can', pt: 'Onde eu pego o trem?' },
      { stem: 'How often ___ it run?', answer: 'does', pt: 'De quanto em quanto tempo passa?' },
      { stem: '___ I need a ticket?', answer: 'Do', pt: 'Eu preciso de bilhete?' },
      { stem: 'Where do I get ___ for the museum?', answer: 'off', pt: 'Onde eu desço para o museu?' },
      { stem: 'I go to work ___ bus.', answer: 'by', pt: 'Vou ao trabalho de ônibus.' }
    ]
  },

  pronunciation: {
    focus: 'A redução de "does" e "do" nas perguntas',
    tip_pt: 'Na fala rápida, "does this" vira /dəzðɪs/ e "do you" vira /dʒuː/ — quase uma palavra só. O auxiliar é átono e curtíssimo, e é justamente por isso que o brasileiro deixa de ouvi-lo e depois deixa de dizê-lo. Reduza, mas não apague: sem o auxiliar, a pergunta deixa de ser pergunta.',
    minimal_pairs: [
      { a: 'Does this bus go? /dəzðɪs/', b: 'This bus goes? ✗', ipa_a: 'pergunta correta', ipa_b: 'afirmação com entonação', pt: 'o auxiliar reduzido continua lá' },
      { a: 'Do you /dʒuː/', b: 'Do you /duː juː/', ipa_a: 'fala natural', ipa_b: 'excessivamente formal', pt: 'a redução é o normal' },
      { a: 'get off /ɡeˈtɒf/', b: 'get - off', ipa_a: 'ligado', ipa_b: '✗ separado', pt: 'o /t/ liga na vogal seguinte' }
    ],
    sentence: 'Does this bus go to the centre, and where do I get off?'
  },

  l1: [
    {
      id: 'L1-question-no-auxiliary-transport', category: 'word_order',
      pt_trigger: 'Este ônibus vai ao museu?', wrong: 'This bus goes to the museum?',
      correct_forms: ['Does this bus go to the museum?'],
      why_pt: 'O português transforma afirmação em pergunta só com entonação. O inglês exige o auxiliar antes do sujeito, e sem ele a frase soa a alguém pensando alto, não perguntando.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-tra1-doesthisbusgoto']
    },
    {
      id: 'L1-get-in-bus', category: 'preposition',
      pt_trigger: 'entrar no ônibus', wrong: 'get in the bus',
      correct_forms: ['get on the bus'],
      why_pt: 'O português usa "entrar" e "sair" para todo veículo. O inglês separa: "on/off" para o que você sobe (ônibus, trem, avião, bicicleta) e "in/out of" para o que você entra dobrado (carro, táxi).',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-tra1-geton', 'LEX-tra1-getoff']
    },
    {
      id: 'L1-by-foot', category: 'preposition',
      pt_trigger: 'a pé', wrong: 'by foot',
      correct_forms: ['on foot', 'walking'],
      why_pt: 'Como todos os outros meios usam "by" (by bus, by car, by train), o brasileiro generaliza para "by foot". A expressão fixa é "on foot" — uma exceção que precisa ser decorada.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-tra1-bymetro']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO combina com "get on"?', options: ['the bus', 'the train', 'the plane', 'the taxi'], answer: 'the taxi', why: 'Táxi e carro usam "get in" — você se dobra para dentro deles.' },
    { prompt: 'Qual frase está ERRADA?', options: ['I go by bus.', 'I go by train.', 'I go by foot.', 'I go by car.'], answer: 'I go by foot.', why: 'A pé é "on foot" — a única exceção ao padrão "by + transporte".' },
    { prompt: 'Qual NÃO é o verbo certo para um serviço com horário?', options: ['run', 'go', 'operate', 'pass'], answer: 'pass', why: 'Entende-se, mas o verbo natural é "run": the bus runs every ten minutes.' }
  ],

  sorting: {
    title: 'get on/off ou get in/out of?',
    bins: [
      { key: 'onoff', label: 'get on / get off' },
      { key: 'inout', label: 'get in / get out of' }
    ],
    tokens: [
      { text: 'the bus', bin: 'onoff', lexId: 'LEX-tra1-geton' },
      { text: 'the train', bin: 'onoff', lexId: 'LEX-tra1-getoff' },
      { text: 'the plane', bin: 'onoff' },
      { text: 'a bike', bin: 'onoff' },
      { text: 'a taxi', bin: 'inout' },
      { text: 'a car', bin: 'inout' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você está no ponto e quer confirmar se aquele ônibus vai ao museu.', must_use: 'LEX-tra1-doesthisbusgoto', models: ['Excuse me, does this bus go to the museum?', 'Does this bus go to the museum, please?'] },
    { scaffold: 'high', situation_pt: 'Descobriu que precisa de outro ônibus. Pergunte onde pegá-lo.', must_use: 'LEX-tra1-wherecanicatch', models: ['Where can I catch the 41?', 'Where can I catch it from here?'] },
    { scaffold: 'mid', situation_pt: 'Quer saber de quanto em quanto tempo o trem passa.', must_use: 'LEX-tra1-howoftendoesitrun', models: ['How often does it run?', 'How often does the train run in the evening?'] },
    { scaffold: 'mid', situation_pt: 'Você não sabe onde descer para chegar ao museu.', must_use: 'LEX-tra1-getoff', models: ['Where do I get off for the museum?', 'Sorry, where should I get off?'] },
    { scaffold: 'low', situation_pt: 'Um colega estrangeiro pergunta como você chega ao trabalho. Diga o meio e o tempo.', must_use: 'LEX-tra1-bymetro', models: ['I go by metro — it takes about forty minutes.', 'By bus, usually. It takes about half an hour if the traffic is fine.'] },
    { scaffold: 'low', situation_pt: 'O motorista respondeu todas as suas dúvidas. Agradeça ao descer.', must_use: 'LEX-tra1-youvebeenreallyhelpful', models: ["Thanks a lot — you've been really helpful.", "You've been really helpful, thank you. Have a good day."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Excuse me — does this bus go to the museum? No? Where can I catch the 41? How often does it run? And how many stops is it? Do I need a ticket, or can I just tap my card when I get on? Thanks a lot — you've been really helpful.",
    translation_pt: 'Com licença — este ônibus vai para o museu? Não? Onde eu pego o 41? De quanto em quanto tempo passa? E são quantas paradas? Preciso de bilhete, ou posso só encostar o cartão quando entrar? Muito obrigado — você me ajudou muito.',
    tips_pt: 'São seis perguntas seguidas, e todas dependem do auxiliar reduzido: "does this" sai /dəzðɪs/, "do I" sai /dʊaɪ/. Reduza sem apagar. Este trecho é praticamente um kit de sobrevivência de transporte — vale automatizar inteiro.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se num diálogo de ponto de ônibus: confirme o destino, descubra que é outro ônibus, pergunte onde pegá-lo e de quanto em quanto tempo passa, resolva o pagamento e agradeça.',
    prompt_en: 'Record a bus stop conversation: check the destination, find the right bus, ask about frequency and payment, and thank the person.',
    goal: 'Fazer quatro perguntas seguidas, todas com auxiliar antes do sujeito.',
    min_length: 45,
    required_items: ['LEX-tra1-doesthisbusgoto', 'LEX-tra1-wherecanicatch', 'LEX-tra1-howoftendoesitrun', 'LEX-tra1-youvebeenreallyhelpful'],
    model_answers: [
      "Excuse me, does this bus go to the museum? Oh, it doesn't? Where can I catch the right one? Across the road, okay. How often does it run? Every ten minutes, that's fine. And do I need a ticket, or can I tap my card when I get on? Just tap it, great. How many stops is it? Thanks a lot — you've been really helpful."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English You Need: travel and transport', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Traz o vocabulário britânico de transporte — "tube", "coach", "single or return" — que difere do americano e aparece em qualquer viagem ao Reino Unido.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English: Getting Around', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Diálogos de transporte no ritmo A1, com apoio visual e transcrição alinhada para conferir a ordem das perguntas.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata — escolha uma notícia sobre transporte e repita cada frase logo depois de ouvir.'
    }
  ]
});
