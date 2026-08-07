/* SHO-A2-01 · Returns, Exchanges and Refunds (A2) */
Content.register({
  id: 'SHO-A2-01',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can return something and ask for a refund or exchange.', pt: 'Consigo devolver algo e pedir reembolso ou troca.', skill: 'speaking_interaction' },
    { en: 'I can explain what is wrong with a product.', pt: 'Consigo explicar o que está errado com um produto.', skill: 'speaking_production' },
    { en: 'I can insist politely when the first answer is no.', pt: 'Consigo insistir com educação quando a primeira resposta é não.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você comprou algo no exterior e quer devolver. O que te trava mais: explicar o problema, ou insistir se disserem não?',
    prompt_en: 'You want to return something abroad. What is harder: explaining the problem, or insisting if they say no?'
  },

  audio: {
    accent: 'AmE', wpm: 140,
    lines: [
      { speaker: 'You', text: "Hi, I'd like to return this, please.", me: true },
      { speaker: 'Clerk', text: "Sure. Is there something wrong with it?" },
      { speaker: 'You', text: "It doesn't fit, unfortunately. I bought it on Saturday.", me: true },
      { speaker: 'Clerk', text: "Do you have the receipt?" },
      { speaker: 'You', text: "I do, here you go.", me: true },
      { speaker: 'Clerk', text: "Thanks. Would you like a refund or an exchange?" },
      { speaker: 'You', text: "A refund, please. Can it go back on my card?", me: true },
      { speaker: 'Clerk', text: "It can, but it takes five business days." },
      { speaker: 'You', text: "That's fine. Actually — sorry, one more thing.", me: true },
      { speaker: 'Clerk', text: "Go ahead." },
      { speaker: 'You', text: "This one is faulty. The zip is broken. Same receipt.", me: true },
      { speaker: 'Clerk', text: "Ah, that's different. Faulty items we replace right away." },
      { speaker: 'You', text: "Even after a week?", me: true },
      { speaker: 'Clerk', text: "Even after a week. Let me get you a new one." },
      { speaker: 'You', text: "That's great. Thanks for sorting it out.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Two Words That Change the Whole Conversation', coverage: 95,
    body: [
      'Returning something is where polite English stops being decoration and starts being useful. The words you choose decide whether you get your money back or a shrug.',
      'The first decision is what you are asking for. A [[refund]] is your money back. An [[exchange]] is a different item instead. [[Store credit]] is money you can only spend there. Shops will often offer the third when you want the first, so say which one you want, clearly: "I\'d like a refund, please."',
      'The second decision matters more, and most learners do not know it exists. There is a legal and practical difference between "I [[changed my mind]]" and "it is [[faulty]]". Changing your mind depends on the shop\'s goodwill and its return window — usually 14 or 30 days, receipt required. A faulty item is a different category: it is broken, damaged or does not work, and consumer law in most English-speaking countries gives you far stronger rights, often long after the return window has closed.',
      'So the word [[faulty]] is worth learning precisely. "It\'s faulty", "it\'s [[damaged]]", "it [[doesn\'t work]]", "there\'s a [[hole in it]]", "the [[zip is broken]]". Notice that these are all descriptions of the object, not of your feelings. "I don\'t like it" is a change of mind; "the zip is broken" is a fault. Same jacket, completely different conversation.',
      'When the answer is no, English has a soft escalation that works far better than raised volume. First, ask for the reason: "[[Could you explain why?]]" Then check the alternatives: "[[Is there anything you can do?]]" Then, if needed, go up: "[[Could I speak to the manager?]]" Each step is calm and each one is normal. Staff deal with this daily and are rarely offended.',
      'One phrase to keep for the end, whatever happens: "[[Thanks for sorting it out.]]" It costs nothing, and it is what a native speaker says when a problem gets solved.'
    ],
    glossary: [
      { word: 'return window', en: 'the period during which returns are accepted', pt: 'prazo de devolução' },
      { word: 'goodwill', en: 'willingness to be helpful beyond what is required', pt: 'boa vontade' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say decides the outcome of a return?',
      options: [
        { text: 'The words you choose.', correct: true },
        { text: 'How long you wait in the queue.', correct: false },
        { text: 'How much the item cost.', correct: false }
      ], answer: 'The words you choose.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is "store credit"?',
      options: [
        { text: 'Money you can only spend in that shop.', correct: true },
        { text: 'Money back on your card.', correct: false },
        { text: 'A different item instead.', correct: false }
      ], answer: 'Money only spendable there.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does "faulty" matter so much?',
      options: [
        { text: 'Consumer law gives stronger rights for faulty items.', correct: true },
        { text: 'Because it is a more formal word.', correct: false },
        { text: 'Because shops prefer that word.', correct: false }
      ], answer: 'Stronger legal rights.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the difference between "I don\'t like it" and "the zip is broken"?',
      options: [
        { text: 'One is a change of mind, the other is a fault.', correct: true },
        { text: 'One is polite, the other is rude.', correct: false },
        { text: 'There is no practical difference.', correct: false }
      ], answer: 'Change of mind vs fault.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer recommend soft escalation rather than raising your voice?',
      options: [
        { text: 'Because calm steps are normal and staff are rarely offended.', correct: true },
        { text: 'Because shouting is illegal in shops.', correct: false },
        { text: 'Because staff cannot understand loud English.', correct: false }
      ], answer: 'Calm steps work better.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says faulty items can often be returned after the normal return window.',
      options: [
        { text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }
      ], answer: 'True', evidence: 'often long after the return window has closed'
    }
  ],

  items: [
    {
      id: 'LEX-sho2-idliketoreturn', form: "I'd like to return this", type: 'chunk', ipa: '/aɪd ˌlaɪk tə rɪˈtɜːn ðɪs/',
      meaning_en: 'Open a return politely.',
      meaning_pt: 'Gostaria de devolver isto.', register: 'neutral', freq: 'high', functions: ['returning'],
      usage_note: 'Abertura padrão. Mais suave que "I want to return". O verbo "return" já implica devolver comprado — não precisa explicar mais na primeira frase.',
      examples: [
        { en: "Hi, I'd like to return this, please.", pt: 'Oi, gostaria de devolver isto, por favor.' },
        { en: "I'd like to return these — I have the receipt.", pt: 'Gostaria de devolver estes — tenho o recibo.' }
      ]
    },
    {
      id: 'LEX-sho2-refund', form: 'a refund', type: 'chunk', ipa: '/ə ˈriːfʌnd/',
      meaning_en: 'Your money back.',
      meaning_pt: 'reembolso / dinheiro de volta', register: 'neutral', freq: 'high', functions: ['returning'],
      usage_note: 'Substantivo com tônica na 1ª sílaba (RE-fund). Como verbo, a tônica muda: "to refund" /rɪˈfʌnd/. Diga qual você quer, ou vão oferecer crédito.',
      examples: [
        { en: "I'd like a refund, please.", pt: 'Gostaria de um reembolso, por favor.' },
        { en: 'Can I get a refund on my card?', pt: 'Posso receber o reembolso no cartão?' }
      ]
    },
    {
      id: 'LEX-sho2-exchange', form: 'an exchange', type: 'chunk', ipa: '/ən ɪksˈtʃeɪndʒ/',
      meaning_en: 'A different item instead of money back.',
      meaning_pt: 'troca', register: 'neutral', freq: 'high', functions: ['returning'],
      usage_note: 'Substantivo e verbo: "an exchange" / "to exchange it for a larger one". A preposição é "for": exchange X for Y.',
      examples: [
        { en: 'Could I exchange it for a larger size?', pt: 'Posso trocar por um tamanho maior?' },
        { en: '— Refund or exchange? — An exchange, please.', pt: '— Reembolso ou troca? — Troca, por favor.' }
      ]
    },
    {
      id: 'LEX-sho2-faulty', form: "It's faulty", type: 'chunk', ipa: '/ɪts ˈfɔːlti/',
      meaning_en: 'The item is defective.',
      meaning_pt: 'Está com defeito.', register: 'neutral', freq: 'high', functions: ['returning'],
      usage_note: 'Palavra-chave deste módulo: muda a categoria jurídica do pedido. Nos EUA também "defective". Sempre descreva o defeito em seguida.',
      examples: [
        { en: "This one is faulty — the zip is broken.", pt: 'Este está com defeito — o zíper quebrou.' },
        { en: "It arrived faulty.", pt: 'Chegou com defeito.' }
      ]
    },
    {
      id: 'LEX-sho2-changedmymind', form: 'I changed my mind', type: 'chunk', ipa: '/aɪ ˈtʃeɪndʒd maɪ ˈmaɪnd/',
      meaning_en: 'I no longer want it — no fault involved.',
      meaning_pt: 'Mudei de ideia.', register: 'informal', freq: 'high', functions: ['returning'],
      usage_note: 'Honesto e aceitável dentro do prazo. Mas atenção: essa categoria depende da política da loja, ao contrário de "faulty".',
      examples: [
        { en: "I changed my mind, honestly.", pt: 'Mudei de ideia, sinceramente.' },
        { en: "It doesn't fit and I changed my mind about the colour.", pt: 'Não serve e mudei de ideia sobre a cor.' }
      ]
    },
    {
      id: 'LEX-sho2-doyouhavethereceipt', form: 'Do you have the receipt?', type: 'chunk', ipa: '/dʒə ˌhæv ðə rɪˈsiːt/',
      meaning_en: 'Ask for proof of purchase.',
      meaning_pt: 'Você tem o recibo?', register: 'neutral', freq: 'high', functions: ['returning'],
      usage_note: 'Primeira pergunta em qualquer devolução. Guarde sempre o recibo. ⚠️ "receipt" tem o "p" MUDO: /rɪˈsiːt/.',
      examples: [
        { en: '— Do you have the receipt? — I do, here you go.', pt: '— Tem o recibo? — Tenho, aqui está.' },
        { en: "I don't have the receipt, but I paid by card.", pt: 'Não tenho o recibo, mas paguei com cartão.' }
      ]
    },
    {
      id: 'LEX-sho2-isthereanythingyoucando', form: 'Is there anything you can do?', type: 'chunk', ipa: '/ɪz ðeər ˈeniθɪŋ juː kən ˈduː/',
      meaning_en: 'Ask for alternatives after a refusal.',
      meaning_pt: 'Tem alguma coisa que você possa fazer?', register: 'neutral', freq: 'high', functions: ['negotiating'],
      usage_note: 'Segundo degrau da escalada educada. Não acusa ninguém e convida a pessoa a procurar uma solução — costuma funcionar melhor que insistir.',
      examples: [
        { en: 'I understand. Is there anything you can do?', pt: 'Eu entendo. Tem alguma coisa que você possa fazer?' },
        { en: 'Is there anything you can do about it?', pt: 'Dá para fazer alguma coisa a respeito?' }
      ]
    },
    {
      id: 'LEX-sho2-couldispeaktothemanager', form: 'Could I speak to the manager?', type: 'chunk', ipa: '/kʊd aɪ ˈspiːk tə ðə ˈmænɪdʒə/',
      meaning_en: 'Escalate to someone with more authority.',
      meaning_pt: 'Eu poderia falar com o gerente?', register: 'neutral', freq: 'medium', functions: ['negotiating'],
      usage_note: 'Último degrau, e ainda assim educado com "Could I". ⚠️ Dito com raiva vira estereótipo negativo — o tom calmo é o que faz funcionar.',
      examples: [
        { en: 'Could I speak to the manager, please?', pt: 'Eu poderia falar com o gerente, por favor?' },
        { en: 'Is there a manager I could speak to?', pt: 'Tem um gerente com quem eu possa falar?' }
      ]
    },
    {
      id: 'LEX-sho2-businessdays', form: 'business days', type: 'chunk', ipa: '/ˈbɪznəs deɪz/',
      meaning_en: 'Working days, excluding weekends and holidays.',
      meaning_pt: 'dias úteis', register: 'neutral', freq: 'high', functions: ['returning'],
      usage_note: 'Prazo de reembolso vem quase sempre nessa unidade. "Five business days" pode ser uma semana inteira no calendário.',
      examples: [
        { en: 'It takes five business days.', pt: 'Leva cinco dias úteis.' },
        { en: 'The refund arrives in three to five business days.', pt: 'O reembolso chega em três a cinco dias úteis.' }
      ]
    },
    {
      id: 'LEX-sho2-thanksforsorting', form: 'Thanks for sorting it out', type: 'chunk', ipa: '/ˈθæŋks fə ˈsɔːtɪŋ ɪt ˈaʊt/',
      meaning_en: 'Thank someone for resolving a problem.',
      meaning_pt: 'Obrigado por resolver.', register: 'informal', freq: 'high', functions: ['thanking'],
      usage_note: '"Sort out" é resolver, mais comum no inglês britânico. Fechar assim deixa a porta aberta para a próxima vez — e custa nada.',
      examples: [
        { en: "That's great. Thanks for sorting it out.", pt: 'Isso é ótimo. Obrigado por resolver.' },
        { en: 'Thanks for sorting that out so quickly.', pt: 'Obrigado por resolver isso tão rápido.' }
      ]
    }
  ],

  recycled: ['LEX-sho-onsale', 'LEX-sho-illtakeit', 'LEX-fun2-sorrytobother', 'LEX-fun2-sortitout', 'LEX-hom-broken', 'LEX-bod-itfits', 'LEX-foo2-theresbeenamistake'],

  grammar: {
    id: 'GRM-past-simple-purchase',
    name_pt: 'Past simple: contar o que aconteceu com a compra',
    noticing: [
      "I [[bought]] it on Saturday.",
      "It [[arrived]] damaged.",
      "I [[didn't open]] it until yesterday.",
      "[[Did you buy]] it here?"
    ],
    question: 'Repare no verbo depois de "didn\'t" e depois de "Did". O que aconteceu com o passado ali?',
    rule_pt: 'O past simple conta fato concluído com momento definido — exatamente o caso de uma compra. Regulares levam **-ed** (arrived, opened); irregulares mudam de forma (buy → bought, break → broke). A regra que mais confunde: em **negativas e perguntas**, o passado vai para o auxiliar **did**, e o verbo principal volta à forma base. Então é "I didn\'t **open** it", nunca "I didn\'t opened"; e "**Did** you **buy** it here?", nunca "Did you bought". Numa devolução, esses tempos importam de verdade, porque a data da compra decide se você tem direito.',
    practice: [
      { stem: "I ___ it on Saturday. (buy)", answer: 'bought', pt: 'Comprei no sábado.' },
      { stem: "It ___ damaged. (arrive)", answer: 'arrived', pt: 'Chegou danificado.' },
      { stem: "I ___ open it until yesterday.", answer: "didn't", pt: 'Só abri ontem.' },
      { stem: "___ you buy it here?", answer: 'Did', pt: 'Você comprou aqui?' }
    ]
  },

  pronunciation: {
    focus: 'O -ed do passado: três sons, e nenhum deles é "-ed"',
    tip_pt: 'Brasileiro tende a dizer "arrive-ED" com sílaba extra, e isso quase sempre está errado. São três casos. Depois de som surdo (/k p f s ʃ tʃ/) sai **/t/**: worked /wɜːkt/, washed /wɒʃt/. Depois de som sonoro (vogais, /b g d v z m n l r/) sai **/d/**: arrived /əˈraɪvd/, opened /ˈəʊpənd/. E SÓ depois de /t/ ou /d/ vira sílaba nova **/ɪd/**: wanted /ˈwɒntɪd/, needed /ˈniːdɪd/. Resumindo: se o verbo já termina em T ou D, você ganha uma sílaba; nos outros casos, não.',
    minimal_pairs: [
      { a: 'worked /t/', b: 'work-ed', ipa_a: '/wɜːkt/', ipa_b: '/ˈwɜːkɪd/', pt: '1 sílaba, sem vogal extra' },
      { a: 'arrived /d/', b: 'arrive-ed', ipa_a: '/əˈraɪvd/', ipa_b: '/əˈraɪvɪd/', pt: 'som /d/, sem sílaba nova' },
      { a: 'wanted /ɪd/', b: 'want-d', ipa_a: '/ˈwɒntɪd/', ipa_b: '/wɒntd/', pt: 'aqui SIM vira sílaba' },
      { a: 'refund (subst.)', b: 'refund (verbo)', ipa_a: '/ˈriːfʌnd/', ipa_b: '/rɪˈfʌnd/', pt: 'a tônica muda a classe' }
    ],
    sentence: "I bought it on Saturday and it arrived damaged — I'd like a refund, please."
  },

  l1: [
    {
      id: 'L1-return-didnt-past', category: 'grammatical',
      pt_trigger: 'Eu não abri até ontem. / Você comprou aqui?', wrong: "I didn't opened it. · Did you bought it here?",
      correct_forms: ["I didn't open it until yesterday.", 'Did you buy it here?'],
      why_pt: 'Em português o verbo carrega o passado mesmo na negativa ("não abri"). Em inglês, quando "did" aparece, ele fica com o passado e o verbo principal volta à forma base. Marcar duas vezes é o erro mais comum de A2.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-sho2-doyouhavethereceipt']
    },
    {
      id: 'L1-return-i-want', category: 'pragmatic',
      pt_trigger: 'Quero meu dinheiro de volta.', wrong: 'I want my money back. · Give me a refund.',
      correct_forms: ["I'd like a refund, please.", "Could I get a refund?"],
      why_pt: 'Em português "quero" é neutro. Em inglês, "I want" numa reclamação soa a exigência e endurece a conversa justamente quando você precisa de boa vontade.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-sho2-idliketoreturn', 'LEX-sho2-refund']
    },
    {
      id: 'L1-return-feelings-not-facts', category: 'pragmatic',
      pt_trigger: 'Explicar por que quer devolver.', wrong: "I don't like it. It's bad quality. I'm not happy.",
      correct_forms: ["It's faulty — the zip is broken.", "It doesn't work.", "It arrived damaged."],
      why_pt: 'Avaliação subjetiva ("não gostei") entra na categoria fraca de mudança de ideia. Descrever o defeito concreto move o pedido para a categoria com direito legal forte.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-sho2-faulty', 'LEX-sho2-changedmymind']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual frase te dá os direitos MAIS fortes?', options: ["It's faulty — the zip is broken", "I don't like it", 'I changed my mind', "It doesn't suit me"], answer: "It's faulty — the zip is broken", why: 'Defeito é categoria protegida por lei do consumidor; as outras dependem da política da loja.' },
    { prompt: 'Qual está gramaticalmente CORRETO?', options: ["Did you buy it here?", 'Did you bought it here?', 'You did bought it here?', 'Did you buyed it here?'], answer: 'Did you buy it here?', why: 'Com "did", o verbo principal volta à forma base.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Chegue ao balcão e abra a devolução.', must_use: 'LEX-sho2-idliketoreturn', models: ["Hi, I'd like to return this, please.", "I'd like to return this — I have the receipt."] },
    { scaffold: 'high', situation_pt: 'Diga que o produto tem defeito, descrevendo o defeito.', must_use: 'LEX-sho2-faulty', models: ["It's faulty — the zip is broken.", "It's faulty. It doesn't turn on at all."] },
    { scaffold: 'mid', situation_pt: 'Escolha entre reembolso e troca, e pergunte sobre o prazo.', must_use: 'LEX-sho2-refund', models: ["A refund, please. Can it go back on my card?", "I'd prefer a refund. How long does it take?"] },
    { scaffold: 'mid', situation_pt: 'A loja disse não. Peça alternativa sem se irritar.', must_use: 'LEX-sho2-isthereanythingyoucando', models: ['I understand. Is there anything you can do?', 'Could you explain why? Is there anything you can do?'] },
    { scaffold: 'low', situation_pt: 'Escreva a devolução inteira: abertura, motivo, recibo, escolha entre reembolso e troca, uma recusa inicial, sua escalada educada, e o agradecimento final.', must_use: 'LEX-sho2-thanksforsorting', models: ["— Hi, I'd like to return this, please. — Is there something wrong with it? — It's faulty — the zip is broken. I bought it on Saturday. — Do you have the receipt? — I do, here you go. — I'm afraid our return window is 14 days. — I understand. But it's faulty, not just a change of mind. Is there anything you can do? — Let me check with my manager. … We can replace it. — That's great. Thanks for sorting it out.", "— I'd like to return these. They don't fit. — Refund or exchange? — A refund, please. Can it go back on my card? — Five business days. — That's fine. Thanks for sorting it out."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hi, I'd like to return this, please. It doesn't fit, unfortunately. I bought it on Saturday. I do, here you go. A refund, please — can it go back on my card? That's fine. Actually, this one is faulty. The zip is broken. That's great. Thanks for sorting it out.",
    translation_pt: 'Oi, gostaria de devolver isto, por favor. Não serve, infelizmente. Comprei no sábado. Tenho sim, aqui está. Um reembolso, por favor — pode voltar para o meu cartão? Tudo bem. Na verdade, este está com defeito. O zíper quebrou. Que ótimo. Obrigado por resolver.',
    tips_pt: 'Repare no tom: nenhuma frase é agressiva, mas nenhuma é vaga. Descrição objetiva do problema com voz calma é o que mais funciona em devolução — em inglês, subir o tom costuma piorar o resultado.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma reclamação de 110 palavras por e-mail a uma loja online. Inclua: o que você comprou e quando (past simple), qual é o DEFEITO descrito objetivamente, se quer reembolso ou troca, e uma escalada educada caso já tenham recusado antes. Termine agradecendo antecipadamente.',
    prompt_en: 'Write a 110-word complaint email to an online shop about a faulty item.',
    goal: 'Uma reclamação que obtenha o reembolso sem gerar atrito.',
    min_length: 110,
    required_items: ['LEX-sho2-faulty', 'LEX-sho2-refund', 'LEX-sho2-isthereanythingyoucando'],
    model_answers: [
      "Hello,\n\nI bought a jacket from you on 12 March (order 4471) and it arrived last Tuesday. Unfortunately it's faulty — the zip is broken and won't close at all. I didn't open the package until Thursday, so I couldn't report it sooner.\n\nI'd like a refund rather than an exchange, back to the card I paid with, if possible.\n\nI contacted support on Friday and was told the return window had closed, but this is a faulty item rather than a change of mind. Is there anything you can do?\n\nThanks in advance for sorting it out.\n\nBest regards,\nAndré",
      "Hi,\n\nI ordered a pair of headphones on 3 April and they arrived two days later. They're faulty: the left side doesn't work at all, even after I tried a different cable and a different device.\n\nI have the receipt and the original packaging. I'd like a refund, please — I don't need an exchange.\n\nI understand your standard return window is 30 days and I'm within it, but I wanted to flag that this is a fault, not a change of mind.\n\nCould you let me know how long the refund takes in business days? Thanks for sorting it out."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: consumers and complaints', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Conversa natural sobre direitos do consumidor e reclamações, com transcrição. Um degrau acima deste módulo, que é exatamente o nível certo de desconforto.'
    },
    {
      title: 'VOA — Everyday Grammar: past simple', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Ataca diretamente o past simple e a regra do "did" — a gramática que este módulo exige para contar quando e onde você comprou.'
    },
    {
      title: 'Superstore — devoluções absurdas no balcão', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Superstore_(TV_series)',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'O balcão de devoluções é cenário recorrente da série, com clientes tentando de tudo. Vocabulário exato deste módulo em fala rápida e coloquial.'
    },
    {
      title: 'VOA — Everyday Grammar (mesma lição, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita verbos no passado atento aos três sons do -ed, sem inserir sílaba extra.'
    }
  ]
});
