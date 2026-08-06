/* FOO-A2-01 · At the Restaurant: Full Experience (A2) */
Content.register({
  id: 'FOO-A2-01',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can handle a restaurant meal from arriving to paying.', pt: 'Consigo lidar com uma refeição no restaurante, da chegada ao pagamento.', skill: 'speaking_interaction' },
    { en: 'I can ask what something is and what the waiter recommends.', pt: 'Consigo perguntar o que é um prato e o que o garçom recomenda.', skill: 'speaking_interaction' },
    { en: 'I can understand the questions waiters actually ask at speed.', pt: 'Consigo entender as perguntas que garçons realmente fazem, na velocidade real.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Num restaurante no exterior, qual é o momento que mais te dá medo: pedir, perguntar o que é um prato, ou pedir a conta?',
    prompt_en: 'In a restaurant abroad, which moment scares you most: ordering, asking what a dish is, or getting the bill?'
  },

  audio: {
    accent: 'AmE', wpm: 138,
    lines: [
      { speaker: 'Server', text: "Hi, welcome in! Table for two? Right this way." },
      { speaker: 'Server', text: "Can I start you guys off with something to drink?" },
      { speaker: 'You', text: "Just water for me, thanks. Still is fine.", me: true },
      { speaker: 'Server', text: "You got it. I'll give you a minute with the menu." },
      { speaker: 'You', text: "Actually — quick question. What's the special today?", me: true },
      { speaker: 'Server', text: "Today it's the grilled salmon with roasted vegetables." },
      { speaker: 'You', text: "Oh nice. What do you recommend, the salmon or the pasta?", me: true },
      { speaker: 'Server', text: "Honestly? The salmon. It's really good today." },
      { speaker: 'You', text: "Sold. I'll have the salmon then.", me: true },
      { speaker: 'Server', text: "Great choice. Anything to start? Appetizer, soup?" },
      { speaker: 'You', text: "No, that's it for now, thanks.", me: true },
      { speaker: 'Server', text: "Perfect. I'll get that right in for you." },
      { speaker: 'Server', text: "How is everything so far? Everything tasting okay?" },
      { speaker: 'You', text: "It's delicious, thank you. Could we get the check when you have a sec?", me: true },
      { speaker: 'Server', text: "Of course. Together or separate?" },
      { speaker: 'You', text: "Separate, please. Card for me.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Restaurant Script Nobody Teaches You', coverage: 95,
    body: [
      'A restaurant meal in English is not one conversation. It is six short ones, spread across an hour, and each has its own fixed script. Learners usually prepare only for ordering, and then get caught off guard by the other five.',
      'It starts before you sit down. "Table for two?" and "Do you have a reservation?" are the entry questions. Then the drinks round, which almost always arrives before you have read anything: "[[Can I start you off with]] something to drink?" You do not have to decide the food yet — "just water for now" buys you time.',
      'Ordering itself is the easy part, because one phrase does most of the work: "[[I\'ll have]] the salmon." Not "I want", which sounds blunt, and not "I would like to eat", which nobody says. If you are unsure, two questions solve everything: "[[What do you recommend?]]" and "[[What\'s the special today?]]" Waiters like both — they get asked constantly.',
      'Then comes the check-in, and this one surprises people. Halfway through the meal the server appears and asks "[[How is everything?]]" This is not small talk and it is not an invitation to complain. It is a routine quality check, and the expected answer is short: "Great, thanks." If something really is wrong, this is your moment to say so.',
      'Finally, paying. "[[Could we get the check?]]" (American) or "the bill" (British). Expect one follow-up: "[[Together or separate?]]" — meaning one payment or one per person. And in the United States, tipping is not optional: 15–20% is the norm, and servers are paid assuming you will.'
    ],
    glossary: [
      { word: 'caught off guard', en: 'surprised by something you did not prepare for', pt: 'pego de surpresa' },
      { word: 'blunt', en: 'direct in a way that can sound rude', pt: 'seco, direto demais' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main point about restaurants?',
      options: [
        { text: 'A meal is six short scripted conversations, not just ordering.', correct: true },
        { text: 'You should always order the special.', correct: false },
        { text: 'Restaurants abroad are best avoided by beginners.', correct: false }
      ], answer: 'A meal is six short scripted conversations.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the text prefer "I\'ll have" over "I want"?',
      options: [
        { text: 'Because "I want" sounds blunt.', correct: true },
        { text: 'Because "I want" is grammatically wrong.', correct: false },
        { text: 'Because "I want" is too formal.', correct: false }
      ], answer: 'Because "I want" sounds blunt.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is "How is everything?" actually for?',
      options: [
        { text: 'A routine quality check expecting a short answer.', correct: true },
        { text: 'An invitation to describe the meal in detail.', correct: false },
        { text: 'A signal that you should ask for the bill.', correct: false }
      ], answer: 'A routine quality check.', evidence: 'It is a routine quality check, and the expected answer is short.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "Together or separate?" mean?',
      options: [
        { text: 'One payment for the table, or one per person.', correct: true },
        { text: 'Whether you want your dishes served at the same time.', correct: false },
        { text: 'Whether you want to sit together.', correct: false }
      ], answer: 'One payment or one per person.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the text suggest saying "just water for now"?',
      options: [
        { text: 'Because it buys you time before deciding the food.', correct: true },
        { text: 'Because ordering other drinks is expensive.', correct: false },
        { text: 'Because servers prefer simple orders.', correct: false }
      ], answer: 'It buys you time.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text presents tipping in the US as optional.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'tipping is not optional: 15–20% is the norm'
    }
  ],

  items: [
    {
      id: 'LEX-foo3-illhave', form: "I'll have…", type: 'chunk', ipa: '/aɪl ˈhæv/',
      meaning_en: 'The standard way to order food or drink.',
      meaning_pt: 'Vou querer… / Para mim, …', register: 'neutral', freq: 'high', functions: ['ordering'],
      pattern: "I'll have + [the + PRATO]",
      usage_note: 'A fórmula padrão em restaurante. Note o "the" antes do prato: "I\'ll have the salmon", não "I\'ll have salmon".',
      examples: [
        { en: "I'll have the salmon, please.", pt: 'Vou querer o salmão, por favor.' },
        { en: "I'll have the same.", pt: 'Vou querer o mesmo.' }
      ]
    },
    {
      id: 'LEX-foo3-whatdoyourecommend', form: 'What do you recommend?', type: 'chunk', ipa: '/ˌwɒt duː juː ˌrekəˈmend/',
      meaning_en: 'Ask the server for a suggestion.',
      meaning_pt: 'O que você recomenda?', register: 'neutral', freq: 'high', functions: ['ordering'],
      usage_note: 'Resolve o problema de não entender o cardápio inteiro. Garçons gostam da pergunta — ela é feita o tempo todo e costuma render uma resposta honesta.',
      examples: [
        { en: 'What do you recommend?', pt: 'O que você recomenda?' },
        { en: 'What do you recommend, the salmon or the pasta?', pt: 'O que você recomenda, o salmão ou a massa?' }
      ]
    },
    {
      id: 'LEX-foo3-whatsthespecial', form: "What's the special today?", type: 'chunk', ipa: '/ˌwɒts ðə ˈspeʃl təˈdeɪ/',
      meaning_en: 'Ask about the dish of the day.',
      meaning_pt: 'Qual é o prato do dia?', register: 'neutral', freq: 'high', functions: ['ordering'],
      usage_note: '"Special" aqui é substantivo: o prato do dia, geralmente não impresso no cardápio. Nada a ver com "especial" no sentido de excelente.',
      examples: [
        { en: "What's the special today?", pt: 'Qual é o prato do dia hoje?' },
        { en: 'Is there a special tonight?', pt: 'Tem prato do dia hoje à noite?' }
      ]
    },
    {
      id: 'LEX-foo3-canistartyouoff', form: 'Can I start you off with…?', type: 'chunk', ipa: '/kən aɪ ˈstɑːt juː ˌɒf wɪð/',
      meaning_en: 'Server\'s opening question, usually about drinks.',
      meaning_pt: 'Posso começar trazendo…? / Já vai querer beber algo?', register: 'informal', freq: 'high', functions: ['ordering'],
      usage_note: 'Você vai OUVIR muito e nunca dizer — é fala de garçom. Reconhecer é o que importa: significa "quer pedir bebida agora?".',
      examples: [
        { en: 'Can I start you off with something to drink?', pt: 'Já vai querer beber alguma coisa?' },
        { en: 'Can I start you guys off with an appetizer?', pt: 'Querem começar com uma entrada?' }
      ]
    },
    {
      id: 'LEX-foo3-thatsitfornow', form: "That's it for now", type: 'chunk', ipa: '/ˌðæts ɪt fə ˈnaʊ/',
      meaning_en: 'Close your order, leaving room to add later.',
      meaning_pt: 'Por enquanto é só isso.', register: 'informal', freq: 'high', functions: ['ordering'],
      usage_note: 'Melhor que só "no": o "for now" deixa claro que você pode pedir mais depois, o que é exatamente o que acontece numa refeição.',
      examples: [
        { en: "That's it for now, thanks.", pt: 'Por enquanto é só isso, obrigado.' },
        { en: "No, that's it for now.", pt: 'Não, por enquanto é só.' }
      ]
    },
    {
      id: 'LEX-foo3-howiseverything', form: 'How is everything?', type: 'chunk', ipa: '/ˌhaʊ ɪz ˈevriθɪŋ/',
      meaning_en: 'Server\'s mid-meal quality check.',
      meaning_pt: 'Está tudo bem? / Está tudo bom?', register: 'informal', freq: 'high', functions: ['checking'],
      usage_note: 'Não é small talk nem convite a reclamar. Resposta esperada é curta: "Great, thanks". Se algo estiver errado de verdade, é aqui que você fala.',
      examples: [
        { en: '— How is everything? — Great, thanks!', pt: '— Está tudo bom? — Ótimo, obrigado!' },
        { en: 'How is everything tasting?', pt: 'Está tudo gostoso?' }
      ]
    },
    {
      id: 'LEX-foo3-couldwegetthecheck', form: 'Could we get the check?', type: 'chunk', ipa: '/kʊd wiː ɡet ðə ˈtʃek/',
      meaning_en: 'Ask for the bill.',
      meaning_pt: 'Pode trazer a conta?', register: 'neutral', freq: 'high', functions: ['paying'],
      usage_note: '"Check" nos EUA, "bill" no Reino Unido — mesma coisa. Suavize com "when you have a sec" (quando puder), que é o que nativos acrescentam.',
      examples: [
        { en: 'Could we get the check, please?', pt: 'Pode trazer a conta, por favor?' },
        { en: 'Could we get the check when you have a sec?', pt: 'Pode trazer a conta quando puder?' }
      ]
    },
    {
      id: 'LEX-foo3-togetherorseparate', form: 'Together or separate?', type: 'chunk', ipa: '/təˈɡeðər ɔː ˈseprət/',
      meaning_en: 'One bill for the table, or one per person?',
      meaning_pt: 'Junto ou separado?', register: 'informal', freq: 'high', functions: ['paying'],
      usage_note: 'Pergunta de garçom, quase automática ao trazer a conta. Respostas: "Together", "Separate, please", ou "Separate checks".',
      examples: [
        { en: '— Together or separate? — Separate, please.', pt: '— Junto ou separado? — Separado, por favor.' },
        { en: 'Together, on this card.', pt: 'Junto, neste cartão.' }
      ]
    },
    {
      id: 'LEX-foo3-imallergicto', form: "I'm allergic to…", type: 'chunk', ipa: '/aɪm əˈlɜːdʒɪk tuː/',
      meaning_en: 'State a food allergy — safety-critical.',
      meaning_pt: 'Sou alérgico a…', register: 'neutral', freq: 'high', functions: ['ordering'],
      pattern: "I'm allergic to + [ALIMENTO]",
      usage_note: 'Diga na hora de pedir, não depois. Se for grave, acrescente "it\'s a serious allergy" — em inglês isso muda como a cozinha trata o pedido.',
      examples: [
        { en: "I'm allergic to nuts.", pt: 'Sou alérgico a castanhas.' },
        { en: "I'm allergic to shellfish — is there any in this?", pt: 'Sou alérgico a frutos do mar — tem algum nisso?' }
      ]
    },
    {
      id: 'LEX-foo3-doesitcomewith', form: 'Does it come with…?', type: 'chunk', ipa: '/dəz ɪt ˈkʌm wɪð/',
      meaning_en: 'Ask what is included with a dish.',
      meaning_pt: 'Vem acompanhado de…? / Acompanha…?', register: 'neutral', freq: 'high', functions: ['ordering'],
      pattern: 'Does it come with + [ACOMPANHAMENTO]?',
      usage_note: '"Come with" é a colocação fixa para o que acompanha o prato. Evita a surpresa de receber só a carne sem nada.',
      examples: [
        { en: 'Does it come with fries?', pt: 'Vem com batata frita?' },
        { en: 'Does it come with a side?', pt: 'Acompanha algum acompanhamento?' }
      ]
    }
  ],

  recycled: ['LEX-foo-idlike', 'LEX-foo-couldihave', 'LEX-foo-anythingelse', 'LEX-foo-howmuch', 'LEX-foo-cardorcash', 'LEX-foo2-theresbeenamistake', 'LEX-p0-thankyou'],

  grammar: {
    id: 'GRM-will-spontaneous',
    name_pt: '"I\'ll have" — o will da decisão tomada na hora',
    noticing: [
      "[[I'll have]] the salmon.",
      "[[I'll get]] the pasta, I think.",
      "[[I'll take]] the special.",
      "Actually, [[I'll just have]] water."
    ],
    question: 'Você está decidindo agora, olhando o cardápio. Por que o inglês usa "will" e não present simple ou "going to"?',
    rule_pt: 'O inglês tem dois futuros e a diferença é QUANDO você decidiu. **going to** = decisão já tomada antes de falar: "I\'m going to order the salmon" (você já sabia ao entrar). **will** = decisão tomada neste instante, na frente da pessoa. Pedir comida é o exemplo clássico: você lê o cardápio, decide agora, e diz "I\'ll have the salmon". Por isso soa errado dizer "I\'m going to have the salmon" ao garçom — sugere que você já tinha decidido e só estava esperando. Na fala é sempre contraído: "I\'ll", nunca "I will".',
    practice: [
      { stem: "(olhando o cardápio agora) ___ have the salmon.", answer: "I'll", pt: 'Vou querer o salmão.' },
      { stem: "Actually, ___ just have water, thanks.", answer: "I'll", pt: 'Na verdade, vou querer só água.' },
      { stem: "Could we ___ the check, please?", answer: 'get', pt: 'Pode trazer a conta, por favor?' },
      { stem: "Does it ___ with fries?", answer: 'come', pt: 'Vem com batata?' }
    ]
  },

  pronunciation: {
    focus: 'As perguntas do garçom vêm rápidas e coladas — reconhecer é mais importante que produzir',
    tip_pt: 'Você vai OUVIR muito mais do que falar num restaurante, e as falas de garçom são as mais comprimidas de todas, porque são repetidas cem vezes por dia. "Can I start you off with" sai quase como "kna-startchoff-with". "Are you guys ready to order?" vira "aya-guys-ready-torder?". Não tente decompor palavra por palavra: aprenda o som do bloco inteiro e o que ele significa. Se perder, "Sorry, could you say that again?" resolve.',
    minimal_pairs: [
      { a: 'Can I start you off with…', b: "K'n I startchoff with…", ipa_a: '/kæn aɪ stɑːt juː ɒf/', ipa_b: '/kn̩ aɪ ˈstɑːtʃɒf/', pt: 'cuidadoso × real' },
      { a: 'Are you ready to order?', b: "Ya ready torder?", ipa_a: '/ɑː juː ˈredi tuː ˈɔːdə/', ipa_b: '/jə ˈredi ˈtɔːdə/', pt: 'cuidadoso × real' },
      { a: 'check', b: 'chick', ipa_a: '/tʃek/', ipa_b: '/tʃɪk/', pt: 'conta × pintinho' },
      { a: 'dessert', b: 'desert', ipa_a: '/dɪˈzɜːt/', ipa_b: '/ˈdezət/', pt: 'sobremesa × deserto (tônica muda)' }
    ],
    sentence: "I'll have the salmon, please. Does it come with a side? — And could we get the check when you have a sec?"
  },

  l1: [
    {
      id: 'L1-restaurant-iwant', category: 'pragmatic',
      pt_trigger: 'Eu quero o salmão.', wrong: 'I want the salmon. · I want to eat the salmon.',
      correct_forms: ["I'll have the salmon, please.", "Could I have the salmon?"],
      why_pt: 'Em português "eu quero" é neutro em restaurante. Em inglês, "I want" soa a exigência de criança — a fórmula educada e universal é "I\'ll have" ou "Could I have".',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-foo3-illhave']
    },
    {
      id: 'L1-restaurant-howiseverything', category: 'pragmatic',
      pt_trigger: 'O garçom pergunta "How is everything?" no meio da refeição.', wrong: 'Well, the salmon is a little dry but the vegetables are good, although I expected more sauce, and…',
      correct_forms: ['Great, thanks!', "It's delicious, thank you."],
      why_pt: 'A pergunta parece um convite a avaliar, mas é verificação de rotina. Resposta longa confunde. Se algo estiver realmente errado, aí sim vale falar — mas em uma frase.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-foo3-howiseverything']
    },
    {
      id: 'L1-restaurant-bring-account', category: 'lexical',
      pt_trigger: 'Pode trazer a conta?', wrong: 'Can you bring the account? · The note, please.',
      correct_forms: ['Could we get the check, please?', 'Could we get the bill?'],
      why_pt: '"Account" é conta bancária e "note" é anotação — nenhum dos dois é conta de restaurante. É "check" (EUA) ou "bill" (Reino Unido).',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-foo3-couldwegetthecheck']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas você OUVE do garçom, mas nunca diz?', options: ['Can I start you off with something to drink?', "I'll have the salmon", 'Does it come with fries?', "I'm allergic to nuts"], answer: 'Can I start you off with something to drink?', why: 'É fala de garçom. As outras três são do cliente.' },
    { prompt: 'Qual NÃO é forma de pedir a conta?', options: ['Could we get the check?', 'Could we get the bill?', 'Together or separate?', 'The check, please'], answer: 'Together or separate?', why: 'É a pergunta que o garçom faz DEPOIS, sobre como dividir o pagamento.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você decidiu: quer o salmão. Peça ao garçom.', must_use: 'LEX-foo3-illhave', models: ["I'll have the salmon, please.", "I'll have the salmon — thanks."] },
    { scaffold: 'high', situation_pt: 'Você não entende metade do cardápio. Peça ajuda ao garçom.', must_use: 'LEX-foo3-whatdoyourecommend', models: ['What do you recommend?', "What do you recommend? It's my first time here."] },
    { scaffold: 'mid', situation_pt: 'Você é alérgico a frutos do mar e quer confirmar antes de pedir.', must_use: 'LEX-foo3-imallergicto', models: ["I'm allergic to shellfish — is there any in this?", "I'm allergic to shellfish. Which dishes are safe?"] },
    { scaffold: 'mid', situation_pt: 'Terminaram de comer. Peça a conta de forma educada e diga que vão pagar separado.', must_use: 'LEX-foo3-couldwegetthecheck', models: ['Could we get the check when you have a sec? Separate, please.', 'Could we get the check? Separate checks, if that\'s okay.'] },
    { scaffold: 'low', situation_pt: 'Escreva a sequência completa: bebida, pergunta sobre o prato, pedido, resposta ao check-in e conta.', must_use: 'LEX-foo3-thatsitfornow', models: ["Just water for me, thanks. — What's the special today? — I'll have the salmon then. That's it for now. — It's delicious, thank you. — Could we get the check, please? Separate.", "Water is fine for now. Does the pasta come with a side? Okay, I'll have the pasta. That's it for now, thanks. — Everything's great! — Could we get the check when you have a sec?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Just water for me, thanks. Quick question — what's the special today? Oh nice. What do you recommend, the salmon or the pasta? Sold, I'll have the salmon then. No, that's it for now, thanks. It's delicious. Could we get the check when you have a sec? Separate, please.",
    translation_pt: 'Só água para mim, obrigado. Pergunta rápida — qual é o prato do dia? Ah, legal. O que você recomenda, o salmão ou a massa? Fechado, vou querer o salmão então. Não, por enquanto é só isso, obrigado. Está delicioso. Pode trazer a conta quando puder? Separado, por favor.',
    tips_pt: 'Este é o roteiro inteiro de uma refeição em 20 segundos. Repita até sair sem pensar — num restaurante real você não terá tempo de montar a frase, e é justamente por isso que travar acontece.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 60 segundos representando os dois lados de uma refeição completa: bebida, uma pergunta sobre um prato, o pedido, o check-in no meio da refeição e a conta. Inclua uma alergia ou restrição alimentar.',
    prompt_en: 'Record a 60-second full restaurant meal, both roles, including a dietary restriction.',
    goal: 'Uma refeição inteira resolvida sem travar em nenhum dos seis momentos.',
    min_length: 60,
    required_items: ['LEX-foo3-illhave', 'LEX-foo3-whatdoyourecommend', 'LEX-foo3-couldwegetthecheck'],
    model_answers: [
      "— Hi, welcome in! Can I start you off with something to drink? — Just water for me, thanks. Quick question, what's the special today? — It's the grilled salmon. — Oh nice. What do you recommend, the salmon or the pasta? — Honestly, the salmon. — Sold. I'll have the salmon. And I'm allergic to nuts — is there anything in it? — No nuts, you're fine. — Perfect, that's it for now. … — How is everything? — It's delicious, thanks. Could we get the check when you have a sec? — Together or separate? — Separate, please.",
      "— Are you guys ready to order? — Almost. Does the pasta come with a side? — It comes with salad. — Great, I'll have the pasta then. I'm allergic to shellfish, so just double-checking there's none in the sauce. — None at all. — Perfect. That's it for now, thanks. … — How is everything? — Really good, thank you. Could we get the check? Separate, please."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — Real Easy English: eating out', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Situações reais curtas com transcrição. Vale para ouvir a versão britânica: lá é "bill", não "check", e a rotina do garçom é diferente.'
    },
    {
      title: 'VOA — Everyday Grammar', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Cobre a diferença entre will e going to — exatamente a gramática deste módulo, e a razão de "I\'ll have" ser a fórmula certa para pedir.'
    },
    {
      title: 'The Bear — a cozinha e o salão de um restaurante', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Bear_(TV_series)',
      level: 'B1–B2', duration: '30 min', accent: 'AmE', transcript: false,
      why_pt: 'Fala rápida e sobreposta de cozinha profissional — difícil de propósito. Use as cenas de salão, não as de cozinha, e assista com legendas em inglês.'
    },
    {
      title: 'BBC — Real Easy English (mesmo vídeo, para repetir)', provider: 'bbc_le', media: 'video', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Falante único por trecho, áudio limpo e transcrição exata — repita as falas de cliente até saírem automáticas.'
    }
  ]
});
