/* SHO-A1-02 · Clothes Shopping: Sizes and Fitting (A1) — trilha central, compras
   Depende de BOD-A1-01 (roupas e cores). */
Content.register({
  id: 'SHO-A1-02',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can ask for my size and try something on.', pt: 'Consigo pedir meu tamanho e experimentar algo.', skill: 'speaking_interaction' },
    { en: 'I can say whether something fits and why.', pt: 'Consigo dizer se algo serve e por quê.', skill: 'speaking_production' },
    { en: 'I can decide to buy or not without feeling pressured.', pt: 'Consigo decidir comprar ou não sem me sentir pressionado.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Numa loja de roupas, o que você mais teme que aconteça na hora de experimentar?',
    prompt_en: 'What do you dread most about trying on clothes in a shop?',
    options: ['Não ter o meu tamanho', 'A fila do provador', 'O vendedor ficar em cima', 'Ficar decidindo demais']
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Assistant', text: 'Can I help you find anything?' },
      { speaker: 'You', text: "I'm looking for a jacket, medium, if you have it.", me: true },
      { speaker: 'Assistant', text: 'Let me check. Yes — here you go. The fitting rooms are at the back.' },
      { speaker: 'You', text: 'Thanks. Could I also try this in a large?', me: true },
      { speaker: 'Assistant', text: 'Sure, I\'ll grab one.' },
      { speaker: 'You', text: '(a few minutes later) The medium is a bit tight around the shoulders.', me: true },
      { speaker: 'Assistant', text: 'How\'s the large?' },
      { speaker: 'You', text: 'Much better. It fits perfectly.', me: true },
      { speaker: 'Assistant', text: 'Great. Anything else I can help with?' },
      { speaker: 'You', text: "No, I think I'll just get this one. Where do I pay?", me: true },
      { speaker: 'Assistant', text: 'Right at the front. Would you like a bag?' },
      { speaker: 'You', text: 'No, thanks — I have one.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The five words that make a fitting room work', coverage: 96,
    body: [
      'Buying clothes abroad is one of those situations where the transaction is simple but the vocabulary is oddly specific — you can know thousands of English words and still not have the ten you need in a changing room.',
      'Start with sizes. English uses letters for most clothing — [[small]], [[medium]], [[large]] — often shortened to S, M, L on the label. Numbers exist too, but they are not the same scale as Brazilian sizing, so the safest move is never to guess: try it on.',
      '"[[Try it on]]" is the verb for the whole activity, and it only works with clothes — you try on a jacket, never "prove" a jacket, which is a false friend nobody warns you about. The place you do it is the [[fitting room]] (American) or "changing room" (British).',
      'Once you are wearing it, three outcomes need three different words. If it is the correct size, [[it fits]]. If it is too small, [[it\'s tight]]. If it is too big, [[it\'s loose]]. None of these use "big" or "small" directly — a jacket "fits" or does not; it is not "correct" or "incorrect".',
      'When you like it and want the next size, the request is short: "[[Could I try]] this in a large?" And when you are done deciding, "[[I\'ll take it]]" announces you are buying — not "I want it", which sounds like you are still asking permission.',
      'One social skill matters as much as the words: leaving without buying. "[[I\'m just looking]]" at the door, and "[[I\'ll think about it]]" at the till, both close the interaction politely. No English-speaking shop assistant expects an explanation, and offering none is not {{rudeness}} — it is the norm.'
    ],
    glossary: [
      { word: 'rudeness', en: 'behaviour that is not polite', pt: 'grosseria, falta de educação' }
    ],
    translation_pt: 'Comprar roupa no exterior é uma daquelas situações em que a transação é simples mas o vocabulário é estranhamente específico — você pode saber milhares de palavras em inglês e ainda não ter as dez de que precisa num provador. Comece pelos tamanhos. O inglês usa letras para a maioria das roupas — small, medium, large — muitas vezes abreviadas como S, M, L na etiqueta. Números também existem, mas não são a mesma escala da numeração brasileira, então o mais seguro é nunca chutar: experimente. "Try it on" é o verbo para a atividade inteira, e só funciona com roupa — você "try on" uma jaqueta, nunca "prova" uma jaqueta, que é um falso cognato que ninguém avisa. O lugar onde se faz isso é o "fitting room" (americano) ou "changing room" (britânico). Uma vez vestindo, três resultados pedem três palavras diferentes. Se é o tamanho certo, "it fits". Se é pequeno demais, "it\'s tight". Se é grande demais, "it\'s loose". Nenhuma delas usa "big" ou "small" diretamente — uma jaqueta "serve" ou não; não é "certa" ou "errada". Quando você gosta e quer o próximo tamanho, o pedido é curto: "Could I try this in a large?" E quando termina de decidir, "I\'ll take it" anuncia que você vai comprar — não "I want it", que soa como se você ainda estivesse pedindo permissão. Uma habilidade social importa tanto quanto as palavras: sair sem comprar. "I\'m just looking" na porta, e "I\'ll think about it" no caixa, encerram a interação com educação. Nenhum vendedor de língua inglesa espera uma explicação, e não dar nenhuma não é grosseria — é o padrão.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say is oddly specific about clothes shopping vocabulary?',
      options: [
        { text: 'It requires very advanced grammar.', correct: false },
        { text: 'You can know a lot of English and still lack these ten precise words.', correct: true, feedback: 'Isso: é um vocabulário estreito e específico, fácil de nunca ter encontrado antes.' },
        { text: 'It only exists in American English.', correct: false }
      ], answer: 'You can know a lot of English and still lack these ten precise words.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the false friend mentioned in the text?',
      options: [
        { text: '"prove" instead of "try on"', correct: true },
        { text: '"fit" instead of "serve"', correct: false },
        { text: '"large" instead of "big"', correct: false }
      ], answer: '"prove" instead of "try on"', evidence: 'never "prove" a jacket'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What do you say when you decide to buy?',
      options: [
        { text: '"I want it."', correct: false },
        { text: '"I\'ll take it."', correct: true },
        { text: '"I fit it."', correct: false }
      ], answer: '"I\'ll take it."'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say not explaining why you left without buying is "the norm"?',
      options: [
        { text: 'Because shop assistants in English-speaking countries do not expect a reason.', correct: true },
        { text: 'Because it is illegal to explain.', correct: false },
        { text: 'Because English has no words for refusing.', correct: false }
      ], answer: 'Because shop assistants in English-speaking countries do not expect a reason.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks leaving a shop without buying anything is impolite in English-speaking cultures.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'offering none is not rudeness — it is the norm'
    }
  ],

  items: [
    {
      id: 'LEX-sho4-tryiton', form: 'try it on', type: 'phrasal_verb', ipa: '/ˈtraɪ ɪt ɒn/',
      meaning_en: 'Put on a piece of clothing to see if it fits.', meaning_pt: 'experimentar',
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'Só serve para roupas e calçados. "Prove" não existe nesse sentido em inglês — é falso cognato de "provar".',
      common_errors: ['prove the jacket', 'try the jacket (sem o "on")'],
      examples: [
        { en: 'Could I try it on?', pt: 'Posso experimentar?' },
        { en: "I'd like to try this jacket on.", pt: 'Eu gostaria de experimentar essa jaqueta.' }
      ],
      cloze: 'try it on'
    },
    {
      id: 'LEX-sho4-fittingroom', form: 'fitting room', type: 'single_word', ipa: '/ˈfɪtɪŋ ruːm/',
      meaning_en: 'The small room where you try on clothes.', meaning_pt: 'provador',
      register: 'neutral', freq: 'high',
      usage_note: 'Americano. Britânico: "changing room". Pergunta padrão: "Where are the fitting rooms?"',
      common_errors: ['probador', 'trying room'],
      examples: [
        { en: 'The fitting rooms are at the back.', pt: 'Os provadores ficam lá atrás.' },
        { en: 'Where are the fitting rooms?', pt: 'Onde ficam os provadores?' }
      ],
      accept: ['changing room']
    },
    {
      id: 'LEX-sho4-itfits', form: 'It fits', type: 'chunk', ipa: '/ɪt ˈfɪts/',
      meaning_en: 'Say the size is correct.', meaning_pt: 'Serve. / Está do tamanho certo.',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: '"Fit" é sobre tamanho, não sobre gosto. Roupa "serve" ou não; se você gosta do estilo, isso é outra frase ("I like it").',
      common_errors: ['It is correct', 'It serves'],
      examples: [
        { en: 'It fits perfectly.', pt: 'Serve perfeitamente.' },
        { en: 'Does it fit?', pt: 'Serve?' }
      ]
    },
    {
      id: 'LEX-sho4-itstight', form: "It's tight", type: 'chunk', ipa: '/ɪts ˈtaɪt/',
      meaning_en: 'Say something is too small or snug.', meaning_pt: 'Está apertado.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Específico: aperta em algum ponto. Comum com detalhe: "tight around the shoulders", "tight at the waist".',
      common_errors: ["It's small (para dizer que aperta)", 'Is tight'],
      cloze: 'tight',
      examples: [
        { en: "The medium is a bit tight around the shoulders.", pt: 'O médio está meio apertado nos ombros.' },
        { en: "These shoes are too tight.", pt: 'Esses sapatos estão muito apertados.' }
      ]
    },
    {
      id: 'LEX-sho4-itsloose', form: "It's loose", type: 'chunk', ipa: '/ɪts ˈluːs/',
      meaning_en: 'Say something is too big or baggy.', meaning_pt: 'Está largo.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Oposto de "tight". Cuidado com a pronúncia: "loose" /luːs/ (largo) × "lose" /luːz/ (perder) — só o som final muda.',
      common_errors: ["It's big (para dizer que é largo)", 'confundir loose com lose'],
      cloze: 'loose',
      examples: [
        { en: "It's a bit loose on me.", pt: 'Está meio largo em mim.' },
        { en: 'The sleeves are loose.', pt: 'As mangas estão largas.' }
      ]
    },
    {
      id: 'LEX-sho4-couldItryinsize', form: 'Could I try this in a', type: 'chunk',
      pattern: 'Could I try this in a + [TAMANHO]?',
      ipa: '/kʊd aɪ ˈtraɪ ðɪs ɪn ə/',
      meaning_en: 'Ask for the same item in a different size.', meaning_pt: 'Eu poderia experimentar isto num…?',
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'A fórmula completa que resolve a troca de tamanho num pedido só, sem precisar explicar o porquê.',
      common_errors: ['Could I try this in size large?', 'Have you this in a large?'],
      examples: [
        { en: 'Could I also try this in a large?', pt: 'Eu poderia experimentar isto também num G?' },
        { en: 'Could I try this in a small?', pt: 'Eu poderia experimentar isto num P?' }
      ],
      cloze: 'try this in a'
    },
    {
      id: 'LEX-sho4-illtakeit', form: "I'll take it", type: 'chunk', ipa: '/aɪl ˈteɪk ɪt/',
      meaning_en: 'Announce you are buying.', meaning_pt: 'Vou levar.',
      register: 'informal', freq: 'high', functions: ['deciding'],
      usage_note: 'Marca a decisão de comprar, diferente de "I want it", que soa a pedido, não a decisão. Muito usado em qualquer loja, não só roupa.',
      common_errors: ['I want it (como decisão final)', "I'll get it"],
      examples: [
        { en: "I think I'll just get this one.", pt: 'Acho que vou levar só este.' },
        { en: "It fits perfectly — I'll take it.", pt: 'Serve perfeitamente — vou levar.' }
      ],
      accept: ["I'll get it"]
    },
    {
      id: 'LEX-sho4-imjustlooking', form: "I'm just looking", type: 'chunk', ipa: '/aɪm ˈdʒʌst ˈlʊkɪŋ/',
      meaning_en: 'Tell a shop assistant you do not need help yet.', meaning_pt: 'Só estou olhando.',
      register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: 'Resposta padrão a "Can I help you?" quando você só quer navegar sem atendimento. Educada e universalmente entendida.',
      common_errors: ["I'm just seeing", 'No, I dont need'],
      examples: [
        { en: "I'm just looking, thanks.", pt: 'Só estou olhando, obrigado.' },
        { en: "Thanks, I'm just looking around.", pt: 'Obrigado, só estou dando uma olhada.' }
      ]
    },
    {
      id: 'LEX-sho4-illthinkaboutit', form: "I'll think about it", type: 'chunk', ipa: '/aɪl ˈθɪŋk əˈbaʊt ɪt/',
      meaning_en: 'Politely decline to buy without giving a reason.', meaning_pt: 'Vou pensar.',
      register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: 'Fecha a interação sem constrangimento. Ninguém espera justificativa — dizer isso e sair é totalmente normal.',
      common_errors: ['I will think', 'I need think about it'],
      examples: [
        { en: "I'll think about it, thanks.", pt: 'Vou pensar, obrigado.' },
        { en: "Thanks for your help — I'll think about it.", pt: 'Obrigado pela ajuda — vou pensar.' }
      ]
    },
    {
      id: 'LEX-sho4-anythingelseicanhelp', form: 'Anything else I can help with?', type: 'chunk',
      ipa: '/ˈeniθɪŋ els aɪ kən ˈhelp wɪð/',
      meaning_en: 'What a shop assistant asks before ending the interaction.', meaning_pt: 'Mais alguma coisa em que eu possa ajudar?',
      register: 'neutral', freq: 'high', functions: ['closing'],
      usage_note: 'Resposta natural quando não precisa de mais nada: "No, that\'s all, thanks" ou "No, I\'m good, thanks".',
      examples: [
        { en: 'Anything else I can help with?', pt: 'Mais alguma coisa em que eu possa ajudar?' },
        { en: '— No, that\'s all, thanks.', pt: '— Não, é só isso, obrigado.' }
      ]
    }
  ],

  recycled: ['LEX-bod-imlookingfor', 'LEX-bod-apairof', 'LEX-bod-smallmediumlarge', 'LEX-sho-cashorcard', 'LEX-pol-couldyou'],

  grammar: {
    id: 'GRM-fit-tight-loose',
    name_pt: 'fit, tight e loose: três palavras, três significados diferentes de "servir"',
    noticing: [
      "It [[fits]] perfectly.",
      "The medium is a bit [[tight]] around the shoulders.",
      "It's a bit [[loose]] on me.",
      "[[Could I try]] this in a large?"
    ],
    question: 'Compare as três primeiras frases. "Fits" fala do tamanho geral, "tight" e "loose" falam de quê exatamente?',
    rule_pt: '"Fit" descreve se o tamanho está certo, sem dizer para qual lado o erro está: it fits ou it doesn\'t fit. "Tight" descreve especificamente que está apertado — pequeno demais. "Loose" descreve que está largo — grande demais. Nenhum dos três se traduz por "big" ou "small", que descrevem o tamanho da peça em si, não a relação dela com o seu corpo. Para pedir outro tamanho, use "Could I try this in a + [TAMANHO]?" — o verbo fica na forma base depois de "Could I", e "in" introduz o tamanho.',
    practice: [
      { stem: 'Does it ___? (servir)', answer: 'fit', pt: 'Serve?' },
      { stem: "These shoes are too ___. (apertados)", answer: 'tight', pt: 'Esses sapatos estão muito apertados.' },
      { stem: "The sleeves are ___. (largas)", answer: 'loose', pt: 'As mangas estão largas.' },
      { stem: 'Could I try this ___ a medium?', answer: 'in', pt: 'Eu poderia experimentar isto num médio?' },
      { stem: "I'll ___ it. (levar)", answer: 'take', pt: 'Vou levar.' }
    ]
  },

  pronunciation: {
    focus: 'loose × lose, e o /ʃ/ de "fitting"',
    tip_pt: '"Loose" (largo) termina em /s/ soprado: /luːs/. "Lose" (perder) termina em /z/ com voz: /luːz/. É uma letra de diferença na escrita e um som de diferença na fala — mas o sentido muda inteiro. E "fitting" tem o "tt" como um /t/ só, rápido: FI-ting, não FIT-ting com pausa.',
    minimal_pairs: [
      { a: 'loose /luːs/', b: 'lose /luːz/', ipa_a: 'largo', ipa_b: 'perder', pt: 'só o som final muda' },
      { a: 'fit /fɪt/', b: 'feet /fiːt/', ipa_a: 'servir (tamanho)', ipa_b: 'pés', pt: 'vogal curta × longa' },
      { a: "I'll take it", b: 'I take it', ipa_a: '/aɪl ˈteɪk ɪt/ — decisão', ipa_b: '✗ sem o "will"', pt: 'o "\'ll" reduzido nunca some' }
    ],
    sentence: "It's a bit tight, but the loose one fits better — I'll take it."
  },

  l1: [
    {
      id: 'L1-prove-clothes', category: 'false_friend',
      pt_trigger: 'Posso provar essa jaqueta?', wrong: 'Can I prove this jacket?',
      correct_forms: ['Can I try this jacket on?', 'Could I try it on?'],
      why_pt: '"Provar" puxa "prove" por semelhança sonora, mas em inglês "prove" significa demonstrar que algo é verdade. O verbo certo para roupa é "try on".',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-sho4-tryiton']
    },
    {
      id: 'L1-fit-correct', category: 'collocation',
      pt_trigger: 'Está certo, do meu tamanho.', wrong: 'It is correct.',
      correct_forms: ['It fits.', 'It fits me well.'],
      why_pt: 'O brasileiro traduz "está certo/serve" por "correct", que em inglês avalia fatos e respostas, não roupas. O verbo específico de tamanho é "fit".',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-sho4-itfits']
    },
    {
      id: 'L1-i-want-decision', category: 'pragmatic',
      pt_trigger: 'Eu quero esse. (decidindo comprar)', wrong: 'I want it.',
      correct_forms: ["I'll take it."],
      why_pt: '"I want it" soa a pedido em aberto, como se ainda estivesse pedindo permissão. A fórmula que sinaliza decisão de compra fechada é "I\'ll take it".',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-sho4-illtakeit']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO descreve o tamanho de uma peça de roupa no corpo?', options: ['It fits.', "It's tight.", "It's loose.", "It's expensive."], answer: "It's expensive.", why: 'Preço não é sobre caimento — é a única que foge do tema.' },
    { prompt: 'Qual frase está ERRADA?', options: ['Can I try this on?', 'Can I prove this jacket?', "Could I try this in a large?", "I'll take it."], answer: 'Can I prove this jacket?', why: '"Prove" não serve para roupa — o verbo certo é "try on".' },
    { prompt: 'Qual NÃO serve para encerrar sem comprar?', options: ["I'm just looking.", "I'll think about it.", "I'll take it.", "No, that's all, thanks."], answer: "I'll take it.", why: 'Essa anuncia justamente que você VAI comprar.' }
  ],

  sorting: {
    title: 'Apertado, largo ou do tamanho certo?',
    bins: [
      { key: 'tight', label: 'Apertado' },
      { key: 'fits', label: 'Do tamanho certo' },
      { key: 'loose', label: 'Largo' }
    ],
    tokens: [
      { text: "It's tight around the shoulders.", bin: 'tight', lexId: 'LEX-sho4-itstight' },
      { text: 'It fits perfectly.', bin: 'fits', lexId: 'LEX-sho4-itfits' },
      { text: "It's loose on me.", bin: 'loose', lexId: 'LEX-sho4-itsloose' },
      { text: 'These shoes are too tight.', bin: 'tight' },
      { text: 'The sleeves are loose.', bin: 'loose' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você quer experimentar uma jaqueta antes de decidir.', must_use: 'LEX-sho4-tryiton', models: ['Could I try it on?', "I'd like to try this jacket on."] },
    { scaffold: 'high', situation_pt: 'O tamanho médio ficou apertado. Peça o próximo tamanho.', must_use: 'LEX-sho4-couldItryinsize', models: ['Could I try this in a large?', 'Could I try this in a large, please?'] },
    { scaffold: 'mid', situation_pt: 'A peça que você experimentou ficou perfeita. Decida comprar.', must_use: 'LEX-sho4-illtakeit', models: ["It fits perfectly — I'll take it.", "Great, I'll take it."] },
    { scaffold: 'mid', situation_pt: 'Um vendedor se aproxima assim que você entra na loja. Você só quer olhar.', must_use: 'LEX-sho4-imjustlooking', models: ["I'm just looking, thanks.", "Thanks, I'm just looking around."] },
    { scaffold: 'low', situation_pt: 'Você experimentou algo, mas não vai levar. Encerre educadamente sem se justificar.', must_use: 'LEX-sho4-illthinkaboutit', models: ["Thanks for your help — I'll think about it.", "I'll think about it, thank you."] },
    { scaffold: 'low', situation_pt: 'Descreva o problema com duas peças diferentes que você experimentou: uma apertada, outra larga.', must_use: 'LEX-sho4-itstight', models: ["The small was too tight, and the large was a bit loose.", "This one's tight around the shoulders, but the other one is loose."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Can I help you find anything? I'm looking for a jacket, medium, if you have it. Could I also try this in a large? The medium is a bit tight around the shoulders. The large fits perfectly — I'll take it. I'm just looking for now, but thanks. I'll think about it.",
    translation_pt: 'Posso te ajudar a encontrar algo? Estou procurando uma jaqueta, médio, se tiver. Eu poderia experimentar isto também num G? O médio está meio apertado nos ombros. O G serve perfeitamente — vou levar. Por enquanto só estou olhando, mas obrigado. Vou pensar.',
    tips_pt: 'Repare no contraste entre "tight" e "loose" — os dois têm vogal longa, mas terminam em consoantes diferentes (/t/ e /s/). E "I\'ll take it" deve sair colado, sem pausa entre as três palavras.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se num diálogo de loja de roupas: peça um tamanho, experimente, descubra que não serve, peça outro tamanho, e feche decidindo comprar ou não.',
    prompt_en: 'Record a clothes shop dialogue: ask for a size, try it on, ask for another size, and close the interaction.',
    goal: 'Usar pelo menos duas das três palavras fit/tight/loose corretamente.',
    min_length: 45,
    required_items: ['LEX-sho4-tryiton', 'LEX-sho4-couldItryinsize', 'LEX-sho4-itstight', 'LEX-sho4-illtakeit'],
    model_answers: [
      "I'm looking for a jacket, medium, please. Could I try it on? Hmm, it's a bit tight around the shoulders. Could I try this in a large? That's much better — it fits perfectly. I'll take it. Where do I pay?"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English You Need: shopping for clothes', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Traz "changing room" e o vocabulário britânico de tamanhos, com transcrição para comparar com a versão americana deste módulo.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English: shopping', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Diálogos de compra no ritmo A1, com apoio visual e transcrição alinhada.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata para repetir imediatamente depois de ouvir.'
    }
  ]
});
