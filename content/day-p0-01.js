/* DAY-P0-01 · Survival English: Your First 20 Phrases (Pre-A1) */
Content.register({
  id: 'DAY-P0-01',
  minutes: 12, difficulty: 1,

  objectives: [
    { en: 'I can greet someone and say who I am.', pt: 'Consigo cumprimentar alguém e dizer quem eu sou.', skill: 'speaking_interaction' },
    { en: 'I can ask someone to repeat or speak more slowly.', pt: 'Consigo pedir para repetirem ou falarem mais devagar.', skill: 'speaking_interaction' },
    { en: 'I can say I don\'t understand without freezing.', pt: 'Consigo dizer que não entendi sem travar.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Antes de começar: quantas frases inteiras em inglês você conseguiria dizer agora, sem pensar?',
    prompt_en: 'How many full English phrases can you say right now, without thinking?',
    options: ['Nenhuma', 'Uma ou duas', 'Umas cinco', 'Mais de dez']
  },

  audio: {
    accent: 'AmE', wpm: 95,
    lines: [
      { speaker: 'Sam', text: 'Hi! Sorry, do you speak English?' },
      { speaker: 'You', text: 'A little. Sorry, could you say that again?', me: true },
      { speaker: 'Sam', text: 'Of course. Do you speak English?' },
      { speaker: 'You', text: 'Yes, a little. Could you speak more slowly, please?', me: true },
      { speaker: 'Sam', text: 'Sure. My name is Sam. What\'s your name?' },
      { speaker: 'You', text: 'I\'m André. Nice to meet you.', me: true },
      { speaker: 'Sam', text: 'Nice to meet you too. Where are you from?' },
      { speaker: 'You', text: 'I\'m from Brazil. Sorry, I don\'t understand. Can you repeat that?', me: true },
      { speaker: 'Sam', text: 'No problem. Where are you from?' },
      { speaker: 'You', text: 'Ah — from Brazil! Thank you very much.', me: true }
    ]
  },

  text: {
    genre: 'dialogue', title: 'Your first conversation', coverage: 100,
    body: [
      'This is the first thing to know: you do not need a big vocabulary to survive a conversation. You need about twenty phrases.',
      'When you don\'t understand, you don\'t stop. You say [[Sorry, I don\'t understand]]. When someone talks too fast, you say [[Could you speak more slowly, please?]]. When you miss a word, you say [[Could you say that again?]].',
      'These phrases buy you time. Time is what you need. With time, your brain finds the words.'
    ],
    translation_pt: 'A primeira coisa a saber é: você não precisa de um vocabulário grande para sobreviver a uma conversa. Você precisa de umas vinte frases. Quando não entender, você não para — você diz "Sorry, I don\'t understand". Quando falarem rápido demais, você diz "Could you speak more slowly, please?". Quando perder uma palavra, você diz "Could you say that again?". Essas frases compram tempo. Tempo é o que você precisa. Com tempo, seu cérebro acha as palavras.',
    glossary: [
      { word: 'survive', en: 'to get through a difficult situation', pt: 'sobreviver, se virar' },
      { word: 'buy you time', en: 'give you a few seconds to think', pt: 'ganhar tempo' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main idea of the text?',
      options: [
        { text: 'You need thousands of words before you can talk.', correct: false, feedback: 'É o contrário do que o texto diz.' },
        { text: 'A small set of phrases is enough to keep a conversation alive.', correct: true, feedback: 'Exato — o objetivo é não travar, não é ser perfeito.' },
        { text: 'You should never ask people to repeat.', correct: false, feedback: 'Pedir repetição é justamente a estratégia central.' }
      ],
      answer: 'A small set of phrases is enough.', evidence: 'You need about twenty phrases.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What do you say when someone talks too fast?',
      options: [
        { text: 'Could you speak more slowly, please?', correct: true },
        { text: 'Sorry, I don\'t understand.', correct: false, feedback: 'Essa é para quando você não entendeu — não para a velocidade.' },
        { text: 'Nice to meet you.', correct: false }
      ],
      answer: 'Could you speak more slowly, please?'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text suggests that stopping the conversation is a good strategy.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true, feedback: 'O texto diz: "you don\'t stop".' }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'When you don\'t understand, you don\'t stop.'
    }
  ],

  items: [
    {
      id: 'LEX-p0-nicetomeet', form: 'Nice to meet you', type: 'chunk', ipa: '/naɪs tə ˈmiːt juː/',
      meaning_en: 'A polite thing to say when you meet someone for the first time.',
      meaning_pt: 'Prazer em conhecer você.', register: 'neutral', freq: 'high', functions: ['greeting'],
      usage_note: 'Só na primeira vez que você encontra a pessoa. Da segunda em diante: "Good to see you".',
      examples: [
        { en: 'Nice to meet you. I\'m André.', pt: 'Prazer. Eu sou o André.' },
        { en: 'Nice to meet you too.', pt: 'Prazer em conhecer você também.' }
      ],
      source: 'Fórmula de saudação de altíssima frequência; dicionários de aprendizes.'
    },
    {
      id: 'LEX-p0-dontunderstand', form: "Sorry, I don't understand", type: 'chunk', ipa: '/ˈsɒri aɪ dəʊnt ˌʌndəˈstænd/',
      meaning_en: 'Say this when you did not follow what the other person said.',
      meaning_pt: 'Desculpa, eu não entendi.', register: 'neutral', freq: 'high', functions: ['clarifying'],
      usage_note: 'Comece com "Sorry" — sem ele soa seco em inglês. E use o presente, não o passado.',
      common_errors: ["I don't understanded", 'I not understand'],
      examples: [
        { en: "Sorry, I don't understand. Could you explain?", pt: 'Desculpa, não entendi. Pode explicar?' },
        { en: "Sorry, I don't understand that word.", pt: 'Desculpa, não entendi essa palavra.' }
      ]
    },
    {
      id: 'LEX-p0-sayagain', form: 'Could you say that again?', type: 'chunk', ipa: '/kʊd juː seɪ ðæt əˈɡen/',
      meaning_en: 'A polite way to ask someone to repeat.',
      meaning_pt: 'Você pode repetir?', register: 'neutral', freq: 'high', functions: ['clarifying'],
      pattern: 'Could you + [VERBO BASE] + ?',
      usage_note: '"Repeat, please" existe mas soa a comando. "Could you..." é o padrão educado.',
      common_errors: ['Can you repeat, please?', 'Repeat please'],
      examples: [
        { en: 'Sorry, could you say that again?', pt: 'Desculpa, pode repetir?' },
        { en: 'Could you say that again, more slowly?', pt: 'Pode repetir, mais devagar?' }
      ]
    },
    {
      id: 'LEX-p0-slowly', form: 'Could you speak more slowly, please?', type: 'chunk', ipa: '/kʊd juː spiːk mɔː ˈsləʊli/',
      meaning_en: 'Ask someone to reduce their speaking speed.',
      meaning_pt: 'Você pode falar mais devagar, por favor?', register: 'neutral', freq: 'high', functions: ['clarifying'],
      usage_note: 'Em inglês é "slowly" (advérbio), não "slow", nesse pedido.',
      common_errors: ['Speak more slow', 'Can you talk slow?'],
      examples: [
        { en: 'Could you speak more slowly, please? My English is not very good.', pt: 'Pode falar mais devagar? Meu inglês não é muito bom.' }
      ]
    },
    {
      id: 'LEX-p0-alittle', form: 'a little', type: 'chunk', ipa: '/ə ˈlɪtl/',
      meaning_en: 'A small amount — a very useful, modest answer.',
      meaning_pt: 'um pouco', register: 'neutral', freq: 'high',
      pattern: '[RESPOSTA] + a little',
      usage_note: 'Resposta perfeita para "Do you speak English?". Nunca diga só "No" — corta a conversa.',
      examples: [
        { en: 'I speak a little English.', pt: 'Eu falo um pouco de inglês.' },
        { en: 'Yes, a little.', pt: 'Sim, um pouco.' }
      ]
    },
    {
      id: 'LEX-p0-whatsyourname', form: "What's your name?", type: 'chunk', ipa: '/wɒts jɔː ˈneɪm/',
      meaning_en: 'Ask someone their name.',
      meaning_pt: 'Qual é o seu nome?', register: 'neutral', freq: 'high',
      common_errors: ['What is your name? (correto, mas formal demais em fala)', 'How is your name?'],
      usage_note: 'Em português perguntamos "como", em inglês é sempre "what".',
      examples: [
        { en: "Hi, what's your name?", pt: 'Oi, qual é o seu nome?' },
        { en: "I'm Sam. What's your name?", pt: 'Eu sou o Sam. Qual é o seu nome?' }
      ]
    },
    {
      id: 'LEX-p0-imfrom', form: "I'm from", type: 'chunk', ipa: '/aɪm ˈfrɒm/',
      meaning_en: 'Say your country or city of origin.',
      meaning_pt: 'Eu sou de…', register: 'neutral', freq: 'high',
      pattern: "I'm from + [PAÍS / CIDADE]",
      common_errors: ['I from Brazil', 'I am of Brazil'],
      usage_note: 'O verbo "to be" é obrigatório. Em português a gente omite o sujeito; em inglês, nunca.',
      examples: [
        { en: "I'm from Brazil.", pt: 'Eu sou do Brasil.' },
        { en: "I'm from São Paulo, in Brazil.", pt: 'Eu sou de São Paulo, no Brasil.' }
      ]
    },
    {
      id: 'LEX-p0-thankyou', form: 'Thank you very much', type: 'chunk', ipa: '/ˈθæŋk juː ˈveri ˈmʌtʃ/',
      meaning_en: 'A stronger, warmer thank you.',
      meaning_pt: 'Muito obrigado(a).', register: 'neutral', freq: 'high', functions: ['thanking'],
      usage_note: 'O som inicial é /θ/ — a língua entre os dentes. "Tank you" e "Fank you" são outras palavras.',
      examples: [
        { en: 'Thank you very much for your help.', pt: 'Muito obrigado pela sua ajuda.' },
        { en: 'Thank you very much. Have a good day.', pt: 'Muito obrigado. Tenha um bom dia.' }
      ]
    },
    {
      id: 'LEX-p0-excuseme', form: 'Excuse me', type: 'chunk', ipa: '/ɪkˈskjuːz miː/',
      meaning_en: 'Use it to get attention, or to pass someone.',
      meaning_pt: 'Com licença / desculpe (para chamar atenção).', register: 'neutral', freq: 'high', functions: ['getting_attention'],
      usage_note: '"Excuse me" vem ANTES (chamar atenção, passar). "Sorry" vem DEPOIS (você errou).',
      examples: [
        { en: 'Excuse me, do you speak English?', pt: 'Com licença, você fala inglês?' },
        { en: 'Excuse me, where is the bathroom?', pt: 'Com licença, onde fica o banheiro?' }
      ]
    },
    {
      id: 'LEX-p0-noproblem', form: 'No problem', type: 'chunk', ipa: '/nəʊ ˈprɒbləm/',
      meaning_en: 'A relaxed way to say "that\'s fine" or "you\'re welcome".',
      meaning_pt: 'Sem problema / de nada.', register: 'informal', freq: 'high', functions: ['reassuring'],
      examples: [
        { en: 'No problem. Take your time.', pt: 'Sem problema. Sem pressa.' },
        { en: '— Thank you! — No problem.', pt: '— Obrigado! — De nada.' }
      ]
    }
  ],

  pronunciation: {
    focus: 'O som /θ/ de "thank" — o inglês tem, o português não',
    tip_pt: 'Ponha a ponta da língua LEVEMENTE entre os dentes e sopre. Não vibra. Se sair "tank" ou "fank", a língua está atrás dos dentes — puxe para frente.',
    minimal_pairs: [
      { a: 'thank', b: 'tank', ipa_a: '/θæŋk/', ipa_b: '/tæŋk/', pt: 'agradecer × tanque' },
      { a: 'think', b: 'sink', ipa_a: '/θɪŋk/', ipa_b: '/sɪŋk/', pt: 'pensar × pia' },
      { a: 'three', b: 'free', ipa_a: '/θriː/', ipa_b: '/friː/', pt: 'três × livre' }
    ],
    sentence: 'Thank you very much — I think that\'s three.'
  },

  l1: [
    {
      id: 'L1-repeat-command', category: 'pragmatic',
      pt_trigger: 'Repete, por favor.', wrong: 'Repeat, please.',
      correct_forms: ['Could you say that again?', 'Sorry, could you repeat that?'],
      why_pt: 'Em português o imperativo com "por favor" já é educado. Em inglês, o imperativo direto soa a ordem mesmo com "please". A mitigação vem do "could you".',
      severity: 'sounds_foreign', related: ['LEX-p0-sayagain']
    },
    {
      id: 'L1-name-how', category: 'word_order',
      pt_trigger: 'Como é o seu nome?', wrong: 'How is your name?',
      correct_forms: ["What's your name?"],
      why_pt: 'O português usa "como", o inglês usa "what". Traduzir "como" por "how" aqui produz uma pergunta que ninguém faz.',
      severity: 'sounds_foreign', related: ['LEX-p0-whatsyourname']
    }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém fala com você muito rápido na rua. Peça para falar mais devagar.', must_use: 'LEX-p0-slowly', models: ['Sorry, could you speak more slowly, please?', 'Excuse me, could you speak more slowly?'] },
    { scaffold: 'mid', situation_pt: 'Uma pessoa se apresenta: "Hi, I\'m Sarah." Responda dizendo seu nome e que é um prazer.', must_use: 'LEX-p0-nicetomeet', models: ["Hi Sarah, I'm André. Nice to meet you.", "Nice to meet you, Sarah. I'm André."] },
    { scaffold: 'low', situation_pt: 'Você não entendeu nada do que a pessoa disse. Peça ajuda sem travar.', must_use: 'LEX-p0-dontunderstand', models: ["Sorry, I don't understand. Could you say that again?", "Sorry, I don't understand — could you speak more slowly?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Excuse me, do you speak English? A little. Sorry, could you say that again? Could you speak more slowly, please? My name is André. Nice to meet you. I'm from Brazil. Thank you very much.",
    translation_pt: 'Com licença, você fala inglês? Um pouco. Desculpa, pode repetir? Pode falar mais devagar, por favor? Meu nome é André. Prazer. Eu sou do Brasil. Muito obrigado.',
    tips_pt: 'Não tente pronunciar palavra por palavra. Repita cada frase como um bloco único, junto com o áudio. Se perder, entre de novo na frase seguinte — não pare.'
  },

  resources: [
    {
      title: 'VOA Learning English — Let\'s Learn English Level 1, Lesson 1', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/a/lets-learn-english-lesson-1-welcome/3226371.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Fala deliberadamente lenta, vocabulário controlado e transcrição completa. É o material gratuito mais adequado que existe para o primeiro contato — e é domínio público.'
    },
    {
      title: 'BBC Learning English — Real Easy English', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Contraponto britânico desde o início. Ouvir dois sotaques cedo evita que você fique preso a um só.'
    },
    {
      title: 'Extra English — Episódio 1: "Meet the Gang"', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'Pre-A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Sitcom feita para aprendizes: roteiro simples, personagens se apresentando e se conhecendo — exatamente o vocabulário deste módulo. Disponível de graça no YouTube com legendas em inglês.'
    },
    {
      title: 'VOA Learning English — Level 1 (qualquer lição curta)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '3–5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um único locutor, fala lenta e transcrição exata — o ideal para os primeiros shadowings. Escolha uma lição curta e repita frase por frase.'
    }
  ]
});
