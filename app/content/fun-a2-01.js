/* FUN-A2-01 · Starting, Keeping and Ending a Conversation (A2) — categoria FUN, espinha dorsal
   É pré-requisito de REL-A2-01, que já estava escrito e dependia deste. */
Content.register({
  id: 'FUN-A2-01',
  minutes: 15, difficulty: 3,

  objectives: [
    { en: 'I can open a conversation with someone I barely know.', pt: 'Consigo puxar conversa com alguém que mal conheço.', skill: 'speaking_interaction' },
    { en: 'I can keep a conversation going instead of letting it die.', pt: 'Consigo manter a conversa viva em vez de deixá-la morrer.', skill: 'speaking_interaction' },
    { en: 'I can end a conversation without being rude or disappearing.', pt: 'Consigo encerrar uma conversa sem ser grosseiro nem sumir.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Numa conversa em inglês, qual parte é a mais difícil para você?',
    prompt_en: 'Which part of a conversation in English is hardest for you?',
    options: ['Começar', 'Manter viva', 'Terminar', 'Todas igualmente']
  },

  audio: {
    accent: 'BrE', wpm: 130,
    lines: [
      { speaker: 'Colleague', text: 'Long queue today, isn\'t it?' },
      { speaker: 'You', text: 'Always is on Mondays. Are you new here?', me: true },
      { speaker: 'Colleague', text: 'Started last week, actually. Still finding my way around.' },
      { speaker: 'You', text: 'Oh really? Which team are you on?', me: true },
      { speaker: 'Colleague', text: 'Design. I moved over from Manchester for it.' },
      { speaker: 'You', text: 'Manchester! How are you finding London so far?', me: true },
      { speaker: 'Colleague', text: 'Expensive. But the food is better than people say.' },
      { speaker: 'You', text: 'Ha — that\'s true, actually. Speaking of which, have you tried the place on Dean Street?', me: true },
      { speaker: 'Colleague', text: 'Not yet. Is it good?' },
      { speaker: 'You', text: 'Worth a try. Anyway, I should let you get your coffee.', me: true },
      { speaker: 'Colleague', text: 'Right, yes. Nice to meet you properly.' },
      { speaker: 'You', text: 'You too. I\'ll see you around.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Conversations have three doors, and most learners only find one', coverage: 95,
    body: [
      'Learners spend years on the opening of a conversation and almost no time on the other two thirds. The result is familiar: you start well, run out of material after ninety seconds, and then either stand there in silence or invent a reason to leave abruptly.',
      'A conversation has three separate skills, and they need separate practice.',
      'The first is opening. English almost never opens with a direct personal question. It opens with a comment on something you are both experiencing — the queue, the weather, the room — phrased so the other person can agree: "[[Long queue today, isn\'t it?]]" That tag at the end is doing real work; it converts a statement into an invitation.',
      'The second is keeping it alive, and this is where most conversations die. The mechanism is simple and almost mechanical: never let an answer be the end. When they say something, react and pass it back. "[[Oh really?]]" buys you a second and signals interest. "[[How are you finding]] London?" asks about their experience rather than facts. And the most useful of all, "[[Speaking of which]]", lets you jump to a related topic without the jump feeling random.',
      'The third is closing, and it is the one nobody teaches. English speakers do not simply stop; they announce that they are about to stop, and they give a reason that flatters the other person. "[[I should let you]] get your coffee" makes leaving a courtesy to them, not a rejection. "[[Anyway]]" on its own is the signal that the topic — and often the conversation — is wrapping up.',
      'Then comes the fixed exit pair: "[[Nice to meet you properly]]" or "Good to see you", followed by "[[I\'ll see you around]]". Skipping this and just walking off reads as {{abrupt}}, even if everything before it went perfectly.'
    ],
    glossary: [
      { word: 'abrupt', en: 'sudden and unfriendly', pt: 'abrupto, seco' }
    ],
    translation_pt: 'Aprendizes passam anos na abertura de uma conversa e quase nenhum tempo nos outros dois terços. O resultado é conhecido: você começa bem, fica sem assunto depois de noventa segundos, e então ou fica ali em silêncio ou inventa um motivo para sair de repente. Uma conversa tem três habilidades separadas, e elas precisam de treino separado. A primeira é abrir. O inglês quase nunca abre com uma pergunta pessoal direta. Ele abre com um comentário sobre algo que os dois estão vivendo — a fila, o tempo, a sala — formulado de modo que a outra pessoa possa concordar: "Long queue today, isn\'t it?". Aquela tag no fim está fazendo trabalho de verdade; ela converte uma afirmação num convite. A segunda é manter viva, e é aqui que a maioria das conversas morre. O mecanismo é simples e quase mecânico: nunca deixe uma resposta ser o fim. Quando a pessoa disser algo, reaja e devolva. "Oh really?" te compra um segundo e sinaliza interesse. "How are you finding London?" pergunta pela experiência dela, não por fatos. E a mais útil de todas, "Speaking of which", permite pular para um assunto relacionado sem que o pulo pareça aleatório. A terceira é encerrar, e é a que ninguém ensina. Falantes de inglês não simplesmente param; eles anunciam que vão parar, e dão um motivo que elogia a outra pessoa. "I should let you get your coffee" transforma a saída numa gentileza para com ela, não numa rejeição. "Anyway" sozinho é o sinal de que o assunto — e muitas vezes a conversa — está se encerrando. Depois vem o par fixo de saída: "Nice to meet you properly" ou "Good to see you", seguido de "I\'ll see you around". Pular isso e simplesmente ir embora soa seco, mesmo que tudo antes tenha corrido perfeitamente.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say learners neglect?',
      options: [
        { text: 'The opening of a conversation.', correct: false },
        { text: 'Keeping a conversation going and ending it.', correct: true, feedback: 'Isso: dois terços da habilidade ficam sem treino.' },
        { text: 'Pronunciation during conversation.', correct: false }
      ], answer: 'Keeping a conversation going and ending it.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What work does the tag "isn\'t it?" do?',
      options: [
        { text: 'It converts a statement into an invitation.', correct: true },
        { text: 'It makes the sentence a real question.', correct: false },
        { text: 'It makes the speaker sound uncertain.', correct: false }
      ], answer: 'It converts a statement into an invitation.', evidence: 'it converts a statement into an invitation'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "I should let you get your coffee" achieve?',
      options: [
        { text: 'It makes leaving a courtesy to the other person.', correct: true },
        { text: 'It asks them to buy you coffee.', correct: false },
        { text: 'It criticises their time management.', correct: false }
      ], answer: 'It makes leaving a courtesy to the other person.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer call the keeping-alive mechanism "almost mechanical"?',
      options: [
        { text: 'Because it requires no interest in the other person.', correct: false },
        { text: 'Because it follows a repeatable rule: react and pass it back.', correct: true },
        { text: 'Because machines do it better.', correct: false }
      ], answer: 'Because it follows a repeatable rule: react and pass it back.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks walking away without the closing pair is acceptable if the conversation went well.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'reads as abrupt, even if everything before it went perfectly'
    }
  ],

  items: [
    {
      id: 'LEX-fun5-longqueueisntit', form: "isn't it?", type: 'discourse_marker',
      pattern: '[AFIRMAÇÃO] + , isn\'t it?',
      ipa: '/ˈɪznt ɪt/',
      meaning_en: 'Tag that turns a comment into an invitation to agree.', meaning_pt: 'né? / não é?',
      register: 'informal', freq: 'high', functions: ['opening_conversation'],
      usage_note: 'A question tag inverte o auxiliar: afirmação positiva pede tag negativa ("It is, isn\'t it?") e vice-versa ("It isn\'t, is it?"). Serve para abrir conversa com desconhecidos.',
      common_errors: ['no?', 'is not it?', 'right? (menos britânico)'],
      examples: [
        { en: "Long queue today, isn't it?", pt: 'Fila grande hoje, né?' },
        { en: "It's freezing, isn't it?", pt: 'Está um gelo, né?' }
      ],
      cloze: "isn't it"
    },
    {
      id: 'LEX-fun5-areyounewhere', form: 'Are you new here?', type: 'chunk',
      ipa: '/ə juː ˈnjuː hɪə/',
      meaning_en: 'Ask whether someone recently joined a place.', meaning_pt: 'Você é novo aqui?',
      register: 'informal', freq: 'mid', functions: ['opening_conversation'],
      usage_note: 'Segunda pergunta natural depois do comentário de abertura. Suave porque a resposta é fácil e não invade nada.',
      common_errors: ['You are new here?', 'Are you new in here?'],
      examples: [
        { en: "Always is on Mondays. Are you new here?", pt: 'Sempre é assim nas segundas. Você é novo aqui?' },
        { en: 'Sorry — are you new here?', pt: 'Desculpa — você é novo aqui?' }
      ]
    },
    {
      id: 'LEX-fun5-ohreally', form: 'Oh really?', type: 'discourse_marker', ipa: '/əʊ ˈrɪəli/',
      meaning_en: 'Show interest and invite the speaker to continue.', meaning_pt: 'É mesmo? / Sério?',
      register: 'informal', freq: 'high', functions: ['reacting'],
      usage_note: 'Reação mínima que mantém a conversa viva. Não é dúvida — é interesse. Entonação sobe. Alternativas: "Did you?", "Is it?", "Wow".',
      common_errors: ['Really? (seco, sem o "oh")', 'Truth?'],
      examples: [
        { en: 'Oh really? Which team are you on?', pt: 'É mesmo? Você está em qual time?' },
        { en: 'Oh really? I had no idea.', pt: 'Sério? Eu não fazia ideia.' }
      ]
    },
    {
      id: 'LEX-fun5-howareyoufinding', form: 'How are you finding', type: 'chunk',
      pattern: 'How are you finding + [LUGAR / COISA]?',
      ipa: '/ˈhaʊ ə juː ˈfaɪndɪŋ/',
      meaning_en: 'Ask about someone\'s experience of something new to them.', meaning_pt: 'O que você está achando de…?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'Pergunta pela EXPERIÊNCIA, não por fatos — por isso gera respostas longas. Muito melhor que "Do you like London?", que se responde com uma palavra.',
      common_errors: ['How are you finding of London?', 'What are you finding London?'],
      examples: [
        { en: 'How are you finding London so far?', pt: 'O que você está achando de Londres até agora?' },
        { en: 'How are you finding the new job?', pt: 'O que você está achando do emprego novo?' }
      ],
      cloze: 'How are you finding'
    },
    {
      id: 'LEX-fun5-stillfindingmywayaround', form: 'still finding my way around', type: 'chunk',
      ipa: '/ˈstɪl ˈfaɪndɪŋ maɪ ˈweɪ əˈraʊnd/',
      meaning_en: 'Say you are new somewhere and not yet oriented.', meaning_pt: 'ainda me achando / ainda me ambientando',
      register: 'informal', freq: 'mid', functions: ['informing'],
      usage_note: 'Resposta pronta para "Are you new here?". Vale literal (não sei onde ficam as coisas) e figurado (ainda estou entendendo como funciona).',
      common_errors: ['still finding my way in', 'still knowing the place'],
      examples: [
        { en: "Started last week, actually. Still finding my way around.", pt: 'Comecei semana passada, na verdade. Ainda me achando.' },
        { en: "I'm still finding my way around the new system.", pt: 'Ainda estou me ambientando no sistema novo.' }
      ],
      cloze: 'finding my way around'
    },
    {
      id: 'LEX-fun5-speakingofwhich', form: 'Speaking of which', type: 'discourse_marker',
      ipa: '/ˈspiːkɪŋ əv ˈwɪtʃ/',
      meaning_en: 'Move to a related topic that the last remark reminded you of.', meaning_pt: 'Falando nisso…',
      register: 'informal', freq: 'high', functions: ['organising_talk'],
      usage_note: 'Faz o pulo de assunto parecer natural em vez de aleatório. Só funciona se o novo assunto tiver ligação real com o anterior.',
      common_errors: ['Speaking of that', 'Talking about which'],
      examples: [
        { en: 'Speaking of which, have you tried the place on Dean Street?', pt: 'Falando nisso, você já foi naquele lugar da Dean Street?' },
        { en: 'Speaking of which, how did the interview go?', pt: 'Falando nisso, como foi a entrevista?' }
      ],
      cloze: 'Speaking of which'
    },
    {
      id: 'LEX-fun5-anyway', form: 'Anyway', type: 'discourse_marker', ipa: '/ˈeniweɪ/',
      meaning_en: 'Signal that the topic — or the conversation — is wrapping up.', meaning_pt: 'Enfim… / Bom…',
      register: 'informal', freq: 'high', functions: ['closing'],
      usage_note: 'Sinal de encerramento reconhecido por qualquer falante nativo. Dito sozinho, com pausa depois, avisa que você vai sair — e dá à outra pessoa a chance de encerrar junto.',
      common_errors: ['Anyways (aceito em AmE informal, evite em BrE)', 'In any way'],
      examples: [
        { en: 'Anyway, I should let you get your coffee.', pt: 'Enfim, vou deixar você pegar seu café.' },
        { en: "Anyway — it was good to see you.", pt: 'Enfim — foi bom te ver.' }
      ]
    },
    {
      id: 'LEX-fun5-ishouldletyou', form: 'I should let you', type: 'chunk',
      pattern: 'I should let you + [VERBO]',
      ipa: '/aɪ ʃəd ˈlet juː/',
      meaning_en: 'Excuse yourself by framing it as consideration for the other person.', meaning_pt: 'Vou deixar você…',
      register: 'informal', freq: 'high', functions: ['closing'],
      usage_note: 'A saída educada padrão: transforma a sua vontade de ir embora numa gentileza com a outra pessoa. Variantes: "I\'ll let you go", "I won\'t keep you".',
      common_errors: ['I should leave you to', 'I let you go'],
      examples: [
        { en: 'Anyway, I should let you get your coffee.', pt: 'Enfim, vou deixar você pegar seu café.' },
        { en: "I should let you get back to work.", pt: 'Vou deixar você voltar ao trabalho.' }
      ],
      cloze: 'I should let you'
    },
    {
      id: 'LEX-fun5-nicetomeetyouproperly', form: 'Nice to meet you properly', type: 'chunk',
      ipa: '/ˈnaɪs tə ˈmiːt juː ˈprɒpəli/',
      meaning_en: 'Close a first real conversation with someone you had only seen before.', meaning_pt: 'Foi bom te conhecer de verdade.',
      register: 'informal', freq: 'mid', functions: ['closing'],
      usage_note: 'O "properly" reconhece que vocês já se cruzavam sem ter conversado. Se nunca se viram antes, use só "Nice to meet you".',
      common_errors: ['Nice to know you', 'Nice meet you properly'],
      examples: [
        { en: 'Right, yes. Nice to meet you properly.', pt: 'Isso, sim. Foi bom te conhecer de verdade.' },
        { en: 'Nice to meet you properly at last.', pt: 'Que bom finalmente te conhecer de verdade.' }
      ],
      cloze: 'meet you properly'
    },
    {
      id: 'LEX-fun5-illseeyouaround', form: "I'll see you around", type: 'chunk',
      ipa: '/aɪl ˈsiː juː əˈraʊnd/',
      meaning_en: 'Say goodbye to someone you expect to run into again.', meaning_pt: 'A gente se vê por aí.',
      register: 'informal', freq: 'high', functions: ['closing'],
      usage_note: 'Fecha sem marcar nada — perfeito para colegas e vizinhos. Não promete encontro, ao contrário de "See you on Friday".',
      common_errors: ['See you for there', "I'll see you in around"],
      examples: [
        { en: "You too. I'll see you around.", pt: 'Você também. A gente se vê por aí.' },
        { en: "Take care — I'll see you around.", pt: 'Se cuida — a gente se vê por aí.' }
      ]
    }
  ],

  recycled: ['LEX-rel-howsitgoing', 'LEX-rel-ishouldgetgoing', 'LEX-rel-seeyouaround', 'LEX-nat-bitchilly', 'LEX-a1-sofar'],

  grammar: {
    id: 'GRM-question-tags',
    name_pt: 'Question tags: a etiqueta que abre conversa',
    noticing: [
      "Long queue today, [[isn't it]]?",
      "It's freezing, [[isn't it]]?",
      "You're new here, [[aren't you]]?",
      "That wasn't easy, [[was it]]?"
    ],
    question: 'Nas quatro frases, a parte principal é positiva ou negativa? E a tag no fim é o quê, comparada a ela?',
    rule_pt: 'A question tag repete o auxiliar da frase e inverte o sinal: frase positiva pede tag negativa, frase negativa pede tag positiva. "It\'s cold, isn\'t it?" / "It isn\'t cold, is it?". Se não houver auxiliar, entra "do/does/did": "You live here, don\'t you?". A tag serve menos para perguntar e mais para convidar o outro a concordar — por isso abre conversa tão bem. Com entonação descendente, é comentário; com entonação ascendente, é pergunta de verdade. O português resolve tudo isso com "né?", que não muda nunca — e é por isso que o brasileiro tende a escolher a tag errada.',
    practice: [
      { stem: "It's cold today, ___ it?", answer: "isn't", pt: 'Está frio hoje, né?' },
      { stem: "You're new here, ___ you?", answer: "aren't", pt: 'Você é novo aqui, né?' },
      { stem: 'You live nearby, ___ you?', answer: "don't", pt: 'Você mora perto, né?' },
      { stem: "That wasn't easy, ___ it?", answer: 'was', pt: 'Não foi fácil, né?' },
      { stem: '___ of which, how did it go?', answer: 'Speaking', pt: 'Falando nisso, como foi?' }
    ]
  },

  pronunciation: {
    focus: 'A entonação da question tag decide se é comentário ou pergunta',
    tip_pt: 'Com a voz DESCENDO no fim ("isn\'t it ↘"), a tag é um comentário: você já sabe a resposta e só quer companhia na observação. É assim que se abre conversa. Com a voz SUBINDO ("isn\'t it ↗"), vira pergunta genuína, como se você estivesse incerto. Abrir conversa com a entonação ascendente soa inseguro. E "Speaking of which" sai colado, quase como uma palavra só: /ˈspiːkɪŋəvˈwɪtʃ/.',
    minimal_pairs: [
      { a: "isn't it ↘", b: "isn't it ↗", ipa_a: 'comentário, abre conversa', ipa_b: 'pergunta genuína', pt: 'a entonação muda a função' },
      { a: 'Oh really? ↗', b: 'Oh really. ↘', ipa_a: 'interesse', ipa_b: 'ceticismo ou tédio', pt: 'subir é obrigatório aqui' },
      { a: 'Anyway ↘', b: 'Anyway ↗', ipa_a: 'encerrando', ipa_b: 'ainda continuando', pt: 'descer sinaliza a saída' }
    ],
    sentence: "Long queue today, isn't it? Oh really? Anyway, I should let you go."
  },

  l1: [
    {
      id: 'L1-ne-tag', category: 'pragmatic',
      pt_trigger: 'Fila grande hoje, né?', wrong: 'Long queue today, no?',
      correct_forms: ["Long queue today, isn't it?"],
      why_pt: 'O "né?" do português é invariável, então o brasileiro procura uma partícula única em inglês e usa "no?" ou "right?". A question tag inglesa muda conforme o verbo e o sinal da frase — é sistema, não palavra.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-fun5-longqueueisntit']
    },
    {
      id: 'L1-do-you-like-closed', category: 'pragmatic',
      pt_trigger: 'Você está gostando de Londres?', wrong: 'Do you like London?',
      correct_forms: ['How are you finding London?', 'How are you finding it so far?'],
      why_pt: 'Não é erro de gramática, é erro de conversa: "Do you like…?" se responde com "yes" e a conversa morre. "How are you finding…?" pede uma avaliação e gera resposta longa — que é o que mantém a conversa viva.',
      severity: 'minor', frequency: 'very_common', related: ['LEX-fun5-howareyoufinding']
    },
    {
      id: 'L1-leaving-without-closing', category: 'pragmatic',
      pt_trigger: '(indo embora sem avisar)', wrong: 'Bye. (e sai)',
      correct_forms: ['Anyway, I should let you go. Nice to meet you properly — I\'ll see you around.'],
      why_pt: 'Em português é aceitável encerrar com um "tchau" curto. Em inglês espera-se o anúncio da saída, um motivo que valorize o outro, e o par de despedida. Pular isso soa seco mesmo depois de uma conversa boa.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-fun5-anyway', 'LEX-fun5-ishouldletyou', 'LEX-fun5-illseeyouaround']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO serve para ABRIR conversa com um desconhecido?', options: ["Long queue today, isn't it?", 'Are you new here?', "Anyway, I should let you go.", "Cold out there, isn't it?"], answer: 'Anyway, I should let you go.', why: 'Essa encerra a conversa — é a função oposta.' },
    { prompt: 'Qual NÃO mantém a conversa viva?', options: ['Oh really?', 'How are you finding it?', 'Speaking of which…', 'Nice to meet you properly.'], answer: 'Nice to meet you properly.', why: 'Essa é fórmula de despedida, não de continuação.' },
    { prompt: 'Qual tag está ERRADA para "It\'s cold today"?', options: ["isn't it?", 'is it?', 'right?', "yeah?"], answer: 'is it?', why: 'Frase positiva pede tag negativa: "isn\'t it?". "is it?" só serviria se a frase fosse negativa.' }
  ],

  sorting: {
    title: 'Abrir, manter ou encerrar?',
    bins: [
      { key: 'open', label: 'Abrir' },
      { key: 'keep', label: 'Manter viva' },
      { key: 'close', label: 'Encerrar' }
    ],
    tokens: [
      { text: "Long queue today, isn't it?", bin: 'open', lexId: 'LEX-fun5-longqueueisntit' },
      { text: 'Are you new here?', bin: 'open', lexId: 'LEX-fun5-areyounewhere' },
      { text: 'Oh really?', bin: 'keep', lexId: 'LEX-fun5-ohreally' },
      { text: 'How are you finding it?', bin: 'keep', lexId: 'LEX-fun5-howareyoufinding' },
      { text: 'Speaking of which…', bin: 'keep', lexId: 'LEX-fun5-speakingofwhich' },
      { text: 'Anyway…', bin: 'close', lexId: 'LEX-fun5-anyway' },
      { text: 'I should let you go.', bin: 'close', lexId: 'LEX-fun5-ishouldletyou' },
      { text: "I'll see you around.", bin: 'close', lexId: 'LEX-fun5-illseeyouaround' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você está numa fila longa com um colega que mal conhece. Puxe conversa.', must_use: 'LEX-fun5-longqueueisntit', models: ["Long queue today, isn't it?", "Busy in here, isn't it?"] },
    { scaffold: 'high', situation_pt: 'A pessoa disse que começou na empresa semana passada. Reaja e devolva.', must_use: 'LEX-fun5-ohreally', models: ['Oh really? Which team are you on?', 'Oh really? How are you finding it?'] },
    { scaffold: 'mid', situation_pt: 'Ela se mudou de outra cidade há pouco. Pergunte pela experiência dela.', must_use: 'LEX-fun5-howareyoufinding', models: ['How are you finding London so far?', 'How are you finding the move?'] },
    { scaffold: 'mid', situation_pt: 'Ela falou de comida. Isso te lembrou de um restaurante. Emende o assunto.', must_use: 'LEX-fun5-speakingofwhich', models: ['Speaking of which, have you tried the place on Dean Street?', 'Speaking of which, do you know any good places nearby?'] },
    { scaffold: 'low', situation_pt: 'A conversa foi boa mas você precisa ir. Encerre em duas frases, sem soar seco.', must_use: 'LEX-fun5-ishouldletyou', models: ["Anyway, I should let you get your coffee. Nice to meet you properly — I'll see you around.", "I should let you go, but it was good to talk. See you around."] },
    { scaffold: 'low', situation_pt: 'Escreva uma conversa curta de elevador do começo ao fim: abertura, uma troca, e despedida.', must_use: 'LEX-fun5-anyway', models: ["— Slow lift today, isn't it? — Always is. — Are you new here? — Started Monday. — Oh really? How are you finding it? — Good so far. — Anyway, this is my floor. Nice to meet you properly.", "— Cold out there, isn't it? — Freezing. — Anyway, have a good one. See you around."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Long queue today, isn't it? Are you new here? Oh really? Which team are you on? How are you finding London so far? Speaking of which, have you tried the place on Dean Street? Anyway, I should let you get your coffee. Nice to meet you properly — I'll see you around.",
    translation_pt: 'Fila grande hoje, né? Você é novo aqui? É mesmo? Você está em qual time? O que você está achando de Londres até agora? Falando nisso, você já foi naquele lugar da Dean Street? Enfim, vou deixar você pegar seu café. Foi bom te conhecer de verdade — a gente se vê por aí.',
    tips_pt: 'Este trecho é uma conversa inteira em oito frases: abre, mantém e encerra. Cuide da entonação: "isn\'t it" desce, "Oh really" sobe, "Anyway" desce. Se todas saírem no mesmo tom, a função de cada uma se perde.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave uma conversa de dois minutos com um colega novo, do começo ao fim: abra com um comentário sobre algo em comum, mantenha viva com pelo menos duas reações ou perguntas, mude de assunto uma vez, e encerre com o par completo de despedida.',
    prompt_en: 'Record a full short conversation: open, keep it going, change topic once, and close properly.',
    goal: 'A conversa ter começo, meio e fim — sem morrer no meio nem terminar de repente.',
    min_length: 60,
    required_items: ['LEX-fun5-longqueueisntit', 'LEX-fun5-howareyoufinding', 'LEX-fun5-anyway', 'LEX-fun5-illseeyouaround'],
    model_answers: [
      "Long queue today, isn't it? Always is on Mondays. Are you new here? Oh really, started last week? How are you finding it so far? That's good to hear — the first month is the strange one. Speaking of which, have you found the good coffee place yet? It's the one behind the station, not the one downstairs. Anyway, I should let you get on. Nice to meet you properly — I'll see you around."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Dois apresentadores mantendo uma conversa viva por seis minutos — é literalmente a habilidade deste módulo em demonstração, com transcrição para conferir cada reação.'
    },
    {
      title: 'BBC Learning English — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios curtos sobre uma expressão de cada vez, muitos deles justamente sobre marcadores de conversa.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: question tags', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, ritmo pausado e transcrição exata, tratando das question tags — repita cada tag prestando atenção à entonação descendente.'
    }
  ]
});
