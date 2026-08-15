/* ENT-A1-01 · Free Time and Hobbies (A1) — trilha central, entretenimento
   A ponte entre a plataforma e o input autonomo: falar do que se consome
   e usar a triade play/do/go, que o portugues resolve com um verbo so. */
Content.register({
  id: 'ENT-A1-01',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can say what I do in my free time.', pt: 'Consigo dizer o que faço no meu tempo livre.', skill: 'speaking_production' },
    { en: 'I can choose between play, do and go for an activity.', pt: 'Consigo escolher entre play, do e go para uma atividade.', skill: 'speaking_production' },
    { en: 'I can keep a conversation about interests going.', pt: 'Consigo manter uma conversa sobre interesses.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: '"Eu jogo futebol", "eu faço ioga" e "eu vou nadar" usam três verbos diferentes em inglês. Você sabia?',
    prompt_en: 'Play, do or go — did you know English splits activities into three?',
    options: ['Sabia', 'Não sabia', 'Já ouvi mas confundo', 'Uso sempre "play"']
  },

  audio: {
    accent: 'BrE', wpm: 125,
    lines: [
      { speaker: 'Colleague', text: 'What do you do in your free time?' },
      { speaker: 'You', text: 'I play football on Sundays, and I go running during the week.', me: true },
      { speaker: 'Colleague', text: 'Nice. Are you into anything else?' },
      { speaker: 'You', text: "I'm really into photography at the moment. And I read a lot.", me: true },
      { speaker: 'Colleague', text: 'What kind of books?' },
      { speaker: 'You', text: 'Mostly non-fiction. I used to read novels, but not so much now.', me: true },
      { speaker: 'Colleague', text: 'I do yoga twice a week, that\'s about it for me.' },
      { speaker: 'You', text: "That's more than I manage some weeks. Where do you do it?", me: true },
      { speaker: 'Colleague', text: 'There\'s a place near the office. You should come.' },
      { speaker: 'You', text: "I might, actually. I've never tried it.", me: true },
      { speaker: 'Colleague', text: 'It\'s not as hard as it looks.' },
      { speaker: 'You', text: "Everyone says that. But all right — I'll give it a go.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Play, do, go: the split Portuguese does not make', coverage: 96,
    body: [
      'Portuguese has one flexible verb for most activities: "fazer". You "faz" ioga, "faz" natação, "faz" futebol if you are being casual. English splits the same territory three ways, and the split is not arbitrary — once you see the logic, you almost never have to memorise a list.',
      'Use [[play]] for anything with a ball, an opponent or a set of rules: [[play football]], play tennis, play chess, play cards. If two sides can win, the verb is play. This is also the verb for musical instruments: play the guitar, play the piano.',
      'Use [[do]] for activities without an opponent, often practices or disciplines: [[do yoga]], do exercise, do karate. If nobody is competing against you, do is usually the answer.',
      'Use [[go]] for anything that ends in -ing: [[go running]], go swimming, go shopping, go cycling. This one is almost mechanical — if the activity has an -ing form, it takes go, and the -ing does not change.',
      'Then there is the vocabulary of interest itself, which learners tend to leave at "I like". "[[I\'m into]] photography" is far more common in speech than "I like photography", and it suggests genuine, current enthusiasm. The question form is worth having ready too: "[[Are you into]] anything else?"',
      'Two more chunks make you sound like you have had this conversation before. "[[I used to]] read novels" marks a habit that has stopped — a structure that lets you talk about the past without a full grammar detour. And "[[I\'ll give it a go]]" is how English agrees to try something new, without committing to liking it. That small hedge is very English: enthusiasm is fine, but promising in advance that you will enjoy something sounds slightly {{overconfident}}.'
    ],
    glossary: [
      { word: 'overconfident', en: 'more sure of yourself than the situation justifies', pt: 'confiante demais' }
    ],
    translation_pt: 'O português tem um verbo flexível para a maioria das atividades: "fazer". Você faz ioga, faz natação, faz futebol se estiver sendo informal. O inglês divide o mesmo território em três, e a divisão não é arbitrária — depois que você vê a lógica, quase nunca precisa decorar uma lista. Use "play" para qualquer coisa com bola, adversário ou conjunto de regras: play football, play tennis, play chess, play cards. Se dois lados podem ganhar, o verbo é play. É também o verbo dos instrumentos musicais: play the guitar, play the piano. Use "do" para atividades sem adversário, muitas vezes práticas ou disciplinas: do yoga, do exercise, do karate. Se ninguém está competindo contra você, "do" costuma ser a resposta. Use "go" para qualquer coisa terminada em -ing: go running, go swimming, go shopping, go cycling. Este é quase mecânico — se a atividade tem forma em -ing, leva "go", e o -ing não muda. Depois vem o vocabulário do interesse em si, que os aprendizes tendem a deixar em "I like". "I\'m into photography" é bem mais comum na fala que "I like photography", e sugere entusiasmo genuíno e atual. A forma de pergunta também vale ter pronta: "Are you into anything else?". Mais dois blocos fazem você soar como quem já teve essa conversa antes. "I used to read novels" marca um hábito que parou — uma estrutura que permite falar do passado sem um desvio gramatical inteiro. E "I\'ll give it a go" é como o inglês concorda em experimentar algo novo, sem se comprometer a gostar. Essa pequena reserva é bem inglesa: entusiasmo é bem-vindo, mas prometer de antemão que vai gostar de algo soa um pouco confiante demais.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main point about play, do and go?',
      options: [
        { text: 'They are arbitrary and must be memorised one by one.', correct: false },
        { text: 'The split follows a logic, so you rarely need a list.', correct: true, feedback: 'Isso: competição, disciplina e -ing dão a regra quase inteira.' },
        { text: 'They all mean the same thing.', correct: false }
      ], answer: 'The split follows a logic, so you rarely need a list.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which verb goes with activities ending in -ing?',
      options: [
        { text: 'go', correct: true },
        { text: 'do', correct: false },
        { text: 'play', correct: false }
      ], answer: 'go', evidence: 'Use go for anything that ends in -ing'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "I used to read novels" tell you?',
      options: [
        { text: 'It was a habit that has stopped.', correct: true },
        { text: 'It is a current habit.', correct: false },
        { text: 'It is something you plan to start.', correct: false }
      ], answer: 'It was a habit that has stopped.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say "I\'ll give it a go" is very English?',
      options: [
        { text: 'Because promising in advance that you will enjoy something sounds overconfident.', correct: true },
        { text: 'Because English speakers dislike new activities.', correct: false },
        { text: 'Because it is a formal expression.', correct: false }
      ], answer: 'Because promising in advance that you will enjoy something sounds overconfident.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says "I like photography" is wrong.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'far more common in speech — não diz que "I like" é errado'
    }
  ],

  items: [
    {
      id: 'LEX-ent1-playfootball', form: 'play football', type: 'collocation',
      pattern: 'play + [ESPORTE COM ADVERSÁRIO / INSTRUMENTO]',
      ipa: '/ˈpleɪ ˈfʊtbɔːl/',
      meaning_en: 'Take part in a sport or game with rules.', meaning_pt: 'jogar futebol',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: '"Play" para o que tem bola, adversário ou regras — e para instrumentos musicais. Sem artigo com esportes (play football), com artigo em instrumentos (play the guitar).',
      common_errors: ['do football', 'play the football'],
      examples: [
        { en: 'I play football on Sundays.', pt: 'Jogo futebol aos domingos.' },
        { en: 'She plays the guitar really well.', pt: 'Ela toca violão muito bem.' }
      ],
      collocation: { a: 'play', b: 'football' }
    },
    {
      id: 'LEX-ent1-doyoga', form: 'do yoga', type: 'collocation', pattern: 'do + [ATIVIDADE SEM ADVERSÁRIO]',
      ipa: '/ˈduː ˈjəʊɡə/',
      meaning_en: 'Practise an activity without an opponent.', meaning_pt: 'fazer ioga',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: '"Do" para prática ou disciplina sem competição: do yoga, do exercise, do karate, do the washing-up. Sem artigo.',
      common_errors: ['make yoga', 'practice yoga (menos natural na fala)'],
      examples: [
        { en: 'I do yoga twice a week.', pt: 'Faço ioga duas vezes por semana.' },
        { en: 'He does exercise every morning.', pt: 'Ele faz exercício toda manhã.' }
      ],
      collocation: { a: 'do', b: 'yoga' }
    },
    {
      id: 'LEX-ent1-gorunning', form: 'go running', type: 'collocation', pattern: 'go + [ATIVIDADE EM -ING]',
      ipa: '/ˈɡəʊ ˈrʌnɪŋ/',
      meaning_en: 'Leave to do an activity that ends in -ing.', meaning_pt: 'ir correr',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Quase mecânico: se a atividade tem forma em -ing, leva "go". go running, go swimming, go shopping, go cycling. O -ing nunca muda.',
      common_errors: ['do running', 'go to run'],
      examples: [
        { en: 'I go running during the week.', pt: 'Vou correr durante a semana.' },
        { en: "Let's go swimming on Saturday.", pt: 'Vamos nadar no sábado.' }
      ],
      collocation: { a: 'go', b: 'running' }
    },
    {
      id: 'LEX-ent1-iminto', form: "I'm into", type: 'chunk', pattern: "I'm into + [INTERESSE]",
      ipa: '/aɪm ˈɪntuː/',
      meaning_en: 'Say you are enthusiastic about something right now.', meaning_pt: 'Estou curtindo / Sou muito de…',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Mais forte e mais natural que "I like" na fala. Depois de "into" vem substantivo ou -ing: I\'m into photography, I\'m into running.',
      common_errors: ["I'm into to photography", "I'm in photography"],
      examples: [
        { en: "I'm really into photography at the moment.", pt: 'Estou bem na fotografia no momento.' },
        { en: "I'm not really into football.", pt: 'Não curto muito futebol.' }
      ],
      cloze: 'into'
    },
    {
      id: 'LEX-ent1-areyouinto', form: 'Are you into', type: 'chunk', pattern: 'Are you into + [COISA]?',
      ipa: '/ə juː ˈɪntuː/',
      meaning_en: 'Ask about someone\'s interests.', meaning_pt: 'Você curte…?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Abre conversa sobre gostos sem soar a entrevista. Muito mais natural que "Do you like…?" entre pessoas da mesma idade.',
      common_errors: ['Are you into of music?', 'Do you into music?'],
      examples: [
        { en: 'Are you into anything else?', pt: 'Você curte mais alguma coisa?' },
        { en: 'Are you into live music?', pt: 'Você curte música ao vivo?' }
      ],
      cloze: 'Are you into'
    },
    {
      id: 'LEX-ent1-inmyfreetime', form: 'in my free time', type: 'chunk', ipa: '/ɪn maɪ ˈfriː taɪm/',
      meaning_en: 'When you are not working or studying.', meaning_pt: 'no meu tempo livre',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'A preposição é "in", não "on" nem "at". A pergunta padrão que abre o assunto: "What do you do in your free time?"',
      common_errors: ['on my free time', 'in my times free'],
      examples: [
        { en: 'What do you do in your free time?', pt: 'O que você faz no seu tempo livre?' },
        { en: 'I read a lot in my free time.', pt: 'Leio bastante no meu tempo livre.' }
      ]
    },
    {
      id: 'LEX-ent1-iusedto', form: 'I used to', type: 'chunk', pattern: 'I used to + [VERBO]',
      ipa: '/aɪ ˈjuːst tuː/',
      meaning_en: 'Talk about a past habit that has stopped.', meaning_pt: 'Eu costumava…',
      register: 'neutral', freq: 'high', functions: ['narrating'],
      usage_note: 'Só para hábito que ACABOU. Depois vem o verbo na forma base: used to read, nunca "used to reading". Na negativa: "I didn\'t use to", sem o "d".',
      common_errors: ['I use to read (para o passado)', 'I used to reading'],
      examples: [
        { en: 'I used to read novels, but not so much now.', pt: 'Eu costumava ler romances, mas agora nem tanto.' },
        { en: 'I used to play tennis at school.', pt: 'Eu jogava tênis na escola.' }
      ],
      cloze: 'used to'
    },
    {
      id: 'LEX-ent1-twiceaweek', form: 'twice a week', type: 'chunk', pattern: '[NÚMERO] + times a + [PERÍODO]',
      ipa: '/ˈtwaɪs ə ˈwiːk/',
      meaning_en: 'Say how often you do something.', meaning_pt: 'duas vezes por semana',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Uma vez é "once", duas é "twice", e de três em diante entra "times": three times a week. A preposição é "a", não "per" na fala comum.',
      common_errors: ['two times a week', 'twice per week', 'twice at week'],
      examples: [
        { en: 'I do yoga twice a week.', pt: 'Faço ioga duas vezes por semana.' },
        { en: 'I go running three times a week.', pt: 'Vou correr três vezes por semana.' }
      ]
    },
    {
      id: 'LEX-ent1-illgiveitago', form: "I'll give it a go", type: 'chunk', ipa: '/aɪl ˈɡɪv ɪt ə ˈɡəʊ/',
      meaning_en: 'Agree to try something without promising to like it.', meaning_pt: 'Vou dar uma chance / Vou tentar.',
      register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Britânico. Americano: "I\'ll give it a shot" ou "I\'ll give it a try". Aceita experimentar sem se comprometer com o resultado.',
      common_errors: ['I will give a go', "I'll give it go"],
      examples: [
        { en: "All right — I'll give it a go.", pt: 'Tudo bem — vou dar uma chance.' },
        { en: "I've never tried it, but I'll give it a go.", pt: 'Nunca experimentei, mas vou tentar.' }
      ],
      accept: ["I'll give it a try", "I'll give it a shot"],
      cloze: 'give it a go'
    },
    {
      id: 'LEX-ent1-thatsaboutit', form: "That's about it", type: 'chunk', ipa: '/ðæts əˈbaʊt ɪt/',
      meaning_en: 'Signal that your list or answer is finished.', meaning_pt: 'É mais ou menos isso.',
      register: 'informal', freq: 'high', functions: ['closing'],
      usage_note: 'Fecha uma enumeração sem soar seco. Muito útil justamente depois de falar dos próprios hobbies, para devolver a palavra.',
      common_errors: ["That's all about it", "It's about that"],
      examples: [
        { en: "I do yoga twice a week, that's about it for me.", pt: 'Faço ioga duas vezes por semana, é mais ou menos isso.' },
        { en: "Work, gym, sleep — that's about it.", pt: 'Trabalho, academia, dormir — é mais ou menos isso.' }
      ]
    }
  ],

  recycled: ['LEX-foo4-doyoulike', 'LEX-day3r-usually', 'LEX-day5-areyoufreethis', 'LEX-fun3-idloveto', 'LEX-a1-howaboutyou'],

  grammar: {
    id: 'GRM-play-do-go',
    name_pt: 'play, do e go: a lógica por trás dos três',
    noticing: [
      'I [[play]] football on Sundays.',
      'I [[do]] yoga twice a week.',
      'I [[go]] running during the week.',
      "I [[used to]] read novels."
    ],
    question: 'Nas três primeiras frases, olhe para a atividade depois do verbo. Qual delas tem adversário? Qual termina em -ing? E a que sobrou?',
    rule_pt: 'A escolha entre play, do e go segue três testes rápidos. Se a atividade tem bola, adversário ou regras de jogo, use "play": play football, play tennis, play chess. Vale também para instrumentos musicais, mas aí entra o artigo: play THE guitar. Se a atividade termina em -ing, use "go": go running, go swimming, go shopping. E se não é nem uma coisa nem outra — uma prática ou disciplina sem competição — use "do": do yoga, do exercise, do karate. Esportes e atividades não levam artigo depois de play, do e go. Já "used to + verbo na forma base" marca hábito que acabou: I used to play tennis (e não jogo mais).',
    practice: [
      { stem: 'I ___ football at the weekend.', answer: 'play', pt: 'Jogo futebol no fim de semana.' },
      { stem: 'She ___ yoga on Tuesdays.', answer: 'does', pt: 'Ela faz ioga às terças.' },
      { stem: 'We ___ swimming in the summer.', answer: 'go', pt: 'A gente vai nadar no verão.' },
      { stem: 'He plays ___ piano beautifully.', answer: 'the', pt: 'Ele toca piano lindamente.' },
      { stem: 'I ___ to read a lot more.', answer: 'used', pt: 'Eu costumava ler bem mais.' },
      { stem: 'I go to the gym ___ a week. (duas vezes)', answer: 'twice', pt: 'Vou à academia duas vezes por semana.' }
    ]
  },

  pronunciation: {
    focus: 'O "d" que some em "used to" e a redução de "into"',
    tip_pt: '"Used to" não sai como se escreve: o "d" e o "t" se fundem num som só, e a expressão inteira vira /ˈjuːstə/ — algo como "iúss-tu". Tentar pronunciar "used" e "to" separadamente soa artificial. E "I\'m into" cola numa palavra só na fala rápida: /aɪmˈɪntə/, com o "to" final reduzido.',
    minimal_pairs: [
      { a: 'used to /ˈjuːstə/', b: 'used - to (separado)', ipa_a: 'fundido', ipa_b: '✗ artificial', pt: 'o /d/ desaparece no /t/' },
      { a: "I'm into /aɪmˈɪntə/", b: "I'm in to", ipa_a: 'uma unidade', ipa_b: '✗ separado', pt: 'reduz mas não some' },
      { a: 'twice /twaɪs/', b: 'twice /twaɪz/', ipa_a: '/s/ no fim', ipa_b: '✗ /z/', pt: 'termina soprado' }
    ],
    sentence: "I used to play football, but now I'm into running — I go twice a week."
  },

  l1: [
    {
      id: 'L1-do-for-everything', category: 'collocation',
      pt_trigger: 'Eu faço futebol.', wrong: 'I do football.',
      correct_forms: ['I play football.'],
      why_pt: 'O "fazer" do português cobre esporte, prática e atividade indistintamente. O inglês divide em três verbos, e "do" é justamente o que NÃO serve para esporte com adversário.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ent1-playfootball', 'LEX-ent1-doyoga']
    },
    {
      id: 'L1-make-yoga', category: 'collocation',
      pt_trigger: 'Eu faço ioga.', wrong: 'I make yoga.',
      correct_forms: ['I do yoga.'],
      why_pt: 'O português tem um "fazer" só; o inglês separa "do" (realizar uma atividade) de "make" (produzir algo). Atividades levam "do" — "make yoga" sugere fabricar ioga.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ent1-doyoga']
    },
    {
      id: 'L1-two-times', category: 'collocation',
      pt_trigger: 'duas vezes por semana', wrong: 'two times a week',
      correct_forms: ['twice a week'],
      why_pt: 'O português conta "duas vezes" de forma regular, e o aprendiz traduz literalmente. O inglês tem formas próprias para uma e duas — once e twice — e só usa "times" de três em diante.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-ent1-twiceaweek']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO combina com "play"?', options: ['football', 'tennis', 'yoga', 'chess'], answer: 'yoga', why: 'Ioga não tem adversário — leva "do".' },
    { prompt: 'Qual NÃO combina com "go"?', options: ['running', 'swimming', 'shopping', 'karate'], answer: 'karate', why: 'Não termina em -ing: leva "do karate".' },
    { prompt: 'Qual frase está ERRADA?', options: ['twice a week', 'three times a week', 'once a month', 'two times a week'], answer: 'two times a week', why: 'Para duas vezes, o inglês usa "twice".' }
  ],

  sorting: {
    title: 'play, do ou go?',
    bins: [
      { key: 'play', label: 'play (com adversário)' },
      { key: 'do', label: 'do (sem competição)' },
      { key: 'go', label: 'go (termina em -ing)' }
    ],
    tokens: [
      { text: 'football', bin: 'play', lexId: 'LEX-ent1-playfootball' },
      { text: 'tennis', bin: 'play' },
      { text: 'chess', bin: 'play' },
      { text: 'yoga', bin: 'do', lexId: 'LEX-ent1-doyoga' },
      { text: 'exercise', bin: 'do' },
      { text: 'karate', bin: 'do' },
      { text: 'running', bin: 'go', lexId: 'LEX-ent1-gorunning' },
      { text: 'swimming', bin: 'go' },
      { text: 'shopping', bin: 'go' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um colega pergunta o que você faz no tempo livre. Dê duas atividades com verbos diferentes.', must_use: 'LEX-ent1-inmyfreetime', models: ['In my free time I play football and go running.', 'I read and go swimming in my free time.'] },
    { scaffold: 'high', situation_pt: 'Diga com que frequência você faz sua atividade principal.', must_use: 'LEX-ent1-twiceaweek', models: ['I go to the gym twice a week.', 'I play football twice a week.'] },
    { scaffold: 'mid', situation_pt: 'Diga o que está te interessando muito no momento.', must_use: 'LEX-ent1-iminto', models: ["I'm really into photography at the moment.", "I'm into cooking lately."] },
    { scaffold: 'mid', situation_pt: 'Fale de um hobby que você tinha e não tem mais.', must_use: 'LEX-ent1-iusedto', models: ['I used to play the guitar, but I stopped.', 'I used to read a lot more than I do now.'] },
    { scaffold: 'low', situation_pt: 'Um colega te convida para uma aula de algo que você nunca fez. Aceite sem se comprometer demais.', must_use: 'LEX-ent1-illgiveitago', models: ["I've never tried it, but I'll give it a go.", "All right, I'll give it a go — but no promises."] },
    { scaffold: 'low', situation_pt: 'Descreva a sua semana de atividades usando os três verbos: play, do e go.', must_use: 'LEX-ent1-gorunning', models: ["I play football on Sundays, I do yoga on Tuesdays, and I go running twice a week.", "I go running in the mornings, do some exercise at home, and play tennis at the weekend."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "What do you do in your free time? I play football on Sundays and I go running during the week. I'm really into photography at the moment. I used to read novels, but not so much now. I do yoga twice a week — that's about it. I've never tried it, but I'll give it a go.",
    translation_pt: 'O que você faz no seu tempo livre? Jogo futebol aos domingos e vou correr durante a semana. Estou bem na fotografia no momento. Eu costumava ler romances, mas agora nem tanto. Faço ioga duas vezes por semana — é mais ou menos isso. Nunca experimentei, mas vou dar uma chance.',
    tips_pt: 'Este trecho usa os três verbos em sequência: play, go, do. Repita até a escolha sair automática, sem pensar na regra. E cuide de "used to": tem que sair /ˈjuːstə/, fundido, não em duas palavras separadas.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se respondendo "What do you do in your free time?" com pelo menos três atividades usando play, do e go, dizendo a frequência de cada uma, e mencionando um hobby que você tinha antes e não tem mais.',
    prompt_en: 'Record your answer about free time: three activities using play, do and go, with frequency, plus one you used to do.',
    goal: 'Falar 45 segundos usando os três verbos corretamente.',
    min_length: 45,
    required_items: ['LEX-ent1-playfootball', 'LEX-ent1-gorunning', 'LEX-ent1-iusedto', 'LEX-ent1-twiceaweek'],
    model_answers: [
      "In my free time I play football on Sundays with some friends from work — we've been doing that for years. During the week I go running, usually twice a week, early in the morning before it gets hot. I also do a bit of yoga at home, though not as often as I should. I used to play the guitar quite seriously, but I stopped when I moved, and I've never picked it up again. Lately I'm really into photography — that's about it."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English: hobbies and free time', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Dois apresentadores falando de interesses com naturalidade — cheio de "I\'m into", "I used to" e a tríade play/do/go em uso real, com transcrição.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English: free time', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Diálogos de nível A1 sobre atividades, com apoio visual que ajuda a fixar qual verbo vai com qual atividade.'
    },
    {
      title: 'TED-Ed — vídeos curtos sobre qualquer tema que te interesse', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://ed.ted.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Narração de um falante só com transcrição exata. Escolher pelo próprio interesse é o ponto: este módulo existe para ligar a plataforma ao input que você consumiria de qualquer jeito.'
    }
  ]
});
