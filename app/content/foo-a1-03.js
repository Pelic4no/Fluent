/* FOO-A1-03 · Likes and Dislikes: Food (A1) — trilha central, comida */
Content.register({
  id: 'FOO-A1-03',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can say what food I like and dislike without being rude.', pt: 'Consigo dizer do que gosto e do que não gosto sem ser grosseiro.', skill: 'speaking_interaction' },
    { en: 'I can refuse a dish and still accept the invitation.', pt: 'Consigo recusar um prato e ainda assim aceitar o convite.', skill: 'speaking_interaction' },
    { en: 'I can warn someone about an allergy or a restriction.', pt: 'Consigo avisar sobre uma alergia ou restrição.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você está na casa de alguém e serviram um prato que você detesta. O que você faz?',
    prompt_en: 'Someone serves you a dish you hate. What do you do?',
    options: ['Como tudo em silêncio', 'Digo que não gosto', 'Como um pouquinho', 'Invento uma desculpa']
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Host', text: 'Right, dinner. Do you like seafood?' },
      { speaker: 'You', text: "I love seafood. But I'm allergic to shellfish — prawns, crab, that kind of thing.", me: true },
      { speaker: 'Host', text: 'Good to know. Fish is fine, though?' },
      { speaker: 'You', text: "Fish is fine, yes. I'll eat almost anything else.", me: true },
      { speaker: 'Host', text: 'What about blue cheese? I was going to do a salad with it.' },
      { speaker: 'You', text: "Honestly, I'm not a big fan of blue cheese. But don't change anything for me.", me: true },
      { speaker: 'Host', text: "It's no trouble. I'll leave it on the side." },
      { speaker: 'You', text: 'Thanks. What are you making with the fish?', me: true },
      { speaker: 'Host', text: 'Grilled, with lemon and potatoes.' },
      { speaker: 'You', text: "That sounds delicious. I'd rather have that than a restaurant, honestly.", me: true },
      { speaker: 'Host', text: 'Careful — you might have to say that again after you taste it.' }
    ]
  },

  text: {
    genre: 'article', title: 'How to hate a dish politely', coverage: 96,
    body: [
      'Somebody has cooked for you. On the plate is something you genuinely do not want to eat. This is a language problem before it is a social one.',
      'The Portuguese instinct is to say "não gosto" — I do not like it. In English, "I don\'t like it" said at someone\'s table lands harder than you intend. It sounds like a verdict on their cooking.',
      'English solves this with distance. "[[I\'m not a big fan of]] blue cheese" moves the problem from the cheese to you. "[[It\'s not really my thing]]" does the same, more casually. Both mean "I do not like it", and neither sounds like criticism.',
      'Keep "[[I can\'t stand]]" for friends and for food nobody made for you. It is strong and slightly funny — right for complaining about airport sandwiches, wrong for your host\'s lasagne.',
      'One thing does not need softening at all: an allergy. "[[I\'m allergic to]] shellfish" is a medical fact, and English speakers treat it as one. Say it early, say it plainly, and do not apologise for it.',
      'And when you do like something, say so with more energy than feels natural to you. English praise for food is loud — "That looks amazing", "This is {{incredible}}" — and staying quiet reads as disappointment.'
    ],
    glossary: [
      { word: 'incredible', en: 'extremely good; hard to believe', pt: 'incrível' }
    ],
    translation_pt: 'Alguém cozinhou para você. No prato tem algo que você realmente não quer comer. Isso é um problema de língua antes de ser um problema social. O instinto do português é dizer "não gosto". Em inglês, "I don\'t like it" dito na mesa de alguém cai mais pesado do que você pretende. Soa como um veredito sobre a comida da pessoa. O inglês resolve isso com distanciamento. "I\'m not a big fan of blue cheese" tira o problema do queijo e põe em você. "It\'s not really my thing" faz o mesmo, de forma mais informal. As duas significam "não gosto", e nenhuma soa como crítica. Guarde "I can\'t stand" para amigos e para comida que ninguém fez para você. É forte e um pouco engraçado — certo para reclamar de sanduíche de aeroporto, errado para a lasanha de quem te recebeu. Uma coisa não precisa de suavização nenhuma: alergia. "I\'m allergic to shellfish" é um fato médico, e falantes de inglês tratam como tal. Diga cedo, diga direto e não peça desculpa por isso. E quando você gostar de algo, diga com mais energia do que parece natural para você. O elogio à comida em inglês é barulhento — "That looks amazing", "This is incredible" — e ficar quieto é lido como decepção.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the article mainly teaching?',
      options: [
        { text: 'How to cook for foreign guests.', correct: false },
        { text: 'How to refuse food in English without sounding critical.', correct: true },
        { text: 'Which foods English speakers hate.', correct: false }
      ], answer: 'How to refuse food in English without sounding critical.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When is "I can\'t stand" appropriate?',
      options: [
        { text: "At your host's table.", correct: false },
        { text: 'With friends, about food nobody made for you.', correct: true },
        { text: 'Never.', correct: false }
      ], answer: 'With friends, about food nobody made for you.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How should you mention an allergy?',
      options: [
        { text: 'Early and plainly, without apologising.', correct: true },
        { text: 'Softly, at the end of the meal.', correct: false },
        { text: 'Only if someone asks.', correct: false }
      ], answer: 'Early and plainly, without apologising.', evidence: 'Say it early, say it plainly, and do not apologise for it.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does "I\'m not a big fan of X" work better than "I don\'t like X"?',
      options: [
        { text: 'Because it is grammatically correct.', correct: false },
        { text: 'Because it presents the dislike as your taste, not as a judgement of the food.', correct: true },
        { text: 'Because it is more formal.', correct: false }
      ], answer: 'Because it presents the dislike as your taste, not as a judgement of the food.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says quiet appreciation is the safest reaction to good food in English.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'staying quiet reads as disappointment'
    }
  ],

  items: [
    {
      id: 'LEX-foo4-doyoulike', form: 'Do you like', type: 'chunk', pattern: 'Do you like + [COMIDA] / [VERBO+ing]?',
      ipa: '/dʒuː ˈlaɪk/',
      meaning_en: 'Ask about someone\'s taste.', meaning_pt: 'Você gosta de…?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'Depois de "like" vem substantivo ou verbo em -ing: "Do you like cooking?" — nunca "Do you like to cook?" quando se fala de gosto habitual.',
      common_errors: ['You like seafood?', 'Do you like to seafood?'],
      examples: [
        { en: 'Do you like seafood?', pt: 'Você gosta de frutos do mar?' },
        { en: 'Do you like cooking?', pt: 'Você gosta de cozinhar?' }
      ],
      cloze: 'Do you like'
    },
    {
      id: 'LEX-foo4-ilove', form: 'I love', type: 'chunk', pattern: 'I love + [COMIDA] / [VERBO+ing]',
      ipa: '/aɪ ˈlʌv/',
      meaning_en: 'Say you like something very much.', meaning_pt: 'Adoro / Amo.',
      register: 'informal', freq: 'high', functions: ['evaluating'],
      usage_note: 'Em inglês, "love" para comida é banal e não soa exagerado — ao contrário do "amo" em português. Use sem medo.',
      common_errors: ['I love to seafood', 'I am loving seafood'],
      examples: [
        { en: 'I love seafood.', pt: 'Adoro frutos do mar.' },
        { en: 'I love cooking on Sundays.', pt: 'Adoro cozinhar aos domingos.' }
      ]
    },
    {
      id: 'LEX-foo4-imnotabigfanof', form: "I'm not a big fan of", type: 'chunk',
      pattern: "I'm not a big fan of + [COMIDA]",
      ipa: '/aɪm nɒt ə ˈbɪɡ ˈfæn əv/',
      meaning_en: 'Politely say you do not like something.', meaning_pt: 'Não sou muito fã de…',
      register: 'informal', freq: 'high', functions: ['refusing', 'hedging'],
      usage_note: 'A recusa educada padrão. Move o problema para o seu gosto e não para a comida — por isso funciona à mesa de quem cozinhou.',
      common_errors: ["I'm not a big fan for blue cheese", "I don't am a fan of"],
      examples: [
        { en: "Honestly, I'm not a big fan of blue cheese.", pt: 'Sinceramente, não sou muito fã de queijo azul.' },
        { en: "I'm not a big fan of spicy food.", pt: 'Não sou muito fã de comida apimentada.' }
      ],
      cloze: 'a big fan of'
    },
    {
      id: 'LEX-foo4-itsnotreallymything', form: "It's not really my thing", type: 'chunk',
      ipa: '/ɪts nɒt ˈrɪəli maɪ ˈθɪŋ/',
      meaning_en: 'Say casually that something is not to your taste.', meaning_pt: 'Não é muito a minha praia.',
      register: 'informal', freq: 'high', functions: ['refusing', 'hedging'],
      usage_note: 'Serve para comida, música, esporte, qualquer coisa. Mais leve ainda que "not a big fan", e muito frequente na fala.',
      examples: [
        { en: "Sushi? It's not really my thing.", pt: 'Sushi? Não é muito a minha praia.' },
        { en: "It's not really my thing, but I'll try it.", pt: 'Não é muito a minha praia, mas eu experimento.' }
      ],
      cloze: 'my thing'
    },
    {
      id: 'LEX-foo4-icantstand', form: "I can't stand", type: 'chunk', pattern: "I can't stand + [COMIDA] / [VERBO+ing]",
      ipa: '/aɪ kɑːnt ˈstænd/',
      meaning_en: 'Say you strongly dislike something.', meaning_pt: 'Não suporto.',
      register: 'informal', freq: 'high', functions: ['evaluating'],
      usage_note: 'Forte. Ótimo entre amigos, arriscado na casa de alguém. Nada a ver com "estar de pé": "stand" aqui é "aguentar".',
      common_errors: ["I can't support coriander", "I don't stand coriander"],
      examples: [
        { en: "I can't stand coriander.", pt: 'Não suporto coentro.' },
        { en: "I can't stand waiting in queues.", pt: 'Não suporto ficar esperando em fila.' }
      ]
    },
    {
      id: 'LEX-foo4-imallergicto', form: "I'm allergic to", type: 'chunk', pattern: "I'm allergic to + [COMIDA]",
      ipa: '/aɪm əˈlɜːdʒɪk tuː/',
      meaning_en: 'Warn that a food makes you ill.', meaning_pt: 'Sou alérgico(a) a…',
      register: 'neutral', freq: 'high', functions: ['warning'],
      usage_note: 'A única frase deste módulo que NÃO se suaviza. Diga cedo, diga direto — em inglês isso não é falta de educação, é informação de segurança.',
      common_errors: ['I have allergy of shellfish', "I'm allergic of shellfish"],
      examples: [
        { en: "I'm allergic to shellfish — prawns, crab, that kind of thing.", pt: 'Sou alérgico a frutos do mar com casca — camarão, caranguejo, esse tipo de coisa.' },
        { en: "She's allergic to nuts.", pt: 'Ela é alérgica a castanhas.' }
      ],
      cloze: 'allergic to'
    },
    {
      id: 'LEX-foo4-illeatanything', form: "I'll eat almost anything", type: 'chunk',
      ipa: '/aɪl ˈiːt ˈɔːlməʊst ˈeniθɪŋ/',
      meaning_en: 'Say you are easy to cook for.', meaning_pt: 'Eu como quase tudo.',
      register: 'informal', freq: 'mid', functions: ['informing'],
      usage_note: 'Tira o peso de cima de quem vai cozinhar. Muito útil logo depois de mencionar uma restrição, para mostrar que o resto está tranquilo.',
      examples: [
        { en: "Fish is fine, yes. I'll eat almost anything else.", pt: 'Peixe está ótimo, sim. Como quase tudo o resto.' },
        { en: "Don't worry about me — I'll eat almost anything.", pt: 'Não se preocupe comigo — eu como quase tudo.' }
      ],
      cloze: 'eat almost anything'
    },
    {
      id: 'LEX-foo4-thatsoundsdelicious', form: 'That sounds delicious', type: 'chunk',
      ipa: '/ðæt ˈsaʊndz dɪˈlɪʃəs/',
      meaning_en: 'React well to a dish someone describes.', meaning_pt: 'Isso parece delicioso.',
      register: 'informal', freq: 'high', functions: ['praising'],
      usage_note: '"Sounds" porque você ainda só OUVIU a descrição. Depois de ver, "That looks delicious"; depois de comer, "This is delicious".',
      common_errors: ['That sounds delicious food', 'It seems delicious'],
      examples: [
        { en: 'That sounds delicious.', pt: 'Isso parece delicioso.' },
        { en: 'Grilled fish with lemon? That sounds delicious.', pt: 'Peixe grelhado com limão? Parece delicioso.' }
      ],
      collocation: { a: 'That sounds', b: 'delicious' }
    },
    {
      id: 'LEX-foo4-idrathe', form: "I'd rather have", type: 'chunk', pattern: "I'd rather have + [COISA]",
      ipa: '/aɪd ˈrɑːðə ˈhæv/',
      meaning_en: 'Say what you prefer.', meaning_pt: 'Eu preferiria / Prefiro.',
      register: 'informal', freq: 'high', functions: ['preferring'],
      usage_note: 'Depois de "rather" vem verbo na forma base, sem "to": "I\'d rather have tea", não "I\'d rather to have". Para comparar: "I\'d rather have X than Y".',
      common_errors: ["I'd rather to have tea", 'I prefer to have rather'],
      examples: [
        { en: "I'd rather have that than a restaurant, honestly.", pt: 'Sinceramente, prefiro isso a restaurante.' },
        { en: "I'd rather have water, thanks.", pt: 'Prefiro água, obrigado.' }
      ],
      cloze: 'rather have'
    },
    {
      id: 'LEX-foo4-donttrouble', form: "Don't change anything for me", type: 'chunk',
      ipa: '/dəʊnt ˈtʃeɪndʒ ˈeniθɪŋ fə miː/',
      meaning_en: 'Tell your host not to adapt the meal because of you.', meaning_pt: 'Não mude nada por minha causa.',
      register: 'informal', freq: 'mid', functions: ['reassuring'],
      usage_note: 'A frase que salva a recusa: você diz do que não gosta e imediatamente devolve o controle a quem cozinha. Sem ela, a recusa vira exigência.',
      examples: [
        { en: "I'm not a big fan of blue cheese. But don't change anything for me.", pt: 'Não sou muito fã de queijo azul. Mas não mude nada por minha causa.' },
        { en: "Please don't change anything for me — I'll eat around it.", pt: 'Por favor, não mude nada por minha causa — eu desvio.' }
      ],
      cloze: 'change anything for me'
    }
  ],

  recycled: ['LEX-foo1-doyouwantsome', 'LEX-foo1-imgoodthanks', 'LEX-foo1-idonteat', 'LEX-foo1-imfull', 'LEX-pol-nothanks'],

  grammar: {
    id: 'GRM-like-ing',
    name_pt: 'Depois de like, love e can\'t stand vem -ing',
    noticing: [
      'Do you like [[cooking]]?',
      'I love [[cooking]] on Sundays.',
      "I can't stand [[waiting]] in queues.",
      "I'd rather [[have]] water, thanks."
    ],
    question: 'Nas três primeiras frases, que terminação aparece no verbo depois de like, love e can\'t stand? E na quarta, depois de "rather", o verbo muda?',
    rule_pt: 'Para falar de gostos habituais, o verbo depois de like, love, enjoy, hate e can\'t stand termina em -ing: I like cooking. I can\'t stand waiting. Com substantivo, nada muda: I like fish. Já "would rather" pede o verbo na forma base, sem "to" e sem -ing: I\'d rather have tea. E atenção ao "of": só entra depois de "a fan of" e de substantivo — I\'m not a big fan of coffee — nunca depois de like: "I like of coffee" não existe.',
    practice: [
      { stem: 'Do you like ___? (cook)', answer: 'cooking', pt: 'Você gosta de cozinhar?' },
      { stem: "I can't stand ___ early. (get up)", answer: 'getting up', pt: 'Não suporto acordar cedo.' },
      { stem: "I'd rather ___ water. (have)", answer: 'have', pt: 'Prefiro água.' },
      { stem: "I'm not a big fan ___ blue cheese.", answer: 'of', pt: 'Não sou muito fã de queijo azul.' },
      { stem: 'I love ___ new restaurants. (try)', answer: 'trying', pt: 'Adoro experimentar restaurantes novos.' }
    ]
  },

  pronunciation: {
    focus: 'A redução de "I\'d rather" e o /ð/ que sobrevive nela',
    tip_pt: '"I\'d rather" some quase inteiro na fala rápida: sai algo como /aɪd ˈrɑːðə/, com o "would" reduzido a um /d/ colado no "I". Mas o /ð/ de "rather" continua lá, com a língua entre os dentes. Mesma coisa em "That sounds": o /ð/ inicial não vira /d/.',
    minimal_pairs: [
      { a: "I'd rather have tea", b: 'I rather have tea', ipa_a: '/aɪd ˈrɑːðə/', ipa_b: '/aɪ ˈrɑːðə/ ✗', pt: 'sem o /d/ do "would", a frase quebra' },
      { a: 'rather', b: 'radar', ipa_a: '/ˈrɑːðə/', ipa_b: '/ˈreɪdɑː/', pt: 'o /ð/ não é /d/' },
      { a: 'That sounds good', b: 'Dat sounds good', ipa_a: '/ðæt/', ipa_b: '/dæt/ ✗', pt: 'língua entre os dentes' }
    ],
    sentence: "I'd rather have the fish — that sounds delicious, and I'm not a big fan of the other thing."
  },

  l1: [
    {
      id: 'L1-like-of', category: 'preposition',
      pt_trigger: 'Eu gosto de peixe.', wrong: 'I like of fish.',
      correct_forms: ['I like fish.'],
      why_pt: 'O "gostar" do português exige a preposição "de", e o brasileiro a traduz junto. O verbo "like" em inglês não leva preposição nenhuma antes do objeto.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-foo4-doyoulike', 'LEX-foo4-ilove']
    },
    {
      id: 'L1-dont-like-blunt', category: 'pragmatic',
      pt_trigger: 'Não gosto disso. (na casa de alguém)', wrong: "I don't like it.",
      correct_forms: ["I'm not a big fan of it.", "It's not really my thing."],
      why_pt: 'Gramaticalmente perfeito e socialmente pesado. Em português "não gosto" é neutro; em inglês, dito sobre a comida de quem te recebeu, soa como avaliação negativa do trabalho da pessoa.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-foo4-imnotabigfanof', 'LEX-foo4-itsnotreallymything']
    },
    {
      id: 'L1-allergic-of', category: 'preposition',
      pt_trigger: 'Sou alérgico a camarão.', wrong: "I'm allergic of shrimp.",
      correct_forms: ["I'm allergic to shrimp.", "I'm allergic to shellfish."],
      why_pt: 'A preposição certa é "to", não "of" nem "with". Num aviso de alergia, a preposição errada pode fazer o ouvinte hesitar justamente no momento em que você precisa de clareza.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-foo4-imallergicto']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é uma recusa educada à mesa de quem cozinhou?', options: ["I'm not a big fan of it.", "It's not really my thing.", "I can't stand it.", "I'll pass on that one, thanks."], answer: "I can't stand it.", why: 'É forte demais para a casa de alguém — guarde para entre amigos e para comida que ninguém fez para você.' },
    { prompt: 'Qual destas você diz DEPOIS de provar a comida?', options: ['That sounds delicious.', 'That looks delicious.', 'This is delicious.', 'That sounds great.'], answer: 'This is delicious.', why: '"Sounds" é depois de ouvir a descrição, "looks" depois de ver, "is" depois de provar.' },
    { prompt: 'Qual NÃO leva verbo em -ing depois?', options: ['I like…', 'I love…', "I can't stand…", "I'd rather…"], answer: "I'd rather…", why: '"Would rather" pede o verbo na forma base: I\'d rather have, não I\'d rather having.' }
  ],

  sorting: {
    title: 'Onde cada frase cabe',
    bins: [
      { key: 'soft', label: 'Recusa educada' },
      { key: 'strong', label: 'Recusa forte ou fato' },
      { key: 'praise', label: 'Elogio' }
    ],
    tokens: [
      { text: "I'm not a big fan of blue cheese.", bin: 'soft', lexId: 'LEX-foo4-imnotabigfanof' },
      { text: "It's not really my thing.", bin: 'soft', lexId: 'LEX-foo4-itsnotreallymything' },
      { text: "Don't change anything for me.", bin: 'soft', lexId: 'LEX-foo4-donttrouble' },
      { text: "I can't stand coriander.", bin: 'strong', lexId: 'LEX-foo4-icantstand' },
      { text: "I'm allergic to shellfish.", bin: 'strong', lexId: 'LEX-foo4-imallergicto' },
      { text: 'That sounds delicious.', bin: 'praise', lexId: 'LEX-foo4-thatsoundsdelicious' },
      { text: 'I love seafood.', bin: 'praise', lexId: 'LEX-foo4-ilove' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém pergunta se você gosta de frutos do mar. Você adora.', must_use: 'LEX-foo4-ilove', models: ['I love seafood.', 'I love seafood — especially fish.'] },
    { scaffold: 'high', situation_pt: 'Avise que você é alérgico a camarão antes de o anfitrião começar a cozinhar.', must_use: 'LEX-foo4-imallergicto', models: ["I'm allergic to shellfish.", "Just so you know, I'm allergic to prawns."] },
    { scaffold: 'mid', situation_pt: 'O anfitrião sugere uma salada com queijo azul. Você não gosta, mas não quer dar trabalho.', must_use: 'LEX-foo4-imnotabigfanof', models: ["I'm not a big fan of blue cheese, but don't change anything for me.", "Honestly, I'm not a big fan of blue cheese — I'll just eat around it."] },
    { scaffold: 'mid', situation_pt: 'O anfitrião descreve o prato que vai fazer. Reaja bem.', must_use: 'LEX-foo4-thatsoundsdelicious', models: ['That sounds delicious.', 'That sounds delicious — can I help with anything?'] },
    { scaffold: 'low', situation_pt: 'Um amigo pergunta se você prefere ir a um restaurante ou comer na casa dele. Escolha e justifique.', must_use: 'LEX-foo4-idrathe', models: ["I'd rather have dinner at your place, honestly — restaurants are so loud.", "I'd rather have something simple at home than queue for an hour."] },
    { scaffold: 'low', situation_pt: 'Você vai jantar na casa de um colega estrangeiro pela primeira vez. Escreva a mensagem em que você avisa da sua restrição e tranquiliza a pessoa.', must_use: 'LEX-foo4-illeatanything', models: ["Thanks for the invite! Just so you know, I'm allergic to shellfish — but apart from that I'll eat almost anything.", "Looking forward to it. I can't eat prawns, but I'll eat almost anything else, so please don't change anything for me."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I love seafood, but I'm allergic to shellfish — prawns, crab, that kind of thing. Fish is fine, though. I'll eat almost anything else. Honestly, I'm not a big fan of blue cheese, but don't change anything for me. Grilled fish with lemon? That sounds delicious. I'd rather have that than a restaurant.",
    translation_pt: 'Adoro frutos do mar, mas sou alérgico aos com casca — camarão, caranguejo, esse tipo de coisa. Peixe, no entanto, está ótimo. Como quase tudo o resto. Sinceramente, não sou muito fã de queijo azul, mas não mude nada por minha causa. Peixe grelhado com limão? Parece delicioso. Prefiro isso a restaurante.',
    tips_pt: 'Repare no ritmo: a recusa vem sempre seguida de algo que alivia ("but don\'t change anything for me"). Treine esse par junto — a segunda frase é a que faz a primeira não soar mal.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Você foi convidado para jantar na casa de um colega estrangeiro. Responda ao convite por mensagem: aceite, avise de uma restrição sua, diga de um ingrediente de que não gosta sem soar exigente, e reaja bem ao prato que ele mencionou.',
    prompt_en: 'Reply to a dinner invitation: accept, mention a restriction, mention a dislike politely, and react to the dish.',
    goal: 'A pessoa terminar de ler sabendo exatamente o que cozinhar e sem sentir que você deu trabalho.',
    min_length: 60,
    required_items: ['LEX-foo4-imallergicto', 'LEX-foo4-imnotabigfanof', 'LEX-foo4-thatsoundsdelicious', 'LEX-foo4-donttrouble'],
    model_answers: [
      "Thanks so much for the invite — Saturday works for me. One thing before you plan the menu: I'm allergic to shellfish, so no prawns or crab. Apart from that I'll eat almost anything. I'm not a big fan of blue cheese either, but honestly, don't change anything for me — I can just leave it on the side. You said grilled fish with lemon and potatoes? That sounds delicious. Can I bring dessert?"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English: food episodes', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Dois apresentadores conversando sobre comida com transcrição completa — e cheios das expressões de gosto e desgosto que este módulo trabalhou.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: verbs followed by -ing', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Ataca diretamente o ponto gramatical do módulo: quais verbos pedem -ing e quais pedem a forma base.'
    },
    {
      title: 'TED-Ed — episódios sobre comida e alimentação', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://ed.ted.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Narração de um falante só, roteiro escrito, transcrição exata e ritmo constante — as condições que o shadowing exige, num tema que reaproveita o vocabulário do módulo.'
    }
  ]
});
