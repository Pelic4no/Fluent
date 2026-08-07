/* SHO-A1-01 · Prices and Paying (A1) */
Content.register({
  id: 'SHO-A1-01',
  minutes: 13, difficulty: 1,

  objectives: [
    { en: 'I can ask how much something costs and understand the answer.', pt: 'Consigo perguntar quanto custa e entender a resposta.', skill: 'speaking_interaction' },
    { en: 'I can pay by card or cash and answer the checkout questions.', pt: 'Consigo pagar com cartão ou dinheiro e responder as perguntas do caixa.', skill: 'speaking_interaction' },
    { en: 'I can say I am only looking, without feeling pressured.', pt: 'Consigo dizer que só estou olhando, sem me sentir pressionado.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Numa loja no exterior, o que te deixa mais travado: perguntar o preço, entender o total, ou responder as perguntas do caixa?',
    prompt_en: 'In a shop abroad, what freezes you: asking the price, hearing the total, or the checkout questions?'
  },

  audio: {
    accent: 'AmE', wpm: 132,
    lines: [
      { speaker: 'Clerk', text: "Hi there! Let me know if you need any help." },
      { speaker: 'You', text: "Thanks, I'm just looking.", me: true },
      { speaker: 'You', text: "Actually — excuse me. How much is this one?", me: true },
      { speaker: 'Clerk', text: "That one's nineteen ninety-nine." },
      { speaker: 'You', text: "Sorry, nineteen or ninety?", me: true },
      { speaker: 'Clerk', text: "Nineteen ninety-nine. One-nine." },
      { speaker: 'You', text: "Got it. Is it on sale?", me: true },
      { speaker: 'Clerk', text: "It is, actually — twenty percent off this week." },
      { speaker: 'You', text: "Nice. I'll take it.", me: true },
      { speaker: 'Clerk', text: "Great. Will that be all? Cash or card?" },
      { speaker: 'You', text: "Card, please.", me: true },
      { speaker: 'Clerk', text: "Go ahead and tap. Do you want a receipt?" },
      { speaker: 'You', text: "Yes, please. Thanks a lot!", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Six Sentences and You Can Shop Anywhere', coverage: 96,
    body: [
      'Shopping is the most script-like situation in this whole course. The clerk has maybe eight sentences, you have six, and the order almost never changes. Learn both sides and the anxiety disappears — because you will know what is coming before it arrives.',
      'It starts with an offer of help, and this is where many learners panic unnecessarily: "Can I help you?" or "Let me know if you need anything." You do not have to buy anything to answer. "[[I\'m just looking]], thanks" is a complete, polite reply, and it is what most native speakers say.',
      'Then the price. "[[How much is this?]]" for one item, "How much are these?" for several. The danger is not asking — it is hearing. Prices are where the [[thirteen/thirty]] trap does real damage, and where "nineteen ninety-nine" means $19.99, not $1999. If in doubt, ask: "Sorry, one-nine or nine-zero?"',
      'When you decide, English has one short phrase that does everything: "[[I\'ll take it]]." Not "I want to buy it", not "I will purchase this" — just "I\'ll take it", or "I\'ll take two."',
      'Then the checkout questions, which come fast and always in the same order: "[[Will that be all?]]" (finished?), "[[Cash or card?]]", "[[Do you want a receipt?]]" and sometimes "Do you have a loyalty card?" or "Would you like a bag?" You will also hear "[[Go ahead and tap]]" or "insert your chip". None of these need long answers — one or two words is exactly right.',
      'One cultural note that saves money. In the United States, the price on the tag is usually [[before tax]], so the total at the register is higher than what you read on the shelf. In the UK and most of Europe, tax is already included. Nobody warns you about this, and it surprises every visitor once.'
    ],
    glossary: [
      { word: 'script-like', en: 'following a fixed, predictable sequence', pt: 'roteirizado, previsível' },
      { word: 'register', en: 'the machine (and place) where you pay', pt: 'caixa' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer say shopping anxiety disappears?',
      options: [
        { text: 'Because the exchange is scripted, so you know what is coming.', correct: true },
        { text: 'Because clerks abroad speak slowly.', correct: false },
        { text: 'Because you can pay without talking.', correct: false }
      ], answer: 'The exchange is scripted.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is a complete polite answer to "Can I help you?" if you are browsing?',
      options: [
        { text: "I'm just looking, thanks.", correct: true },
        { text: 'You must buy something first.', correct: false },
        { text: 'No answer is expected.', correct: false }
      ], answer: "I'm just looking, thanks."
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "nineteen ninety-nine" mean as a price?',
      options: [
        { text: '$19.99', correct: true },
        { text: '$1999', correct: false },
        { text: '$99.19', correct: false }
      ], answer: '$19.99'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What surprises visitors to the United States about prices?',
      options: [
        { text: 'The tag price is usually before tax, so the total is higher.', correct: true },
        { text: 'Tax is always included in the tag price.', correct: false },
        { text: 'Prices change during the day.', correct: false }
      ], answer: 'The tag price is before tax.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say checkout answers should be short?',
      options: [
        { text: 'Because the questions are routine and one or two words is exactly right.', correct: true },
        { text: 'Because clerks are impatient.', correct: false },
        { text: 'Because long answers are grammatically wrong.', correct: false }
      ], answer: 'They are routine questions.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says you must buy something after a clerk offers help.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'You do not have to buy anything to answer.'
    }
  ],

  items: [
    {
      id: 'LEX-sho-howmuchisthis', form: 'How much is this?', type: 'chunk', ipa: '/ˌhaʊ ˈmʌtʃ ɪz ˈðɪs/',
      meaning_en: 'Ask the price of one item.',
      meaning_pt: 'Quanto custa isso?', register: 'neutral', freq: 'high', functions: ['shopping'],
      pattern: 'How much is + [singular]? / How much are + [plural]?',
      usage_note: 'Singular "is this", plural "are these". ⚠️ Não se diz "how much costs this" — a ordem em inglês é sujeito depois do verbo "to be".',
      examples: [
        { en: 'How much is this one?', pt: 'Quanto custa este aqui?' },
        { en: 'How much are these?', pt: 'Quanto custam estes?' }
      ]
    },
    {
      id: 'LEX-sho-justlooking', form: "I'm just looking", type: 'chunk', ipa: '/aɪm dʒʌst ˈlʊkɪŋ/',
      meaning_en: 'Politely decline help while browsing.',
      meaning_pt: 'Só estou olhando.', register: 'informal', freq: 'high', functions: ['shopping'],
      usage_note: 'Resposta completa e educada — não obriga a comprar nada. Sempre com "thanks" no fim, que é o que a torna simpática.',
      examples: [
        { en: "Thanks, I'm just looking.", pt: 'Obrigado, só estou olhando.' },
        { en: "I'm just browsing, thanks.", pt: 'Só estou dando uma olhada, obrigado.' }
      ]
    },
    {
      id: 'LEX-sho-illtakeit', form: "I'll take it", type: 'chunk', ipa: '/aɪl ˈteɪk ɪt/',
      meaning_en: 'Decide to buy something.',
      meaning_pt: 'Vou levar. / Vou ficar com esse.', register: 'informal', freq: 'high', functions: ['shopping'],
      usage_note: 'A fórmula padrão de decisão de compra. Mesmo "will de decisão na hora" do módulo do restaurante — por isso é sempre contraído.',
      examples: [
        { en: "I'll take it.", pt: 'Vou levar.' },
        { en: "I'll take two, please.", pt: 'Vou levar dois, por favor.' }
      ]
    },
    {
      id: 'LEX-sho-cashorcard', form: 'Cash or card?', type: 'chunk', ipa: '/ˈkæʃ ɔː ˈkɑːd/',
      meaning_en: 'How will you pay?',
      meaning_pt: 'Dinheiro ou cartão?', register: 'informal', freq: 'high', functions: ['paying'],
      usage_note: 'Pergunta de caixa, quase automática. Resposta de uma palavra: "Card, please" ou "Cash". Também aparece como "How are you paying?".',
      examples: [
        { en: '— Cash or card? — Card, please.', pt: '— Dinheiro ou cartão? — Cartão, por favor.' },
        { en: 'Are you paying by card?', pt: 'Vai pagar com cartão?' }
      ]
    },
    {
      id: 'LEX-sho-willthatbeall', form: 'Will that be all?', type: 'chunk', ipa: '/wɪl ˈðæt biː ˈɔːl/',
      meaning_en: 'Is that everything you want to buy?',
      meaning_pt: 'Vai ser só isso?', register: 'neutral', freq: 'high', functions: ['paying'],
      usage_note: 'Fala de caixa. Respostas: "That\'s it, thanks" ou "Actually, could I also get…". Reconhecer é o que importa.',
      examples: [
        { en: '— Will that be all? — That\'s it, thanks.', pt: '— Vai ser só isso? — É só isso, obrigado.' },
        { en: 'Anything else, or will that be all?', pt: 'Mais alguma coisa, ou é só isso?' }
      ]
    },
    {
      id: 'LEX-sho-onsale', form: 'on sale', type: 'chunk', ipa: '/ˌɒn ˈseɪl/',
      meaning_en: 'Being sold at a reduced price.',
      meaning_pt: 'em promoção', register: 'neutral', freq: 'high', functions: ['shopping'],
      usage_note: '⚠️ Falso amigo perigoso: "on sale" é PROMOÇÃO. "For sale" é "à venda" (que existe para ser comprado). Trocar os dois muda tudo.',
      examples: [
        { en: 'Is it on sale?', pt: 'Está em promoção?' },
        { en: "These are on sale — twenty percent off.", pt: 'Estes estão em promoção — vinte por cento de desconto.' }
      ]
    },
    {
      id: 'LEX-sho-percentoff', form: '[NÚMERO] percent off', type: 'chunk', ipa: '/pəˈsent ˈɒf/',
      meaning_en: 'A discount of that percentage.',
      meaning_pt: 'por cento de desconto', register: 'neutral', freq: 'high', functions: ['shopping'],
      usage_note: 'O "off" é obrigatório: "twenty percent off". Sem ele ("twenty percent") a frase fica incompleta em contexto de loja.',
      examples: [
        { en: "It's twenty percent off this week.", pt: 'Está com vinte por cento de desconto esta semana.' },
        { en: 'Everything is fifty percent off.', pt: 'Tudo com cinquenta por cento de desconto.' }
      ]
    },
    {
      id: 'LEX-sho-doyouwantareceipt', form: 'Do you want a receipt?', type: 'chunk', ipa: '/dʒə ˈwɒnt ə rɪˈsiːt/',
      meaning_en: 'Offer the proof of purchase.',
      meaning_pt: 'Quer o recibo / a nota?', register: 'informal', freq: 'high', functions: ['paying'],
      usage_note: '⚠️ Pronúncia traiçoeira: "receipt" é /rɪˈsiːt/ — o "p" é MUDO. Guarde o recibo se houver chance de troca.',
      examples: [
        { en: '— Do you want a receipt? — Yes, please.', pt: '— Quer o recibo? — Sim, por favor.' },
        { en: 'Would you like the receipt in the bag?', pt: 'Quer o recibo na sacola?' }
      ]
    },
    {
      id: 'LEX-sho-goaheadandtap', form: 'Go ahead and tap', type: 'chunk', ipa: '/ˌɡəʊ əˈhed ənd ˈtæp/',
      meaning_en: 'Instruction to pay contactless.',
      meaning_pt: 'Pode aproximar o cartão.', register: 'informal', freq: 'medium', functions: ['paying'],
      usage_note: '"Go ahead and…" é convite a agir, muito comum no inglês americano. Variações: "tap", "insert", "swipe" — aproximar, inserir, passar.',
      examples: [
        { en: 'Go ahead and tap.', pt: 'Pode aproximar o cartão.' },
        { en: 'You can insert your card now.', pt: 'Pode inserir o cartão agora.' }
      ]
    },
    {
      id: 'LEX-sho-beforetax', form: 'before tax / plus tax', type: 'chunk', ipa: '/bɪˌfɔː ˈtæks/',
      meaning_en: 'The price does not yet include sales tax.',
      meaning_pt: 'antes do imposto / mais imposto', register: 'neutral', freq: 'medium', functions: ['shopping'],
      usage_note: 'Realidade dos EUA: a etiqueta mostra o valor sem imposto, e o total no caixa vem maior. No Reino Unido e Europa o imposto já está incluído.',
      examples: [
        { en: "That's before tax.", pt: 'Isso é antes do imposto.' },
        { en: 'Nineteen ninety-nine plus tax.', pt: 'Dezenove e noventa e nove mais imposto.' }
      ]
    }
  ],

  recycled: ['LEX-foo-howmuch', 'LEX-foo-cardorcash', 'LEX-foo-thatsit', 'LEX-day2-fifteenfifty', 'LEX-day2-gotit', 'LEX-p0-excuseme'],

  grammar: {
    id: 'GRM-this-that-these-those',
    name_pt: 'this, that, these, those: apontar para as coisas',
    noticing: [
      "How much is [[this]]?",
      "[[That]] one's nineteen ninety-nine.",
      "How much are [[these]]?",
      "[[Those]] are on sale."
    ],
    question: 'Quatro palavras para apontar. Duas variáveis decidem qual usar — quais?',
    rule_pt: 'São duas perguntas: **perto ou longe** e **um ou vários**. Perto e singular = **this** (this shirt, aqui na minha mão). Perto e plural = **these**. Longe e singular = **that** (that one, ali na prateleira). Longe e plural = **those**. Na loja você usa os quatro em minutos. Duas ajudas práticas: acrescentar "one" evita repetir o substantivo ("How much is that one?"), e o português colapsa "este/esse/aquele" na fala informal, o que faz o brasileiro escolher quase ao acaso — mas em inglês a distinção perto/longe é sempre respeitada.',
    practice: [
      { stem: "How much is ___ ? (segurando o item)", answer: 'this', pt: 'Quanto custa isto?' },
      { stem: "How much are ___ ? (segurando vários)", answer: 'these', pt: 'Quanto custam estes?' },
      { stem: "___ one over there is cheaper.", answer: 'That', pt: 'Aquele ali é mais barato.' },
      { stem: "___ shoes on the shelf are on sale.", answer: 'Those', pt: 'Aqueles sapatos na prateleira estão em promoção.' }
    ]
  },

  pronunciation: {
    focus: 'Letras mudas e o par que custa dinheiro',
    tip_pt: 'Duas coisas neste módulo. Primeiro, letras mudas que aparecem justamente aqui: "receipt" tem "p" MUDO, /rɪˈsiːt/; "cheque" e "check" soam iguais; e "clothes" é praticamente /kləʊz/, igual a "close". Segundo, e mais caro: o par -teen/-ty volta com força, porque agora vale dinheiro. "Thirteen fifty" (13,50) e "thirty fifty" (30,50) são preços bem diferentes. Repita a estratégia dos nativos: confirme com dígitos — "one-three or three-zero?".',
    minimal_pairs: [
      { a: 'receipt', b: 're-ceipt (com p)', ipa_a: '/rɪˈsiːt/', ipa_b: '/rɪˈsiːpt/', pt: 'o "p" é mudo' },
      { a: 'thirteen', b: 'thirty', ipa_a: '/θɜːˈtiːn/', ipa_b: '/ˈθɜːti/', pt: '13 × 30 — aqui vale dinheiro' },
      { a: 'clothes', b: 'closes', ipa_a: '/kləʊz/', ipa_b: '/ˈkləʊzɪz/', pt: 'roupas × fecha' },
      { a: 'cash', b: 'cache', ipa_a: '/kæʃ/', ipa_b: '/kæʃ/', pt: 'iguais na fala — contexto decide' }
    ],
    sentence: "How much is this? Is it on sale? I'll take it — card, please. And yes, I'd like a receipt."
  },

  l1: [
    {
      id: 'L1-shopping-howmuchcosts', category: 'grammatical',
      pt_trigger: 'Quanto custa isso?', wrong: 'How much costs this? · How much this costs?',
      correct_forms: ['How much is this?', 'How much does this cost?'],
      why_pt: 'Duas opções corretas, e o brasileiro mistura as duas. Com "to be" não há auxiliar ("How much is this?"); com "cost" é preciso o "does" ("How much does this cost?").',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-sho-howmuchisthis']
    },
    {
      id: 'L1-shopping-onsale-forsale', category: 'lexical',
      pt_trigger: 'Está em promoção?', wrong: 'Is it for sale? (querendo dizer promoção)',
      correct_forms: ['Is it on sale?', 'Is there a discount?'],
      why_pt: '"For sale" significa "à venda" — a resposta seria "sim, é uma loja". Promoção é "on sale". Uma preposição muda o sentido inteiro.',
      severity: 'blocks_meaning', frequency: 'common',
      related: ['LEX-sho-onsale']
    },
    {
      id: 'L1-shopping-iwantbuy', category: 'grammatical',
      pt_trigger: 'Quero comprar isso.', wrong: 'I want buy this. · I want that I buy this.',
      correct_forms: ["I'll take it.", 'I want to buy this.'],
      why_pt: 'Depois de "want" vem sempre "to" + verbo. Mas na loja, o natural nem é isso: é "I\'ll take it", que é mais curto e mais idiomático.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-sho-illtakeit']
    }
  ],

  odd_one_out: [
    { prompt: '"Is it on sale?" significa…', options: ['Está em promoção?', 'Está à venda?', 'Já foi vendido?', 'Posso pagar depois?'], answer: 'Está em promoção?', why: '"On sale" é promoção; "for sale" é que está à venda.' },
    { prompt: 'Você está segurando VÁRIOS itens. Qual pergunta usar?', options: ['How much are these?', 'How much is this?', 'How much are those?', 'How much is that?'], answer: 'How much are these?', why: 'Perto + plural = "these", e o verbo vai para o plural: "are".' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um vendedor oferece ajuda, mas você só está olhando. Responda.', must_use: 'LEX-sho-justlooking', models: ["Thanks, I'm just looking.", "I'm just looking, but thank you."] },
    { scaffold: 'high', situation_pt: 'Pergunte o preço de um item que você está segurando.', must_use: 'LEX-sho-howmuchisthis', models: ['Excuse me, how much is this?', 'How much is this one?'] },
    { scaffold: 'mid', situation_pt: 'Você não entendeu se o preço foi 13 ou 30. Peça confirmação por dígitos.', must_use: 'LEX-day2-fifteenfifty', models: ['Sorry, thirteen or thirty? One-three or three-zero?', 'Was that thirteen fifty or thirty fifty?'] },
    { scaffold: 'mid', situation_pt: 'Decida comprar e responda à pergunta do caixa sobre pagamento.', must_use: 'LEX-sho-illtakeit', models: ["I'll take it. Card, please.", "I'll take two. Cash, and yes to the receipt."] },
    { scaffold: 'low', situation_pt: 'Escreva a compra inteira: recusar ajuda, perguntar preço, confirmar um número confuso, perguntar de promoção, decidir e pagar.', must_use: 'LEX-sho-onsale', models: ["— Can I help you? — Thanks, I'm just looking. … Excuse me, how much is this one? — Nineteen ninety-nine. — Sorry, nineteen or ninety? — One-nine. — Got it. Is it on sale? — Yes, twenty percent off. — Great, I'll take it. — Cash or card? — Card, please. — Go ahead and tap. Do you want a receipt? — Yes, please. Thanks a lot!", "— Let me know if you need help. — I'm just looking, thanks. … How much are these? — Thirty each. — Three-zero? — Yes, thirty. — Are they on sale? — Not these ones. — Okay, I'll take one. Card, please, and a receipt."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Thanks, I'm just looking. Actually — excuse me, how much is this one? Sorry, nineteen or ninety? Got it. Is it on sale? Nice. I'll take it. Card, please. Yes, please — thanks a lot!",
    translation_pt: 'Obrigado, só estou olhando. Na verdade — com licença, quanto custa este aqui? Desculpa, dezenove ou noventa? Entendi. Está em promoção? Legal. Vou levar. Cartão, por favor. Sim, por favor — muito obrigado!',
    tips_pt: 'Repare no tamanho das respostas: quase todas têm duas a quatro palavras. No caixa, resposta curta é a resposta certa — frase longa ali soa deslocada.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 50 segundos representando os dois lados de uma compra: o vendedor oferece ajuda, você recusa, depois pergunta preço, pede confirmação de um número, pergunta sobre promoção, decide comprar e passa pelo caixa até o recibo.',
    prompt_en: 'Record a 50-second complete shop purchase, both roles, from browsing to receipt.',
    goal: 'Uma compra resolvida sem travar em nenhum dos seis momentos.',
    min_length: 50,
    required_items: ['LEX-sho-howmuchisthis', 'LEX-sho-illtakeit', 'LEX-sho-cashorcard'],
    model_answers: [
      "— Hi there, let me know if you need any help. — Thanks, I'm just looking. … Actually, excuse me — how much is this one? — That one's nineteen ninety-nine. — Sorry, nineteen or ninety? — One-nine. Nineteen ninety-nine. — Got it. Is it on sale? — It is, twenty percent off this week. — Nice, I'll take it. — Will that be all? Cash or card? — Card, please. — Go ahead and tap. Do you want a receipt? — Yes, please. Thanks a lot!",
      "— Can I help you find anything? — I'm just browsing, thanks. … How much are these? — They're fourteen each. — Fourteen or forty? — One-four, fourteen. — And are they on sale? — Not right now. — That's fine, I'll take two. — Cash or card? — Cash, please. And could I get a receipt?"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — Real Easy English: shopping', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Situações curtas de loja com transcrição. Vale para ouvir a versão britânica: lá é "till" em vez de "register" e o imposto já vem incluído no preço.'
    },
    {
      title: 'VOA — Let\'s Learn English Level 1 (compras e preços)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Preços e números em fala deliberadamente lenta, com transcrição. É onde treinar o par 13/30 antes de precisar dele com dinheiro de verdade.'
    },
    {
      title: 'Superstore — o caixa e o balcão de uma loja grande', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Superstore_(TV_series)',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Sitcom passada inteira dentro de uma loja: preço, promoção, caixa e cliente confuso em quase toda cena. Legendas em inglês.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita preços em voz alta até "nineteen ninety-nine" sair como um bloco só.'
    }
  ]
});
