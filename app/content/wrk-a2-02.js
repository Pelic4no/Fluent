/* WRK-A2-02 · Describing What You Do (A2) — trilha central, trabalho
   Depende de WRK-A2-01. Prepara WRK-B1-02 (entrevistas) e BIZ-B1-01. */
Content.register({
  id: 'WRK-A2-02',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can explain what my job actually involves, not just its title.', pt: 'Consigo explicar o que meu trabalho de fato envolve, não só o cargo.', skill: 'speaking_production' },
    { en: 'I can say who I work with and who I report to.', pt: 'Consigo dizer com quem trabalho e a quem me reporto.', skill: 'speaking_production' },
    { en: 'I can describe my job to someone outside my field.', pt: 'Consigo descrever meu trabalho para alguém de fora da área.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Alguém pergunta "What do you do?". Você responde o cargo ou explica a atividade?',
    prompt_en: 'When asked "What do you do?", do you give your title or explain the work?',
    options: ['Só o cargo', 'Explico a atividade', 'Depende de quem pergunta', 'Sempre travo nessa']
  },

  audio: {
    accent: 'AmE', wpm: 128,
    lines: [
      { speaker: 'New contact', text: 'So what do you do?' },
      { speaker: 'You', text: "I work in logistics. I'm responsible for scheduling deliveries.", me: true },
      { speaker: 'New contact', text: 'What does that involve, day to day?' },
      { speaker: 'You', text: "I deal with drivers and suppliers, mostly. A lot of problem-solving.", me: true },
      { speaker: 'New contact', text: 'Sounds stressful.' },
      { speaker: 'You', text: "It can be. But I'm good at staying calm when things go wrong.", me: true },
      { speaker: 'New contact', text: 'Do you work in a team?' },
      { speaker: 'You', text: "Yes, there are six of us. I report to the operations manager.", me: true },
      { speaker: 'New contact', text: 'And how long have you been there?' },
      { speaker: 'You', text: "Almost four years. I started as an assistant and moved up.", me: true },
      { speaker: 'New contact', text: 'That\'s good progress.' },
      { speaker: 'You', text: "It's been a good place to learn, honestly.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Nobody wants your job title', coverage: 95,
    body: [
      'When an English speaker asks "What do you do?", they are not asking for your job title. They are opening a conversation, and a title alone closes it. "I am a systems analyst" gives them nothing to reply to unless they happen to be one too.',
      'The structure that works has three parts, and it takes about eight seconds. Field, then responsibility, then a concrete example.',
      'The field is the easy part: "[[I work in]] logistics", I work in education, I work in marketing. Notice it is "work in" for a field, and "[[work for]]" for a company: I work for a small agency. Learners routinely swap these two, which produces "I work in Google" — understood, but immediately foreign.',
      'The responsibility comes next, and this is where most people stop too early. "[[I\'m responsible for]] scheduling deliveries" says more than any title. The preposition is fixed — responsible FOR — and what follows is a verb in -ing or a noun.',
      'Then the concrete part. "[[I deal with]] drivers and suppliers" names who or what you handle. This is the sentence that makes an outsider understand your job, because it turns an abstraction into people and things.',
      'Two more pieces round out the answer. "[[I report to]] the operations manager" places you in the structure without either inflating or diminishing your role — it is neutral and factual, and English-speaking professional culture expects it. And "[[I\'m good at]]" lets you name a strength: "I\'m good at staying calm when things go wrong." Note the preposition and the -ing that follows it.',
      'One cultural note that matters for Brazilians: naming a strength like that is normal here, not boastful. Understating your competence in an English-speaking professional setting does not read as humility — it reads as {{uncertainty}} about whether you can do the job.'
    ],
    glossary: [
      { word: 'uncertainty', en: 'not being sure about something', pt: 'incerteza, insegurança' }
    ],
    translation_pt: 'Quando um falante de inglês pergunta "What do you do?", ele não está pedindo o seu cargo. Está abrindo uma conversa, e um cargo sozinho a encerra. "I am a systems analyst" não dá nada a que responder, a menos que a pessoa por acaso também seja um. A estrutura que funciona tem três partes e leva uns oito segundos. Área, depois responsabilidade, depois um exemplo concreto. A área é a parte fácil: "I work in logistics", I work in education, I work in marketing. Repare que é "work in" para área e "work for" para empresa: I work for a small agency. Aprendizes trocam as duas com frequência, o que produz "I work in Google" — entendido, mas imediatamente estrangeiro. A responsabilidade vem em seguida, e é aqui que a maioria para cedo demais. "I\'m responsible for scheduling deliveries" diz mais que qualquer cargo. A preposição é fixa — responsible FOR — e o que vem depois é um verbo em -ing ou um substantivo. Depois a parte concreta. "I deal with drivers and suppliers" nomeia quem ou o que você lida. Esta é a frase que faz alguém de fora entender o seu trabalho, porque transforma uma abstração em pessoas e coisas. Mais duas peças completam a resposta. "I report to the operations manager" te posiciona na estrutura sem inflar nem diminuir o seu papel — é neutro e factual, e a cultura profissional de língua inglesa espera isso. E "I\'m good at" permite nomear uma força: "I\'m good at staying calm when things go wrong". Note a preposição e o -ing que a segue. Uma nota cultural que importa para brasileiros: nomear uma qualidade dessas é normal, não é se gabar. Diminuir a própria competência num ambiente profissional de língua inglesa não é lido como humildade — é lido como insegurança sobre se você dá conta do trabalho.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer say a job title alone is a bad answer?',
      options: [
        { text: 'Because it is too informal.', correct: false },
        { text: 'Because it gives the other person nothing to reply to.', correct: true, feedback: 'Isso: a pergunta abre conversa, e o cargo sozinho a fecha.' },
        { text: 'Because titles are considered private.', correct: false }
      ], answer: 'Because it gives the other person nothing to reply to.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the difference between "work in" and "work for"?',
      options: [
        { text: '"In" is for a field, "for" is for a company.', correct: true },
        { text: '"In" is formal, "for" is informal.', correct: false },
        { text: 'They are interchangeable.', correct: false }
      ], answer: '"In" is for a field, "for" is for a company.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What are the three parts of a good answer?',
      options: [
        { text: 'Field, responsibility, concrete example.', correct: true },
        { text: 'Title, salary, company.', correct: false },
        { text: 'Company, boss, hours.', correct: false }
      ], answer: 'Field, responsibility, concrete example.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say "I deal with drivers" helps an outsider?',
      options: [
        { text: 'Because it turns an abstraction into people and things.', correct: true },
        { text: 'Because it uses simpler grammar.', correct: false },
        { text: 'Because it hides the real job.', correct: false }
      ], answer: 'Because it turns an abstraction into people and things.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says naming your strengths sounds boastful in English-speaking workplaces.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'normal here, not boastful'
    }
  ],

  items: [
    {
      id: 'LEX-wrk3-workin', form: 'I work in', type: 'chunk', pattern: 'I work in + [ÁREA]',
      ipa: '/aɪ ˈwɜːk ɪn/',
      meaning_en: 'Say what field or sector you work in.', meaning_pt: 'Trabalho na área de…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"In" para ÁREA: work in logistics, in education, in marketing. Para empresa é "for": work for Google. Também "in" para o local físico: work in an office.',
      common_errors: ['I work in Google', 'I work on logistics'],
      examples: [
        { en: 'I work in logistics.', pt: 'Trabalho na área de logística.' },
        { en: 'She works in education.', pt: 'Ela trabalha na área de educação.' }
      ],
      cloze: 'work in'
    },
    {
      id: 'LEX-wrk3-workfor', form: 'I work for', type: 'chunk', pattern: 'I work for + [EMPRESA]',
      ipa: '/aɪ ˈwɜːk fɔː/',
      meaning_en: 'Say which company employs you.', meaning_pt: 'Trabalho na (empresa)…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"For" quando o complemento é a empresa ou a pessoa: I work for a small agency, I work for my uncle. Trocar por "in" é o erro mais frequente do módulo.',
      common_errors: ['I work in a small agency (para empresa nomeada)', 'I work at for'],
      examples: [
        { en: 'I work for a small agency in the centre.', pt: 'Trabalho numa agência pequena no centro.' },
        { en: 'How long have you worked for them?', pt: 'Há quanto tempo você trabalha para eles?' }
      ],
      cloze: 'work for'
    },
    {
      id: 'LEX-wrk3-responsiblefor', form: "I'm responsible for", type: 'chunk',
      pattern: "I'm responsible for + [VERBO-ING / SUBSTANTIVO]",
      ipa: '/aɪm rɪˈspɒnsəbl fɔː/',
      meaning_en: 'State your main duty.', meaning_pt: 'Sou responsável por…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Preposição fixa: responsible FOR. Depois vem -ing ou substantivo: responsible for scheduling, responsible for the budget. Nunca "responsible to do".',
      common_errors: ['responsible of', 'responsible to schedule'],
      examples: [
        { en: "I'm responsible for scheduling deliveries.", pt: 'Sou responsável por agendar as entregas.' },
        { en: "She's responsible for the whole team.", pt: 'Ela é responsável pelo time inteiro.' }
      ],
      cloze: 'responsible for'
    },
    {
      id: 'LEX-wrk3-dealwith', form: 'I deal with', type: 'chunk', pattern: 'I deal with + [PESSOAS / ASSUNTOS]',
      ipa: '/aɪ ˈdiːl wɪð/',
      meaning_en: 'Say who or what you handle in your job.', meaning_pt: 'Eu lido com…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Preposição fixa: deal WITH. É a frase que torna o trabalho concreto para quem é de fora. Também serve para problemas: "I deal with complaints".',
      common_errors: ['deal to', 'I deal drivers'],
      examples: [
        { en: 'I deal with drivers and suppliers, mostly.', pt: 'Lido com motoristas e fornecedores, principalmente.' },
        { en: 'I deal with customer complaints.', pt: 'Lido com reclamações de clientes.' }
      ],
      cloze: 'deal with'
    },
    {
      id: 'LEX-wrk3-reportto', form: 'I report to', type: 'chunk', pattern: 'I report to + [CARGO]',
      ipa: '/aɪ rɪˈpɔːt tuː/',
      meaning_en: 'Say who your manager is.', meaning_pt: 'Me reporto a…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Neutro e factual, sem inflar nem diminuir o cargo. Preposição fixa: report TO. O inverso é "X reports to me".',
      common_errors: ['I report for', 'My boss is (menos profissional)'],
      examples: [
        { en: 'I report to the operations manager.', pt: 'Me reporto ao gerente de operações.' },
        { en: 'Two people report to me.', pt: 'Duas pessoas se reportam a mim.' }
      ],
      cloze: 'report to'
    },
    {
      id: 'LEX-wrk3-imgoodat', form: "I'm good at", type: 'chunk', pattern: "I'm good at + [VERBO-ING / SUBSTANTIVO]",
      ipa: '/aɪm ˈɡʊd ət/',
      meaning_en: 'Name something you do well.', meaning_pt: 'Sou bom em…',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Preposição fixa: good AT. Depois vem -ing: good at staying calm, good at solving problems. Dizer isso não é se gabar em contexto profissional inglês.',
      common_errors: ['good in staying calm', 'good to stay calm'],
      examples: [
        { en: "I'm good at staying calm when things go wrong.", pt: 'Sou bom em manter a calma quando as coisas dão errado.' },
        { en: "I'm quite good at explaining technical things.", pt: 'Sou bem bom em explicar coisas técnicas.' }
      ],
      cloze: 'good at'
    },
    {
      id: 'LEX-wrk3-whatdoesthatinvolve', form: 'What does that involve?', type: 'chunk',
      ipa: '/wɒt dəz ðæt ɪnˈvɒlv/',
      meaning_en: 'Ask someone to explain their job in practice.', meaning_pt: 'O que isso envolve?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'A pergunta que aprofunda depois do cargo. Muito útil quando você não entendeu a área da pessoa e não quer admitir de cara.',
      common_errors: ['What that involves?', 'What does involve that?'],
      examples: [
        { en: 'What does that involve, day to day?', pt: 'O que isso envolve, no dia a dia?' },
        { en: 'And what does your role involve?', pt: 'E o que a sua função envolve?' }
      ],
      cloze: 'does that involve'
    },
    {
      id: 'LEX-wrk3-therearesixofus', form: 'There are six of us', type: 'chunk',
      pattern: 'There are + [NÚMERO] + of us',
      ipa: '/ðeər ɑː ˈsɪks əv əs/',
      meaning_en: 'Say how big your team is.', meaning_pt: 'Somos seis.',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'Mesmo bloco de DAY-A1-04, agora aplicado ao time. Palavra por palavra não faz sentido em português — decore inteiro.',
      common_errors: ['We are six', 'We are in six'],
      examples: [
        { en: 'Yes, there are six of us in the team.', pt: 'Sim, somos seis no time.' },
        { en: 'There are only three of us in the office.', pt: 'Somos só três no escritório.' }
      ],
      cloze: 'of us'
    },
    {
      id: 'LEX-wrk3-istartedas', form: 'I started as', type: 'chunk', pattern: 'I started as + [CARGO]',
      ipa: '/aɪ ˈstɑːtɪd əz/',
      meaning_en: 'Say what your first role there was.', meaning_pt: 'Comecei como…',
      register: 'neutral', freq: 'high', functions: ['narrating'],
      usage_note: 'O "as" introduz o cargo. Complemento natural: "and moved up" ou "and worked my way up", para descrever a progressão sem se gabar.',
      common_errors: ['I started like an assistant', 'I started how assistant'],
      examples: [
        { en: 'I started as an assistant and moved up.', pt: 'Comecei como assistente e fui subindo.' },
        { en: 'She started as an intern.', pt: 'Ela começou como estagiária.' }
      ],
      cloze: 'started as'
    },
    {
      id: 'LEX-wrk3-howlonghaveyoubeenthere', form: 'How long have you been there?', type: 'chunk',
      ipa: '/ˈhaʊ ˈlɒŋ həv juː ˈbiːn ðeə/',
      meaning_en: 'Ask how long someone has worked somewhere.', meaning_pt: 'Há quanto tempo você está lá?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Present perfect porque a pessoa continua lá. Resposta com "for" (for four years) ou "since" (since 2022).',
      common_errors: ['How long are you there?', 'How much time you are there?'],
      examples: [
        { en: 'And how long have you been there?', pt: 'E há quanto tempo você está lá?' },
        { en: "How long have you worked for them?", pt: 'Há quanto tempo você trabalha para eles?' }
      ],
      cloze: 'How long have you been'
    }
  ],

  recycled: ['LEX-a1-whatdoyoudo', 'LEX-a1-iworkin', 'LEX-hea2-howlonghaveyouhadit', 'LEX-emo2-hardworking', 'LEX-day4-thereareofus'],

  grammar: {
    id: 'GRM-work-prepositions',
    name_pt: 'As preposições fixas do trabalho: in, for, at, with, to',
    noticing: [
      'I work [[in]] logistics.',
      "I'm responsible [[for]] scheduling deliveries.",
      'I deal [[with]] drivers and suppliers.',
      'I report [[to]] the operations manager.',
      "I'm good [[at]] staying calm."
    ],
    question: 'Cada frase tem uma preposição diferente e nenhuma é escolhida por lógica. O que isso sugere sobre como aprendê-las?',
    rule_pt: 'As preposições deste campo são fixas e não se deduzem — precisam ser decoradas junto com a expressão inteira. work IN + área (logistics, education); work FOR + empresa ou pessoa (a small agency, my uncle); work AT + local específico (a hospital, the university); responsible FOR + -ing ou substantivo; deal WITH + pessoas ou assuntos; report TO + cargo; good AT + -ing. Repare que depois de "responsible for" e "good at" o verbo vai para -ing, nunca para o infinitivo: good at solving, não "good at to solve". Aprender cada uma como bloco — "responsible for", "good at" — é mais eficiente do que tentar entender por que é essa e não outra.',
    practice: [
      { stem: 'I work ___ marketing. (área)', answer: 'in', pt: 'Trabalho na área de marketing.' },
      { stem: 'I work ___ a small agency. (empresa)', answer: 'for', pt: 'Trabalho numa agência pequena.' },
      { stem: "I'm responsible ___ the budget.", answer: 'for', pt: 'Sou responsável pelo orçamento.' },
      { stem: 'I deal ___ suppliers every day.', answer: 'with', pt: 'Lido com fornecedores todo dia.' },
      { stem: 'I report ___ the operations manager.', answer: 'to', pt: 'Me reporto ao gerente de operações.' },
      { stem: "I'm good ___ solving problems.", answer: 'at', pt: 'Sou bom em resolver problemas.' }
    ]
  },

  pronunciation: {
    focus: 'As preposições átonas, que reduzem mas não somem',
    tip_pt: 'Numa frase como "I\'m responsible for scheduling", a preposição "for" é átona e vira /fə/ — quase um suspiro. "At" vira /ət/, "to" vira /tə/, "with" vira /wɪð/ rápido. O erro brasileiro é o oposto do esperado: em vez de reduzir demais, o falante pronuncia cada preposição com força total, o que soa soletrado. Reduza — mas nunca apague, porque a preposição errada muda o sentido.',
    minimal_pairs: [
      { a: 'responsible for /fə/', b: 'responsible FOR (forte)', ipa_a: 'reduzido, natural', ipa_b: '✗ soletrado', pt: 'preposição é átona' },
      { a: 'work in /ɪn/', b: 'work on /ɒn/', ipa_a: 'área', ipa_b: 'projeto específico', pt: 'vogais diferentes, sentidos diferentes' },
      { a: 'good at /ət/', b: 'good it', ipa_a: 'reduzido', ipa_b: '✗', pt: 'reduzir não é trocar a palavra' }
    ],
    sentence: "I work in logistics, I'm responsible for scheduling, and I report to the operations manager."
  },

  l1: [
    {
      id: 'L1-work-in-company', category: 'preposition',
      pt_trigger: 'Trabalho na Google.', wrong: 'I work in Google.',
      correct_forms: ['I work for Google.', 'I work at Google.'],
      why_pt: 'O português usa "em/na" para área e empresa indistintamente. O inglês separa: "in" para o campo de atuação, "for" ou "at" para a organização. O erro é entendido mas marca o falante imediatamente.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-wrk3-workin', 'LEX-wrk3-workfor']
    },
    {
      id: 'L1-responsible-of', category: 'preposition',
      pt_trigger: 'responsável por', wrong: 'responsible of',
      correct_forms: ['responsible for'],
      why_pt: 'O "por" do português puxa "of" ou "by" por reflexo. A colocação inglesa é fixa com "for", e é uma das mais frequentes em contexto de trabalho.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-wrk3-responsiblefor']
    },
    {
      id: 'L1-good-in', category: 'preposition',
      pt_trigger: 'Sou bom em resolver problemas.', wrong: 'I am good in solving problems.',
      correct_forms: ["I'm good at solving problems."],
      why_pt: 'O "em" do português traduz-se automaticamente por "in", mas a colocação com "good" exige "at". E o verbo depois vai para -ing, não para o infinitivo.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-wrk3-imgoodat']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual preposição está ERRADA?', options: ['work in logistics', 'responsible for the budget', 'good in solving problems', 'deal with suppliers'], answer: 'good in solving problems', why: 'É "good AT", com o verbo em -ing.' },
    { prompt: 'Qual NÃO descreve o que você faz na prática?', options: ["I'm responsible for scheduling.", 'I deal with suppliers.', 'I report to the manager.', "I'm a systems analyst."], answer: "I'm a systems analyst.", why: 'É só o cargo — não diz o que a pessoa faz.' },
    { prompt: 'Qual frase está ERRADA?', options: ['I work for a small agency.', 'I work at a hospital.', 'I work in education.', 'I work in a small agency called Delta.'], answer: 'I work in a small agency called Delta.', why: 'Com empresa nomeada, use "for" ou "at".' }
  ],

  sorting: {
    title: 'Qual preposição?',
    bins: [
      { key: 'in', label: 'in (área)' },
      { key: 'for', label: 'for (empresa)' },
      { key: 'other', label: 'outra fixa' }
    ],
    tokens: [
      { text: 'work ___ logistics', bin: 'in', lexId: 'LEX-wrk3-workin' },
      { text: 'work ___ education', bin: 'in' },
      { text: 'work ___ a small agency', bin: 'for', lexId: 'LEX-wrk3-workfor' },
      { text: 'responsible ___ scheduling', bin: 'other', lexId: 'LEX-wrk3-responsiblefor' },
      { text: 'deal ___ suppliers', bin: 'other', lexId: 'LEX-wrk3-dealwith' },
      { text: 'report ___ the manager', bin: 'other', lexId: 'LEX-wrk3-reportto' },
      { text: 'good ___ staying calm', bin: 'other', lexId: 'LEX-wrk3-imgoodat' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém pergunta o que você faz. Diga a área e a responsabilidade principal.', must_use: 'LEX-wrk3-responsiblefor', models: ["I work in logistics. I'm responsible for scheduling deliveries.", "I work in education — I'm responsible for the training programme."] },
    { scaffold: 'high', situation_pt: 'Torne o seu trabalho concreto dizendo com quem ou com o que você lida.', must_use: 'LEX-wrk3-dealwith', models: ['I deal with drivers and suppliers, mostly.', 'I deal with customer complaints all day.'] },
    { scaffold: 'mid', situation_pt: 'Explique onde você fica na estrutura da empresa e o tamanho do time.', must_use: 'LEX-wrk3-reportto', models: ['There are six of us and I report to the operations manager.', 'I report to the head of department. There are four of us in the team.'] },
    { scaffold: 'mid', situation_pt: 'Alguém disse o cargo e você não entendeu o que a pessoa faz. Pergunte.', must_use: 'LEX-wrk3-whatdoesthatinvolve', models: ['What does that involve, day to day?', 'Interesting — what does that actually involve?'] },
    { scaffold: 'low', situation_pt: 'Numa entrevista, nomeie uma qualidade sua com um exemplo concreto.', must_use: 'LEX-wrk3-imgoodat', models: ["I'm good at staying calm when things go wrong — last month a supplier cancelled and we still delivered on time.", "I'm good at explaining technical things to people outside the field."] },
    { scaffold: 'low', situation_pt: 'Conte a sua trajetória na empresa atual em duas frases, sem se gabar.', must_use: 'LEX-wrk3-istartedas', models: ["I started as an assistant almost four years ago and moved up to coordinator. It's been a good place to learn.", "I started as an intern and worked my way up. I've been there four years now."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "So what do you do? I work in logistics. I'm responsible for scheduling deliveries, and I deal with drivers and suppliers, mostly. There are six of us in the team and I report to the operations manager. I started as an assistant almost four years ago and moved up. I'm good at staying calm when things go wrong.",
    translation_pt: 'Então, o que você faz? Trabalho na área de logística. Sou responsável por agendar entregas, e lido com motoristas e fornecedores, principalmente. Somos seis no time e me reporto ao gerente de operações. Comecei como assistente há quase quatro anos e fui subindo. Sou bom em manter a calma quando as coisas dão errado.',
    tips_pt: 'Este trecho é praticamente a sua apresentação profissional pronta. Repare que cada preposição é átona e reduzida — for /fə/, at /ət/, to /tə/ — mas nenhuma desaparece. Vale automatizar inteiro para entrevistas e eventos.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se respondendo "What do you do?" em quatro partes: a área, a sua responsabilidade principal, com quem ou o que você lida, e a quem se reporta. Termine nomeando uma qualidade sua com exemplo.',
    prompt_en: 'Record your answer to "What do you do?": field, responsibility, who you deal with, who you report to, and one strength.',
    goal: 'Alguém de fora da sua área entender o que você faz sem pedir explicação.',
    min_length: 45,
    required_items: ['LEX-wrk3-workin', 'LEX-wrk3-responsiblefor', 'LEX-wrk3-dealwith', 'LEX-wrk3-imgoodat'],
    model_answers: [
      "I work in logistics for a distribution company. I'm responsible for scheduling deliveries across the south of the country, so I deal with drivers, warehouse staff and suppliers every day — a lot of it is problem-solving when something falls through. There are six of us in the team and I report to the operations manager. I started as an assistant almost four years ago and moved up. I'd say I'm good at staying calm when things go wrong, which in this job happens most weeks."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English at Work', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'A2–B1', duration: '5 min', accent: 'BrE', transcript: true,
      why_pt: 'Série em formato de novela ambientada num escritório, com transcrição — as preposições deste módulo aparecem em contexto real e repetido.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: prepositions', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Ataca diretamente as preposições fixas, que são o ponto gramatical do módulo e a fonte da maior parte dos erros aqui.'
    },
    {
      title: 'TED — palestras curtas sobre trabalho e carreira', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://www.ted.com/talks',
      level: 'B1', duration: '6 min', accent: 'AmE', transcript: true,
      why_pt: 'Um palestrante só, roteiro preparado e transcrição exata — condições de shadowing, num registro profissional próximo ao que você vai usar.'
    }
  ]
});
