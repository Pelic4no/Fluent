/* TRV-A1-02 · On the Plane (A1) — trilha central, viagens
   Continuação de TRV-A1-01 (aeroporto): o que acontece depois do embarque. */
Content.register({
  id: 'TRV-A1-02',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can ask for what I need during a flight.', pt: 'Consigo pedir o que preciso durante um voo.', skill: 'speaking_interaction' },
    { en: 'I can understand the standard announcements and instructions.', pt: 'Consigo entender os avisos e instruções padrão.', skill: 'listening' },
    { en: 'I can sort out a seat or luggage problem politely.', pt: 'Consigo resolver um problema de assento ou bagagem com educação.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Num voo internacional, o que você mais teme não entender?',
    prompt_en: 'On an international flight, what are you most afraid of not understanding?',
    options: ['Os avisos do piloto', 'A comissária oferecendo comida', 'Instruções de segurança', 'Nada, me viro bem']
  },

  audio: {
    accent: 'AmE', wpm: 125,
    lines: [
      { speaker: 'Crew', text: 'Good evening. Could you fasten your seatbelt, please? We\'re about to take off.' },
      { speaker: 'You', text: 'Of course. Sorry — is this seat 22B?', me: true },
      { speaker: 'Crew', text: 'That\'s 22C. B is the middle one, next to the window seat.' },
      { speaker: 'You', text: 'Ah, my mistake. Excuse me, I think I\'m in the middle.', me: true },
      { speaker: 'Passenger', text: 'No problem, let me get up.' },
      { speaker: 'Crew', text: 'Also, could you put your bag in the overhead locker?' },
      { speaker: 'You', text: 'Sure. Could I keep my laptop with me?', me: true },
      { speaker: 'Crew', text: 'Yes, but under the seat in front of you, please.' },
      { speaker: 'You', text: 'Got it, thanks. One more thing — could I have some water?', me: true },
      { speaker: 'Crew', text: 'I\'ll bring it once we\'re in the air. Anything else?' },
      { speaker: 'You', text: 'No, that\'s it. Thanks a lot.', me: true },
      { speaker: 'Crew', text: 'Enjoy your flight.' }
    ]
  },

  text: {
    genre: 'article', title: 'The flight where nobody repeats anything', coverage: 95,
    body: [
      'A plane is a strange language environment. The crew speak quickly, over engine noise, often through a bad speaker, and they say the same twenty sentences every single flight. If you know those twenty, the flight is easy. If you do not, you spend eleven hours nodding at things you did not catch.',
      'Start with the requests aimed at you. "[[Could you fasten your seatbelt?]]" is not a question — it is an instruction wearing a question\'s clothes, and the expected answer is "Of course", not "yes" or "no". The same goes for "[[Could you put your bag in the overhead locker?]]"',
      'Then the requests you make. Almost everything you want on a plane fits into one pattern: "[[Could I have]] some water?" / a blanket / a pen for the form. And when you want to keep something with you rather than stow it, the verb is "keep": [[Could I keep]] my laptop with me?',
      'Seats cause more trouble than they should, because the letters are said, not spelled out in context. [[22B]] is "twenty-two B", and the row of a standard plane runs A window, B middle, C aisle. Knowing that [[the window seat]] and [[the aisle seat]] have names saves you from pointing.',
      'The word most learners do not know is [[overhead locker]] — the compartment above your head. Americans say "overhead bin". Either way, it is where your bag goes, and it appears in an announcement on every flight.',
      'One phrase is worth memorising exactly because it comes at the worst moment: "[[under the seat in front of you]]". It is long, it arrives fast, and it is the answer to where your small bag lives during takeoff. Recognising it whole, rather than word by word, is what {{fluency}} in this situation actually means.'
    ],
    glossary: [
      { word: 'fluency', en: 'the ability to understand and respond smoothly', pt: 'fluência' }
    ],
    translation_pt: 'Um avião é um ambiente linguístico estranho. A tripulação fala rápido, sobre o barulho dos motores, muitas vezes por um alto-falante ruim, e diz as mesmas vinte frases em todo voo. Se você conhece essas vinte, o voo é fácil. Se não, você passa onze horas concordando com coisas que não pegou. Comece pelos pedidos dirigidos a você. "Could you fasten your seatbelt?" não é uma pergunta — é uma instrução vestida de pergunta, e a resposta esperada é "Of course", não "sim" ou "não". O mesmo vale para "Could you put your bag in the overhead locker?". Depois os pedidos que você faz. Quase tudo o que se quer num avião cabe num padrão só: "Could I have some water?" / a blanket / a pen for the form. E quando você quer manter algo com você em vez de guardar, o verbo é "keep": Could I keep my laptop with me? Assentos dão mais trabalho do que deveriam, porque as letras são ditas, não soletradas em contexto. 22B é "twenty-two B", e a fileira de um avião padrão vai A janela, B meio, C corredor. Saber que "the window seat" e "the aisle seat" têm nomes te poupa de apontar. A palavra que a maioria dos aprendizes não conhece é "overhead locker" — o compartimento acima da sua cabeça. Os americanos dizem "overhead bin". De todo jeito, é onde vai a sua bagagem, e aparece num aviso em todo voo. Uma frase vale decorar exatamente porque chega no pior momento: "under the seat in front of you". É longa, chega rápido, e é a resposta para onde a sua bagagem de mão fica durante a decolagem. Reconhecê-la inteira, e não palavra por palavra, é o que fluência nessa situação de fato significa.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer say a plane is a strange language environment?',
      options: [
        { text: 'Because the crew use unusual vocabulary nobody teaches.', correct: false },
        { text: 'Because the same few sentences repeat every flight, said fast and over noise.', correct: true, feedback: 'Isso: é um conjunto pequeno e fixo, mas em condições acústicas ruins.' },
        { text: 'Because passengers speak many languages.', correct: false }
      ], answer: 'Because the same few sentences repeat every flight, said fast and over noise.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the expected answer to "Could you fasten your seatbelt?"',
      options: [
        { text: '"Of course."', correct: true },
        { text: '"Yes, I could."', correct: false },
        { text: '"No, thank you."', correct: false }
      ], answer: '"Of course."', evidence: 'the expected answer is "Of course"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the American word for "overhead locker"?',
      options: [
        { text: 'overhead bin', correct: true },
        { text: 'overhead box', correct: false },
        { text: 'top shelf', correct: false }
      ], answer: 'overhead bin'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say you should recognise "under the seat in front of you" as a whole?',
      options: [
        { text: 'Because it is grammatically irregular.', correct: false },
        { text: 'Because it arrives fast at a busy moment and decoding it word by word is too slow.', correct: true },
        { text: 'Because it is rarely used.', correct: false }
      ], answer: 'Because it arrives fast at a busy moment and decoding it word by word is too slow.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer suggests flights require a very large vocabulary.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'they say the same twenty sentences every single flight'
    }
  ],

  items: [
    {
      id: 'LEX-trv2-couldihavesome', form: 'Could I have some', type: 'chunk',
      pattern: 'Could I have some + [COISA]?',
      ipa: '/kʊd aɪ ˈhæv səm/',
      meaning_en: 'Politely ask for something on board.', meaning_pt: 'Eu poderia pegar um pouco de…?',
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'O pedido universal de bordo: water, coffee, a blanket, a pen. "Some" acompanha incontáveis; com contáveis, use "a": "Could I have a blanket?"',
      common_errors: ['Can I have some water? (menos polido em pedido inicial)', 'I want some water'],
      examples: [
        { en: 'Could I have some water?', pt: 'Eu poderia pegar um pouco de água?' },
        { en: 'Could I have some coffee, please?', pt: 'Eu poderia tomar um café, por favor?' }
      ],
      cloze: 'Could I have some'
    },
    {
      id: 'LEX-trv2-fastenyourseatbelt', form: 'fasten your seatbelt', type: 'chunk',
      ipa: '/ˈfɑːsn jɔː ˈsiːtbelt/',
      meaning_en: 'Attach your safety belt.', meaning_pt: 'apertar o cinto de segurança',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'O "t" de "fasten" é MUDO: /ˈfɑːsn/. Aparece em todo voo, no aviso e na fala da tripulação. Resposta esperada ao pedido: "Of course."',
      common_errors: ['fasten pronunciado com "t"', 'close your seatbelt'],
      examples: [
        { en: 'Could you fasten your seatbelt, please?', pt: 'Você poderia apertar o cinto, por favor?' },
        { en: 'Please fasten your seatbelt for landing.', pt: 'Por favor, aperte o cinto para o pouso.' }
      ],
      cloze: 'fasten your seatbelt'
    },
    {
      id: 'LEX-trv2-overheadlocker', form: 'overhead locker', type: 'single_word',
      ipa: '/ˌəʊvəˈhed ˈlɒkə/',
      meaning_en: 'The closed compartment above the seats for hand luggage.', meaning_pt: 'compartimento de bagagem acima dos assentos',
      register: 'neutral', freq: 'high',
      usage_note: 'Britânico. Os americanos dizem "overhead bin". Aparece no aviso de todo voo: "Please store your bag in the overhead locker."',
      common_errors: ['overhead cabinet', 'up compartment'],
      examples: [
        { en: 'Could you put your bag in the overhead locker?', pt: 'Você poderia pôr sua bolsa no compartimento de cima?' },
        { en: 'The overhead locker is full.', pt: 'O compartimento de cima está cheio.' }
      ],
      accept: ['overhead bin']
    },
    {
      id: 'LEX-trv2-undertheseatinfront', form: 'under the seat in front of you', type: 'chunk',
      ipa: '/ˈʌndə ðə ˈsiːt ɪn ˈfrʌnt əv juː/',
      meaning_en: 'The space where small bags go during takeoff.', meaning_pt: 'embaixo do assento à sua frente',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Frase longa que chega rápido e sempre no mesmo momento. Decore como bloco único — decodificá-la palavra por palavra é lento demais para o tempo real.',
      common_errors: ['under the seat of front', 'below the seat in your front'],
      examples: [
        { en: 'Yes, but under the seat in front of you, please.', pt: 'Sim, mas embaixo do assento à sua frente, por favor.' },
        { en: 'Small bags go under the seat in front of you.', pt: 'Bolsas pequenas vão embaixo do assento à sua frente.' }
      ],
      cloze: 'under the seat in front of you'
    },
    {
      id: 'LEX-trv2-windowseat', form: 'window seat', type: 'single_word', ipa: '/ˈwɪndəʊ siːt/',
      meaning_en: 'The seat next to the window.', meaning_pt: 'assento da janela',
      register: 'neutral', freq: 'high',
      usage_note: 'Par natural: "aisle seat" (corredor), com o "s" de "aisle" MUDO: /aɪl/. No meio é "middle seat" — o que ninguém quer.',
      common_errors: ['seat of window', 'window chair'],
      examples: [
        { en: "B is the middle one, next to the window seat.", pt: 'B é o do meio, ao lado do assento da janela.' },
        { en: "I'd like a window seat, please.", pt: 'Eu gostaria de um assento na janela, por favor.' }
      ]
    },
    {
      id: 'LEX-trv2-aisleseat', form: 'aisle seat', type: 'single_word', ipa: '/ˈaɪl siːt/',
      meaning_en: 'The seat next to the corridor.', meaning_pt: 'assento do corredor',
      register: 'neutral', freq: 'high',
      usage_note: 'O "s" de "aisle" é mudo: soa exatamente como "I\'ll" /aɪl/. Pedir na hora do check-in: "Could I have an aisle seat?"',
      common_errors: ['aisle pronunciado /aɪsl/', 'corridor seat'],
      examples: [
        { en: "I always ask for an aisle seat.", pt: 'Sempre peço assento no corredor.' },
        { en: 'Is that an aisle seat or a window seat?', pt: 'Esse é assento de corredor ou de janela?' }
      ]
    },
    {
      id: 'LEX-trv2-couldikeep', form: 'Could I keep', type: 'chunk', pattern: 'Could I keep + [COISA] + with me?',
      ipa: '/kʊd aɪ ˈkiːp/',
      meaning_en: 'Ask to hold onto something instead of stowing it.', meaning_pt: 'Eu poderia ficar com…?',
      register: 'neutral', freq: 'mid', functions: ['requesting'],
      usage_note: '"Keep… with me" é a fórmula para não guardar algo no compartimento. Muito útil para laptop, remédio e passaporte.',
      common_errors: ['Could I stay with my laptop?', 'Can I hold my laptop?'],
      examples: [
        { en: 'Could I keep my laptop with me?', pt: 'Eu poderia ficar com o meu laptop?' },
        { en: 'Could I keep this bag with me?', pt: 'Eu poderia ficar com essa bolsa?' }
      ],
      cloze: 'Could I keep'
    },
    {
      id: 'LEX-trv2-wereabouttotakeoff', form: "We're about to take off", type: 'chunk',
      ipa: "/wɪər əˈbaʊt tə ˈteɪk ˈɒf/",
      meaning_en: 'Say that departure is imminent.', meaning_pt: 'Estamos prestes a decolar.',
      register: 'neutral', freq: 'mid', functions: ['informing'],
      usage_note: '"Be about to" = prestes a. Padrão produtivo fora do avião também: "I\'m about to leave." O oposto no pouso é "we\'re about to land".',
      common_errors: ["We're about take off", 'We go to take off now'],
      examples: [
        { en: "Could you fasten your seatbelt? We're about to take off.", pt: 'Pode apertar o cinto? Estamos prestes a decolar.' },
        { en: "We're about to land, so please sit down.", pt: 'Estamos prestes a pousar, então por favor sente-se.' }
      ],
      cloze: 'about to take off'
    },
    {
      id: 'LEX-trv2-mymistake', form: 'My mistake', type: 'chunk', ipa: '/maɪ mɪˈsteɪk/',
      meaning_en: 'Admit a small error lightly.', meaning_pt: 'Foi mal. / Erro meu.',
      register: 'informal', freq: 'high', functions: ['apologising'],
      usage_note: 'Reconhece o erro sem drama — perfeito para assento errado, nome trocado, porta errada. Mais leve que "I\'m so sorry".',
      common_errors: ['My fault error', 'Is my mistake'],
      examples: [
        { en: "Ah, my mistake. Excuse me, I think I'm in the middle.", pt: 'Ah, erro meu. Com licença, acho que sou o do meio.' },
        { en: 'Sorry, my mistake — wrong row.', pt: 'Desculpa, erro meu — fileira errada.' }
      ]
    },
    {
      id: 'LEX-trv2-enjoyyourflight', form: 'Enjoy your flight', type: 'chunk', ipa: '/ɪnˈdʒɔɪ jɔː ˈflaɪt/',
      meaning_en: 'Wish someone a pleasant flight.', meaning_pt: 'Bom voo.',
      register: 'neutral', freq: 'high', functions: ['closing'],
      usage_note: 'Fórmula fixa da tripulação. O padrão "Enjoy your…" se estende a tudo: "Enjoy your meal", "Enjoy your stay", "Enjoy your trip".',
      common_errors: ['Enjoy the flight to you', 'Good flight'],
      examples: [
        { en: 'Enjoy your flight.', pt: 'Bom voo.' },
        { en: 'Thanks — enjoy your flight too.', pt: 'Obrigado — bom voo para você também.' }
      ]
    }
  ],

  recycled: ['LEX-foo-couldihave', 'LEX-p0-excuseme', 'LEX-fun-onemorething', 'LEX-foo-thatsit', 'LEX-pol-couldyou'],

  grammar: {
    id: 'GRM-could-requests-onboard',
    name_pt: 'Could you / Could I: pedir e ser pedido',
    noticing: [
      '[[Could you]] fasten your seatbelt, please?',
      '[[Could you]] put your bag in the overhead locker?',
      '[[Could I]] have some water?',
      '[[Could I]] keep my laptop with me?'
    ],
    question: 'Nas duas primeiras frases, quem vai fazer a ação? E nas duas últimas? O que muda na frase para indicar isso?',
    rule_pt: '"Could you…?" pede que a OUTRA pessoa faça algo; "Could I…?" pede permissão para VOCÊ fazer. As duas são seguidas do verbo na forma base, sem "to": Could you fasten…, Could I have… Num avião, "Could you…?" da tripulação não é uma pergunta de verdade: é uma instrução educada, e a resposta é "Of course" ou "Sure", nunca "yes, I could". Para pedir coisas, "Could I have…?" é o padrão; "Can I have…?" também funciona e é mais informal. E depois de "some" vêm incontáveis (some water, some coffee); com contáveis use "a" (a blanket, a pen).',
    practice: [
      { stem: '___ I have some water, please?', answer: 'Could', alts: ['Can'], pt: 'Eu poderia pegar um pouco de água, por favor?' },
      { stem: '___ you fasten your seatbelt?', answer: 'Could', alts: ['Can'], pt: 'Você poderia apertar o cinto?' },
      { stem: 'Could I ___ my laptop with me? (keep)', answer: 'keep', pt: 'Eu poderia ficar com o meu laptop?' },
      { stem: "We're about ___ take off.", answer: 'to', pt: 'Estamos prestes a decolar.' },
      { stem: 'Could I have ___ blanket?', answer: 'a', pt: 'Eu poderia pegar um cobertor?' }
    ]
  },

  pronunciation: {
    focus: 'As letras mudas que aparecem justamente nas palavras do avião',
    tip_pt: 'Três palavras deste módulo escondem uma letra. "fasten" tem o "t" MUDO: /ˈfɑːsn/, como em "listen" e "castle". "aisle" tem o "s" mudo e soa igual a "I\'ll": /aɪl/. E "overhead" bate na ÚLTIMA sílaba: o-ver-HEAD. Errar essas três é o que faz o aviso de bordo passar batido.',
    minimal_pairs: [
      { a: 'fasten /ˈfɑːsn/', b: 'fasten /ˈfɑːstən/', ipa_a: '"t" mudo', ipa_b: '✗ com "t"', pt: 'como listen e castle' },
      { a: 'aisle /aɪl/', b: 'aisle /aɪsl/', ipa_a: '"s" mudo', ipa_b: '✗', pt: 'soa como "I\'ll"' },
      { a: 'o-ver-HEAD', b: 'O-verhead', ipa_a: '/ˌəʊvəˈhed/', ipa_b: '✗', pt: 'a batida vai no fim' }
    ],
    sentence: 'Please fasten your seatbelt and put your bag in the overhead locker before we take off.'
  },

  l1: [
    {
      id: 'L1-i-want-request', category: 'pragmatic',
      pt_trigger: 'Eu quero água.', wrong: 'I want water.',
      correct_forms: ['Could I have some water?', 'Could I have some water, please?'],
      why_pt: 'Em português "eu quero" com entonação amável é neutro. Em inglês, "I want" dito a um funcionário soa a exigência de criança. O pedido normal usa "Could I have…?".',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-trv2-couldihavesome']
    },
    {
      id: 'L1-stay-with-keep', category: 'false_friend',
      pt_trigger: 'Posso ficar com o meu laptop?', wrong: 'Could I stay with my laptop?',
      correct_forms: ['Could I keep my laptop with me?'],
      why_pt: '"Ficar com" no sentido de reter é "keep", não "stay with" — que significa permanecer na companhia de alguém. A tradução literal produz uma frase compreensível mas claramente estrangeira.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-trv2-couldikeep']
    },
    {
      id: 'L1-yes-to-instruction', category: 'pragmatic',
      pt_trigger: '(respondendo a "Could you fasten your seatbelt?")', wrong: 'Yes, I could.',
      correct_forms: ['Of course.', 'Sure.', 'Yes, of course.'],
      why_pt: 'A pergunta tem forma de pergunta mas função de instrução educada. Responder literalmente ao "could" soa a deboche ou a incompreensão — a resposta esperada é de aceitação, não de possibilidade.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-trv2-fastenyourseatbelt']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é um lugar onde a bagagem de mão pode ficar?', options: ['the overhead locker', 'under the seat in front of you', 'the overhead bin', 'the aisle'], answer: 'the aisle', why: 'O corredor tem que ficar livre — é justamente onde a bagagem não pode ficar.' },
    { prompt: 'Qual assento é o do meio?', options: ['window seat', 'aisle seat', 'middle seat', 'exit seat'], answer: 'middle seat', why: 'Window é janela, aisle é corredor, e o do meio é literalmente "middle seat".' },
    { prompt: 'Qual NÃO é uma resposta adequada a "Could you fasten your seatbelt?"', options: ['Of course.', 'Sure.', 'Yes, I could.', 'Certainly.'], answer: 'Yes, I could.', why: 'É uma instrução educada, não uma pergunta sobre capacidade. Responder ao "could" literalmente soa estranho.' }
  ],

  sorting: {
    title: 'Quem faz a ação?',
    bins: [
      { key: 'you', label: 'Could you… (a outra pessoa faz)' },
      { key: 'i', label: 'Could I… (eu peço permissão)' }
    ],
    tokens: [
      { text: '___ fasten your seatbelt?', bin: 'you', lexId: 'LEX-trv2-fastenyourseatbelt' },
      { text: '___ put your bag in the locker?', bin: 'you', lexId: 'LEX-trv2-overheadlocker' },
      { text: '___ have some water?', bin: 'i', lexId: 'LEX-trv2-couldihavesome' },
      { text: '___ keep my laptop with me?', bin: 'i', lexId: 'LEX-trv2-couldikeep' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você tem sede durante o voo e a comissária passa pelo corredor.', must_use: 'LEX-trv2-couldihavesome', models: ['Could I have some water, please?', 'Excuse me — could I have some water?'] },
    { scaffold: 'high', situation_pt: 'Você quer ficar com o laptop em vez de guardá-lo em cima.', must_use: 'LEX-trv2-couldikeep', models: ['Could I keep my laptop with me?', 'Could I keep this with me, please?'] },
    { scaffold: 'mid', situation_pt: 'Você sentou no assento errado e o passageiro certo chegou.', must_use: 'LEX-trv2-mymistake', models: ["Ah, my mistake — I'm in the middle.", 'Sorry, my mistake. Let me move.'] },
    { scaffold: 'mid', situation_pt: 'No check-in, peça o assento que você prefere e justifique em poucas palavras.', must_use: 'LEX-trv2-aisleseat', models: ['Could I have an aisle seat, please? I like to get up during the flight.', "An aisle seat if possible — I'm quite tall."] },
    { scaffold: 'low', situation_pt: 'Você é a comissária. Peça a um passageiro para guardar a mochila e apertar o cinto, explicando o porquê.', must_use: 'LEX-trv2-wereabouttotakeoff', models: ['Could you put your bag in the overhead locker and fasten your seatbelt? We\'re about to take off.', "We're about to take off — could you fasten your seatbelt, please?"] },
    { scaffold: 'low', situation_pt: 'Um passageiro ao seu lado vai desembarcar antes de você numa conexão. Despeça-se.', must_use: 'LEX-trv2-enjoyyourflight', models: ['Have a good connection — enjoy your flight!', 'Nice talking to you. Enjoy your flight.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Could you fasten your seatbelt, please? We're about to take off. Could you put your bag in the overhead locker? Small bags go under the seat in front of you. Of course — sorry, my mistake. Could I have some water once we're in the air? Thank you. Enjoy your flight.",
    translation_pt: 'Você poderia apertar o cinto, por favor? Estamos prestes a decolar. Você poderia pôr sua bolsa no compartimento de cima? Bolsas pequenas vão embaixo do assento à sua frente. Claro — desculpa, erro meu. Eu poderia pegar uma água quando estivermos no ar? Obrigado. Bom voo.',
    tips_pt: 'Cuide das letras mudas: "fasten" sem o "t", "aisle" sem o "s". E treine "under the seat in front of you" como um bloco só, em velocidade — é assim que ela chega no voo real, e reconhecê-la inteira é o objetivo.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se num diálogo de bordo: a tripulação pede para você apertar o cinto e guardar a mochila, você descobre que sentou no assento errado, resolve isso, e pede água. Faça pelo menos dois pedidos com "Could I".',
    prompt_en: 'Record an on-board conversation: respond to two crew instructions, fix a seat mix-up, and make two requests.',
    goal: 'Fazer dois pedidos com "Could I" e responder às instruções sem dizer "yes, I could".',
    min_length: 45,
    required_items: ['LEX-trv2-couldihavesome', 'LEX-trv2-fastenyourseatbelt', 'LEX-trv2-mymistake', 'LEX-trv2-couldikeep'],
    model_answers: [
      "Of course, I'll fasten my seatbelt right away. Sorry — is this 22B? Oh, that's 22C? Ah, my mistake, I'm in the middle. Excuse me, could I get past? Thanks. I'll put my bag in the overhead locker, but could I keep my laptop with me? Under the seat in front of me, got it. One more thing — could I have some water once we're in the air? Thank you."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English at the airport', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Cobre a sequência inteira do aeroporto ao avião em inglês britânico, com transcrição para conferir as frases fixas da tripulação.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English: travel', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Traz a variante americana — "overhead bin", "carry-on" — que é o que você vai ouvir num voo para os Estados Unidos.'
    },
    {
      title: 'Youglish — busque "fasten your seatbelt" e "aisle"', provider: 'youglish', media: 'video', role: 'shadowing',
      url: 'https://youglish.com/',
      level: 'A1–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Ouça falantes reais dizendo as duas palavras com letra muda e repita imediatamente — é a única forma de convencer o ouvido de que o "t" e o "s" não estão lá.'
    }
  ]
});
