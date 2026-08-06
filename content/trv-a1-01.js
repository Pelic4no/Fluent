/* TRV-A1-01 · At the Airport: Check-in and Security (A1) */
Content.register({
  id: 'TRV-A1-01',
  minutes: 17, difficulty: 2,

  objectives: [
    { en: 'I can check in for a flight and answer the standard questions.', pt: 'Consigo fazer check-in e responder as perguntas padrão.', skill: 'speaking_interaction' },
    { en: 'I can understand instructions at security without panicking.', pt: 'Consigo entender as instruções da segurança sem entrar em pânico.', skill: 'listening' },
    { en: 'I can ask where things are in an airport.', pt: 'Consigo perguntar onde ficam as coisas no aeroporto.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Qual parte do aeroporto te dá mais medo em inglês?',
    prompt_en: 'Which part of the airport worries you most?',
    options: ['Check-in', 'Segurança', 'Imigração', 'Embarque']
  },

  audio: {
    accent: 'AmE', wpm: 118,
    lines: [
      { speaker: 'Agent', text: 'Good morning. Where are you flying to today?' },
      { speaker: 'You', text: "Good morning. I'm flying to Lisbon.", me: true },
      { speaker: 'Agent', text: 'May I see your passport, please?' },
      { speaker: 'You', text: 'Here you go.', me: true },
      { speaker: 'Agent', text: 'Thank you. Are you checking any bags?' },
      { speaker: 'You', text: 'Just one. This one.', me: true },
      { speaker: 'Agent', text: 'Please put it on the scale. Did you pack your bags yourself?' },
      { speaker: 'You', text: 'Yes, I did.', me: true },
      { speaker: 'Agent', text: "Perfect. Window or aisle seat?" },
      { speaker: 'You', text: 'Aisle, please. Sorry, what gate is it?', me: true },
      { speaker: 'Agent', text: "Gate 24, and boarding starts at 10:40. Here's your boarding pass. Have a good flight." },
      { speaker: 'You', text: 'Thank you very much.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Three counters, one script', coverage: 95,
    body: [
      'An airport asks you the same things three times, at three counters, and none of them wants a long answer.',
      'At check-in they want to know where you are going, whether you are [[checking a bag]], and if you packed it yourself. That last question sounds strange, but it is a security question and the only right answer is "Yes, I did."',
      'At security they give instructions, not questions: [[take off]] your shoes, [[take out]] your laptop, put your liquids in the tray. The verbs are almost all phrasal verbs — that is why the instructions feel fast even when the words are simple.',
      'At the gate they only care about two words: your row and your group. "Now [[boarding]] group three." If you hear your number, you stand up.',
      'The whole airport runs on about fifteen chunks. Learn them and the building becomes {{harmless}}.'
    ],
    glossary: [
      { word: 'harmless', en: 'not dangerous or frightening at all', pt: 'inofensivo' },
      { word: 'tray', en: 'a flat container you put things in', pt: 'bandeja' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main point about airports?',
      options: [
        { text: 'The language is repetitive and can be learned as fixed chunks.', correct: true },
        { text: 'Airports use very advanced vocabulary.', correct: false },
        { text: 'You should avoid speaking at airports.', correct: false }
      ], answer: 'The language is repetitive and can be learned as fixed chunks.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why do they ask if you packed your bags yourself?',
      options: [
        { text: 'It is a security question.', correct: true },
        { text: 'They want to know if you travel alone.', correct: false },
        { text: 'To calculate the price.', correct: false }
      ], answer: 'It is a security question.', evidence: 'it is a security question'
    },
    {
      depth: 'explicit_detail', format: 'true_false_notgiven', stem: 'The text says security instructions use many phrasal verbs.',
      options: [{ text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }],
      answer: 'True', evidence: 'The verbs are almost all phrasal verbs.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why do security instructions "feel fast even when the words are simple"?',
      options: [
        { text: 'Because phrasal verbs blur together in speech and are hard to segment.', correct: true },
        { text: 'Because officers speak a different language.', correct: false },
        { text: 'Because passengers are nervous.', correct: false }
      ], answer: 'Because phrasal verbs blur together in speech.'
    }
  ],

  items: [
    {
      id: 'LEX-trv-flyingto', form: "I'm flying to", type: 'chunk', ipa: '/aɪm ˈflaɪɪŋ tuː/',
      meaning_en: 'State your destination.', meaning_pt: 'Eu vou (voando) para…',
      pattern: "I'm flying to + [DESTINO]", register: 'neutral', freq: 'high',
      usage_note: 'O presente contínuo aqui é futuro programado — você já tem passagem. É assim que se fala de planos com data marcada.',
      common_errors: ['I will fly to Lisbon (soa como decisão de agora)', 'I fly to Lisbon'],
      examples: [
        { en: "I'm flying to Lisbon.", pt: 'Eu vou para Lisboa.' },
        { en: "I'm flying to London on Friday.", pt: 'Eu voo para Londres na sexta.' }
      ]
    },
    {
      id: 'LEX-trv-mayIsee', form: 'May I see your passport, please?', type: 'chunk', ipa: '/meɪ aɪ ˈsiː jɔː ˈpɑːspɔːt/',
      meaning_en: 'A formal request to look at a document.', meaning_pt: 'Posso ver seu passaporte?',
      register: 'formal', freq: 'high',
      usage_note: 'Você não diz isso — você reconhece. Aparece também como "Can I see your ID?" e "Passport, please."',
      examples: [
        { en: 'May I see your passport, please?', pt: 'Posso ver seu passaporte, por favor?' },
        { en: 'May I see your boarding pass?', pt: 'Posso ver seu cartão de embarque?' }
      ]
    },
    {
      id: 'LEX-trv-checkingbags', form: 'Are you checking any bags?', type: 'chunk', ipa: '/ə juː ˈtʃekɪŋ eni ˈbæɡz/',
      meaning_en: 'Are you putting luggage in the hold?', meaning_pt: 'Você vai despachar bagagem?',
      register: 'neutral', freq: 'high',
      usage_note: '"check a bag" = despachar. Não confunda com "check in", que é o processo todo. Bagagem de mão é "carry-on".',
      common_errors: ['Are you dispatching bags?', 'Do you have bags to check-in?'],
      examples: [
        { en: 'Are you checking any bags today?', pt: 'Vai despachar alguma bagagem hoje?' },
        { en: 'Just one — the rest is carry-on.', pt: 'Só uma — o resto é bagagem de mão.' }
      ],
      collocation: { a: 'check', b: 'a bag' }
    },
    {
      id: 'LEX-trv-windowaisle', form: 'Window or aisle?', type: 'chunk', ipa: '/ˈwɪndəʊ ɔːr ˈaɪl/',
      meaning_en: 'Which seat do you want?', meaning_pt: 'Janela ou corredor?',
      register: 'neutral', freq: 'high',
      usage_note: '"aisle" se pronuncia /aɪl/ — o "s" é mudo. Muita gente diz "ais-le" e o agente não entende.',
      examples: [
        { en: 'Window or aisle seat?', pt: 'Assento na janela ou no corredor?' },
        { en: 'Aisle, please.', pt: 'Corredor, por favor.' }
      ]
    },
    {
      id: 'LEX-trv-takeoff', form: 'take off', type: 'phrasal_verb', ipa: '/ˌteɪk ˈɒf/',
      meaning_en: 'Remove clothing — or, for a plane, leave the ground.',
      meaning_pt: 'tirar (roupa/sapato) — ou decolar', register: 'neutral', freq: 'high',
      pattern: 'take off + [ROUPA] / take + [ROUPA] + off',
      usage_note: 'Dois sentidos no mesmo aeroporto: "take off your shoes" (tirar) e "the plane takes off at 11" (decolar). O contexto resolve.',
      common_errors: ['take out your shoes', 'remove your shoes (correto mas formal demais)'],
      examples: [
        { en: 'Please take off your shoes and belt.', pt: 'Por favor, tire os sapatos e o cinto.' },
        { en: 'The plane takes off at eleven.', pt: 'O avião decola às onze.' }
      ]
    },
    {
      id: 'LEX-trv-takeout', form: 'take out', type: 'phrasal_verb', ipa: '/ˌteɪk ˈaʊt/',
      meaning_en: 'Remove something from inside a bag or container.',
      meaning_pt: 'tirar de dentro', register: 'neutral', freq: 'high',
      pattern: 'take out + [OBJETO] / take + [OBJETO] + out',
      usage_note: 'É "de dentro para fora". Sapato você não tira "out" — tira "off", porque estava vestido.',
      examples: [
        { en: 'Take out your laptop, please.', pt: 'Tire o notebook da bolsa, por favor.' },
        { en: 'Take your liquids out of your bag.', pt: 'Tire os líquidos da bolsa.' }
      ]
    },
    {
      id: 'LEX-trv-whatgate', form: 'What gate is it?', type: 'chunk', ipa: '/ˌwɒt ˈɡeɪt ɪz ɪt/',
      meaning_en: 'Ask which gate your flight leaves from.', meaning_pt: 'Qual é o portão?',
      register: 'neutral', freq: 'high',
      common_errors: ['Which gate it is?', 'What is the gate number? (correto, mais longo)'],
      examples: [
        { en: 'Sorry, what gate is it?', pt: 'Desculpa, qual é o portão?' },
        { en: 'What gate is it for the Lisbon flight?', pt: 'Qual o portão do voo para Lisboa?' }
      ]
    },
    {
      id: 'LEX-trv-boarding', form: 'boarding starts at', type: 'collocation', ipa: '/ˈbɔːdɪŋ stɑːts ət/',
      meaning_en: 'The time passengers begin getting on the plane.',
      meaning_pt: 'o embarque começa às', register: 'neutral', freq: 'high',
      usage_note: '"boarding" é embarcar no avião. "Departure" é a hora de sair. As duas são diferentes — e é sempre a boarding que importa para você.',
      examples: [
        { en: 'Boarding starts at 10:40.', pt: 'O embarque começa às 10h40.' },
        { en: 'We are now boarding group three.', pt: 'Estamos embarcando o grupo três agora.' }
      ],
      collocation: { a: 'boarding', b: 'starts at 10:40' }
    },
    {
      id: 'LEX-trv-whereis', form: 'Where is the…?', type: 'chunk', ipa: '/ˈweər ɪz ðə/',
      meaning_en: 'Ask for the location of something.', meaning_pt: 'Onde fica o/a…?',
      pattern: 'Where is the + [LUGAR] + ?', register: 'neutral', freq: 'high',
      usage_note: 'Comece sempre com "Excuse me" antes. Sem isso, a pergunta chega seca.',
      common_errors: ['Where is have a bathroom?', 'Where the gate is?'],
      examples: [
        { en: 'Excuse me, where is the gate?', pt: 'Com licença, onde fica o portão?' },
        { en: 'Where is the bathroom, please?', pt: 'Onde fica o banheiro, por favor?' }
      ]
    },
    {
      id: 'LEX-trv-haveagoodflight', form: 'Have a good flight', type: 'chunk', ipa: '/ˌhæv ə ɡʊd ˈflaɪt/',
      meaning_en: 'A friendly goodbye to someone about to fly.',
      meaning_pt: 'Boa viagem (de avião).', register: 'neutral', freq: 'high', functions: ['wishing'],
      pattern: 'Have a good + [SUBSTANTIVO]',
      usage_note: 'O padrão "Have a good ___" é uma máquina de despedidas: day, weekend, trip, one.',
      examples: [
        { en: 'Have a good flight!', pt: 'Boa viagem!' },
        { en: 'Have a good weekend.', pt: 'Bom fim de semana.' }
      ]
    }
  ],

  recycled: ['LEX-p0-excuseme', 'LEX-foo-hereyougo', 'LEX-p0-thankyou', 'LEX-foo-howmuch'],

  grammar: {
    id: 'GRM-present-continuous-future',
    name_pt: 'Presente contínuo para o futuro já marcado',
    noticing: [
      "[[I'm flying]] to Lisbon.",
      "[[Are you checking]] any bags?",
      "We [[are boarding]] group three.",
      "[[I'm meeting]] my friend at the gate."
    ],
    question: 'Todas essas frases falam de coisas que ainda não aconteceram. Mas o verbo está no contínuo. Por quê?',
    rule_pt: 'O presente contínuo (am/is/are + -ing) fala do futuro quando o plano já está marcado: passagem comprada, hora combinada, compromisso feito. É diferente de "will", que serve para decisões tomadas na hora, e de "going to", que é intenção. No aeroporto tudo já está marcado, então o contínuo domina. Em português usamos o presente para isso ("Amanhã eu viajo"), e por isso o brasileiro tende a dizer "I travel tomorrow" — que soa como rotina, não como plano.',
    practice: [
      { stem: "I ___ to Lisbon tomorrow.", answer: "'m flying", alts: ['am flying', 'fly'], pt: 'Eu voo para Lisboa amanhã.' },
      { stem: "We ___ group three now.", answer: 'are boarding', alts: ["'re boarding"], pt: 'Estamos embarcando o grupo três agora.' },
      { stem: "___ you checking any bags?", answer: 'Are', pt: 'Você vai despachar bagagem?' },
      { stem: "The plane ___ off at eleven.", answer: 'takes', pt: 'O avião decola às onze.' }
    ]
  },

  pronunciation: {
    focus: 'Palavras onde o brasileiro insere uma vogal que não existe',
    tip_pt: 'O português não aceita palavra terminada em consoante nem grupos como /sk/, /st/ no começo. Aí a gente insere um "i": "flighti", "gatchi", "estop". Corte a vogal final e o inglês fica imediatamente mais compreensível.',
    minimal_pairs: [
      { a: 'flight', b: 'flighti', ipa_a: '/flaɪt/', ipa_b: '/ˈflaɪtʃi/', pt: 'termine no /t/ seco, sem vogal depois' },
      { a: 'gate', b: 'gatchi', ipa_a: '/ɡeɪt/', ipa_b: '/ˈɡeɪtʃi/', pt: 'nada de "tchi" no fim' },
      { a: 'stop', b: 'estop', ipa_a: '/stɒp/', ipa_b: '/isˈtɒp/', pt: 'comece direto no /s/, sem "e" antes' }
    ],
    sentence: 'Stop at gate six — the flight takes off at eight.'
  },

  l1: [
    {
      id: 'L1-future-present', category: 'tense_aspect',
      pt_trigger: 'Amanhã eu viajo para Lisboa.', wrong: 'Tomorrow I travel to Lisbon.',
      correct_forms: ["I'm flying to Lisbon tomorrow.", "I'm travelling to Lisbon tomorrow."],
      why_pt: 'O português usa o presente simples para futuro marcado. Em inglês o presente simples significa rotina ("I travel a lot" = viajo muito). Para plano marcado, use o contínuo.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-trv-flyingto']
    },
    {
      id: 'L1-take-out-shoes', category: 'collocation',
      pt_trigger: 'Tire os sapatos.', wrong: 'Take out your shoes.',
      correct_forms: ['Take off your shoes.'],
      why_pt: 'Português usa "tirar" para tudo. Inglês separa por direção: "off" (do corpo para fora) e "out" (de dentro de um recipiente para fora).',
      severity: 'sounds_foreign', related: ['LEX-trv-takeoff', 'LEX-trv-takeout']
    },
    {
      id: 'L1-luggage-plural', category: 'countability',
      pt_trigger: 'Eu tenho duas bagagens.', wrong: 'I have two luggages.',
      correct_forms: ['I have two bags.', 'I have two pieces of luggage.'],
      why_pt: '"luggage" é incontável em inglês, como "informação" e "conselho". Nunca leva -s nem "a".',
      severity: 'sounds_foreign', frequency: 'very_common'
    }
  ],

  odd_one_out: [
    { prompt: 'Qual não combina com "take off"?', options: ['your shoes', 'your jacket', 'your belt', 'your laptop'], answer: 'your laptop', why: 'O laptop sai de DENTRO da mochila: "take out your laptop".' },
    { prompt: 'Qual não é uma pergunta do check-in?', options: ['Are you checking any bags?', 'Window or aisle?', 'Did you pack your bags yourself?', 'How much is it?'], answer: 'How much is it?', why: 'Preço é balcão de loja, não check-in.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'O agente pergunta para onde você vai. Responda.', must_use: 'LEX-trv-flyingto', models: ["I'm flying to Lisbon.", "I'm flying to São Paulo, via Madrid."] },
    { scaffold: 'high', situation_pt: 'Você quer saber o portão do seu voo.', must_use: 'LEX-trv-whatgate', models: ['Sorry, what gate is it?', 'Excuse me, what gate is it for the Lisbon flight?'] },
    { scaffold: 'mid', situation_pt: 'Você está na segurança e o agente aponta para os seus pés. O que ele quer?', must_use: 'LEX-trv-takeoff', models: ['He wants me to take off my shoes.', 'I have to take off my shoes.'] },
    { scaffold: 'mid', situation_pt: 'Pergunte onde fica o banheiro, com educação.', must_use: 'LEX-trv-whereis', models: ['Excuse me, where is the bathroom?', 'Sorry, where is the nearest toilet?'] },
    { scaffold: 'low', situation_pt: 'Você chegou ao balcão. Diga o destino, que tem uma mala para despachar e que prefere corredor — tudo numa fala só.', must_use: 'LEX-trv-checkingbags', models: ["Good morning. I'm flying to Lisbon. I'm checking one bag, and I'd like an aisle seat, please.", "Hi. Lisbon, please. Just one bag to check. Aisle, if possible."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Good morning. I'm flying to Lisbon. Here you go. Just one bag. Yes, I did. Aisle, please. Sorry, what gate is it? Thank you very much.",
    translation_pt: 'Bom dia. Eu vou para Lisboa. Aqui está. Só uma mala. Sim, eu mesmo. Corredor, por favor. Desculpa, qual é o portão? Muito obrigado.',
    tips_pt: 'Corte as vogais finais: "flighT", "gaTE", "baG". Se sobrar um "i" no fim, o agente pode não entender — e no aeroporto ninguém repete duas vezes.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva o diálogo do check-in inteiro, do "Good morning" até o "Have a good flight" — só a sua parte, como se fosse um roteiro para decorar.',
    prompt_en: 'Write your side of the check-in dialogue.',
    goal: 'Um roteiro que você conseguiria ler em voz alta e usar de verdade.',
    min_length: 50,
    required_items: ['LEX-trv-flyingto', 'LEX-trv-whatgate', 'LEX-trv-checkingbags'],
    model_answers: [
      "Good morning. I'm flying to Lisbon. Here's my passport. Yes, I'm checking one bag. Yes, I packed it myself. Aisle, please. Sorry, what gate is it? And what time does boarding start? Great — thank you very much.",
      "Hi. I'm flying to London today. Here you go. Just one bag to check, and one carry-on. Window seat, please. Sorry, what gate is it? Thanks a lot."
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English: at the airport', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/4729',
      level: 'A1–A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Situações de viagem em fala lenta e com transcrição. Bom para reencontrar os mesmos chunks num contexto ligeiramente diferente.'
    },
    {
      title: 'BBC — English You Need: travel English', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Versão britânica do mesmo campo lexical — inclui "trolley", "queue" e outras palavras que o inglês americano não usa.'
    },
    {
      title: 'Modern Family — episódios de viagem (Hawaii, Austrália)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Modern_Family',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'A família passa por check-in, bagagem e portão de embarque de um jeito caótico e muito real. Boa dicção, ótimo para reforçar o vocabulário de aeroporto. Legendas em inglês.'
    },
    {
      title: 'VOA — At the airport (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/4729',
      level: 'A1–A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único, fala pausada, transcrição exata — repita as falas de check-in frase por frase.'
    }
  ]
});
