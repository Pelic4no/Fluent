/* FUN-C1-01 · Implicature: Saying Without Saying (C1) — FUN, espinha dorsal */
Content.register({
  id: 'FUN-C1-01',
  minutes: 22, difficulty: 5,

  objectives: [
    { en: 'I can recover meaning that is implied rather than stated.', pt: 'Consigo recuperar o sentido implicado, não dito.', skill: 'listening' },
    { en: 'I can decline, criticise or doubt without stating it directly.', pt: 'Consigo recusar, criticar ou duvidar sem dizer diretamente.', skill: 'speaking_interaction' },
    { en: 'I can judge when indirectness helps and when it damages clarity.', pt: 'Consigo julgar quando a indireção ajuda e quando prejudica a clareza.', skill: 'mediation' }
  ],

  audio: {
    accent: 'BrE', wpm: 165,
    lines: [
      { speaker: 'Reference call', text: "So — how would you describe her as a colleague?" },
      { speaker: 'Referee', text: "She was always very punctual. Never missed a deadline that I'm aware of." },
      { speaker: 'Reference call', text: "And how did she work with the rest of the team?" },
      { speaker: 'Referee', text: "Well. She has a very distinctive style. Some people responded to it extremely well." },
      { speaker: 'Reference call', text: "Right. Would you work with her again?" },
      { speaker: 'Referee', text: "I'd certainly consider it, depending on the role." },
      { speaker: 'Reference call', text: "Understood. Thank you, that's very helpful." }
    ]
  },

  text: {
    genre: 'essay', title: 'What was not said in that phone call', coverage: 97,
    body: [
      'Read the reference call again. Nothing negative was stated. Every sentence is true, polite and defensible in writing. And any experienced English-speaking recruiter would come off that call with a clear impression: do not hire her.',
      'The mechanism is what Grice called implicature. Conversation runs on an unspoken agreement that you will say as much as is relevant. When someone conspicuously says less, the gap itself carries meaning. Asked how a colleague worked with the team, the referee answered a different, smaller question — [[punctuality]] — and the listener correctly infers that the real answer was worse than silence.',
      'Three of the moves in that call are worth naming, because they recur constantly. [[Damning with faint praise]]: choose a real but trivial virtue, and the absence of the important one becomes audible. [[Conspicuous hedging]]: "[[not that I\'m aware of]]" narrows a claim to your own knowledge, quietly declining responsibility for the rest. And [[the qualified yes]]: "I\'d certainly consider it, depending on the role" — a yes whose conditions swallow it.',
      'It would be easy to read all this as dishonesty. It is not, quite. The referee has legal exposure and a relationship to protect; the recruiter knows the code; both parties get the information across without either of them having to be the one who said it. The system works precisely because it is shared.',
      'And that is the problem for the non-native speaker. Implicature is invisible if you do not have the code, and it is [[unforgiving]]: nobody will tell you that you missed it. You will simply be surprised later. The recruiter who does not read the call hires the wrong person and never learns why.',
      'There is a defence, and it is not to become indirect yourself. It is to notice the shape of an answer — whether it addressed the question that was asked, whether it was narrower than it needed to be, whether the praise was smaller than the occasion demanded. Then, if the stakes are high, [[say the quiet part out loud]] yourself: "Can I ask directly — would you rehire her?" Native speakers do this too. Indirectness is a default, not a prison.'
    ],
    glossary: [
      { word: 'punctuality', en: 'the habit of arriving or delivering on time', pt: 'pontualidade' },
      { word: 'unforgiving', en: 'not allowing for mistakes', pt: 'implacável, que não perdoa erro' },
      { word: 'exposure', en: 'risk of being blamed or sued', pt: 'exposição a risco (jurídico)' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the central claim of the essay?',
      options: [
        { text: 'Meaning can be carried by what is conspicuously left unsaid.', correct: true },
        { text: 'English speakers are dishonest in professional settings.', correct: false },
        { text: 'Reference calls should be banned.', correct: false }
      ], answer: 'Meaning can be carried by what is left unsaid.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is "damning with faint praise"?',
      options: [
        { text: 'Praising a trivial quality so the absence of an important one becomes audible.', correct: true },
        { text: 'Criticising someone quietly.', correct: false },
        { text: 'Refusing to answer a question.', correct: false }
      ], answer: 'Praising a trivial quality so the absence of an important one becomes audible.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say the system "works precisely because it is shared"?',
      options: [
        { text: 'Both parties know the code, so information moves without anyone having to state it.', correct: true },
        { text: 'Because everyone agrees to be dishonest.', correct: false },
        { text: 'Because it is legally required.', correct: false }
      ], answer: 'Both parties know the code.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How does the writer treat the accusation that implicature is dishonest?',
      options: [
        { text: 'Partially concedes it, then explains why the practice persists.', correct: true },
        { text: 'Rejects it entirely.', correct: false },
        { text: 'Agrees with it fully.', correct: false }
      ], answer: 'Partially concedes it, then explains why it persists.', evidence: 'It is not, quite.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'What defence does the writer recommend?',
      options: [
        { text: 'Reading the shape of answers, and asking directly when stakes are high.', correct: true },
        { text: 'Always speaking indirectly yourself.', correct: false },
        { text: 'Avoiding reference calls.', correct: false }
      ], answer: 'Reading the shape of answers, and asking directly when stakes are high.'
    },
    {
      depth: 'attitude_tone', format: 'short_answer',
      stem: 'In your own words: why is implicature especially dangerous for non-native speakers?',
      answer: 'Because it is invisible without the shared code, and nobody corrects you — you only discover the misreading much later, through its consequences.',
      evidence: 'nobody will tell you that you missed it'
    }
  ],

  items: [
    {
      id: 'LEX-c1-damningfaintpraise', form: 'damn with faint praise', type: 'idiom', ipa: '/ˌdæm wɪð ˌfeɪnt ˈpreɪz/',
      meaning_en: 'Criticise indirectly by praising only something minor.',
      meaning_pt: 'elogiar de leve para condenar', register: 'formal', freq: 'low',
      usage_note: 'Nome técnico de um movimento muito comum. Reconhecê-lo é mais importante do que produzi-lo.',
      examples: [
        { en: 'The review damns the film with faint praise: "competently made".', pt: 'A crítica condena o filme elogiando de leve: "bem executado".' },
        { en: 'Calling a novel "readable" is damning with faint praise.', pt: 'Chamar um romance de "legível" é elogiar para condenar.' }
      ],
      collocation: { a: 'faint', b: 'praise' }
    },
    {
      id: 'LEX-c1-notthatimaware', form: "not that I'm aware of", type: 'chunk', ipa: '/ˌnɒt ðət aɪm əˈweər ɒv/',
      meaning_en: 'Deny something only within the limits of your own knowledge.',
      meaning_pt: 'não que eu saiba', register: 'neutral', freq: 'high', functions: ['hedging'],
      usage_note: 'Recusa responsabilidade pelo que está fora do seu conhecimento. Em contexto de referência ou auditoria, é um sinal de alerta para quem escuta.',
      examples: [
        { en: "Never missed a deadline that I'm aware of.", pt: 'Nunca perdeu um prazo, que eu saiba.' },
        { en: "— Any complaints? — Not that I'm aware of.", pt: '— Alguma reclamação? — Não que eu saiba.' }
      ]
    },
    {
      id: 'LEX-c1-qualifiedyes', form: "I'd certainly consider it", type: 'chunk', ipa: '/aɪd ˈsɜːtnli kənˈsɪdər ɪt/',
      meaning_en: 'A yes so conditional that it functions as a no.',
      meaning_pt: 'Eu certamente consideraria.', register: 'formal', freq: 'mid', functions: ['declining'],
      usage_note: 'O "sim qualificado". Repare no padrão: entusiasmo no advérbio, compromisso zero no verbo. "Consider" não é "do".',
      examples: [
        { en: "I'd certainly consider it, depending on the role.", pt: 'Eu certamente consideraria, dependendo da função.' },
        { en: "I'd definitely think about it.", pt: 'Eu com certeza pensaria a respeito.' }
      ]
    },
    {
      id: 'LEX-c1-distinctivestyle', form: 'a very distinctive style', type: 'chunk', ipa: '/ə ˈveri dɪˈstɪŋktɪv ˈstaɪl/',
      meaning_en: 'A neutral-sounding phrase often used to signal "difficult to work with".',
      meaning_pt: 'um estilo bem particular', register: 'formal', freq: 'mid',
      usage_note: 'Adjetivos ostensivamente neutros — distinctive, interesting, unique, characterful — costumam sinalizar reserva. O contexto e o que NÃO foi dito decidem.',
      examples: [
        { en: 'She has a very distinctive style.', pt: 'Ela tem um estilo bem particular.' },
        { en: "That's certainly an interesting approach.", pt: 'É certamente uma abordagem interessante.' }
      ]
    },
    {
      id: 'LEX-c1-somepeople', form: 'Some people responded to it extremely well', type: 'chunk', ipa: '/sʌm ˈpiːpl rɪˈspɒndɪd tuː ɪt/',
      meaning_en: 'Praise limited to a subset — implying the rest did not.',
      meaning_pt: 'Algumas pessoas reagiram muito bem a isso.', register: 'formal', freq: 'mid',
      usage_note: 'O quantificador faz o trabalho. "Some" implica "not all", e a implicatura é justamente o complemento silencioso.',
      examples: [
        { en: 'Some people responded to it extremely well.', pt: 'Algumas pessoas reagiram muito bem.' },
        { en: 'Some of the feedback was very positive.', pt: 'Parte do feedback foi muito positiva.' }
      ]
    },
    {
      id: 'LEX-c1-saythequietpart', form: 'say the quiet part out loud', type: 'idiom', ipa: '/seɪ ðə ˈkwaɪət pɑːt aʊt ˈlaʊd/',
      meaning_en: 'State explicitly what everyone was implying.',
      meaning_pt: 'dizer em voz alta o que estava implícito', register: 'informal', freq: 'mid',
      usage_note: 'Movimento deliberado e às vezes arriscado: quebra a convenção. Usado com consciência, é uma ferramenta de clareza.',
      examples: [
        { en: "Let me say the quiet part out loud: are we actually going to ship this?", pt: 'Deixa eu dizer o que ninguém está dizendo: a gente vai mesmo entregar isso?' },
        { en: 'He said the quiet part out loud and the room went silent.', pt: 'Ele disse em voz alta o que estava implícito e a sala silenciou.' }
      ]
    },
    {
      id: 'LEX-c1-canIaskdirectly', form: 'Can I ask directly —', type: 'chunk', ipa: '/kən aɪ ɑːsk dəˈrektli/',
      meaning_en: 'Explicitly suspend indirectness for one question.',
      meaning_pt: 'Posso perguntar diretamente:', register: 'neutral', freq: 'mid', functions: ['clarifying'],
      usage_note: 'A saída legítima quando o custo do mal-entendido é alto. Pedir licença para ser direto é, ele próprio, um ato de polidez.',
      examples: [
        { en: 'Can I ask directly — would you rehire her?', pt: 'Posso perguntar diretamente: você a recontrataria?' },
        { en: 'Can I ask directly, is this a no?', pt: 'Posso perguntar diretamente: isso é um não?' }
      ]
    },
    {
      id: 'LEX-c1-thatsveryhelpful', form: "That's very helpful", type: 'chunk', ipa: '/ðæts ˈveri ˈhelpfl/',
      meaning_en: 'Close a topic — often signalling you got the message, including the unstated one.',
      meaning_pt: 'Isso ajuda muito. (encerrando o assunto)', register: 'formal', freq: 'high', functions: ['closing'],
      usage_note: 'Quando dito logo após uma resposta evasiva, sinaliza que a implicatura foi recebida e que o assunto está encerrado.',
      examples: [
        { en: "Understood. Thank you, that's very helpful.", pt: 'Entendido. Obrigado, isso ajuda muito.' },
        { en: "That's very helpful, thanks — I think I have what I need.", pt: 'Isso ajuda muito, obrigado — acho que tenho o que preciso.' }
      ]
    },
    {
      id: 'LEX-c1-ifanything', form: 'if anything', type: 'discourse_marker', ipa: '/ɪf ˈeniθɪŋ/',
      meaning_en: 'Introduce a correction that leans the opposite way from what was expected.',
      meaning_pt: 'se é que alguma coisa / pelo contrário', register: 'neutral', freq: 'mid',
      usage_note: 'Marca uma correção suave e frequentemente contraintuitiva. Muito usado para desfazer uma suposição sem contradizer ninguém abertamente.',
      examples: [
        { en: 'If anything, the problem got worse after the change.', pt: 'Pelo contrário, o problema piorou depois da mudança.' },
        { en: "If anything, she was too careful.", pt: 'Se é que teve algo, ela foi cuidadosa demais.' }
      ]
    },
    {
      id: 'LEX-c1-tobefair', form: 'To be fair', type: 'discourse_marker', ipa: '/tə biː ˈfeə/',
      meaning_en: 'Introduce a concession that balances your own criticism.',
      meaning_pt: 'Para ser justo', register: 'informal', freq: 'high', functions: ['conceding'],
      usage_note: 'Sinaliza que você está sendo equilibrado — o que, na prática, aumenta o peso da crítica que veio antes ou que vem depois.',
      examples: [
        { en: 'To be fair, she inherited a difficult project.', pt: 'Para ser justo, ela herdou um projeto difícil.' },
        { en: "To be fair, nobody predicted that.", pt: 'Para ser justo, ninguém previu isso.' }
      ]
    }
  ],

  recycled: ['LEX-hedge-myonlyslightconcern', 'LEX-hedge-imaybemissing', 'LEX-hedge-notnecessarily', 'LEX-hedge-tobehonest', 'LEX-ptxb-fairenough', 'LEX-hedge-fairpoint'],

  l1: [
    {
      id: 'L1-literal-reception-c1', category: 'pragmatic',
      pt_trigger: 'Ouvir: "That\'s certainly an interesting approach."', wrong: 'Interpretar como elogio genuíno.',
      correct_forms: ['Interpretar como: "discordo, mas não vou dizer isso aqui".'],
      why_pt: 'O brasileiro tende a processar o conteúdo literal e ignorar a implicatura. Como ninguém corrige mal-entendidos pragmáticos, o erro persiste indefinidamente e as consequências chegam muito depois — normalmente sem explicação.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-c1-distinctivestyle']
    },
    {
      id: 'L1-overexplaining', category: 'pragmatic',
      pt_trigger: 'Explicar em detalhe por que você não pode fazer algo.', wrong: 'I cannot do it because on Monday I have X, and on Tuesday there is Y, and also Z…',
      correct_forms: ["I'm afraid I won't be able to take that on this month.", "That's not going to be possible, unfortunately."],
      why_pt: 'A cultura brasileira legitima a recusa através da justificativa detalhada. O inglês profissional trata excesso de explicação como sinal de insegurança ou de desculpa fabricada. A recusa curta e educada é mais forte.',
      severity: 'sounds_foreign', frequency: 'common'
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas NÃO é uma recusa disfarçada?', options: ["I'd certainly consider it, depending on the role.", "That's an interesting idea.", "Let me think about it and come back to you.", "Yes, let's do it — I'll set it up today."], answer: "Yes, let's do it — I'll set it up today.", why: 'É o único com compromisso concreto e ação datada. Os outros três adiam ou condicionam.' },
    { prompt: 'Qual adjetivo NÃO costuma sinalizar reserva num contexto profissional?', options: ['interesting', 'distinctive', 'characterful', 'outstanding'], answer: 'outstanding', why: 'É elogio inequívoco. Os outros três são ostensivamente neutros e, por isso, suspeitos.' }
  ],

  sentence_builders: [
    { scaffold: 'mid', situation_pt: 'Você não quer contratar de novo um ex-colega, mas está numa reference call gravada. Responda a "Would you work with her again?" sem mentir e sem elogiar.', must_use: 'LEX-c1-qualifiedyes', models: ["I'd certainly consider it, depending on the role.", "I'd consider it — it would depend a lot on the team she'd be joining."] },
    { scaffold: 'mid', situation_pt: 'Você percebeu que a resposta do seu interlocutor foi evasiva e o assunto é caro demais para ficar na dúvida.', must_use: 'LEX-c1-canIaskdirectly', models: ['Can I ask directly — would you rehire her?', 'Can I ask directly: is this a no?'] },
    { scaffold: 'low', situation_pt: 'Um colega defende uma decisão que você considera equivocada, mas ele tem um bom argumento parcial. Reconheça o argumento e ainda assim deixe claro que discorda.', must_use: 'LEX-c1-tobefair', models: ["To be fair, the timing wasn't in your control. If anything, though, that's an argument for pushing the date rather than holding it.", "To be fair, nobody had the data at the time. That said, I'd tend to think we should revisit it now that we do."] },
    { scaffold: 'low', situation_pt: 'Numa reunião, todos elogiam vagamente um plano que ninguém parece disposto a executar. Nomeie o que está acontecendo.', must_use: 'LEX-c1-saythequietpart', models: ["Can I say the quiet part out loud? Nobody in this room seems willing to own this. Who's actually doing it?", "Let me say the quiet part out loud: are we genuinely committing to this date, or are we hoping it slips?"] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "She was always very punctual. Never missed a deadline that I'm aware of. Well. She has a very distinctive style. Some people responded to it extremely well. I'd certainly consider it, depending on the role.",
    translation_pt: 'Ela sempre foi muito pontual. Nunca perdeu um prazo, que eu saiba. Bem. Ela tem um estilo bem particular. Algumas pessoas reagiram muito bem a isso. Eu certamente consideraria, dependendo da função.',
    tips_pt: 'Copie as pausas. O "Well." isolado, com pausa antes e depois, é onde mora metade do sentido. Em C1 a prosódia carrega tanta informação quanto o léxico — e ela é invisível na transcrição.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 2 minutos: defenda a posição de que a comunicação indireta no trabalho é, no saldo, prejudicial. Regra obrigatória: inclua uma concessão explícita e genuína ao lado oposto antes de concluir.',
    prompt_en: 'Argue that indirect workplace communication does more harm than good — with an explicit concession.',
    goal: 'Uma posição defendida com nuance, não um manifesto.',
    min_length: 120,
    required_items: ['LEX-c1-tobefair', 'LEX-c1-ifanything', 'LEX-c1-saythequietpart'],
    model_answers: [
      "My position is that indirectness in professional settings costs more than it saves, and that the cost falls unevenly.\n\nTo be fair, the case for it is real. Indirect language protects relationships, it gives people room to change position without humiliation, and in cultures where it's shared it transmits information efficiently — the reference call everyone understands is, in its way, a marvel of compression.\n\nBut that last point contains the problem: it only works among people who share the code. For anyone outside it — non-native speakers, junior staff, people from more direct cultures — the information simply does not arrive. And because nobody is told they missed it, the failure is invisible and repeats.\n\nIf anything, the more senior the room, the higher the cost, because the decisions are larger and the hedging is thicker.\n\nSo I'd argue for a narrow rule rather than a general one: keep the softening for the relationship, but at least once per meeting, someone should say the quiet part out loud."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: indirect language and politeness', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B2–C1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'O inglês britânico é o laboratório natural da implicatura. Ouvir com transcrição permite reler e ver o que passou despercebido na escuta.'
    },
    {
      title: 'The English We Speak — expressões idiomáticas de subentendido', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'C1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios de 3 minutos, um item por vez. Em C1 o ganho vem do acúmulo de itens de baixa frequência — e o formato curto é o que se sustenta como hábito diário.'
    },
    {
      title: 'Succession — qualquer episódio (dizer sem dizer é o motor da série inteira)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Succession_(TV_series)',
      level: 'C1', duration: '55 min', accent: 'AmE', transcript: false,
      why_pt: 'Provavelmente o melhor exemplo em TV de diálogo construído inteiro sobre implicatura: quase ninguém diz o que quer dizer diretamente. Assista sem legenda, ou com legenda em inglês se precisar de apoio no início.'
    },
    {
      title: 'TED Talks com transcrição — comunicação e negociação', provider: 'ted', media: 'video', role: 'listening',
      url: 'https://www.ted.com/topics/communication',
      level: 'C1', duration: '15 min', accent: 'variado', transcript: true,
      why_pt: 'Fala planejada de alta densidade lexical, com transcrição oficial. Em C1 o material precisa ser autêntico e sem apoio — este é o nível certo de desconforto.'
    },
    {
      title: 'TED Talks (mesma palestra, para repetir)', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://www.ted.com/topics/communication',
      level: 'C1', duration: '15 min', accent: 'variado', transcript: true,
      why_pt: 'Falante único, articulação clara, transcrição oficial exata — em C1, prefira isso a séries para shadowing: múltiplos falantes e sobreposição atrapalham a prática de ritmo.'
    }
  ],

  references: [
    { claim: 'Conceito de implicatura conversacional e as máximas da conversação', url: 'https://plato.stanford.edu/entries/implicature/' }
  ]
});
