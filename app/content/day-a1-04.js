/* DAY-A1-04 · My Family (A1) — trilha central, cotidiano */
Content.register({
  id: 'DAY-A1-04',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can say who is in my family and how many we are.', pt: 'Consigo dizer quem é da minha família e quantos somos.', skill: 'speaking_production' },
    { en: 'I can ask someone about their family without sounding intrusive.', pt: 'Consigo perguntar sobre a família de alguém sem soar invasivo.', skill: 'speaking_interaction' },
    { en: "I can use 's to say who something or someone belongs to.", pt: "Consigo usar o 's para dizer de quem é algo ou alguém.", skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Quantas pessoas moram na sua casa hoje?',
    prompt_en: 'How many people live in your house?',
    options: ['Moro sozinho', 'Duas', 'Três ou quatro', 'Cinco ou mais']
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Colleague', text: 'Do you have any brothers or sisters?' },
      { speaker: 'You', text: 'Yes, I have two sisters. There are five of us at home.', me: true },
      { speaker: 'Colleague', text: 'Five! Are you the oldest?' },
      { speaker: 'You', text: "No, I'm the youngest. My oldest sister is thirty-two.", me: true },
      { speaker: 'Colleague', text: "What's her name?" },
      { speaker: 'You', text: "Her name is Carla. She lives in Lisbon now, with her husband.", me: true },
      { speaker: 'Colleague', text: 'Do you see her much?' },
      { speaker: 'You', text: "Not much, but we're very close. We talk every Sunday.", me: true },
      { speaker: 'Colleague', text: 'That’s nice. And do you look like her?' },
      { speaker: 'You', text: "People say I look like my father, and she looks like my mother's side of the family.", me: true },
      { speaker: 'Colleague', text: "I'm an only child, so all this is very exotic to me." },
      { speaker: 'You', text: 'Ha! Believe me, it has its downsides.', me: true }
    ]
  },

  text: {
    genre: 'post', title: 'Family words that do not translate cleanly', coverage: 95,
    body: [
      'Talking about family is one of the first things you do in a new language, and one of the first places Portuguese quietly betrays you.',
      'Start with "irmãos". In Portuguese it covers brothers, sisters, or a mix. English does not have that convenience in everyday speech. If you say "I have three brothers", people picture three men. What you want is "[[Do you have any brothers or sisters?]]" when asking, and "two sisters and one brother" when answering. The word "siblings" exists, but it belongs to forms and hospitals, not to conversation.',
      'Then there is possession. Portuguese says "a casa da minha irmã" — the house of my sister. English prefers the short form: "[[my sister\'s]] house". You put the owner first and add an apostrophe and an s. "The house of my sister" is not wrong, exactly, but it sounds like a translation, which is the same thing in practice.',
      'And "there are five of us" is worth memorising whole. Word by word it makes no sense to a Portuguese speaker, and it is the natural answer to how big your family is.',
      'One last thing: in English, asking a new colleague whether they have children is fine, but asking why they do not is not. The line sits in a different place than it does in Brazil.'
    ],
    glossary: [
      { word: 'downsides', en: 'the bad parts of something otherwise good', pt: 'desvantagens, contras' }
    ],
    translation_pt: 'Falar de família é uma das primeiras coisas que se faz numa língua nova, e um dos primeiros lugares onde o português trai você em silêncio. Comece por "irmãos". Em português a palavra cobre homens, mulheres ou uma mistura. O inglês não tem essa conveniência na fala do dia a dia. Se você diz "I have three brothers", as pessoas imaginam três homens. O que você quer é "Do you have any brothers or sisters?" ao perguntar, e "two sisters and one brother" ao responder. A palavra "siblings" existe, mas pertence a formulários e hospitais, não à conversa. Depois vem a posse. O português diz "a casa da minha irmã". O inglês prefere a forma curta: "my sister\'s house". Você põe o dono na frente e acrescenta apóstrofo e s. "The house of my sister" não é exatamente errado, mas soa a tradução — o que na prática é a mesma coisa. E "there are five of us" vale decorar inteiro. Palavra por palavra não faz sentido para um falante de português, e é a resposta natural para o tamanho da família. Uma última coisa: em inglês, perguntar a um colega novo se ele tem filhos é normal; perguntar por que não tem, não é. A linha está num lugar diferente do brasileiro.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the post mainly about?',
      options: [
        { text: 'How big English families are.', correct: false },
        { text: 'Family words where Portuguese habits produce unnatural English.', correct: true },
        { text: 'How to write a family tree.', correct: false }
      ], answer: 'Family words where Portuguese habits produce unnatural English.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What do people picture if you say "I have three brothers"?',
      options: [
        { text: 'Three men.', correct: true },
        { text: 'Three people, any gender.', correct: false },
        { text: 'Three cousins.', correct: false }
      ], answer: 'Three men.', evidence: 'people picture three men'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Where does the writer say the word "siblings" belongs?',
      options: [
        { text: 'To everyday conversation.', correct: false },
        { text: 'To forms and hospitals.', correct: true },
        { text: 'To children only.', correct: false }
      ], answer: 'To forms and hospitals.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say "not wrong, exactly" about "the house of my sister"?',
      options: [
        { text: 'Because it breaks a grammar rule.', correct: false },
        { text: 'Because it is grammatical but marks you as translating.', correct: true },
        { text: 'Because nobody would understand it.', correct: false }
      ], answer: 'Because it is grammatical but marks you as translating.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says questions about family are equally acceptable in Brazil and in English-speaking countries.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'The line sits in a different place than it does in Brazil.'
    }
  ],

  items: [
    {
      id: 'LEX-day4-anybrothersorsisters', form: 'Do you have any brothers or sisters?', type: 'chunk',
      ipa: '/dʒuː ˈhæv eni ˈbrʌðəz ɔː ˈsɪstəz/',
      meaning_en: 'Ask whether someone has siblings.', meaning_pt: 'Você tem irmãos?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'A pergunta padrão. "Do you have siblings?" existe, mas soa a formulário. O "any" é obrigatório na pergunta.',
      common_errors: ['Do you have brothers?', 'You have siblings?'],
      examples: [
        { en: 'Do you have any brothers or sisters?', pt: 'Você tem irmãos?' },
        { en: 'So — do you have any brothers or sisters back home?', pt: 'Então, você tem irmãos aí na sua terra?' }
      ],
      cloze: 'brothers or sisters'
    },
    {
      id: 'LEX-day4-ihavetwosisters', form: 'I have two sisters', type: 'chunk',
      pattern: 'I have + [NÚMERO] + [brothers / sisters]',
      ipa: '/aɪ hæv ˈtuː ˈsɪstəz/',
      meaning_en: 'Say how many siblings you have.', meaning_pt: 'Tenho duas irmãs.',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Separe por sexo: "two sisters and one brother". Traduzir "irmãos" por "brothers" quando há mulheres no grupo é o erro clássico.',
      common_errors: ['I have two sister', 'I have two brothers and sisters'],
      examples: [
        { en: 'Yes, I have two sisters.', pt: 'Sim, tenho duas irmãs.' },
        { en: 'I have two sisters and one brother.', pt: 'Tenho duas irmãs e um irmão.' }
      ]
    },
    {
      id: 'LEX-day4-thereareofus', form: 'There are five of us', type: 'chunk',
      pattern: 'There are + [NÚMERO] + of us',
      ipa: '/ðeər ɑː ˈfaɪv əv əs/',
      meaning_en: 'Say how many people there are in your family or group.', meaning_pt: 'Somos cinco.',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'Decore como bloco: palavra por palavra não faz sentido em português. Serve também em restaurante: "There are four of us."',
      common_errors: ['We are five', 'We are in five'],
      examples: [
        { en: 'There are five of us at home.', pt: 'Somos cinco em casa.' },
        { en: 'A table for four, please — there are four of us.', pt: 'Uma mesa para quatro, por favor — somos quatro.' }
      ],
      cloze: 'of us'
    },
    {
      id: 'LEX-day4-imtheyoungest', form: "I'm the youngest", type: 'chunk', ipa: '/aɪm ðə ˈjʌŋɡɪst/',
      meaning_en: 'Say you are the youngest child in the family.', meaning_pt: 'Sou o(a) mais novo(a).',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'O "the" é obrigatório antes de superlativo. O oposto é "the oldest" — e "the eldest" no inglês britânico mais formal.',
      common_errors: ["I'm youngest", "I'm the more young"],
      examples: [
        { en: "No, I'm the youngest. My oldest sister is thirty-two.", pt: 'Não, sou o mais novo. Minha irmã mais velha tem 32.' },
        { en: "I'm the youngest of four.", pt: 'Sou o mais novo de quatro.' }
      ]
    },
    {
      id: 'LEX-day4-imtheoldest', form: "I'm the oldest", type: 'chunk', ipa: '/aɪm ði ˈəʊldɪst/',
      meaning_en: 'Say you are the oldest child in the family.', meaning_pt: 'Sou o(a) mais velho(a).',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Para pessoas da família, "oldest" e "eldest" servem. Para coisas, só "oldest": "the oldest building".',
      common_errors: ["I'm the older", "I'm most old"],
      examples: [
        { en: "I'm the oldest, so I looked after everyone.", pt: 'Sou o mais velho, então cuidei de todo mundo.' },
        { en: "Are you the oldest?", pt: 'Você é o mais velho?' }
      ]
    },
    {
      id: 'LEX-day4-imanonlychild', form: "I'm an only child", type: 'chunk', ipa: '/aɪm ən ˈəʊnli ˈtʃaɪld/',
      meaning_en: 'Say you have no brothers or sisters.', meaning_pt: 'Sou filho(a) único(a).',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"only child", não "unique child" nem "single child". O artigo "an" é obrigatório.',
      common_errors: ["I'm unique child", "I'm only child", "I'm a single child"],
      examples: [
        { en: "I'm an only child, so all this is very exotic to me.", pt: 'Sou filho único, então tudo isso é muito exótico para mim.' },
        { en: "She's an only child.", pt: 'Ela é filha única.' }
      ]
    },
    {
      id: 'LEX-day4-hernameis', form: 'Her name is', type: 'chunk', pattern: '[His / Her] name is + [NOME]',
      ipa: '/hə ˈneɪm ɪz/',
      meaning_en: 'Give the name of a woman you mentioned.', meaning_pt: 'O nome dela é…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Em inglês o possessivo concorda com o DONO, não com a coisa: her name (dela), his name (dele) — mesmo que "name" seja sempre igual.',
      common_errors: ['His name is Carla', 'The name of her is Carla'],
      examples: [
        { en: 'Her name is Carla. She lives in Lisbon now.', pt: 'O nome dela é Carla. Ela mora em Lisboa agora.' },
        { en: "His name is Pedro and he's a teacher.", pt: 'O nome dele é Pedro e ele é professor.' }
      ]
    },
    {
      id: 'LEX-day4-welookalike', form: 'I look like', type: 'chunk', pattern: 'I look like + [PESSOA]',
      ipa: '/aɪ ˈlʊk laɪk/',
      meaning_en: 'Say you resemble someone physically.', meaning_pt: 'Eu pareço com / sou parecido com.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Com pessoa ou substantivo, entra o "like". Sem ele, "I look tired" significa outra coisa: como você ESTÁ, não com quem você se parece.',
      common_errors: ['I look with my father', 'I am like my father'],
      examples: [
        { en: 'People say I look like my father.', pt: 'As pessoas dizem que eu pareço com meu pai.' },
        { en: 'She looks like her mother.', pt: 'Ela se parece com a mãe.' }
      ],
      collocation: { a: 'look', b: 'like my father' }
    },
    {
      id: 'LEX-day4-wereveryclose', form: "We're very close", type: 'chunk', ipa: '/wɪə ˈveri ˈkləʊs/',
      meaning_en: 'Say you have a strong relationship with someone.', meaning_pt: 'Somos muito próximos.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Aqui "close" é /kləʊs/ com /s/ no fim, o adjetivo — não /kləʊz/, o verbo "fechar". Trocar isso muda a palavra.',
      common_errors: ["We're very closed", 'We are much close'],
      examples: [
        { en: "Not much, but we're very close.", pt: 'Não muito, mas somos muito próximos.' },
        { en: "I'm very close to my grandmother.", pt: 'Sou muito próximo da minha avó.' }
      ]
    },
    {
      id: 'LEX-day4-mymotherside', form: "my mother's side", type: 'chunk', ipa: '/maɪ ˈmʌðəz ˈsaɪd/',
      meaning_en: 'The part of the family related through your mother.', meaning_pt: 'o lado da minha mãe (da família)',
      register: 'informal', freq: 'mid', functions: ['describing'],
      usage_note: 'Exemplo puro do genitivo com apóstrofo: o dono vem primeiro. Compare com o português, que inverte: "o lado DA minha mãe".',
      common_errors: ['the side of my mother', "my mothers side"],
      examples: [
        { en: "She looks like my mother's side of the family.", pt: 'Ela puxou o lado da minha mãe.' },
        { en: "Everyone on my father's side is tall.", pt: 'Todo mundo do lado do meu pai é alto.' }
      ],
      accept: ['my mothers side']
    }
  ],

  recycled: ['LEX-a1-ima', 'LEX-a1-ilivein', 'LEX-ptx-imtwentyfive', 'LEX-ptx2-thereare', 'LEX-day2-onthe'],

  grammar: {
    id: 'GRM-possessive-s',
    name_pt: "O 's de posse: o dono vem primeiro",
    noticing: [
      "my [[mother's]] side of the family",
      "my [[sister's]] house",
      "everyone on my [[father's]] side",
      "[[Her]] name is Carla"
    ],
    question: 'Compare "my sister\'s house" com "a casa da minha irmã". Em qual das duas o dono aparece primeiro?',
    rule_pt: "Para dizer de quem é algo, o inglês põe o dono na frente e acrescenta apóstrofo + s: my sister's house, Carla's phone, my father's side. O português faz o contrário, com \"de\": a casa da minha irmã. A construção com \"of\" existe em inglês, mas serve sobretudo para coisas, não para pessoas: the door of the car. Se o dono é uma pessoa, use o 's. Quando o plural já termina em s, o apóstrofo vai sozinho: my parents' house. E não confunda com o possessivo simples: my, your, his, her, our, their não levam apóstrofo nenhum.",
    practice: [
      { stem: "This is my ___ house. (sister)", answer: "sister's", pt: 'Esta é a casa da minha irmã.' },
      { stem: "___ name is Carla. (she)", answer: 'Her', pt: 'O nome dela é Carla.' },
      { stem: "Everyone on my ___ side is tall. (father)", answer: "father's", pt: 'Todo mundo do lado do meu pai é alto.' },
      { stem: "We stayed at my ___ house last summer. (parents)", answer: "parents'", alts: ["parents's"], pt: 'Ficamos na casa dos meus pais no verão passado.' },
      { stem: "That's ___ car, not mine. (he)", answer: 'his', pt: 'Aquele é o carro dele, não o meu.' }
    ]
  },

  pronunciation: {
    focus: "Os três sons do 's' final: /s/, /z/ e /ɪz/",
    tip_pt: "O 's de posse e o plural seguem a mesma regra automática. Depois de som surdo (p, t, k, f), sai /s/: my aunt's /s/. Depois de som sonoro ou vogal, sai /z/: my mother's /z/, my brother's /z/. Depois de s, z, ʃ, tʃ, dʒ, sai /ɪz/: George's /ɪz/. Você não precisa decorar: fale rápido e a boca escolhe sozinha.",
    minimal_pairs: [
      { a: "my aunt's house", b: "my mother's house", ipa_a: '/ɑːnts/ — /s/', ipa_b: '/ˈmʌðəz/ — /z/', pt: 'surdo pede /s/, sonoro pede /z/' },
      { a: 'close (perto)', b: 'close (fechar)', ipa_a: '/kləʊs/', ipa_b: '/kləʊz/', pt: 'o adjetivo termina em /s/, o verbo em /z/' },
      { a: 'sisters', b: "sister's", ipa_a: '/ˈsɪstəz/ plural', ipa_b: '/ˈsɪstəz/ posse', pt: 'som idêntico — só a escrita distingue' }
    ],
    sentence: "My mother's side is small, but my father's side is huge — there are five of us and twenty of them."
  },

  l1: [
    {
      id: 'L1-possessive-of', category: 'word_order',
      pt_trigger: 'a casa da minha irmã', wrong: 'the house of my sister',
      correct_forms: ["my sister's house"],
      why_pt: 'O português só tem a construção com "de", então o brasileiro a transporta inteira. Em inglês, com pessoas, o normal é o genitivo com apóstrofo, e a versão com "of" soa a tradução literal.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-day4-mymotherside']
    },
    {
      id: 'L1-irmaos-brothers', category: 'false_friend',
      pt_trigger: 'Tenho três irmãos (dois homens e uma mulher).', wrong: 'I have three brothers.',
      correct_forms: ['I have two brothers and one sister.', 'There are four of us.'],
      why_pt: '"Irmãos" em português cobre os dois sexos; "brothers" em inglês, não. O ouvinte constrói uma imagem errada da sua família e você nem fica sabendo.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-day4-ihavetwosisters', 'LEX-day4-anybrothersorsisters']
    },
    {
      id: 'L1-somos-cinco', category: 'word_order',
      pt_trigger: 'Somos cinco.', wrong: 'We are five.',
      correct_forms: ['There are five of us.'],
      why_pt: '"We are five" é gramatical, mas em inglês soa como se vocês tivessem cinco anos de idade. A fórmula existencial "There are X of us" é a natural.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-day4-thereareofus']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é uma forma natural de responder "Do you have any brothers or sisters?"', options: ['I have two sisters.', "I'm an only child.", 'There are five of us.', 'I have three siblings, biologically speaking.'], answer: 'I have three siblings, biologically speaking.', why: '"Siblings" pertence a formulário e hospital, não à conversa do dia a dia.' },
    { prompt: 'Qual expressão NÃO descreve posição entre os irmãos?', options: ['the oldest', 'the youngest', 'an only child', 'very close'], answer: 'very close', why: '"Very close" descreve a relação, não a ordem de nascimento.' },
    { prompt: 'Qual está escrito de forma ERRADA?', options: ["my sister's house", "my parents' house", "my mothers side", "Carla's phone"], answer: 'my mothers side', why: "Falta o apóstrofo: my mother's side." }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um colega novo pergunta sobre a sua família. Diga quantos irmãos você tem.', must_use: 'LEX-day4-ihavetwosisters', models: ['I have two sisters.', 'I have two sisters and one brother.'] },
    { scaffold: 'high', situation_pt: 'Diga quantas pessoas são na sua família.', must_use: 'LEX-day4-thereareofus', models: ['There are five of us.', 'There are four of us at home.'] },
    { scaffold: 'mid', situation_pt: 'Explique que você é o caçula e que a sua irmã mais velha tem 32 anos.', must_use: 'LEX-day4-imtheyoungest', models: ["I'm the youngest. My oldest sister is thirty-two.", "I'm the youngest of three."] },
    { scaffold: 'mid', situation_pt: 'Alguém pergunta com quem você se parece.', must_use: 'LEX-day4-welookalike', models: ['I look like my father.', 'People say I look like my mother.'] },
    { scaffold: 'low', situation_pt: 'Fale de um parente de quem você é muito próximo, dizendo de que lado da família ele é.', must_use: 'LEX-day4-mymotherside', models: ["I'm very close to my aunt — she's on my mother's side.", "My cousin on my father's side lives near me, and we're very close."] },
    { scaffold: 'low', situation_pt: 'Você é filho único e alguém acabou de dizer que tem cinco irmãos. Responda contando como foi crescer.', must_use: 'LEX-day4-imanonlychild', models: ["I'm an only child, so a house with five people sounds like chaos to me.", "I'm an only child — it was quiet, but I spent a lot of time at my cousins' house."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Do you have any brothers or sisters? I have two sisters — there are five of us at home. I'm the youngest. My oldest sister is thirty-two. Her name is Carla and she lives in Lisbon. We don't see each other much, but we're very close. People say I look like my father, and she looks like my mother's side of the family.",
    translation_pt: 'Você tem irmãos? Tenho duas irmãs — somos cinco em casa. Sou o mais novo. Minha irmã mais velha tem 32 anos. O nome dela é Carla e ela mora em Lisboa. A gente não se vê muito, mas somos muito próximos. As pessoas dizem que eu pareço com meu pai, e ela puxou o lado da minha mãe.',
    tips_pt: 'Preste atenção nos finais em -s: sisters /z/, mother\'s /z/, looks /s/. Não acrescente vogal depois deles. Este trecho é praticamente a sua apresentação pessoal — vale automatizar inteiro.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se apresentando a sua família a alguém que acabou de te conhecer: quantos são, sua posição entre os irmãos, o nome e a idade de um deles, com quem você se parece e de quem você é mais próximo.',
    prompt_en: 'Introduce your family to someone who has just met you.',
    goal: 'Falar 45 segundos sobre a sua família sem traduzir "irmãos" como "brothers" e usando o \'s pelo menos duas vezes.',
    min_length: 45,
    required_items: ['LEX-day4-thereareofus', 'LEX-day4-ihavetwosisters', 'LEX-day4-mymotherside', 'LEX-day4-wereveryclose'],
    model_answers: [
      "There are four of us. I have one sister and one brother — I'm the oldest. My sister's name is Ana and she's twenty-six. She lives in Porto now, so we don't see each other much, but we're very close and we talk every week. People say I look like my mother, and my brother looks like my father's side of the family. My parents' house is still where we all meet at Christmas."
    ]
  },

  resources: [
    {
      title: 'VOA Learning English — Let\'s Learn English, Lesson 8: Are You Busy?', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Série com falas curtas sobre pessoas e relações, no ritmo de quem está começando, com transcrição alinhada.'
    },
    {
      title: 'BBC Learning English — Everyday English: talking about family', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Traz o vocabulário de família em inglês britânico, onde "mum", "gran" e "eldest" aparecem — variação que o Documento 4 exige ao longo do curso.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas, transcrição exata. Escolha uma notícia sobre pessoas e repita cada frase logo depois de ouvir, prestando atenção aos plurais e ao \'s.'
    }
  ]
});
