/* EMO-A2-01 · Basic Feelings and Moods (A2) */
Content.register({
  id: 'EMO-A2-01',
  minutes: 16, difficulty: 2,

  objectives: [
    { en: 'I can describe how I feel with more than four adjectives.', pt: 'Consigo descrever como me sinto com mais de quatro adjetivos.', skill: 'speaking_production' },
    { en: 'I can use -ed and -ing adjectives correctly.', pt: 'Consigo usar adjetivos em -ed e -ing corretamente.', skill: 'writing' },
    { en: 'I can ask someone how they are feeling and respond.', pt: 'Consigo perguntar como alguém está e responder.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Qual destas frases você já falou ou escreveu em inglês?',
    prompt_en: 'Which of these have you said in English?',
    options: ["I'm boring", "I'm bored", 'Ambas', 'Nenhuma']
  },

  audio: {
    accent: 'AmE', wpm: 130,
    lines: [
      { speaker: 'Rita', text: 'You look exhausted. Long day?' },
      { speaker: 'You', text: "Yeah. I'm completely worn out. And a bit stressed, honestly.", me: true },
      { speaker: 'Rita', text: 'What\'s going on?' },
      { speaker: 'You', text: "The project's behind schedule. I'm not worried exactly — more frustrated.", me: true },
      { speaker: 'Rita', text: 'That makes sense. It\'s frustrating when you can\'t control the timeline.' },
      { speaker: 'You', text: "Exactly. Anyway, how are you doing? You seem cheerful.", me: true },
      { speaker: 'Rita', text: 'I am, actually. I got some good news this morning. I\'m still a bit shocked.' },
      { speaker: 'You', text: "Good shocked or bad shocked?", me: true },
      { speaker: 'Rita', text: 'Good! I got the job.' },
      { speaker: 'You', text: "That's amazing! I'm so pleased for you.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Four words are not enough', coverage: 95,
    body: [
      'Most learners describe their entire emotional life with four words: happy, sad, angry, nervous. This is not a vocabulary problem in the usual sense — they know more words. They just cannot reach them fast enough, so the same four keep coming out.',
      'The cost is that everything sounds the same. "I\'m sad" covers disappointment, homesickness, grief and mild boredom. In English those are four different situations with four different responses, and the listener cannot tell which one you mean.',
      'Start with the ones that appear in almost every conversation about work and life: [[worn out]] (very tired), [[stressed]], [[frustrated]] (blocked, not angry), [[relieved]] (the pressure has gone), [[pleased]] (quietly happy) and [[looking forward to]] something.',
      'Then there is the trap that never goes away. English adjectives come in pairs: -ed for how you feel, -ing for what causes it. If a film is [[boring]], you are [[bored]]. Say "I\'m boring" and you have told the room you are a dull person. Every Brazilian learner makes this mistake at least once, usually in public, usually in a job interview.',
      'The rule is one sentence long: -ed describes the person, -ing describes the thing.'
    ],
    glossary: [
      { word: 'homesickness', en: 'the sad feeling of missing your home', pt: 'saudade de casa' },
      { word: 'dull', en: 'not interesting', pt: 'sem graça, monótono' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main argument?',
      options: [
        { text: 'Learners know more emotion words than they can retrieve quickly.', correct: true },
        { text: 'Learners do not study enough vocabulary.', correct: false },
        { text: 'English has too many emotion words.', correct: false }
      ], answer: 'Learners know more words than they can retrieve quickly.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "frustrated" mean here?',
      options: [
        { text: 'Blocked, unable to progress.', correct: true },
        { text: 'Very angry.', correct: false },
        { text: 'Disappointed with someone.', correct: false }
      ], answer: 'Blocked, unable to progress.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the -ed / -ing rule?',
      options: [
        { text: '-ed describes the person, -ing describes the thing.', correct: true },
        { text: '-ed is past, -ing is present.', correct: false },
        { text: '-ed is formal, -ing is informal.', correct: false }
      ], answer: '-ed describes the person, -ing describes the thing.', evidence: '-ed describes the person, -ing describes the thing'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say "usually in public, usually in a job interview"?',
      options: [
        { text: 'To show the mistake is embarrassing precisely when it costs most.', correct: true },
        { text: 'Because interviews are the only place it happens.', correct: false },
        { text: 'To criticise job interviews.', correct: false }
      ], answer: 'To show the mistake is embarrassing precisely when it costs most.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks the -ed/-ing mistake is rare.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'Every Brazilian learner makes this mistake at least once.'
    }
  ],

  items: [
    {
      id: 'LEX-emo-wornout', form: 'worn out', type: 'chunk', ipa: '/ˌwɔːn ˈaʊt/',
      meaning_en: 'Extremely tired, with no energy left.', meaning_pt: 'esgotado, acabado',
      register: 'informal', freq: 'high',
      usage_note: 'Mais forte que "tired". Sinônimos úteis: "exhausted", "shattered" (britânico), "drained".',
      examples: [
        { en: "I'm completely worn out.", pt: 'Estou completamente esgotado.' },
        { en: 'She looked worn out after the trip.', pt: 'Ela parecia acabada depois da viagem.' }
      ],
      collocation: { a: 'completely', b: 'worn out' }
    },
    {
      id: 'LEX-emo-stressed', form: 'stressed', type: 'single_word', ipa: '/strest/',
      meaning_en: 'Under pressure and anxious about it.', meaning_pt: 'estressado (no sentido de sob pressão)',
      register: 'informal', freq: 'high',
      usage_note: 'Em inglês, "stressed" é sobre pressão e ansiedade, não sobre irritação. "Estressado" em português muitas vezes quer dizer "irritado" — nesse caso use "annoyed".',
      common_errors: ['I am stress', 'I have stress'],
      examples: [
        { en: "I'm a bit stressed about the deadline.", pt: 'Estou um pouco pressionado por causa do prazo.' },
        { en: "She's really stressed at the moment.", pt: 'Ela está bem sobrecarregada no momento.' }
      ]
    },
    {
      id: 'LEX-emo-frustrated', form: 'frustrated', type: 'single_word', ipa: '/frʌˈstreɪtɪd/',
      meaning_en: 'Annoyed because you cannot make progress.', meaning_pt: 'frustrado (bloqueado)',
      register: 'neutral', freq: 'high',
      usage_note: 'Não é raiva contra alguém — é a sensação de estar travado. Muito usado no trabalho, e mais seguro que "angry" numa reunião.',
      examples: [
        { en: "I'm not worried exactly — more frustrated.", pt: 'Não estou exatamente preocupado — mais frustrado.' },
        { en: "It's frustrating when nobody replies.", pt: 'É frustrante quando ninguém responde.' }
      ]
    },
    {
      id: 'LEX-emo-relieved', form: 'relieved', type: 'single_word', ipa: '/rɪˈliːvd/',
      meaning_en: 'Happy because something worrying has ended.', meaning_pt: 'aliviado',
      register: 'neutral', freq: 'high',
      usage_note: 'Só faz sentido depois de uma preocupação. Não é o mesmo que "happy" — carrega a memória do medo anterior.',
      examples: [
        { en: "I'm so relieved it's over.", pt: 'Estou tão aliviado que acabou.' },
        { en: 'She was relieved to hear the news.', pt: 'Ela ficou aliviada ao saber da notícia.' }
      ]
    },
    {
      id: 'LEX-emo-pleased', form: 'pleased', type: 'single_word', ipa: '/pliːzd/',
      meaning_en: 'Quietly happy and satisfied.', meaning_pt: 'satisfeito, contente',
      register: 'neutral', freq: 'high',
      usage_note: 'Mais contido que "happy" e por isso mais usado no trabalho. "I\'m pleased for you" é o jeito padrão de se alegrar por outra pessoa.',
      examples: [
        { en: "I'm so pleased for you.", pt: 'Fico muito feliz por você.' },
        { en: "I'm pleased with how it turned out.", pt: 'Estou satisfeito com o resultado.' }
      ],
      collocation: { a: 'pleased', b: 'for you' }
    },
    {
      id: 'LEX-emo-lookingforwardto', form: 'looking forward to', type: 'chunk', ipa: '/ˈlʊkɪŋ ˈfɔːwəd tuː/',
      meaning_en: 'Feel happy anticipation about something coming.',
      meaning_pt: 'estar ansioso por (no bom sentido)', register: 'neutral', freq: 'high',
      pattern: "I'm looking forward to + [SUBSTANTIVO / VERBO -ING]",
      usage_note: 'Armadilha: depois de "to" vem -ing, não infinitivo. É "looking forward to seeing you", nunca "to see you".',
      common_errors: ['I look forward to see you', "I'm looking forward to meet you"],
      examples: [
        { en: "I'm looking forward to the weekend.", pt: 'Estou ansioso pelo fim de semana.' },
        { en: "I'm looking forward to meeting your team.", pt: 'Estou ansioso para conhecer seu time.' }
      ]
    },
    {
      id: 'LEX-emo-bored', form: 'bored', type: 'single_word', ipa: '/bɔːd/',
      meaning_en: 'Feeling that nothing is interesting right now.', meaning_pt: 'entediado',
      register: 'neutral', freq: 'high',
      usage_note: 'Descreve VOCÊ. "I\'m bored" = estou entediado.',
      common_errors: ["I'm boring (significa: eu sou uma pessoa chata)"],
      accept: ['bored'],
      examples: [
        { en: "I'm bored — let's do something.", pt: 'Estou entediado — vamos fazer alguma coisa.' },
        { en: 'The students looked bored.', pt: 'Os alunos pareciam entediados.' }
      ]
    },
    {
      id: 'LEX-emo-boring', form: 'boring', type: 'single_word', ipa: '/ˈbɔːrɪŋ/',
      meaning_en: 'Causing boredom — describes the thing, not the person feeling it.',
      meaning_pt: 'chato, entediante', register: 'neutral', freq: 'high',
      usage_note: 'Descreve A COISA. "The meeting was boring". Aplicado a pessoa, significa que a pessoa é sem graça.',
      accept: ['boring'],
      examples: [
        { en: 'The meeting was really boring.', pt: 'A reunião foi bem chata.' },
        { en: "It's a boring film, honestly.", pt: 'É um filme chato, sinceramente.' }
      ]
    },
    {
      id: 'LEX-emo-howareyoudoing', form: 'How are you doing?', type: 'chunk', ipa: '/ˌhaʊ ə juː ˈduːɪŋ/',
      meaning_en: 'Ask how someone is — slightly warmer than "How are you?"',
      meaning_pt: 'Como você está?', register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Quando dito devagar e com ênfase em "you", vira pergunta genuína sobre o bem-estar da pessoa — não é mais só saudação.',
      examples: [
        { en: 'How are you doing? You seem cheerful.', pt: 'Como você está? Parece animada.' },
        { en: "So how are you doing, really?", pt: 'E aí, como você está de verdade?' }
      ]
    },
    {
      id: 'LEX-emo-thatmakessense', form: 'That makes sense', type: 'chunk', ipa: '/ðæt ˈmeɪks ˈsens/',
      meaning_en: 'Show you understand and accept what was said.',
      meaning_pt: 'Faz sentido.', register: 'neutral', freq: 'high', functions: ['agreeing'],
      usage_note: 'Um dos chunks mais úteis do inglês corporativo e social: valida a outra pessoa sem concordar totalmente.',
      common_errors: ['That makes sence', 'It makes sense (correto, mas "that" é mais comum como reação)'],
      examples: [
        { en: 'That makes sense. I\'d feel the same.', pt: 'Faz sentido. Eu me sentiria igual.' },
        { en: "Ah, that makes sense now.", pt: 'Ah, agora faz sentido.' }
      ],
      collocation: { a: 'make', b: 'sense' }
    }
  ],

  recycled: ['LEX-rel-iknowthefeeling', 'LEX-rel-goodthanks', 'LEX-fun2-abit', 'LEX-a1-thatsoundstough'],

  grammar: {
    id: 'GRM-ed-ing-adjectives',
    name_pt: 'Adjetivos -ed e -ing: quem sente e o que causa',
    noticing: [
      "I'm [[frustrated]].",
      "It's [[frustrating]] when you can't control the timeline.",
      "I'm still a bit [[shocked]].",
      "The meeting was [[boring]]."
    ],
    question: 'Duas dessas descrevem uma pessoa e duas descrevem uma situação. Olhando só o final da palavra, dá para saber qual é qual?',
    rule_pt: 'Adjetivos derivados de verbos de emoção vêm em pares. A forma em -ed descreve quem SENTE: I\'m bored, tired, interested, surprised. A forma em -ing descreve o que CAUSA o sentimento: a boring film, tiring work, an interesting book, surprising news. Se você trocar, o sentido muda completamente e às vezes de forma embaraçosa: "I\'m boring" significa que você é uma pessoa sem graça. Teste rápido: se o sujeito é gente que sente, use -ed; se é coisa ou situação, use -ing.',
    practice: [
      { stem: "The film was really ___.", answer: 'boring', pt: 'O filme foi bem chato.' },
      { stem: "I'm ___ — there's nothing to do.", answer: 'bored', pt: 'Estou entediado — não tem nada para fazer.' },
      { stem: "That's ___ news! Congratulations!", answer: 'exciting', alts: ['great', 'amazing'], pt: 'Que notícia empolgante!' },
      { stem: "I'm really ___ about the trip.", answer: 'excited', pt: 'Estou muito animado com a viagem.' }
    ]
  },

  pronunciation: {
    focus: 'A terminação -ed: três sons, uma grafia',
    tip_pt: 'Depois de som surdo (/p, k, s, ʃ, tʃ, f/) o -ed sai /t/. Depois de som sonoro ou vogal, sai /d/. Só depois de /t/ ou /d/ é que vira a sílaba /ɪd/. Brasileiros pronunciam tudo como /ɪd/ e acrescentam uma sílaba que não existe.',
    minimal_pairs: [
      { a: 'stressed /strest/', b: 'stress-ed /ˈstresɪd/', ipa_a: '1 sílaba', ipa_b: '2 sílabas (errado)', pt: 'termina em /s/ → o -ed vira /t/' },
      { a: 'relieved /rɪˈliːvd/', b: 'reliev-ed /rɪˈliːvɪd/', ipa_a: '2 sílabas', ipa_b: '3 sílabas (errado)', pt: 'termina em /v/ → o -ed vira /d/' },
      { a: 'excited /ɪkˈsaɪtɪd/', b: 'excite-d /ɪkˈsaɪtd/', ipa_a: '3 sílabas ✔', ipa_b: '—', pt: 'termina em /t/ → aí sim vira /ɪd/' }
    ],
    sentence: "I was stressed and worn out, but now I'm relieved and pleased."
  },

  l1: [
    {
      id: 'L1-bored-boring', category: 'morphology',
      pt_trigger: 'Estou entediado.', wrong: "I'm boring.",
      correct_forms: ["I'm bored."],
      why_pt: 'O português usa "entediado/entediante" com terminações claramente distintas; em inglês a distinção é -ed/-ing e o aluno escolhe a que "soa" mais parecida. O resultado é dizer que você é uma pessoa sem graça.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-emo-bored', 'LEX-emo-boring']
    },
    {
      id: 'L1-looking-forward-to-see', category: 'morphology',
      pt_trigger: 'Estou ansioso para te ver.', wrong: "I'm looking forward to see you.",
      correct_forms: ["I'm looking forward to seeing you."],
      why_pt: 'Aqui "to" é preposição, não infinitivo. Depois de preposição, o verbo em inglês vai em -ing. O português usa "para ver" e induz o infinitivo.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-emo-lookingforwardto']
    },
    {
      id: 'L1-stressed-angry', category: 'false_friend',
      pt_trigger: 'Fiquei estressado com ele (= irritado).', wrong: 'I got stressed with him.',
      correct_forms: ['I got annoyed with him.', 'I got irritated with him.'],
      why_pt: 'Em português "estressado" virou sinônimo de irritado. Em inglês "stressed" é só pressão e ansiedade — nunca raiva dirigida a alguém.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-emo-stressed']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual descreve a COISA, não a pessoa?', options: ['bored', 'tired', 'frustrating', 'relieved'], answer: 'frustrating', why: 'Terminação -ing = causa do sentimento. As outras três descrevem quem sente.' },
    { prompt: 'Qual não é sinônimo de "muito cansado"?', options: ['worn out', 'exhausted', 'drained', 'relieved'], answer: 'relieved', why: '"Relieved" é aliviado — sensação de peso que saiu, não de cansaço.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você trabalhou 12 horas. Descreva seu estado com algo mais forte que "tired".', must_use: 'LEX-emo-wornout', models: ["I'm completely worn out.", "I'm worn out — I've been working since seven."] },
    { scaffold: 'high', situation_pt: 'Um amigo passou num concurso. Diga que você está feliz por ele.', must_use: 'LEX-emo-pleased', models: ["I'm so pleased for you!", "That's amazing — I'm really pleased for you."] },
    { scaffold: 'mid', situation_pt: 'O projeto está travado por causa de outra equipe. Descreva o sentimento sem parecer que está com raiva de alguém.', must_use: 'LEX-emo-frustrated', models: ["I'm not angry, just frustrated.", "It's frustrating — we can't move forward until they reply."] },
    { scaffold: 'mid', situation_pt: 'Você vai encontrar um cliente novo na semana que vem. Diga que está ansioso — atenção ao verbo depois de "to".', must_use: 'LEX-emo-lookingforwardto', models: ["I'm looking forward to meeting them.", "I'm really looking forward to working with you."] },
    { scaffold: 'low', situation_pt: 'Descreva a sua semana em três frases usando três emoções diferentes — e nenhuma delas pode ser happy, sad, angry ou nervous.', must_use: 'LEX-emo-relieved', models: ["It was a stressful week, but the deadline moved, so I'm relieved. I'm still a bit worn out, honestly. I'm looking forward to the weekend.", "I was frustrated on Monday, exhausted by Wednesday, and relieved when Friday came."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "You look exhausted. Long day? Yeah, I'm completely worn out. And a bit stressed, honestly. I'm not worried exactly — more frustrated. That makes sense. How are you doing? I'm so pleased for you.",
    translation_pt: 'Você parece exausto. Dia longo? É, estou completamente acabado. E um pouco pressionado, sinceramente. Não estou exatamente preocupado — mais frustrado. Faz sentido. E você, como está? Fico muito feliz por você.',
    tips_pt: 'Preste atenção ao -ed final: "stressed" sai /strest/, uma sílaba. Se sair "stress-ed", você acrescentou uma sílaba que não existe.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva 70 palavras contando como foi a sua semana, usando pelo menos quatro adjetivos de emoção diferentes. Regra: nenhum deles pode ser happy, sad, angry ou nervous.',
    prompt_en: 'Write about your week using at least four different emotion adjectives.',
    goal: 'Um texto em que dá para perceber a variação do seu humor ao longo da semana.',
    min_length: 70,
    required_items: ['LEX-emo-wornout', 'LEX-emo-frustrated', 'LEX-emo-relieved'],
    model_answers: [
      "It was a long week. On Monday I was already stressed, because the deadline moved and nobody told me. By Wednesday I was frustrated — I couldn't do anything until the client replied. When the reply finally came on Thursday, I was so relieved. Now I'm just completely worn out, but pleased with how it turned out. I'm really looking forward to the weekend.",
      "Honestly, a bit of everything. I was excited on Monday because we started a new project, then frustrated on Tuesday when the tools broke. I'm worn out today, but relieved that it's Friday. I'm looking forward to doing absolutely nothing."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: talking about feelings', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Conversas naturais sobre estado emocional, com transcrição. É o campo lexical exato do módulo, em contexto novo e um degrau acima.'
    },
    {
      title: 'VOA — Everyday Grammar: -ed and -ing adjectives', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Ataca diretamente a armadilha bored/boring com muitos exemplos. Vale ouvir mais de uma vez ao longo das próximas semanas.'
    },
    {
      title: 'Ted Lasso — qualquer episódio (como os personagens falam do que sentem)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Ted_Lasso',
      level: 'A2–B1', duration: '30 min', accent: 'AmE', transcript: false,
      why_pt: 'Diálogos calorosos e claros sobre sentimentos, dicção fácil de acompanhar. Um dos shows mais recomendados por professores de inglês para este exato tema. Legendas em inglês.'
    },
    {
      title: 'VOA — -ed and -ing adjectives (mesma lição, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único, transcrição exata — repita até a diferença bored/boring sair automática na fala, não só na escrita.'
    }
  ]
});
