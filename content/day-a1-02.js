/* DAY-A1-02 · Numbers, Time and Dates (A1) */
Content.register({
  id: 'DAY-A1-02',
  minutes: 14, difficulty: 1,

  objectives: [
    { en: 'I can say and understand times, prices and phone numbers.', pt: 'Consigo dizer e entender horas, preços e números de telefone.', skill: 'listening' },
    { en: 'I can arrange to meet someone at a specific time.', pt: 'Consigo combinar de encontrar alguém num horário específico.', skill: 'speaking_interaction' },
    { en: 'I can ask someone to repeat a number I did not catch.', pt: 'Consigo pedir para repetirem um número que não entendi.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Alguém fala um número de telefone rápido em inglês. Você consegue anotar? E se for um preço — "fifteen" ou "fifty"?',
    prompt_en: 'Someone says a phone number fast in English. Could you write it down?'
  },

  audio: {
    accent: 'AmE', wpm: 118,
    lines: [
      { speaker: 'Ana', text: "Hey, what time works for you tomorrow?" },
      { speaker: 'You', text: "How about three? Or is that too early?", me: true },
      { speaker: 'Ana', text: "Three is fine. Let's say quarter past three, actually." },
      { speaker: 'You', text: "Sorry, quarter past or quarter to?", me: true },
      { speaker: 'Ana', text: "Quarter past. So three fifteen." },
      { speaker: 'You', text: "Got it. Three fifteen. And where?", me: true },
      { speaker: 'Ana', text: "The café on Fifth Street. It's at number fifty." },
      { speaker: 'You', text: "Fifty or fifteen?", me: true },
      { speaker: 'Ana', text: "Five-zero. Fifty." },
      { speaker: 'You', text: "Perfect. Can you text me? What's your number?", me: true },
      { speaker: 'Ana', text: "It's five-five-five, double two, seven one." },
      { speaker: 'You', text: "Five-five-five, two-two, seven-one. See you at three fifteen!", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Two Numbers Everyone Confuses', coverage: 96,
    body: [
      'There is one pair of numbers in English that causes more real problems than any grammar rule: [[thirteen]] and [[thirty]], [[fourteen]] and [[forty]], [[fifteen]] and [[fifty]]. They differ by one small sound, and getting them wrong means paying the wrong price or arriving at the wrong address.',
      'The rule is stress, not vowels. The -teen numbers are stressed at the END: thir-TEEN, four-TEEN, fif-TEEN. The round numbers are stressed at the BEGINNING: THIR-ty, FOR-ty, FIF-ty. There is also a second clue: -teen ends in a clear /n/ sound, and -ty ends in a quick /i/. Say them next to each other and you will hear it.',
      'Native speakers know this pair is dangerous, so they disambiguate on purpose. If you ask "fifteen or fifty?", nobody is annoyed — it is a normal question. You will also hear people spell numbers out digit by digit: "[[five-zero]]", or "[[five-oh]]". That "oh" is the letter O used for zero, and it is everywhere in phone numbers and room numbers.',
      'For time, English has two systems and both are used. The digital one is easy: "three fifteen", "nine forty-five". The traditional one takes practice: "[[quarter past]] three" (3:15), "[[half past]] three" (3:30), "[[quarter to]] four" (3:45). Note that "half past three" means three THIRTY, not two thirty — the reference is the hour that already passed.',
      'Finally, dates. Americans say the month first: "March fifth" or "March 5th". The British say the day first: "the fifth of March". Both write it short, and this is where it gets dangerous — 03/05 means March 5th in the US and the 3rd of May in the UK. When it matters, write the month in letters.'
    ],
    glossary: [
      { word: 'disambiguate', en: 'make clear which of two similar things you mean', pt: 'desfazer a ambiguidade' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main difference between "fifteen" and "fifty"?',
      options: [
        { text: 'Which syllable is stressed.', correct: true },
        { text: 'The first vowel sound.', correct: false },
        { text: 'One is formal and one is informal.', correct: false }
      ], answer: 'Which syllable is stressed.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Where is the stress in "thirty"?',
      options: [
        { text: 'At the beginning: THIR-ty.', correct: true },
        { text: 'At the end: thir-TY.', correct: false },
        { text: 'Both syllables equally.', correct: false }
      ], answer: 'At the beginning.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What time is "half past three"?',
      options: [
        { text: '3:30', correct: true },
        { text: '2:30', correct: false },
        { text: '3:15', correct: false }
      ], answer: '3:30', evidence: 'the reference is the hour that already passed'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does 03/05 mean in the United States?',
      options: [
        { text: 'March 5th', correct: true },
        { text: 'The 3rd of May', correct: false },
        { text: 'It is never written that way', correct: false }
      ], answer: 'March 5th'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text says asking "fifteen or fifty?" is annoying to native speakers.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'nobody is annoyed — it is a normal question'
    }
  ],

  items: [
    {
      id: 'LEX-day2-whattimeworks', form: 'What time works for you?', type: 'chunk', ipa: '/ˌwɒt ˈtaɪm ˈwɜːks fə juː/',
      meaning_en: 'Ask what time is convenient for the other person.',
      meaning_pt: 'Que horas funciona para você?', register: 'informal', freq: 'high', functions: ['arranging'],
      usage_note: 'Mais natural que "What time do you want?" — o verbo "work" aqui significa "servir/dar certo", não trabalhar.',
      examples: [
        { en: 'What time works for you tomorrow?', pt: 'Que horas funciona para você amanhã?' },
        { en: 'Does three work for you?', pt: 'Três horas dá certo para você?' }
      ]
    },
    {
      id: 'LEX-day2-howabout', form: 'How about + [HORA]?', type: 'chunk', ipa: '/ˌhaʊ əˈbaʊt/',
      meaning_en: 'Propose a time.',
      meaning_pt: 'Que tal…?', register: 'informal', freq: 'high', functions: ['arranging'],
      pattern: 'How about + [HORA / DIA]?',
      usage_note: 'A forma mais leve de propor. Também "What about three?". Depois vem substantivo ou -ing, nunca infinitivo.',
      examples: [
        { en: 'How about three?', pt: 'Que tal três horas?' },
        { en: 'How about Friday morning?', pt: 'Que tal sexta de manhã?' }
      ]
    },
    {
      id: 'LEX-day2-quarterpast', form: 'quarter past / quarter to', type: 'chunk', ipa: '/ˈkwɔːtə ˈpɑːst/',
      meaning_en: '15 minutes after / 15 minutes before the hour.',
      meaning_pt: 'e quinze / quinze para', register: 'neutral', freq: 'high', functions: ['telling_time'],
      usage_note: '"Quarter past three" = 3:15. "Quarter to four" = 3:45. Nos EUA também se diz "quarter after". Se travar, o formato digital ("three fifteen") sempre funciona.',
      examples: [
        { en: "Let's say quarter past three.", pt: 'Vamos dizer três e quinze.' },
        { en: "It's quarter to nine.", pt: 'São quinze para as nove.' }
      ]
    },
    {
      id: 'LEX-day2-halfpast', form: 'half past + [HORA]', type: 'chunk', ipa: '/ˌhɑːf ˈpɑːst/',
      meaning_en: '30 minutes after the hour.',
      meaning_pt: 'e meia', register: 'neutral', freq: 'high', functions: ['telling_time'],
      usage_note: '⚠️ "Half past three" é 3:30, não 2:30. Em português "meia" também aponta para a hora que passou, mas a tradução literal confunde muita gente.',
      examples: [
        { en: "It's half past three.", pt: 'São três e meia.' },
        { en: 'I finish at half past five.', pt: 'Termino às cinco e meia.' }
      ]
    },
    {
      id: 'LEX-day2-fifteenfifty', form: 'fifteen / fifty', type: 'chunk', ipa: '/fɪfˈtiːn/',
      meaning_en: 'The classic confusable pair (15 vs 50).',
      meaning_pt: 'quinze / cinquenta', register: 'neutral', freq: 'high', functions: ['numbers'],
      usage_note: 'A tônica decide: fif-TEEN (fim) × FIF-ty (começo). Vale para 13/30, 14/40, 16/60, 17/70, 18/80, 19/90.',
      examples: [
        { en: "It's fifteen dollars, not fifty.", pt: 'São quinze dólares, não cinquenta.' },
        { en: 'Room fifteen or room fifty?', pt: 'Quarto quinze ou quarto cinquenta?' }
      ]
    },
    {
      id: 'LEX-day2-fiveoh', form: 'five-oh / five-zero', type: 'chunk', ipa: '/ˌfaɪv ˈəʊ/',
      meaning_en: 'Saying a number digit by digit; "oh" = zero.',
      meaning_pt: 'cinco-zero (dígito a dígito)', register: 'informal', freq: 'high', functions: ['numbers'],
      usage_note: 'Em telefone, quarto de hotel e código, o zero costuma virar "oh" (a letra O). "Room two-oh-four" = quarto 204.',
      examples: [
        { en: "Five-zero. Fifty.", pt: 'Cinco-zero. Cinquenta.' },
        { en: 'My room is three-oh-nine.', pt: 'Meu quarto é o trezentos e nove.' }
      ]
    },
    {
      id: 'LEX-day2-doubletwo', form: 'double + [DÍGITO]', type: 'chunk', ipa: '/ˈdʌbl/',
      meaning_en: 'Say a repeated digit once, with "double".',
      meaning_pt: 'dois (dígitos) iguais seguidos', register: 'neutral', freq: 'high', functions: ['numbers'],
      usage_note: 'Muito comum em números de telefone, sobretudo no Reino Unido: "double two" = 22. Reconhecer é essencial para anotar certo.',
      examples: [
        { en: 'Five-five-five, double two, seven one.', pt: 'Cinco-cinco-cinco, dois-dois, sete-um.' },
        { en: "It's double seven, then four.", pt: 'É sete-sete, depois quatro.' }
      ]
    },
    {
      id: 'LEX-day2-whatsyournumber', form: "What's your number?", type: 'chunk', ipa: '/ˌwɒts jɔː ˈnʌmbə/',
      meaning_en: 'Ask for a phone number.',
      meaning_pt: 'Qual é o seu número?', register: 'informal', freq: 'high', functions: ['exchanging_details'],
      usage_note: 'Subentende "phone number". Para pedir de forma mais suave: "Can I get your number?" ou "Can you text me?".',
      examples: [
        { en: "What's your number?", pt: 'Qual é o seu número?' },
        { en: 'Can I get your number?', pt: 'Posso pegar seu número?' }
      ]
    },
    {
      id: 'LEX-day2-gotit', form: 'Got it', type: 'chunk', ipa: '/ˈɡɒt ɪt/',
      meaning_en: 'Confirm you understood and noted the information.',
      meaning_pt: 'Entendi. / Anotado.', register: 'informal', freq: 'high', functions: ['confirming'],
      usage_note: 'Confirmação curta e muito frequente. Repetir o número depois de "got it" é o hábito que evita erro: "Got it. Three fifteen."',
      examples: [
        { en: 'Got it. Three fifteen.', pt: 'Entendi. Três e quinze.' },
        { en: '— Room 204. — Got it.', pt: '— Quarto 204. — Anotado.' }
      ]
    },
    {
      id: 'LEX-day2-onthe', form: 'on + [DIA] / at + [HORA] / in + [MÊS]', type: 'grammar_pattern', ipa: '/ɒn ət ɪn/',
      meaning_en: 'The three time prepositions.',
      meaning_pt: 'em (dia) / às (hora) / em (mês)', register: 'neutral', freq: 'high', functions: ['telling_time'],
      pattern: 'at 3pm · on Monday · in March',
      usage_note: 'Regra de tamanho: **at** para o ponto exato (hora), **on** para o dia, **in** para o período longo (mês, ano, estação).',
      examples: [
        { en: 'at three, on Friday, in March', pt: 'às três, na sexta, em março' },
        { en: "I'll see you at nine on Monday.", pt: 'Te vejo às nove na segunda.' }
      ]
    }
  ],

  recycled: ['LEX-p0-slowly', 'LEX-p0-sayagain', 'LEX-p0-thankyou', 'LEX-fun-didntcatch', 'LEX-day5-howabout', 'LEX-day5-letssay', 'LEX-day5-seeyouon'],

  grammar: {
    id: 'GRM-time-prepositions',
    name_pt: 'at, on, in: as três preposições de tempo',
    noticing: [
      "I'll see you [[at]] three fifteen.",
      "Let's meet [[on]] Friday.",
      "My birthday is [[in]] March.",
      "The café closes [[at]] midnight."
    ],
    question: 'Três preposições para tempo. Repare no tamanho do período que cada uma acompanha.',
    rule_pt: 'A regra é o tamanho da unidade de tempo, do menor para o maior. **at** = ponto exato: at 3pm, at noon, at midnight, at night. **on** = um dia inteiro: on Monday, on March 5th, on my birthday. **in** = período longo: in March, in 2026, in the morning, in the summer. Duas exceções que valem decorar: "at night" (não "in the night") e "at the weekend" no inglês britânico, contra "on the weekend" no americano. Em português usamos "em" para quase tudo, e é justamente por isso que essa distinção precisa de prática deliberada.',
    practice: [
      { stem: "I'll see you ___ three o'clock.", answer: 'at', pt: 'Te vejo às três.' },
      { stem: "The meeting is ___ Monday.", answer: 'on', pt: 'A reunião é na segunda.' },
      { stem: "My birthday is ___ March.", answer: 'in', pt: 'Meu aniversário é em março.' },
      { stem: "I don't work ___ night.", answer: 'at', pt: 'Eu não trabalho à noite.' }
    ]
  },

  pronunciation: {
    focus: '-teen × -ty: a tônica que muda o preço e o endereço',
    tip_pt: 'Este é o par mínimo mais útil de todo o curso, porque erra dinheiro e horário. Os números terminados em **-teen** têm a força no FIM e um /n/ nítido: thir-TEEN, fif-TEEN. Os terminados em **-ty** têm a força no COMEÇO e acabam num /i/ curto: THIR-ty, FIF-ty. Treine dizendo os dois em sequência — a diferença de melodia fica óbvia. E na dúvida, faça o que os nativos fazem: pergunte "fifteen or fifty?" ou peça dígito a dígito.',
    minimal_pairs: [
      { a: 'fifteen', b: 'fifty', ipa_a: '/fɪfˈtiːn/', ipa_b: '/ˈfɪfti/', pt: '15 × 50' },
      { a: 'thirteen', b: 'thirty', ipa_a: '/θɜːˈtiːn/', ipa_b: '/ˈθɜːti/', pt: '13 × 30' },
      { a: 'fourteen', b: 'forty', ipa_a: '/fɔːˈtiːn/', ipa_b: '/ˈfɔːti/', pt: '14 × 40' },
      { a: 'nineteen', b: 'ninety', ipa_a: '/naɪnˈtiːn/', ipa_b: '/ˈnaɪnti/', pt: '19 × 90' }
    ],
    sentence: "It's fifteen dollars, not fifty — and the room is three-oh-nine, at quarter past three."
  },

  l1: [
    {
      id: 'L1-time-prepositions', category: 'grammatical',
      pt_trigger: 'Te vejo na segunda às três.', wrong: 'I see you in Monday in three. · See you at Monday.',
      correct_forms: ["I'll see you at three on Monday."],
      why_pt: 'O português usa "em/na/no" para quase tudo. O inglês separa por tamanho: at (hora), on (dia), in (mês). Sem essa distinção, toda combinação de horário sai errada.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-day2-onthe']
    },
    {
      id: 'L1-time-halfpast', category: 'lexical',
      pt_trigger: 'São três e meia.', wrong: 'It is half to four. · It is three and half.',
      correct_forms: ['It\'s half past three.', "It's three thirty."],
      why_pt: '"E meia" traduz-se por "half PAST", com a hora que já passou. "Three and half" é decalque direto e não existe. Na dúvida, o formato digital sempre resolve.',
      severity: 'blocks_meaning', frequency: 'common',
      related: ['LEX-day2-halfpast']
    },
    {
      id: 'L1-numbers-stress', category: 'phonology',
      pt_trigger: 'Dizer 15 e 50.', wrong: 'FIF-teen (com tônica no começo) para 15 · fif-TY (com tônica no fim) para 50',
      correct_forms: ['fif-TEEN /fɪfˈtiːn/ = 15', 'FIF-ty /ˈfɪfti/ = 50'],
      why_pt: 'O português não usa tônica para distinguir números, então o falante brasileiro tende a acentuar os dois igual — e aí 15 e 50 viram a mesma palavra para o ouvinte.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-day2-fifteenfifty']
    }
  ],

  odd_one_out: [
    { prompt: 'Que horas é "half past three"?', options: ['3:30', '2:30', '3:15', '4:30'], answer: '3:30', why: '"Past" aponta para a hora que já passou: meia hora depois das três.' },
    { prompt: 'Qual NÃO segue a regra at/on/in?', options: ['at night', 'on Monday', 'in March', 'at 3pm'], answer: 'at night', why: 'É exceção — pela lógica do tamanho seria "in the night", mas o correto é "at night".' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Proponha encontrar alguém às três e quinze.', must_use: 'LEX-day2-howabout', models: ['How about quarter past three?', 'How about three fifteen?'] },
    { scaffold: 'high', situation_pt: 'Você não entendeu se a pessoa disse 15 ou 50. Pergunte.', must_use: 'LEX-day2-fifteenfifty', models: ['Sorry, fifteen or fifty?', 'Was that fifteen or fifty?'] },
    { scaffold: 'mid', situation_pt: 'Confirme o horário e o local repetindo a informação.', must_use: 'LEX-day2-gotit', models: ['Got it. Three fifteen, the café on Fifth Street.', 'Got it — quarter past three. See you there.'] },
    { scaffold: 'mid', situation_pt: 'Combine um encontro dizendo a hora, o dia e o mês na mesma frase.', must_use: 'LEX-day2-onthe', models: ["Let's meet at ten on Saturday.", "I'll be there at nine on Monday — my course starts in March."] },
    { scaffold: 'low', situation_pt: 'Escreva a combinação inteira: propor horário, confirmar, trocar telefone e repetir para conferir.', must_use: 'LEX-day2-whattimeworks', models: ["— What time works for you tomorrow? — How about quarter past three? — Three fifteen, got it. Can you text me? What's your number? — Five-five-five, double two, seven one. — Five-five-five, two-two, seven-one. See you at three fifteen!", "— Does Friday work for you? — How about half past two? — Got it, two thirty on Friday. What's your number so I can text you?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "How about three? Or is that too early? Sorry, quarter past or quarter to? Got it. Three fifteen. And where? Fifty or fifteen? Five-zero, got it. Can you text me? What's your number?",
    translation_pt: 'Que tal três horas? Ou é muito cedo? Desculpa, e quinze ou quinze para? Entendi. Três e quinze. E onde? Cinquenta ou quinze? Cinco-zero, anotado. Pode me mandar mensagem? Qual é o seu número?',
    tips_pt: 'Repare que metade das falas são pedidos de confirmação. Isso não é sinal de inglês fraco — é o que nativos fazem com números o tempo todo, porque o risco de erro é real.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma conversa de 70 palavras combinando um encontro com alguém. Inclua: propor um horário, um pedido de confirmação sobre um número confuso (15/50 ou 13/30), o dia da semana e a troca de telefone com dígitos repetidos.',
    prompt_en: 'Write a 70-word conversation arranging a meeting, with numbers and a confirmation check.',
    goal: 'Um combinado sem ambiguidade de horário, endereço ou telefone.',
    min_length: 70,
    required_items: ['LEX-day2-howabout', 'LEX-day2-fifteenfifty', 'LEX-day2-gotit'],
    model_answers: [
      "— Hey, what time works for you on Thursday? — How about quarter past four? — Sorry, four fifteen or four fifty? — Four fifteen. Four-one-five. — Got it, quarter past four on Thursday. Where exactly? — The bookshop at number thirty on Green Street. — Thirty or thirteen? — Three-zero, thirty. — Perfect. Can you text me? What's your number? — It's five-five-five, double four, nine two. — Got it. See you Thursday!",
      "— Does Saturday work for you? — Yes. How about half past ten? — Ten thirty, got it. And the address? — It's number fifteen, not fifty — one-five. — Got it, fifteen. What's your number in case I'm late? — Double three, seven, double one. — Thanks, see you at half past ten on Saturday."
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English Level 1 (números e horários)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Fala lenta com transcrição, repetindo números e horas em contexto. É o material certo para treinar o ouvido antes de precisar disso numa loja de verdade.'
    },
    {
      title: 'BBC Learning English — Real Easy English', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Contraponto britânico: lá "quarter past" e "double two" em telefones são muito mais frequentes que nos EUA.'
    },
    {
      title: 'Extra English — combinações e mal-entendidos do dia a dia', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Sitcom feita para aprendizes, com ritmo compreensível. Personagens combinam horários e trocam informações o tempo todo.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita os números em pares (13/30, 15/50) até a diferença de tônica sair sem esforço.'
    }
  ]
});
