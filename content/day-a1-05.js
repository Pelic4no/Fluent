/* DAY-A1-05 · Days, Weeks and Making Plans (A1) */
Content.register({
  id: 'DAY-A1-05',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can say which days I am free and which I am busy.', pt: 'Consigo dizer em que dias estou livre e em que dias estou ocupado.', skill: 'speaking_interaction' },
    { en: 'I can suggest a day and a time for something.', pt: 'Consigo sugerir um dia e um horário para alguma coisa.', skill: 'speaking_interaction' },
    { en: 'I can confirm or change a plan.', pt: 'Consigo confirmar ou remarcar um combinado.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Quantos dias da semana em inglês você consegue dizer agora, em ordem, sem pensar? E qual é o mais difícil de pronunciar?',
    prompt_en: 'How many days of the week can you say in order right now, without thinking?'
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Luca', text: "Hey, are you free this week? We should get lunch." },
      { speaker: 'You', text: "Yeah! Let me check. Monday and Tuesday are busy, but I'm free Wednesday.", me: true },
      { speaker: 'Luca', text: "Wednesday works for me too. What time?" },
      { speaker: 'You', text: "How about one? I have a meeting until twelve thirty.", me: true },
      { speaker: 'Luca', text: "One is fine. Let's say one, at the place near your office." },
      { speaker: 'You', text: "Perfect. See you Wednesday at one.", me: true },
      { speaker: 'Luca', text: "Cool. I'll text you if anything changes." },
      { speaker: 'You', text: "Same. Oh wait — actually, can we make it Thursday? I forgot something Wednesday.", me: true },
      { speaker: 'Luca', text: "No problem. Thursday at one?" },
      { speaker: 'You', text: "Thursday at one. It's a plan.", me: true }
    ]
  },

  text: {
    genre: 'dialogue_notes', title: 'Making a Plan in Six Lines', coverage: 96,
    body: [
      'Making a plan in English almost always follows the same six steps, and each step is one short sentence. Learn the shape and you can make any plan, about anything.',
      'First, ask about availability: "[[Are you free]] this week?" Second, check and answer with a day: "[[I\'m free]] Wednesday." Notice that English does not need "on" in speech here — "I\'m free Wednesday" is completely normal.',
      'Third, propose a time with "[[How about]]…?" — the most useful suggestion phrase in the language, because it works for times, days, places and ideas. Fourth, agree using "[[works for me]]" or "[[Let\'s say]]…", which fixes the detail: "Let\'s say one."',
      'Fifth, confirm by repeating the plan out loud: "See you Wednesday at one." This repetition is not redundant — it is how English speakers check they heard the same thing. Sixth, leave a door open: "[[I\'ll text you]] if anything changes."',
      'And when you need to move it, the phrase is "[[Can we make it]] Thursday?" Not "can we change to Thursday" — "make it" is the fixed expression for rescheduling, and it sounds far more natural.'
    ],
    glossary: [
      { word: 'availability', en: 'whether someone has free time', pt: 'disponibilidade' },
      { word: 'redundant', en: 'repeating something unnecessarily', pt: 'redundante' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the text say about making plans in English?',
      options: [
        { text: 'It follows a fixed shape of about six short steps.', correct: true },
        { text: 'It requires long, complete sentences.', correct: false },
        { text: 'It is different every time.', correct: false }
      ], answer: 'It follows a fixed shape of about six short steps.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which phrase does the text call the most useful suggestion phrase?',
      options: [
        { text: 'How about…?', correct: true },
        { text: 'Are you free…?', correct: false },
        { text: "I'll text you.", correct: false }
      ], answer: 'How about…?', evidence: 'the most useful suggestion phrase in the language'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why do speakers repeat the plan at the end?',
      options: [
        { text: 'To check that both people heard the same thing.', correct: true },
        { text: 'Because it is polite to repeat things twice.', correct: false },
        { text: 'To make the conversation longer.', correct: false }
      ], answer: 'To check that both people heard the same thing.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text says you must use "on" before a day when speaking.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: '"I\'m free Wednesday" is completely normal.'
    }
  ],

  items: [
    {
      id: 'LEX-day5-areyoufreethis', form: 'Are you free this week?', type: 'chunk', ipa: '/ə juː ˈfriː ðɪs wiːk/',
      meaning_en: 'Ask about someone\'s availability in a period.',
      meaning_pt: 'Você está livre essa semana?', register: 'neutral', freq: 'high', functions: ['making_plans'],
      pattern: 'Are you free + [this week / Monday / around seven]?',
      usage_note: '"Free" aqui é disponível, não gratuito. Serve tanto com amigos quanto no trabalho — é a abertura de plano mais versátil.',
      examples: [
        { en: 'Are you free this week?', pt: 'Você está livre essa semana?' },
        { en: 'Are you free Friday afternoon?', pt: 'Você está livre sexta à tarde?' }
      ]
    },
    {
      id: 'LEX-day5-imfree', form: "I'm free…", type: 'chunk', ipa: '/aɪm ˈfriː/',
      meaning_en: 'State when you are available.',
      meaning_pt: 'Estou livre…', register: 'neutral', freq: 'high', functions: ['making_plans'],
      pattern: "I'm free + [DIA / HORÁRIO]",
      usage_note: 'Na fala, sem preposição: "I\'m free Wednesday". Com "on" também está certo, mas soa levemente mais formal ou escrito.',
      examples: [
        { en: "I'm free Wednesday.", pt: 'Estou livre quarta.' },
        { en: "I'm free after five.", pt: 'Estou livre depois das cinco.' }
      ]
    },
    {
      id: 'LEX-day5-letmecheck', form: 'Let me check', type: 'chunk', ipa: '/ˌlet miː ˈtʃek/',
      meaning_en: 'Ask for a moment to look at your schedule.',
      meaning_pt: 'Deixa eu ver. / Deixa eu conferir.', register: 'informal', freq: 'high', functions: ['making_plans'],
      usage_note: 'Na fala rápida vira "lemme check". Compra tempo sem parecer que você está enrolando — muito melhor que ficar em silêncio.',
      examples: [
        { en: 'Let me check my calendar.', pt: 'Deixa eu ver minha agenda.' },
        { en: 'Let me check and get back to you.', pt: 'Deixa eu conferir e te retorno.' }
      ]
    },
    {
      id: 'LEX-day5-howabout', form: 'How about…?', type: 'chunk', ipa: '/ˌhaʊ əˈbaʊt/',
      meaning_en: 'Suggest a time, day, place or idea.',
      meaning_pt: 'Que tal…?', register: 'neutral', freq: 'high', functions: ['suggesting'],
      pattern: 'How about + [SUBSTANTIVO / VERBO -ING]?',
      usage_note: 'Depois de "about" vem substantivo ou verbo com -ing, nunca infinitivo: "How about meeting at one?" — nunca "How about to meet".',
      examples: [
        { en: 'How about one o\'clock?', pt: 'Que tal uma hora?' },
        { en: 'How about meeting near your office?', pt: 'Que tal a gente se encontrar perto do seu escritório?' }
      ]
    },
    {
      id: 'LEX-day5-letssay', form: "Let's say…", type: 'chunk', ipa: '/lets ˈseɪ/',
      meaning_en: 'Fix a specific detail after general agreement.',
      meaning_pt: 'Vamos dizer… / Fica…', register: 'informal', freq: 'high', functions: ['making_plans'],
      usage_note: 'Usa-se depois que os dois já concordaram em princípio, para travar o detalhe. É o que transforma "a gente se vê quarta" em compromisso real.',
      examples: [
        { en: "Let's say one, at the café.", pt: 'Fica uma hora, no café.' },
        { en: "Let's say Thursday then.", pt: 'Então fica quinta.' }
      ]
    },
    {
      id: 'LEX-day5-busyon', form: "I'm busy…", type: 'chunk', ipa: '/aɪm ˈbɪzi/',
      meaning_en: 'State when you are not available.',
      meaning_pt: 'Estou ocupado…', register: 'neutral', freq: 'high', functions: ['making_plans'],
      pattern: "I'm busy + [DIA] / [DIA] + is busy",
      usage_note: 'Também funciona com o dia como sujeito: "Monday is busy". Não precisa dizer com o quê você está ocupado — a vagueza é normal.',
      examples: [
        { en: "I'm busy Monday and Tuesday.", pt: 'Estou ocupado segunda e terça.' },
        { en: 'This week is pretty busy for me.', pt: 'Essa semana está bem cheia pra mim.' }
      ]
    },
    {
      id: 'LEX-day5-canwemakeit', form: 'Can we make it…?', type: 'chunk', ipa: '/kən wiː ˈmeɪk ɪt/',
      meaning_en: 'Ask to reschedule to a different day or time.',
      meaning_pt: 'Podemos deixar para…? / Dá pra mudar para…?', register: 'informal', freq: 'high', functions: ['making_plans'],
      pattern: 'Can we make it + [NOVO DIA / HORÁRIO]?',
      usage_note: '"Make it" é a expressão fixa de remarcar. "Can we change to Thursday" é compreensível, mas não é o que nativos dizem.',
      examples: [
        { en: 'Can we make it Thursday instead?', pt: 'Dá pra mudar para quinta?' },
        { en: 'Can we make it a bit later?', pt: 'Dá pra deixar um pouco mais tarde?' }
      ],
      source: 'Cambridge Dictionary (entrada "make it", sentido de conseguir comparecer / marcar).'
    },
    {
      id: 'LEX-day5-illtextyou', form: "I'll text you", type: 'chunk', ipa: '/aɪl ˈtekst juː/',
      meaning_en: 'I will send you a message.',
      meaning_pt: 'Eu te mando mensagem.', register: 'informal', freq: 'high', functions: ['making_plans'],
      usage_note: '"Text" é verbo e substantivo. Fecha o plano deixando uma porta aberta — em inglês, encerrar sem isso soa um pouco rígido demais.',
      examples: [
        { en: "I'll text you if anything changes.", pt: 'Te mando mensagem se mudar alguma coisa.' },
        { en: "I'll text you Saturday to confirm.", pt: 'Te mando mensagem sábado pra confirmar.' }
      ]
    },
    {
      id: 'LEX-day5-seeyouon', form: 'See you Wednesday at one', type: 'chunk', ipa: '/ˌsiː juː ˈwenzdeɪ ət ˈwʌn/',
      meaning_en: 'Confirm a plan by repeating day and time.',
      meaning_pt: 'Te vejo quarta à uma.', register: 'informal', freq: 'high', functions: ['making_plans'],
      pattern: 'See you + [DIA] + at + [HORA]',
      usage_note: 'Ordem fixa: dia antes da hora, e "at" só antes da hora. Repetir o combinado inteiro é o jeito padrão de confirmar em inglês.',
      examples: [
        { en: 'See you Wednesday at one.', pt: 'Te vejo quarta à uma.' },
        { en: 'See you Friday at seven!', pt: 'Te vejo sexta às sete!' }
      ]
    },
    {
      id: 'LEX-day5-itsaplan', form: "It's a plan", type: 'chunk', ipa: '/ɪts ə ˈplæn/',
      meaning_en: 'Final confirmation — the arrangement is settled.',
      meaning_pt: 'Combinado. / Fechado.', register: 'informal', freq: 'medium', functions: ['making_plans'],
      usage_note: 'Fecha o assunto com simpatia. Variantes igualmente comuns: "It\'s a deal", "Deal", "Sounds good".',
      examples: [
        { en: "Thursday at one. It's a plan.", pt: 'Quinta à uma. Combinado.' },
        { en: "— See you then. — It's a plan!", pt: '— Até lá. — Combinado!' }
      ]
    }
  ],

  recycled: ['LEX-rel3-areyoufree', 'LEX-rel3-workforme', 'LEX-rel3-doyouwanna', 'LEX-p0-noproblem', 'LEX-prob-gonna', 'LEX-prob-lemme'],

  grammar: {
    id: 'GRM-prepositions-time',
    name_pt: 'at, on, in — e quando nenhuma delas aparece',
    noticing: [
      "See you Wednesday [[at]] one.",
      "I have a meeting [[on]] Monday.",
      "I'm free [[in]] the afternoon.",
      "I'm free [[Wednesday]]."
    ],
    question: 'Três preposições diferentes e uma frase sem nenhuma. O que decide qual usar?',
    rule_pt: 'A regra é o tamanho do período. **at** para horas exatas: at one, at seven thirty, at noon. **on** para dias e datas: on Monday, on July 4th. **in** para períodos longos: in the afternoon, in April, in 2026. E o detalhe que os livros escondem: na fala, o "on" antes de dia da semana costuma desaparecer — "I\'m free Wednesday", "See you Monday". Isso não é erro, é o padrão falado. Cuidado com "in the night": o correto é "at night".',
    practice: [
      { stem: "See you Friday ___ seven.", answer: 'at', pt: 'Te vejo sexta às sete.' },
      { stem: "I have a meeting ___ Monday morning.", answer: 'on', pt: 'Tenho uma reunião segunda de manhã.' },
      { stem: "I'm usually free ___ the afternoon.", answer: 'in', pt: 'Normalmente estou livre à tarde.' },
      { stem: "I don't work ___ night.", answer: 'at', pt: 'Eu não trabalho à noite.' }
    ]
  },

  pronunciation: {
    focus: 'Os dias da semana têm uma sílaba tônica só — e o fim quase some',
    tip_pt: 'O erro brasileiro clássico é pronunciar os dias com todas as sílabas fortes e claras. Em inglês, a primeira sílaba leva toda a força e o resto desaba: "Wednesday" tem duas sílabas, não três ("WENZ-day", o "d" do meio é mudo). "Tuesday" começa com /tj/ ou /tʃ/, nunca "tues-day" separado. E o "-day" final vira quase "-di" na fala rápida.',
    minimal_pairs: [
      { a: 'Wednesday (correto)', b: 'Wed-nes-day (errado)', ipa_a: '/ˈwenzdeɪ/', ipa_b: '/ˈwed.nes.deɪ/', pt: '2 sílabas × 3 sílabas' },
      { a: 'Tuesday', b: 'Thursday', ipa_a: '/ˈtjuːzdeɪ/', ipa_b: '/ˈθɜːzdeɪ/', pt: 'os dois mais confundidos' },
      { a: 'Saturday', b: 'Sunday', ipa_a: '/ˈsætədeɪ/', ipa_b: '/ˈsʌndeɪ/', pt: 'ambos com força na 1ª sílaba' }
    ],
    sentence: "I'm busy Tuesday, but I'm free Wednesday and Thursday. See you Wednesday at one."
  },

  l1: [
    {
      id: 'L1-plans-preposition-day', category: 'grammatical',
      pt_trigger: 'Estou livre na quarta.', wrong: 'I am free in Wednesday. · I am free in the Wednesday.',
      correct_forms: ["I'm free Wednesday.", "I'm free on Wednesday."],
      why_pt: 'Em português usamos "na/no" com dia da semana, e o reflexo é traduzir por "in". Em inglês, dia pede "on" — ou nada, que é o mais comum na fala.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-day5-imfree']
    },
    {
      id: 'L1-plans-howabout-infinitive', category: 'grammatical',
      pt_trigger: 'Que tal a gente se encontrar à uma?', wrong: 'How about to meet at one? · What about meet at one?',
      correct_forms: ['How about meeting at one?', 'How about one o\'clock?'],
      why_pt: 'Depois de "about" (preposição) só entra substantivo ou verbo com -ing. O infinitivo com "to" nunca aparece aí — é um dos erros mais frequentes de brasileiro em A2.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-day5-howabout']
    },
    {
      id: 'L1-plans-reschedule', category: 'lexical',
      pt_trigger: 'Podemos mudar para quinta?', wrong: 'Can we change to Thursday? · Can we pass to Thursday?',
      correct_forms: ['Can we make it Thursday?', 'Can we push it to Thursday?'],
      why_pt: '"Change to" é compreensível mas não é a colocação usada; "pass to" é decalque direto do português e não existe. "Make it" é a expressão fixa de remarcar.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-day5-canwemakeit']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual preposição acompanha uma HORA exata?', options: ['at', 'on', 'in', 'to'], answer: 'at', why: 'at one, at seven thirty. "on" é para dias, "in" para períodos longos.' },
    { prompt: 'Qual destas NÃO serve para remarcar?', options: ['Can we make it Thursday?', 'Can we push it to Thursday?', 'How about Thursday instead?', "It's a plan."], answer: "It's a plan.", why: 'É confirmação final, não pedido de mudança.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Pergunte a um amigo se ele está livre essa semana.', must_use: 'LEX-day5-areyoufreethis', models: ['Are you free this week?', 'Hey, are you free this week? We should get lunch.'] },
    { scaffold: 'high', situation_pt: 'Segunda e terça você tem compromisso, quarta não. Responda.', must_use: 'LEX-day5-imfree', models: ["Monday and Tuesday are busy, but I'm free Wednesday.", "I'm busy Monday and Tuesday. I'm free Wednesday though."] },
    { scaffold: 'mid', situation_pt: 'Vocês já concordaram no dia. Sugira uma hora.', must_use: 'LEX-day5-howabout', models: ['How about one?', 'How about meeting at one, near your office?'] },
    { scaffold: 'mid', situation_pt: 'Você precisa adiar o combinado de quarta para quinta. Peça.', must_use: 'LEX-day5-canwemakeit', models: ['Can we make it Thursday instead?', 'Sorry — can we make it Thursday? Something came up Wednesday.'] },
    { scaffold: 'low', situation_pt: 'Escreva o combinado completo em quatro falas: perguntar disponibilidade, responder com dia, propor hora e confirmar repetindo tudo.', must_use: 'LEX-day5-seeyouon', models: ["— Are you free this week? — I'm free Wednesday. — How about one? — Perfect, see you Wednesday at one.", "— Are you free Thursday? — Let me check… yeah, Thursday works. — Let's say seven. — See you Thursday at seven. It's a plan."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hey, are you free this week? Let me check. Monday and Tuesday are busy, but I'm free Wednesday. How about one? Let's say one, at the place near your office. Perfect — see you Wednesday at one. I'll text you if anything changes.",
    translation_pt: 'Ei, você está livre essa semana? Deixa eu ver. Segunda e terça estou ocupado, mas quarta estou livre. Que tal uma hora? Fica uma hora, no lugar perto do seu escritório. Perfeito — te vejo quarta à uma. Te mando mensagem se mudar alguma coisa.',
    tips_pt: 'Preste atenção em "Wednesday": duas sílabas, o "d" do meio é mudo. E repare que ninguém diz "on Wednesday" aqui — na fala o "on" some. Repita até os dias saírem sem você soletrar mentalmente.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma troca de mensagens de 6 a 8 falas combinando um almoço com um amigo. Inclua: perguntar disponibilidade, dizer um dia ocupado e um livre, propor horário, confirmar repetindo, e no fim remarcar para outro dia.',
    prompt_en: 'Write a short message exchange arranging lunch, including one reschedule.',
    goal: 'Um combinado que fica claro para os dois, com dia e hora confirmados.',
    min_length: 60,
    required_items: ['LEX-day5-areyoufreethis', 'LEX-day5-howabout', 'LEX-day5-canwemakeit'],
    model_answers: [
      "— Hey, are you free this week? We should get lunch.\n— Let me check. Monday and Tuesday are busy, but I'm free Wednesday.\n— Wednesday works for me. How about one?\n— One is fine. Let's say one, near your office.\n— Perfect. See you Wednesday at one.\n— Actually, can we make it Thursday? I forgot something Wednesday.\n— No problem. Thursday at one. It's a plan.",
      "— Are you free Friday?\n— Let me check my calendar… Friday is busy. I'm free Saturday.\n— How about Saturday morning, then?\n— Saturday morning works for me. Let's say ten.\n— See you Saturday at ten. I'll text you if anything changes."
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English: days, times and plans', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Fala lenta, vocabulário controlado e transcrição completa — os dias da semana e as horas aparecem repetidos em contextos ligeiramente diferentes, que é o que fixa em A1.'
    },
    {
      title: 'BBC Learning English — Real Easy English', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Situações curtas do dia a dia em inglês britânico. Vale ouvir os dias da semana com outro sotaque — "Tuesday" muda bastante entre AmE e BrE.'
    },
    {
      title: 'Extra English — os personagens combinando programas', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Sitcom feita para aprendizes: roteiro simples e muita negociação de dia e horário entre os personagens. Disponível de graça no YouTube com legendas em inglês.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único, fala pausada e transcrição exata. Repita as frases de horário até "Wednesday" e "Thursday" saírem sem hesitação — são as duas que mais travam brasileiros.'
    }
  ]
});
