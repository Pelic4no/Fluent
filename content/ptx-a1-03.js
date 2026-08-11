/* PTX-A1-03 · False Friends Level 1: pretend, push, actually (A1) — categoria PTX, espinha dorsal */
Content.register({
  id: 'PTX-A1-03',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can avoid the ten false friends that change my meaning completely.', pt: 'Consigo evitar os dez falsos cognatos que mudam completamente o meu sentido.', skill: 'speaking_production' },
    { en: 'I can say what I actually meant when I notice I used the wrong word.', pt: 'Consigo dizer o que eu queria dizer quando percebo que usei a palavra errada.', skill: 'speaking_interaction' },
    { en: 'I can recognise a false friend before it leaves my mouth.', pt: 'Consigo reconhecer um falso cognato antes de ele sair da minha boca.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Você quer dizer "Eu pretendo viajar em julho". Como começaria em inglês?',
    prompt_en: 'How do you say "Eu pretendo viajar" in English?',
    options: ['I pretend to travel', 'I intend to travel', 'I plan to travel', 'Não tenho certeza']
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Colleague', text: 'So what are your plans for the summer?' },
      { speaker: 'You', text: 'I pretend to travel to Portugal.', me: true },
      { speaker: 'Colleague', text: 'You... pretend to travel? Like, you tell people you went but you did not?' },
      { speaker: 'You', text: 'No, no — sorry. I mean I plan to travel. I intend to go in July.', me: true },
      { speaker: 'Colleague', text: 'Ah, got it. "Pretend" means to act like something is true when it is not.' },
      { speaker: 'You', text: "That's a bad one. What else do I get wrong?", me: true },
      { speaker: 'Colleague', text: 'Well, yesterday you said the door said "push" and you pulled it.' },
      { speaker: 'You', text: "Right — in Portuguese 'puxe' means pull. It looks identical.", me: true },
      { speaker: 'Colleague', text: 'Exactly the same letters, opposite instruction. Cruel.' },
      { speaker: 'You', text: 'Actually, that explains a lot about that door.', me: true },
      { speaker: 'Colleague', text: 'And there you used "actually" perfectly. It means "in fact", not "currently".' }
    ]
  },

  text: {
    genre: 'article', title: 'The words that betray you quietly', coverage: 95,
    body: [
      'Most vocabulary mistakes announce themselves. You use a word you are unsure about, the listener frowns, and you both work it out. False friends are different: you use them with total confidence, because they look exactly like a Portuguese word you have known since childhood. Nobody frowns. The conversation continues. And you have said something you did not mean.',
      'The worst offender is [[pretend]]. In Portuguese, "pretender" means to intend. In English, "pretend" means to act as if something false were true. "I pretend to travel in July" tells your colleague you are planning to lie about a trip. What you wanted was [[intend]] or, more naturally, "I plan to".',
      'Then there is the door. English [[push]] means empurrar; Portuguese "puxe" means pull. Same letters, opposite instruction, on doors in every airport in the world.',
      'Some are subtler. [[Actually]] does not mean "atualmente" — it means "in fact", and it usually corrects something. If you want "atualmente", the word is "currently" or "these days". [[Eventually]] does not mean "eventualmente"; it means "in the end, after a long time". For "eventualmente" you want "occasionally".',
      'Others quietly change register. [[Realise]] means to become aware of something, not "realizar" in the sense of carrying out — for that you want "carry out" or "do". And [[assist]] means to help, not "assistir" in the sense of watching — that is "watch" or "attend".',
      'The pattern is worth naming: these are not gaps in your English. They are places where your Portuguese is {{confident}} and wrong at the same time. That combination is exactly what makes them survive for years without correction.'
    ],
    glossary: [
      { word: 'confident', en: 'sure that you are right', pt: 'confiante, seguro' }
    ],
    translation_pt: 'A maioria dos erros de vocabulário se anuncia. Você usa uma palavra da qual não tem certeza, o ouvinte franze a testa, e vocês dois resolvem juntos. Falsos cognatos são diferentes: você os usa com total confiança, porque eles se parecem exatamente com uma palavra portuguesa que você conhece desde criança. Ninguém franze a testa. A conversa continua. E você disse algo que não queria dizer. O pior de todos é "pretend". Em português, "pretender" significa ter a intenção. Em inglês, "pretend" significa fingir que algo falso é verdade. "I pretend to travel in July" diz ao seu colega que você está planejando mentir sobre uma viagem. O que você queria era "intend" ou, mais naturalmente, "I plan to". Depois tem a porta. O "push" inglês significa empurrar; o "puxe" português significa o contrário. As mesmas letras, instrução oposta, em portas de todos os aeroportos do mundo. Alguns são mais sutis. "Actually" não significa "atualmente" — significa "na verdade", e geralmente corrige algo. Se você quer "atualmente", a palavra é "currently" ou "these days". "Eventually" não significa "eventualmente"; significa "no fim, depois de muito tempo". Para "eventualmente" você quer "occasionally". Outros mudam o registro em silêncio. "Realise" significa dar-se conta de algo, não "realizar" no sentido de executar — para isso você quer "carry out" ou "do". E "assist" significa ajudar, não "assistir" no sentido de ver — isso é "watch" ou "attend". Vale nomear o padrão: estes não são buracos no seu inglês. São lugares onde o seu português está confiante e errado ao mesmo tempo. Essa combinação é exatamente o que faz com que sobrevivam anos sem correção.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer say false friends are more dangerous than other mistakes?',
      options: [
        { text: 'Because they are harder to spell.', correct: false },
        { text: 'Because you use them confidently and nobody corrects you.', correct: true, feedback: 'Isso: a confiança é o que impede a correção, e sem correção o erro fica.' },
        { text: 'Because they only appear in formal English.', correct: false }
      ], answer: 'Because you use them confidently and nobody corrects you.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "I pretend to travel in July" actually tell an English speaker?',
      options: [
        { text: 'That you plan to travel in July.', correct: false },
        { text: 'That you will act as if you travelled, falsely.', correct: true },
        { text: 'That you might travel in July.', correct: false }
      ], answer: 'That you will act as if you travelled, falsely.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which word should you use for the Portuguese "atualmente"?',
      options: [
        { text: 'actually', correct: false },
        { text: 'currently', correct: true },
        { text: 'eventually', correct: false }
      ], answer: 'currently', evidence: 'the word is "currently" or "these days"'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say your Portuguese is "confident and wrong at the same time"?',
      options: [
        { text: 'Because Portuguese speakers speak too fast.', correct: false },
        { text: 'Because the familiar look of the word removes any doubt that would trigger checking.', correct: true },
        { text: 'Because Portuguese has no equivalent words.', correct: false }
      ], answer: 'Because the familiar look of the word removes any doubt that would trigger checking.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer treats false friends as evidence that the learner has weak English.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'these are not gaps in your English'
    }
  ],

  items: [
    {
      id: 'LEX-ptx3-intendto', form: 'I intend to', type: 'chunk', pattern: 'I intend to + [VERBO]',
      ipa: '/aɪ ɪnˈtend tuː/',
      meaning_en: 'Say what you are planning to do.', meaning_pt: 'Eu pretendo…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Esta é a tradução de "pretender". Na conversa do dia a dia, "I plan to" é ainda mais comum; "I intend to" soa um pouco mais formal ou mais firme.',
      common_errors: ['I pretend to travel', 'I pretend travelling'],
      examples: [
        { en: 'I intend to go in July.', pt: 'Eu pretendo ir em julho.' },
        { en: 'I intend to finish it this week.', pt: 'Pretendo terminar isso esta semana.' }
      ],
      cloze: 'intend to'
    },
    {
      id: 'LEX-ptx3-pretend', form: 'pretend', type: 'single_word', ipa: '/prɪˈtend/',
      meaning_en: 'Act as if something false were true.', meaning_pt: 'fingir',
      register: 'neutral', freq: 'high',
      usage_note: 'NÃO é "pretender". É fingir. "Stop pretending" = pare de fingir. É o falso cognato mais caro do português, porque muda a frase de um plano para uma mentira.',
      common_errors: ['pretend = pretender'],
      examples: [
        { en: "Don't pretend you didn't hear me.", pt: 'Não finja que não me ouviu.' },
        { en: 'She pretended to be asleep.', pt: 'Ela fingiu estar dormindo.' }
      ]
    },
    {
      id: 'LEX-ptx3-push', form: 'push', type: 'single_word', ipa: '/pʊʃ/',
      meaning_en: 'Move something away from you.', meaning_pt: 'empurrar',
      register: 'neutral', freq: 'high',
      usage_note: 'A porta que diz PUSH se empurra. "Puxe" em português é o oposto — e é "pull" /pʊl/ em inglês. As duas palavras inglesas começam com "pu", o que piora tudo.',
      common_errors: ['push = puxar'],
      examples: [
        { en: 'Push the door, don\'t pull it.', pt: 'Empurre a porta, não puxe.' },
        { en: 'Could you push that button?', pt: 'Você poderia apertar aquele botão?' }
      ]
    },
    {
      id: 'LEX-ptx3-actually', form: 'actually', type: 'discourse_marker', ipa: '/ˈæktʃuəli/',
      meaning_en: 'In fact — often correcting or adding surprising information.', meaning_pt: 'na verdade',
      register: 'informal', freq: 'high', functions: ['correcting'],
      usage_note: 'NÃO é "atualmente". Serve para corrigir com suavidade: "Actually, it\'s on Tuesday." Para "atualmente", use "currently" ou "these days".',
      common_errors: ['actually = atualmente'],
      examples: [
        { en: "Actually, that explains a lot.", pt: 'Na verdade, isso explica muita coisa.' },
        { en: "Actually, I think it's closed today.", pt: 'Na verdade, acho que está fechado hoje.' }
      ]
    },
    {
      id: 'LEX-ptx3-currently', form: 'currently', type: 'single_word', ipa: '/ˈkʌrəntli/',
      meaning_en: 'At the present time.', meaning_pt: 'atualmente',
      register: 'neutral', freq: 'high',
      usage_note: 'Esta é a tradução real de "atualmente". Alternativas mais informais: "right now", "these days", "at the moment".',
      common_errors: ['actually para dizer atualmente'],
      examples: [
        { en: "I'm currently working on a new project.", pt: 'Atualmente estou trabalhando num projeto novo.' },
        { en: 'She currently lives in Lisbon.', pt: 'Ela atualmente mora em Lisboa.' }
      ]
    },
    {
      id: 'LEX-ptx3-eventually', form: 'eventually', type: 'single_word', ipa: '/ɪˈventʃuəli/',
      meaning_en: 'In the end, after a long time.', meaning_pt: 'no fim, por fim',
      register: 'neutral', freq: 'high',
      usage_note: 'NÃO é "eventualmente". Marca o fim de um processo demorado: "It eventually worked." Para "eventualmente" (de vez em quando), use "occasionally" ou "sometimes".',
      common_errors: ['eventually = eventualmente'],
      examples: [
        { en: 'It eventually worked, after three tries.', pt: 'No fim funcionou, depois de três tentativas.' },
        { en: 'He eventually agreed.', pt: 'Ele acabou concordando.' }
      ]
    },
    {
      id: 'LEX-ptx3-realise', form: 'realise', type: 'single_word', ipa: '/ˈrɪəlaɪz/',
      meaning_en: 'Become aware of something.', meaning_pt: 'perceber, dar-se conta',
      register: 'neutral', freq: 'high',
      usage_note: 'NÃO é "realizar" no sentido de executar. É perceber. Para "realizar um projeto", use "carry out" ou simplesmente "do". Grafia americana: "realize".',
      common_errors: ['realise a project'],
      examples: [
        { en: "I didn't realise it was so late.", pt: 'Não percebi que era tão tarde.' },
        { en: 'She realised she had forgotten her keys.', pt: 'Ela percebeu que tinha esquecido as chaves.' }
      ],
      accept: ['realize']
    },
    {
      id: 'LEX-ptx3-attend', form: 'attend', type: 'single_word', ipa: '/əˈtend/',
      meaning_en: 'Go to an event, class or meeting.', meaning_pt: 'comparecer, frequentar',
      register: 'neutral', freq: 'high',
      usage_note: 'NÃO é "atender" (telefone, cliente). E "assistir a uma aula" é "attend a class"; "assistir TV" é "watch TV". Já "assist" em inglês significa ajudar.',
      common_errors: ['assist a class', 'attend the phone'],
      examples: [
        { en: 'I have to attend a meeting at three.', pt: 'Tenho que comparecer a uma reunião às três.' },
        { en: 'How many people attended?', pt: 'Quantas pessoas compareceram?' }
      ]
    },
    {
      id: 'LEX-ptx3-imeant', form: 'I mean', type: 'chunk', ipa: '/aɪ ˈmiːn/',
      meaning_en: 'Correct or clarify what you just said.', meaning_pt: 'Quer dizer… / Eu quis dizer…',
      register: 'informal', freq: 'high', functions: ['repairing'],
      usage_note: 'A ferramenta de reparo mais importante da conversa. Assim que perceber que usou a palavra errada, "Sorry, I mean…" resolve sem constrangimento.',
      common_errors: ['I want to say', 'I want to mean'],
      examples: [
        { en: 'No, no — sorry. I mean I plan to travel.', pt: 'Não, não — desculpa. Quer dizer, eu pretendo viajar.' },
        { en: "I mean the other one, not this one.", pt: 'Quer dizer o outro, não esse.' }
      ]
    },
    {
      id: 'LEX-ptx3-whatsthewordfor', form: "What's the word for", type: 'chunk',
      pattern: "What's the word for + [IDEIA]?",
      ipa: '/wɒts ðə ˈwɜːd fɔː/',
      meaning_en: 'Ask for the right English word.', meaning_pt: 'Qual é a palavra para…?',
      register: 'neutral', freq: 'high', functions: ['clarifying'],
      usage_note: 'A saída limpa quando você desconfia de um falso cognato: descreva a ideia e peça a palavra, em vez de arriscar o cognato.',
      examples: [
        { en: "What's the word for when you plan something?", pt: 'Qual é a palavra para quando você planeja algo?' },
        { en: "What's the word for this in English?", pt: 'Qual é a palavra para isso em inglês?' }
      ],
      cloze: 'the word for'
    }
  ],

  recycled: ['LEX-fun-whatdoesmean', 'LEX-fun-howdoyousay', 'LEX-fun-isee', 'LEX-pol-imsorry', 'LEX-ptx2-itsreallygood'],

  grammar: {
    id: 'GRM-intend-plan-to',
    name_pt: 'Falar de planos: intend to, plan to, going to',
    noticing: [
      'I [[intend to]] go in July.',
      'I [[plan to]] travel to Portugal.',
      "I'm [[going to]] finish it this week.",
      'Sorry, [[I mean]] I plan to travel.'
    ],
    question: 'Nas três primeiras frases, o que vem depois de "intend", "plan" e "going"? E o verbo que vem depois disso muda de forma?',
    rule_pt: 'Para falar de intenção, use "intend to", "plan to" ou "be going to", sempre seguidos do verbo na forma base: I intend to go, I plan to travel, I\'m going to finish. Nenhum deles aceita verbo em -ing logo depois. "Going to" é o mais comum na fala e serve para planos já decididos; "plan to" é neutro; "intend to" soa um pouco mais formal ou mais determinado. Nunca use "pretend to" para isso: em inglês significa fingir, e a frase muda de um plano para uma mentira.',
    practice: [
      { stem: 'I ___ to travel in July. (pretender)', answer: 'intend', alts: ['plan'], pt: 'Eu pretendo viajar em julho.' },
      { stem: "I'm ___ to finish it tonight.", answer: 'going', pt: 'Vou terminar isso hoje à noite.' },
      { stem: '___, I think it\'s on Tuesday. (na verdade)', answer: 'Actually', pt: 'Na verdade, acho que é na terça.' },
      { stem: "I'm ___ working on a new project. (atualmente)", answer: 'currently', pt: 'Atualmente estou trabalhando num projeto novo.' },
      { stem: "I didn't ___ it was so late. (perceber)", answer: 'realise', alts: ['realize'], pt: 'Não percebi que era tão tarde.' }
    ]
  },

  pronunciation: {
    focus: 'O acento dos falsos cognatos, que também não bate com o português',
    tip_pt: 'Estes cognatos enganam duas vezes: no sentido e no ritmo. "actually" tem quatro sílabas escritas mas sai em três, com batida na primeira: ACK-chu-lee. "eventually" bate na segunda: e-VEN-chu-lee. "currently" bate na primeira: CUR-rent-lee. E "pretend" bate na segunda: pre-TEND — nunca PRE-tend.',
    minimal_pairs: [
      { a: 'ACK-chu-lee', b: 'a-tu-al-MEN-te', ipa_a: '/ˈæktʃuəli/', ipa_b: 'ritmo do português ✗', pt: 'batida na primeira, e encolhe' },
      { a: 'pre-TEND', b: 'PRE-tend', ipa_a: '/prɪˈtend/', ipa_b: '✗', pt: 'batida na segunda sílaba' },
      { a: 'push', b: 'pull', ipa_a: '/pʊʃ/', ipa_b: '/pʊl/', pt: 'empurrar × puxar — só o último som muda' }
    ],
    sentence: "Actually, I intend to go in July — I'm currently saving for it."
  },

  l1: [
    {
      id: 'L1-pretend-pretender', category: 'false_friend',
      pt_trigger: 'Eu pretendo viajar em julho.', wrong: 'I pretend to travel in July.',
      correct_forms: ['I intend to travel in July.', 'I plan to travel in July.', "I'm going to travel in July."],
      why_pt: '"Pretend" em inglês é fingir. A frase deixa de anunciar um plano e passa a anunciar uma mentira — e o ouvinte entende exatamente isso, sem pedir esclarecimento.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx3-intendto', 'LEX-ptx3-pretend']
    },
    {
      id: 'L1-push-puxe', category: 'false_friend',
      pt_trigger: 'A porta diz PUSH, então eu puxo.', wrong: 'push = puxar',
      correct_forms: ['push = empurrar', 'pull = puxar'],
      why_pt: '"Push" e "puxe" têm quase as mesmas letras e instruções opostas. É o falso cognato mais fisicamente óbvio que existe, e mesmo assim persiste porque ninguém corrige uma porta.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx3-push']
    },
    {
      id: 'L1-actually-atualmente', category: 'false_friend',
      pt_trigger: 'Atualmente eu trabalho em São Paulo.', wrong: 'Actually I work in São Paulo.',
      correct_forms: ['Currently I work in São Paulo.', "I'm currently working in São Paulo.", 'These days I work in São Paulo.'],
      why_pt: '"Actually" significa "na verdade" e carrega um tom de correção. Usado no lugar de "atualmente", faz o ouvinte procurar o que está sendo corrigido e não achar nada.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx3-actually', 'LEX-ptx3-currently']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO significa "pretender"?', options: ['intend to', 'plan to', 'be going to', 'pretend to'], answer: 'pretend to', why: '"Pretend to" significa fingir — é justamente a armadilha deste módulo.' },
    { prompt: 'Qual é a tradução de "atualmente"?', options: ['currently', 'these days', 'at the moment', 'actually'], answer: 'actually', why: '"Actually" significa "na verdade". As outras três servem para "atualmente".' },
    { prompt: 'Qual NÃO é um falso cognato tratado no texto?', options: ['pretend', 'push', 'eventually', 'important'], answer: 'important', why: '"Important" significa exatamente "importante" — é um cognato verdadeiro, sem armadilha.' }
  ],

  sorting: {
    title: 'A palavra significa o que parece?',
    bins: [
      { key: 'trap', label: 'Falso cognato (cuidado)' },
      { key: 'safe', label: 'A tradução certa' }
    ],
    tokens: [
      { text: 'pretend (≠ pretender)', bin: 'trap', lexId: 'LEX-ptx3-pretend' },
      { text: 'actually (≠ atualmente)', bin: 'trap', lexId: 'LEX-ptx3-actually' },
      { text: 'eventually (≠ eventualmente)', bin: 'trap', lexId: 'LEX-ptx3-eventually' },
      { text: 'realise (≠ realizar)', bin: 'trap', lexId: 'LEX-ptx3-realise' },
      { text: 'intend to = pretender', bin: 'safe', lexId: 'LEX-ptx3-intendto' },
      { text: 'currently = atualmente', bin: 'safe', lexId: 'LEX-ptx3-currently' },
      { text: 'attend = comparecer', bin: 'safe', lexId: 'LEX-ptx3-attend' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um colega pergunta seus planos para julho. Diga que você pretende viajar.', must_use: 'LEX-ptx3-intendto', models: ['I intend to travel in July.', 'I intend to go to Portugal in July.'] },
    { scaffold: 'high', situation_pt: 'Diga onde você trabalha neste momento da sua vida.', must_use: 'LEX-ptx3-currently', models: ["I'm currently working in São Paulo.", 'I currently work for a small company.'] },
    { scaffold: 'mid', situation_pt: 'Você acabou de dizer "I pretend to travel" e percebeu o erro. Conserte na hora.', must_use: 'LEX-ptx3-imeant', models: ['Sorry — I mean I plan to travel.', "No, I mean I intend to travel. Wrong word."] },
    { scaffold: 'mid', situation_pt: 'Corrija com suavidade alguém que disse que a reunião é na segunda, mas é na terça.', must_use: 'LEX-ptx3-actually', models: ["Actually, I think it's on Tuesday.", "Actually, it was moved to Tuesday."] },
    { scaffold: 'low', situation_pt: 'Você não sabe a palavra inglesa para "adiar" e não quer arriscar um cognato. Peça a palavra descrevendo a ideia.', must_use: 'LEX-ptx3-whatsthewordfor', models: ["What's the word for moving a meeting to a later date?", "What's the word for when you move something to next week?"] },
    { scaffold: 'low', situation_pt: 'Conte que você tentou resolver um problema várias vezes e no fim conseguiu.', must_use: 'LEX-ptx3-eventually', models: ['I tried three times and it eventually worked.', 'It took a while, but eventually I fixed it.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Sorry — I mean I intend to travel in July, not pretend. I'm currently saving for it. Actually, I booked the flight last week. It took three tries, but eventually the website worked. What's the word for that feeling?",
    translation_pt: 'Desculpa — quer dizer, eu pretendo viajar em julho, não fingir. Atualmente estou economizando para isso. Na verdade, comprei a passagem semana passada. Levou três tentativas, mas no fim o site funcionou. Qual é a palavra para esse sentimento?',
    tips_pt: 'Repare que "actually", "currently" e "eventually" aparecem os três aqui, no sentido inglês. Repita até que o sentido inglês venha antes do português — o objetivo é que "actually" pare de acionar "atualmente" na sua cabeça.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem a um colega estrangeiro contando: o que você pretende fazer nos próximos meses, o que você faz atualmente, e uma coisa que demorou mas no fim deu certo. Use pelo menos quatro palavras deste módulo no sentido inglês.',
    prompt_en: 'Write to a colleague about your plans, your current work, and something that eventually worked out.',
    goal: 'Escrever o texto inteiro sem cair em nenhum falso cognato.',
    min_length: 60,
    required_items: ['LEX-ptx3-intendto', 'LEX-ptx3-currently', 'LEX-ptx3-eventually', 'LEX-ptx3-actually'],
    model_answers: [
      "Hi Sam — quick update. I'm currently working on the new dashboard, and I intend to finish it before the end of the month. Actually, it's going better than I expected. The API kept failing last week, but I tried a few different approaches and eventually it worked. After that I plan to take two weeks off — I intend to travel to Portugal in July if the flights stay cheap. Let me know if you need anything before then."
    ]
  },

  resources: [
    {
      title: 'Cambridge Dictionary — confira qualquer cognato suspeito', provider: 'wikipedia', media: 'audio', role: 'listening',
      url: 'https://dictionary.cambridge.org/',
      level: 'A1–C1', duration: '2 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'O hábito que este módulo quer instalar: sempre que uma palavra inglesa parecer familiar demais, confira o verbete antes de usar. Dois minutos evitam um erro de anos.'
    },
    {
      title: 'BBC Learning English — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios de três minutos sobre uma expressão por vez, com transcrição — bom para ver "actually" e "eventually" no uso real e frequente.'
    },
    {
      title: 'VOA Learning English — Words and Their Stories', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1583',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor só, ritmo pausado e transcrição exata, com foco em sentido de palavras — as condições do shadowing num tema que reforça o do módulo.'
    }
  ]
});
