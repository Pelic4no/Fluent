/* WRK-B1-01 · Writing Professional Emails (B1) */
Content.register({
  id: 'WRK-B1-01',
  minutes: 18, difficulty: 3,

  objectives: [
    { en: 'I can write a clear work email with a request and a deadline.', pt: 'Consigo escrever um e-mail de trabalho claro, com pedido e prazo.', skill: 'writing' },
    { en: 'I can chase someone without sounding rude.', pt: 'Consigo cobrar alguém sem soar grosseiro.', skill: 'writing' },
    { en: 'I can match my register to the reader.', pt: 'Consigo ajustar o registro ao destinatário.', skill: 'writing' }
  ],

  warmup: {
    prompt_pt: 'Você mandou um e-mail há 4 dias e ninguém respondeu. Como você começa a cobrança?',
    prompt_en: 'Nobody replied for four days. How do you open the follow-up?',
    options: ['I sent this email 4 days ago', 'Just following up on this', 'Please answer me', 'Reenvia o mesmo e-mail']
  },

  audio: {
    accent: 'BrE', wpm: 145,
    lines: [
      { speaker: 'Narrator', text: 'Version one, sent by a learner.' },
      { speaker: 'Email 1', text: "Dear Sir, I need the report until Friday. Please send me as soon as possible. I wait your answer. Thanks, André." },
      { speaker: 'Narrator', text: 'Version two, same request, same person, one week later.' },
      { speaker: 'Email 2', text: "Hi Marina, hope you're well. Just a quick one — would you be able to send me the Q3 report by Friday? I'd like to include the numbers in the board deck." },
      { speaker: 'Email 2', text: "No rush if Friday is tight — just let me know and I'll work around it. Thanks a lot, André." },
      { speaker: 'Narrator', text: 'The second email got a reply in twenty minutes. The first one got no reply at all.' }
    ]
  },

  text: {
    genre: 'email', title: 'The anatomy of an email that gets answered', coverage: 95,
    body: [
      'Every effective work email in English has the same five moves, and most learners skip three of them.',
      'Move one is the opening. Not "Dear Sir" — that is for letters to institutions, and to a colleague it reads as cold or sarcastic. Use "Hi [name]" for almost everything, and add a half-line of warmth: "[[Hope you\'re well]]" or "Hope the launch went smoothly."',
      'Move two is the frame. One short sentence saying what the email is: "[[Just a quick one]]", "Quick question about the invoice", "Following up on yesterday\'s call." The reader decides in two seconds whether this needs their attention now, and you should help them.',
      'Move three is the ask, and this is where the register matters most. "I need the report until Friday" contains two errors that are invisible to the writer: "need" is too blunt for a peer, and "until" is the wrong preposition — it should be "[[by Friday]]". The natural version is "[[Would you be able to]] send me the report by Friday?"',
      'Move four is the reason. One clause is enough: "I\'d like to include the numbers in the board deck." People say yes far more often when they know what the request is for.',
      'Move five is the exit ramp — the move learners almost never make. You explicitly allow the other person to say no or to negotiate: "[[No rush if]] Friday is tight", "[[Let me know if]] that doesn\'t work." Counter-intuitively, offering the way out is what makes people say yes, because it removes the pressure that would otherwise make them delay answering at all.',
      'Then you stop. English work email is short. A long email in English does not read as thorough — it reads as {{disorganised}}.'
    ],
    glossary: [
      { word: 'disorganised', en: 'not well planned or ordered', pt: 'desorganizado' },
      { word: 'board deck', en: 'the slide presentation for a board meeting', pt: 'apresentação para o conselho' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s central claim?',
      options: [
        { text: 'Effective work emails follow five moves, three of which learners skip.', correct: true },
        { text: 'Emails should always be formal.', correct: false },
        { text: 'Long emails show more effort.', correct: false }
      ], answer: 'Effective emails follow five moves.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What are the two errors in "I need the report until Friday"?',
      options: [
        { text: '"need" is too blunt and "until" should be "by".', correct: true },
        { text: 'It is too long and too formal.', correct: false },
        { text: 'It has no greeting.', correct: false }
      ], answer: '"need" is too blunt and "until" should be "by".', evidence: '"need" is too blunt for a peer, and "until" is the wrong preposition'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does offering an "exit ramp" make people say yes?',
      options: [
        { text: 'It removes the pressure that would make them delay replying.', correct: true },
        { text: 'It makes the email longer and more polite.', correct: false },
        { text: 'It transfers responsibility to them.', correct: false }
      ], answer: 'It removes the pressure that would make them delay replying.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How does the writer view "Dear Sir" in an email to a colleague?',
      options: [
        { text: 'As cold or even sarcastic.', correct: true },
        { text: 'As correct but old-fashioned.', correct: false },
        { text: 'As the safest option.', correct: false }
      ], answer: 'As cold or even sarcastic.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text says a longer email signals more care in English.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'it reads as disorganised'
    }
  ],

  items: [
    {
      id: 'LEX-wrkb-hopeyourewell', form: "Hope you're well", type: 'chunk', ipa: '/ˌhəʊp jɔː ˈwel/',
      meaning_en: 'Standard warm opening line in a work email.',
      meaning_pt: 'Espero que esteja tudo bem.', register: 'neutral', freq: 'high', functions: ['opening'],
      usage_note: 'O sujeito "I" cai por convenção do gênero e-mail. Ninguém espera resposta a isso — é ritual, não pergunta.',
      common_errors: ['I hope you are fine', 'How are you? (numa primeira linha de e-mail de trabalho soa deslocado)'],
      examples: [
        { en: "Hi Marina, hope you're well.", pt: 'Oi Marina, espero que esteja tudo bem.' },
        { en: "Hope you're well — quick question about the invoice.", pt: 'Espero que esteja tudo bem — uma pergunta rápida sobre a nota.' }
      ]
    },
    {
      id: 'LEX-wrkb-justaquickone', form: 'Just a quick one', type: 'chunk', ipa: '/dʒʌst ə ˈkwɪk wʌn/',
      meaning_en: 'Signal that this email will be short and easy to answer.',
      meaning_pt: 'Só uma coisa rápida.', register: 'informal', freq: 'high', functions: ['framing'],
      usage_note: 'Reduz drasticamente o tempo até a resposta, porque o leitor sabe que não vai custar caro. Variantes: "Quick question", "Quick one".',
      examples: [
        { en: 'Just a quick one — are we still on for Thursday?', pt: 'Só uma coisa rápida: continua de pé quinta?' },
        { en: 'Just a quick one about the invoice.', pt: 'Só uma coisa rápida sobre a nota fiscal.' }
      ]
    },
    {
      id: 'LEX-wrkb-wouldyoubeableto', form: 'Would you be able to', type: 'chunk', ipa: '/wʊd juː biː ˈeɪbl tuː/',
      meaning_en: 'A soft, professional way to make a request.',
      meaning_pt: 'Você conseguiria…?', register: 'formal', freq: 'high', functions: ['requesting'],
      pattern: 'Would you be able to + [VERBO BASE]?',
      usage_note: 'Foca na capacidade da pessoa, não na sua necessidade. Compare com "I need you to send", que transforma o pedido numa ordem.',
      common_errors: ['Would you able to send?', 'Are you able to send me? (mais seco)'],
      examples: [
        { en: 'Would you be able to send me the report by Friday?', pt: 'Você conseguiria me mandar o relatório até sexta?' },
        { en: 'Would you be able to join at 3pm instead?', pt: 'Você conseguiria entrar às 15h em vez disso?' }
      ]
    },
    {
      id: 'LEX-wrkb-byfriday', form: 'by Friday', type: 'grammar_pattern', ipa: '/baɪ ˈfraɪdeɪ/',
      meaning_en: 'At any point before Friday ends — a deadline.',
      meaning_pt: 'até sexta (prazo final)', register: 'neutral', freq: 'high',
      pattern: 'by + [DATA / HORA]',
      usage_note: '"by" = prazo. "until" = duração contínua. "Work until Friday" significa trabalhar continuamente até sexta; "send it by Friday" é o prazo. O português usa "até" para os dois.',
      common_errors: ['until Friday (quando é prazo)', 'till Friday'],
      examples: [
        { en: 'Could you send it by Friday?', pt: 'Você pode mandar até sexta?' },
        { en: "I'll have it ready by 5pm.", pt: 'Vou ter isso pronto até as 17h.' }
      ]
    },
    {
      id: 'LEX-wrkb-followingup', form: 'Just following up on', type: 'chunk', ipa: '/dʒʌst ˈfɒləʊɪŋ ˈʌp ɒn/',
      meaning_en: 'Politely remind someone about something you sent before.',
      meaning_pt: 'Retomando o assunto de…', register: 'neutral', freq: 'high', functions: ['chasing'],
      pattern: 'Just following up on + [ASSUNTO]',
      usage_note: 'A cobrança padrão do inglês corporativo. Não menciona o silêncio da outra pessoa — o que é justamente o que a torna eficaz.',
      common_errors: ['I sent this email 4 days ago', 'You did not answer me'],
      examples: [
        { en: 'Just following up on my email from Monday.', pt: 'Retomando o e-mail de segunda.' },
        { en: 'Just following up on this — any thoughts?', pt: 'Retomando isso — o que você acha?' }
      ],
      collocation: { a: 'follow up', b: 'on my email' }
    },
    {
      id: 'LEX-wrkb-norushif', form: 'No rush if', type: 'chunk', ipa: '/ˌnəʊ ˈrʌʃ ɪf/',
      meaning_en: 'Give the reader permission to negotiate the deadline.',
      meaning_pt: 'Sem pressa se…', register: 'informal', freq: 'mid', functions: ['hedging'],
      pattern: 'No rush if + [CONDIÇÃO]',
      usage_note: 'A "rampa de saída". Paradoxalmente acelera a resposta, porque tira o peso de ter que dizer não.',
      examples: [
        { en: 'No rush if Friday is tight — just let me know.', pt: 'Sem pressa se sexta estiver apertado — é só me avisar.' },
        { en: 'No rush if you\'re busy this week.', pt: 'Sem pressa se você estiver ocupado essa semana.' }
      ]
    },
    {
      id: 'LEX-wrkb-letmeknowif', form: 'Let me know if', type: 'chunk', ipa: '/ˌlet miː ˈnəʊ ɪf/',
      meaning_en: 'Invite the other person to reply with a problem or objection.',
      meaning_pt: 'Me avisa se…', register: 'neutral', freq: 'high', functions: ['closing'],
      pattern: 'Let me know if + [CONDIÇÃO]',
      usage_note: 'Um dos chunks mais frequentes do inglês de trabalho. Fecha praticamente qualquer e-mail.',
      common_errors: ['Let me know if you have some doubt', 'Advise me if'],
      examples: [
        { en: "Let me know if that doesn't work for you.", pt: 'Me avisa se isso não funcionar para você.' },
        { en: 'Let me know if you need anything else.', pt: 'Me avisa se precisar de mais alguma coisa.' }
      ]
    },
    {
      id: 'LEX-wrkb-workaroundit', form: 'work around it', type: 'phrasal_verb', ipa: '/ˌwɜːk əˈraʊnd ɪt/',
      meaning_en: 'Find a way to deal with a problem instead of removing it.',
      meaning_pt: 'dar um jeito, contornar', register: 'informal', freq: 'mid',
      usage_note: 'Sinaliza flexibilidade e reduz a pressão sobre o outro. O substantivo "a workaround" é a gambiarra em si.',
      examples: [
        { en: "Just let me know and I'll work around it.", pt: 'É só me avisar que eu dou um jeito.' },
        { en: "We can work around the delay.", pt: 'A gente consegue contornar o atraso.' }
      ]
    },
    {
      id: 'LEX-wrkb-getbacktoyou', form: "I'll get back to you", type: 'chunk', ipa: '/aɪl ɡet ˈbæk tə juː/',
      meaning_en: 'Promise to reply later with an answer.',
      meaning_pt: 'Eu te retorno.', register: 'neutral', freq: 'high', functions: ['deferring'],
      pattern: "I'll get back to you + [PRAZO]",
      usage_note: 'Sempre acompanhe de um prazo — "by tomorrow", "later today". Sem prazo, soa a fuga.',
      common_errors: ['I return to you', 'I will return you'],
      examples: [
        { en: "I'll get back to you by tomorrow.", pt: 'Eu te retorno até amanhã.' },
        { en: "Let me check and I'll get back to you.", pt: 'Deixa eu verificar e te retorno.' }
      ]
    },
    {
      id: 'LEX-wrkb-apologiesforthedelay', form: 'Apologies for the delay', type: 'chunk', ipa: '/əˈpɒlədʒiz fə ðə dɪˈleɪ/',
      meaning_en: 'A brief, professional apology for replying late.',
      meaning_pt: 'Desculpe a demora.', register: 'formal', freq: 'high', functions: ['apologising'],
      usage_note: 'Uma linha, sem explicação longa. Justificar demais chama mais atenção para o atraso do que o próprio atraso.',
      common_errors: ['Sorry for the delay in answer', 'Excuse me for the delay'],
      examples: [
        { en: 'Apologies for the delay — this got buried in my inbox.', pt: 'Desculpe a demora — isso se perdeu na minha caixa de entrada.' },
        { en: 'Apologies for the slow reply.', pt: 'Desculpe a resposta demorada.' }
      ]
    }
  ],

  recycled: ['LEX-fun2-wouldbepossible', 'LEX-fun2-norush', 'LEX-wrk-feelfreeto', 'LEX-emo-lookingforwardto', 'LEX-fun2-imafraid', 'LEX-wrk-duefor'],

  grammar: {
    id: 'GRM-by-until-prepositions',
    name_pt: '"By" e "until": o prazo e a duração',
    noticing: [
      "Could you send it [[by]] Friday?",
      "I'll be in the office [[until]] Friday.",
      "The report is due [[by]] the end of the day.",
      "We waited [[until]] six."
    ],
    question: 'As quatro traduzem "até" em português. Duas usam "by" e duas usam "until". Qual é a diferença no que está acontecendo?',
    rule_pt: '"By" marca um prazo: o momento limite para uma ação pontual acontecer. "Send it by Friday" = mande em algum momento antes do fim de sexta. "Until" marca duração: algo continua sem parar até aquele ponto. "I\'ll be here until Friday" = fico aqui o tempo todo, e sexta vou embora. O português usa "até" nos dois casos, e a transferência produz "I need it until Friday", que para o leitor inglês significa que você precisa daquilo continuamente e vai devolver na sexta. Teste: se a ação é pontual, use "by".',
    practice: [
      { stem: "Could you send the deck ___ Wednesday?", answer: 'by', pt: 'Você pode mandar a apresentação até quarta?' },
      { stem: "I'll be travelling ___ the 20th.", answer: 'until', alts: ['till'], pt: 'Vou estar viajando até o dia 20.' },
      { stem: "Would you ___ able to join at 3pm?", answer: 'be', pt: 'Você conseguiria entrar às 15h?' },
      { stem: "Let me ___ if that doesn't work.", answer: 'know', pt: 'Me avisa se isso não funcionar.' }
    ]
  },

  pronunciation: {
    focus: 'Ler o próprio e-mail em voz alta antes de enviar',
    tip_pt: 'Esta seção é de escrita, mas a técnica é oral: leia o e-mail em voz alta antes de mandar. Frases traduzidas do português soam estranhas quando faladas, mesmo quando parecem corretas escritas. É o teste mais barato que existe.',
    minimal_pairs: [
      { a: 'by Friday /baɪ/', b: 'buy Friday /baɪ/', ipa_a: 'prazo', ipa_b: 'homófono', pt: 'som idêntico, e só o contexto separa' },
      { a: "Hope you're well", b: 'Hope you are well', ipa_a: '/həʊp jɔː ˈwel/', ipa_b: 'formal demais', pt: 'contração é o padrão até em e-mail' }
    ],
    sentence: "Hope you're well — would you be able to send it by Friday?"
  },

  l1: [
    {
      id: 'L1-until-deadline', category: 'preposition',
      pt_trigger: 'Preciso do relatório até sexta.', wrong: 'I need the report until Friday.',
      correct_forms: ['Could you send me the report by Friday?', 'Would you be able to get it to me by Friday?'],
      why_pt: '"Until" indica duração contínua; para prazo, o inglês exige "by". Como o português usa "até" nos dois sentidos, o erro é quase universal — e muda o sentido para "preciso ter isso comigo até sexta e depois devolvo".',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-wrkb-byfriday']
    },
    {
      id: 'L1-i-wait-your-answer', category: 'collocation',
      pt_trigger: 'Aguardo sua resposta.', wrong: 'I wait your answer.',
      correct_forms: ['Looking forward to hearing from you.', 'Let me know when you get a chance.'],
      why_pt: 'Tradução literal de fórmula epistolar do português. Em inglês "wait" precisa de "for" e, mesmo assim, a fórmula soa arcaica. O fecho natural é outro.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-wrkb-letmeknowif']
    },
    {
      id: 'L1-dear-sir-colleague', category: 'pragmatic',
      pt_trigger: 'Prezado senhor,', wrong: 'Dear Sir, (para um colega)',
      correct_forms: ['Hi Marina,', 'Hello Marina,'],
      why_pt: 'O português corporativo mantém formalidade alta por padrão. O inglês de trabalho é muito mais informal: "Dear Sir" para um colega lê como distanciamento deliberado ou ironia.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-wrkb-hopeyourewell']
    },
    {
      id: 'L1-doubt-question', category: 'false_friend',
      pt_trigger: 'Tenho uma dúvida.', wrong: 'I have a doubt.',
      correct_forms: ['I have a question.', "There's something I'm not sure about."],
      why_pt: '"Doubt" em inglês é desconfiança, não falta de informação. "I have a doubt about your report" significa que você duvida da honestidade dele.',
      severity: 'blocks_meaning', frequency: 'very_common'
    }
  ],

  odd_one_out: [
    { prompt: 'Qual abertura é inadequada para um e-mail a um colega?', options: ['Hi Marina,', 'Hello Marina,', 'Dear Sir,', 'Morning Marina,'], answer: 'Dear Sir,', why: 'Reservado para instituições ou destinatário desconhecido. Para um colega, soa frio ou irônico.' },
    { prompt: 'Qual NÃO é uma cobrança educada?', options: ['Just following up on this.', 'Any thoughts on this?', 'Bumping this up your inbox.', 'You did not answer my email.'], answer: 'You did not answer my email.', why: 'Acusa em vez de retomar. Cobranças em inglês nunca mencionam o silêncio do outro.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Abra um e-mail para uma colega e sinalize que é rápido.', must_use: 'LEX-wrkb-justaquickone', models: ["Hi Marina, hope you're well. Just a quick one —", 'Hi Marina — just a quick one about the invoice.'] },
    { scaffold: 'high', situation_pt: 'Peça o relatório com prazo de sexta. Cuidado com a preposição.', must_use: 'LEX-wrkb-wouldyoubeableto', models: ['Would you be able to send me the report by Friday?', 'Would you be able to get the numbers to me by Friday?'] },
    { scaffold: 'mid', situation_pt: 'Ofereça a rampa de saída: o prazo pode ser negociado.', must_use: 'LEX-wrkb-norushif', models: ["No rush if Friday is tight — just let me know.", "No rush if you're stretched this week; I can work around it."] },
    { scaffold: 'mid', situation_pt: 'Ninguém respondeu seu e-mail de segunda. Cobre sem acusar.', must_use: 'LEX-wrkb-followingup', models: ['Just following up on my email from Monday — any thoughts?', 'Just following up on this in case it got buried.'] },
    { scaffold: 'low', situation_pt: 'Você demorou quatro dias para responder e ainda não tem a resposta completa. Escreva as duas primeiras linhas.', must_use: 'LEX-wrkb-getbacktoyou', models: ["Apologies for the delay — this got buried in my inbox. I'm checking with the team and I'll get back to you by tomorrow.", "Apologies for the slow reply. Let me confirm the numbers and I'll get back to you later today."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Hi Marina, hope you're well. Just a quick one — would you be able to send me the Q3 report by Friday? I'd like to include the numbers in the board deck. No rush if Friday is tight, just let me know and I'll work around it. Thanks a lot.",
    translation_pt: 'Oi Marina, espero que esteja tudo bem. Só uma coisa rápida — você conseguiria me mandar o relatório do terceiro trimestre até sexta? Queria incluir os números na apresentação do conselho. Sem pressa se sexta estiver apertado, é só me avisar que eu dou um jeito. Muito obrigado.',
    tips_pt: 'Ler e-mails em voz alta é o hábito que mais melhora a escrita profissional. Repare como o texto soa leve mesmo sendo um pedido com prazo.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva um e-mail de 110 palavras cobrando um colega que não respondeu há uma semana. Você precisa da resposta até quarta. Use os cinco movimentos: abertura, enquadramento, pedido, motivo e rampa de saída.',
    prompt_en: 'Write a follow-up email chasing a colleague, with a Wednesday deadline.',
    goal: 'Um e-mail que consiga a resposta sem gerar atrito.',
    min_length: 110,
    required_items: ['LEX-wrkb-followingup', 'LEX-wrkb-wouldyoubeableto', 'LEX-wrkb-byfriday', 'LEX-wrkb-letmeknowif'],
    model_answers: [
      "Hi Tom,\n\nHope you're well. Just following up on my email from last Tuesday about the supplier contract — I suspect it got buried.\n\nWould you be able to send me the signed version by Wednesday? Finance needs it before they can process the invoice, and Wednesday is their cut-off.\n\nIf that's not realistic, let me know and I'll see whether they can give us until Friday. Happy to work around whatever's easiest for you.\n\nThanks a lot,\nAndré",
      "Hi Tom,\n\nHope things are going well. Just following up on the contract — any movement on your side?\n\nWould you be able to get it back to me by Wednesday? I need it for the finance cut-off that day.\n\nNo rush if that's tight — just let me know and I'll work around it.\n\nBest,\nAndré"
    ]
  },

  resources: [
    {
      title: 'BBC — English at Work: writing emails', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'B1–B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Série inteira sobre comunicação de escritório, com episódios curtos e transcrição. O registro britânico é o mais indireto — bom para calibrar o teto de polidez.'
    },
    {
      title: 'VOA — Business English: workplace writing', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/',
      level: 'B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'O e-mail americano é mais direto que o britânico. Conhecer as duas convenções evita soar formal demais com americanos e seco demais com britânicos.'
    },
    {
      title: 'Suits — qualquer episódio (negociação e comunicação corporativa)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Suits_(American_TV_series)',
      level: 'B1–B2', duration: '42 min', accent: 'AmE', transcript: false,
      why_pt: 'Escritório de advocacia com muita negociação, pedidos e follow-up — o registro profissional que este módulo trabalhou, em fala real. Legendas em inglês.'
    },
    {
      title: 'BBC — English at Work (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'B1–B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Áudio limpo com transcrição exata — repita as falas até o e-mail soar natural em voz alta, não só no papel.'
    }
  ]
});
