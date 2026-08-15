/* PTX-A2-03 · False Friends Level 2: college, parents, library (A2) — categoria PTX, espinha dorsal
   Continua PTX-A1-03. Aqui os cognatos são mais sutis: quase todos
   produzem frases plausíveis, e por isso passam despercebidos. */
Content.register({
  id: 'PTX-A2-03',
  minutes: 15, difficulty: 3,

  objectives: [
    { en: 'I can avoid the false friends that produce plausible but wrong sentences.', pt: 'Consigo evitar os falsos cognatos que produzem frases plausíveis mas erradas.', skill: 'speaking_production' },
    { en: 'I can talk about family, study and places without the classic traps.', pt: 'Consigo falar de família, estudo e lugares sem as armadilhas clássicas.', skill: 'speaking_production' },
    { en: 'I can check a suspicious cognate before using it.', pt: 'Consigo conferir um cognato suspeito antes de usá-lo.', skill: 'reading' }
  ],

  warmup: {
    prompt_pt: 'Você quer dizer "meus parentes vieram me visitar". Como começaria em inglês?',
    prompt_en: 'How do you say "meus parentes" in English?',
    options: ['my parents', 'my relatives', 'my family', 'não tenho certeza']
  },

  audio: {
    accent: 'AmE', wpm: 130,
    lines: [
      { speaker: 'Colleague', text: 'Did you have a good weekend?' },
      { speaker: 'You', text: 'Busy. Some relatives came to stay — my aunt and two cousins.', me: true },
      { speaker: 'Colleague', text: 'Nice. From where?' },
      { speaker: 'You', text: 'From Recife. My parents came too, so the flat was full.', me: true },
      { speaker: 'Colleague', text: 'Both sets at once. Brave.' },
      { speaker: 'You', text: 'Ha. On Sunday I escaped to the library to finish an assignment.', me: true },
      { speaker: 'Colleague', text: 'You are still studying? I thought you had finished.' },
      { speaker: 'You', text: "One more course. I'm doing it at a college near here — evenings only.", me: true },
      { speaker: 'Colleague', text: 'That is a lot on top of work.' },
      { speaker: 'You', text: "It is, but it's only until December. Then I'm actually free.", me: true },
      { speaker: 'Colleague', text: 'Push through. December is not far.' }
    ]
  },

  text: {
    genre: 'article', title: 'The second wave of false friends', coverage: 95,
    body: [
      'The first false friends you meet are loud. Say "I pretend to travel" and someone eventually notices. The second wave is quieter, and that is what makes it dangerous: these words produce sentences that are grammatical, plausible, and about a topic where nobody has reason to doubt you.',
      'Start with family. [[Parents]] means only your mother and father — never the wider family. For uncles, cousins, aunts and grandparents, English says [[relatives]]. So "my parents came to visit" describes exactly two people, and if you meant eight, your listener has built a small, wrong picture.',
      'Then places. A [[library]] is where books are kept and read; a place that sells them is a [[bookshop]] (British) or bookstore (American). "Livraria" points the wrong way, and the mistake sends people to the wrong building.',
      '[[College]] is the reliable one to get wrong. In American English it means university. In British English it usually means a school for ages sixteen to eighteen, or a vocational institution. Neither matches the Brazilian "colégio", which is secondary school. If you say "I studied at college" you are describing something quite different depending on who is listening.',
      'A few more that arrive constantly. [[Push]] you already know from the door; its partner [[pull]] is what "puxe" actually means. [[Costume]] is a garment for a party or a play — for habit, the word is [[custom]] or simply "habit". And [[support]] means to hold up or to back someone, not to tolerate; for "suportar" in the sense of enduring, English wants "put up with" or "stand".',
      'The defence is a habit, not a list. When a word looks familiar, that familiarity is the warning sign, not the reassurance. Check it — thirty seconds in a dictionary now prevents a mistake that would otherwise {{survive}} for a decade, because nobody will ever tell you.'
    ],
    glossary: [
      { word: 'survive', en: 'to continue existing', pt: 'sobreviver, persistir' }
    ],
    translation_pt: 'Os primeiros falsos cognatos que você encontra são barulhentos. Diga "I pretend to travel" e alguém acaba notando. A segunda onda é mais silenciosa, e é isso que a torna perigosa: estas palavras produzem frases gramaticais, plausíveis, e sobre um assunto em que ninguém tem motivo para duvidar de você. Comece pela família. "Parents" significa apenas seu pai e sua mãe — nunca a família ampliada. Para tios, primos, tias e avós, o inglês diz "relatives". Então "my parents came to visit" descreve exatamente duas pessoas, e se você queria dizer oito, quem ouviu montou uma imagem pequena e errada. Depois os lugares. "Library" é onde livros são guardados e lidos; o lugar que os vende é "bookshop" (britânico) ou "bookstore" (americano). "Livraria" aponta para o lado errado, e o erro manda as pessoas para o prédio errado. "College" é o que mais confiavelmente se erra. No inglês americano significa universidade. No britânico costuma significar uma escola para jovens de dezesseis a dezoito anos, ou uma instituição técnica. Nenhum dos dois corresponde ao "colégio" brasileiro, que é ensino médio. Se você diz "I studied at college", está descrevendo coisas bem diferentes dependendo de quem ouve. Mais alguns que chegam sem parar. "Push" você já conhece da porta; seu par "pull" é o que "puxe" de fato significa. "Costume" é roupa de festa ou de peça de teatro — para hábito, a palavra é "custom" ou simplesmente "habit". E "support" significa sustentar ou apoiar alguém, não tolerar; para "suportar" no sentido de aguentar, o inglês quer "put up with" ou "stand". A defesa é um hábito, não uma lista. Quando uma palavra parece familiar, essa familiaridade é o sinal de alerta, não a garantia. Confira — trinta segundos num dicionário agora evitam um erro que de outro modo sobreviveria uma década, porque ninguém nunca vai te avisar.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why is the second wave of false friends more dangerous?',
      options: [
        { text: 'Because the words are longer.', correct: false },
        { text: 'Because they produce plausible sentences nobody has reason to question.', correct: true, feedback: 'Isso: a frase funciona, então ninguém corrige.' },
        { text: 'Because they only appear in writing.', correct: false }
      ], answer: 'Because they produce plausible sentences nobody has reason to question.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "parents" mean in English?',
      options: [
        { text: 'Only your mother and father.', correct: true },
        { text: 'All your relatives.', correct: false },
        { text: 'Your grandparents.', correct: false }
      ], answer: 'Only your mother and father.', evidence: 'means only your mother and father'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Where do you buy a book?',
      options: [
        { text: 'a bookshop or bookstore', correct: true },
        { text: 'a library', correct: false },
        { text: 'a college', correct: false }
      ], answer: 'a bookshop or bookstore'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say familiarity is a warning sign?',
      options: [
        { text: 'Because familiar-looking words are the ones you never think to check.', correct: true },
        { text: 'Because familiar words are always wrong.', correct: false },
        { text: 'Because English borrows from Portuguese.', correct: false }
      ], answer: 'Because familiar-looking words are the ones you never think to check.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says memorising a list is the best defence.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'The defence is a habit, not a list.'
    }
  ],

  items: [
    {
      id: 'LEX-ptx6-relatives', form: 'relatives', type: 'single_word', ipa: '/ˈrelətɪvz/',
      meaning_en: 'Members of your extended family.', meaning_pt: 'parentes',
      register: 'neutral', freq: 'high',
      usage_note: 'Esta é a tradução de "parentes". Cobre tios, primos, avós — todo mundo menos você e a família imediata. Alternativa informal: "family".',
      common_errors: ['parents (para parentes)', 'relations (existe mas é mais formal)'],
      examples: [
        { en: 'Some relatives came to stay — my aunt and two cousins.', pt: 'Uns parentes vieram ficar — minha tia e dois primos.' },
        { en: 'I have relatives in Portugal.', pt: 'Tenho parentes em Portugal.' }
      ]
    },
    {
      id: 'LEX-ptx6-parents', form: 'my parents', type: 'chunk', ipa: '/maɪ ˈpeərənts/',
      meaning_en: 'Your mother and father — only those two.', meaning_pt: 'meus pais',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Exatamente duas pessoas. Usar para a família ampliada faz o ouvinte montar uma imagem menor do que você quis dizer — e ele nunca vai perguntar.',
      common_errors: ['my parents (querendo dizer parentes)', 'my fathers'],
      examples: [
        { en: 'My parents came too, so the flat was full.', pt: 'Meus pais vieram também, então o apartamento ficou cheio.' },
        { en: 'I live with my parents.', pt: 'Moro com meus pais.' }
      ]
    },
    {
      id: 'LEX-ptx6-library', form: 'the library', type: 'single_word', ipa: '/ðə ˈlaɪbrəri/',
      meaning_en: 'A place where books are kept and borrowed.', meaning_pt: 'biblioteca',
      register: 'neutral', freq: 'high',
      usage_note: 'Biblioteca, NÃO livraria. É onde se pega emprestado, não onde se compra. Batida na primeira sílaba: LAI-bruh-ree.',
      common_errors: ['library para livraria', 'li-BRA-ry'],
      examples: [
        { en: 'I escaped to the library to finish an assignment.', pt: 'Fugi para a biblioteca para terminar um trabalho.' },
        { en: 'The library closes at eight.', pt: 'A biblioteca fecha às oito.' }
      ]
    },
    {
      id: 'LEX-ptx6-bookshop', form: 'a bookshop', type: 'single_word', ipa: '/ə ˈbʊkʃɒp/',
      meaning_en: 'A shop that sells books.', meaning_pt: 'livraria',
      register: 'neutral', freq: 'high',
      usage_note: 'Esta é a tradução de "livraria". Britânico "bookshop", americano "bookstore". As duas formas são compreendidas em todo lugar.',
      common_errors: ['library', 'book house'],
      examples: [
        { en: "There's a good bookshop near the station.", pt: 'Tem uma livraria boa perto da estação.' },
        { en: 'I bought it at a bookshop in town.', pt: 'Comprei numa livraria no centro.' }
      ],
      accept: ['a bookstore']
    },
    {
      id: 'LEX-ptx6-college', form: 'college', type: 'single_word', ipa: '/ˈkɒlɪdʒ/',
      meaning_en: 'University (AmE); a school for 16–18 or a vocational institution (BrE).', meaning_pt: 'universidade (EUA) / instituto (RU)',
      register: 'neutral', freq: 'high',
      usage_note: 'NÃO é "colégio". No inglês americano é universidade; no britânico é ensino técnico ou pré-universitário. Para o colégio brasileiro, diga "secondary school" ou "high school".',
      common_errors: ['college para colégio', 'colleague (que é colega de trabalho)'],
      examples: [
        { en: "I'm doing it at a college near here — evenings only.", pt: 'Estou fazendo num instituto aqui perto — só à noite.' },
        { en: 'She went to college in Boston.', pt: 'Ela fez faculdade em Boston.' }
      ]
    },
    {
      id: 'LEX-ptx6-highschool', form: 'high school', type: 'single_word', ipa: '/ˈhaɪ skuːl/',
      meaning_en: 'Secondary education, roughly ages 14–18.', meaning_pt: 'ensino médio, colégio',
      register: 'neutral', freq: 'high',
      usage_note: 'Esta é a tradução de "colégio". Americano "high school", britânico "secondary school". É a palavra que você quer quando fala da sua adolescência.',
      common_errors: ['college para colégio', 'gymnasium'],
      examples: [
        { en: 'We were friends in high school.', pt: 'A gente era amigo no colégio.' },
        { en: 'I finished high school in 2015.', pt: 'Terminei o ensino médio em 2015.' }
      ],
      accept: ['secondary school']
    },
    {
      id: 'LEX-ptx6-pull', form: 'pull', type: 'single_word', ipa: '/pʊl/',
      meaning_en: 'To move something towards you.', meaning_pt: 'puxar',
      register: 'neutral', freq: 'high',
      usage_note: 'Esta é a tradução de "puxe" — e é o oposto do que a semelhança com "push" sugere. As duas palavras começam com "pu" e fazem coisas contrárias.',
      common_errors: ['push (para puxar)'],
      examples: [
        { en: 'Pull the door, don\'t push it.', pt: 'Puxe a porta, não empurre.' },
        { en: 'She pulled the chair closer.', pt: 'Ela puxou a cadeira para perto.' }
      ]
    },
    {
      id: 'LEX-ptx6-custom', form: 'a custom', type: 'single_word', ipa: '/ə ˈkʌstəm/',
      meaning_en: 'A traditional or usual practice.', meaning_pt: 'costume, tradição',
      register: 'neutral', freq: 'mid',
      usage_note: 'Esta é a tradução de "costume" no sentido de hábito ou tradição. "Costume" em inglês é fantasia ou figurino — uma letra de diferença, dois sentidos distantes.',
      common_errors: ['costume (para hábito)', 'coutume'],
      examples: [
        { en: "Eating fish on Fridays is a custom here.", pt: 'Comer peixe às sextas é um costume aqui.' },
        { en: "It's a local custom to eat fish on Fridays.", pt: 'É um costume local comer peixe às sextas.' },
        { en: 'That custom is disappearing.', pt: 'Esse costume está desaparecendo.' }
      ]
    },
    {
      id: 'LEX-ptx6-putupwith', form: 'put up with', type: 'phrasal_verb',
      pattern: 'put up with + [COISA / PESSOA]',
      ipa: '/ˌpʊt ʌp ˈwɪð/',
      meaning_en: 'Tolerate something unpleasant.', meaning_pt: 'suportar, aguentar',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Esta é a tradução de "suportar" no sentido de aguentar. "Support" em inglês é apoiar ou sustentar — dizer "I can\'t support him" significa que você não o financia, não que não o aguenta.',
      common_errors: ["I can't support this noise", 'stand up with'],
      examples: [
        { en: "I can't put up with that noise any longer.", pt: 'Não aguento mais esse barulho.' },
        { en: 'She put up with it for years.', pt: 'Ela aguentou aquilo por anos.' }
      ],
      cloze: 'put up with'
    },
    {
      id: 'LEX-ptx6-assignment', form: 'an assignment', type: 'single_word', ipa: '/ən əˈsaɪnmənt/',
      meaning_en: 'A piece of work given to a student or employee.', meaning_pt: 'trabalho, tarefa (de curso)',
      register: 'neutral', freq: 'high',
      usage_note: 'O trabalho escrito de um curso. Cuidado: "work" é incontável e não serve aqui — "I have three works" está errado; é "three assignments".',
      common_errors: ['three works', 'a homework (incontável)'],
      examples: [
        { en: 'I escaped to the library to finish an assignment.', pt: 'Fugi para a biblioteca para terminar um trabalho.' },
        { en: 'The assignment is due on Friday.', pt: 'O trabalho tem que ser entregue sexta.' }
      ]
    }
  ],

  recycled: ['LEX-ptx3-pretend', 'LEX-ptx3-push', 'LEX-ptx3-actually', 'LEX-rel12-colleague', 'LEX-ptx3-whatsthewordfor'],

  grammar: {
    id: 'GRM-countable-study-words',
    name_pt: 'Contáveis e incontáveis no vocabulário de estudo',
    noticing: [
      'I need to finish [[an assignment]].',
      'I have [[a lot of work]] this week.',
      "I have three [[assignments]] due.",
      "There's [[a bookshop]] near the station."
    ],
    question: 'Nas frases acima, quais substantivos aceitam "an" e plural, e qual não aceita? O que muda entre "work" e "assignment"?',
    rule_pt: 'Alguns substantivos de estudo e trabalho são incontáveis em inglês e não aceitam artigo indefinido nem plural: work, homework, advice, information, furniture. Diz-se "a lot of work", "some homework", "a piece of advice" — nunca "a work", "three homeworks", "an advice". Os contáveis equivalentes existem e são o que você geralmente quer: assignment, task, job, tip. Então "tenho três trabalhos" é "I have three assignments", não "three works". O português trata quase tudo como contável, e por isso o brasileiro pluraliza palavras que em inglês não pluralizam — é um erro constante e muito visível na escrita.',
    practice: [
      { stem: 'I have three ___ due on Friday. (trabalhos)', answer: 'assignments', pt: 'Tenho três trabalhos para sexta.' },
      { stem: 'I have a lot of ___ this week. (trabalho)', answer: 'work', pt: 'Tenho muito trabalho esta semana.' },
      { stem: 'Can I give you ___ piece of advice?', answer: 'a', pt: 'Posso te dar um conselho?' },
      { stem: 'I bought it at a ___. (livraria)', answer: 'bookshop', alts: ['bookstore'], pt: 'Comprei numa livraria.' },
      { stem: 'Some ___ came to stay. (parentes)', answer: 'relatives', pt: 'Uns parentes vieram ficar.' }
    ]
  },

  pronunciation: {
    focus: 'As sílabas que somem em library, relatives e assignment',
    tip_pt: '"Library" tem três sílabas na fala americana — LAI-bruh-ree — e às vezes só duas na britânica rápida: LAI-bree. Nunca li-BRA-ry. "Relatives" bate na primeira: RE-luh-tivz. E "assignment" tem o "g" MUDO: uh-SAIN-ment, não "assig-nment". Errar essas três é o que faz a palavra não ser reconhecida mesmo estando certa.',
    minimal_pairs: [
      { a: 'LAI-bruh-ree', b: 'li-BRA-ry', ipa_a: '/ˈlaɪbrəri/', ipa_b: '✗', pt: 'batida na primeira sílaba' },
      { a: 'assignment /əˈsaɪnmənt/', b: 'assig-nment', ipa_a: '"g" mudo', ipa_b: '✗', pt: 'o "g" não se pronuncia' },
      { a: 'college /ˈkɒlɪdʒ/', b: 'colleague /ˈkɒliːɡ/', ipa_a: 'faculdade', ipa_b: 'colega de trabalho', pt: 'duas palavras diferentes' }
    ],
    sentence: 'My relatives went to the bookshop while I finished an assignment at the library.'
  },

  l1: [
    {
      id: 'L1-parents-parentes', category: 'false_friend',
      pt_trigger: 'Meus parentes vieram me visitar.', wrong: 'My parents came to visit.',
      correct_forms: ['Some relatives came to visit.', 'My relatives came to visit.'],
      why_pt: '"Parents" são só o pai e a mãe. A frase é gramatical e plausível, então ninguém pergunta — e o ouvinte fica com uma imagem de duas pessoas onde você queria dizer oito.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx6-relatives', 'LEX-ptx6-parents']
    },
    {
      id: 'L1-library-livraria', category: 'false_friend',
      pt_trigger: 'Comprei numa livraria.', wrong: 'I bought it at a library.',
      correct_forms: ['I bought it at a bookshop.', 'I bought it at a bookstore.'],
      why_pt: '"Library" é biblioteca — lugar de empréstimo, não de venda. O erro é plausível o bastante para passar, e literalmente manda a pessoa para o prédio errado.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx6-library', 'LEX-ptx6-bookshop']
    },
    {
      id: 'L1-support-suportar', category: 'false_friend',
      pt_trigger: 'Não suporto esse barulho.', wrong: "I can't support this noise.",
      correct_forms: ["I can't put up with this noise.", "I can't stand this noise."],
      why_pt: '"Support" é apoiar ou sustentar. A frase errada sugere que você não financia o barulho, o que não faz sentido — e o ouvinte tenta interpretar em vez de corrigir.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-ptx6-putupwith']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO significa "parentes"?', options: ['relatives', 'family', 'relations', 'parents'], answer: 'parents', why: '"Parents" são só o pai e a mãe.' },
    { prompt: 'Onde você COMPRA um livro?', options: ['bookshop', 'bookstore', 'library', 'shop'], answer: 'library', why: 'Biblioteca é para pegar emprestado, não comprar.' },
    { prompt: 'Qual significa "suportar" no sentido de aguentar?', options: ['put up with', 'stand', 'tolerate', 'support'], answer: 'support', why: '"Support" é apoiar ou sustentar — as outras três é que significam aguentar.' }
  ],

  sorting: {
    title: 'O cognato engana ou não?',
    bins: [
      { key: 'trap', label: 'Falso cognato' },
      { key: 'right', label: 'A palavra certa em inglês' }
    ],
    tokens: [
      { text: 'parents (≠ parentes)', bin: 'trap', lexId: 'LEX-ptx6-parents' },
      { text: 'library (≠ livraria)', bin: 'trap', lexId: 'LEX-ptx6-library' },
      { text: 'college (≠ colégio)', bin: 'trap', lexId: 'LEX-ptx6-college' },
      { text: 'relatives = parentes', bin: 'right', lexId: 'LEX-ptx6-relatives' },
      { text: 'bookshop = livraria', bin: 'right', lexId: 'LEX-ptx6-bookshop' },
      { text: 'high school = colégio', bin: 'right', lexId: 'LEX-ptx6-highschool' },
      { text: 'put up with = suportar', bin: 'right', lexId: 'LEX-ptx6-putupwith' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Conte que sua tia e dois primos passaram o fim de semana na sua casa.', must_use: 'LEX-ptx6-relatives', models: ['Some relatives came to stay — my aunt and two cousins.', 'I had relatives staying all weekend.'] },
    { scaffold: 'high', situation_pt: 'Diga onde você comprou um livro recentemente.', must_use: 'LEX-ptx6-bookshop', models: ['I bought it at a bookshop near the station.', 'There\'s a good bookshop in town.'] },
    { scaffold: 'mid', situation_pt: 'Conte onde você estudou dos 15 aos 17 anos.', must_use: 'LEX-ptx6-highschool', models: ['I went to high school in Recife.', 'We were friends in high school.'] },
    { scaffold: 'mid', situation_pt: 'Você está fazendo um curso à noite. Diga onde e explique o formato.', must_use: 'LEX-ptx6-college', models: ["I'm doing a course at a college near here — evenings only.", "I go to a college two evenings a week."] },
    { scaffold: 'low', situation_pt: 'Reclame de algo que te incomoda há tempo demais, sem usar "support".', must_use: 'LEX-ptx6-putupwith', models: ["I can't put up with that noise any longer — I've tried for months.", "I put up with it all year, but I'm going to say something now."] },
    { scaffold: 'low', situation_pt: 'Conte seu fim de semana: quem veio, onde você se refugiou e o que precisava terminar.', must_use: 'LEX-ptx6-assignment', models: ['Some relatives came to stay, so on Sunday I escaped to the library to finish an assignment.', 'My parents were visiting and I still had an assignment due, so I worked at the library.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Some relatives came to stay — my aunt and two cousins. My parents came too, so the flat was full. On Sunday I escaped to the library to finish an assignment. I'm doing a course at a college near here, evenings only. I couldn't put up with the noise at home.",
    translation_pt: 'Uns parentes vieram ficar — minha tia e dois primos. Meus pais vieram também, então o apartamento ficou cheio. No domingo fugi para a biblioteca para terminar um trabalho. Estou fazendo um curso num instituto aqui perto, só à noite. Eu não aguentava o barulho em casa.',
    tips_pt: 'Repare que "relatives" e "parents" aparecem na mesma frase com sentidos diferentes — é o contraste central do módulo. Cuide de LAI-bruh-ree e do "g" mudo de assignment.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva sobre a sua trajetória de estudo e um fim de semana com a família: onde você estudou na adolescência, o que estuda agora, quem foi te visitar, e algo que você não aguenta mais. Cuidado com os cognatos deste módulo.',
    prompt_en: 'Write about your studies and a family weekend, avoiding the false friends in this module.',
    goal: 'Escrever o texto inteiro sem cair em nenhum dos cognatos.',
    min_length: 60,
    required_items: ['LEX-ptx6-relatives', 'LEX-ptx6-highschool', 'LEX-ptx6-assignment', 'LEX-ptx6-putupwith'],
    model_answers: [
      "I went to high school in Recife and finished in 2015. After that I studied engineering, and now I'm doing one more course at a college near my flat — evenings only, which is exhausting on top of work.\n\nLast weekend some relatives came to stay: my aunt and two cousins, and my parents drove down as well. The flat was completely full and I still had an assignment due on Monday, so on Sunday I escaped to the library for four hours. I love them all, but I couldn't put up with the noise for another day."
    ]
  },

  resources: [
    {
      title: 'Cambridge Dictionary — confira qualquer cognato suspeito', provider: 'wikipedia', media: 'audio', role: 'listening',
      url: 'https://dictionary.cambridge.org/',
      level: 'A2–C1', duration: '2 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'O hábito que este módulo quer instalar: familiaridade é alerta, não garantia. Trinta segundos no verbete evitam um erro que sobreviveria uma década.'
    },
    {
      title: 'BBC Learning English — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios curtos sobre uma expressão por vez, no inglês britânico onde "college" e "bookshop" têm o sentido que este módulo explica.'
    },
    {
      title: 'VOA Learning English — Words and Their Stories', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1583',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, ritmo pausado e transcrição exata, com foco em sentido de palavras — reforça o tema do módulo enquanto treina a fala.'
    }
  ]
});
