/* TRV-A1-04 · Asking for Directions (A1) */
Content.register({
  id: 'TRV-A1-04',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can stop a stranger politely and ask how to get somewhere.', pt: 'Consigo abordar um desconhecido educadamente e perguntar como chegar a um lugar.', skill: 'speaking_interaction' },
    { en: 'I can understand simple directions with turns and distances.', pt: 'Consigo entender instruções simples com curvas e distâncias.', skill: 'listening' },
    { en: 'I can confirm I understood, or ask again without panicking.', pt: 'Consigo confirmar que entendi, ou perguntar de novo sem entrar em pânico.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você está perdido numa cidade estrangeira e o celular está sem bateria. Quem você aborda primeiro, e o que diz na primeira frase?',
    prompt_en: 'You are lost, your phone is dead. Who do you approach, and what is your first sentence?'
  },

  audio: {
    accent: 'AmE', wpm: 118,
    lines: [
      { speaker: 'You', text: "Excuse me, sorry — how do I get to the train station?", me: true },
      { speaker: 'Local', text: "The train station? Sure. Go straight down this street for about two blocks." },
      { speaker: 'You', text: "Two blocks, okay.", me: true },
      { speaker: 'Local', text: "Then turn left at the traffic lights. It's right there on your right — you can't miss it." },
      { speaker: 'You', text: "Sorry, left at the lights?", me: true },
      { speaker: 'Local', text: "Left at the lights, yeah. Big grey building." },
      { speaker: 'You', text: "Got it. Is it far?", me: true },
      { speaker: 'Local', text: "Nah, it's just around the corner. Five minutes, tops." },
      { speaker: 'You', text: "Perfect. Thank you so much!", me: true },
      { speaker: 'Local', text: "No problem. Have a good one!" }
    ]
  },

  text: {
    genre: 'article', title: 'You Do Not Need to Understand Everything', coverage: 96,
    body: [
      'Asking for directions is the most useful conversation a beginner can master, because it has a fixed shape and the other person wants to help you. The whole exchange is four moves: stop them, ask, listen for two or three key words, confirm.',
      'Stopping someone is one word plus one sentence: "[[Excuse me]]" and then your question. The most useful question is "[[How do I get to]]…?" It works for everything — a street, a museum, a station. "[[Where is]]…?" also works but sounds slightly more abrupt on its own, so most people soften it: "Excuse me, where\'s the bathroom?"',
      'Now the important part. You will not understand every word of the answer, and you do not need to. Directions run on about six items: "[[go straight]]", "[[turn left]]" or "turn right", "[[blocks]]" (American) or "streets", "[[on your left]] / on your right", and landmarks like the traffic lights or the corner. Catch two of those and you can move. Catch none and you simply ask again.',
      'That is the fourth move, and it is where learners freeze. Repeating the part you caught is the fastest fix: "Sorry, left at the lights?" This is not a failure — native speakers do it constantly, because directions are hard for everyone. Two more phrases finish the job. "[[Is it far?]]" gets you the distance, and "[[You can\'t miss it]]" is what people say when the place is obvious once you arrive. And when someone says "[[just around the corner]]", relax: you are close.'
    ],
    glossary: [
      { word: 'landmarks', en: 'easily recognized things you use to find your way', pt: 'pontos de referência' },
      { word: 'abrupt', en: 'sudden, in a way that can feel rude', pt: 'brusco' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main advice about asking for directions?',
      options: [
        { text: 'You only need to catch a few key words, not everything.', correct: true },
        { text: 'You should memorize the whole answer before moving.', correct: false },
        { text: 'You should avoid asking strangers.', correct: false }
      ], answer: 'You only need to catch a few key words, not everything.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which question does the text call the most useful?',
      options: [
        { text: 'How do I get to…?', correct: true },
        { text: 'Is it far?', correct: false },
        { text: 'Can you help me?', correct: false }
      ], answer: 'How do I get to…?', evidence: 'The most useful question is "How do I get to…?"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does the text suggest doing if you did not understand?',
      options: [
        { text: 'Repeat the part you caught as a question.', correct: true },
        { text: 'Say thank you and walk away.', correct: false },
        { text: 'Ask a different person immediately.', correct: false }
      ], answer: 'Repeat the part you caught as a question.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'What does "just around the corner" tell you?',
      options: [
        { text: 'That you are very close.', correct: true },
        { text: 'That you need to take a bus.', correct: false },
        { text: 'That the place is closed.', correct: false }
      ], answer: 'That you are very close.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says asking someone to repeat is a sign of failure.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'This is not a failure — native speakers do it constantly.'
    }
  ],

  items: [
    {
      id: 'LEX-trv4-howdoigetto', form: 'How do I get to…?', type: 'chunk', ipa: '/ˌhaʊ duː aɪ ˈɡet tuː/',
      meaning_en: 'Ask for the route to a place.',
      meaning_pt: 'Como eu chego a…?', register: 'neutral', freq: 'high', functions: ['asking_directions'],
      pattern: 'How do I get to + [LUGAR]?',
      usage_note: 'A pergunta mais versátil do módulo: serve para rua, prédio, estação, qualquer lugar. Na fala rápida vira "how d\'I get to".',
      examples: [
        { en: 'How do I get to the train station?', pt: 'Como eu chego à estação de trem?' },
        { en: 'How do I get to Main Street from here?', pt: 'Como eu chego à Main Street daqui?' }
      ]
    },
    {
      id: 'LEX-trv4-gostraight', form: 'Go straight', type: 'chunk', ipa: '/ˌɡəʊ ˈstreɪt/',
      meaning_en: 'Continue forward without turning.',
      meaning_pt: 'Siga em frente.', register: 'neutral', freq: 'high', functions: ['giving_directions'],
      pattern: 'Go straight + [down this street / for two blocks]',
      usage_note: '"Straight" é reto, não "estrada". Muito comum ouvir "go straight ahead" — é a mesma coisa, com ênfase.',
      examples: [
        { en: 'Go straight down this street.', pt: 'Siga reto por esta rua.' },
        { en: 'Go straight for about two blocks.', pt: 'Siga reto por uns dois quarteirões.' }
      ]
    },
    {
      id: 'LEX-trv4-turnleft', form: 'Turn left / turn right', type: 'chunk', ipa: '/ˌtɜːn ˈleft/',
      meaning_en: 'Change direction to the left or right.',
      meaning_pt: 'Vire à esquerda / à direita.', register: 'neutral', freq: 'high', functions: ['giving_directions'],
      pattern: 'Turn left + at + [PONTO DE REFERÊNCIA]',
      usage_note: 'O ponto de referência vem com "at": at the lights, at the corner, at the bank. Se você só captar "left" e "lights", já consegue andar.',
      examples: [
        { en: 'Turn left at the traffic lights.', pt: 'Vire à esquerda no semáforo.' },
        { en: 'Turn right at the corner.', pt: 'Vire à direita na esquina.' }
      ]
    },
    {
      id: 'LEX-trv4-blocks', form: 'two blocks', type: 'chunk', ipa: '/ˌtuː ˈblɒks/',
      meaning_en: 'Two sections of street between crossings.',
      meaning_pt: 'dois quarteirões', register: 'neutral', freq: 'high', functions: ['giving_directions'],
      usage_note: '"Block" é a unidade de distância americana por excelência. No Reino Unido as pessoas contam ruas ou usam minutos a pé, raramente "blocks".',
      examples: [
        { en: "It's two blocks from here.", pt: 'Fica a dois quarteirões daqui.' },
        { en: 'Go straight for about three blocks.', pt: 'Siga reto uns três quarteirões.' }
      ]
    },
    {
      id: 'LEX-trv4-onyourleft', form: "It's on your left", type: 'chunk', ipa: '/ɪts ɒn jɔː ˈleft/',
      meaning_en: 'The place will appear on your left side.',
      meaning_pt: 'Fica à sua esquerda.', register: 'neutral', freq: 'high', functions: ['giving_directions'],
      pattern: "It's on your + [left / right]",
      usage_note: 'Note o "your": a referência é sempre a pessoa andando, não o mapa. "On your right" ≠ "to the right" (que seria a direção da curva).',
      examples: [
        { en: "It's on your left, next to the bank.", pt: 'Fica à sua esquerda, do lado do banco.' },
        { en: "It's right there on your right.", pt: 'Fica bem ali à sua direita.' }
      ]
    },
    {
      id: 'LEX-trv4-isitfar', form: 'Is it far?', type: 'chunk', ipa: '/ˌɪz ɪt ˈfɑː/',
      meaning_en: 'Ask about the distance.',
      meaning_pt: 'É longe?', register: 'neutral', freq: 'high', functions: ['asking_directions'],
      usage_note: 'Pergunta curtíssima e altamente rentável: decide se você vai a pé ou pega transporte. Resposta comum: "Nah, five minutes".',
      examples: [
        { en: 'Is it far from here?', pt: 'É longe daqui?' },
        { en: '— Is it far? — No, five minutes.', pt: '— É longe? — Não, cinco minutos.' }
      ]
    },
    {
      id: 'LEX-trv4-aroundthecorner', form: 'just around the corner', type: 'chunk', ipa: '/dʒʌst əˌraʊnd ðə ˈkɔːnə/',
      meaning_en: 'Very close — a few steps away.',
      meaning_pt: 'logo ali na esquina / pertinho', register: 'informal', freq: 'high', functions: ['giving_directions'],
      usage_note: 'Nem sempre literal: muitas vezes significa só "bem perto", não exatamente virando a esquina. Se ouvir isso, relaxe — você chegou.',
      examples: [
        { en: "It's just around the corner.", pt: 'É logo ali na esquina.' },
        { en: "The pharmacy is just around the corner from here.", pt: 'A farmácia fica pertinho daqui.' }
      ]
    },
    {
      id: 'LEX-trv4-cantmissit', form: "You can't miss it", type: 'chunk', ipa: '/juː ˌkɑːnt ˈmɪs ɪt/',
      meaning_en: 'It is so visible you will definitely find it.',
      meaning_pt: 'Não tem como errar. / Você vai ver na hora.', register: 'informal', freq: 'high', functions: ['giving_directions'],
      usage_note: 'Fecha quase toda instrução de rua em inglês. É tranquilizador: significa que o lugar é grande ou óbvio quando você chega perto.',
      examples: [
        { en: "It's the big grey building — you can't miss it.", pt: 'É o prédio grande cinza — não tem como errar.' },
        { en: "Turn left and you can't miss it.", pt: 'Vire à esquerda e você vai ver na hora.' }
      ]
    },
    {
      id: 'LEX-trv4-trafficlights', form: 'the traffic lights', type: 'chunk', ipa: '/ðə ˈtræfɪk laɪts/',
      meaning_en: 'The signal at a road crossing.',
      meaning_pt: 'o semáforo', register: 'neutral', freq: 'high', functions: ['giving_directions'],
      usage_note: 'Britânicos dizem "traffic lights" ou só "the lights"; americanos costumam dizer "the light" ou "the stoplight". É o ponto de referência mais usado em instruções.',
      examples: [
        { en: 'Turn left at the traffic lights.', pt: 'Vire à esquerda no semáforo.' },
        { en: "Go past the lights and it's on your right.", pt: 'Passe o semáforo e fica à sua direita.' }
      ]
    },
    {
      id: 'LEX-trv4-haveagoodone', form: 'Have a good one!', type: 'chunk', ipa: '/ˌhæv ə ˈɡʊd wʌn/',
      meaning_en: 'Friendly goodbye to a stranger — "have a good day."',
      meaning_pt: 'Tenha um bom dia! / Até mais!', register: 'informal', freq: 'high', functions: ['closing_conversation'],
      usage_note: 'Muito comum em AmE entre desconhecidos — atendentes, motoristas, quem te ajudou na rua. O "one" substitui day/evening, então serve a qualquer hora.',
      examples: [
        { en: 'Thanks! — No problem, have a good one!', pt: 'Obrigado! — De nada, tenha um bom dia!' },
        { en: 'Have a good one!', pt: 'Até mais!' }
      ]
    }
  ],

  recycled: ['LEX-p0-excuseme', 'LEX-p0-sayagain', 'LEX-p0-thankyou', 'LEX-p0-noproblem', 'LEX-trv-whereis', 'LEX-fun-didntcatch'],

  grammar: {
    id: 'GRM-imperative-directions',
    name_pt: 'O imperativo das instruções: sem sujeito, sem "to"',
    noticing: [
      "[[Go]] straight down this street.",
      "[[Turn]] left at the lights.",
      "[[Take]] the second right.",
      "[[Cross]] the street and it's there."
    ],
    question: 'Nenhuma dessas frases tem sujeito. Onde foi parar o "you" — e por que não é "to go"?',
    rule_pt: 'Instruções em inglês usam o imperativo: o verbo puro, sem sujeito e sem "to". "Go straight", nunca "You go straight" nem "To go straight". É a forma mais curta possível, e é por isso que instruções soam rápidas — cada uma tem duas ou três palavras. Para negar, use "don\'t": "Don\'t turn here". E para suavizar, os falantes acrescentam "just" na frente: "Just go straight" soa mais gentil que "Go straight", sem mudar o sentido.',
    practice: [
      { stem: "___ straight down this street.", answer: 'Go', pt: 'Siga reto por esta rua.' },
      { stem: "___ left at the traffic lights.", answer: 'Turn', pt: 'Vire à esquerda no semáforo.' },
      { stem: "___ the second street on your right.", answer: 'Take', pt: 'Pegue a segunda rua à direita.' },
      { stem: "___ turn here — it's the next one.", answer: "Don't", pt: 'Não vire aqui — é a próxima.' }
    ]
  },

  pronunciation: {
    focus: 'Ouvir a diferença entre "left" e "right" quando a pessoa fala rápido',
    tip_pt: 'Na hora do aperto, os dois sons que decidem seu caminho são /l/ e /r/. O /r/ do inglês não vibra: a língua se curva para trás sem tocar o céu da boca — nada do "rr" carioca nem do "r" paulista de "porta". Já o /l/ toca os dentes. Treine também "straight": um bloco só, sem vogal antes do /s/ e sem soltar vogal depois do /t/. E cuidado com "walk" /wɔːk/ × "work" /wɜːk/ — trocar os dois muda completamente a instrução.',
    minimal_pairs: [
      { a: 'left', b: 'right', ipa_a: '/left/', ipa_b: '/raɪt/', pt: 'os dois que decidem seu caminho' },
      { a: 'walk', b: 'work', ipa_a: '/wɔːk/', ipa_b: '/wɜːk/', pt: 'caminhar × trabalhar' },
      { a: 'straight', b: 'estraight', ipa_a: '/streɪt/', ipa_b: '/isˈtreɪt/', pt: 'sem vogal antes do /s/' },
      { a: 'corner', b: 'córner', ipa_a: '/ˈkɔːnə/', ipa_b: '/ˈkɔrneri/', pt: 'sem vogal extra no fim' }
    ],
    sentence: "Go straight for two blocks, then turn left at the lights. It's on your right — you can't miss it."
  },

  l1: [
    {
      id: 'L1-directions-where-alone', category: 'pragmatic',
      pt_trigger: 'Abordar um desconhecido perguntando direto onde fica algo.', wrong: 'Where is the station? (sem nada antes)',
      correct_forms: ['Excuse me, how do I get to the station?', "Excuse me — sorry, where's the station?"],
      why_pt: 'Em português, "onde fica a estação?" com entonação simpática já basta. Em inglês, abordar sem "Excuse me" soa a exigência, não a pedido. A palavra custa meio segundo e muda a recepção inteira.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-trv4-howdoigetto', 'LEX-p0-excuseme']
    },
    {
      id: 'L1-directions-freeze', category: 'strategic',
      pt_trigger: 'Não entender a instrução e agradecer fingindo que entendeu.', wrong: 'Ah… yes, thank you! (e sai andando perdido)',
      correct_forms: ['Sorry, left at the lights?', "Sorry, could you say that again?"],
      why_pt: 'O reflexo de não incomodar faz o aluno sair sem a informação. Repetir o pedaço que você captou, em tom de pergunta, é rápido, educado e resolve — e é exatamente o que nativos fazem entre si.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-p0-sayagain', 'LEX-fun-didntcatch']
    },
    {
      id: 'L1-directions-straight', category: 'lexical',
      pt_trigger: 'Siga em frente.', wrong: 'Follow in front. · Go in front. · Follow straight.',
      correct_forms: ['Go straight.', 'Go straight ahead.'],
      why_pt: 'Tradução literal de "siga em frente" não funciona: "follow" precisa de objeto (seguir alguém) e "in front" é posição, não direção. A fórmula fixa é "go straight".',
      severity: 'blocks_meaning', frequency: 'common',
      related: ['LEX-trv4-gostraight']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas NÃO é uma distância ou proximidade?', options: ['two blocks', 'just around the corner', 'five minutes', 'turn left'], answer: 'turn left', why: 'É direção, não distância. As outras três respondem "é longe?".' },
    { prompt: 'Você não entendeu a instrução. Qual é a melhor reação?', options: ['Sorry, left at the lights?', 'Yes, thank you!', 'Okay, bye.', 'I understand everything.'], answer: 'Sorry, left at the lights?', why: 'Repete o pedaço captado em tom de pergunta — rápido e educado. As outras te deixam perdido.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Aborde alguém na rua e pergunte como chegar à estação de trem.', must_use: 'LEX-trv4-howdoigetto', models: ['Excuse me, how do I get to the train station?', 'Sorry — how do I get to the station from here?'] },
    { scaffold: 'high', situation_pt: 'Você quer saber se dá para ir a pé.', must_use: 'LEX-trv4-isitfar', models: ['Is it far?', 'Is it far from here? Can I walk?'] },
    { scaffold: 'mid', situation_pt: 'A pessoa falou rápido e você só captou "left" e "lights". Confirme.', must_use: 'LEX-p0-sayagain', models: ['Sorry, left at the lights?', "Sorry, could you say that again? Left at the lights?"] },
    { scaffold: 'mid', situation_pt: 'Agora você é quem ajuda: mande alguém seguir reto dois quarteirões e virar à direita na esquina.', must_use: 'LEX-trv4-gostraight', models: ['Go straight for two blocks, then turn right at the corner.', "Go straight down this street, turn right at the corner. It's on your left."] },
    { scaffold: 'low', situation_pt: 'Escreva a conversa completa: abordar, perguntar, ouvir a instrução, confirmar o que entendeu e agradecer.', must_use: 'LEX-trv4-cantmissit', models: ["— Excuse me, how do I get to the museum? — Go straight two blocks and turn left at the lights. It's on your right, you can't miss it. — Sorry, left at the lights? — That's right. — Got it, thank you so much!", "— Excuse me, is the pharmacy far? — Nah, just around the corner. Turn right and you can't miss it. — Perfect, thanks! — Have a good one!"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Excuse me, sorry — how do I get to the train station? Go straight down this street for about two blocks, then turn left at the traffic lights. It's right there on your right — you can't miss it. Sorry, left at the lights? Left at the lights, yeah. Is it far? Nah, it's just around the corner.",
    translation_pt: 'Com licença, desculpa — como eu chego à estação de trem? Siga reto por esta rua uns dois quarteirões, depois vire à esquerda no semáforo. Fica bem ali à sua direita — não tem como errar. Desculpa, esquerda no semáforo? Esquerda no semáforo, isso. É longe? Não, é logo ali na esquina.',
    tips_pt: 'Repare que a confirmação ("Sorry, left at the lights?") sobe no fim, como pergunta, e é só um pedaço da frase — não a frase inteira. Treine essa entonação: é ela que transforma "não entendi" em algo natural em vez de constrangedor.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 45 segundos fazendo os dois papéis: primeiro você aborda alguém e pergunta como chegar a um lugar, confirmando o que entendeu; depois você inverte e dá instruções a um turista para chegar da sua casa até o mercado mais próximo.',
    prompt_en: 'Record 45 seconds: first ask for directions, then give directions from your home to the nearest supermarket.',
    goal: 'Uma troca em que os dois lados ficam claros — inclusive a parte de confirmar.',
    min_length: 45,
    required_items: ['LEX-trv4-howdoigetto', 'LEX-trv4-gostraight', 'LEX-trv4-turnleft'],
    model_answers: [
      "Excuse me, sorry — how do I get to the train station? … Two blocks, then left at the lights? Got it. Is it far? … Perfect, thank you so much! Okay, now the other way: from my building, go straight down this street for about three blocks. Turn right at the traffic lights — there's a bank on the corner. The supermarket is on your left. It's a big green sign, you can't miss it. It's maybe five minutes on foot.",
      "Excuse me, how do I get to the museum from here? … Sorry, could you say that again? … Straight, then left at the corner. Okay, got it. Is it far? … Great, thanks! And to the supermarket from my place: just go straight, take the second street on your right, and it's right there on your left, just around the corner. You can't miss it."
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English: asking for directions', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Fala deliberadamente lenta e transcrição completa. Direções são o tipo de input em que entender 60% já resolve — este material deixa você treinar isso sem estresse.'
    },
    {
      title: 'BBC Learning English — Real Easy English', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Contraponto britânico essencial aqui: os britânicos raramente contam "blocks" e usam mais minutos a pé e nomes de rua. Vale ouvir as duas convenções.'
    },
    {
      title: 'Extra English — os personagens se perdendo pela cidade', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Sitcom escrita para aprendizes, com roteiro simples e muita movimentação pela cidade. Gratuita no YouTube com legendas em inglês.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita as instruções em voz alta até "straight", "left" e "right" saírem sem hesitação — na rua você não terá tempo de pensar.'
    }
  ]
});
