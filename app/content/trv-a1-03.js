/* TRV-A1-03 · Hotel Check-in (A1) */
Content.register({
  id: 'TRV-A1-03',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can check in to a hotel and answer the standard questions.', pt: 'Consigo fazer check-in num hotel e responder as perguntas padrão.', skill: 'speaking_interaction' },
    { en: 'I can ask about breakfast, wifi and check-out time.', pt: 'Consigo perguntar sobre café da manhã, wifi e horário de saída.', skill: 'speaking_interaction' },
    { en: 'I can report a problem with my room politely.', pt: 'Consigo relatar um problema no quarto com educação.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você chega num hotel no exterior às onze da noite, cansado. Quais três perguntas você precisa fazer antes de subir para o quarto?',
    prompt_en: 'You arrive at a hotel abroad at 11pm, exhausted. What three questions do you need to ask?'
  },

  audio: {
    accent: 'AmE', wpm: 133,
    lines: [
      { speaker: 'Front desk', text: "Good evening! Checking in?" },
      { speaker: 'You', text: "Yes, I have a reservation under André Silva.", me: true },
      { speaker: 'Front desk', text: "Let me look… Silva, two nights, one guest. Is that right?" },
      { speaker: 'You', text: "That's right.", me: true },
      { speaker: 'Front desk', text: "Great. Could I see your passport, please?" },
      { speaker: 'You', text: "Here you go.", me: true },
      { speaker: 'Front desk', text: "Thank you. You're in room three-oh-four, on the third floor." },
      { speaker: 'You', text: "Three-oh-four, got it. What time is breakfast?", me: true },
      { speaker: 'Front desk', text: "Seven to ten, in the room behind you." },
      { speaker: 'You', text: "Perfect. And is wifi included?", me: true },
      { speaker: 'Front desk', text: "It is. The password is on the card in your key envelope." },
      { speaker: 'You', text: "Great. What time is check-out?", me: true },
      { speaker: 'Front desk', text: "Eleven, but we can hold your bags after that." },
      { speaker: 'You', text: "That's really helpful. Thank you!", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Arriving Tired, in a Language That Is Not Yours', coverage: 96,
    body: [
      'Hotel check-in is the moment when travel English gets tested at the worst possible time: you are tired, carrying bags, and often it is late. The good news is that this exchange is almost completely fixed. Four things happen, always in the same order.',
      'First, they confirm who you are: "[[Checking in?]]" and "Do you have a [[reservation]]?" The answer is your name and, usefully, the phrase "[[under]]" — a booking is held "under" a name: "I have a reservation under Silva." Then they will ask for identification: "[[Could I see your passport?]]" This is routine, not suspicion.',
      'Second, they confirm the booking details out loud: "two nights, one guest, is that right?" This is your chance to catch an error before it becomes a problem — listen for the number of nights and the number of people.',
      'Third, the room. "You\'re in [[room three-oh-four]], on the third [[floor]]." Room numbers come digit by digit, with "oh" for zero, exactly as in phone numbers. And be careful with floors: in the United States the ground level is the "first floor", but in the UK and most of Europe the ground level is the "[[ground floor]]" and the one above it is the first. That single difference sends travellers to the wrong corridor constantly.',
      'Fourth, the questions you should always ask, because the answers cost money if you get them wrong: "[[What time is breakfast?]]", "[[Is wifi included?]]", "[[What time is check-out?]]" Add one more if you arrive early or leave late: "[[Can you hold my bags?]]" — hotels almost always can, and almost never volunteer it.',
      'If something is wrong with the room, the pattern is the one you already know from household problems: describe the behaviour, not your annoyance. "The air conditioning [[isn\'t working]]", "there\'s no [[hot water]]", "the room [[next door]] is very loud." Then the fix: "[[Could I change rooms?]]" Front desks deal with this every day and are rarely surprised.'
    ],
    glossary: [
      { word: 'front desk', en: 'the hotel reception counter', pt: 'recepção' },
      { word: 'volunteer', en: 'offer information without being asked', pt: 'oferecer espontaneamente' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer say check-in is tested at the worst time?',
      options: [
        { text: 'Because you are tired, carrying bags, and often arriving late.', correct: true },
        { text: 'Because hotel staff speak unusually fast.', correct: false },
        { text: 'Because the vocabulary is very rare.', correct: false }
      ], answer: 'You are tired and arriving late.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How is a booking held, in English?',
      options: [
        { text: '"Under" a name.', correct: true },
        { text: '"On" a name.', correct: false },
        { text: '"With" a name.', correct: false }
      ], answer: 'Under a name.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the "first floor" in the UK?',
      options: [
        { text: 'The floor above ground level.', correct: true },
        { text: 'The ground level itself.', correct: false },
        { text: 'The top floor.', correct: false }
      ], answer: 'The floor above ground level.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does the text say hotels rarely volunteer?',
      options: [
        { text: 'That they can hold your bags.', correct: true },
        { text: 'The wifi password.', correct: false },
        { text: 'The breakfast time.', correct: false }
      ], answer: 'That they can hold your bags.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say to listen carefully when the booking is read aloud?',
      options: [
        { text: 'To catch an error before it becomes a problem.', correct: true },
        { text: 'Because you must repeat it back word for word.', correct: false },
        { text: 'Because it is a legal requirement.', correct: false }
      ], answer: 'To catch errors early.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text suggests that asking to change rooms is unusual and awkward.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'Front desks deal with this every day and are rarely surprised.'
    }
  ],

  items: [
    {
      id: 'LEX-trv3-reservationunder', form: 'I have a reservation under…', type: 'chunk', ipa: '/aɪ ˌhæv ə ˌrezəˈveɪʃn ˈʌndə/',
      meaning_en: 'State that a booking exists in your name.',
      meaning_pt: 'Tenho uma reserva em nome de…', register: 'neutral', freq: 'high', functions: ['travel'],
      pattern: 'I have a reservation under + [SOBRENOME]',
      usage_note: 'A preposição é "under", não "in" nem "on". No Reino Unido também se diz "booking" em vez de "reservation".',
      examples: [
        { en: 'I have a reservation under Silva.', pt: 'Tenho uma reserva em nome de Silva.' },
        { en: "It's under my last name, Silva. S-I-L-V-A.", pt: 'Está no meu sobrenome, Silva.' }
      ]
    },
    {
      id: 'LEX-trv3-checkingin', form: 'Checking in?', type: 'chunk', ipa: '/ˈtʃekɪŋ ˈɪn/',
      meaning_en: 'Front desk opening question.',
      meaning_pt: 'Vai fazer check-in?', register: 'informal', freq: 'high', functions: ['travel'],
      usage_note: 'Fala de recepcionista, encurtada de "Are you checking in?". Resposta: "Yes, I have a reservation under…".',
      examples: [
        { en: '— Checking in? — Yes, under Silva.', pt: '— Check-in? — Sim, em nome de Silva.' },
        { en: "I'd like to check in, please.", pt: 'Gostaria de fazer o check-in, por favor.' }
      ]
    },
    {
      id: 'LEX-trv3-couldiseeyourpassport', form: 'Could I see your passport?', type: 'chunk', ipa: '/kʊd aɪ ˈsiː jɔː ˈpɑːspɔːt/',
      meaning_en: 'Request identification.',
      meaning_pt: 'Posso ver seu passaporte?', register: 'formal', freq: 'high', functions: ['travel'],
      usage_note: 'Procedimento de rotina em qualquer hotel. Resposta padrão: "Here you go" — o mesmo chunk usado ao entregar qualquer coisa.',
      examples: [
        { en: 'Could I see your passport, please?', pt: 'Posso ver seu passaporte, por favor?' },
        { en: 'Could I see some ID?', pt: 'Posso ver um documento?' }
      ]
    },
    {
      id: 'LEX-trv3-whattimeisbreakfast', form: 'What time is breakfast?', type: 'chunk', ipa: '/ˌwɒt ˈtaɪm ɪz ˈbrekfəst/',
      meaning_en: 'Ask when breakfast is served.',
      meaning_pt: 'Que horas é o café da manhã?', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: 'Resposta típica vem como intervalo: "seven to ten". Pergunte também "Is breakfast included?" — nem sempre está.',
      examples: [
        { en: 'What time is breakfast?', pt: 'Que horas é o café da manhã?' },
        { en: 'Is breakfast included?', pt: 'O café da manhã está incluso?' }
      ]
    },
    {
      id: 'LEX-trv3-iswifiincluded', form: 'Is wifi included?', type: 'chunk', ipa: '/ɪz ˈwaɪfaɪ ɪnˈkluːdɪd/',
      meaning_en: 'Ask whether internet costs extra.',
      meaning_pt: 'O wifi está incluso?', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: '"Included" serve para tudo que pode ou não estar no preço: breakfast, wifi, parking, taxes. Pergunta que evita surpresa na conta.',
      examples: [
        { en: 'Is wifi included?', pt: 'O wifi está incluso?' },
        { en: 'Is parking included, or is it extra?', pt: 'O estacionamento está incluso ou é à parte?' }
      ]
    },
    {
      id: 'LEX-trv3-whattimeischeckout', form: 'What time is check-out?', type: 'chunk', ipa: '/ˌwɒt ˈtaɪm ɪz ˈtʃekaʊt/',
      meaning_en: 'Ask when you must leave the room.',
      meaning_pt: 'Que horas é o check-out?', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: 'Como substantivo leva hífen ("check-out"); como verbo é separado ("to check out"). Sair depois do horário costuma gerar cobrança.',
      examples: [
        { en: 'What time is check-out?', pt: 'Que horas é o check-out?' },
        { en: 'Could I have a late check-out?', pt: 'Poderia ter um check-out mais tarde?' }
      ]
    },
    {
      id: 'LEX-trv3-canyouholdmybags', form: 'Can you hold my bags?', type: 'chunk', ipa: '/kən juː ˈhəʊld maɪ ˈbæɡz/',
      meaning_en: 'Ask the hotel to store luggage.',
      meaning_pt: 'Vocês podem guardar minhas malas?', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: 'Serviço quase universal e quase sempre gratuito — mas raramente oferecido sem que você pergunte. Também "store my luggage".',
      examples: [
        { en: 'Can you hold my bags until three?', pt: 'Podem guardar minhas malas até as três?' },
        { en: 'Could I leave my luggage here after check-out?', pt: 'Posso deixar minha bagagem aqui depois do check-out?' }
      ]
    },
    {
      id: 'LEX-trv3-groundfloor', form: 'ground floor / first floor', type: 'chunk', ipa: '/ˈɡraʊnd flɔː/',
      meaning_en: 'Street level, and the level above it.',
      meaning_pt: 'térreo / primeiro andar', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: '⚠️ Diferença real entre variedades: no Reino Unido, "ground floor" é o térreo e "first floor" é o 1º andar. Nos EUA, "first floor" JÁ é o térreo.',
      examples: [
        { en: "Breakfast is on the ground floor.", pt: 'O café da manhã é no térreo.' },
        { en: "You're on the third floor.", pt: 'Você está no terceiro andar.' }
      ]
    },
    {
      id: 'LEX-trv3-thereisno', form: "There's no + [COISA]", type: 'grammar_pattern', ipa: '/ðeəz ˈnəʊ/',
      meaning_en: 'Report that something is missing.',
      meaning_pt: 'Não tem / Está faltando…', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      pattern: "There's no + [SUBSTANTIVO]",
      usage_note: 'Estrutura direta para relatar falta: there\'s no hot water, no towels, no soap. Com plural também funciona: "there are no towels".',
      examples: [
        { en: "There's no hot water in my room.", pt: 'Não tem água quente no meu quarto.' },
        { en: "There are no towels in the bathroom.", pt: 'Não tem toalhas no banheiro.' }
      ]
    },
    {
      id: 'LEX-trv3-couldichangerooms', form: 'Could I change rooms?', type: 'chunk', ipa: '/kʊd aɪ ˈtʃeɪndʒ ˈruːmz/',
      meaning_en: 'Ask to be moved to a different room.',
      meaning_pt: 'Eu poderia trocar de quarto?', register: 'neutral', freq: 'medium', functions: ['reporting_problems'],
      usage_note: 'Note o plural "rooms" na expressão fixa. Peça depois de descrever o problema — o problema justifica o pedido.',
      examples: [
        { en: 'Could I change rooms, if possible?', pt: 'Eu poderia trocar de quarto, se possível?' },
        { en: "The room next door is very loud — could I change rooms?", pt: 'O quarto ao lado está muito barulhento — posso trocar?' }
      ]
    }
  ],

  recycled: ['LEX-trv-checkingbags', 'LEX-trv-whereis', 'LEX-day2-fiveoh', 'LEX-day2-gotit', 'LEX-hom-notworking', 'LEX-foo-hereyougo', 'LEX-fun2-sorrytobother', 'LEX-day2-onthe'],

  grammar: {
    id: 'GRM-there-is-are',
    name_pt: 'There is / There are: dizer que algo existe (ou falta)',
    noticing: [
      "[[There's]] no hot water in my room.",
      "[[There are]] no towels in the bathroom.",
      "[[Is there]] a lift?",
      "[[There's]] a card in your key envelope."
    ],
    question: 'Duas formas, singular e plural. E repare como a pergunta muda a ordem.',
    rule_pt: '**There is** (contraído "there\'s") para singular e incontável; **there are** para plural. Em pergunta, inverte-se: "Is there a lift?", "Are there any towels?". Em negativa: "There isn\'t a lift" ou "There\'s no lift" — as duas funcionam, e a segunda é mais enfática. O "there" aqui não significa "lá": é uma palavra vazia, só para segurar a posição do sujeito. Em português dizemos "tem água quente?" ou "há toalhas?" — sem sujeito. É por isso que o brasileiro esquece o "there" e diz "Is a lift?", que em inglês fica incompreensível.',
    practice: [
      { stem: "___ no hot water in my room.", answer: "There's", alts: ['There is'], pt: 'Não tem água quente no meu quarto.' },
      { stem: "___ no towels in the bathroom.", answer: 'There are', pt: 'Não tem toalhas no banheiro.' },
      { stem: "___ there a lift?", answer: 'Is', pt: 'Tem elevador?' },
      { stem: "___ a card in the envelope.", answer: "There's", alts: ['There is'], pt: 'Tem um cartão no envelope.' }
    ]
  },

  pronunciation: {
    focus: 'Números de quarto e palavras de hotel que enganam',
    tip_pt: 'Duas coisas. Números de quarto vêm dígito a dígito, com "oh" para zero: "three-oh-four" é 304, não "trezentos e quatro". Treine ouvir isso, porque é como você vai receber a informação. E cuidado com o vocabulário: "buffet" é /ˈbʌfeɪ/ ou /bəˈfeɪ/, com o "t" mudo; "suite" soa exatamente como "sweet", /swiːt/; e "receipt" mantém o "p" mudo, /rɪˈsiːt/.',
    minimal_pairs: [
      { a: 'three-oh-four', b: 'three hundred four', ipa_a: '/θriː əʊ ˈfɔː/', ipa_b: '/θriː ˈhʌndrəd fɔː/', pt: 'como se diz nº de quarto' },
      { a: 'suite', b: 'suit', ipa_a: '/swiːt/', ipa_b: '/suːt/', pt: 'suíte × terno' },
      { a: 'buffet', b: 'buffet (lendo o t)', ipa_a: '/ˈbʌfeɪ/', ipa_b: '/ˈbʌfet/', pt: 'o "t" final é mudo' },
      { a: 'floor', b: 'flour', ipa_a: '/flɔː/', ipa_b: '/ˈflaʊə/', pt: 'andar × farinha' }
    ],
    sentence: "I have a reservation under Silva. Room three-oh-four, third floor. What time is breakfast?"
  },

  l1: [
    {
      id: 'L1-hotel-missing-there', category: 'grammatical',
      pt_trigger: 'Tem elevador? / Não tem água quente.', wrong: 'Is a lift? · Have a lift? · Not have hot water.',
      correct_forms: ['Is there a lift?', "There's no hot water."],
      why_pt: 'O português dispensa sujeito ("tem elevador?"). O inglês exige o "there" como sujeito formal. Sem ele, a frase não se sustenta gramaticalmente.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-trv3-thereisno']
    },
    {
      id: 'L1-hotel-reservation-in', category: 'grammatical',
      pt_trigger: 'Tenho uma reserva em nome de Silva.', wrong: 'I have a reservation in the name Silva. · Reservation on Silva.',
      correct_forms: ['I have a reservation under Silva.', "It's under the name Silva."],
      why_pt: 'A preposição fixa é "under". "In the name of" existe mas soa formal e datado; "on" está errado. Detalhe pequeno, mas dito em todo check-in.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-trv3-reservationunder']
    },
    {
      id: 'L1-hotel-floor-confusion', category: 'cultural',
      pt_trigger: 'Ir para o primeiro andar num hotel em Londres.', wrong: 'Entender "first floor" como térreo (padrão brasileiro/americano)',
      correct_forms: ['No Reino Unido: ground floor = térreo, first floor = 1º andar acima', 'Nos EUA: first floor = térreo'],
      why_pt: 'Não é erro de língua, é diferença de sistema — e manda o viajante para o corredor errado. Na dúvida, pergunte: "Is that the ground floor?"',
      severity: 'blocks_meaning', frequency: 'common',
      related: ['LEX-trv3-groundfloor']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual está correto?', options: ["There's no hot water", 'Not have hot water', 'Is no hot water', 'Have no hot water'], answer: "There's no hot water", why: 'O inglês precisa do sujeito formal "there".' },
    { prompt: 'No Reino Unido, onde fica o "first floor"?', options: ['Um andar acima do térreo', 'No térreo', 'No último andar', 'No subsolo'], answer: 'Um andar acima do térreo', why: 'Lá o térreo é "ground floor". Nos EUA, "first floor" já é o térreo.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você chega na recepção. Diga que tem reserva no seu sobrenome.', must_use: 'LEX-trv3-reservationunder', models: ['I have a reservation under Silva.', "Hi, I'm checking in — it's under Silva."] },
    { scaffold: 'high', situation_pt: 'Pergunte o horário do café da manhã e se o wifi está incluso.', must_use: 'LEX-trv3-iswifiincluded', models: ['What time is breakfast? And is wifi included?', 'Is breakfast included? What time does it start?'] },
    { scaffold: 'mid', situation_pt: 'Seu voo sai às seis da tarde, mas o check-out é às onze. Resolva.', must_use: 'LEX-trv3-canyouholdmybags', models: ['What time is check-out? Can you hold my bags after that?', 'My flight is at six — could I leave my luggage here after check-out?'] },
    { scaffold: 'mid', situation_pt: 'Não tem água quente no seu quarto. Relate e peça a solução.', must_use: 'LEX-trv3-thereisno', models: ["There's no hot water in my room — could I change rooms?", "Sorry to bother you, but there's no hot water in three-oh-four."] },
    { scaffold: 'low', situation_pt: 'Escreva o check-in inteiro: reserva, documento, número do quarto confirmado, e as três perguntas essenciais.', must_use: 'LEX-trv3-whattimeischeckout', models: ["— Good evening, checking in? — Yes, I have a reservation under Silva. — Two nights, one guest? — That's right. — Could I see your passport? — Here you go. — You're in room three-oh-four, third floor. — Three-oh-four, got it. What time is breakfast? — Seven to ten. — And is wifi included? — It is, the password is in your key envelope. — Great. What time is check-out? — Eleven, but we can hold your bags after that. — That's really helpful, thank you!", "— Checking in? — Yes, under Silva. — Passport, please. — Here you go. — Room two-one-five. — Got it. Is breakfast included? And what time is check-out? — Breakfast is included, seven to ten. Check-out is at eleven. — Perfect. Can you hold my bags until the afternoon?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Yes, I have a reservation under Silva. That's right. Here you go. Three-oh-four, got it. What time is breakfast? Perfect. And is wifi included? Great. What time is check-out? That's really helpful. Thank you!",
    translation_pt: 'Sim, tenho uma reserva em nome de Silva. Isso mesmo. Aqui está. Três-zero-quatro, anotado. Que horas é o café da manhã? Perfeito. E o wifi está incluso? Ótimo. Que horas é o check-out? Isso ajuda muito. Obrigado!',
    tips_pt: 'Repita até sair automático — você vai usar isso justamente quando estiver exausto, depois de um voo longo, e é aí que o inglês construído na hora falha.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 60 segundos representando um check-in completo, os dois lados. Inclua: reserva no seu nome, documento, confirmação do quarto dígito a dígito, as três perguntas essenciais (café, wifi, check-out) e um pedido para guardar as malas. Depois, acrescente um problema no quarto e o pedido de troca.',
    prompt_en: 'Record a 60-second complete hotel check-in, both roles, including a room problem.',
    goal: 'Um check-in resolvido sem depender de tradutor, mesmo cansado.',
    min_length: 60,
    required_items: ['LEX-trv3-reservationunder', 'LEX-trv3-whattimeisbreakfast', 'LEX-trv3-thereisno'],
    model_answers: [
      "— Good evening! Checking in? — Yes, I have a reservation under Silva. — Let me look… Silva, two nights, one guest, is that right? — That's right. — Could I see your passport? — Here you go. — Thank you. You're in room three-oh-four, on the third floor. — Three-oh-four, got it. What time is breakfast? — Seven to ten. — And is wifi included? — It is, the password is in your key envelope. — Great. What time is check-out? — Eleven. — Can you hold my bags after that? My flight is at six. — Of course. — Perfect, thank you! … Sorry, one thing — there's no hot water in the room. Could I change rooms?",
      "— Hi, I'd like to check in. I have a reservation under Silva, S-I-L-V-A. — Three nights? — That's right. — Passport, please. Here's your key, room two-oh-nine. — Two-oh-nine, got it. Is breakfast included? — It is, from seven. — And what time is check-out? — Eleven, and we can store your luggage afterwards. — That's really helpful. Thank you!"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — Real Easy English: travel', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Situações de viagem com transcrição, em inglês britânico — onde "ground floor", "lift" e "booking" são o padrão, diferente do americano deste módulo.'
    },
    {
      title: 'VOA — Let\'s Learn English Level 1 (viagem e hospedagem)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Números, endereços e situações de serviço em fala lenta com transcrição. Ideal para treinar números de quarto dígito a dígito.'
    },
    {
      title: 'The White Lotus — a vida de um hotel, do balcão ao quarto', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_White_Lotus',
      level: 'B1–B2', duration: '55 min', accent: 'AmE', transcript: false,
      why_pt: 'Passada inteira dentro de um resort: check-in, pedidos, reclamações e a linguagem tensa entre hóspede e funcionário. Nível acima deste módulo — use como meta, com legendas em inglês.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita números de quarto no formato "three-oh-four" até soar natural.'
    }
  ]
});
