/* HOM-A1-01 · Rooms and Furniture (A1) — trilha central, casa
   Aplica o there is/are de PTX-A1-02 num tema concreto. */
Content.register({
  id: 'HOM-A1-01',
  minutes: 14, difficulty: 1,

  objectives: [
    { en: 'I can describe the rooms in my home.', pt: 'Consigo descrever os cômodos da minha casa.', skill: 'speaking_production' },
    { en: 'I can say what there is and is not in a room.', pt: 'Consigo dizer o que tem e o que não tem num cômodo.', skill: 'speaking_production' },
    { en: 'I can say where a thing is using prepositions of place.', pt: 'Consigo dizer onde uma coisa está usando preposições de lugar.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Olhe ao redor agora. Quantos móveis você consegue nomear em inglês sem pensar?',
    prompt_en: 'How many pieces of furniture can you name in English right now?',
    options: ['Menos de três', 'Uns cinco', 'Mais de dez', 'Não sei os nomes']
  },

  audio: {
    accent: 'AmE', wpm: 115,
    lines: [
      { speaker: 'Friend', text: 'Send me a photo of the new flat! What\'s it like?' },
      { speaker: 'You', text: 'It\'s small but bright. There are two bedrooms and one bathroom.', me: true },
      { speaker: 'Friend', text: 'And the living room?' },
      { speaker: 'You', text: 'There\'s a sofa, a coffee table and a big window. No TV yet.', me: true },
      { speaker: 'Friend', text: 'What about the kitchen?' },
      { speaker: 'You', text: 'It\'s tiny. There isn\'t a dishwasher, but there\'s a fridge and a stove.', me: true },
      { speaker: 'Friend', text: 'Where do you eat?' },
      { speaker: 'You', text: 'There\'s a small table next to the window. It fits two people.', me: true },
      { speaker: 'Friend', text: 'Sounds cosy. Any storage?' },
      { speaker: 'You', text: 'There\'s a wardrobe in the bedroom and some shelves above the desk.', me: true },
      { speaker: 'Friend', text: 'That\'s more than my place has!' },
      { speaker: 'You', text: 'Come and see it. The sofa turns into a bed.', me: true }
    ]
  },

  text: {
    genre: 'post', title: 'Describing a home in ten words', coverage: 96,
    body: [
      'Describing where you live is one of the first real conversations you have in a new language, and it is more useful than it looks. It trains three things at once: the vocabulary of everyday objects, the existential [[there is]] and [[there are]], and the prepositions that put things in space.',
      'Start with the count. English forces a choice Portuguese does not: [[There\'s a]] sofa for one thing, [[There are]] two bedrooms for more than one. Portuguese uses "tem" for both, so this is a decision Brazilian learners have to make consciously for a while before it becomes automatic.',
      'Then the negative, which is where most people improvise badly. "[[There isn\'t a]] dishwasher" is the natural form. Not "there is no dishwasher" — that exists but sounds heavier — and definitely not "hasn\'t a dishwasher".',
      'Now the objects. A few are traps for Portuguese speakers. A [[wardrobe]] is the piece of furniture where clothes go, and Americans usually say "closet" for the built-in version. A [[stove]] is what you cook on; British English says "cooker" or "hob". And the room itself: British "flat" and American "apartment" mean the same thing.',
      'Finally, position. Three prepositions cover almost everything: [[next to]] for beside, [[above]] for higher up, and "under" for below. English does not have a general-purpose "onde fica" gesture — you have to name the relationship.',
      'Put those together and you can describe any room you have ever been in. That is a surprisingly large amount of {{territory}} for ten words and one grammar point.'
    ],
    glossary: [
      { word: 'territory', en: 'an area you can cover or handle', pt: 'território, terreno coberto' }
    ],
    translation_pt: 'Descrever onde você mora é uma das primeiras conversas reais que se tem numa língua nova, e é mais útil do que parece. Treina três coisas ao mesmo tempo: o vocabulário de objetos do dia a dia, o "there is" e "there are" existenciais, e as preposições que põem as coisas no espaço. Comece pela contagem. O inglês obriga a uma escolha que o português não faz: "There\'s a sofa" para uma coisa, "There are two bedrooms" para mais de uma. O português usa "tem" para os dois, então esta é uma decisão que o aprendiz brasileiro precisa tomar conscientemente por um tempo, antes de virar automática. Depois a negativa, onde a maioria improvisa mal. "There isn\'t a dishwasher" é a forma natural. Não "there is no dishwasher" — que existe mas soa mais pesado — e definitivamente não "hasn\'t a dishwasher". Agora os objetos. Alguns são armadilhas para falantes de português. "Wardrobe" é o móvel onde vão as roupas, e os americanos costumam dizer "closet" para a versão embutida. "Stove" é onde se cozinha; o inglês britânico diz "cooker" ou "hob". E o próprio lugar: "flat" britânico e "apartment" americano significam a mesma coisa. Por fim, a posição. Três preposições cobrem quase tudo: "next to" para ao lado, "above" para acima, e "under" para embaixo. O inglês não tem um gesto genérico de "onde fica" — você tem que nomear a relação. Junte tudo isso e você consegue descrever qualquer cômodo em que já esteve. É uma quantidade surpreendente de terreno para dez palavras e um ponto gramatical.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What three things does describing your home train at once?',
      options: [
        { text: 'Vocabulary, there is/are, and prepositions of place.', correct: true },
        { text: 'Grammar, spelling, and pronunciation.', correct: false },
        { text: 'Past tense, questions, and adjectives.', correct: false }
      ], answer: 'Vocabulary, there is/are, and prepositions of place.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why is choosing between "there is" and "there are" hard for Brazilians?',
      options: [
        { text: 'Because Portuguese uses "tem" for both.', correct: true },
        { text: 'Because the words sound the same.', correct: false },
        { text: 'Because Portuguese has no plural.', correct: false }
      ], answer: 'Because Portuguese uses "tem" for both.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the American word for the British "flat"?',
      options: [
        { text: 'apartment', correct: true },
        { text: 'house', correct: false },
        { text: 'closet', correct: false }
      ], answer: 'apartment', evidence: 'British "flat" and American "apartment" mean the same thing'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say English has no "general-purpose gesture" for position?',
      options: [
        { text: 'Because English speakers do not use their hands.', correct: false },
        { text: 'Because you must name the exact spatial relationship with a preposition.', correct: true },
        { text: 'Because prepositions are optional in English.', correct: false }
      ], answer: 'Because you must name the exact spatial relationship with a preposition.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks describing a home is a small, limited topic.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'a surprisingly large amount of territory'
    }
  ],

  items: [
    {
      id: 'LEX-hom1-thereisa', form: "There's a", type: 'chunk', pattern: "There's a + [MÓVEL]",
      ipa: '/ðeəz ə/',
      meaning_en: 'Say one thing exists in a place.', meaning_pt: 'Tem um…',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Singular. Para plural, "There are". Nunca "has" — o "tem" existencial do português não vira "have" em inglês.',
      common_errors: ['Has a sofa', 'There is two bedrooms'],
      examples: [
        { en: "There's a sofa, a coffee table and a big window.", pt: 'Tem um sofá, uma mesa de centro e uma janela grande.' },
        { en: "There's a wardrobe in the bedroom.", pt: 'Tem um guarda-roupa no quarto.' }
      ],
      accept: ['there is a'],
      cloze: "There's a"
    },
    {
      id: 'LEX-hom1-thereisnta', form: "There isn't a", type: 'chunk', pattern: "There isn't a + [COISA]",
      ipa: '/ðeər ˈɪznt ə/',
      meaning_en: 'Say one thing does not exist in a place.', meaning_pt: 'Não tem…',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Negativa no singular. No plural: "There aren\'t any". "There is no dishwasher" também existe mas soa mais categórico.',
      common_errors: ["Hasn't a dishwasher", "There isn't no dishwasher"],
      examples: [
        { en: "There isn't a dishwasher, but there's a fridge.", pt: 'Não tem lava-louças, mas tem geladeira.' },
        { en: "There isn't a lift in the building.", pt: 'Não tem elevador no prédio.' }
      ],
      accept: ['there is not a'],
      cloze: "There isn't a"
    },
    {
      id: 'LEX-hom1-livingroom', form: 'living room', type: 'single_word', ipa: '/ˈlɪvɪŋ ruːm/',
      meaning_en: 'The main room where you relax and receive people.', meaning_pt: 'sala de estar',
      register: 'neutral', freq: 'high',
      usage_note: 'Duas palavras separadas. Britânico também usa "sitting room" ou "lounge". Não confundir com "living" sozinho, que significa "sustento".',
      common_errors: ['livingroom', 'live room'],
      examples: [
        { en: 'The living room has a big window.', pt: 'A sala de estar tem uma janela grande.' },
        { en: "We watch films in the living room.", pt: 'A gente assiste a filmes na sala.' }
      ]
    },
    {
      id: 'LEX-hom1-bedroom', form: 'bedroom', type: 'single_word', ipa: '/ˈbedruːm/',
      meaning_en: 'The room where you sleep.', meaning_pt: 'quarto',
      register: 'neutral', freq: 'high',
      usage_note: 'Uma palavra só. Anúncios de imóveis contam por quartos: "a two-bedroom flat" é um apartamento de dois quartos.',
      common_errors: ['bed room', 'dormitory'],
      examples: [
        { en: 'There are two bedrooms and one bathroom.', pt: 'Tem dois quartos e um banheiro.' },
        { en: "The bedroom is at the end of the hall.", pt: 'O quarto fica no fim do corredor.' }
      ]
    },
    {
      id: 'LEX-hom1-wardrobe', form: 'wardrobe', type: 'single_word', ipa: '/ˈwɔːdrəʊb/',
      meaning_en: 'A tall piece of furniture for hanging clothes.', meaning_pt: 'guarda-roupa',
      register: 'neutral', freq: 'mid',
      usage_note: 'Britânico. O americano diz "closet" para o embutido. A palavra também significa o conjunto de roupas de alguém: "her whole wardrobe".',
      common_errors: ['guard-robe', 'closet de roupa'],
      examples: [
        { en: "There's a wardrobe in the bedroom.", pt: 'Tem um guarda-roupa no quarto.' },
        { en: 'Put your coat in the wardrobe.', pt: 'Ponha seu casaco no guarda-roupa.' }
      ]
    },
    {
      id: 'LEX-hom1-fridge', form: 'fridge', type: 'single_word', ipa: '/frɪdʒ/',
      meaning_en: 'The cold cupboard where food is kept.', meaning_pt: 'geladeira',
      register: 'informal', freq: 'high',
      usage_note: 'Forma curta de "refrigerator", e é ela que se usa na fala. Dizer "refrigerator" inteiro soa a manual de instruções.',
      common_errors: ['refrigerator (na fala casual)', 'frigobar'],
      examples: [
        { en: "There's a fridge and a stove.", pt: 'Tem uma geladeira e um fogão.' },
        { en: 'The milk is in the fridge.', pt: 'O leite está na geladeira.' }
      ]
    },
    {
      id: 'LEX-hom1-nextto', form: 'next to', type: 'chunk', pattern: 'next to + [COISA]',
      ipa: '/ˈnekst tuː/',
      meaning_en: 'Beside something.', meaning_pt: 'ao lado de',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'A preposição de lugar mais usada da casa. Alternativa: "beside". Não confundir com "near", que é mais vago (perto, mas não colado).',
      common_errors: ['next of the window', 'at side of'],
      examples: [
        { en: "There's a small table next to the window.", pt: 'Tem uma mesinha ao lado da janela.' },
        { en: 'The lamp is next to the sofa.', pt: 'O abajur está ao lado do sofá.' }
      ]
    },
    {
      id: 'LEX-hom1-above', form: 'above', type: 'single_word', ipa: '/əˈbʌv/',
      meaning_en: 'Higher than something, not touching it.', meaning_pt: 'acima de',
      register: 'neutral', freq: 'high',
      usage_note: '"Above" é mais alto sem tocar; "on" é em cima tocando. As prateleiras ficam "above the desk", mas o livro fica "on the desk".',
      common_errors: ['on the desk (quando é acima)', 'over de'],
      examples: [
        { en: 'There are some shelves above the desk.', pt: 'Tem umas prateleiras acima da escrivaninha.' },
        { en: 'The clock is above the door.', pt: 'O relógio está acima da porta.' }
      ]
    },
    {
      id: 'LEX-hom1-itstinny', form: "It's tiny", type: 'chunk', ipa: '/ɪts ˈtaɪni/',
      meaning_en: 'Say something is very small.', meaning_pt: 'É minúsculo.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Mais expressivo que "very small" e muito frequente na fala sobre casas. O par natural: "It\'s tiny but bright."',
      common_errors: ['It is very tiny small', 'Is tiny'],
      examples: [
        { en: "It's tiny. There isn't a dishwasher.", pt: 'É minúsculo. Não tem lava-louças.' },
        { en: "The kitchen is tiny but it works.", pt: 'A cozinha é minúscula mas funciona.' }
      ]
    },
    {
      id: 'LEX-hom1-whatsitlike', form: "What's it like?", type: 'chunk', ipa: '/wɒts ɪt ˈlaɪk/',
      meaning_en: 'Ask for a description of something.', meaning_pt: 'Como é?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'O "like" no fim é obrigatório e não se traduz. Serve para tudo: "What\'s your new job like?", "What\'s the weather like?".',
      common_errors: ['How is it like?', "What's it?"],
      examples: [
        { en: "Send me a photo of the new flat! What's it like?", pt: 'Me manda uma foto do apartamento novo! Como é?' },
        { en: "What's your new place like?", pt: 'Como é sua casa nova?' }
      ],
      cloze: "What's it like"
    }
  ],

  recycled: ['LEX-ptx2-thereis', 'LEX-ptx2-thereare', 'LEX-ptx2-therearent', 'LEX-nat-whatstheweatherlike', 'LEX-a1-ilivein'],

  grammar: {
    id: 'GRM-there-is-are-place',
    name_pt: 'There is / there are e as preposições de lugar',
    noticing: [
      "[[There's a]] sofa, a coffee table and a big window.",
      "[[There are]] two bedrooms and one bathroom.",
      "[[There isn't a]] dishwasher.",
      "There's a small table [[next to]] the window.",
      "There are some shelves [[above]] the desk."
    ],
    question: 'Nas duas primeiras frases, o que decide entre "There\'s" e "There are"? E nas duas últimas, o que a palavra em destaque está dizendo sobre a posição?',
    rule_pt: 'Use "There\'s" (there is) para uma coisa e "There are" para mais de uma: There\'s a sofa. There are two bedrooms. Na negativa: "There isn\'t a…" no singular e "There aren\'t any…" no plural. Nunca use "has" ou "have" para existência — isso é posse. Para posição, três preposições resolvem quase tudo: "next to" (ao lado, encostado), "above" (acima, sem tocar) e "under" (embaixo). Cuidado com "on" e "above": o livro está ON the desk, mas a prateleira está ABOVE the desk.',
    practice: [
      { stem: '___ two bedrooms in the flat.', answer: 'There are', pt: 'Tem dois quartos no apartamento.' },
      { stem: '___ a fridge in the kitchen.', answer: "There's", alts: ['There is'], pt: 'Tem uma geladeira na cozinha.' },
      { stem: "___ a dishwasher, unfortunately.", answer: "There isn't", alts: ['There is not'], pt: 'Não tem lava-louças, infelizmente.' },
      { stem: 'The table is ___ the window.', answer: 'next to', alts: ['beside'], pt: 'A mesa fica ao lado da janela.' },
      { stem: 'The shelves are ___ the desk.', answer: 'above', pt: 'As prateleiras ficam acima da escrivaninha.' }
    ]
  },

  pronunciation: {
    focus: 'A redução de "There\'s" e o /ð/ que sobrevive nela',
    tip_pt: 'Na fala rápida "There\'s" vira /ðəz/, quase colado na palavra seguinte: "There\'s a sofa" sai como /ðəzəˈsəʊfə/. O /ð/ continua lá, com a língua entre os dentes — trocá-lo por /d/ ("dere\'s") é o erro que entrega o sotaque. E "There are" reduz para /ðərə/, não desaparece.',
    minimal_pairs: [
      { a: "There's /ðəz/", b: "Dere's /dəz/", ipa_a: 'língua entre os dentes', ipa_b: '✗', pt: 'o /ð/ não vira /d/' },
      { a: 'above /əˈbʌv/', b: 'above /ˈeɪbʌv/', ipa_a: 'batida na segunda', ipa_b: '✗', pt: 'a-BOVE, não A-bove' },
      { a: 'wardrobe /ˈwɔːdrəʊb/', b: 'ward-ro-be', ipa_a: 'duas sílabas', ipa_b: '✗ três', pt: 'o "e" final é mudo' }
    ],
    sentence: "There's a wardrobe next to the bed, and there are shelves above the desk."
  },

  l1: [
    {
      id: 'L1-tem-has-house', category: 'collocation',
      pt_trigger: 'Tem uma geladeira na cozinha.', wrong: 'Has a fridge in the kitchen.',
      correct_forms: ["There's a fridge in the kitchen.", 'There is a fridge in the kitchen.'],
      why_pt: 'O "tem" existencial do português coincide com o "tem" de posse, e o brasileiro traduz os dois como "have/has". Existência é "there is/are"; posse é "have/has": "The kitchen has a window" também existe, mas descreve o cômodo como dono.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-hom1-thereisa', 'LEX-hom1-thereisnta']
    },
    {
      id: 'L1-there-is-plural', category: 'morphology',
      pt_trigger: 'Tem dois quartos.', wrong: 'There is two bedrooms.',
      correct_forms: ['There are two bedrooms.'],
      why_pt: 'Como o português usa "tem" invariável para singular e plural, o brasileiro não sente a necessidade de mudar o verbo. Em inglês a concordância é obrigatória e o erro é imediatamente audível.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-hom1-thereisa']
    },
    {
      id: 'L1-next-of', category: 'preposition',
      pt_trigger: 'ao lado da janela', wrong: 'next of the window',
      correct_forms: ['next to the window', 'beside the window'],
      why_pt: 'O "de" do português puxa "of" por reflexo. A colocação inglesa é fixa com "to": next TO. É um bloco a decorar inteiro, não a montar peça por peça.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-hom1-nextto']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é um cômodo?', options: ['bedroom', 'living room', 'wardrobe', 'kitchen'], answer: 'wardrobe', why: '"Wardrobe" é um móvel, não um cômodo.' },
    { prompt: 'Qual frase está ERRADA?', options: ["There's a fridge.", 'There are two bedrooms.', 'There is two bedrooms.', "There isn't a lift."], answer: 'There is two bedrooms.', why: 'Plural pede "There are".' },
    { prompt: 'Qual preposição NÃO indica posição acima?', options: ['above', 'over', 'on top of', 'under'], answer: 'under', why: '"Under" é embaixo — o oposto das outras três.' }
  ],

  sorting: {
    title: 'Cômodo ou móvel?',
    bins: [
      { key: 'room', label: 'Cômodo' },
      { key: 'furniture', label: 'Móvel ou aparelho' }
    ],
    tokens: [
      { text: 'living room', bin: 'room', lexId: 'LEX-hom1-livingroom' },
      { text: 'bedroom', bin: 'room', lexId: 'LEX-hom1-bedroom' },
      { text: 'kitchen', bin: 'room' },
      { text: 'bathroom', bin: 'room' },
      { text: 'wardrobe', bin: 'furniture', lexId: 'LEX-hom1-wardrobe' },
      { text: 'fridge', bin: 'furniture', lexId: 'LEX-hom1-fridge' },
      { text: 'sofa', bin: 'furniture' },
      { text: 'shelves', bin: 'furniture' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um amigo pergunta como é a sua casa nova. Diga quantos quartos tem.', must_use: 'LEX-hom1-thereisa', models: ["There's one bedroom and a small living room.", "There's a bedroom, a kitchen and a bathroom."] },
    { scaffold: 'high', situation_pt: 'Sua cozinha não tem lava-louças. Diga isso.', must_use: 'LEX-hom1-thereisnta', models: ["There isn't a dishwasher.", "There isn't a dishwasher, but there's a fridge."] },
    { scaffold: 'mid', situation_pt: 'Descreva onde fica a mesa em relação à janela.', must_use: 'LEX-hom1-nextto', models: ["There's a small table next to the window.", 'The table is next to the window.'] },
    { scaffold: 'mid', situation_pt: 'Sua cozinha é muito pequena, mas você não reclama.', must_use: 'LEX-hom1-itstinny', models: ["It's tiny, but it works.", "The kitchen is tiny — I don't cook much anyway."] },
    { scaffold: 'low', situation_pt: 'Um amigo mudou de casa. Peça uma descrição do lugar.', must_use: 'LEX-hom1-whatsitlike', models: ["What's it like? Send me a photo!", "So you moved — what's the new place like?"] },
    { scaffold: 'low', situation_pt: 'Descreva o seu quarto em duas frases: o que tem, o que não tem, e onde as coisas ficam.', must_use: 'LEX-hom1-above', models: ["There's a bed, a wardrobe and a desk. There are some shelves above the desk, but there isn't a TV.", "There's a wardrobe next to the door and shelves above the bed."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "It's small but bright. There are two bedrooms and one bathroom. In the living room there's a sofa, a coffee table and a big window. The kitchen is tiny — there isn't a dishwasher, but there's a fridge and a stove. There's a small table next to the window, and some shelves above the desk.",
    translation_pt: 'É pequeno mas claro. Tem dois quartos e um banheiro. Na sala tem um sofá, uma mesa de centro e uma janela grande. A cozinha é minúscula — não tem lava-louças, mas tem geladeira e fogão. Tem uma mesinha ao lado da janela, e umas prateleiras acima da escrivaninha.',
    tips_pt: 'Repare que quase toda frase começa com "There\'s" ou "There are", reduzidos a /ðəz/ e /ðərə/. Mantenha a redução, mas nunca troque o /ð/ por /d/. E não deixe o "There" sumir de vez — reduzir não é apagar.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Descreva a sua casa ou apartamento para alguém que nunca foi: quantos cômodos tem, o que tem na sala, o que falta na cozinha, e onde ficam duas coisas. Escreva 6 a 8 frases.',
    prompt_en: 'Describe your home: the rooms, what there is, what there is not, and where two things are.',
    goal: 'Escrever oito frases sem usar "has" para existência e acertando singular e plural.',
    min_length: 60,
    required_items: ['LEX-hom1-thereisa', 'LEX-hom1-thereisnta', 'LEX-hom1-nextto', 'LEX-hom1-above'],
    model_answers: [
      "I live in a small flat near the centre. There are two bedrooms, a living room and one bathroom. In the living room there's a sofa, a coffee table and a big window that faces the street. The kitchen is tiny — there isn't a dishwasher and there isn't much space, but there's a fridge and a stove. There's a small table next to the window where I eat and work. In my bedroom there's a wardrobe, and there are some shelves above the desk for my books."
    ]
  },

  resources: [
    {
      title: 'VOA Learning English — Let\'s Learn English, Lesson 4: This Is My House', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Episódio dedicado a cômodos e móveis, com apoio visual e transcrição — exatamente o vocabulário deste módulo em contexto falado.'
    },
    {
      title: 'BBC Learning English — English You Need: describing places', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Traz o vocabulário britânico de casa — "flat", "wardrobe", "cooker" — que difere do americano e que o Documento 4 exige expor ao longo do curso.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata. As notícias de nível 1 são cheias de "There is/are" — repita cada frase logo depois de ouvir.'
    }
  ]
});
