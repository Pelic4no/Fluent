/* PRO-A1-04 · Word Stress: Where the Beat Falls (A1) — categoria PRO
   Variante "Pronunciation Lab" do Documento 4 §4. */
Content.register({
  id: 'PRO-A1-04',
  minutes: 12, difficulty: 2,

  objectives: [
    { en: 'I can hear which syllable carries the beat in a word.', pt: 'Consigo ouvir qual sílaba carrega a batida da palavra.', skill: 'listening' },
    { en: 'I can stress the right syllable in the words I use most.', pt: 'Consigo acentuar a sílaba certa nas palavras que mais uso.', skill: 'speaking_production' },
    { en: 'I can predict the stress of words ending in -tion, -ity and -ic.', pt: 'Consigo prever o acento de palavras terminadas em -tion, -ity e -ic.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Diga "hotel" em voz alta, em inglês. Em qual sílaba você bateu mais forte: HO ou TEL?',
    prompt_en: 'Say "hotel" out loud. Which syllable did you hit harder?',
    options: ['HO-tel', 'ho-TEL', 'As duas iguais', 'Não sei']
  },

  audio: {
    accent: 'BrE', wpm: 105,
    lines: [
      { speaker: 'Teacher', text: 'Listen: HO-tel. No — ho-TEL. The beat is on the second syllable.' },
      { speaker: 'You', text: 'ho-TEL. Hotel.', me: true },
      { speaker: 'Teacher', text: 'Good. Now a harder one. Say "comfortable".' },
      { speaker: 'You', text: 'com-FOR-ta-ble?', me: true },
      { speaker: 'Teacher', text: 'Almost — but English squeezes it. COMF-ter-ble. Three beats, not four.' },
      { speaker: 'You', text: 'COMF-ter-ble. That is much shorter than I expected.', me: true },
      { speaker: 'Teacher', text: 'That is the secret. English does not give every syllable the same time.' },
      { speaker: 'Teacher', text: 'One syllable gets the beat. The others get squeezed almost to nothing.' },
      { speaker: 'You', text: 'So if I say every syllable clearly, I sound wrong?', me: true },
      { speaker: 'Teacher', text: 'You sound careful — and a bit robotic. Native speakers eat the weak ones.' },
      { speaker: 'You', text: 'Got it. One strong, the rest weak.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The syllable that carries the word', coverage: 95,
    body: [
      'Portuguese gives its syllables fairly equal time. You can hear each one: ho-TEL has two clear beats, and both are audible. English does not work that way. It picks one syllable, hits it hard, and then squeezes everything else down until it almost disappears.',
      'Take [[comfortable]]. On paper it looks like four syllables. In speech it is three, and only one of them is strong: COMF-ter-ble. Learners who pronounce all four clearly are not wrong about the letters — they are wrong about the rhythm, and rhythm is what listeners use to recognise words.',
      'This is why stress errors are worse than they sound. Say [[hoTEL]] as HO-tel and an English speaker may take a moment to place the word, because the shape they were listening for did not arrive. Move the beat in a longer word and it can stop being recognisable at all.',
      'The good news is that a lot of English stress is {{predictable}} from the ending. Words ending in -tion or -sion put the beat right before it: informATION, deciSION. Words ending in -ity do the same: abILity, posSIBility. Words ending in -ic follow the pattern too: fantASTic, specIFic.',
      'And two-syllable words split by job: most nouns take the beat on the first syllable — [[PREsent]], REcord — while the matching verbs take it on the second — [[preSENT]], reCORD. Same spelling, different beat, different word.',
      'So the practical rule is not "learn every word". It is: find the beat, hit it properly, and let everything else get small.'
    ],
    glossary: [
      { word: 'predictable', en: 'able to be guessed in advance from a rule', pt: 'previsível' }
    ],
    translation_pt: 'O português dá às suas sílabas um tempo razoavelmente igual. Você ouve cada uma: ho-TEL tem duas batidas claras, e as duas são audíveis. O inglês não funciona assim. Ele escolhe uma sílaba, bate forte nela, e depois espreme todo o resto até quase desaparecer. Pegue "comfortable". No papel parecem quatro sílabas. Na fala são três, e só uma é forte: COMF-ter-ble. Quem pronuncia as quatro claramente não está errado sobre as letras — está errado sobre o ritmo, e é o ritmo que os ouvintes usam para reconhecer palavras. É por isso que erros de acento são piores do que parecem. Diga "hoTEL" como HO-tel e um falante de inglês pode levar um instante para localizar a palavra, porque a forma que ele esperava não chegou. Mova a batida numa palavra mais longa e ela pode deixar de ser reconhecível. A boa notícia é que boa parte do acento inglês é previsível pela terminação. Palavras terminadas em -tion ou -sion põem a batida logo antes: informATION, deciSION. Terminadas em -ity fazem o mesmo: abILity, posSIBility. Terminadas em -ic seguem o padrão também: fantASTic, specIFic. E as palavras de duas sílabas se dividem pela função: a maioria dos substantivos leva a batida na primeira sílaba — PREsent, REcord — enquanto os verbos correspondentes levam na segunda — preSENT, reCORD. Mesma grafia, batida diferente, palavra diferente. Então a regra prática não é "decore cada palavra". É: ache a batida, bata nela direito, e deixe todo o resto ficar pequeno.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main difference between Portuguese and English rhythm?',
      options: [
        { text: 'English gives every syllable equal time.', correct: false },
        { text: 'English hits one syllable hard and squeezes the rest.', correct: true, feedback: 'Isso: uma forte, o resto reduzido quase a nada.' },
        { text: 'Portuguese has no stress at all.', correct: false }
      ], answer: 'English hits one syllable hard and squeezes the rest.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How many syllables does "comfortable" have in real speech?',
      options: [
        { text: 'Four', correct: false },
        { text: 'Three', correct: true },
        { text: 'Two', correct: false }
      ], answer: 'Three', evidence: 'In speech it is three'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Where does the stress fall in words ending in -tion?',
      options: [
        { text: 'On the syllable right before the ending.', correct: true },
        { text: 'On the ending itself.', correct: false },
        { text: 'On the first syllable.', correct: false }
      ], answer: 'On the syllable right before the ending.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say stress errors are "worse than they sound"?',
      options: [
        { text: 'Because they are impolite.', correct: false },
        { text: 'Because listeners use rhythm to recognise words, so the word may not register.', correct: true },
        { text: 'Because they show poor grammar.', correct: false }
      ], answer: 'Because listeners use rhythm to recognise words, so the word may not register.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks you must memorise the stress of every English word individually.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'the practical rule is not "learn every word"'
    }
  ],

  items: [
    {
      id: 'LEX-pro4-hotel', form: 'hotel', type: 'single_word', ipa: '/həʊˈtel/',
      meaning_en: 'A place you pay to sleep in when travelling.', meaning_pt: 'hotel',
      register: 'neutral', freq: 'high',
      usage_note: 'Batida na SEGUNDA sílaba: ho-TEL. O português puxa para a primeira, e é o erro mais audível de todos porque a palavra aparece toda hora em viagem.',
      common_errors: ['HO-tel'],
      examples: [
        { en: 'The hotel is near the station.', pt: 'O hotel fica perto da estação.' },
        { en: 'I booked a hotel for two nights.', pt: 'Reservei um hotel para duas noites.' }
      ]
    },
    {
      id: 'LEX-pro4-comfortable', form: 'comfortable', type: 'single_word', ipa: '/ˈkʌmftəbl/',
      meaning_en: 'Physically pleasant; not causing discomfort.', meaning_pt: 'confortável',
      register: 'neutral', freq: 'high',
      usage_note: 'Três sílabas na fala, não quatro: COMF-ter-ble. A segunda sílaba escrita ("for") praticamente some.',
      common_errors: ['com-FOR-ta-ble', 'comfortAble'],
      examples: [
        { en: 'This chair is very comfortable.', pt: 'Esta cadeira é muito confortável.' },
        { en: 'Are you comfortable?', pt: 'Você está confortável?' }
      ]
    },
    {
      id: 'LEX-pro4-information', form: 'information', type: 'single_word', ipa: '/ˌɪnfəˈmeɪʃn/',
      meaning_en: 'Facts or details about something.', meaning_pt: 'informação',
      register: 'neutral', freq: 'high',
      usage_note: 'Terminação -tion puxa a batida para a sílaba imediatamente anterior: informAtion. Vale para todas: educAtion, situAtion, conversAtion.',
      common_errors: ['INformation', 'informaTION'],
      examples: [
        { en: 'I need more information about the course.', pt: 'Preciso de mais informação sobre o curso.' },
        { en: 'Where can I find that information?', pt: 'Onde posso achar essa informação?' }
      ]
    },
    {
      id: 'LEX-pro4-ability', form: 'ability', type: 'single_word', ipa: '/əˈbɪləti/',
      meaning_en: 'The skill or power to do something.', meaning_pt: 'capacidade, habilidade',
      register: 'neutral', freq: 'mid',
      usage_note: 'Terminação -ity segue a mesma lógica do -tion: a batida vai para a sílaba antes dela. aBILity, posSIBility, univerSIty.',
      common_errors: ['Ability (na primeira)', 'abiliTY'],
      examples: [
        { en: 'She has the ability to explain difficult things.', pt: 'Ela tem a capacidade de explicar coisas difíceis.' },
        { en: 'It takes ability and practice.', pt: 'Requer habilidade e prática.' }
      ]
    },
    {
      id: 'LEX-pro4-fantastic', form: 'fantastic', type: 'single_word', ipa: '/fænˈtæstɪk/',
      meaning_en: 'Extremely good.', meaning_pt: 'fantástico, ótimo',
      register: 'informal', freq: 'high',
      usage_note: 'Terminação -ic: batida na sílaba anterior. fanTAStic, speCIfic, terRIfic. Palavra muito usada como elogio.',
      common_errors: ['FANtastic', 'fantasTIC'],
      examples: [
        { en: 'That sounds fantastic.', pt: 'Isso parece fantástico.' },
        { en: 'The food was fantastic.', pt: 'A comida estava fantástica.' }
      ]
    },
    {
      id: 'LEX-pro4-present', form: 'PREsent / preSENT', type: 'single_word', ipa: '/ˈpreznt/ · /prɪˈzent/',
      meaning_en: 'A gift (noun) / to show or give formally (verb).', meaning_pt: 'presente (substantivo) / apresentar (verbo)',
      register: 'neutral', freq: 'high',
      usage_note: 'Mesma grafia, duas palavras. Substantivo bate na primeira (a PREsent = um presente), verbo bate na segunda (to preSENT = apresentar). Vale também para record, object, contract.',
      common_errors: ['preSENT para o substantivo', 'PREsent para o verbo'],
      examples: [
        { en: 'I bought her a present.', pt: 'Comprei um presente para ela.' },
        { en: 'I have to present the report tomorrow.', pt: 'Tenho que apresentar o relatório amanhã.' }
      ],
      accept: ['present']
    },
    {
      id: 'LEX-pro4-record', form: 'REcord / reCORD', type: 'single_word', ipa: '/ˈrekɔːd/ · /rɪˈkɔːd/',
      meaning_en: 'A stored piece of information (noun) / to capture sound (verb).', meaning_pt: 'registro, disco (substantivo) / gravar (verbo)',
      register: 'neutral', freq: 'high',
      usage_note: 'O mesmo par de PREsent/preSENT. "Play a REcord" contra "reCORD your voice" — este módulo usa os dois o tempo todo no shadowing.',
      common_errors: ['reCORD para o substantivo'],
      examples: [
        { en: 'I want to record my voice.', pt: 'Quero gravar minha voz.' },
        { en: 'That album broke a record.', pt: 'Aquele álbum bateu um recorde.' }
      ],
      accept: ['record']
    },
    {
      id: 'LEX-pro4-wheresthestress', form: "Where's the stress?", type: 'chunk', ipa: '/weəz ðə ˈstres/',
      meaning_en: 'Ask which syllable carries the beat.', meaning_pt: 'Onde é a tônica?',
      register: 'neutral', freq: 'low', functions: ['clarifying'],
      usage_note: 'Pergunta prática para fazer a um professor ou colega falante nativo. Também: "Which syllable is stressed?"',
      examples: [
        { en: "Where's the stress in this word?", pt: 'Onde é a tônica nesta palavra?' },
        { en: "Sorry, where's the stress — HO-tel or ho-TEL?", pt: 'Desculpa, onde é a tônica — HO-tel ou ho-TEL?' }
      ],
      cloze: 'the stress'
    },
    {
      id: 'LEX-pro4-sayitagainslowly', form: 'Say it again slowly', type: 'chunk', ipa: '/ˈseɪ ɪt əˈɡen ˈsləʊli/',
      meaning_en: 'Ask someone to repeat at a slower speed.', meaning_pt: 'Fala de novo devagar.',
      register: 'informal', freq: 'high', functions: ['clarifying'],
      usage_note: 'Útil justamente para acento: no ritmo normal a sílaba fraca some, e você precisa da versão lenta para localizar a batida.',
      examples: [
        { en: 'Say it again slowly, please.', pt: 'Fala de novo devagar, por favor.' },
        { en: 'Could you say it again slowly?', pt: 'Você poderia falar de novo devagar?' }
      ]
    },
    {
      id: 'LEX-pro4-onestrongtherestweak', form: 'one strong, the rest weak', type: 'chunk',
      ipa: '/wʌn ˈstrɒŋ ðə ˈrest ˈwiːk/',
      meaning_en: 'Summarise the English stress pattern.', meaning_pt: 'uma forte, o resto fraco',
      register: 'informal', freq: 'low', functions: ['describing'],
      usage_note: 'A regra do módulo em quatro palavras. Vale repetir mentalmente antes de dizer qualquer palavra longa.',
      examples: [
        { en: 'Got it — one strong, the rest weak.', pt: 'Entendi — uma forte, o resto fraco.' },
        { en: 'English rhythm is one strong, the rest weak.', pt: 'O ritmo do inglês é uma forte, o resto fraco.' }
      ]
    }
  ],

  recycled: ['LEX-pro2-thanks', 'LEX-pro-student', 'LEX-fun-couldyouspell', 'LEX-day3r-usually', 'LEX-pro1-onesoundatatime'],

  pronunciation: {
    focus: 'A batida da palavra, e o encolhimento de tudo o que não é a batida',
    tip_pt: 'Faça isto fisicamente: bata na mesa uma vez por palavra, na sílaba tônica, e diga o resto quase engolido. ho-TEL (bate no TEL). informAtion (bate no MA). COMFterble (bate no COMF). Se você bater em duas sílabas, ainda está falando com ritmo de português. As três terminações previsíveis: -tion, -ity e -ic sempre puxam a batida para a sílaba imediatamente anterior.',
    minimal_pairs: [
      { a: 'ho-TEL', b: 'HO-tel', ipa_a: '/həʊˈtel/', ipa_b: '/ˈhəʊtel/ ✗', pt: 'a batida certa × a batida do português' },
      { a: 'a PREsent', b: 'to preSENT', ipa_a: '/ˈpreznt/', ipa_b: '/prɪˈzent/', pt: 'substantivo × verbo' },
      { a: 'a REcord', b: 'to reCORD', ipa_a: '/ˈrekɔːd/', ipa_b: '/rɪˈkɔːd/', pt: 'substantivo × verbo' },
      { a: 'COMF-ter-ble', b: 'com-FOR-ta-ble', ipa_a: '/ˈkʌmftəbl/', ipa_b: '✗ quatro sílabas', pt: 'o inglês espreme' },
      { a: 'informAtion', b: 'INformation', ipa_a: '/ˌɪnfəˈmeɪʃn/', ipa_b: '✗', pt: '-tion puxa a batida' }
    ],
    sentence: 'The hotel gave me fantastic information, and the room was very comfortable.'
  },

  l1: [
    {
      id: 'L1-stress-first-syllable', category: 'phonology',
      pt_trigger: 'hotel', wrong: 'HO-tel',
      correct_forms: ['ho-TEL /həʊˈtel/'],
      why_pt: 'O português puxa o acento para a primeira sílaba em várias palavras que o inglês acentua na segunda. Como a palavra existe nas duas línguas com grafia quase igual, o falante assume que o acento também é igual.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro4-hotel']
    },
    {
      id: 'L1-stress-equal-syllables', category: 'phonology',
      pt_trigger: 'comfortable', wrong: 'com-FOR-ta-ble (quatro sílabas claras)',
      correct_forms: ['COMF-ter-ble /ˈkʌmftəbl/'],
      why_pt: 'O português dá tempo parecido a cada sílaba, então o brasileiro pronuncia todas com clareza. O inglês reduz as átonas quase a nada, e falar tudo claramente soa mecânico e atrasa o reconhecimento da palavra.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro4-comfortable']
    },
    {
      id: 'L1-stress-noun-verb', category: 'phonology',
      pt_trigger: 'Tenho que apresentar o relatório.', wrong: 'I have to PREsent the report.',
      correct_forms: ['I have to preSENT the report.'],
      why_pt: 'O português não usa deslocamento de acento para separar substantivo de verbo, então o falante mantém uma pronúncia só para as duas funções — e o ouvinte recebe a palavra da categoria errada.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-pro4-present', 'LEX-pro4-record']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual palavra NÃO tem a batida na segunda sílaba?', options: ['hotel', 'about', 'comfortable', 'because'], answer: 'comfortable', why: 'COMF-ter-ble bate na PRIMEIRA sílaba. As outras três batem na segunda.' },
    { prompt: 'Qual terminação NÃO puxa a batida para a sílaba anterior?', options: ['-tion', '-ity', '-ic', '-ing'], answer: '-ing', why: '-ing não muda o acento: WORKing, THINKing — a batida fica onde já estava no verbo.' },
    { prompt: 'Qual par NÃO muda de acento entre substantivo e verbo?', options: ['present', 'record', 'object', 'water'], answer: 'water', why: '"Water" tem a batida na primeira sílaba nas duas funções — não é um par de acento móvel.' }
  ],

  sorting: {
    title: 'Onde cai a batida?',
    bins: [
      { key: 'first', label: 'Primeira sílaba' },
      { key: 'second', label: 'Segunda sílaba' }
    ],
    tokens: [
      { text: 'COMF-ter-ble', bin: 'first', lexId: 'LEX-pro4-comfortable' },
      { text: 'ho-TEL', bin: 'second', lexId: 'LEX-pro4-hotel' },
      { text: 'a PRE-sent', bin: 'first', lexId: 'LEX-pro4-present' },
      { text: 'to re-CORD', bin: 'second', lexId: 'LEX-pro4-record' },
      { text: 'fan-TAS-tic', bin: 'second', lexId: 'LEX-pro4-fantastic' },
      { text: 'a-BIL-i-ty', bin: 'second', lexId: 'LEX-pro4-ability' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você quer saber onde fica a tônica de uma palavra nova. Pergunte.', must_use: 'LEX-pro4-wheresthestress', models: ["Where's the stress in this word?", "Sorry — where's the stress?"] },
    { scaffold: 'mid', situation_pt: 'Alguém falou uma palavra longa rápido demais e você não achou a batida.', must_use: 'LEX-pro4-sayitagainslowly', models: ['Could you say it again slowly?', 'Say it again slowly — I want to hear the stress.'] },
    { scaffold: 'low', situation_pt: 'Explique a um amigo brasileiro, em inglês, como funciona o ritmo das palavras inglesas.', must_use: 'LEX-pro4-onestrongtherestweak', models: ["In English it's one strong, the rest weak — not every syllable equal like in Portuguese.", "The trick is one strong, the rest weak. That's the whole rhythm."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "The hotel was fantastic, and the room was very comfortable. I need more information about the tour. Could you say it again slowly? Where's the stress — is it a PREsent or to preSENT? One strong, the rest weak.",
    translation_pt: 'O hotel era fantástico, e o quarto era muito confortável. Preciso de mais informação sobre o passeio. Você poderia falar de novo devagar? Onde é a tônica — é a PREsent ou to preSENT? Uma forte, o resto fraco.',
    tips_pt: 'Bata na mesa uma vez por palavra longa, na sílaba tônica, enquanto fala. Se sua mão bater duas vezes na mesma palavra, você ainda está distribuindo o tempo como o português faz. Grave-se e compare a duração das sílabas fracas com as do áudio.'
  },

  resources: [
    {
      title: 'Cambridge Dictionary — ouça o áudio e veja a marca de acento', provider: 'wikipedia', media: 'audio', role: 'listening',
      url: 'https://dictionary.cambridge.org/',
      level: 'A1–C1', duration: '2 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Cada verbete traz a transcrição fonética com o apóstrofo de tônica (ˈ) e áudio nas duas variedades — a fonte a consultar sempre que uma palavra nova aparecer.'
    },
    {
      title: 'BBC Learning English — Pronunciation: word stress', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Explica o encolhimento das sílabas átonas com exemplos falados — exatamente o ponto que este módulo mais cobra.'
    },
    {
      title: 'Youglish — busque "comfortable" e "hotel"', provider: 'youglish', media: 'video', role: 'shadowing',
      url: 'https://youglish.com/',
      level: 'A1–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Falantes reais dizendo a palavra em velocidade natural, com legenda: repita imediatamente depois de cada ocorrência para calibrar a duração das sílabas fracas.'
    }
  ]
});
