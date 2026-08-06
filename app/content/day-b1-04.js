/* DAY-B1-04 · Complaining About Everyday Annoyances (B1) */
Content.register({
  id: 'DAY-B1-04',
  minutes: 16, difficulty: 3,

  objectives: [
    { en: 'I can complain about small everyday things the way friends actually do.', pt: 'Consigo reclamar de chatices do dia a dia do jeito que amigos realmente fazem.', skill: 'speaking_interaction' },
    { en: 'I can react to someone else\'s complaint so the conversation keeps going.', pt: 'Consigo reagir à reclamação do outro de forma que a conversa continue.', skill: 'speaking_interaction' },
    { en: 'I can tell the difference between social venting and a real complaint.', pt: 'Consigo distinguir desabafo social de reclamação séria.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Quando um amigo reclama do trânsito, você quer resolver o problema dele ou só concordar? O que você responde em português?',
    prompt_en: 'When a friend complains about traffic, do you try to solve it — or just agree?'
  },

  audio: {
    accent: 'AmE', wpm: 145,
    lines: [
      { speaker: 'Priya', text: "Ugh, I've been on hold with the bank for like forty minutes. It drives me nuts." },
      { speaker: 'You', text: "Oh, that's the worst. Forty minutes?", me: true },
      { speaker: 'Priya', text: "And the music! Don't even get me started on the music." },
      { speaker: 'You', text: "Ha! Yeah, I can't stand those hold loops. Such a pain.", me: true },
      { speaker: 'Priya', text: "Right? And every five minutes a voice says my call is important to them." },
      { speaker: 'You', text: "If it were important, they'd pick up. Tell me about it — I did the same thing last week.", me: true },
      { speaker: 'Priya', text: "Seriously. It's not a big deal, I know, it's just annoying." },
      { speaker: 'You', text: "No, it's fair. Little stuff like that gets to you after a while.", me: true },
      { speaker: 'Priya', text: "Exactly. Anyway — rant over. How's your week going?" },
      { speaker: 'You', text: "Ha, no complaints. Well… one or two.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Complaining Is a Social Activity', coverage: 95,
    body: [
      'Most complaining in English is not a request for help. When someone says traffic was terrible or the wifi keeps dropping, they are not asking you to fix it. They are offering you a small, safe thing to bond over. Learners who respond with solutions — "have you tried restarting the router?" — accidentally end the conversation, because they answered a question nobody asked.',
      'The vocabulary of everyday venting is highly fixed. Things "[[drive me nuts]]" or "[[drive me crazy]]". Something irritating is "[[a pain]]" or, with more feeling, "[[the worst]]". You "[[can\'t stand]]" the thing you hate. And when a topic makes you angry enough to talk for ten minutes, you announce it and then do it anyway: "[[Don\'t even get me started]]."',
      'The listener has an equally fixed job, and it is the harder half. You agree, and you agree fast. "[[Tell me about it]]" does not mean "explain it to me" — it means "I know exactly, it happened to me too", and it is one of the most misread phrases in English. "[[Right?]]" with rising intonation is a full turn. So is "That\'s the worst."',
      'Two more things worth knowing. First, complaining is usually framed as small even when it is not: "[[it\'s not a big deal]], it\'s just annoying." This is politeness, not honesty — it signals you are venting, not demanding sympathy. Second, there is a closing ritual. "[[Rant over]]" or "anyway, enough about that" tells the other person the venting is finished and the conversation can move on. Without it, the complaint just hangs there.'
    ],
    glossary: [
      { word: 'venting', en: 'complaining to release frustration, not to solve anything', pt: 'desabafo' },
      { word: 'misread', en: 'understood incorrectly', pt: 'mal interpretada' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main point about everyday complaining?',
      options: [
        { text: 'It is a social bonding activity, not a request for solutions.', correct: true },
        { text: 'It should be avoided because it sounds negative.', correct: false },
        { text: 'It is only acceptable between close family members.', correct: false }
      ], answer: 'It is a social bonding activity, not a request for solutions.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "Tell me about it" actually mean?',
      options: [
        { text: 'I know exactly — the same happened to me.', correct: true },
        { text: 'Please explain the situation in more detail.', correct: false },
        { text: 'I do not believe you.', correct: false }
      ], answer: 'I know exactly — the same happened to me.', evidence: 'it means "I know exactly, it happened to me too"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why do speakers say "it\'s not a big deal"?',
      options: [
        { text: 'To signal they are venting, not demanding sympathy.', correct: true },
        { text: 'Because they genuinely do not care at all.', correct: false },
        { text: 'To ask the listener to solve the problem.', correct: false }
      ], answer: 'To signal they are venting.', evidence: 'This is politeness, not honesty.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does offering a solution end the conversation?',
      options: [
        { text: 'Because it answers a question the other person never asked.', correct: true },
        { text: 'Because solutions are considered rude in English.', correct: false },
        { text: 'Because it takes too long to explain.', correct: false }
      ], answer: 'It answers a question nobody asked.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How does the writer describe the listener\'s role?',
      options: [
        { text: 'As the harder half of the job — agreeing, and agreeing fast.', correct: true },
        { text: 'As passive and unimportant.', correct: false },
        { text: 'As the person who should change the subject.', correct: false }
      ], answer: 'The harder half — agreeing fast.'
    },
    {
      depth: 'explicit_detail', format: 'true_false_notgiven', stem: 'The text says there is a standard way to signal that venting has finished.',
      options: [
        { text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }
      ], answer: 'True', evidence: '"Rant over" or "anyway, enough about that" tells the other person the venting is finished.'
    }
  ],

  items: [
    {
      id: 'LEX-dayb-drivesmenuts', form: 'It drives me nuts', type: 'chunk', ipa: '/ɪt ˌdraɪvz miː ˈnʌts/',
      meaning_en: 'It irritates me a lot.',
      meaning_pt: 'Isso me deixa louco. / Me tira do sério.', register: 'informal', freq: 'high', functions: ['complaining'],
      pattern: '[COISA] + drives me + nuts / crazy',
      usage_note: '"Nuts" e "crazy" são intercambiáveis aqui. A coisa que irrita é sempre o sujeito — em português dizemos "eu fico louco com isso", em inglês é a coisa que dirige você à loucura.',
      examples: [
        { en: 'The noise drives me nuts.', pt: 'O barulho me tira do sério.' },
        { en: 'It drives me crazy when people are late.', pt: 'Me deixa louco quando as pessoas se atrasam.' }
      ],
      source: 'Cambridge Dictionary (entrada "drive someone nuts/crazy").'
    },
    {
      id: 'LEX-dayb-apain', form: 'a pain', type: 'chunk', ipa: '/ə ˈpeɪn/',
      meaning_en: 'Something annoying and inconvenient.',
      meaning_pt: 'um saco / uma chatice', register: 'informal', freq: 'high', functions: ['complaining'],
      pattern: '[COISA] + is such a pain / is a pain',
      usage_note: 'Versão curta de "a pain in the neck". Nada a ver com dor física — é puro incômodo. "Such a pain" intensifica.',
      examples: [
        { en: 'Parking there is such a pain.', pt: 'Estacionar ali é um saco.' },
        { en: "The paperwork is a pain, honestly.", pt: 'A papelada é uma chatice, sinceramente.' }
      ]
    },
    {
      id: 'LEX-dayb-theworst', form: "That's the worst", type: 'chunk', ipa: '/ˌðæts ðə ˈwɜːst/',
      meaning_en: 'Strong, sympathetic agreement that something is terrible.',
      meaning_pt: 'Isso é o pior. / Não tem coisa pior.', register: 'informal', freq: 'high', functions: ['complaining', 'agreeing'],
      usage_note: 'Exagero afetuoso, não literal — ninguém acha que é o pior do mundo. É principalmente uma resposta de apoio a quem reclamou.',
      examples: [
        { en: "Oh, that's the worst.", pt: 'Ah, isso é o pior.' },
        { en: 'Waiting on hold is the worst.', pt: 'Ficar esperando na linha é o pior.' }
      ]
    },
    {
      id: 'LEX-dayb-cantstand', form: "I can't stand…", type: 'chunk', ipa: '/aɪ kɑːnt ˈstænd/',
      meaning_en: 'I really dislike something.',
      meaning_pt: 'Não suporto…', register: 'informal', freq: 'high', functions: ['complaining'],
      pattern: "I can't stand + [SUBSTANTIVO / VERBO -ING]",
      usage_note: 'Depois de "stand" vem substantivo ou -ing, nunca infinitivo: "I can\'t stand waiting", jamais "I can\'t stand to wait" nesse sentido.',
      examples: [
        { en: "I can't stand those hold loops.", pt: 'Não suporto essas gravações de espera.' },
        { en: "I can't stand waiting in line.", pt: 'Não suporto esperar na fila.' }
      ]
    },
    {
      id: 'LEX-dayb-dontgetmestarted', form: "Don't even get me started", type: 'chunk', ipa: '/ˌdəʊnt ˈiːvn ɡet miː ˈstɑːtɪd/',
      meaning_en: 'This topic makes me so annoyed I could talk about it forever.',
      meaning_pt: 'Nem me fale nisso. / Nem começa.', register: 'informal', freq: 'high', functions: ['complaining'],
      pattern: "Don't even get me started on + [ASSUNTO]",
      usage_note: 'Curiosamente, quem diz isso quase sempre continua falando do assunto. É convite ao desabafo, não recusa — o humor está justamente aí.',
      examples: [
        { en: "Don't even get me started on the traffic.", pt: 'Nem me fale do trânsito.' },
        { en: "The prices? Don't even get me started.", pt: 'Os preços? Nem começa.' }
      ]
    },
    {
      id: 'LEX-dayb-tellmeaboutit', form: 'Tell me about it', type: 'chunk', ipa: '/ˌtel miː əˈbaʊt ɪt/',
      meaning_en: 'I know exactly — the same thing happens to me.',
      meaning_pt: 'Nem me diga. / Sei bem como é.', register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Armadilha clássica: NÃO é um pedido para explicar. Dito com voz caindo, é concordância enfática. Se você responder contando a história toda, o outro fica confuso.',
      examples: [
        { en: '— The wifi keeps dropping. — Tell me about it.', pt: '— O wifi fica caindo. — Nem me diga.' },
        { en: 'Tell me about it — mine did the same thing.', pt: 'Sei bem como é — o meu fez a mesma coisa.' }
      ],
      source: 'Cambridge Dictionary (entrada "tell me about it", uso idiomático de concordância).'
    },
    {
      id: 'LEX-dayb-right', form: 'Right?', type: 'chunk', ipa: '/ˈraɪt/',
      meaning_en: 'Enthusiastic agreement — "exactly, you get it."',
      meaning_pt: 'Né? / Pois é!', register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Com entonação subindo, é uma fala completa. Muito comum em AmE como resposta a uma reclamação com a qual você concorda totalmente.',
      examples: [
        { en: '— The line was huge. — Right?', pt: '— A fila estava enorme. — Né?' },
        { en: 'Right? That\'s what I said!', pt: 'Né? Foi o que eu falei!' }
      ]
    },
    {
      id: 'LEX-dayb-notabigdeal', form: "It's not a big deal", type: 'chunk', ipa: '/ɪts ˌnɒt ə ˈbɪɡ diːl/',
      meaning_en: 'Minimize your own complaint to show you are just venting.',
      meaning_pt: 'Não é nada demais. / Não é grande coisa.', register: 'informal', freq: 'high', functions: ['complaining', 'hedging'],
      usage_note: 'Quase sempre seguido de "it\'s just annoying". Sinaliza que você quer solidariedade, não solução — sem isso, a reclamação soa dramática.',
      examples: [
        { en: "It's not a big deal, it's just annoying.", pt: 'Não é nada demais, é só chato.' },
        { en: "Honestly it's not a big deal.", pt: 'Sinceramente, não é grande coisa.' }
      ]
    },
    {
      id: 'LEX-dayb-getstoyou', form: 'it gets to you', type: 'chunk', ipa: '/ɪt ˈɡets tə juː/',
      meaning_en: 'It gradually affects you emotionally.',
      meaning_pt: 'vai te desgastando / acaba te afetando', register: 'informal', freq: 'medium', functions: ['complaining', 'empathising'],
      usage_note: 'Sugere efeito acumulado, não irritação súbita — perfeito para validar a reclamação do outro: "little stuff like that gets to you".',
      examples: [
        { en: 'Little things like that get to you after a while.', pt: 'Coisinhas assim vão te desgastando com o tempo.' },
        { en: "It's small, but it gets to you.", pt: 'É pequeno, mas acaba te afetando.' }
      ]
    },
    {
      id: 'LEX-dayb-rantover', form: 'Rant over', type: 'chunk', ipa: '/ˈrænt ˌəʊvə/',
      meaning_en: 'A light way to announce your complaining has finished.',
      meaning_pt: 'Desabafo encerrado. / Chega de reclamar.', register: 'informal', freq: 'medium', functions: ['closing_conversation'],
      usage_note: 'Autoirônico e muito comum também em redes sociais. Sinaliza que a conversa pode seguir — sem esse fechamento, o desabafo fica pairando.',
      examples: [
        { en: 'Anyway — rant over. How was your day?', pt: 'Enfim — desabafo encerrado. Como foi seu dia?' },
        { en: "Sorry, rant over!", pt: 'Desculpa, chega de reclamar!' }
      ]
    }
  ],

  recycled: ['LEX-emo-frustrated', 'LEX-emo-stressed', 'LEX-emo-wornout', 'LEX-rel-cantcomplain', 'LEX-rel2-anyway', 'LEX-prob-gonna', 'LEX-prob-kinda'],

  grammar: {
    id: 'GRM-present-perfect-continuous',
    name_pt: 'Present perfect continuous: a reclamação que ainda está acontecendo',
    noticing: [
      "[[I've been on hold]] for forty minutes.",
      "The wifi [[keeps dropping]].",
      "[[I've been waiting]] all morning.",
      "They [[keep telling me]] my call is important."
    ],
    question: 'Todas descrevem algo irritante que começou antes e continua agora. Que duas estruturas o inglês usa — e o que elas acrescentam à reclamação?',
    rule_pt: 'Duas ferramentas, e as duas carregam irritação. **have/has been + verbo-ing** enfatiza a duração: "I\'ve been waiting for an hour" não informa só o tempo, informa que você está farto. Por isso combina com "for forty minutes", "all morning", "since nine". **keep + verbo-ing** enfatiza a repetição: "the wifi keeps dropping" quer dizer que caiu várias vezes e vai cair de novo. Escolha pela queixa: se o problema é o tempo que dura, use o primeiro; se é a insistência, use "keep".',
    practice: [
      { stem: "I've ___ waiting for an hour.", answer: 'been', pt: 'Estou esperando há uma hora.' },
      { stem: "The printer ___ jamming.", answer: 'keeps', pt: 'A impressora fica travando.' },
      { stem: "I've been on hold ___ forty minutes.", answer: 'for', pt: 'Estou na espera há quarenta minutos.' },
      { stem: "They keep ___ me it'll be ready tomorrow.", answer: 'telling', pt: 'Eles ficam me dizendo que vai estar pronto amanhã.' }
    ]
  },

  pronunciation: {
    focus: 'A reclamação vive na entonação: a mesma frase pode ser desabafo leve ou briga',
    tip_pt: 'O que separa "reclamação social" de "reclamação séria" quase nunca é a palavra — é a melodia e a velocidade. O desabafo entre amigos é rápido, com o tom subindo no meio e caindo no fim, muitas vezes com um risinho. A reclamação séria é mais lenta, mais grave, sem sorriso. Diga "It drives me nuts" das duas formas e ouça a diferença: a primeira convida o outro a concordar, a segunda o coloca na defensiva. Repare também no "Ugh" inicial — esse som carrega metade da emoção e não tem tradução.',
    minimal_pairs: [
      { a: 'It drives me nuts. (rápido, risinho)', b: 'It drives me nuts. (lento, grave)', ipa_a: 'desabafo social', ipa_b: 'reclamação séria', pt: 'a mesma frase, duas situações' },
      { a: 'Tell me about it. ↘', b: 'Tell me about it. ↗', ipa_a: 'concordância', ipa_b: 'pedido real de explicação', pt: 'a entonação inverte o sentido' },
      { a: 'Right?', b: 'Right.', ipa_a: '/ˈraɪt/ ↗ concordância animada', ipa_b: '/ˈraɪt/ ↘ fim de assunto', pt: 'uma palavra, dois usos' }
    ],
    sentence: "Ugh, I've been on hold for forty minutes. It drives me nuts. — Tell me about it. That's the worst."
  },

  l1: [
    {
      id: 'L1-complaint-solution', category: 'pragmatic',
      pt_trigger: 'Um amigo reclama do wifi que fica caindo.', wrong: 'Have you tried restarting the router? Maybe you should call the company.',
      correct_forms: ['Ugh, tell me about it.', "That's the worst. Mine does the same thing."],
      why_pt: 'A intenção é ajudar, mas em inglês a solução não solicitada encerra o desabafo — sinaliza que você tratou como problema técnico algo que era convite social. Concorde primeiro; se ele quiser solução, ele pede.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-dayb-tellmeaboutit', 'LEX-dayb-theworst']
    },
    {
      id: 'L1-tellmeaboutit-literal', category: 'pragmatic',
      pt_trigger: 'Ouvir "Tell me about it" e achar que pediram explicação.', wrong: '— The traffic was awful. — Tell me about it. — Well, I left at seven and then on the highway there was…',
      correct_forms: ['— Tell me about it. — Right? It took me an hour.'],
      why_pt: 'Traduzido ao pé da letra é "me conte sobre isso", mas idiomaticamente significa o oposto: "não precisa contar, eu já sei". Um dos mal-entendidos mais frequentes de brasileiros em conversa real.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-dayb-tellmeaboutit']
    },
    {
      id: 'L1-complaint-subject', category: 'grammatical',
      pt_trigger: 'Eu fico louco com esse barulho.', wrong: 'I stay crazy with this noise. · I get crazy with this noise.',
      correct_forms: ['This noise drives me nuts.', "This noise drives me crazy."],
      why_pt: 'Em português a pessoa é o sujeito ("eu fico louco"); em inglês, a coisa irritante é que age sobre você ("it drives me"). Inverter o sujeito é o que soa natural.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-dayb-drivesmenuts']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas NÃO é uma forma de concordar com quem reclamou?', options: ['Tell me about it', "That's the worst", 'Right?', "Don't even get me started"], answer: "Don't even get me started", why: 'É de quem vai reclamar, não de quem apoia — anuncia o próprio desabafo.' },
    { prompt: 'Um amigo diz "the wifi keeps dropping". Qual resposta ENCERRA a conversa sem querer?', options: ['Have you tried restarting the router?', 'Ugh, tell me about it.', "That's the worst.", 'Right? Mine too.'], answer: 'Have you tried restarting the router?', why: 'Responde uma pergunta que não foi feita. Ele queria concordância, não suporte técnico.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'A impressora do trabalho trava todo dia. Reclame.', must_use: 'LEX-dayb-drivesmenuts', models: ['The printer keeps jamming — it drives me nuts.', 'It drives me crazy, that printer.'] },
    { scaffold: 'high', situation_pt: 'Uma amiga conta que esperou quarenta minutos no telefone. Concorde com solidariedade.', must_use: 'LEX-dayb-tellmeaboutit', models: ['Ugh, tell me about it.', "Tell me about it — that's the worst."] },
    { scaffold: 'mid', situation_pt: 'Reclame da burocracia para renovar um documento, e depois minimize para mostrar que é só desabafo.', must_use: 'LEX-dayb-notabigdeal', models: ["The paperwork is such a pain. It's not a big deal, it's just annoying.", "Honestly the whole process drives me nuts — it's not a big deal, just tiring."] },
    { scaffold: 'mid', situation_pt: 'Alguém pediu desculpa por ter reclamado muito. Valide o que ele sentiu.', must_use: 'LEX-dayb-getstoyou', models: ["No, it's fair — little stuff like that gets to you.", "Don't apologize. It's small, but it gets to you after a while."] },
    { scaffold: 'low', situation_pt: 'Escreva um desabafo completo em quatro movimentos: reclamar, intensificar, minimizar e encerrar o desabafo.', must_use: 'LEX-dayb-rantover', models: ["Ugh, I've been on hold for forty minutes. And the music — don't even get me started. It's not a big deal, it's just annoying. Anyway, rant over. How's your week?", "The commute is such a pain lately. I can't stand it. It's not a big deal, but it gets to you. Rant over!"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Ugh, I've been on hold with the bank for like forty minutes. It drives me nuts. And the music — don't even get me started. I can't stand those hold loops. It's not a big deal, I know, it's just annoying. Anyway, rant over.",
    translation_pt: 'Ugh, estou na espera com o banco há uns quarenta minutos. Me tira do sério. E a música — nem me fale. Não suporto essas gravações de espera. Não é nada demais, eu sei, é só chato. Enfim, desabafo encerrado.',
    tips_pt: 'Comece pelo "Ugh" e não economize nele — esse som carrega a emoção inteira. Deixe a voz subir em "forty minutes" e cair em "rant over". Reclamar em inglês é 50% entonação: se você disser tudo no mesmo tom, soa a queixa formal, não a desabafo entre amigos.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 60 segundos reclamando de uma chatice real do seu dia a dia (trânsito, fila, aplicativo, vizinho). Siga os quatro movimentos: reclamar, intensificar, minimizar e encerrar. Depois grave uma segunda versão de 15 segundos, agora REAGINDO à mesma reclamação como se fosse de outra pessoa.',
    prompt_en: 'Record a 60-second vent about a real everyday annoyance, then a 15-second reaction to the same complaint.',
    goal: 'Um desabafo que soe social e convide o outro a concordar, não um protesto formal.',
    min_length: 60,
    required_items: ['LEX-dayb-drivesmenuts', 'LEX-dayb-notabigdeal', 'LEX-dayb-rantover'],
    model_answers: [
      "Okay so, the elevator in my building has been broken for two weeks. Two weeks! And I'm on the eighth floor. It drives me nuts. And they keep putting up these little signs saying it'll be fixed tomorrow — don't even get me started on the signs. It's not a big deal, I know, plenty of people have it worse, it's just annoying. Little stuff like that gets to you after a while. Anyway, rant over. Ha.",
      "Ugh, my commute. It used to be thirty minutes and now it's an hour, easily. They've been doing roadwork on the same stretch since March. I can't stand sitting in traffic — it's such a pain. It's not a big deal, it's just draining, you know? Anyway. Rant over."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: everyday frustrations', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1–B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores reclamam e concordam entre si o tempo todo, em ritmo natural e com transcrição. O britânico reclama de forma ainda mais indireta que o americano — bom contraste.'
    },
    {
      title: 'Superstore — funcionários reclamando do trabalho', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Superstore_(TV_series)',
      level: 'B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'A série inteira é feita de desabafo entre colegas sobre chatices do dia a dia — clientes, horários, gerência. É o campo lexical deste módulo em estado bruto, em fala rápida e coloquial.'
    },
    {
      title: 'Seinfeld — a comédia das chatices mínimas', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Seinfeld',
      level: 'B1–B2', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'A série é literalmente sobre reclamar de coisas insignificantes — filas, esperas, regras sociais absurdas. Nenhuma outra tem essa densidade de vocabulário de irritação cotidiana.'
    },
    {
      title: 'BBC — 6 Minute English (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1–B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Áudio limpo e transcrição oficial. Escolha as falas de um só apresentador e repita focando na melodia da irritação — é o que este módulo mais exige e o que menos se aprende lendo.'
    }
  ]
});
