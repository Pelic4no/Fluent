/* FUN-B2-03 · Hedging: Saying Things Cautiously (B2) — FUN, espinha dorsal */
Content.register({
  id: 'FUN-B2-03',
  minutes: 20, difficulty: 4,

  objectives: [
    { en: 'I can disagree in a meeting without shutting the conversation down.', pt: 'Consigo discordar numa reunião sem fechar a conversa.', skill: 'speaking_interaction' },
    { en: 'I can make a claim without overstating my certainty.', pt: 'Consigo afirmar algo sem exagerar minha certeza.', skill: 'writing' },
    { en: 'I can hear when a native speaker is actually saying no.', pt: 'Consigo perceber quando um nativo está de fato dizendo não.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Um colega britânico diz: "That\'s an interesting approach. I wonder if we might want to look at the timeline again." O que ele quis dizer?',
    prompt_en: 'What does "I wonder if we might want to look at that again" really mean?',
    options: ['Gostou da ideia', 'Está sendo neutro', 'Discorda bastante', 'Quer mais informação']
  },

  audio: {
    accent: 'BrE', wpm: 155,
    lines: [
      { speaker: 'Lead', text: "So the plan is to ship the redesign at the end of the month. Thoughts?" },
      { speaker: 'Priya', text: "I think that could work, in principle. I suppose my only slight concern is that QA haven't seen it yet." },
      { speaker: 'Lead', text: "Fair point. Do you think that's a blocker?" },
      { speaker: 'Priya', text: "Not necessarily a blocker, no. It might be worth checking with them before we commit publicly, though." },
      { speaker: 'You', text: "I'd tend to agree. It does seem a bit tight, to be honest — although I may be missing something.", me: true },
      { speaker: 'Lead', text: "No, that's fair. What would you suggest?" },
      { speaker: 'You', text: "One option would be to announce the date internally first. That way we're not locked in if QA finds something.", me: true },
      { speaker: 'Lead', text: "Right. Let's go with that, then." },
      { speaker: 'Priya', text: "That sounds sensible." }
    ]
  },

  text: {
    genre: 'article', title: 'The meeting where nobody said no', coverage: 96,
    body: [
      'Read the transcript again. Two people disagreed with the plan, one of them strongly, and the deadline changed as a result. Now count how many times the word "no" appears as a rejection. Zero.',
      'This is hedging, and at B2 it stops being decoration and becomes the thing that separates a competent speaker from a fluent one. It works on three levels at once.',
      'The first is certainty. "[[It might be worth]] checking with them" claims much less than "we should check with them", but achieves the same outcome. Native professionals systematically under-claim: [[I\'d tend to]] agree, [[it does seem]] a bit tight, [[I suppose]] my only concern is.',
      'The second is ownership of the possible error. "[[Although I may be missing something]]" builds you an escape route before you need it. If you turn out to be wrong, nothing collapses — you already said you might be.',
      'The third is face. "[[My only slight concern]]" tells the listener the objection is small, even when it is not. The word "slight" is doing real work: it lets the other person accept the objection without accepting that their plan was bad.',
      'Where this gets dangerous for Brazilian learners is reception, not production. British and corporate English use understatement so consistently that "I have a slight concern" can mean "this will not work", and "that\'s an interesting idea" often means the opposite. Learners hear the surface politeness, conclude the meeting went well, and only discover the objection when the project stalls.',
      'The rule of thumb is uncomfortable but reliable: in professional English, assume the objection is roughly one level stronger than the words suggest. And when you object yourself, say it one level softer than you feel it — the {{substance}} still lands.'
    ],
    glossary: [
      { word: 'substance', en: 'the real content or meaning of something', pt: 'o conteúdo, o essencial' },
      { word: 'blocker', en: 'something that stops work from continuing', pt: 'impedimento' },
      { word: 'stalls', en: 'stops making progress', pt: 'empaca' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is hedging described as doing at B2 level?',
      options: [
        { text: 'Separating a competent speaker from a fluent one.', correct: true },
        { text: 'Making speech vaguer and less useful.', correct: false },
        { text: 'Avoiding all disagreement.', correct: false }
      ], answer: 'Separating a competent speaker from a fluent one.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What are the three levels hedging works on?',
      options: [
        { text: 'Certainty, ownership of error, and face.', correct: true },
        { text: 'Grammar, vocabulary, and pronunciation.', correct: false },
        { text: 'Speaking, writing, and listening.', correct: false }
      ], answer: 'Certainty, ownership of error, and face.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why is hedging more dangerous in reception than in production?',
      options: [
        { text: 'Learners hear politeness and miss that a real objection was made.', correct: true },
        { text: 'Because hedging is harder to pronounce.', correct: false },
        { text: 'Because natives hedge only in writing.', correct: false }
      ], answer: 'Learners hear politeness and miss the objection.', evidence: 'conclude the meeting went well, and only discover the objection when the project stalls'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the writer\'s rule of thumb?',
      options: [
        { text: 'Assume objections are one level stronger than the words; state yours one level softer.', correct: true },
        { text: 'Always take what people say literally.', correct: false },
        { text: 'Never disagree in a meeting.', correct: false }
      ], answer: 'Assume objections are stronger; state yours softer.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How does the writer describe the rule of thumb?',
      options: [
        { text: 'Uncomfortable but reliable.', correct: true },
        { text: 'Elegant and satisfying.', correct: false },
        { text: 'Outdated.', correct: false }
      ], answer: 'Uncomfortable but reliable.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The word "slight" is described as having a real function, not just being decorative.',
      options: [{ text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }],
      answer: 'True', evidence: 'The word "slight" is doing real work.'
    }
  ],

  items: [
    {
      id: 'LEX-hedge-mightbeworth', form: 'It might be worth', type: 'chunk', ipa: '/ɪt maɪt biː ˈwɜːθ/',
      meaning_en: 'Suggest an action without insisting on it.',
      meaning_pt: 'Talvez valesse a pena…', register: 'formal', freq: 'high', functions: ['suggesting', 'hedging'],
      pattern: 'It might be worth + [VERBO -ING]',
      usage_note: 'Depois de "worth" vem -ing, sempre. É a sugestão profissional padrão: parece opcional, mas na prática é uma recomendação clara.',
      common_errors: ['It might be worth to check', "It's worth to check"],
      examples: [
        { en: 'It might be worth checking with them before we commit.', pt: 'Talvez valesse a pena confirmar com eles antes de nos comprometermos.' },
        { en: "It might be worth revisiting the estimate.", pt: 'Talvez valesse a pena revisar a estimativa.' }
      ],
      collocation: { a: 'worth', b: 'checking' }
    },
    {
      id: 'LEX-hedge-idtendtoagree', form: "I'd tend to agree", type: 'chunk', ipa: '/aɪd ˈtend tuː əˈɡriː/',
      meaning_en: 'Agree, but with reserve — leaving room to change position.',
      meaning_pt: 'Eu tenderia a concordar.', register: 'formal', freq: 'mid', functions: ['agreeing', 'hedging'],
      pattern: "I'd tend to + [VERBO BASE]",
      usage_note: '"tend to" transforma qualquer verbo numa versão mais cautelosa: I\'d tend to think, I\'d tend to avoid, I\'d tend to disagree.',
      examples: [
        { en: "I'd tend to agree with Priya on this.", pt: 'Eu tenderia a concordar com a Priya nisso.' },
        { en: "I'd tend to wait until we have the data.", pt: 'Eu tenderia a esperar até termos os dados.' }
      ]
    },
    {
      id: 'LEX-hedge-myonlyslightconcern', form: 'My only slight concern is', type: 'chunk', ipa: '/maɪ ˈəʊnli slaɪt kənˈsɜːn ɪz/',
      meaning_en: 'Raise an objection while framing it as minor.',
      meaning_pt: 'Minha única pequena preocupação é…', register: 'formal', freq: 'mid', functions: ['objecting', 'hedging'],
      usage_note: '"only" e "slight" fazem o trabalho pesado: permitem ao interlocutor aceitar a objeção sem admitir que o plano era ruim. Frequentemente a preocupação não é nada pequena.',
      examples: [
        { en: "My only slight concern is that QA haven't seen it yet.", pt: 'Minha única pequena preocupação é que o QA ainda não viu.' },
        { en: 'My only slight concern would be the cost.', pt: 'Minha única pequena preocupação seria o custo.' }
      ]
    },
    {
      id: 'LEX-hedge-imaybemissing', form: 'I may be missing something', type: 'chunk', ipa: '/aɪ meɪ biː ˈmɪsɪŋ ˈsʌmθɪŋ/',
      meaning_en: 'Admit in advance that you might be wrong.',
      meaning_pt: 'Pode ser que eu esteja deixando algo passar.', register: 'neutral', freq: 'mid', functions: ['hedging'],
      usage_note: 'A rampa de saída. Permite discordar com firmeza sem transformar a discordância numa aposta pessoal.',
      examples: [
        { en: 'It does seem a bit tight — although I may be missing something.', pt: 'Parece um pouco apertado — mas pode ser que eu esteja deixando algo passar.' },
        { en: "I may be missing something, but why do we need both?", pt: 'Talvez eu esteja deixando algo passar, mas por que precisamos dos dois?' }
      ]
    },
    {
      id: 'LEX-hedge-itdoesseem', form: 'It does seem', type: 'grammar_pattern', ipa: '/ɪt ˈdʌz ˈsiːm/',
      meaning_en: 'State an impression with emphasis but without asserting fact.',
      meaning_pt: 'Realmente parece…', register: 'neutral', freq: 'mid', functions: ['hedging'],
      pattern: 'It does seem + [ADJETIVO / that + ORAÇÃO]',
      usage_note: 'O "does" enfático dá força à impressão sem transformá-la em afirmação categórica. Combinação frequente com "a bit" e "rather".',
      examples: [
        { en: 'It does seem a bit tight, to be honest.', pt: 'Realmente parece um pouco apertado, para ser sincero.' },
        { en: 'It does seem that we underestimated it.', pt: 'Realmente parece que subestimamos isso.' }
      ]
    },
    {
      id: 'LEX-hedge-isuppose', form: 'I suppose', type: 'discourse_marker', ipa: '/aɪ səˈpəʊz/',
      meaning_en: 'Introduce a point with mild reluctance or reserve.',
      meaning_pt: 'Eu diria que… / suponho que', register: 'neutral', freq: 'high', functions: ['hedging'],
      usage_note: 'Reduz a força do que vem depois. "I suppose we could" é bem menos entusiasmado que "we could" — e o nativo capta isso.',
      examples: [
        { en: 'I suppose my only concern is the timeline.', pt: 'Eu diria que minha única preocupação é o prazo.' },
        { en: 'I suppose we could try it.', pt: 'Suponho que a gente poderia tentar.' }
      ]
    },
    {
      id: 'LEX-hedge-oneoptionwouldbe', form: 'One option would be to', type: 'chunk', ipa: '/wʌn ˈɒpʃn wʊd biː tuː/',
      meaning_en: 'Offer a proposal as one possibility among several.',
      meaning_pt: 'Uma opção seria…', register: 'formal', freq: 'high', functions: ['suggesting'],
      pattern: 'One option would be to + [VERBO BASE]',
      usage_note: 'Enquadrar a sua ideia como "uma opção" e não como "a solução" aumenta muito a chance de ela ser adotada — ninguém precisa perder para você ganhar.',
      examples: [
        { en: 'One option would be to announce the date internally first.', pt: 'Uma opção seria anunciar a data internamente primeiro.' },
        { en: 'One option would be to split it into two releases.', pt: 'Uma opção seria dividir em duas entregas.' }
      ]
    },
    {
      id: 'LEX-hedge-notnecessarily', form: 'Not necessarily', type: 'chunk', ipa: '/ˌnɒt ˌnesəˈserəli/',
      meaning_en: 'Partially reject a statement without fully contradicting it.',
      meaning_pt: 'Não necessariamente.', register: 'neutral', freq: 'high', functions: ['disagreeing', 'hedging'],
      usage_note: 'Discorda de forma parcial, o que mantém a conversa aberta. Muito mais produtivo que "no" numa reunião.',
      examples: [
        { en: "Not necessarily a blocker, no.", pt: 'Não necessariamente um impedimento, não.' },
        { en: "— So it's impossible? — Not necessarily.", pt: '— Então é impossível? — Não necessariamente.' }
      ]
    },
    {
      id: 'LEX-hedge-fairpoint', form: 'Fair point', type: 'chunk', ipa: '/ˌfeə ˈpɔɪnt/',
      meaning_en: 'Acknowledge that someone\'s objection is valid.',
      meaning_pt: 'Boa observação. / Ponto justo.', register: 'informal', freq: 'high', functions: ['conceding'],
      usage_note: 'Concessão explícita. Reconhecer o ponto do outro antes de responder é o movimento que mantém a discussão produtiva — e o que os brasileiros mais pulam.',
      examples: [
        { en: "Fair point. Do you think that's a blocker?", pt: 'Boa observação. Você acha que isso trava?' },
        { en: "That's a fair point, actually.", pt: 'É uma observação justa, na verdade.' }
      ]
    },
    {
      id: 'LEX-hedge-tobehonest', form: 'to be honest', type: 'discourse_marker', ipa: '/tə biː ˈɒnɪst/',
      meaning_en: 'Signal that you are about to say something slightly uncomfortable.',
      meaning_pt: 'para ser sincero', register: 'informal', freq: 'high', functions: ['hedging'],
      usage_note: 'Paradoxo útil: avisar que você vai ser franco amortece a franqueza. Muito frequente antes de crítica leve.',
      examples: [
        { en: 'It does seem a bit tight, to be honest.', pt: 'Realmente parece um pouco apertado, para ser sincero.' },
        { en: "To be honest, I'm not sure that would work.", pt: 'Para ser sincero, não sei se isso funcionaria.' }
      ]
    }
  ],

  recycled: ['LEX-fun2-imafraid', 'LEX-fun2-abit', 'LEX-emo-thatmakessense', 'LEX-ptxb-fairenough', 'LEX-wrk-mostofthetime', 'LEX-fun2-wouldbepossible'],

  grammar: {
    id: 'GRM-modality-hedging',
    name_pt: 'Modalidade: a escala entre "é" e "talvez seja"',
    noticing: [
      "That [[could]] work, in principle.",
      "It [[might]] be worth checking.",
      "I [[may]] be missing something.",
      "That [[would]] be one option."
    ],
    question: 'Nenhuma dessas frases afirma nada com certeza. Se todas evitam o compromisso, por que existem quatro verbos diferentes?',
    rule_pt: 'Os modais formam uma escala de compromisso. "Will/is" afirma; "should" recomenda; "could/might/may" abre possibilidade; "would" projeta hipótese. Em inglês profissional, afirmar demais é um risco social: quem diz "this will fail" precisa estar certo, enquanto quem diz "this might be tight" continua colaborando mesmo se estiver errado. O segredo do B2 é escolher deliberadamente o degrau abaixo do que você sente — a mensagem chega igual e a relação sobrevive. E na leitura, faça o caminho inverso: suba um degrau ao interpretar o que ouviu.',
    practice: [
      { stem: "It might be worth ___ with the team first.", answer: 'checking', alts: ['talking', 'speaking'], pt: 'Talvez valesse a pena falar com o time primeiro.' },
      { stem: "One option ___ be to split the release.", answer: 'would', pt: 'Uma opção seria dividir a entrega.' },
      { stem: "I'd ___ to agree with that.", answer: 'tend', pt: 'Eu tenderia a concordar.' },
      { stem: "___ necessarily — it depends on the data.", answer: 'Not', pt: 'Não necessariamente — depende dos dados.' }
    ]
  },

  pronunciation: {
    focus: 'Entonação descendente no hedge: como não soar inseguro',
    tip_pt: 'Hedging dito com voz ascendente e hesitante soa a falta de confiança. O nativo faz o contrário: escolhe palavras cautelosas e as diz com entonação firme e descendente. A cautela está no léxico, não na voz.',
    minimal_pairs: [
      { a: 'It might be worth checking. ↘', b: 'It might be worth checking? ↗', ipa_a: 'sugestão confiante', ipa_b: 'soa a insegurança', pt: 'mesma frase, credibilidade oposta' },
      { a: 'to be honest ↘ (rápido)', b: 'to be HONEST ↗', ipa_a: 'marcador neutro', ipa_b: 'soa a confronto', pt: 'não enfatize o marcador' }
    ],
    sentence: "It does seem a bit tight, to be honest — although I may be missing something."
  },

  l1: [
    {
      id: 'L1-direct-disagreement', category: 'pragmatic',
      pt_trigger: 'Eu discordo. Isso não vai funcionar.', wrong: "I disagree. That won't work.",
      correct_forms: ["I'd tend to agree with the general direction, though my only slight concern is the timeline.", "It might be worth revisiting that — although I may be missing something."],
      why_pt: 'Em português corporativo brasileiro, a discordância direta é aceitável e às vezes valorizada como franqueza. Em inglês profissional, a mesma frase encerra a discussão e marca você como difícil. A substância pode ser idêntica; o invólucro não pode.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-hedge-myonlyslightconcern', 'LEX-hedge-idtendtoagree']
    },
    {
      id: 'L1-worth-infinitive', category: 'morphology',
      pt_trigger: 'Vale a pena verificar.', wrong: "It's worth to check.",
      correct_forms: ["It's worth checking.", 'It might be worth checking.'],
      why_pt: 'Depois de "worth" vem sempre -ing. O português usa "vale a pena + infinitivo" e o aluno transfere a estrutura.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-hedge-mightbeworth']
    },
    {
      id: 'L1-understatement-reception', category: 'pragmatic',
      pt_trigger: 'Ouvir: "I have a slight concern about the timeline."', wrong: 'Interpretar como: "está quase tudo bem".',
      correct_forms: ['Interpretar como: "o prazo é um problema sério e precisa ser tratado".'],
      why_pt: 'Este é um erro de RECEPÇÃO, e por isso o mais perigoso: você não percebe que errou. A regra prática é subir um nível de força ao interpretar objeções em inglês profissional, especialmente britânico.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-hedge-myonlyslightconcern']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é um hedge?', options: ['It might be worth', 'I suppose', 'Not necessarily', "That's completely wrong"], answer: "That's completely wrong", why: 'É o oposto: intensifica em vez de amortecer. Numa reunião em inglês, encerra a discussão.' },
    { prompt: 'Qual combinação está errada?', options: ['worth checking', 'worth revisiting', 'worth to check', 'worth a look'], answer: 'worth to check', why: 'Depois de "worth" vem -ing ou substantivo, nunca infinitivo.' },
    { prompt: 'Qual expressão concede o ponto do outro antes de responder?', options: ['Fair point.', 'Not necessarily.', 'To be honest.', 'I suppose.'], answer: 'Fair point.', why: 'É concessão explícita — reconhece o argumento alheio antes de continuar.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Sugira que o time converse com o jurídico antes de publicar.', must_use: 'LEX-hedge-mightbeworth', models: ['It might be worth checking with legal first.', 'It might be worth running it past legal before we publish.'] },
    { scaffold: 'high', situation_pt: 'Você acha que o prazo é irreal. Levante isso como se fosse pequeno.', must_use: 'LEX-hedge-myonlyslightconcern', models: ['My only slight concern is the timeline.', "My only slight concern would be whether two weeks is realistic."] },
    { scaffold: 'mid', situation_pt: 'Proponha uma alternativa sem que ela pareça a única saída.', must_use: 'LEX-hedge-oneoptionwouldbe', models: ['One option would be to split it into two releases.', 'One option would be to soft-launch it internally first.'] },
    { scaffold: 'mid', situation_pt: 'Discorde de uma conclusão, mas admita antes que pode estar errado.', must_use: 'LEX-hedge-imaybemissing', models: ["I may be missing something, but doesn't that double the cost?", "Although I may be missing something, it does seem risky."] },
    { scaffold: 'low', situation_pt: 'Numa reunião, você acha que a proposta está errada do começo ao fim. Diga isso de forma que o autor continue disposto a te ouvir.', must_use: 'LEX-hedge-idtendtoagree', models: ["I'd tend to agree with the goal, to be honest, though my only slight concern is that the approach assumes the data is clean — and I'm not sure it is. One option would be to run a check first. Although I may be missing something.", "I think there's a lot here. I'd tend to agree with the direction. My only slight concern is the sequencing — it might be worth revisiting that before we commit."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "I think that could work, in principle. I suppose my only slight concern is that QA haven't seen it yet. Not necessarily a blocker, no. It might be worth checking with them before we commit publicly. I'd tend to agree — it does seem a bit tight, to be honest, although I may be missing something. One option would be to announce the date internally first.",
    translation_pt: 'Acho que poderia funcionar, em princípio. Eu diria que minha única pequena preocupação é que o QA ainda não viu. Não necessariamente um impedimento, não. Talvez valesse a pena confirmar com eles antes de nos comprometermos publicamente. Eu tenderia a concordar — realmente parece um pouco apertado, para ser sincero, mas pode ser que eu esteja deixando algo passar. Uma opção seria anunciar a data internamente primeiro.',
    tips_pt: 'Repare que a voz não hesita, embora as palavras sejam cautelosas. É exatamente isso que você precisa copiar: cautela no léxico, firmeza na entonação.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Um colega propôs uma solução que, na sua avaliação, vai falhar. Escreva 130 palavras discordando por escrito, num canal público do time. Objetivo: mudar a decisão sem que ele se sinta atacado.',
    prompt_en: 'Disagree in writing with a colleague\'s proposal, in a public channel.',
    goal: 'Que a proposta mude e que a relação continue intacta.',
    min_length: 130,
    required_items: ['LEX-hedge-myonlyslightconcern', 'LEX-hedge-mightbeworth', 'LEX-hedge-oneoptionwouldbe', 'LEX-hedge-imaybemissing'],
    model_answers: [
      "Thanks for putting this together — I think the direction is right, and the diagram helps a lot.\n\nI'd tend to agree with most of it. My only slight concern is the assumption that the migration can run in a single window. Based on the last one, it does seem a bit tight, although I may well be missing something about the new tooling.\n\nIt might be worth checking with infra on the actual throughput before we commit to the date publicly.\n\nOne option would be to split it into two windows — slower, but it would give us a rollback point. Happy to be talked out of it if you think that's over-cautious.",
      "This is a solid write-up, thanks. I'd tend to agree with the overall approach.\n\nMy only slight concern is the timeline: it does seem tight given that QA haven't seen the flow yet. I may be missing something here — I don't have full visibility on their queue.\n\nIt might be worth a quick check with them this week. One option would be to announce internally first and hold the public date until we're sure. Let me know what you think."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: being diplomatic / softening language', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Hedging é o traço mais marcante do inglês britânico profissional. Ouvir nativos fazendo isso naturalmente ensina o calibre — que nenhuma lista de expressões transmite.'
    },
    {
      title: 'TED Talks — qualquer palestra sobre negociação ou tomada de decisão', provider: 'ted', media: 'video', role: 'listening',
      url: 'https://www.ted.com/topics/negotiation',
      level: 'B2–C1', duration: '12 min', accent: 'variado', transcript: true,
      why_pt: 'Fala planejada, articulada, com transcrição oficial. Palestrantes usam hedging o tempo todo para parecerem rigorosos sem exagerar afirmações — é o modelo do registro que você quer.'
    },
    {
      title: 'The Good Place — qualquer episódio (opiniões suavizadas, desculpas, discordância educada)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Good_Place',
      level: 'B2', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Uma sitcom sobre ética e boas maneiras — os personagens estão sempre suavizando opiniões e discordando com cuidado. Ritmo de fala moderado. Legendas em inglês.'
    },
    {
      title: 'TED Talks (mesma palestra, para repetir)', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://www.ted.com/topics/negotiation',
      level: 'B2–C1', duration: '12 min', accent: 'variado', transcript: true,
      why_pt: 'Um só palestrante, áudio limpo, transcrição oficial precisa — o padrão-ouro de material de shadowing a partir de B1.'
    }
  ]
});
