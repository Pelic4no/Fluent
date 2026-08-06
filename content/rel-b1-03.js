/* REL-B1-03 · Giving Advice to a Friend (B1) */
Content.register({
  id: 'REL-B1-03',
  minutes: 16, difficulty: 3,

  objectives: [
    { en: 'I can give advice without sounding like I am giving orders.', pt: 'Consigo dar conselho sem soar como quem dá ordem.', skill: 'speaking_interaction' },
    { en: 'I can tell when someone wants advice and when they just want to be heard.', pt: 'Consigo perceber quando alguém quer conselho e quando só quer ser ouvido.', skill: 'listening' },
    { en: 'I can leave the decision with the other person.', pt: 'Consigo deixar a decisão com a outra pessoa.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Um amigo desabafa sobre um problema no trabalho. Antes de dar conselho, o que você diz — ou já parte direto para a solução?',
    prompt_en: 'A friend vents about a work problem. What do you say before giving advice — or do you go straight to the solution?'
  },

  audio: {
    accent: 'AmE', wpm: 142,
    lines: [
      { speaker: 'Nina', text: "I don't know what to do. They offered me the job, but it means moving cities." },
      { speaker: 'You', text: "Oh wow. That's a big one. Do you wanna talk it through, or do you just need to vent?", me: true },
      { speaker: 'Nina', text: "No, talk it through. I'm going in circles on my own." },
      { speaker: 'You', text: "Okay. Have you thought about asking if they'd let you start remote?", me: true },
      { speaker: 'Nina', text: "I hadn't, actually. You think they'd go for that?" },
      { speaker: 'You', text: "Worth asking. If I were you, I'd at least find out before saying no.", me: true },
      { speaker: 'Nina', text: "Yeah. I guess I've been treating it as all or nothing." },
      { speaker: 'You', text: "Right. And honestly? You've wanted something like this for two years.", me: true },
      { speaker: 'Nina', text: "That's true. It just feels huge." },
      { speaker: 'You', text: "It is huge. But that's just my two cents — you know the situation better than I do.", me: true },
      { speaker: 'Nina', text: "No, it helps. Thanks for letting me think out loud." },
      { speaker: 'You', text: "Anytime. Whatever you decide, it's not a wrong answer.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Advice Is a Gift, Not an Instruction', coverage: 95,
    body: [
      'The most common mistake in English advice is not grammar. It is arriving too early. Most people who bring you a problem are not asking to be fixed — the same pattern you met when learning to complain. So the first move is to check: "[[Do you want advice, or do you just need to vent?]]" That one question prevents most of the damage, and native speakers ask it constantly.',
      'If they do want advice, English strongly prefers indirect forms. "You should quit" is grammatically correct and lands like an instruction. Compare it with "[[Have you thought about]] talking to your manager first?" — same idea, offered rather than imposed. Questions are the softest delivery there is, and B1 is where you stop relying on "should" for everything.',
      'The strongest form in ordinary conversation is "[[If I were you, I\'d]]…" Notice the grammar: "were", not "was". This is the second conditional, and it works precisely because it is hypothetical — you are not them, and the phrase quietly says so. "[[Honestly, I\'d]]…" does the same job in fewer words.',
      'Then comes the part learners skip, and it is the part that keeps friendships intact. You hand the decision back. "[[It\'s up to you]]", "[[you know the situation better than I do]]", "[[that\'s just my two cents]]". Without one of these, even good advice can sound like pressure — and if they follow it and it goes badly, you now own the outcome.',
      'One warning about a phrase that looks helpful and is not. "[[If I were you]]" said twice in one conversation stops being humble and starts being insistent. Advice in English is offered once. If it is rejected, you let it go.'
    ],
    glossary: [
      { word: 'vent', en: 'complain in order to release frustration', pt: 'desabafar' },
      { word: 'imposed', en: 'forced on someone', pt: 'imposto' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer call the most common mistake in giving advice?',
      options: [
        { text: 'Arriving too early, before checking if advice is wanted.', correct: true },
        { text: 'Using the wrong verb tense.', correct: false },
        { text: 'Giving advice that is factually wrong.', correct: false }
      ], answer: 'Arriving too early.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the text prefer "Have you thought about…?" to "You should…"?',
      options: [
        { text: 'Because it offers the idea instead of imposing it.', correct: true },
        { text: 'Because "should" is grammatically incorrect.', correct: false },
        { text: 'Because it is more formal.', correct: false }
      ], answer: 'It offers rather than imposes.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does "If I were you" use "were" and not "was"?',
      options: [
        { text: 'Because it is the second conditional — a hypothetical.', correct: true },
        { text: 'Because "was" is only for writing.', correct: false },
        { text: 'Because "were" is more polite in every sentence.', correct: false }
      ], answer: 'It is the second conditional.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What happens if you leave out phrases like "it\'s up to you"?',
      options: [
        { text: 'Good advice can sound like pressure.', correct: true },
        { text: 'The advice becomes grammatically incomplete.', correct: false },
        { text: 'The other person cannot understand you.', correct: false }
      ], answer: 'It can sound like pressure.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer warn about repeating "If I were you"?',
      options: [
        { text: 'Because repeated advice stops sounding humble and becomes insistent.', correct: true },
        { text: 'Because the grammar is too difficult to repeat.', correct: false },
        { text: 'Because it is considered rude in all contexts.', correct: false }
      ], answer: 'It becomes insistent.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer believes you should keep arguing if your advice is rejected.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'Advice in English is offered once. If it is rejected, you let it go.'
    }
  ],

  items: [
    {
      id: 'LEX-relb-adviceorvent', form: 'Do you want advice, or do you just need to vent?', type: 'chunk', ipa: '/dʒə wɒnt ədˈvaɪs ɔː dʒə dʒʌst niːd tə ˈvent/',
      meaning_en: 'Check what kind of support the person actually wants.',
      meaning_pt: 'Você quer conselho ou só precisa desabafar?', register: 'informal', freq: 'medium', functions: ['advising'],
      usage_note: 'Pergunta que resolve quase todo mal-entendido de apoio. "Vent" é desabafar sem querer solução — conecta direto com o módulo de reclamações.',
      examples: [
        { en: 'Do you want advice, or do you just need to vent?', pt: 'Você quer conselho ou só precisa desabafar?' },
        { en: 'Do you wanna talk it through, or just vent?', pt: 'Quer conversar sobre isso ou só desabafar?' }
      ]
    },
    {
      id: 'LEX-relb-haveyouthoughtabout', form: 'Have you thought about…?', type: 'chunk', ipa: '/həv juː ˈθɔːt əˌbaʊt/',
      meaning_en: 'Suggest an option as a question.',
      meaning_pt: 'Você já pensou em…?', register: 'neutral', freq: 'high', functions: ['advising'],
      pattern: 'Have you thought about + [VERBO -ING]?',
      usage_note: 'A forma mais suave de sugerir: apresenta a ideia sem afirmar que é a certa. Depois de "about" vem -ing, nunca infinitivo.',
      examples: [
        { en: 'Have you thought about talking to her directly?', pt: 'Você já pensou em falar diretamente com ela?' },
        { en: 'Have you thought about asking for more time?', pt: 'Já pensou em pedir mais prazo?' }
      ]
    },
    {
      id: 'LEX-relb-ifiwereyou', form: "If I were you, I'd…", type: 'chunk', ipa: '/ɪf aɪ wɜː ˈjuː aɪd/',
      meaning_en: 'Give advice by imagining yourself in their position.',
      meaning_pt: 'Se eu fosse você, eu…', register: 'neutral', freq: 'high', functions: ['advising'],
      pattern: "If I were you, I'd + [VERBO BASE]",
      usage_note: '⚠️ É "were", não "was" — segundo condicional. E use uma vez só na conversa: repetir transforma humildade em insistência.',
      examples: [
        { en: "If I were you, I'd at least find out first.", pt: 'Se eu fosse você, eu pelo menos descobriria antes.' },
        { en: "If I were you, I'd sleep on it.", pt: 'Se eu fosse você, eu dormiria sobre o assunto.' }
      ],
      source: 'Cambridge Grammar (segundo condicional; forma fixa "if I were you").'
    },
    {
      id: 'LEX-relb-honestlyid', form: "Honestly, I'd…", type: 'chunk', ipa: '/ˈɒnɪstli aɪd/',
      meaning_en: 'Offer your genuine opinion, softened by framing.',
      meaning_pt: 'Sinceramente, eu…', register: 'informal', freq: 'high', functions: ['advising'],
      usage_note: '"Honestly" sinaliza que vem opinião pessoal, não verdade absoluta — o que paradoxalmente suaviza. Note: o "h" é mudo, /ˈɒnɪstli/.',
      examples: [
        { en: "Honestly, I'd just ask him.", pt: 'Sinceramente, eu simplesmente perguntaria a ele.' },
        { en: "Honestly? I'd take the job.", pt: 'Sinceramente? Eu aceitaria o emprego.' }
      ]
    },
    {
      id: 'LEX-relb-itsuptoyou', form: "It's up to you", type: 'chunk', ipa: '/ɪts ˌʌp tə ˈjuː/',
      meaning_en: 'The decision belongs to the other person.',
      meaning_pt: 'A decisão é sua. / Você que sabe.', register: 'informal', freq: 'high', functions: ['advising'],
      usage_note: 'Devolve a decisão e tira o peso do conselho. Dito com tom caloroso é apoio; dito seco pode soar a desinteresse — a entonação decide.',
      examples: [
        { en: "It's up to you, obviously.", pt: 'A decisão é sua, claro.' },
        { en: "Either way, it's up to you.", pt: 'De qualquer forma, você que sabe.' }
      ]
    },
    {
      id: 'LEX-relb-mytwocents', form: "That's just my two cents", type: 'chunk', ipa: '/ˌðæts dʒʌst maɪ ˌtuː ˈsents/',
      meaning_en: 'That is only my modest opinion.',
      meaning_pt: 'É só a minha opinião. / É o meu palpite.', register: 'informal', freq: 'medium', functions: ['advising', 'hedging'],
      usage_note: 'Idiomático e autodepreciativo: minimiza o próprio conselho para não pressionar. Vem depois do conselho, nunca antes.',
      examples: [
        { en: "That's just my two cents.", pt: 'Mas é só a minha opinião.' },
        { en: "Just my two cents — you know the situation better.", pt: 'É só um palpite — você conhece melhor a situação.' }
      ],
      source: 'Merriam-Webster (entrada "two cents / two cents\' worth").'
    },
    {
      id: 'LEX-relb-youknowbetter', form: 'You know the situation better than I do', type: 'chunk', ipa: '/juː ˈnəʊ ðə ˌsɪtʃuˈeɪʃn ˈbetə ðən aɪ ˈduː/',
      meaning_en: 'Acknowledge that they have information you do not.',
      meaning_pt: 'Você conhece a situação melhor do que eu.', register: 'neutral', freq: 'medium', functions: ['advising', 'hedging'],
      usage_note: 'Reconhece o limite do seu conselho — e é literalmente verdade na maioria dos casos. Fecha o conselho sem retirá-lo.',
      examples: [
        { en: 'You know the situation better than I do.', pt: 'Você conhece a situação melhor do que eu.' },
        { en: "I might be missing something — you know them better than I do.", pt: 'Posso estar deixando algo passar — você os conhece melhor que eu.' }
      ]
    },
    {
      id: 'LEX-relb-talkitthrough', form: 'talk it through', type: 'phrasal_verb', ipa: '/ˌtɔːk ɪt ˈθruː/',
      meaning_en: 'Discuss something fully to reach clarity.',
      meaning_pt: 'conversar até esclarecer / destrinchar', register: 'informal', freq: 'medium', functions: ['advising'],
      usage_note: 'Diferente de "talk about it": "through" implica ir até o fim, examinando as opções. Separável com pronome: "talk it through", nunca "talk through it".',
      examples: [
        { en: 'Do you wanna talk it through?', pt: 'Quer conversar sobre isso até esclarecer?' },
        { en: "Let's talk it through over coffee.", pt: 'Vamos destrinchar isso num café.' }
      ]
    },
    {
      id: 'LEX-relb-sleeponit', form: 'sleep on it', type: 'chunk', ipa: '/ˈsliːp ɒn ɪt/',
      meaning_en: 'Wait until tomorrow before deciding.',
      meaning_pt: 'dormir sobre o assunto / pensar melhor até amanhã', register: 'informal', freq: 'high', functions: ['advising'],
      usage_note: 'Conselho universalmente aceito e sem risco: não empurra nenhuma direção, só recomenda tempo. Ideal quando você não sabe o que aconselhar.',
      examples: [
        { en: "Why don't you sleep on it?", pt: 'Por que você não pensa melhor até amanhã?' },
        { en: "I'd sleep on it before answering.", pt: 'Eu dormiria sobre o assunto antes de responder.' }
      ],
      source: 'Cambridge Dictionary (entrada "sleep on it").'
    },
    {
      id: 'LEX-relb-goingincircles', form: 'going in circles', type: 'chunk', ipa: '/ˌɡəʊɪŋ ɪn ˈsɜːklz/',
      meaning_en: 'Thinking or discussing without making progress.',
      meaning_pt: 'dando voltas / enxugando gelo', register: 'informal', freq: 'medium', functions: ['describing_problems'],
      usage_note: 'Descreve o estado mental de quem precisa de ajuda para pensar — é frequentemente o motivo real pelo qual alguém procura você.',
      examples: [
        { en: "I'm going in circles on my own.", pt: 'Estou dando voltas sozinho.' },
        { en: "We're going in circles here.", pt: 'A gente está dando voltas aqui.' }
      ]
    }
  ],

  recycled: ['LEX-hedge-tobehonest', 'LEX-hedge-imaybemissing', 'LEX-dayb-tellmeaboutit', 'LEX-dayb-notabigdeal', 'LEX-emo-thatmakessense', 'LEX-rel2-catchup', 'LEX-prob-wanna'],

  grammar: {
    id: 'GRM-second-conditional',
    name_pt: 'Segundo condicional: o "se" hipotético que suaviza conselho',
    noticing: [
      "[[If I were you, I'd]] at least find out.",
      "[[If I were in your position, I'd]] wait.",
      "[[If it were me, I'd]] say no.",
      "[[What would you do if]] they said yes?"
    ],
    question: 'Todas usam "were" mesmo com "I" e "it". E o verbo seguinte vem com "would". Por quê?',
    rule_pt: 'O segundo condicional descreve situação **hipotética ou irreal**: `if + past simple, would + verbo base`. Você não é a outra pessoa, então a condição é irreal — e é exatamente essa irrealidade que torna o conselho suave. A peculiaridade: nesse uso hipotético, "be" vira **were** para todas as pessoas ("if I were", "if he were", "if it were"). "If I was you" é ouvido na fala coloquial, mas "were" é a forma correta e a que soa culta. Na prática, "I would" é sempre contraído para "I\'d".',
    practice: [
      { stem: "If I ___ you, I'd take the job.", answer: 'were', pt: 'Se eu fosse você, eu aceitaria o emprego.' },
      { stem: "If I were you, I ___ sleep on it.", answer: "'d", alts: ['would'], pt: 'Se eu fosse você, eu pensaria melhor até amanhã.' },
      { stem: "What ___ you do if they said no?", answer: 'would', pt: 'O que você faria se eles dissessem não?' },
      { stem: "If it ___ me, I'd ask first.", answer: 'were', alts: ['was'], pt: 'Se fosse comigo, eu perguntaria antes.' }
    ]
  },

  pronunciation: {
    focus: 'O "would" que quase desaparece — e o "h" mudo de honestly',
    tip_pt: 'Em conselho, "I would" praticamente nunca aparece por extenso: vira "I\'d" /aɪd/, uma sílaba só. "If I were you, I would take it" soa a leitura em voz alta; o real é "If I were you, I\'d take it". Repare também que em "would you", o /d/ e o /j/ se fundem: "would you" → /ˈwʊdʒə/, quase "wudja". E cuidado com "honestly": o "h" é MUDO, /ˈɒnɪstli/ — pronunciar o "h" é um marcador imediato de sotaque.',
    minimal_pairs: [
      { a: 'I would take it', b: "I'd take it", ipa_a: '/aɪ wʊd ˈteɪk ɪt/', ipa_b: '/aɪd ˈteɪk ɪt/', pt: 'livro × real' },
      { a: 'would you', b: 'wudja', ipa_a: '/wʊd juː/', ipa_b: '/ˈwʊdʒə/', pt: 'cuidadoso × fala natural' },
      { a: 'honestly (h mudo)', b: 'honestly (com h)', ipa_a: '/ˈɒnɪstli/', ipa_b: '/ˈhɒnɪstli/', pt: 'correto × sotaque forte' },
      { a: 'advice /s/', b: 'advise /z/', ipa_a: '/ədˈvaɪs/ substantivo', ipa_b: '/ədˈvaɪz/ verbo', pt: 'conselho × aconselhar' }
    ],
    sentence: "Honestly, if I were you, I'd sleep on it. But that's just my two cents — it's up to you."
  },

  l1: [
    {
      id: 'L1-advice-imperative', category: 'pragmatic',
      pt_trigger: 'Aconselhar um amigo a pedir demissão.', wrong: 'You have to quit. · Quit the job. · You must talk to your boss.',
      correct_forms: ["Have you thought about talking to your boss first?", "If I were you, I'd talk to your boss before deciding."],
      why_pt: 'Em português, o imperativo entre amigos é normal e carinhoso. Em inglês soa a ordem, e "you must" é ainda mais forte — reservado a instrução, não a conselho entre iguais.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-relb-haveyouthoughtabout', 'LEX-relb-ifiwereyou']
    },
    {
      id: 'L1-advice-was-were', category: 'grammatical',
      pt_trigger: 'Se eu fosse você…', wrong: 'If I was you, I would… · If I am you, I…',
      correct_forms: ["If I were you, I'd…"],
      why_pt: 'O português tem imperfeito do subjuntivo ("se eu fosse"), e o reflexo é traduzir por "was". No segundo condicional inglês, "be" vira "were" para todas as pessoas — é a forma fixa dessa expressão.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-relb-ifiwereyou']
    },
    {
      id: 'L1-advice-advice-plural', category: 'grammatical',
      pt_trigger: 'Preciso de alguns conselhos.', wrong: 'I need some advices. · Can you give me an advice?',
      correct_forms: ['I need some advice.', 'Can you give me some advice?', 'Can I ask your advice?'],
      why_pt: '"Advice" é incontável em inglês: não tem plural nem artigo "an". Para contar, use "a piece of advice". Erro extremamente comum e muito perceptível.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-relb-adviceorvent']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas soa como ORDEM, não conselho?', options: ['You must quit', 'Have you thought about quitting?', "If I were you, I'd quit", "Honestly, I'd quit"], answer: 'You must quit', why: '"Must" é obrigação. As outras três oferecem a ideia sem impor.' },
    { prompt: 'Qual devolve a decisão para a outra pessoa?', options: ["It's up to you", 'Have you thought about it?', "If I were you, I'd go", 'Do you want advice?'], answer: "It's up to you", why: 'É a frase de fechamento que tira o peso do conselho. As outras sugerem ou perguntam.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Uma amiga começa a contar um problema. Antes de aconselhar, verifique o que ela quer.', must_use: 'LEX-relb-adviceorvent', models: ['Do you want advice, or do you just need to vent?', 'Do you wanna talk it through, or just vent?'] },
    { scaffold: 'high', situation_pt: 'Sugira que ela converse com o chefe — como pergunta, não como ordem.', must_use: 'LEX-relb-haveyouthoughtabout', models: ['Have you thought about talking to your manager first?', 'Have you thought about asking for more time?'] },
    { scaffold: 'mid', situation_pt: 'Dê sua opinião pessoal usando a forma hipotética.', must_use: 'LEX-relb-ifiwereyou', models: ["If I were you, I'd find out before saying no.", "Honestly, if I were you, I'd sleep on it."] },
    { scaffold: 'mid', situation_pt: 'Feche o conselho devolvendo a decisão e reconhecendo seu limite.', must_use: 'LEX-relb-mytwocents', models: ["But that's just my two cents — you know the situation better than I do.", "That's just my two cents. It's up to you, obviously."] },
    { scaffold: 'low', situation_pt: 'Escreva a conversa completa: checar o que a pessoa quer, sugerir como pergunta, dar sua opinião hipotética e devolver a decisão.', must_use: 'LEX-relb-itsuptoyou', models: ["Do you want advice, or do you just need to vent? — Advice. — Okay. Have you thought about asking if you could start remote? If I were you, I'd at least find out before saying no. But that's just my two cents, and it's up to you — you know the situation better than I do.", "Do you wanna talk it through? — Please. — Have you thought about waiting a week before answering? Honestly, I'd sleep on it. Either way it's up to you — I might be missing something."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Do you wanna talk it through, or do you just need to vent? Okay. Have you thought about asking if they'd let you start remote? If I were you, I'd at least find out before saying no. But that's just my two cents — you know the situation better than I do. Whatever you decide, it's not a wrong answer.",
    translation_pt: 'Quer conversar sobre isso ou só precisa desabafar? Certo. Você já pensou em perguntar se eles deixariam você começar remoto? Se eu fosse você, eu pelo menos descobriria antes de dizer não. Mas é só a minha opinião — você conhece a situação melhor do que eu. Seja o que decidir, não é uma resposta errada.',
    tips_pt: 'Repare no ritmo: a pergunta sobe, o conselho desce, o fechamento desce ainda mais e desacelera. Essa curva é o que faz o conselho soar generoso em vez de insistente — e ela some se você falar tudo no mesmo tom.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Um amigo te escreve dizendo que recebeu uma proposta de emprego melhor, mas teria que mudar de cidade e deixar a família longe. Responda em 110 palavras usando os quatro movimentos: checar o que ele quer, sugerir como pergunta, dar sua opinião com "if I were you" e devolver a decisão.',
    prompt_en: 'Reply in 110 words to a friend deciding whether to take a job in another city.',
    goal: 'Um conselho que ajude sem pressionar, e que preserve a amizade se ele decidir o contrário.',
    min_length: 110,
    required_items: ['LEX-relb-haveyouthoughtabout', 'LEX-relb-ifiwereyou', 'LEX-relb-itsuptoyou'],
    model_answers: [
      "First — do you want advice, or do you just need to vent? I'll assume advice, but tell me if not. Have you thought about asking whether they'd let you start remote, or delay the move a few months? It might not be all or nothing the way it feels right now. If I were you, I'd at least find out before turning it down, because you've wanted something like this for a while. That said, only you know how much being close to your family matters day to day. It's up to you, and honestly there's no wrong answer here. Whatever you pick, I'm around to talk it through.",
      "Okay, first of all — do you want advice or do you just need to vent? Either is fine. If you do want my take: have you thought about visiting the city for a week before deciding? It's hard to judge from here. If I were you, I'd also ask them directly about relocation support — a lot of companies offer it and never mention it. But that's just my two cents. You know your situation far better than I do, and it's completely up to you. Sleep on it, and let's talk this weekend if that helps."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: advice and decisions', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1–B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores discordam e sugerem entre si o tempo todo, sempre de forma indireta. É o registro deste módulo em uso natural, com transcrição para conferir.'
    },
    {
      title: 'Ted Lasso — o técnico dando conselho sem dar ordem', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Ted_Lasso',
      level: 'B1', duration: '30 min', accent: 'AmE', transcript: false,
      why_pt: 'A série inteira gira em torno de um personagem que aconselha perguntando em vez de mandar. Se existisse um manual audiovisual para este módulo, seria este. Legendas em inglês.'
    },
    {
      title: 'The Good Place — personagens decidindo o que é certo fazer', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Good_Place',
      level: 'B1–B2', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Discussões constantes sobre a decisão certa, com muito hedging e conselho mútuo, em ritmo de fala acessível.'
    },
    {
      title: 'TED Talks — palestras sobre tomada de decisão', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://www.ted.com/topics/decision-making',
      level: 'B1–B2', duration: '12 min', accent: 'variado', transcript: true,
      why_pt: 'Falante único, áudio limpo e transcrição oficial exata — o padrão-ouro para shadowing a partir de B1. Palestrantes usam condicional e hedging constantemente.'
    }
  ]
});
