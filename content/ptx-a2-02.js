/* PTX-A2-02 · Bored vs Boring: -ed / -ing Adjectives (A2) — categoria PTX, espinha dorsal */
Content.register({
  id: 'PTX-A2-02',
  minutes: 14, difficulty: 3,

  objectives: [
    { en: 'I can choose between -ed and -ing adjectives correctly.', pt: 'Consigo escolher entre adjetivos em -ed e -ing corretamente.', skill: 'speaking_production' },
    { en: 'I can describe how I feel without accidentally describing myself.', pt: 'Consigo dizer como me sinto sem descrever a mim mesmo por acidente.', skill: 'speaking_production' },
    { en: 'I can use the full range: interested, confused, frustrated, excited.', pt: 'Consigo usar a família inteira: interested, confused, frustrated, excited.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Você quer dizer que está entediado numa reunião. Qual das duas você diria?',
    prompt_en: 'You want to say you feel bored in a meeting. Which one?',
    options: ["I'm bored", "I'm boring", 'As duas servem', 'Não sei a diferença']
  },

  audio: {
    accent: 'BrE', wpm: 125,
    lines: [
      { speaker: 'Friend', text: 'How was the conference?' },
      { speaker: 'You', text: 'Honestly? I was bored for most of it.', me: true },
      { speaker: 'Friend', text: 'Ha! Not "I was boring", I hope.' },
      { speaker: 'You', text: 'No — the speakers were boring. I was bored. I learned that one the hard way.', me: true },
      { speaker: 'Friend', text: 'What happened?' },
      { speaker: 'You', text: 'I told a room full of people "I am very boring" and nobody corrected me for a year.', me: true },
      { speaker: 'Friend', text: 'Oh no. A whole year?' },
      { speaker: 'You', text: 'A whole year. Anyway — one talk was genuinely interesting.', me: true },
      { speaker: 'Friend', text: 'Which one?' },
      { speaker: 'You', text: 'A woman on data privacy. I was surprised, actually — the title looked terrible.', me: true },
      { speaker: 'Friend', text: 'The good ones always have bad titles.' }
    ]
  },

  text: {
    genre: 'article', title: 'The mistake nobody corrects for a year', coverage: 96,
    body: [
      'English builds two adjectives from the same verb, and they mean opposite things. [[Boring]] describes the thing that causes the feeling. [[Bored]] describes the person who has it.',
      'So a meeting is boring, and you are bored. A film is [[interesting]], and you are [[interested]]. A situation is [[confusing]], and you are [[confused]].',
      'Get it backwards and you say something about yourself that you did not intend. "I am boring" means you are a dull person. "I am confusing" means other people cannot follow you. These are not small differences, and — this is the cruel part — nobody corrects them. The sentence is grammatical, so listeners assume you meant it and quietly adjust their opinion of you.',
      'Portuguese does not make this split. "Entediado" and "entediante" exist, but in speech the same participle often covers both, and the structure of the sentence carries the meaning instead. So the Brazilian learner has no habit to fall back on and picks whichever form surfaces first — which is usually the -ing one, because it appears more in textbooks.',
      'The rule is short enough to memorise in one line: [[-ed is how I feel]], [[-ing is what causes it]].',
      'And the family is large. [[Tired]] and tiring, [[excited]] and exciting, [[frustrated]] and frustrating, [[surprised]] and surprising, worried and worrying, annoyed and annoying. Every one of them follows the same pattern, so learning the principle once buys you the whole set.',
      'One test that always works: if you can put "I am" in front of it and it describes your emotional state, you want the -ed form. If it describes the effect something has on other people, you want -ing. When in doubt about yourself, -ed is almost always the {{safer}} choice.'
    ],
    glossary: [
      { word: 'safer', en: 'less likely to cause a problem', pt: 'mais seguro' }
    ],
    translation_pt: 'O inglês constrói dois adjetivos a partir do mesmo verbo, e eles significam coisas opostas. "Boring" descreve a coisa que causa o sentimento. "Bored" descreve a pessoa que o tem. Então uma reunião é boring, e você está bored. Um filme é interesting, e você está interested. Uma situação é confusing, e você está confused. Inverta e você diz sobre si mesmo algo que não pretendia. "I am boring" significa que você é uma pessoa chata. "I am confusing" significa que os outros não conseguem te acompanhar. Não são diferenças pequenas, e — esta é a parte cruel — ninguém corrige. A frase é gramatical, então quem ouve presume que você quis dizer aquilo e ajusta silenciosamente a opinião que tem de você. O português não faz essa divisão. "Entediado" e "entediante" existem, mas na fala o mesmo particípio muitas vezes cobre os dois, e é a estrutura da frase que carrega o sentido. Então o aprendiz brasileiro não tem um hábito onde se apoiar e escolhe a forma que vier primeiro — geralmente a em -ing, porque aparece mais nos livros. A regra é curta o bastante para decorar numa linha: -ed é como eu me sinto, -ing é o que causa isso. E a família é grande. Tired e tiring, excited e exciting, frustrated e frustrating, surprised e surprising, worried e worrying, annoyed e annoying. Cada uma segue o mesmo padrão, então aprender o princípio uma vez te compra o conjunto inteiro. Um teste que sempre funciona: se você consegue pôr "I am" na frente e aquilo descreve o seu estado emocional, você quer a forma em -ed. Se descreve o efeito que algo tem sobre os outros, você quer -ing. Na dúvida sobre você mesmo, -ed é quase sempre a escolha mais segura.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the one-line rule?',
      options: [
        { text: '-ed is how I feel, -ing is what causes it.', correct: true, feedback: 'Isso: pessoa em -ed, causa em -ing.' },
        { text: '-ed is for the past, -ing is for the present.', correct: false },
        { text: '-ed is formal, -ing is informal.', correct: false }
      ], answer: '-ed is how I feel, -ing is what causes it.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "I am boring" actually mean?',
      options: [
        { text: 'You are a dull person.', correct: true },
        { text: 'You feel bored.', correct: false },
        { text: 'You are becoming bored.', correct: false }
      ], answer: 'You are a dull person.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the writer call this mistake "cruel"?',
      options: [
        { text: 'Because the sentence is grammatical, so nobody corrects it.', correct: true },
        { text: 'Because it is very hard to learn.', correct: false },
        { text: 'Because teachers never explain it.', correct: false }
      ], answer: 'Because the sentence is grammatical, so nobody corrects it.', evidence: 'nobody corrects them'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why do Brazilian learners tend to pick the -ing form?',
      options: [
        { text: 'Because Portuguese has no equivalent forms at all.', correct: false },
        { text: 'Because there is no habit to fall back on, and -ing appears more in textbooks.', correct: true },
        { text: 'Because -ing is easier to pronounce.', correct: false }
      ], answer: 'Because there is no habit to fall back on, and -ing appears more in textbooks.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says you need to learn each pair separately.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'learning the principle once buys you the whole set'
    }
  ],

  items: [
    {
      id: 'LEX-ptx5-annoyed', form: 'annoyed', type: 'single_word', ipa: '/əˈnɔɪd/',
      meaning_en: 'Slightly angry about something.', meaning_pt: 'irritado, incomodado',
      register: 'informal', freq: 'high',
      usage_note: 'Descreve você. A causa é "annoying". Mais leve que "angry" — é o grau que se usa no dia a dia para pequenas irritações.',
      common_errors: ["I'm annoying", 'I have annoyed'],
      examples: [
        { en: 'I was annoyed that nobody told me.', pt: 'Fiquei irritado que ninguém me avisou.' },
        { en: "Don't be annoyed — it was an accident.", pt: 'Não fique irritado — foi sem querer.' }
      ]
    },
    {
      id: 'LEX-ptx5-annoying', form: 'annoying', type: 'single_word', ipa: '/əˈnɔɪɪŋ/',
      meaning_en: 'Causing slight anger.', meaning_pt: 'irritante, chato',
      register: 'informal', freq: 'high',
      usage_note: 'Descreve a causa: um barulho, um site lento, um hábito. "You\'re annoying" acusa a pessoa; "I\'m annoyed" descreve você.',
      common_errors: ['annoyed (para a coisa)'],
      examples: [
        { en: 'That noise is really annoying.', pt: 'Esse barulho é muito irritante.' },
        { en: "It's annoying when the wifi drops.", pt: 'É irritante quando o wi-fi cai.' }
      ]
    },
    {
      id: 'LEX-ptx5-interested', form: 'interested in', type: 'chunk', pattern: 'interested in + [COISA / VERBO-ing]',
      ipa: '/ˈɪntrəstɪd ɪn/',
      meaning_en: 'Say a topic attracts you.', meaning_pt: 'interessado em',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Preposição fixa: "interested IN", nunca "interested on" nem "for". Depois dela vem substantivo ou verbo em -ing: interested in learning.',
      common_errors: ['interested on', 'interesting in (misturando os dois)'],
      examples: [
        { en: "I'm interested in data privacy.", pt: 'Tenho interesse em privacidade de dados.' },
        { en: 'Are you interested in joining us?', pt: 'Você tem interesse em vir com a gente?' }
      ],
      cloze: 'interested in'
    },
    {
      id: 'LEX-ptx5-interesting', form: 'interesting', type: 'single_word', ipa: '/ˈɪntrəstɪŋ/',
      meaning_en: 'Attracting attention or curiosity.', meaning_pt: 'interessante',
      register: 'neutral', freq: 'high',
      usage_note: 'Descreve a coisa. Cuidado com a pronúncia: TRÊS sílabas na fala natural — IN-truh-sting, não in-te-res-TING.',
      common_errors: ['interested (para a coisa)', 'in-te-res-TING'],
      examples: [
        { en: 'One talk was genuinely interesting.', pt: 'Uma palestra foi genuinamente interessante.' },
        { en: "That's an interesting point.", pt: 'Esse é um ponto interessante.' }
      ]
    },
    {
      id: 'LEX-ptx5-confused', form: 'confused', type: 'single_word', ipa: '/kənˈfjuːzd/',
      meaning_en: 'Unable to understand something.', meaning_pt: 'confuso (a pessoa)',
      register: 'neutral', freq: 'high',
      usage_note: 'Descreve VOCÊ. "I\'m confusing" significa que os OUTROS não te entendem — afirmação bem diferente e nada lisonjeira.',
      common_errors: ["I'm confusing", 'I have confusion'],
      examples: [
        { en: "Sorry, I'm a bit confused — could you explain again?", pt: 'Desculpa, estou meio confuso — pode explicar de novo?' },
        { en: 'Everyone looked confused.', pt: 'Todo mundo parecia confuso.' }
      ]
    },
    {
      id: 'LEX-ptx5-confusing', form: 'confusing', type: 'single_word', ipa: '/kənˈfjuːzɪŋ/',
      meaning_en: 'Difficult to understand.', meaning_pt: 'confuso (a coisa)',
      register: 'neutral', freq: 'high',
      usage_note: 'Descreve a coisa: instruções, explicação, formulário. Útil para reclamar sem culpar ninguém: "The instructions are confusing."',
      common_errors: ['confused (para a coisa)'],
      examples: [
        { en: 'The instructions are confusing.', pt: 'As instruções são confusas.' },
        { en: 'It was a confusing explanation.', pt: 'Foi uma explicação confusa.' }
      ]
    },
    {
      id: 'LEX-ptx5-tired', form: 'tired', type: 'single_word', ipa: '/ˈtaɪəd/',
      meaning_en: 'Needing rest.', meaning_pt: 'cansado',
      register: 'informal', freq: 'high',
      usage_note: 'Descreve você. A coisa que cansa é "tiring": "It was a tiring day, so I\'m tired." Duas sílabas: TAI-ed.',
      common_errors: ["I'm tiring", 'I have tired'],
      examples: [
        { en: "I'm too tired to cook tonight.", pt: 'Estou cansado demais para cozinhar hoje.' },
        { en: 'You look tired.', pt: 'Você parece cansado.' }
      ]
    },
    {
      id: 'LEX-ptx5-worriedabout', form: 'worried about', type: 'chunk',
      pattern: 'worried about + [COISA]',
      ipa: '/ˈwʌrid əˈbaʊt/',
      meaning_en: 'Anxious that something bad may happen.', meaning_pt: 'preocupado com',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Descreve você, com preposição fixa "about". A causa é "worrying": "The news is worrying, so I\'m worried about it."',
      common_errors: ["I'm worrying (quando se quer dizer o estado)", 'worried with'],
      examples: [
        { en: "I'm a bit worried about the deadline.", pt: 'Estou meio preocupado com o prazo.' },
        { en: 'She was worried about her mother.', pt: 'Ela estava preocupada com a mãe.' }
      ],
      cloze: 'worried about'
    },
    {
      id: 'LEX-ptx5-excited', form: 'excited about', type: 'chunk', pattern: 'excited about + [COISA]',
      ipa: '/ɪkˈsaɪtɪd əˈbaʊt/',
      meaning_en: 'Feeling enthusiastic about something coming.', meaning_pt: 'animado com',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Preposição fixa "about". E cuidado: "excited" em inglês é entusiasmo comum e inocente — não tem a carga que "excitado" carrega em português.',
      common_errors: ['excited with', 'excited for (aceito em AmE informal)', "I'm exciting"],
      examples: [
        { en: "I'm excited about the trip.", pt: 'Estou animado com a viagem.' },
        { en: 'Everyone was excited about the news.', pt: 'Todo mundo ficou animado com a notícia.' }
      ],
      cloze: 'excited about'
    },
    {
      id: 'LEX-ptx5-surprised', form: 'surprised', type: 'single_word', ipa: '/səˈpraɪzd/',
      meaning_en: 'Feeling something unexpected has happened.', meaning_pt: 'surpreso',
      register: 'neutral', freq: 'high',
      usage_note: 'Descreve você. A coisa é "surprising": "The result was surprising, so I was surprised." Repare no /z/ no fim, apesar do "s".',
      common_errors: ["I'm surprising", 'I have surprise'],
      examples: [
        { en: 'I was surprised, actually — the title looked terrible.', pt: 'Fiquei surpreso, na verdade — o título parecia péssimo.' },
        { en: "I'm not surprised.", pt: 'Não estou surpreso.' }
      ]
    }
  ],

  recycled: ['LEX-emo-bored', 'LEX-emo-boring', 'LEX-emo-frustrated', 'LEX-emo-stressed', 'LEX-fun6-ithappens'],

  grammar: {
    id: 'GRM-ed-ing-adjectives',
    name_pt: '-ed e -ing: quem sente e o que causa',
    noticing: [
      "I was [[bored]] for most of it.",
      "The speakers were [[boring]].",
      "One talk was genuinely [[interesting]].",
      "I was [[surprised]], actually."
    ],
    question: 'Nas quatro frases, quais adjetivos descrevem uma PESSOA e quais descrevem uma COISA? Que terminação cada grupo tem?',
    rule_pt: 'Adjetivos terminados em -ed descrevem como uma pessoa se sente: I\'m bored, she\'s tired, they were confused. Adjetivos terminados em -ing descrevem o que provoca esse sentimento: a boring meeting, a tiring day, confusing instructions. A regra numa linha: -ed é quem sente, -ing é o que causa. Inverter produz uma frase gramatical com sentido oposto — "I\'m boring" afirma que você é uma pessoa chata — e por ser gramatical, ninguém corrige. Vale para a família inteira: tired/tiring, excited/exciting, frustrated/frustrating, surprised/surprising, worried/worrying, annoyed/annoying. Algumas pedem preposição fixa: interested IN, excited ABOUT, worried ABOUT.',
    practice: [
      { stem: "The meeting was ___. (bore)", answer: 'boring', pt: 'A reunião foi chata.' },
      { stem: "I was ___ for two hours. (bore)", answer: 'bored', pt: 'Fiquei entediado por duas horas.' },
      { stem: "I'm ___ in learning more. (interest)", answer: 'interested', pt: 'Tenho interesse em aprender mais.' },
      { stem: 'The instructions are ___. (confuse)', answer: 'confusing', pt: 'As instruções são confusas.' },
      { stem: "I'm excited ___ the trip.", answer: 'about', pt: 'Estou animado com a viagem.' },
      { stem: 'It was a ___ day and now I\'m tired. (tire)', answer: 'tiring', pt: 'Foi um dia cansativo e agora estou cansado.' }
    ]
  },

  pronunciation: {
    focus: 'As sílabas que somem em "interesting" e o -ed que não vira sílaba',
    tip_pt: '"Interesting" tem quatro sílabas escritas e três faladas: IN-truh-sting. O "e" do meio desaparece. O mesmo acontece em "interested": IN-truh-stid. E aplique o que você aprendeu em PRO-A2-03: o -ed destes adjetivos só vira sílaba depois de /t/ ou /d/. "Bored" é uma sílaba /bɔːd/; "interested" e "frustrated" ganham a sílaba porque terminam em /t/ e /d/.',
    minimal_pairs: [
      { a: 'IN-truh-sting', b: 'in-te-res-TING', ipa_a: '/ˈɪntrəstɪŋ/', ipa_b: '✗ quatro sílabas', pt: 'o "e" do meio some' },
      { a: 'bored /bɔːd/', b: 'bore-ed /ˈbɔːrɪd/', ipa_a: 'uma sílaba', ipa_b: '✗ duas', pt: 'o -ed não vira sílaba aqui' },
      { a: 'frus-TRAY-tid', b: 'FRUS-tray-tid', ipa_a: '/frʌˈstreɪtɪd/', ipa_b: '✗', pt: 'a batida vai na segunda' }
    ],
    sentence: "I'm interested but I was bored — the talk was confusing and the day was tiring."
  },

  l1: [
    {
      id: 'L1-im-boring', category: 'morphology',
      pt_trigger: 'Estou entediado.', wrong: "I'm boring.",
      correct_forms: ["I'm bored."],
      why_pt: 'O português não separa as duas formas com a mesma rigidez, e o aprendiz escolhe a que aparece mais nos livros, que é a em -ing. Como a frase resultante é gramatical, ninguém corrige — e o falante passa anos dizendo que é uma pessoa chata.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx5-annoyed', 'LEX-ptx5-annoying']
    },
    {
      id: 'L1-interested-on', category: 'preposition',
      pt_trigger: 'Tenho interesse em música.', wrong: "I'm interested on music.",
      correct_forms: ["I'm interested in music."],
      why_pt: 'O "em" do português mapeia ora para "in", ora para "on", e o aprendiz escolhe pelo som. A colocação é fixa: interested IN, sem exceção.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx5-interested']
    },
    {
      id: 'L1-excited-false-friend', category: 'false_friend',
      pt_trigger: 'Estou animado com a viagem.', wrong: "I'm excited with the trip.",
      correct_forms: ["I'm excited about the trip."],
      why_pt: 'Dois problemas: a preposição fixa é "about", e "excited" não carrega a conotação que "excitado" tem em português — em inglês é entusiasmo comum, inclusive de criança.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-ptx5-excited']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual descreve uma PESSOA?', options: ['boring', 'confusing', 'tiring', 'frustrated'], answer: 'frustrated', why: 'Só ela termina em -ed. As outras três descrevem o que causa o sentimento.' },
    { prompt: 'Qual frase diz algo NEGATIVO sobre quem fala?', options: ["I'm bored.", "I'm boring.", "I'm tired.", "I'm confused."], answer: "I'm boring.", why: 'Afirma que a pessoa é chata, não que está entediada.' },
    { prompt: 'Qual preposição vai com "interested"?', options: ['in', 'on', 'about', 'for'], answer: 'in', why: 'A colocação é fixa: interested IN. "About" vai com excited e worried.' }
  ],

  sorting: {
    title: 'Descreve quem sente ou o que causa?',
    bins: [
      { key: 'person', label: 'A pessoa (-ed)' },
      { key: 'cause', label: 'A causa (-ing)' }
    ],
    tokens: [
      { text: 'annoyed', bin: 'person', lexId: 'LEX-ptx5-annoyed' },
      { text: 'interested', bin: 'person', lexId: 'LEX-ptx5-interested' },
      { text: 'confused', bin: 'person', lexId: 'LEX-ptx5-confused' },
      { text: 'tired', bin: 'person', lexId: 'LEX-ptx5-tired' },
      { text: 'worried', bin: 'person', lexId: 'LEX-ptx5-worriedabout' },
      { text: 'surprised', bin: 'person', lexId: 'LEX-ptx5-surprised' },
      { text: 'annoying', bin: 'cause', lexId: 'LEX-ptx5-annoying' },
      { text: 'interesting', bin: 'cause', lexId: 'LEX-ptx5-interesting' },
      { text: 'confusing', bin: 'cause', lexId: 'LEX-ptx5-confusing' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Ninguém te avisou da mudança de horário. Diga como VOCÊ ficou.', must_use: 'LEX-ptx5-annoyed', models: ['I was annoyed that nobody told me.', 'Honestly, I was quite annoyed.'] },
    { scaffold: 'high', situation_pt: 'Agora diga como era a SITUAÇÃO, não você.', must_use: 'LEX-ptx5-annoying', models: ['That noise is really annoying.', 'It was an annoying situation.'] },
    { scaffold: 'mid', situation_pt: 'Um colega explicou algo e você não acompanhou. Peça ajuda sem culpá-lo.', must_use: 'LEX-ptx5-confused', models: ["Sorry, I'm a bit confused — could you explain again?", "I'm confused about the second part."] },
    { scaffold: 'mid', situation_pt: 'Diga em que assunto você tem interesse, com a preposição certa.', must_use: 'LEX-ptx5-interested', models: ["I'm interested in data privacy.", "I'm really interested in learning more about it."] },
    { scaffold: 'low', situation_pt: 'Conte sobre um evento a que você foi: como era o evento e como você ficou. Use as duas formas na mesma resposta.', must_use: 'LEX-ptx5-interesting', models: ['The first talk was interesting, but the rest was boring — I was tired by the end.', 'It was a confusing programme, so everyone was confused, but one session was genuinely interesting.'] },
    { scaffold: 'low', situation_pt: 'Você vai viajar semana que vem. Diga como se sente, com a preposição certa.', must_use: 'LEX-ptx5-excited', models: ["I'm really excited about the trip next week.", "I'm excited about it, but also a bit worried about the flight."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "The speakers were boring, so I was bored. The programme was confusing and everyone looked confused. But one talk was genuinely interesting — I'm interested in data privacy, so I was surprised. It was a tiring day and I'm tired, but I'm excited about the next one.",
    translation_pt: 'Os palestrantes eram chatos, então eu fiquei entediado. A programação era confusa e todo mundo parecia confuso. Mas uma palestra foi genuinamente interessante — tenho interesse em privacidade de dados, então fiquei surpreso. Foi um dia cansativo e estou cansado, mas estou animado com o próximo.',
    tips_pt: 'Cada frase põe as duas formas lado a lado de propósito: boring/bored, confusing/confused, tiring/tired. Repita até o par soar como uma unidade, e cuide de "interesting" em três sílabas: IN-truh-sting.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva sobre um curso, evento ou filme recente: como era a coisa em si e como você se sentiu. Use pelo menos três pares -ed/-ing, sempre com a forma certa para cada lado.',
    prompt_en: 'Write about a recent course, event or film: what it was like, and how you felt.',
    goal: 'Três pares corretos, sem nenhum "I am boring".',
    min_length: 60,
    required_items: ['LEX-ptx5-annoyed', 'LEX-ptx5-interesting', 'LEX-ptx5-confused', 'LEX-ptx5-excited'],
    model_answers: [
      "I went to a two-day conference last week and it was a mixed experience. The first morning was boring — three speakers read their slides out loud and I was bored within twenty minutes. The schedule was confusing too, so half the room looked confused about which session was where.\n\nBut the afternoon was genuinely interesting. A woman spoke about data privacy and I was surprised by how much I already use without thinking. I'm interested in that area now, and I'm excited about the follow-up workshop in March. It was a tiring two days, and I'm still tired, but worth it."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores reagem a tudo com adjetivos deste grupo — "that\'s fascinating", "I was surprised" — em uso natural e com transcrição para conferir a forma escolhida.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: participial adjectives', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Trata exatamente o ponto gramatical deste módulo, com transcrição — bom reforço depois da prática.'
    },
    {
      title: 'Youglish — busque "I was bored" e "it was boring"', provider: 'youglish', media: 'video', role: 'shadowing',
      url: 'https://youglish.com/',
      level: 'A2–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Ouvir falantes reais alternando as duas formas em contexto fixa o par melhor que a regra. Repita cada ocorrência imediatamente.'
    }
  ]
});
