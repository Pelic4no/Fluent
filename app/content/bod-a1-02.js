/* BOD-A1-02 · Describing People's Appearance (A1) — trilha central, corpo e roupas
   Introduz have got e a ordem dos adjetivos. */
Content.register({
  id: 'BOD-A1-02',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can describe what someone looks like.', pt: 'Consigo descrever a aparência de alguém.', skill: 'speaking_production' },
    { en: 'I can identify a person in a group so others find them.', pt: 'Consigo identificar uma pessoa num grupo para que os outros a encontrem.', skill: 'speaking_interaction' },
    { en: 'I can put adjectives in the order English expects.', pt: 'Consigo pôr os adjetivos na ordem que o inglês espera.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Você combinou de encontrar alguém que nunca viu. Como descreveria a si mesmo em uma frase?',
    prompt_en: 'You are meeting someone who has never seen you. Describe yourself in one sentence.',
    options: ['Pela roupa que estou usando', 'Pela altura e cabelo', 'Pela idade', 'Nunca soube fazer isso']
  },

  audio: {
    accent: 'BrE', wpm: 120,
    lines: [
      { speaker: 'Friend', text: "I'm at the café — where are you?" },
      { speaker: 'You', text: "Just arriving. What do you look like? We've never met!", me: true },
      { speaker: 'Friend', text: "Right! I'm tall, with short dark hair and glasses." },
      { speaker: 'You', text: 'Okay. What are you wearing?', me: true },
      { speaker: 'Friend', text: "A green jacket. I'm sitting near the window." },
      { speaker: 'You', text: "I think I see you. Are you the one with the beard?", me: true },
      { speaker: 'Friend', text: 'That\'s me. And you?' },
      { speaker: 'You', text: "I'm quite short, with long curly hair. I've got a red backpack.", me: true },
      { speaker: 'Friend', text: 'Oh, I can see you now. Come over!' },
      { speaker: 'You', text: 'On my way. You look exactly like your photo, by the way.', me: true },
      { speaker: 'Friend', text: 'Ha — that\'s rare.' }
    ]
  },

  text: {
    genre: 'article', title: 'How to be found in a crowded café', coverage: 96,
    body: [
      'There is a specific moment where this vocabulary stops being a textbook exercise and becomes urgent: you are meeting someone you have never seen, in a busy place, and you have about two sentences to make yourself findable.',
      'English answers that with a fixed question — "[[What do you look like?]]" — and a fixed shape for the answer. You start with build and height, add hair, and finish with anything distinctive: glasses, a beard, what you are carrying.',
      'The verb matters here. "[[Look like]]" asks about permanent appearance. "[[What are you wearing?]]" asks about today\'s clothes. Confusing them is the most common slip: "How are you?" asks about mood, "What do you look like?" asks about your face, and "What are you like?" asks about your personality. Three similar questions, three completely different answers.',
      'For features, British English leans on "[[have got]]": "I\'ve got long hair", "she\'s got glasses". Americans usually just say "have": "I have long hair". Both are correct everywhere; "have got" is simply more common in speech, especially in Britain.',
      'Then comes the trap that no amount of vocabulary fixes: adjective order. English stacks them in a fixed sequence — size, then age, then colour. So it is "[[short dark hair]]", never "dark short hair". "[[Long curly hair]]", never "curly long hair". Portuguese puts adjectives after the noun and in almost any order, so this has to be learned as a rhythm rather than a rule.',
      'The last piece is how to point someone out without pointing: "[[the one with]]". "Are you the one with the beard?" "She\'s the one with the red backpack." It is short, it is polite, and it does the identifying work that a gesture would do — which is exactly what you need when the other person cannot {{see}} you yet.'
    ],
    glossary: [
      { word: 'see', en: 'to notice with your eyes; here, to locate', pt: 'ver, localizar' }
    ],
    translation_pt: 'Existe um momento específico em que esse vocabulário deixa de ser exercício de livro e vira urgente: você vai encontrar alguém que nunca viu, num lugar cheio, e tem umas duas frases para se tornar localizável. O inglês responde a isso com uma pergunta fixa — "What do you look like?" — e um formato fixo de resposta. Você começa por porte e altura, acrescenta cabelo, e termina com qualquer coisa distintiva: óculos, barba, o que você está carregando. O verbo importa aqui. "Look like" pergunta pela aparência permanente. "What are you wearing?" pergunta pela roupa de hoje. Confundi-los é o deslize mais comum: "How are you?" pergunta pelo humor, "What do you look like?" pergunta pelo rosto, e "What are you like?" pergunta pela personalidade. Três perguntas parecidas, três respostas completamente diferentes. Para características, o inglês britânico se apoia em "have got": "I\'ve got long hair", "she\'s got glasses". Americanos costumam dizer só "have": "I have long hair". As duas estão certas em todo lugar; "have got" é simplesmente mais comum na fala, principalmente na Grã-Bretanha. Depois vem a armadilha que nenhuma quantidade de vocabulário resolve: a ordem dos adjetivos. O inglês os empilha numa sequência fixa — tamanho, depois idade, depois cor. Então é "short dark hair", nunca "dark short hair". "Long curly hair", nunca "curly long hair". O português põe adjetivos depois do substantivo e em quase qualquer ordem, então isso precisa ser aprendido como ritmo, não como regra. A última peça é como apontar alguém sem apontar: "the one with". "Are you the one with the beard?" "She\'s the one with the red backpack." É curto, é educado, e faz o trabalho de identificação que um gesto faria — que é exatamente o que você precisa quando a outra pessoa ainda não consegue te ver.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What situation does the writer use to make this vocabulary urgent?',
      options: [
        { text: 'Describing a criminal to the police.', correct: false },
        { text: 'Meeting someone you have never seen, in a busy place.', correct: true, feedback: 'Isso: você tem duas frases para se tornar localizável.' },
        { text: 'Writing a dating profile.', correct: false }
      ], answer: 'Meeting someone you have never seen, in a busy place.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "What are you like?" ask about?',
      options: [
        { text: 'Your personality.', correct: true },
        { text: 'Your face.', correct: false },
        { text: 'Your clothes.', correct: false }
      ], answer: 'Your personality.', evidence: '"What are you like?" asks about your personality'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the correct adjective order?',
      options: [
        { text: 'size, age, colour', correct: true },
        { text: 'colour, size, age', correct: false },
        { text: 'age, colour, size', correct: false }
      ], answer: 'size, age, colour'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer call "the one with" useful?',
      options: [
        { text: 'Because it is formal.', correct: false },
        { text: 'Because it identifies someone when a gesture is impossible.', correct: true },
        { text: 'Because it is shorter than a name.', correct: false }
      ], answer: 'Because it identifies someone when a gesture is impossible.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says "have got" is incorrect in American English.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'Both are correct everywhere'
    }
  ],

  items: [
    {
      id: 'LEX-bod2-whatdoyoulooklike', form: 'What do you look like?', type: 'chunk',
      ipa: '/ˈwɒt dʒuː ˈlʊk laɪk/',
      meaning_en: 'Ask about someone\'s physical appearance.', meaning_pt: 'Como você é (fisicamente)?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Não confunda com "What are you like?" (personalidade) nem "How are you?" (humor). O "like" no fim é obrigatório.',
      common_errors: ['How do you look like?', 'How are you physically?'],
      examples: [
        { en: "What do you look like? We've never met!", pt: 'Como você é? A gente nunca se viu!' },
        { en: 'What does she look like?', pt: 'Como ela é?' }
      ],
      cloze: 'What do you look like'
    },
    {
      id: 'LEX-bod2-ivegot', form: "I've got", type: 'chunk', pattern: "I've got + [CARACTERÍSTICA]",
      ipa: '/aɪv ˈɡɒt/',
      meaning_en: 'Say what physical features you have.', meaning_pt: 'Eu tenho…',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Britânico e muito frequente na fala. O americano diz só "I have". Nunca "I have got got" nem "I am got".',
      common_errors: ['I have got long hair (redundante em escrita formal)', 'I am with long hair'],
      examples: [
        { en: "I've got a red backpack.", pt: 'Eu tenho uma mochila vermelha.' },
        { en: "She's got glasses.", pt: 'Ela usa óculos.' }
      ],
      accept: ['I have']
    },
    {
      id: 'LEX-bod2-shortdarkhair', form: 'short dark hair', type: 'chunk',
      pattern: '[TAMANHO] + [COR] + hair',
      ipa: '/ˈʃɔːt ˈdɑːk ˈheə/',
      meaning_en: 'Describe hair by length and colour, in that order.', meaning_pt: 'cabelo curto e escuro',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Ordem fixa: tamanho antes de cor. "Dark short hair" soa errado a um falante nativo, mesmo sendo compreensível. E "hair" é incontável: nunca "hairs" para o cabelo da cabeça.',
      common_errors: ['dark short hair', 'short dark hairs'],
      examples: [
        { en: "I'm tall, with short dark hair and glasses.", pt: 'Sou alto, de cabelo curto e escuro, e uso óculos.' },
        { en: 'He has short dark hair.', pt: 'Ele tem cabelo curto e escuro.' }
      ]
    },
    {
      id: 'LEX-bod2-longcurlyhair', form: 'long curly hair', type: 'chunk',
      ipa: '/ˈlɒŋ ˈkɜːli ˈheə/',
      meaning_en: 'Hair that is long and curls.', meaning_pt: 'cabelo longo e cacheado',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Mesma ordem: tamanho primeiro. Outros tipos: straight (liso), wavy (ondulado), curly (cacheado).',
      common_errors: ['curly long hair', 'hair long curly'],
      examples: [
        { en: "I'm quite short, with long curly hair.", pt: 'Sou bem baixo, de cabelo longo e cacheado.' },
        { en: 'She has long curly hair.', pt: 'Ela tem cabelo longo e cacheado.' }
      ]
    },
    {
      id: 'LEX-bod2-theonewith', form: 'the one with', type: 'chunk', pattern: 'the one with + [CARACTERÍSTICA]',
      ipa: '/ðə ˈwʌn wɪð/',
      meaning_en: 'Identify a person by a distinguishing feature.', meaning_pt: 'aquele(a) de/com…',
      register: 'informal', freq: 'high', functions: ['identifying'],
      usage_note: 'A fórmula para apontar alguém sem apontar. Funciona com objeto, roupa ou traço: the one with the beard, the one with the red bag.',
      common_errors: ['the one that has the beard (mais pesado)', 'the of the beard'],
      examples: [
        { en: 'Are you the one with the beard?', pt: 'Você é o de barba?' },
        { en: "She's the one with the red backpack.", pt: 'Ela é a da mochila vermelha.' }
      ],
      cloze: 'the one with'
    },
    {
      id: 'LEX-bod2-whatareyouwearing', form: 'What are you wearing?', type: 'chunk',
      ipa: '/ˈwɒt ə juː ˈweərɪŋ/',
      meaning_en: 'Ask what clothes someone has on right now.', meaning_pt: 'O que você está vestindo?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Presente contínuo porque é agora, temporário. Diferente de "What do you wear?" (o que você costuma vestir).',
      common_errors: ['What do you wear now?', 'What are you dressing?'],
      examples: [
        { en: 'Okay. What are you wearing?', pt: 'Certo. O que você está vestindo?' },
        { en: "What are you wearing? I'll look for you.", pt: 'O que você está vestindo? Vou procurar você.' }
      ],
      cloze: 'What are you wearing'
    },
    {
      id: 'LEX-bod2-tall', form: 'tall', type: 'single_word', ipa: '/tɔːl/',
      meaning_en: 'Having greater than average height.', meaning_pt: 'alto',
      register: 'neutral', freq: 'high',
      usage_note: 'Só para pessoas, árvores e prédios. Para objetos, "high": a high wall, a tall person. O oposto para pessoa é "short", nunca "low".',
      common_errors: ['high person', 'I am with 1.80'],
      examples: [
        { en: "I'm tall, with short dark hair.", pt: 'Sou alto, de cabelo curto e escuro.' },
        { en: "He's quite tall.", pt: 'Ele é bem alto.' }
      ]
    },
    {
      id: 'LEX-bod2-short', form: 'short', type: 'single_word', ipa: '/ʃɔːt/',
      meaning_en: 'Having less than average height; also, not long.', meaning_pt: 'baixo (pessoa); curto (coisa)',
      register: 'neutral', freq: 'high',
      usage_note: 'Serve para altura de pessoa E para comprimento de cabelo — mesma palavra, contextos diferentes. Nunca "low" para pessoa.',
      common_errors: ['low person', 'little (para altura)'],
      examples: [
        { en: "I'm quite short, with long curly hair.", pt: 'Sou bem baixo, de cabelo longo e cacheado.' },
        { en: 'She has short hair.', pt: 'Ela tem cabelo curto.' }
      ]
    },
    {
      id: 'LEX-bod2-glasses', form: 'glasses', type: 'single_word', ipa: '/ˈɡlɑːsɪz/',
      meaning_en: 'Lenses worn to see better.', meaning_pt: 'óculos',
      register: 'neutral', freq: 'high',
      usage_note: 'Sempre plural, como em português: "glasses are", nunca "a glass". Para uma unidade: "a pair of glasses". "Glass" no singular é vidro ou copo.',
      common_errors: ['a glass (para óculos)', 'eyeglass'],
      examples: [
        { en: "I'm tall, with short dark hair and glasses.", pt: 'Sou alto, de cabelo curto e escuro, e uso óculos.' },
        { en: 'He wears glasses.', pt: 'Ele usa óculos.' }
      ]
    },
    {
      id: 'LEX-bod2-youlookexactlylike', form: 'You look exactly like', type: 'chunk',
      pattern: 'You look exactly like + [PESSOA / COISA]',
      ipa: '/juː ˈlʊk ɪɡˈzæktli laɪk/',
      meaning_en: 'Say someone resembles something or someone closely.', meaning_pt: 'Você é exatamente igual a…',
      register: 'informal', freq: 'mid', functions: ['describing'],
      usage_note: '"Look like" + substantivo. Sem o "like", "you look tired" significa como você ESTÁ, não com quem se parece.',
      common_errors: ['You look exactly your photo', 'You are exactly like'],
      examples: [
        { en: 'You look exactly like your photo, by the way.', pt: 'Aliás, você é exatamente igual à sua foto.' },
        { en: 'She looks exactly like her mother.', pt: 'Ela é exatamente igual à mãe.' }
      ],
      cloze: 'look exactly like'
    }
  ],

  recycled: ['LEX-bod-wearing', 'LEX-bod-apairof', 'LEX-day4-welookalike', 'LEX-rel12-hissister', 'LEX-hom1-whatsitlike'],

  grammar: {
    id: 'GRM-have-got-adjective-order',
    name_pt: 'have got e a ordem dos adjetivos',
    noticing: [
      "[[I've got]] a red backpack.",
      "She's got glasses.",
      "I'm tall, with [[short dark]] hair.",
      "with [[long curly]] hair"
    ],
    question: 'Nas duas primeiras frases, qual verbo aparece para dizer o que a pessoa tem? E nas duas últimas, qual adjetivo vem primeiro: o de tamanho ou o de cor?',
    rule_pt: 'Para características físicas, o inglês britânico usa "have got": I\'ve got long hair, she\'s got glasses. O americano usa só "have": I have long hair. As duas formas estão certas; "have got" é mais comum na fala. A ordem dos adjetivos é fixa e não se negocia: tamanho vem antes de idade, que vem antes de cor. Por isso é "short dark hair" e "long curly hair", nunca o contrário. O português põe os adjetivos depois do substantivo e aceita quase qualquer ordem, então esta sequência precisa virar hábito auditivo. E cuidado: "hair" é incontável quando se fala do cabelo da cabeça — nunca "hairs".',
    practice: [
      { stem: "I ___ got long hair.", answer: "'ve", alts: ['have'], pt: 'Eu tenho cabelo longo.' },
      { stem: 'She ___ got glasses.', answer: "'s", alts: ['has'], pt: 'Ela usa óculos.' },
      { stem: 'He has ___ hair. (curto, escuro)', answer: 'short dark', pt: 'Ele tem cabelo curto e escuro.' },
      { stem: "Are you the one ___ the beard?", answer: 'with', pt: 'Você é o de barba?' },
      { stem: "What do you look ___?", answer: 'like', pt: 'Como você é?' }
    ]
  },

  pronunciation: {
    focus: 'A vogal longa de "tall" e "short", e o /z/ de "glasses"',
    tip_pt: '"Tall" /tɔːl/ e "short" /ʃɔːt/ têm a mesma vogal longa e arredondada — a boca faz um "ó" aberto e segura. O brasileiro tende a encurtar demais. E "glasses" termina em /ɪz/, uma sílaba nova, porque a palavra já acaba em /s/: GLA-siz. O mesmo vale para todos os plurais depois de s, z, ʃ, tʃ: watches, boxes, dresses.',
    minimal_pairs: [
      { a: 'tall /tɔːl/', b: 'tell /tel/', ipa_a: 'alto', ipa_b: 'contar', pt: 'vogal longa arredondada × curta' },
      { a: 'short /ʃɔːt/', b: 'shot /ʃɒt/', ipa_a: 'baixo, curto', ipa_b: 'tiro', pt: 'a duração muda a palavra' },
      { a: 'glasses /ˈɡlɑːsɪz/', b: 'glass /ɡlɑːs/', ipa_a: 'duas sílabas', ipa_b: 'uma', pt: 'o plural vira sílaba depois de /s/' }
    ],
    sentence: "She's tall, with short dark hair and glasses — she's the one with the green jacket."
  },

  l1: [
    {
      id: 'L1-how-do-you-look-like', category: 'word_order',
      pt_trigger: 'Como você é?', wrong: 'How do you look like?',
      correct_forms: ['What do you look like?', 'How do you look?'],
      why_pt: 'Duas perguntas certas se misturam: "How do you look?" e "What do you look like?". O "like" só combina com "what", nunca com "how" — e o brasileiro escolhe "how" porque "como" é a tradução direta.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-bod2-whatdoyoulooklike']
    },
    {
      id: 'L1-adjective-order-bod', category: 'word_order',
      pt_trigger: 'cabelo escuro curto', wrong: 'dark short hair',
      correct_forms: ['short dark hair'],
      why_pt: 'O português põe os adjetivos depois do substantivo e em ordem livre. O inglês os põe antes e em sequência fixa: tamanho, idade, cor. Inverter não impede a compreensão, mas soa imediatamente estrangeiro.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-bod2-shortdarkhair', 'LEX-bod2-longcurlyhair']
    },
    {
      id: 'L1-hairs-plural', category: 'countability',
      pt_trigger: 'Ela tem cabelos longos.', wrong: 'She has long hairs.',
      correct_forms: ['She has long hair.', "She's got long hair."],
      why_pt: 'O português usa "cabelos" no plural com naturalidade. Em inglês, "hair" é incontável para o cabelo da cabeça; "hairs" sugere fios individuais soltos — a imagem que a frase cria é bem diferente da pretendida.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-bod2-longcurlyhair']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual pergunta é sobre PERSONALIDADE, não aparência?', options: ['What do you look like?', 'What are you like?', 'What colour is your hair?', 'Are you tall?'], answer: 'What are you like?', why: 'Sem o "look", a pergunta passa a ser sobre como a pessoa É, não como parece.' },
    { prompt: 'Qual está na ordem ERRADA?', options: ['short dark hair', 'long curly hair', 'curly long hair', 'short blonde hair'], answer: 'curly long hair', why: 'Tamanho vem antes: long curly hair.' },
    { prompt: 'Qual NÃO descreve altura de pessoa?', options: ['tall', 'short', 'high', 'average height'], answer: 'high', why: '"High" serve para muros e prateleiras, não para pessoas.' }
  ],

  sorting: {
    title: 'Aparência permanente ou roupa de hoje?',
    bins: [
      { key: 'permanent', label: 'Como a pessoa é' },
      { key: 'today', label: 'O que está vestindo' }
    ],
    tokens: [
      { text: 'short dark hair', bin: 'permanent', lexId: 'LEX-bod2-shortdarkhair' },
      { text: 'tall', bin: 'permanent', lexId: 'LEX-bod2-tall' },
      { text: 'glasses', bin: 'permanent', lexId: 'LEX-bod2-glasses' },
      { text: 'long curly hair', bin: 'permanent', lexId: 'LEX-bod2-longcurlyhair' },
      { text: 'a green jacket', bin: 'today', lexId: 'LEX-bod2-whatareyouwearing' },
      { text: 'a red backpack', bin: 'today', lexId: 'LEX-bod2-ivegot' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você vai encontrar alguém que nunca viu. Pergunte como a pessoa é.', must_use: 'LEX-bod2-whatdoyoulooklike', models: ["What do you look like? We've never met.", 'What do you look like, so I can find you?'] },
    { scaffold: 'high', situation_pt: 'Descreva-se: altura e cabelo.', must_use: 'LEX-bod2-shortdarkhair', models: ["I'm tall, with short dark hair.", "I've got short dark hair and I'm quite tall."] },
    { scaffold: 'mid', situation_pt: 'Você acha que viu a pessoa. Confirme por um traço distintivo.', must_use: 'LEX-bod2-theonewith', models: ['Are you the one with the beard?', 'Are you the one with the green jacket?'] },
    { scaffold: 'mid', situation_pt: 'A pessoa vai te procurar. Diga o que você está vestindo.', must_use: 'LEX-bod2-whatareyouwearing', models: ["I'm wearing a red jacket. What are you wearing?", "What are you wearing? I'll look for you."] },
    { scaffold: 'low', situation_pt: 'Descreva um amigo seu em três frases, para alguém que vai buscá-lo no aeroporto.', must_use: 'LEX-bod2-ivegot', models: ["He's quite tall and he's got short dark hair and glasses. He'll be wearing a blue coat. He's the one with the big grey suitcase.", "She's got long curly hair and she's fairly short. She's usually wearing a denim jacket."] },
    { scaffold: 'low', situation_pt: 'Você finalmente encontrou a pessoa e ela é igual à foto do perfil. Comente.', must_use: 'LEX-bod2-youlookexactlylike', models: ['You look exactly like your photo, by the way.', 'Ha — you look exactly like I expected.'] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "What do you look like? We've never met. I'm tall, with short dark hair and glasses. I'm wearing a green jacket, sitting near the window. Are you the one with the beard? I'm quite short, with long curly hair, and I've got a red backpack. You look exactly like your photo.",
    translation_pt: 'Como você é? A gente nunca se viu. Sou alto, de cabelo curto e escuro, e uso óculos. Estou de jaqueta verde, sentado perto da janela. Você é o de barba? Sou bem baixo, de cabelo longo e cacheado, e tenho uma mochila vermelha. Você é exatamente igual à sua foto.',
    tips_pt: 'Repare que os adjetivos vêm sempre na mesma ordem — tamanho, depois cor. Diga "short dark" e "long curly" como se fossem uma palavra só, sem pausa entre os dois: é assim que o padrão vira automático.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva a mensagem que você mandaria para alguém que vai te encontrar pela primeira vez num lugar cheio: descreva sua aparência, o que está vestindo, e onde você está. Depois descreva a pessoa que vem com você.',
    prompt_en: 'Write a message describing yourself to someone meeting you for the first time in a busy place.',
    goal: 'A pessoa te achar sem precisar de mais nenhuma mensagem.',
    min_length: 60,
    required_items: ['LEX-bod2-ivegot', 'LEX-bod2-shortdarkhair', 'LEX-bod2-theonewith', 'LEX-bod2-whatareyouwearing'],
    model_answers: [
      "Hi! I'm on my way — should be there in five minutes. I'm quite tall, with short dark hair, and I've got glasses. I'm wearing a grey coat and I'll have a black laptop bag with me. I'll try to sit near the window. My colleague is coming too — she's the one with the long curly hair and the red backpack. What are you wearing, so I can spot you first?"
    ]
  },

  resources: [
    {
      title: 'VOA Learning English — Let\'s Learn English: describing people', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Descrições de pessoas no ritmo A1, com apoio visual — vendo a pessoa enquanto ouve a descrição, o vocabulário gruda mais rápido.'
    },
    {
      title: 'BBC Learning English — English You Need: appearance', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Traz "have got" no uso britânico natural, que é justamente a forma que este módulo ensina e que os livros americanos omitem.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata — repita para treinar as vogais longas de "tall" e "short".'
    }
  ]
});
