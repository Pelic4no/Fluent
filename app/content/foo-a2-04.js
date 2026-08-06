/* FOO-A2-04 · Something's Wrong With My Order (A2) */
Content.register({
  id: 'FOO-A2-04',
  minutes: 17, difficulty: 3,

  objectives: [
    { en: 'I can politely tell a waiter there is a problem with my order.', pt: 'Consigo dizer educadamente ao garçom que há um problema no pedido.', skill: 'speaking_interaction' },
    { en: 'I can ask for a replacement or a refund.', pt: 'Consigo pedir a substituição ou o reembolso.', skill: 'speaking_interaction' },
    { en: 'I can understand an apology and an offer from staff.', pt: 'Consigo entender um pedido de desculpas e uma oferta do atendente.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Você pediu frango e veio peixe. Qual seria sua primeira frase?',
    prompt_en: 'You ordered chicken and got fish. What do you say first?',
    options: ['Excuse me!', 'This is wrong.', "Sorry, I think there's been a mistake.", 'Chamo o gerente']
  },

  audio: {
    accent: 'AmE', wpm: 135,
    lines: [
      { speaker: 'You', text: "Excuse me — sorry, I think there's been a mistake with my order.", me: true },
      { speaker: 'Waiter', text: 'Oh no, I\'m sorry. What did you order?' },
      { speaker: 'You', text: 'I ordered the chicken, but this looks like fish.', me: true },
      { speaker: 'Waiter', text: 'You\'re absolutely right. I\'m so sorry about that — let me take it back.' },
      { speaker: 'You', text: "No worries. Would it be possible to get the chicken instead?", me: true },
      { speaker: 'Waiter', text: 'Of course. It\'ll take about ten minutes. Is that okay?' },
      { speaker: 'You', text: "That's fine. Actually, one more thing — this glass isn't very clean.", me: true },
      { speaker: 'Waiter', text: 'I\'ll bring you a new one right away. Sorry again.' },
      { speaker: 'You', text: "That's alright, these things happen. Thanks for sorting it out.", me: true },
      { speaker: 'Waiter', text: 'Of course. And the drink is on us.' }
    ]
  },

  text: {
    genre: 'review', title: 'Two reviews of the same night', coverage: 95,
    body: [
      '★★☆☆☆ — "The waiter brought the wrong dish. I told him it was wrong and he took it away without saying anything. Waited 20 minutes for the right one. Won\'t be back."',
      '★★★★☆ — "They mixed up my order, but the moment I said [[there\'s been a mistake]] the waiter apologised, took it back straight away and put my drink on the house. Honestly, [[these things happen]] — what matters is what they do next. I\'d go again."',
      'Same restaurant, same night, same mistake. The difference is not the kitchen. It is the opening sentence of each complaint.',
      'The first guest said "it was wrong". That is an accusation, and it puts the other person on the defensive before they have had a chance to help. The second guest said "there\'s been a mistake" — a passive form with no one to blame. It gets the same information across and asks for {{cooperation}} instead of a fight.',
      'English restaurant staff are trained to apologise fast and hard, often more than the situation seems to require. If you complain softly, they usually {{overcorrect}} in your favour. If you complain hard, they defend the restaurant. The soft version is not just more polite — in practice, it works better.'
    ],
    glossary: [
      { word: 'cooperation', en: 'working together to fix something', pt: 'cooperação' },
      { word: 'overcorrect', en: 'do more than necessary to make up for a mistake', pt: 'compensar além do necessário' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What made the two experiences different?',
      options: [
        { text: 'How each guest opened the complaint.', correct: true },
        { text: 'The quality of the food.', correct: false },
        { text: 'How long they waited.', correct: false }
      ], answer: 'How each guest opened the complaint.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why is "there\'s been a mistake" more effective than "it was wrong"?',
      options: [
        { text: 'It states the problem without blaming anyone.', correct: true },
        { text: 'It is more formal.', correct: false },
        { text: 'It is shorter.', correct: false }
      ], answer: 'It states the problem without blaming anyone.', evidence: 'a passive form with no one to blame'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'What happens, according to the text, if you complain aggressively?',
      options: [
        { text: 'Staff shift into defending the restaurant.', correct: true },
        { text: 'Staff apologise faster.', correct: false },
        { text: 'You always get a free drink.', correct: false }
      ], answer: 'Staff shift into defending the restaurant.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How would you describe the second reviewer\'s tone?',
      options: [
        { text: 'Understanding but honest.', correct: true },
        { text: 'Angry.', correct: false },
        { text: 'Sarcastic.', correct: false }
      ], answer: 'Understanding but honest.'
    },
    {
      depth: 'explicit_detail', format: 'true_false_notgiven', stem: 'The second guest got the drink for free.',
      options: [{ text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }],
      answer: 'True', evidence: 'put my drink on the house'
    }
  ],

  items: [
    {
      id: 'LEX-foo2-theresbeenamistake', form: "there's been a mistake", type: 'chunk', ipa: '/ðeəz biːn ə mɪˈsteɪk/',
      meaning_en: 'A polite way to say something is wrong, without blaming anyone.',
      meaning_pt: 'houve um engano', register: 'neutral', freq: 'high', functions: ['complaining'],
      usage_note: 'A forma impessoal é o segredo: ninguém é culpado, o erro simplesmente existe. Comparar com "you made a mistake", que acusa.',
      common_errors: ['You made a mistake', 'There is a mistake here!'],
      examples: [
        { en: "Sorry, I think there's been a mistake with my order.", pt: 'Desculpa, acho que houve um engano no meu pedido.' },
        { en: "There's been a mistake with the bill.", pt: 'Houve um engano na conta.' }
      ]
    },
    {
      id: 'LEX-foo2-iordered', form: 'I ordered the…, but', type: 'grammar_pattern', ipa: '/aɪ ˈɔːdəd ðə/',
      meaning_en: 'State what you asked for and contrast it with what arrived.',
      meaning_pt: 'Eu pedi o…, mas…', register: 'neutral', freq: 'high',
      pattern: 'I ordered + [PRATO] + but + [O QUE VEIO]',
      usage_note: 'Fato + fato, sem adjetivos de julgamento. Deixe a conclusão para o garçom — ele vai chegar nela sozinho.',
      examples: [
        { en: 'I ordered the chicken, but this looks like fish.', pt: 'Eu pedi o frango, mas isso parece peixe.' },
        { en: 'I ordered a small coffee, but this is a large.', pt: 'Pedi um café pequeno, mas esse é grande.' }
      ]
    },
    {
      id: 'LEX-foo2-instead', form: 'instead', type: 'discourse_marker', ipa: '/ɪnˈsted/',
      meaning_en: 'In place of the other thing.', meaning_pt: 'em vez disso',
      register: 'neutral', freq: 'high',
      usage_note: 'Vai no fim da frase quando está sozinho. "Instead of" vai antes do substantivo: "instead of the fish".',
      common_errors: ['instead of it, I want chicken (ordem estranha)', 'in place of'],
      examples: [
        { en: 'Would it be possible to get the chicken instead?', pt: 'Seria possível trazer o frango em vez disso?' },
        { en: "I'll have tea instead of coffee.", pt: 'Vou querer chá em vez de café.' }
      ]
    },
    {
      id: 'LEX-foo2-thesethingshappen', form: 'These things happen', type: 'chunk', ipa: '/ˈðiːz θɪŋz ˈhæpən/',
      meaning_en: 'Reassure someone after a small mistake.', meaning_pt: 'Acontece. / São coisas que acontecem.',
      register: 'informal', freq: 'mid', functions: ['reassuring'],
      usage_note: 'Desarma completamente a situação e faz o atendente querer compensar você. Custa três palavras.',
      examples: [
        { en: "That's alright, these things happen.", pt: 'Tudo bem, acontece.' },
        { en: "No worries — these things happen.", pt: 'Tranquilo — são coisas que acontecem.' }
      ]
    },
    {
      id: 'LEX-foo2-isntveryclean', form: "isn't very clean", type: 'chunk', ipa: '/ˈɪznt ˈveri ˈkliːn/',
      meaning_en: 'A softened way of saying something is dirty.',
      meaning_pt: 'não está muito limpo', register: 'neutral', freq: 'mid', functions: ['complaining'],
      pattern: "isn't very + [ADJETIVO POSITIVO]",
      usage_note: 'Padrão de ouro do inglês: em vez do adjetivo negativo ("this is dirty"), negue o positivo ("isn\'t very clean"). Vale para tudo: isn\'t very warm, isn\'t very fresh.',
      examples: [
        { en: "Sorry, this glass isn't very clean.", pt: 'Desculpa, esse copo não está muito limpo.' },
        { en: "The soup isn't very hot, I'm afraid.", pt: 'A sopa não está muito quente, infelizmente.' }
      ]
    },
    {
      id: 'LEX-foo2-isthatokay', form: 'Is that okay?', type: 'chunk', ipa: '/ˌɪz ðæt ˈəʊkeɪ/',
      meaning_en: 'Check that the other person accepts your proposal.',
      meaning_pt: 'Tudo bem assim?', register: 'informal', freq: 'high', functions: ['checking'],
      usage_note: 'Fecha qualquer oferta. Você vai ouvir isso o tempo todo e também vai precisar produzir.',
      examples: [
        { en: "It'll take about ten minutes. Is that okay?", pt: 'Vai levar uns dez minutos. Tudo bem assim?' },
        { en: 'I can only do Friday. Is that okay?', pt: 'Só consigo na sexta. Tudo bem?' }
      ]
    },
    {
      id: 'LEX-foo2-rightaway', form: 'right away', type: 'chunk', ipa: '/ˌraɪt əˈweɪ/',
      meaning_en: 'Immediately.', meaning_pt: 'agora mesmo, já',
      register: 'neutral', freq: 'high',
      usage_note: 'Sempre no fim da frase. "Immediately" é mais formal; "right away" é o que se ouve num restaurante.',
      examples: [
        { en: "I'll bring you a new one right away.", pt: 'Já trago outro para você.' },
        { en: "I'll do that right away.", pt: 'Vou fazer isso agora mesmo.' }
      ],
      collocation: { a: 'bring it', b: 'right away' }
    },
    {
      id: 'LEX-foo2-onus', form: "it's on us", type: 'idiom', ipa: '/ɪts ˈɒn ˌʌs/',
      meaning_en: 'We are paying — you are not charged for it.',
      meaning_pt: 'é por nossa conta', register: 'informal', freq: 'mid',
      usage_note: 'Variantes: "on the house" (por conta da casa), "it\'s on me" (é por minha conta, entre amigos).',
      examples: [
        { en: 'And the drink is on us.', pt: 'E a bebida é por nossa conta.' },
        { en: "Dinner's on me tonight.", pt: 'O jantar hoje é por minha conta.' }
      ]
    },
    {
      id: 'LEX-foo2-couldwegetthebill', form: 'Could we get the bill, please?', type: 'chunk', ipa: '/kʊd wiː ɡet ðə ˈbɪl/',
      meaning_en: 'Ask to pay at the end of a meal.', meaning_pt: 'Poderia trazer a conta?',
      register: 'neutral', freq: 'high', variety: 'BrE',
      usage_note: 'Nos EUA é "check" em vez de "bill": "Could we get the check?". Levantar a mão fazendo mímica de assinar também funciona nos dois.',
      common_errors: ['The account, please', 'Bring me the bill'],
      examples: [
        { en: 'Could we get the bill, please?', pt: 'Poderia trazer a conta, por favor?' },
        { en: "When you have a moment, could we get the check?", pt: 'Quando puder, poderia trazer a conta?' }
      ]
    },
    {
      id: 'LEX-foo2-thatsalright', form: "That's alright", type: 'chunk', ipa: '/ðæts ɔːlˈraɪt/',
      meaning_en: 'Accept an apology.', meaning_pt: 'Tudo bem. / Não tem problema.',
      register: 'informal', freq: 'high', functions: ['reassuring'],
      usage_note: 'Resposta padrão a "I\'m sorry". Não confundir com "All right?" britânico, que é uma saudação.',
      examples: [
        { en: "That's alright, these things happen.", pt: 'Tudo bem, acontece.' },
        { en: "— Sorry about that! — That's alright.", pt: '— Desculpa por isso! — Tudo bem.' }
      ]
    }
  ],

  recycled: ['LEX-fun2-imafraid', 'LEX-fun2-wouldbepossible', 'LEX-fun2-sortitout', 'LEX-foo-idlike', 'LEX-fun2-norush', 'LEX-rel-noworries'],

  grammar: {
    id: 'GRM-present-perfect-intro',
    name_pt: 'A forma impessoal: "there\'s been" e por que ela protege você',
    noticing: [
      "[[There's been]] a mistake with my order.",
      "[[There's been]] a change of plan.",
      "The order [[was mixed up]].",
      "This [[wasn't]] what I ordered."
    ],
    question: 'Nenhuma dessas frases diz QUEM errou. Isso é falta de coragem, ou é escolha?',
    rule_pt: 'Inglês usa estruturas impessoais e passivas para relatar problemas sem apontar culpado: "there\'s been a mistake", "the order was mixed up", "it seems there\'s a problem". Isso não é covardia — é uma estratégia de negociação. Enquanto ninguém é acusado, todo mundo pode ajudar a resolver. Assim que você diz "you brought the wrong dish", o interlocutor precisa se defender antes de agir. Em português, "trouxeram o prato errado" já é naturalmente impessoal; em inglês, é preciso escolher a estrutura de propósito.',
    practice: [
      { stem: "Sorry, I think there's ___ a mistake.", answer: 'been', pt: 'Desculpa, acho que houve um engano.' },
      { stem: "This ___ what I ordered.", answer: "isn't", alts: ['is not', "wasn't"], pt: 'Não foi isso que eu pedi.' },
      { stem: "Could we get the ___, please?", answer: 'bill', alts: ['check'], pt: 'Poderia trazer a conta?' },
      { stem: "I'll bring you a new one right ___.", answer: 'away', pt: 'Já trago outro.' }
    ]
  },

  pronunciation: {
    focus: '"There\'s been" na fala rápida',
    tip_pt: '"There\'s been a" sai como /ðəzbiːnə/ — quatro palavras num sopro só. Se você tentar pronunciar cada uma, a frase perde o ritmo e chama mais atenção do que a reclamação em si.',
    minimal_pairs: [
      { a: "There's been a mistake", b: 'There has been a mistake', ipa_a: '/ðəzˈbiːnəmɪˈsteɪk/', ipa_b: '/ðeə hæz biːn/', pt: 'contraído × enfático' },
      { a: "isn't", b: 'is not', ipa_a: '/ˈɪznt/', ipa_b: '/ɪz ˈnɒt/', pt: 'a forma cheia soa a acusação' }
    ],
    sentence: "I'm afraid there's been a mistake — this isn't what I ordered."
  },

  l1: [
    {
      id: 'L1-you-made-mistake', category: 'pragmatic',
      pt_trigger: 'Vocês trouxeram o prato errado.', wrong: 'You brought the wrong dish.',
      correct_forms: ["I think there's been a mistake.", "Sorry, I ordered the chicken — I think this is the fish."],
      why_pt: 'A forma acusatória põe o garçom na defensiva antes de ele poder ajudar. A forma impessoal entrega a mesma informação e pede cooperação.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-foo2-theresbeenamistake']
    },
    {
      id: 'L1-dirty-direct', category: 'pragmatic',
      pt_trigger: 'Esse copo está sujo.', wrong: 'This glass is dirty.',
      correct_forms: ["This glass isn't very clean.", "Sorry, could I get a clean glass?"],
      why_pt: 'Inglês prefere negar o positivo a afirmar o negativo. "This is dirty" é factualmente correto e socialmente pesado; "isn\'t very clean" resolve igual.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-foo2-isntveryclean']
    },
    {
      id: 'L1-account-bill', category: 'false_friend',
      pt_trigger: 'A conta, por favor.', wrong: 'The account, please.',
      correct_forms: ['Could we get the bill, please?', 'Could we get the check, please?'],
      why_pt: '"Account" é conta bancária ou cadastro. Conta de restaurante é "bill" (UK) ou "check" (US). Falso cognato clássico.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-foo2-couldwegetthebill']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual abre uma reclamação acusando?', options: ["I think there's been a mistake.", 'Sorry, I ordered the chicken.', 'You brought the wrong dish.', "I'm afraid this isn't what I ordered."], answer: 'You brought the wrong dish.', why: 'Único com "you" como sujeito — põe a pessoa na defensiva.' },
    { prompt: 'Qual não é uma forma suavizada?', options: ["isn't very clean", "isn't very hot", "isn't very fresh", 'is disgusting'], answer: 'is disgusting', why: 'É escalada máxima. Reserve para quando realmente for o caso — e mesmo assim, prepare-se para o conflito.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Chame o garçom e diga que houve um engano, sem acusar.', must_use: 'LEX-foo2-theresbeenamistake', models: ["Excuse me, sorry — I think there's been a mistake with my order.", "Sorry to bother you, I think there's been a mistake."] },
    { scaffold: 'high', situation_pt: 'Explique o que você pediu e o que chegou.', must_use: 'LEX-foo2-iordered', models: ['I ordered the chicken, but this looks like fish.', 'I ordered a salad, but this is soup.'] },
    { scaffold: 'mid', situation_pt: 'O copo está sujo. Diga isso da forma suave que o inglês prefere.', must_use: 'LEX-foo2-isntveryclean', models: ["Sorry, this glass isn't very clean.", "I'm afraid this glass isn't very clean — could I get another one?"] },
    { scaffold: 'mid', situation_pt: 'O garçom pediu desculpas várias vezes. Desarme a situação.', must_use: 'LEX-foo2-thesethingshappen', models: ["That's alright, these things happen.", "No worries at all — these things happen."] },
    { scaffold: 'low', situation_pt: 'Você quer o prato certo em vez do errado. Peça a troca no degrau certo de polidez.', must_use: 'LEX-foo2-instead', models: ['Would it be possible to get the chicken instead?', "Could I get the chicken instead, if that's not too much trouble?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Excuse me — sorry, I think there's been a mistake with my order. I ordered the chicken, but this looks like fish. No worries. Would it be possible to get the chicken instead? That's fine. That's alright, these things happen. Thanks for sorting it out.",
    translation_pt: 'Com licença — desculpa, acho que houve um engano no meu pedido. Eu pedi o frango, mas isso parece peixe. Tranquilo. Seria possível trazer o frango em vez disso? Tudo bem. Tudo bem, acontece. Obrigado por resolver.',
    tips_pt: 'Mantenha a voz leve e um pouco ascendente. Uma reclamação em inglês dita em tom plano vira acusação, mesmo com as palavras certas.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 60 segundos: você está num restaurante, o prato veio errado e frio. Resolva a situação — do primeiro "excuse me" até agradecer.',
    prompt_en: 'Record yourself resolving a restaurant problem.',
    goal: 'Sair com o prato certo e sem constrangimento de parte a parte.',
    min_length: 60,
    required_items: ['LEX-foo2-theresbeenamistake', 'LEX-foo2-iordered', 'LEX-foo2-instead'],
    model_answers: [
      "Excuse me, sorry to bother you — I'm afraid there's been a mistake with my order. I ordered the roast chicken, but this looks like the fish. And I don't want to make a fuss, but it's a bit cold as well. Would it be possible to get the chicken instead? No rush at all. Thank you — that's alright, these things happen.",
      "Sorry, could I just check something? I think there's been a mistake — I ordered the chicken and this is fish. Would it be possible to swap it? Thanks so much. No, honestly, it's fine, these things happen."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: complaints and customer service', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Diálogos reais de reclamação com transcrição e quiz. Nível ligeiramente acima do seu — o que é exatamente o "i+1".'
    },
    {
      title: 'VOA — Words and Their Stories: food idioms', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1584',
      level: 'B1', duration: '4 min', accent: 'AmE', transcript: true,
      why_pt: 'Mesmo campo semântico (comida) com linguagem figurada. Serve para reencontrar o vocabulário do módulo em contexto novo.'
    },
    {
      title: 'Superstore — qualquer episódio (pedidos que dão errado)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Superstore_(TV_series)',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Trocas, devoluções e clientes insatisfeitos são o motor cômico da série. Assista com legendas em inglês.'
    },
    {
      title: 'VOA — Words and Their Stories (mesma lição, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1584',
      level: 'B1', duration: '4 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, fala natural e transcrição exata — repita até o ritmo sair sem esforço consciente.'
    }
  ]
});
