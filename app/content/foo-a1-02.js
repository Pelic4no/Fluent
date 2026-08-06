/* FOO-A1-02 · Ordering at a Café (A1) */
Content.register({
  id: 'FOO-A1-02',
  minutes: 16, difficulty: 2,

  objectives: [
    { en: 'I can order a drink and food at a counter.', pt: 'Consigo pedir bebida e comida no balcão.', skill: 'speaking_interaction' },
    { en: 'I can answer the questions the staff always ask.', pt: 'Consigo responder as perguntas que o atendente sempre faz.', skill: 'listening' },
    { en: 'I can ask for the price and pay.', pt: 'Consigo perguntar o preço e pagar.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você chega num café em Londres. Qual a primeira frase que sai da sua boca?',
    prompt_en: 'You walk into a café. What is the first thing you say?',
    options: ['I want a coffee', 'Give me a coffee', "I'd like a coffee, please", 'Coffee!']
  },

  audio: {
    accent: 'BrE', wpm: 115,
    lines: [
      { speaker: 'Barista', text: 'Hi there! What can I get you?' },
      { speaker: 'You', text: "Hi. I'd like a large flat white, please.", me: true },
      { speaker: 'Barista', text: 'Sure. Anything else?' },
      { speaker: 'You', text: "Yes, could I have a croissant as well?", me: true },
      { speaker: 'Barista', text: 'Of course. Is that to eat in or take away?' },
      { speaker: 'You', text: 'To take away, please.', me: true },
      { speaker: 'Barista', text: "That's five pounds forty, please." },
      { speaker: 'You', text: 'Sorry, how much is it?', me: true },
      { speaker: 'Barista', text: 'Five forty. Card or cash?' },
      { speaker: 'You', text: "Card, please. Here you go.", me: true },
      { speaker: 'Barista', text: 'Lovely. It\'ll be just a minute.' },
      { speaker: 'You', text: 'Thanks a lot.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'How the coffee counter really works', coverage: 95,
    body: [
      'A café order is not a conversation. It is a script. The staff ask the same four questions every time, in the same order, and they ask them fast because there are eleven people behind you.',
      'Question one: what do you want. It comes in many shapes — "What can I get you?", "What can I get for you?", "Are you being served?" — but it always means the same thing. Your answer is always the same shape too: [[I\'d like]] a coffee, please.',
      'Question two: [[Anything else?]]. Say "No, that\'s it, thanks" or add something with [[Could I have]] a croissant as well?',
      'Question three, in Britain: [[to eat in or take away]]. In the United States they say "for here or to go". Same question, different words. It changes the price in some countries, because of tax.',
      'Question four: how you pay. [[Card or cash?]] Answer in two words and you are done.',
      'The whole thing takes twenty seconds. The reason it feels hard is not the vocabulary — it is the speed. That is why you learn it as blocks, not as words.'
    ],
    glossary: [
      { word: 'staff', en: 'the people who work there', pt: 'os funcionários' },
      { word: 'tax', en: 'money paid to the government on what you buy', pt: 'imposto' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'According to the text, why is ordering coffee hard for learners?',
      options: [
        { text: 'The vocabulary is very advanced.', correct: false, feedback: 'O texto diz o contrário: o problema não é o vocabulário.' },
        { text: 'It happens fast and follows a fixed script.', correct: true, feedback: 'Exatamente — velocidade, não dificuldade lexical.' },
        { text: 'Baristas do not like tourists.', correct: false }
      ], answer: 'It happens fast and follows a fixed script.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What do Americans say instead of "to eat in or take away"?',
      options: [{ text: 'For here or to go?', correct: true }, { text: 'Inside or outside?', correct: false }, { text: 'Card or cash?', correct: false }],
      answer: 'For here or to go?', evidence: 'In the United States they say "for here or to go".'
    },
    {
      depth: 'explicit_detail', format: 'true_false_notgiven', stem: 'The text says a café order usually takes about twenty seconds.',
      options: [{ text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }],
      answer: 'True', evidence: 'The whole thing takes twenty seconds.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say you should learn this "as blocks, not as words"?',
      options: [
        { text: 'Because blocks come out fast enough to keep up with the script.', correct: true },
        { text: 'Because individual words are not important in English.', correct: false },
        { text: 'Because baristas speak a special dialect.', correct: false }
      ], answer: 'Because blocks come out fast enough.'
    }
  ],

  items: [
    {
      id: 'LEX-foo-idlike', form: "I'd like", type: 'chunk', ipa: '/aɪd ˈlaɪk/',
      meaning_en: 'The standard polite way to order or request.', meaning_pt: 'Eu gostaria de / eu queria',
      pattern: "I'd like + [SUBSTANTIVO] / I'd like to + [VERBO]",
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: '"I want" não é errado gramaticalmente, mas soa exigente num balcão. Em inglês, pedido de serviço exige mitigação.',
      common_errors: ['I want a coffee', 'I would like of a coffee'],
      examples: [
        { en: "I'd like a large coffee, please.", pt: 'Eu queria um café grande, por favor.' },
        { en: "I'd like to book a table for two.", pt: 'Eu queria reservar uma mesa para dois.' }
      ],
      collocation: { a: "I'd like", b: 'a coffee, please' },
      source: 'Fórmula transacional de altíssima frequência; dicionários de aprendizes.'
    },
    {
      id: 'LEX-foo-couldihave', form: 'Could I have', type: 'chunk', ipa: '/kʊd aɪ ˈhæv/',
      meaning_en: 'A polite request, slightly softer than "I\'d like".', meaning_pt: 'Eu poderia ter / me vê…',
      pattern: 'Could I have + [SUBSTANTIVO] + ?', register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'Alterne com "I\'d like" para não soar robótico. "Can I have" também funciona, é um pouco mais informal.',
      common_errors: ['Could I to have a coffee?', 'Can I to have'],
      examples: [
        { en: 'Could I have a croissant as well?', pt: 'Eu poderia levar um croissant também?' },
        { en: 'Could I have the bill, please?', pt: 'Poderia trazer a conta, por favor?' }
      ]
    },
    {
      id: 'LEX-foo-whatcanIgetyou', form: 'What can I get you?', type: 'chunk', ipa: '/ˌwɒt kən aɪ ˈɡet juː/',
      meaning_en: 'How staff ask for your order.', meaning_pt: 'O que vai ser? / O que você quer?',
      register: 'informal', freq: 'high',
      usage_note: 'Você não precisa dizer isso — precisa RECONHECER. Aparece também como "What can I get for you?" e "Are you being served?".',
      examples: [
        { en: 'Hi there! What can I get you?', pt: 'Oi! O que vai ser?' },
        { en: 'What can I get for you today?', pt: 'O que vai ser hoje?' }
      ]
    },
    {
      id: 'LEX-foo-anythingelse', form: 'Anything else?', type: 'chunk', ipa: '/ˈeniθɪŋ ˈels/',
      meaning_en: 'Do you want to add something to your order?', meaning_pt: 'Mais alguma coisa?',
      register: 'neutral', freq: 'high',
      usage_note: 'A resposta padrão é "No, that\'s it, thanks" — decore ela junto com a pergunta.',
      examples: [
        { en: 'Sure. Anything else?', pt: 'Claro. Mais alguma coisa?' },
        { en: "— Anything else? — No, that's it, thanks.", pt: '— Mais alguma coisa? — Não, é só isso, obrigado.' }
      ]
    },
    {
      id: 'LEX-foo-thatsit', form: "That's it, thanks", type: 'chunk', ipa: '/ˈðæts ɪt ˈθæŋks/',
      meaning_en: 'Nothing more — I am finished ordering.', meaning_pt: 'É só isso, obrigado.',
      register: 'informal', freq: 'high',
      examples: [
        { en: "No, that's it, thanks.", pt: 'Não, é só isso, obrigado.' },
        { en: "That's it, thanks. How much is it?", pt: 'É só isso, obrigado. Quanto é?' }
      ]
    },
    {
      id: 'LEX-foo-eatin', form: 'to eat in or take away', type: 'chunk', ipa: '/tə ˈiːt ɪn ɔː ˌteɪk əˈweɪ/',
      meaning_en: 'Will you eat here or carry the food out? (British English)',
      meaning_pt: 'Para comer aqui ou para viagem?', register: 'neutral', freq: 'high', variety: 'BrE',
      usage_note: 'Nos EUA: "For here or to go?". A resposta é curta: "To take away, please" / "To go, please".',
      examples: [
        { en: 'Is that to eat in or take away?', pt: 'É para comer aqui ou para viagem?' },
        { en: 'To take away, please.', pt: 'Para viagem, por favor.' }
      ]
    },
    {
      id: 'LEX-foo-howmuch', form: 'How much is it?', type: 'chunk', ipa: '/ˌhaʊ ˈmʌtʃ ɪz ɪt/',
      meaning_en: 'Ask the price.', meaning_pt: 'Quanto é / quanto custa?',
      register: 'neutral', freq: 'high',
      usage_note: '"How much" para preço e para incontáveis. "How many" para coisas contáveis.',
      common_errors: ['How many is it?', 'How much it is?'],
      examples: [
        { en: 'Sorry, how much is it?', pt: 'Desculpa, quanto é?' },
        { en: 'How much is the coffee?', pt: 'Quanto custa o café?' }
      ]
    },
    {
      id: 'LEX-foo-cardorcash', form: 'Card or cash?', type: 'chunk', ipa: '/ˈkɑːd ɔː ˈkæʃ/',
      meaning_en: 'How would you like to pay?', meaning_pt: 'Cartão ou dinheiro?',
      register: 'informal', freq: 'high',
      usage_note: '"cash" é dinheiro em espécie. "Money" é dinheiro em geral — se você responder "money", não faz sentido.',
      examples: [
        { en: '— Card or cash? — Card, please.', pt: '— Cartão ou dinheiro? — Cartão, por favor.' }
      ]
    },
    {
      id: 'LEX-foo-hereyougo', form: 'Here you go', type: 'chunk', ipa: '/ˌhɪə juː ˈɡəʊ/',
      meaning_en: 'Said while handing something to someone.', meaning_pt: 'Aqui está / toma.',
      register: 'informal', freq: 'high', functions: ['giving'],
      usage_note: 'Serve nos dois sentidos: você entrega o cartão, ou o barista entrega o café. "Here you are" é a versão um pouco mais formal.',
      examples: [
        { en: 'Card, please. Here you go.', pt: 'Cartão, por favor. Aqui está.' },
        { en: 'Here you go — one flat white.', pt: 'Aqui está — um flat white.' }
      ]
    },
    {
      id: 'LEX-foo-aswell', form: 'as well', type: 'chunk', ipa: '/əz ˈwel/',
      meaning_en: 'Also — added at the end of a sentence.', meaning_pt: 'também',
      register: 'neutral', freq: 'high',
      usage_note: 'Vai no FIM da frase. "Also" vai no meio. "Too" também vai no fim, e é mais americano.',
      common_errors: ['As well I want a croissant', 'I want as well a croissant'],
      examples: [
        { en: 'Could I have a croissant as well?', pt: 'Eu poderia levar um croissant também?' },
        { en: 'I need sugar as well.', pt: 'Preciso de açúcar também.' }
      ]
    }
  ],

  recycled: ['LEX-p0-thankyou', 'LEX-p0-excuseme', 'LEX-p0-sayagain', 'LEX-p0-noproblem'],

  grammar: {
    id: 'GRM-modals-requests',
    name_pt: 'Pedidos com "would" e "could": por que o inglês precisa amortecer',
    noticing: [
      "[[I'd like]] a large flat white, please.",
      "[[Could I have]] a croissant as well?",
      "[[Could you]] speak more slowly, please?",
      "[[Would you like]] anything else?"
    ],
    question: 'Todas essas frases pedem alguma coisa. O que elas têm em comum na primeira palavra — e o que acontece se você tirar essa palavra?',
    rule_pt: 'Inglês usa "would" e "could" como amortecedores de polidez. "I want a coffee" e "Give me a coffee" são gramaticalmente perfeitos e socialmente ruins: soam a ordem. "I\'d like" e "Could I have" dizem exatamente a mesma coisa com uma camada de distância que o inglês exige em qualquer interação de serviço. O português resolve isso com entonação e com "por favor"; o inglês resolve com estrutura. Regra prática: em qualquer pedido a um desconhecido, comece por I\'d like, Could I, Could you ou Would you.',
    practice: [
      { stem: "___ a large coffee, please.", answer: "I'd like", alts: ['I would like'], pt: 'Eu queria um café grande, por favor.' },
      { stem: "___ I have the bill, please?", answer: 'Could', alts: ['Can'], pt: 'Poderia trazer a conta?' },
      { stem: "___ you help me, please?", answer: 'Could', alts: ['Can', 'Would'], pt: 'Você poderia me ajudar?' },
      { stem: "How ___ is it?", answer: 'much', pt: 'Quanto é?' }
    ]
  },

  pronunciation: {
    focus: 'Fala conectada: "What can I get you" vira um bloco só',
    tip_pt: 'Nativos não separam as palavras. "What can I" sai como /wɒkənaɪ/. Se você espera ouvir três palavras separadas, você não vai reconhecer a pergunta — e é sempre a mesma pergunta.',
    minimal_pairs: [
      { a: 'What can I get you', b: 'Whakanai getcha', ipa_a: '/wɒt kæn aɪ ɡet juː/', ipa_b: '/wɒkənaɪ ˈɡetʃə/', pt: 'escrito × falado' },
      { a: 'Would you like', b: 'Wudja like', ipa_a: '/wʊd juː laɪk/', ipa_b: '/ˈwʊdʒə laɪk/', pt: 'd + y vira /dʒ/' },
      { a: 'take away', b: 'takeaway', ipa_a: '/teɪk əˈweɪ/', ipa_b: '/ˈteɪkəweɪ/', pt: 'como verbo × como substantivo' }
    ],
    sentence: 'What can I get you? Would you like anything else?'
  },

  l1: [
    {
      id: 'L1-i-want-service', category: 'pragmatic',
      pt_trigger: 'Eu quero um café.', wrong: 'I want a coffee.',
      correct_forms: ["I'd like a coffee, please.", 'Could I have a coffee, please?'],
      why_pt: 'O português brasileiro admite pedido direto em contexto de serviço sem soar rude. O inglês exige mitigação: "I want" soa exigente, quase infantil, vindo de um adulto num balcão. É um erro pragmático, não gramatical — por isso passa despercebido e fossiliza.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-foo-idlike']
    },
    {
      id: 'L1-howmany-price', category: 'countability',
      pt_trigger: 'Quanto custa?', wrong: 'How many is it?',
      correct_forms: ['How much is it?'],
      why_pt: 'Português usa "quanto" para tudo. Inglês separa: "how much" para dinheiro e incontáveis, "how many" para contáveis.',
      severity: 'sounds_foreign', related: ['LEX-foo-howmuch']
    },
    {
      id: 'L1-take-away-order', category: 'word_order',
      pt_trigger: 'Eu quero um croissant também.', wrong: 'I want as well a croissant.',
      correct_forms: ['Could I have a croissant as well?', 'I\'d like a croissant too.'],
      why_pt: '"as well" e "too" só existem no fim da frase em inglês. O português permite "também" em várias posições; o inglês não.',
      severity: 'sounds_foreign', related: ['LEX-foo-aswell']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual não é um pedido educado num balcão?', options: ["I'd like a coffee, please.", 'Could I have a coffee?', 'Can I get a coffee?', 'Give me a coffee.'], answer: 'Give me a coffee.', why: 'Imperativo direto a um desconhecido soa a ordem em inglês, mesmo com "please".' },
    { prompt: 'Qual não responde "Anything else?"', options: ["No, that's it, thanks.", 'Yes, a croissant as well.', 'No, thank you.', 'How much is it?'], answer: 'How much is it?', why: 'É a próxima pergunta, não a resposta a essa.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Peça um café grande com educação.', must_use: 'LEX-foo-idlike', models: ["I'd like a large coffee, please.", "I'd like a large flat white, please."] },
    { scaffold: 'high', situation_pt: 'Você já pediu o café. Acrescente um croissant.', must_use: 'LEX-foo-couldihave', models: ['Could I have a croissant as well?', 'Could I have a croissant too, please?'] },
    { scaffold: 'mid', situation_pt: 'O atendente pergunta "Anything else?" e você não quer mais nada.', must_use: 'LEX-foo-thatsit', models: ["No, that's it, thanks.", "That's it, thanks."] },
    { scaffold: 'mid', situation_pt: 'Você não ouviu o valor. Pergunte de novo educadamente.', must_use: 'LEX-foo-howmuch', models: ['Sorry, how much is it?', 'Sorry, could you say that again? How much is it?'] },
    { scaffold: 'low', situation_pt: 'Faça o pedido inteiro numa frase só: um chá pequeno, para viagem, pagando no cartão.', must_use: 'LEX-foo-idlike', models: ["I'd like a small tea to take away, please. Card, please.", "Hi, I'd like a small tea, to go. Can I pay by card?"] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Hi. I'd like a large flat white, please. Yes, could I have a croissant as well? To take away, please. Sorry, how much is it? Card, please. Here you go. Thanks a lot.",
    translation_pt: 'Oi. Eu queria um flat white grande, por favor. Sim, eu poderia levar um croissant também? Para viagem, por favor. Desculpa, quanto é? Cartão, por favor. Aqui está. Muito obrigado.',
    tips_pt: 'Este é o roteiro inteiro do lado do cliente. Repita até sair sem pensar — em pé, andando, do jeito que for. O objetivo é automatizar, não entender: você já entendeu.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 40 segundos: você entra num café, faz o pedido completo (bebida + comida), responde se é para viagem, pergunta o preço e paga.',
    prompt_en: 'Record your full café order.',
    goal: 'Sair do café com o que você queria, sem travar.',
    min_length: 40,
    required_items: ['LEX-foo-idlike', 'LEX-foo-couldihave', 'LEX-foo-howmuch'],
    model_answers: [
      "Hi. I'd like a large cappuccino, please. And could I have a chocolate croissant as well? To take away, please. Sorry, how much is it? Card, please — here you go. Thanks a lot.",
      "Hello. Could I have a medium tea with milk, please? That's it, thanks. To eat in. How much is it? Great, card please."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English at the café / everyday transactions', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Vídeos curtos de situações reais em inglês britânico, com transcrição. Combina exatamente com o script de balcão que você acabou de treinar.'
    },
    {
      title: 'VOA — Everyday Grammar: polite requests', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'A mesma função (pedir com educação) em inglês americano e em contextos diferentes do café — é a variação de contexto que produz transferência.'
    },
    {
      title: 'Friends — cenas na Central Perk (qualquer episódio)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'A1–B1', duration: '2–3 min por cena', accent: 'AmE', transcript: false,
      why_pt: 'A cafeteria é o cenário mais recorrente da série — pedidos, trocos e small talk de balcão em quase todo episódio. Assista com legendas em inglês.'
    },
    {
      title: 'VOA — Everyday Grammar: polite requests (mesma lição, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único, ritmo controlado e transcrição exata: repita frase por frase os pedidos educados que você acabou de estudar.'
    }
  ],

  references: [
    { claim: 'Diferença "eat in / take away" (BrE) × "for here / to go" (AmE)', url: 'https://dictionary.cambridge.org/dictionary/english/takeaway' }
  ]
});
