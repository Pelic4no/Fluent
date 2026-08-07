/* BOD-A1-01 · Clothes and Colors (A1) */
Content.register({
  id: 'BOD-A1-01',
  minutes: 13, difficulty: 1,

  objectives: [
    { en: 'I can name everyday clothes and colors.', pt: 'Consigo nomear roupas e cores do dia a dia.', skill: 'speaking_production' },
    { en: 'I can ask for a different size or color in a shop.', pt: 'Consigo pedir outro tamanho ou cor numa loja.', skill: 'speaking_interaction' },
    { en: 'I can describe what someone is wearing.', pt: 'Consigo descrever o que alguém está vestindo.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Olhe para o que você está vestindo agora. Quantas dessas peças você sabe nomear em inglês? E as cores?',
    prompt_en: 'Look at what you are wearing right now. How many items can you name in English?'
  },

  audio: {
    accent: 'AmE', wpm: 128,
    lines: [
      { speaker: 'Clerk', text: "Hi! Are you looking for anything in particular?" },
      { speaker: 'You', text: "Yes, I'm looking for a jacket. Something dark.", me: true },
      { speaker: 'Clerk', text: "Sure. We have these in black, navy and grey." },
      { speaker: 'You', text: "I like the navy one. Do you have it in a medium?", me: true },
      { speaker: 'Clerk', text: "Let me check… Yes, here you go." },
      { speaker: 'You', text: "Thanks. Can I try it on?", me: true },
      { speaker: 'Clerk', text: "Of course. The fitting rooms are over there." },
      { speaker: 'You', text: "Hmm. It's a bit tight. Do you have a large?", me: true },
      { speaker: 'Clerk', text: "I do. Try this one." },
      { speaker: 'You', text: "That's better. It fits well. How much is it?", me: true },
      { speaker: 'Clerk', text: "Sixty-five, and it's on sale — fifteen percent off." },
      { speaker: 'You', text: "Nice. I'll take it.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'A Pair of Trousers Is One Thing', coverage: 96,
    body: [
      'Clothes vocabulary is mostly memorisation, but two patterns cause almost all the errors, and both are quick to fix.',
      'The first is that some clothes are permanently plural in English, because they have two legs or two lenses: [[trousers]] (or "pants" in American English), [[jeans]], [[shorts]], [[glasses]]. You never say "a trouser". To count them, English uses "[[a pair of]]": "a pair of jeans", "two pairs of shoes". Portuguese treats "uma calça" as singular, which is exactly why this feels wrong at first.',
      'The second is the verb. To talk about clothes on a body, English uses [[wear]]: "She [[is wearing]] a blue dress." To talk about the action of putting them on, it uses "[[put on]]": "I put on my coat." And in a shop, trying something before buying is "[[try on]]": "Can I [[try it on]]?" Three different verbs where Portuguese mostly uses "usar" and "vestir".',
      'In the fitting room you need three adjectives and they do a lot of work: "[[it fits]]" (the size is right), "[[it\'s too tight]]" (too small), "[[it\'s too loose]]" or "too big". Note that "fit" is about size, while "[[suit]]" is about appearance — "that colour suits you" means it looks good on you, not that it is the right size.',
      'Sizes are usually letters — [[small]], [[medium]], [[large]], often shortened to S, M, L — and numbers differ by country, which is why "[[Do you have it in a medium?]]" is safer than quoting a number. The phrase to remember is "[[do you have it in]]…", which works for size and colour equally: "in a large", "in black", "in blue".'
    ],
    glossary: [
      { word: 'fitting room', en: 'the small room where you try clothes on', pt: 'provador' },
      { word: 'permanently plural', en: 'always in plural form, never singular', pt: 'sempre no plural' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What two patterns does the text say cause most clothing errors?',
      options: [
        { text: 'Permanently plural items, and choosing the right verb.', correct: true },
        { text: 'Colors and prices.', correct: false },
        { text: 'Formal and informal vocabulary.', correct: false }
      ], answer: 'Plural items and verb choice.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How do you count trousers or jeans in English?',
      options: [
        { text: 'With "a pair of".', correct: true },
        { text: 'With "a piece of".', correct: false },
        { text: 'They cannot be counted.', correct: false }
      ], answer: 'With "a pair of".'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the difference between "fit" and "suit"?',
      options: [
        { text: 'Fit is about size; suit is about appearance.', correct: true },
        { text: 'Fit is formal; suit is informal.', correct: false },
        { text: 'They mean exactly the same.', correct: false }
      ], answer: 'Fit = size, suit = appearance.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the text prefer asking for a "medium" rather than a number?',
      options: [
        { text: 'Because number sizes differ by country.', correct: true },
        { text: 'Because numbers are considered impolite.', correct: false },
        { text: 'Because shops do not use numbers.', correct: false }
      ], answer: 'Number sizes differ by country.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text says "usar" in Portuguese covers what English splits into three verbs.',
      options: [
        { text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }
      ], answer: 'True', evidence: 'Three different verbs where Portuguese mostly uses "usar" and "vestir"'
    }
  ],

  items: [
    {
      id: 'LEX-bod-imlookingfor', form: "I'm looking for…", type: 'chunk', ipa: '/aɪm ˈlʊkɪŋ fə/',
      meaning_en: 'State what you want to find in a shop.',
      meaning_pt: 'Estou procurando…', register: 'neutral', freq: 'high', functions: ['shopping'],
      pattern: "I'm looking for + [ITEM]",
      usage_note: 'A preposição "for" é obrigatória. Diferente de "I\'m just looking" (só olhando), que é recusa educada de ajuda.',
      examples: [
        { en: "I'm looking for a jacket.", pt: 'Estou procurando uma jaqueta.' },
        { en: "I'm looking for something dark.", pt: 'Estou procurando algo escuro.' }
      ]
    },
    {
      id: 'LEX-bod-doyouhaveitin', form: 'Do you have it in…?', type: 'chunk', ipa: '/dʒə ˈhæv ɪt ɪn/',
      meaning_en: 'Ask for another size or colour.',
      meaning_pt: 'Você tem em…?', register: 'neutral', freq: 'high', functions: ['shopping'],
      pattern: 'Do you have it in + [TAMANHO / COR]?',
      usage_note: 'Uma fórmula serve para os dois: "in a medium", "in black". A preposição é "in", nunca "of" nem "with".',
      examples: [
        { en: 'Do you have it in a medium?', pt: 'Você tem em tamanho M?' },
        { en: 'Do you have this in blue?', pt: 'Você tem isso em azul?' }
      ]
    },
    {
      id: 'LEX-bod-tryiton', form: 'try it on', type: 'phrasal_verb', ipa: '/ˌtraɪ ɪt ˈɒn/',
      meaning_en: 'Put clothes on to test the size.',
      meaning_pt: 'experimentar (roupa)', register: 'neutral', freq: 'high', functions: ['shopping'],
      usage_note: 'Separável, e com pronome o objeto vai no MEIO: "try it on", nunca "try on it". Sem pronome, os dois funcionam: "try on the jacket".',
      examples: [
        { en: 'Can I try it on?', pt: 'Posso experimentar?' },
        { en: 'Do you want to try them on?', pt: 'Quer experimentá-los?' }
      ]
    },
    {
      id: 'LEX-bod-itfits', form: 'It fits', type: 'chunk', ipa: '/ɪt ˈfɪts/',
      meaning_en: 'The size is right.',
      meaning_pt: 'Serve. / Ficou bom no tamanho.', register: 'neutral', freq: 'high', functions: ['shopping'],
      usage_note: 'Sobre TAMANHO. Para aparência, é "suit": "that colour suits you" (essa cor fica bem em você). Confundir os dois é comum.',
      examples: [
        { en: "That's better. It fits well.", pt: 'Assim está melhor. Serve bem.' },
        { en: "It doesn't fit — do you have a bigger one?", pt: 'Não serve — tem um maior?' }
      ]
    },
    {
      id: 'LEX-bod-toottight', form: "It's too tight / too loose", type: 'chunk', ipa: '/ɪts ˌtuː ˈtaɪt/',
      meaning_en: 'Too small / too big in fit.',
      meaning_pt: 'Está apertado / folgado', register: 'neutral', freq: 'high', functions: ['shopping'],
      usage_note: '"Too" significa "demais", com carga negativa — diferente de "very". "It\'s very tight" descreve; "it\'s too tight" reclama.',
      examples: [
        { en: "It's a bit tight. Do you have a large?", pt: 'Está um pouco apertado. Tem G?' },
        { en: "These are too loose on me.", pt: 'Estes ficam folgados demais em mim.' }
      ]
    },
    {
      id: 'LEX-bod-apairof', form: 'a pair of…', type: 'chunk', ipa: '/ə ˈpeər əv/',
      meaning_en: 'Counting word for two-part clothing.',
      meaning_pt: 'um par de / uma (calça, etc.)', register: 'neutral', freq: 'high', functions: ['clothes'],
      usage_note: 'Obrigatório com jeans, trousers, shorts, glasses, shoes, socks. "A jeans" não existe — é "a pair of jeans".',
      examples: [
        { en: 'I need a new pair of jeans.', pt: 'Preciso de uma calça jeans nova.' },
        { en: 'Two pairs of shoes, please.', pt: 'Dois pares de sapatos, por favor.' }
      ]
    },
    {
      id: 'LEX-bod-wearing', form: 'be wearing + [ROUPA]', type: 'grammar_pattern', ipa: '/ˈweərɪŋ/',
      meaning_en: 'Describe clothes currently on someone.',
      meaning_pt: 'estar vestindo / usando', register: 'neutral', freq: 'high', functions: ['describing'],
      pattern: 'sujeito + be + wearing + [ROUPA]',
      usage_note: '"Wear" é ter a roupa no corpo; "put on" é a ação de vestir. ⚠️ "Use" não serve para roupa em inglês.',
      examples: [
        { en: "She's wearing a blue dress.", pt: 'Ela está usando um vestido azul.' },
        { en: "I'm wearing my old jacket today.", pt: 'Estou usando minha jaqueta velha hoje.' }
      ]
    },
    {
      id: 'LEX-bod-smallmediumlarge', form: 'small / medium / large', type: 'chunk', ipa: '/ˈsmɔːl ˈmiːdiəm ˈlɑːdʒ/',
      meaning_en: 'The three standard clothing sizes.',
      meaning_pt: 'P / M / G', register: 'neutral', freq: 'high', functions: ['shopping'],
      usage_note: 'Abreviados como S, M, L. Note o artigo em pedidos: "in a medium", "do you have a large?".',
      examples: [
        { en: 'Do you have it in a medium?', pt: 'Você tem em M?' },
        { en: "I'm usually a large.", pt: 'Normalmente eu visto G.' }
      ]
    },
    {
      id: 'LEX-bod-fittingroom', form: 'the fitting room', type: 'chunk', ipa: '/ðə ˈfɪtɪŋ ruːm/',
      meaning_en: 'Where you try clothes on.',
      meaning_pt: 'o provador', register: 'neutral', freq: 'high', functions: ['shopping'],
      usage_note: 'Também "changing room" no inglês britânico, e "dressing room" em algumas lojas. Todos servem.',
      examples: [
        { en: 'The fitting rooms are over there.', pt: 'Os provadores ficam ali.' },
        { en: 'Where are the changing rooms?', pt: 'Onde ficam os provadores?' }
      ]
    },
    {
      id: 'LEX-bod-itsuitsyou', form: 'It suits you', type: 'chunk', ipa: '/ɪt ˈsuːts juː/',
      meaning_en: 'It looks good on you.',
      meaning_pt: 'Ficou bem em você. / Combina com você.', register: 'informal', freq: 'high', functions: ['complimenting'],
      usage_note: 'Sobre APARÊNCIA, não tamanho. Elogio muito comum. Também "that colour suits you" e "it looks good on you".',
      examples: [
        { en: 'That colour really suits you.', pt: 'Essa cor fica muito bem em você.' },
        { en: 'It suits you — you should get it.', pt: 'Ficou bem em você — devia levar.' }
      ]
    }
  ],

  recycled: ['LEX-sho-howmuchisthis', 'LEX-sho-illtakeit', 'LEX-sho-onsale', 'LEX-sho-justlooking', 'LEX-sho-percentoff', 'LEX-foo1-someany'],

  grammar: {
    id: 'GRM-adjective-order',
    name_pt: 'A ordem dos adjetivos: opinião, tamanho, cor, e o substantivo por último',
    noticing: [
      "a [[nice blue]] jacket",
      "a [[small black]] bag",
      "an [[old leather]] belt",
      "a [[beautiful long red]] dress"
    ],
    question: 'Quando há dois ou três adjetivos juntos, a ordem não é livre. Consegue ver o padrão?',
    rule_pt: 'Em inglês os adjetivos seguem uma ordem fixa antes do substantivo: **opinião → tamanho → idade → cor → material**. Então "a nice small old blue leather bag" está certo, e trocar a ordem soa errado mesmo sendo compreensível. Na prática do dia a dia você raramente usa mais de dois, e o par mais comum é **tamanho + cor**: "a small black bag". Duas diferenças importantes em relação ao português: o adjetivo vem SEMPRE antes do substantivo ("blue jacket", nunca "jacket blue"), e **nunca vai para o plural** — são "two blue jackets", jamais "two blues jackets".',
    practice: [
      { stem: "I'm looking for a ___ ___ jacket. (preto, pequeno)", answer: 'small black', pt: 'Procuro uma jaqueta preta pequena.' },
      { stem: "She's wearing a ___ dress. (azul)", answer: 'blue', pt: 'Ela está usando um vestido azul.' },
      { stem: "Two ___ shirts, please. (branco)", answer: 'white', pt: 'Duas camisas brancas, por favor.' },
      { stem: "He bought a ___ ___ coat. (longo, cinza)", answer: 'long grey', pt: 'Ele comprou um casaco cinza longo.' }
    ]
  },

  pronunciation: {
    focus: 'Roupas e cores com pronúncia que a escrita esconde',
    tip_pt: 'Este campo lexical é cheio de palavras que não se leem como parecem. "Clothes" é praticamente /kləʊz/, idêntico a "close" — quase ninguém pronuncia o "th" ali. "Shoes" é /ʃuːz/, com /ʃ/ no começo e /z/ no fim. "Suit" é /suːt/, mas "suite" (de hotel) é /swiːt/. E cuidado com "shirt" /ʃɜːt/ — a vogal é a mesma de "bird", não a de "short".',
    minimal_pairs: [
      { a: 'clothes', b: 'closes', ipa_a: '/kləʊz/', ipa_b: '/ˈkləʊzɪz/', pt: 'roupas × fecha' },
      { a: 'shirt', b: 'short', ipa_a: '/ʃɜːt/', ipa_b: '/ʃɔːt/', pt: 'camisa × curto' },
      { a: 'suit', b: 'suite', ipa_a: '/suːt/', ipa_b: '/swiːt/', pt: 'terno × suíte' },
      { a: 'white', b: 'wide', ipa_a: '/waɪt/', ipa_b: '/waɪd/', pt: 'branco × largo' }
    ],
    sentence: "I'm looking for a small black jacket. Can I try it on? It fits — I'll take it."
  },

  l1: [
    {
      id: 'L1-clothes-adjective-after', category: 'grammatical',
      pt_trigger: 'Uma jaqueta azul.', wrong: 'A jacket blue. · Two blues jackets.',
      correct_forms: ['A blue jacket.', 'Two blue jackets.'],
      why_pt: 'Em português o adjetivo vem depois e concorda em número. Em inglês vem antes e é invariável. Os dois erros costumam aparecer juntos na mesma frase.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-bod-wearing']
    },
    {
      id: 'L1-clothes-a-jeans', category: 'grammatical',
      pt_trigger: 'Comprei uma calça jeans.', wrong: 'I bought a jeans. · I bought a trouser.',
      correct_forms: ['I bought a pair of jeans.', 'I bought some jeans.'],
      why_pt: 'Peças de duas pernas são sempre plurais em inglês. O português trata "uma calça" como singular, e o reflexo produz "a jeans", que soa muito estranho ao ouvido nativo.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-bod-apairof']
    },
    {
      id: 'L1-clothes-use-clothes', category: 'lexical',
      pt_trigger: 'Ela está usando um vestido azul.', wrong: "She's using a blue dress.",
      correct_forms: ["She's wearing a blue dress."],
      why_pt: 'Em português "usar" serve para roupa e para objetos. Em inglês, roupa no corpo é "wear". "Use a dress" sugere empregar o vestido para outra finalidade.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-bod-wearing']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual está CORRETO?', options: ['a small black bag', 'a black small bag', 'a bag small black', 'a bag black small'], answer: 'a small black bag', why: 'Ordem fixa: tamanho antes de cor, e ambos antes do substantivo.' },
    { prompt: 'Qual NÃO precisa de "a pair of"?', options: ['shirt', 'jeans', 'trousers', 'glasses'], answer: 'shirt', why: 'Camisa é contável normal. As outras três são sempre plurais em inglês.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Entre numa loja e diga o que está procurando.', must_use: 'LEX-bod-imlookingfor', models: ["I'm looking for a jacket.", "I'm looking for something dark, maybe a coat."] },
    { scaffold: 'high', situation_pt: 'Peça a peça em outro tamanho.', must_use: 'LEX-bod-doyouhaveitin', models: ['Do you have it in a medium?', 'Do you have this in a large?'] },
    { scaffold: 'mid', situation_pt: 'A peça está apertada. Diga isso e peça a solução.', must_use: 'LEX-bod-toottight', models: ["It's a bit tight — do you have a large?", "It's too tight. Could I try the next size up?"] },
    { scaffold: 'mid', situation_pt: 'Descreva o que uma pessoa está vestindo, com dois adjetivos na ordem certa.', must_use: 'LEX-bod-wearing', models: ["She's wearing a long black coat.", "He's wearing a small blue jacket and a pair of jeans."] },
    { scaffold: 'low', situation_pt: 'Escreva a compra inteira de uma peça de roupa: dizer o que procura, pedir cor, experimentar, trocar de tamanho e decidir.', must_use: 'LEX-bod-tryiton', models: ["— Are you looking for anything in particular? — Yes, I'm looking for a jacket, something dark. — We have these in black, navy and grey. — I like the navy one. Do you have it in a medium? — Here you go. — Thanks. Can I try it on? — Of course, the fitting rooms are over there. — It's a bit tight. Do you have a large? — Try this one. — That's better, it fits well. How much is it? — Sixty-five, fifteen percent off. — Nice, I'll take it.", "— I'm looking for a pair of jeans. — What size? — Do you have them in a medium? — Sure. — Can I try them on? … They're too loose. Do you have a small? — Here. — That fits. And it suits me, I think. I'll take them."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Yes, I'm looking for a jacket. Something dark. I like the navy one — do you have it in a medium? Thanks. Can I try it on? Hmm, it's a bit tight. Do you have a large? That's better. It fits well. How much is it? Nice. I'll take it.",
    translation_pt: 'Sim, estou procurando uma jaqueta. Algo escuro. Gostei da azul-marinho — você tem em M? Obrigado. Posso experimentar? Hmm, está um pouco apertada. Tem G? Assim está melhor. Serve bem. Quanto custa? Legal. Vou levar.',
    tips_pt: 'Repare em "a bit tight" em vez de "very tight": o inglês suaviza reclamação com "a bit" mesmo numa loja. Repita mantendo esse tom — reclamar direto soa mais agressivo em inglês do que em português.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 50 segundos comprando uma peça de roupa, os dois lados. Inclua: dizer o que procura com cor, pedir um tamanho, experimentar, dizer que não serviu, trocar, e fechar a compra. Use pelo menos uma peça que exija "a pair of".',
    prompt_en: 'Record a 50-second clothes purchase, both roles, including a size change.',
    goal: 'Uma compra de roupa resolvida do provador ao caixa.',
    min_length: 50,
    required_items: ['LEX-bod-imlookingfor', 'LEX-bod-tryiton', 'LEX-bod-itfits'],
    model_answers: [
      "— Hi, are you looking for anything in particular? — Yes, I'm looking for a jacket, something dark. — We have these in black, navy and grey. — I like the navy one. Do you have it in a medium? — Let me check… here you go. — Thanks. Can I try it on? — Of course, the fitting rooms are over there. — Hmm, it's a bit tight across the shoulders. Do you have a large? — I do, try this one. — That's better, it fits well. And I need a pair of jeans too, in a medium. How much is the jacket? — Sixty-five, and it's fifteen percent off. — Nice. I'll take it.",
      "— Can I help you? — I'm looking for a pair of black trousers. — What size? — Do you have them in a small? — Here you go. — Can I try them on? … They're too loose, actually. Do you have an extra small? — Just a second. — Perfect, these fit. That colour suits me better too. I'll take them."
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English Level 1 (roupas e cores)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Vocabulário concreto com apoio visual e fala lenta — a condição ideal para fixar nomes de roupas e cores sem tradução.'
    },
    {
      title: 'BBC Learning English — Real Easy English: shopping for clothes', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Versão britânica, onde "trousers" substitui "pants" e "changing room" substitui "fitting room" — vale conhecer os dois conjuntos.'
    },
    {
      title: 'Queer Eye — roupa descrita e comentada o tempo todo', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Queer_Eye_(2018_TV_series)',
      level: 'B1', duration: '45 min', accent: 'AmE', transcript: false,
      why_pt: 'Programa em que roupas, cores e caimento são discutidos em quase toda cena, sempre com a peça visível na tela. "It suits you" e "it fits" aparecem constantemente.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita descrições com dois adjetivos até a ordem tamanho-cor sair automática.'
    }
  ]
});
