/* FOO-A1-01 · Food and Drink Basics (A1) */
Content.register({
  id: 'FOO-A1-01',
  minutes: 13, difficulty: 1,

  objectives: [
    { en: 'I can name everyday food and drink.', pt: 'Consigo nomear comidas e bebidas do dia a dia.', skill: 'speaking_production' },
    { en: 'I can say what I like, dislike and cannot eat.', pt: 'Consigo dizer o que gosto, não gosto e não posso comer.', skill: 'speaking_interaction' },
    { en: 'I can offer food and accept or refuse politely.', pt: 'Consigo oferecer comida e aceitar ou recusar com educação.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Quantas comidas você sabe dizer em inglês sem pensar? E bebidas? Onde está o buraco maior?',
    prompt_en: 'How many foods can you name in English without thinking?'
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Host', text: "Are you hungry? I made way too much food." },
      { speaker: 'You', text: "A little, yeah. That smells amazing. What is it?", me: true },
      { speaker: 'Host', text: "Chicken with rice and vegetables. Do you want some?" },
      { speaker: 'You', text: "Yes, please. Just a little, though.", me: true },
      { speaker: 'Host', text: "Sure. Anything you don't eat?" },
      { speaker: 'You', text: "I don't eat pork, but everything else is fine.", me: true },
      { speaker: 'Host', text: "Good to know. Something to drink? Water, juice, beer?" },
      { speaker: 'You', text: "Just water, thanks. I'm driving.", me: true },
      { speaker: 'Host', text: "Smart. Help yourself to more whenever." },
      { speaker: 'You', text: "This is really good. Did you make the sauce?", me: true },
      { speaker: 'Host', text: "I did! Want the recipe?" },
      { speaker: 'You', text: "Definitely. I'm full, though — I couldn't eat another bite.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Countable, Uncountable, and Why It Matters at Dinner', coverage: 96,
    body: [
      'Food vocabulary looks like pure memorisation, and mostly it is. But there is one piece of grammar hiding inside it that changes almost every sentence you will say about food, and it is worth learning on day one.',
      'English splits food into things you can count and things you cannot. You can count apples, eggs and sandwiches — so they take [[a]] and a plural: "an apple", "two eggs". You cannot count rice, water, bread, cheese or meat — so they never take "a" and never go plural: "[[some rice]]", not "a rice" or "rices".',
      'This is why the word [[some]] does so much work at the dinner table. "Do you want [[some]] rice?" covers what Portuguese would say with "um pouco de arroz". And for questions and negatives, English switches to [[any]]: "Is there any bread?", "We don\'t have any milk."',
      'For quantity, uncountable food needs a container word: "a [[glass of]] water", "a [[cup of]] coffee", "a [[piece of]] cake", "a [[bottle of]] wine". These are fixed pairs — you say a glass of water, not a cup of water, even though both are containers.',
      'Finally, the social part. Offering food in English is almost always a question, not a statement: "[[Do you want some]]?", "[[Would you like]] some more?" and "[[Help yourself]]." Refusing needs care: a bare "no" sounds cold, so English adds a reason or a thanks — "[[I\'m good, thanks]]", "[[I\'m full]]", "Maybe later." That small addition is the difference between polite and rude.'
    ],
    glossary: [
      { word: 'container word', en: 'a word like glass, cup or piece used to measure uncountable things', pt: 'palavra de recipiente' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What grammar point does the text say is hiding inside food vocabulary?',
      options: [
        { text: 'The split between countable and uncountable nouns.', correct: true },
        { text: 'The past tense of irregular verbs.', correct: false },
        { text: 'The position of adjectives.', correct: false }
      ], answer: 'Countable vs uncountable.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which of these is uncountable?',
      options: [
        { text: 'rice', correct: true },
        { text: 'apple', correct: false },
        { text: 'sandwich', correct: false }
      ], answer: 'rice'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When does English use "any" instead of "some"?',
      options: [
        { text: 'In questions and negatives.', correct: true },
        { text: 'Only with countable nouns.', correct: false },
        { text: 'Only in formal English.', correct: false }
      ], answer: 'In questions and negatives.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the text say a bare "no" is a problem when refusing food?',
      options: [
        { text: 'It sounds cold without a reason or a thanks.', correct: true },
        { text: 'It is grammatically incorrect.', correct: false },
        { text: 'It is impossible to understand.', correct: false }
      ], answer: 'It sounds cold.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text says you can say "a cup of water" as easily as "a glass of water".',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'you say a glass of water, not a cup of water'
    }
  ],

  items: [
    {
      id: 'LEX-foo1-doyouwantsome', form: 'Do you want some?', type: 'chunk', ipa: '/dʒə ˈwɒnt səm/',
      meaning_en: 'Offer food informally.',
      meaning_pt: 'Você quer um pouco?', register: 'informal', freq: 'high', functions: ['offering'],
      usage_note: 'Oferta padrão entre amigos e família. A versão mais formal é "Would you like some?". Note o "some", que cobre o "um pouco de" do português.',
      examples: [
        { en: 'Do you want some?', pt: 'Quer um pouco?' },
        { en: 'Do you want some more rice?', pt: 'Quer mais um pouco de arroz?' }
      ]
    },
    {
      id: 'LEX-foo1-wouldyoulike', form: 'Would you like…?', type: 'chunk', ipa: '/wʊdʒə ˈlaɪk/',
      meaning_en: 'Offer something politely.',
      meaning_pt: 'Você gostaria de…?', register: 'formal', freq: 'high', functions: ['offering'],
      pattern: 'Would you like + [SUBSTANTIVO / to + VERBO]?',
      usage_note: 'Mais educado que "Do you want". Em restaurante e com desconhecidos, é a forma padrão. Na fala, "would you" funde em /ˈwʊdʒə/.',
      examples: [
        { en: 'Would you like some coffee?', pt: 'Você gostaria de um café?' },
        { en: 'Would you like to sit down?', pt: 'Gostaria de se sentar?' }
      ]
    },
    {
      id: 'LEX-foo1-helpyourself', form: 'Help yourself', type: 'chunk', ipa: '/ˌhelp jɔːˈself/',
      meaning_en: 'Invite someone to serve themselves freely.',
      meaning_pt: 'Sirva-se. / Fique à vontade.', register: 'informal', freq: 'high', functions: ['offering'],
      usage_note: 'Convite genuíno, não formalidade — em casa de anfitrião anglófono, significa mesmo que você pode se servir sozinho. Com "to": "help yourself to more".',
      examples: [
        { en: 'Help yourself to more whenever.', pt: 'Sirva-se de mais quando quiser.' },
        { en: 'Please help yourself.', pt: 'Por favor, sirva-se.' }
      ]
    },
    {
      id: 'LEX-foo1-imgoodthanks', form: "I'm good, thanks", type: 'chunk', ipa: '/aɪm ˈɡʊd ˈθæŋks/',
      meaning_en: 'Polite refusal — "no more for me".',
      meaning_pt: 'Estou bem, obrigado. / Para mim chega.', register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: '⚠️ Não significa "estou bem de saúde" aqui — é recusa educada. Muito comum nos EUA. Recusar só com "no" soa seco.',
      examples: [
        { en: "— More wine? — I'm good, thanks.", pt: '— Mais vinho? — Para mim chega, obrigado.' },
        { en: "I'm good, but thank you.", pt: 'Estou bem, mas obrigado.' }
      ]
    },
    {
      id: 'LEX-foo1-imfull', form: "I'm full", type: 'chunk', ipa: '/aɪm ˈfʊl/',
      meaning_en: 'I have eaten enough.',
      meaning_pt: 'Estou satisfeito. / Estou cheio.', register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: 'Neutro e educado em inglês, ao contrário do que muitos brasileiros temem. É a justificativa padrão para recusar mais comida.',
      examples: [
        { en: "I'm full — I couldn't eat another bite.", pt: 'Estou satisfeito — não consigo comer mais nada.' },
        { en: "That was delicious, but I'm full.", pt: 'Estava delicioso, mas estou satisfeito.' }
      ]
    },
    {
      id: 'LEX-foo1-idonteat', form: "I don't eat…", type: 'chunk', ipa: '/aɪ ˌdəʊnt ˈiːt/',
      meaning_en: 'State a food you avoid, by choice or restriction.',
      meaning_pt: 'Eu não como…', register: 'neutral', freq: 'high', functions: ['dietary'],
      pattern: "I don't eat + [ALIMENTO]",
      usage_note: 'Simples e sem drama. Se for alergia, diga "I\'m allergic to" — que é informação de segurança, não preferência.',
      examples: [
        { en: "I don't eat pork.", pt: 'Eu não como carne de porco.' },
        { en: "I don't eat meat, but I eat fish.", pt: 'Não como carne, mas como peixe.' }
      ]
    },
    {
      id: 'LEX-foo1-someany', form: 'some / any', type: 'grammar_pattern', ipa: '/sʌm ˈeni/',
      meaning_en: 'Quantifiers for uncountable and plural nouns.',
      meaning_pt: 'um pouco de / algum', register: 'neutral', freq: 'high', functions: ['quantity'],
      pattern: 'some (afirmativa e ofertas) · any (pergunta e negativa)',
      usage_note: '"Some" em afirmações e em ofertas ("Do you want some?"). "Any" em perguntas gerais e negativas ("Is there any milk?", "We don\'t have any").',
      examples: [
        { en: 'There is some bread in the kitchen.', pt: 'Tem um pouco de pão na cozinha.' },
        { en: "We don't have any milk.", pt: 'Não temos leite nenhum.' }
      ]
    },
    {
      id: 'LEX-foo1-aglassof', form: 'a glass of / a cup of / a piece of', type: 'chunk', ipa: '/ə ˈɡlɑːs əv/',
      meaning_en: 'Container words that make uncountable nouns countable.',
      meaning_pt: 'um copo de / uma xícara de / um pedaço de', register: 'neutral', freq: 'high', functions: ['quantity'],
      usage_note: 'Pares fixos: glass of water/wine/juice, cup of coffee/tea, piece of cake/bread/cheese, bottle of water/wine. Trocar soa estranho.',
      examples: [
        { en: 'A glass of water, please.', pt: 'Um copo de água, por favor.' },
        { en: 'Just a piece of cake for me.', pt: 'Só um pedaço de bolo para mim.' }
      ]
    },
    {
      id: 'LEX-foo1-thatsmells', form: 'That smells amazing', type: 'chunk', ipa: '/ˌðæt ˈsmelz əˈmeɪzɪŋ/',
      meaning_en: 'Compliment food before eating it.',
      meaning_pt: 'Que cheiro bom!', register: 'informal', freq: 'high', functions: ['complimenting'],
      usage_note: 'Elogiar a comida do anfitrião é praticamente obrigatório na cultura anglófona. Variações: "that looks amazing", "this is really good".',
      examples: [
        { en: 'That smells amazing. What is it?', pt: 'Que cheiro bom. O que é?' },
        { en: 'This is really good — did you make it?', pt: 'Isso está muito bom — você que fez?' }
      ]
    },
    {
      id: 'LEX-foo1-areyouhungry', form: 'Are you hungry?', type: 'chunk', ipa: '/ə juː ˈhʌŋɡri/',
      meaning_en: 'Ask if someone wants to eat.',
      meaning_pt: 'Você está com fome?', register: 'informal', freq: 'high', functions: ['offering'],
      usage_note: '⚠️ Em inglês, fome e sede usam o verbo "to be": "I am hungry", nunca "I have hunger". Mesmo padrão de idade, frio e calor.',
      examples: [
        { en: 'Are you hungry? I made too much food.', pt: 'Está com fome? Fiz comida demais.' },
        { en: "I'm starving, actually.", pt: 'Estou morrendo de fome, na verdade.' }
      ]
    }
  ],

  recycled: ['LEX-ptx-imhungry', 'LEX-ptx-imthirsty', 'LEX-foo-idlike', 'LEX-foo-anythingelse', 'LEX-p0-thankyou', 'LEX-p0-alittle', 'LEX-foo3-imallergicto'],

  grammar: {
    id: 'GRM-countable-uncountable',
    name_pt: 'Contáveis e incontáveis: por que não existe "a rice"',
    noticing: [
      "Do you want [[some rice]]?",
      "I'd like [[an apple]].",
      "Is there [[any bread]]?",
      "Could I have [[a glass of water]]?"
    ],
    question: 'Por que "an apple" leva artigo e "rice" não? E por que "water" precisa de "a glass of"?',
    rule_pt: 'O inglês divide substantivos em **contáveis** (apple, egg, sandwich) e **incontáveis** (rice, water, bread, cheese, meat, money, advice). Contáveis aceitam "a/an" e plural: an apple, two apples. Incontáveis não aceitam nenhum dos dois: nunca "a rice", nunca "rices". Para eles use **some** em afirmações e ofertas, **any** em perguntas e negativas, ou uma palavra de recipiente: a glass of water, a piece of bread. O problema para o brasileiro é que a divisão não bate com o português: "um conselho" é normal em português, mas "an advice" está errado — o certo é "some advice" ou "a piece of advice".',
    practice: [
      { stem: "Do you want ___ rice?", answer: 'some', pt: 'Quer um pouco de arroz?' },
      { stem: "Is there ___ bread left?", answer: 'any', pt: 'Sobrou pão?' },
      { stem: "Could I have ___ apple?", answer: 'an', pt: 'Posso pegar uma maçã?' },
      { stem: "A ___ of water, please.", answer: 'glass', pt: 'Um copo de água, por favor.' }
    ]
  },

  pronunciation: {
    focus: 'Comidas com pronúncia que não se deduz da escrita',
    tip_pt: 'Comida é onde a ortografia inglesa mais engana. Nenhuma dessas se lê como parece: "vegetables" tem três sílabas na fala, não quatro (VEJ-ta-bols); "chocolate" também perde uma (CHOK-lât); o "b" de "bread" está lá mas a vogal é curta, /bred/, não "bríd"; e "juice" é simplesmente /dʒuːs/, "djus", sem nada do "ju" português. Repare também que "meat" e "meet" soam idênticos — o contexto resolve.',
    minimal_pairs: [
      { a: 'vegetables', b: 've-ge-ta-bles', ipa_a: '/ˈvedʒtəblz/', ipa_b: '/ˈvedʒɪtəbəlz/', pt: '3 sílabas na fala real' },
      { a: 'bread', b: 'breed', ipa_a: '/bred/', ipa_b: '/briːd/', pt: 'pão × criar' },
      { a: 'juice', b: 'jus', ipa_a: '/dʒuːs/', ipa_b: '/ʒus/', pt: 'som /dʒ/, não /ʒ/' },
      { a: 'meat', b: 'mit', ipa_a: '/miːt/', ipa_b: '/mɪt/', pt: 'vogal longa × curta' }
    ],
    sentence: "Would you like some bread and vegetables? And a glass of juice?"
  },

  l1: [
    {
      id: 'L1-food-havehunger', category: 'grammatical',
      pt_trigger: 'Estou com fome.', wrong: 'I have hunger. · I am with hunger.',
      correct_forms: ["I'm hungry.", "I'm starving."],
      why_pt: 'Português usa "estar com" para fome, sede, frio e calor. Inglês usa "to be" + adjetivo. É o mesmo padrão do módulo PTX-A1-01, aplicado à mesa.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-foo1-areyouhungry']
    },
    {
      id: 'L1-food-a-rice', category: 'grammatical',
      pt_trigger: 'Quer um arroz? / Vou querer uma água.', wrong: 'Do you want a rice? · I want a water.',
      correct_forms: ['Do you want some rice?', "I'd like a glass of water."],
      why_pt: 'Em português tudo aceita artigo. Em inglês, incontáveis rejeitam "a" — é preciso "some" ou uma palavra de recipiente. Erro que aparece em toda refeição.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-foo1-someany', 'LEX-foo1-aglassof']
    },
    {
      id: 'L1-food-bare-no', category: 'pragmatic',
      pt_trigger: 'Recusar mais comida.', wrong: 'No. · No, I don\'t want.',
      correct_forms: ["I'm good, thanks.", "I'm full, but thank you — it was delicious."],
      why_pt: 'Um "no" sozinho soa frio em inglês, sobretudo com anfitrião. A regra é sempre acrescentar agradecimento ou motivo. E "I don\'t want" sem objeto está incompleto.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-foo1-imgoodthanks', 'LEX-foo1-imfull']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas é INCONTÁVEL (nunca leva "a" nem plural)?', options: ['rice', 'apple', 'sandwich', 'egg'], answer: 'rice', why: 'Arroz não se conta em inglês: "some rice", nunca "a rice" ou "rices".' },
    { prompt: 'Qual NÃO é uma recusa educada?', options: ['No.', "I'm good, thanks", "I'm full, but thank you", 'Maybe later, thanks'], answer: 'No.', why: 'Sozinho soa frio. Inglês pede agradecimento ou motivo junto.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Ofereça comida a um amigo de forma informal.', must_use: 'LEX-foo1-doyouwantsome', models: ['Do you want some?', 'Do you want some rice?'] },
    { scaffold: 'high', situation_pt: 'Elogie a comida do anfitrião antes de comer.', must_use: 'LEX-foo1-thatsmells', models: ['That smells amazing. What is it?', 'That looks amazing!'] },
    { scaffold: 'mid', situation_pt: 'Recuse mais comida educadamente, com um motivo.', must_use: 'LEX-foo1-imfull', models: ["I'm full, thanks — it was delicious.", "I'm good, thanks. I couldn't eat another bite."] },
    { scaffold: 'mid', situation_pt: 'Diga uma comida que você não come, sem soar dramático.', must_use: 'LEX-foo1-idonteat', models: ["I don't eat pork, but everything else is fine.", "I don't eat meat — I'm vegetarian."] },
    { scaffold: 'low', situation_pt: 'Escreva a cena inteira: o anfitrião oferece, você elogia, aceita um pouco, informa uma restrição, pede bebida e no fim recusa mais.', must_use: 'LEX-foo1-helpyourself', models: ["— Are you hungry? — A little. That smells amazing, what is it? — Chicken with rice. Do you want some? — Yes, please, just a little. I don't eat pork, but chicken is great. — Something to drink? — Just a glass of water, thanks. — Help yourself to more! — I'm good, thanks. I'm full — it was delicious.", "— Would you like some cake? — That looks amazing. Just a small piece, thanks. Is there any coffee? — Of course, help yourself. — Thank you. … No more for me, I'm full!"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "A little, yeah. That smells amazing. What is it? Yes, please. Just a little, though. I don't eat pork, but everything else is fine. Just water, thanks. This is really good. I'm full, though — I couldn't eat another bite.",
    translation_pt: 'Um pouco, sim. Que cheiro bom. O que é? Sim, por favor. Só um pouquinho. Eu não como carne de porco, mas todo o resto está ótimo. Só água, obrigado. Isso está muito bom. Mas estou satisfeito — não consigo comer mais nada.',
    tips_pt: 'Repare que cada resposta traz um agradecimento ou um elogio junto. Isso não é excesso de educação: é o padrão à mesa em inglês, e a sua ausência é notada.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva um diálogo de 90 palavras num jantar na casa de alguém. Inclua: oferta do anfitrião, seu elogio à comida, aceitar uma quantidade pequena, informar uma coisa que você não come, pedir uma bebida com palavra de recipiente, e recusar mais no final com um motivo.',
    prompt_en: 'Write a 90-word dinner dialogue covering offering, complimenting, accepting, restricting and refusing.',
    goal: 'Uma refeição social resolvida sem soar seco nem exagerado.',
    min_length: 90,
    required_items: ['LEX-foo1-doyouwantsome', 'LEX-foo1-idonteat', 'LEX-foo1-imfull'],
    model_answers: [
      "— Are you hungry? I made way too much. — A little, yeah. That smells amazing — what is it? — Chicken with rice and vegetables. Do you want some? — Yes, please, just a little though. I don't eat pork, but chicken is perfect. — Good to know. Something to drink? — Could I have a glass of water? I'm driving. — Sure. Help yourself to more whenever. — This is really good, did you make the sauce? … I'm full, though — I couldn't eat another bite. Thank you, it was delicious.",
      "— Would you like some soup? — That looks amazing. Yes, please, just a small bowl. — Is there anything you don't eat? — I don't eat seafood, but everything else is fine. — No problem. Some bread? — Just a piece, thanks. And a glass of water if that's okay. — Of course, help yourself. — … I'm good, thanks, I'm really full. That was one of the best meals I've had."
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English Level 1 (comida e bebida)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Vocabulário de comida em fala lenta e repetida, com transcrição e domínio público. O melhor primeiro contato com o campo lexical.'
    },
    {
      title: 'BBC Learning English — Real Easy English', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Contraponto britânico, onde vários nomes mudam: "chips" são batata frita e "biscuit" é bolacha, não pão.'
    },
    {
      title: 'The Great British Bake Off — comida descrita o tempo todo', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Great_British_Bake_Off',
      level: 'A2–B1', duration: '60 min', accent: 'BrE', transcript: false,
      why_pt: 'Programa gentil e sem gritaria, onde ingredientes e sabores são nomeados e descritos sem parar — e sempre com a imagem ao lado, o que torna o input compreensível mesmo em A1.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita "vegetables" e "chocolate" até saírem com o número certo de sílabas.'
    }
  ]
});
