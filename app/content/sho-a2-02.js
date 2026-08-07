/* SHO-A2-02 · Online Shopping and Delivery (A2) */
Content.register({
  id: 'SHO-A2-02',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can understand a checkout page and an order confirmation.', pt: 'Consigo entender uma página de pagamento e uma confirmação de pedido.', skill: 'reading' },
    { en: 'I can track a delivery and understand the status.', pt: 'Consigo rastrear uma entrega e entender o status.', skill: 'reading' },
    { en: 'I can report that an order is late, missing or wrong.', pt: 'Consigo relatar que um pedido atrasou, sumiu ou veio errado.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Você já desistiu de comprar num site em inglês por não ter certeza do que um botão fazia? Qual palavra te travou?',
    prompt_en: 'Have you ever abandoned a purchase on an English site because a button confused you?'
  },

  audio: {
    accent: 'AmE', wpm: 142,
    lines: [
      { speaker: 'Support', text: "Thanks for holding. How can I help?" },
      { speaker: 'You', text: "Hi. I placed an order last week and it hasn't arrived yet.", me: true },
      { speaker: 'Support', text: "Sorry about that. Do you have the order number?" },
      { speaker: 'You', text: "Yes — four-four-seven-one.", me: true },
      { speaker: 'Support', text: "Let me pull that up… It shows as out for delivery yesterday." },
      { speaker: 'You', text: "It says delivered on the tracking, but nothing arrived.", me: true },
      { speaker: 'Support', text: "Hmm. Have you checked with your neighbours?" },
      { speaker: 'You', text: "I did. And there's no note from the courier either.", me: true },
      { speaker: 'Support', text: "Okay. I can open a claim and send a replacement." },
      { speaker: 'You', text: "How long would the replacement take?", me: true },
      { speaker: 'Support', text: "Three to five business days, free shipping." },
      { speaker: 'You', text: "That works. Could you email me the confirmation?", me: true },
      { speaker: 'Support', text: "Already sent. Anything else?" },
      { speaker: 'You', text: "No, that's it. Thanks for your help!", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Words Between Your Card and Your Door', coverage: 95,
    body: [
      'Online shopping in English fails at two moments: the checkout page, where one wrong click costs money, and the delivery problem, where you have to explain something to a stranger who cannot see you.',
      'At checkout, four fields matter. The [[shipping address]] is where it goes; the [[billing address]] is where your card is registered — they are often different and mixing them up is why payments get declined. [[Shipping]] is the delivery cost, and it is where the surprise usually is: "[[free shipping]] over $50" is the most common offer in English-language retail. And [[estimated delivery]] is a guess, not a promise.',
      'One button deserves special attention. "[[Place order]]" is the final, irreversible click. Before it you will see "[[proceed to checkout]]" and "[[review your order]]" — those are safe. "Place order" is the one that charges your card.',
      'After buying, the tracking page speaks its own small language. "[[Order confirmed]]" means they took your money. "[[Shipped]]" or "dispatched" means it left the warehouse. "[[In transit]]" means it is moving. "[[Out for delivery]]" means it is on a van today. And "[[delivered]]" means the courier said they handed it over — which, as anyone who shops online knows, is not always the same as you having it.',
      'That last gap is where you need language. The pattern is the one from every complaint in this course: describe the fact, not the feeling. "I [[placed an order]] on the 12th and it [[hasn\'t arrived]]." "It says delivered, but nothing arrived." "The package was [[damaged]]." "You sent the [[wrong item]]."',
      'Two words open the solution. A [[claim]] is the formal case they open to investigate; a [[replacement]] is a new item sent free. Ask for both by name: "Could you open a claim and send a replacement?" That sentence, calmly delivered, resolves most delivery problems in one call.'
    ],
    glossary: [
      { word: 'courier', en: 'the delivery company or person', pt: 'entregador, transportadora' },
      { word: 'declined', en: 'refused by the bank or card company', pt: 'recusado' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'At which two moments does the text say online shopping fails?',
      options: [
        { text: 'The checkout page and the delivery problem.', correct: true },
        { text: 'Choosing the product and reading reviews.', correct: false },
        { text: 'Creating an account and logging in.', correct: false }
      ], answer: 'Checkout and delivery problems.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does mixing shipping and billing address cause problems?',
      options: [
        { text: 'It causes payments to be declined.', correct: true },
        { text: 'It makes shipping more expensive.', correct: false },
        { text: 'It cancels the order automatically.', correct: false }
      ], answer: 'Payments get declined.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which button charges your card?',
      options: [
        { text: 'Place order', correct: true },
        { text: 'Proceed to checkout', correct: false },
        { text: 'Review your order', correct: false }
      ], answer: 'Place order.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "out for delivery" mean?',
      options: [
        { text: 'It is on a van today.', correct: true },
        { text: 'It left the warehouse this week.', correct: false },
        { text: 'It has been handed over to you.', correct: false }
      ], answer: 'It is on a van today.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say "delivered" is not always the same as having it?',
      options: [
        { text: 'Because it only means the courier said they handed it over.', correct: true },
        { text: 'Because tracking pages are always wrong.', correct: false },
        { text: 'Because delivery takes an extra day.', correct: false }
      ], answer: 'It is the courier\'s claim, not proof.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says "estimated delivery" is a guarantee.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'estimated delivery is a guess, not a promise'
    }
  ],

  items: [
    {
      id: 'LEX-sho3-placedanorder', form: 'I placed an order', type: 'chunk', ipa: '/aɪ ˈpleɪst ən ˈɔːdə/',
      meaning_en: 'I bought something online.',
      meaning_pt: 'Fiz um pedido.', register: 'neutral', freq: 'high', functions: ['online_shopping'],
      usage_note: 'O verbo é "place" com pedido, não "make" nem "do". "Place an order" é colocação fixa; o botão no site é "Place order".',
      examples: [
        { en: "I placed an order last week.", pt: 'Fiz um pedido semana passada.' },
        { en: 'I placed an order on the 12th, number 4471.', pt: 'Fiz um pedido no dia 12, número 4471.' }
      ]
    },
    {
      id: 'LEX-sho3-hasntarrived', form: "It hasn't arrived yet", type: 'chunk', ipa: '/ɪt ˌhæznt əˈraɪvd jet/',
      meaning_en: 'It is late — still expected.',
      meaning_pt: 'Ainda não chegou.', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      usage_note: 'Present perfect com "yet": o prazo passou mas você ainda espera. "Yet" vai no fim e só aparece em negativas e perguntas.',
      examples: [
        { en: "It hasn't arrived yet.", pt: 'Ainda não chegou.' },
        { en: "Has it arrived yet?", pt: 'Já chegou?' }
      ]
    },
    {
      id: 'LEX-sho3-freeshipping', form: 'free shipping', type: 'chunk', ipa: '/ˌfriː ˈʃɪpɪŋ/',
      meaning_en: 'No delivery cost.',
      meaning_pt: 'frete grátis', register: 'neutral', freq: 'high', functions: ['online_shopping'],
      usage_note: '"Shipping" é o frete (EUA); no Reino Unido também "postage" e "delivery". Quase sempre condicionado: "free shipping over $50".',
      examples: [
        { en: 'Free shipping over fifty dollars.', pt: 'Frete grátis acima de cinquenta dólares.' },
        { en: 'How much is shipping?', pt: 'Quanto é o frete?' }
      ]
    },
    {
      id: 'LEX-sho3-outfordelivery', form: 'out for delivery', type: 'chunk', ipa: '/ˌaʊt fə dɪˈlɪvəri/',
      meaning_en: 'On the delivery van today.',
      meaning_pt: 'saiu para entrega', register: 'neutral', freq: 'high', functions: ['online_shopping'],
      usage_note: 'Status de rastreio: significa que chega HOJE. Distingue-se de "in transit" (a caminho, sem data) e "shipped" (saiu do depósito).',
      examples: [
        { en: 'It shows as out for delivery.', pt: 'Consta como saiu para entrega.' },
        { en: "It's been out for delivery since this morning.", pt: 'Está em rota de entrega desde hoje de manhã.' }
      ]
    },
    {
      id: 'LEX-sho3-trackingnumber', form: 'the tracking number', type: 'chunk', ipa: '/ðə ˈtrækɪŋ ˌnʌmbə/',
      meaning_en: 'The code used to follow the package.',
      meaning_pt: 'o código de rastreio', register: 'neutral', freq: 'high', functions: ['online_shopping'],
      usage_note: 'Distinto do "order number" (número do pedido). Suporte costuma pedir os dois — tenha os dois à mão antes de ligar.',
      examples: [
        { en: 'Do you have the tracking number?', pt: 'Você tem o código de rastreio?' },
        { en: "The tracking says delivered.", pt: 'O rastreio diz que foi entregue.' }
      ]
    },
    {
      id: 'LEX-sho3-wrongitem', form: 'the wrong item', type: 'chunk', ipa: '/ðə ˌrɒŋ ˈaɪtəm/',
      meaning_en: 'Not what you ordered.',
      meaning_pt: 'o item errado', register: 'neutral', freq: 'high', functions: ['reporting_problems'],
      usage_note: 'Descrição objetiva e forte. Combine com o que você pediu: "I ordered a medium and received a small."',
      examples: [
        { en: 'You sent the wrong item.', pt: 'Vocês mandaram o item errado.' },
        { en: 'I received the wrong size.', pt: 'Recebi o tamanho errado.' }
      ]
    },
    {
      id: 'LEX-sho3-openaclaim', form: 'open a claim', type: 'chunk', ipa: '/ˌəʊpən ə ˈkleɪm/',
      meaning_en: 'Start a formal investigation case.',
      meaning_pt: 'abrir uma reclamação formal', register: 'neutral', freq: 'medium', functions: ['reporting_problems'],
      usage_note: 'Termo técnico que acelera o atendimento — pedir pelo nome mostra que você sabe o processo. Também "file a claim".',
      examples: [
        { en: 'Could you open a claim for me?', pt: 'Você poderia abrir uma reclamação para mim?' },
        { en: 'I opened a claim on Monday.', pt: 'Abri uma reclamação na segunda.' }
      ]
    },
    {
      id: 'LEX-sho3-replacement', form: 'a replacement', type: 'chunk', ipa: '/ə rɪˈpleɪsmənt/',
      meaning_en: 'A new item sent to replace the lost or faulty one.',
      meaning_pt: 'uma reposição / um item substituto', register: 'neutral', freq: 'medium', functions: ['reporting_problems'],
      usage_note: 'Diferente de "refund" (dinheiro) e de "exchange" (você devolve e troca). Reposição costuma ser mais rápida que reembolso.',
      examples: [
        { en: 'Could you send a replacement?', pt: 'Vocês poderiam enviar uma reposição?' },
        { en: 'They sent a replacement free of charge.', pt: 'Mandaram uma reposição sem custo.' }
      ]
    },
    {
      id: 'LEX-sho3-couldyouemailme', form: 'Could you email me…?', type: 'chunk', ipa: '/kʊd juː ˈiːmeɪl miː/',
      meaning_en: 'Ask for written confirmation.',
      meaning_pt: 'Você poderia me enviar por e-mail…?', register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'Pedir confirmação escrita é a jogada mais útil em qualquer atendimento — deixa registro. "Email" funciona como verbo em inglês.',
      examples: [
        { en: 'Could you email me the confirmation?', pt: 'Você poderia me enviar a confirmação por e-mail?' },
        { en: 'Could you email me the claim number?', pt: 'Poderia me mandar o número da reclamação por e-mail?' }
      ]
    },
    {
      id: 'LEX-sho3-thatworks', form: 'That works', type: 'chunk', ipa: '/ˈðæt ˈwɜːks/',
      meaning_en: 'That solution is acceptable to me.',
      meaning_pt: 'Assim funciona. / Por mim, tudo bem.', register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Aceitação prática e neutra de uma proposta. Mesma família de "Friday works" — o verbo "work" no sentido de servir.',
      examples: [
        { en: 'That works. Thanks.', pt: 'Assim funciona. Obrigado.' },
        { en: 'Three to five days? That works for me.', pt: 'Três a cinco dias? Por mim, tudo bem.' }
      ]
    }
  ],

  recycled: ['LEX-sho2-refund', 'LEX-sho2-businessdays', 'LEX-sho2-faulty', 'LEX-sho2-thanksforsorting', 'LEX-tec-login', 'LEX-hom-sincefor', 'LEX-day2-fiveoh'],

  grammar: {
    id: 'GRM-present-perfect-yet-already',
    name_pt: 'yet, already, still: o vocabulário da espera',
    noticing: [
      "It [[hasn't arrived yet]].",
      "[[Has]] it arrived [[yet]]?",
      "It's [[already]] been a week.",
      "It's [[still]] not here."
    ],
    question: 'Três palavrinhas de tempo. Repare em que tipo de frase cada uma aparece.',
    rule_pt: '**yet** = ainda (não), e só aparece em negativas e perguntas, sempre no FIM: "It hasn\'t arrived yet", "Has it arrived yet?". **already** = já, em afirmativas, normalmente antes do verbo principal: "It\'s already been a week". **still** = ainda, com sentido de continuidade frustrante, e vem ANTES da negação: "It\'s **still not** here" — note que é "still not", não "not still". Todas combinam naturalmente com present perfect, porque falam de algo começado no passado que segue relevante agora. Em português usamos "já" e "ainda" com muito mais liberdade de posição, e é isso que precisa de atenção aqui.',
    practice: [
      { stem: "It hasn't arrived ___.", answer: 'yet', pt: 'Ainda não chegou.' },
      { stem: "Has it arrived ___?", answer: 'yet', pt: 'Já chegou?' },
      { stem: "It's ___ been a week.", answer: 'already', pt: 'Já faz uma semana.' },
      { stem: "It's ___ not here.", answer: 'still', pt: 'Ainda não está aqui.' }
    ]
  },

  pronunciation: {
    focus: 'Palavras de e-commerce que o português abrasileirou',
    tip_pt: 'Você já usa metade dessas palavras em português, e é isso que atrapalha. "Delivery" tem a força na SEGUNDA sílaba, /dɪˈlɪvəri/ — não "DÉ-livery". "Package" é /ˈpækɪdʒ/, com "a" curto e /dʒ/ no fim, nada de "pá-cage". "Order" é /ˈɔːdə/, sem o "r" forte que o brasileiro insere no meio. E "claim" é /kleɪm/, uma sílaba só, não "cla-im".',
    minimal_pairs: [
      { a: 'deLIVery', b: 'DÉlivery', ipa_a: '/dɪˈlɪvəri/', ipa_b: '/ˈdelɪveri/', pt: 'tônica na 2ª sílaba' },
      { a: 'package', b: 'pack-age', ipa_a: '/ˈpækɪdʒ/', ipa_b: '/pækˈeɪdʒ/', pt: 'tônica na 1ª, /dʒ/ no fim' },
      { a: 'claim', b: 'cla-im', ipa_a: '/kleɪm/', ipa_b: '/klaˈim/', pt: 'uma sílaba só' },
      { a: 'shipped', b: 'ship-ed', ipa_a: '/ʃɪpt/', ipa_b: '/ˈʃɪpɪd/', pt: 'o -ed soa /t/, sem sílaba extra' }
    ],
    sentence: "I placed an order last week and the package hasn't arrived yet — could you open a claim?"
  },

  l1: [
    {
      id: 'L1-online-make-order', category: 'lexical',
      pt_trigger: 'Fiz um pedido semana passada.', wrong: 'I made an order. · I did an order.',
      correct_forms: ['I placed an order last week.'],
      why_pt: 'Português usa "fazer" para quase tudo. A colocação fixa em inglês é "place an order" — e é literalmente o texto do botão em qualquer site.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-sho3-placedanorder']
    },
    {
      id: 'L1-online-yet-position', category: 'grammatical',
      pt_trigger: 'Ainda não chegou.', wrong: "It yet hasn't arrived. · It didn't arrive yet. · Still it's not arrived.",
      correct_forms: ["It hasn't arrived yet.", "It still hasn't arrived."],
      why_pt: '"Yet" tem posição fixa no fim da frase e pede present perfect, não past simple. E "still" vem antes da negação, não no começo da frase.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-sho3-hasntarrived']
    },
    {
      id: 'L1-online-i-am-waiting-since', category: 'grammatical',
      pt_trigger: 'Estou esperando desde segunda.', wrong: "I am waiting since Monday.",
      correct_forms: ["I've been waiting since Monday.", "I've been waiting for a week."],
      why_pt: 'Mesmo erro visto em problemas domésticos e sintomas: português usa presente com "desde", inglês exige present perfect continuous. Aparece em toda reclamação de atraso.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-hom-sincefor']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual status significa que chega HOJE?', options: ['out for delivery', 'in transit', 'shipped', 'order confirmed'], answer: 'out for delivery', why: 'Significa que está na van de entrega naquele dia.' },
    { prompt: 'Qual botão COBRA o seu cartão?', options: ['Place order', 'Proceed to checkout', 'Review your order', 'Add to cart'], answer: 'Place order', why: 'É o clique final e irreversível. Os outros são etapas seguras.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Ligue para o suporte e diga que seu pedido não chegou.', must_use: 'LEX-sho3-hasntarrived', models: ["I placed an order last week and it hasn't arrived yet.", "Hi, my order hasn't arrived yet — it's been ten days."] },
    { scaffold: 'high', situation_pt: 'O rastreio diz entregue, mas você não recebeu nada. Relate o fato.', must_use: 'LEX-sho3-trackingnumber', models: ['The tracking says delivered, but nothing arrived.', 'The tracking number shows delivered — I checked with my neighbours too.'] },
    { scaffold: 'mid', situation_pt: 'Peça as duas coisas que resolvem: investigação e item novo.', must_use: 'LEX-sho3-openaclaim', models: ['Could you open a claim and send a replacement?', 'Could you open a claim? I would rather have a replacement than a refund.'] },
    { scaffold: 'mid', situation_pt: 'Aceite o prazo proposto e peça confirmação escrita.', must_use: 'LEX-sho3-couldyouemailme', models: ['That works. Could you email me the confirmation?', 'Three to five days works. Could you email me the claim number?'] },
    { scaffold: 'low', situation_pt: 'Escreva o atendimento inteiro: pedido e data, problema, prova (rastreio), o que você já verificou, o pedido de solução e a confirmação por e-mail.', must_use: 'LEX-sho3-placedanorder', models: ["Hi. I placed an order last week — number four-four-seven-one — and it hasn't arrived yet. The tracking says delivered as of yesterday, but nothing arrived. I checked with my neighbours and there's no note from the courier either. Could you open a claim and send a replacement? … Three to five business days works. Could you email me the confirmation? Thanks for your help!", "I placed an order on the 12th and received the wrong item — I ordered a medium and got a small. It hasn't been opened. Could you send a replacement in the right size, and email me a return label? Thanks."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hi. I placed an order last week and it hasn't arrived yet. Four-four-seven-one. It says delivered on the tracking, but nothing arrived. I did check with my neighbours. And there's no note from the courier either. How long would the replacement take? That works. Could you email me the confirmation?",
    translation_pt: 'Oi. Fiz um pedido semana passada e ainda não chegou. Quatro-quatro-sete-um. O rastreio diz entregue, mas não chegou nada. Já verifiquei com os vizinhos. E também não tem bilhete do entregador. Quanto tempo levaria a reposição? Assim funciona. Você poderia me mandar a confirmação por e-mail?',
    tips_pt: 'Repare que você antecipa as perguntas do suporte: já diz que checou com os vizinhos antes de perguntarem. Isso encurta o atendimento pela metade e vale ensaiar.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem de 100 palavras ao suporte de uma loja online sobre um pedido problemático. Inclua: número e data do pedido, qual é exatamente o problema (atrasado, entregue mas ausente, ou item errado), o que o rastreio mostra, o que você já verificou por conta própria, e o que você quer como solução.',
    prompt_en: 'Write a 100-word support message about a problematic online order.',
    goal: 'Um relato que o suporte resolva sem precisar pedir mais informação.',
    min_length: 100,
    required_items: ['LEX-sho3-placedanorder', 'LEX-sho3-hasntarrived', 'LEX-sho3-replacement'],
    model_answers: [
      "Hello,\n\nI placed an order on 12 March, order number 4471, and it hasn't arrived yet. The tracking shows it as delivered yesterday at 2pm, but nothing arrived at my address. I've already checked with my neighbours and there's no note from the courier anywhere.\n\nThe estimated delivery was 15 March, so it's already three days late even by the original date.\n\nCould you open a claim and send a replacement? I'd prefer a replacement to a refund if possible. Could you also email me the claim number for my records?\n\nThanks for sorting it out.\n\nAndré",
      "Hi,\n\nI placed an order last Tuesday (number 8823) and received it this morning, but you sent the wrong item — I ordered a large and got a small. The package itself was fine, no damage.\n\nI haven't opened the item, so it's still in the original packaging.\n\nCould you send a replacement in the correct size and email me a return label for the wrong one? I'd rather exchange than get a refund.\n\nHow many business days would that take? Thanks for your help."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: online shopping', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Conversa natural sobre comércio eletrônico e hábitos de consumo, com transcrição e vocabulário destacado.'
    },
    {
      title: 'VOA Learning English — Technology Report', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Notícias de tecnologia e consumo em fala controlada e com transcrição. Reencontra o vocabulário de pedidos e entregas em contexto jornalístico.'
    },
    {
      title: 'Superstore — pedidos, entregas e clientes no balcão', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Superstore_(TV_series)',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Sitcom de varejo: estoque, pedidos errados e clientes reclamando de entrega em fala rápida e coloquial. Legendas em inglês.'
    },
    {
      title: 'BBC — 6 Minute English (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Transcrição oficial e falantes isoláveis. Repita atento à tônica de "delivery" e ao -ed de "shipped" e "ordered".'
    }
  ]
});
