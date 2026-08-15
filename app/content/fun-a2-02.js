/* FUN-A2-02 · Apologizing Properly (A2) — categoria FUN, espinha dorsal
   É pré-requisito de REL-A2-03, que já estava escrito e dependia deste. */
Content.register({
  id: 'FUN-A2-02',
  minutes: 15, difficulty: 3,

  objectives: [
    { en: 'I can match the size of my apology to the size of the problem.', pt: 'Consigo ajustar o tamanho do pedido de desculpa ao tamanho do problema.', skill: 'speaking_interaction' },
    { en: 'I can apologize at work without sounding weak or dramatic.', pt: 'Consigo me desculpar no trabalho sem soar frágil nem dramático.', skill: 'writing' },
    { en: 'I can accept an apology so the other person can move on.', pt: 'Consigo aceitar um pedido de desculpa para a outra pessoa seguir em frente.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você errou num relatório importante do trabalho. Qual seria seu primeiro instinto em inglês?',
    prompt_en: 'You made a mistake in an important work report. What would you say first?',
    options: ['"Sorry!"', '"I\'m so so sorry"', 'Explicar o motivo primeiro', 'Não sei o que dizer']
  },

  audio: {
    accent: 'AmE', wpm: 130,
    lines: [
      { speaker: 'Manager', text: 'The client noticed the figures in section three were from last quarter.' },
      { speaker: 'You', text: "I'm really sorry about that. That was my mistake.", me: true },
      { speaker: 'Manager', text: 'What happened?' },
      { speaker: 'You', text: "I pulled the file before the update went through. I should have checked the date.", me: true },
      { speaker: 'Manager', text: 'Okay. It happens.' },
      { speaker: 'You', text: "I've already sent the corrected version, and I'll make sure it doesn't happen again.", me: true },
      { speaker: 'Manager', text: 'Good. Honestly, thanks for owning it — that makes it easier.' },
      { speaker: 'You', text: 'Of course. Sorry to have caused the extra work.', me: true },
      { speaker: 'Manager', text: "Don't worry about it. Just flag it earlier next time if you spot something." },
      { speaker: 'You', text: "Will do. Thanks for being decent about it.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Sorry is not one word, it is a scale', coverage: 95,
    body: [
      'Portuguese has "desculpa" doing an enormous amount of work — from bumping someone on the bus to genuinely hurting a friend. English splits that range across several expressions, and using the wrong size is worse than saying nothing.',
      'At the small end sits "[[Sorry]]" on its own, or "Sorry about that". Bumped elbow, two minutes late, wrong attachment. Say more than that and you make a small thing strange.',
      'The middle is where work lives: "[[I\'m really sorry about]] the delay." This is the register for a mistake that cost someone time or money but did not break anything permanent. Crucially, it is followed by the part learners skip.',
      'That part is ownership. "[[That was my mistake]]" is the sentence that separates an adult apology from a child\'s. English speakers, especially at work, listen for it. Without it, "sorry" sounds like you regret that the situation exists rather than that you caused it.',
      'Then a repair: "[[I should have]] checked the date" names what you would do differently, and "[[It won\'t happen again]]" — or the softer "[[I\'ll make sure it doesn\'t happen again]]" — closes the loop. An apology with no repair leaves the other person still holding the problem.',
      'One warning about the top of the scale. "I\'m so, so sorry" and repeated apologising are reserved for genuinely serious harm. Used for a late email, they make the listener uncomfortable and, oddly, less forgiving — over-apologising reads as anxiety rather than responsibility.',
      'And receiving matters as much as giving. "[[It happens]]" and "[[Don\'t worry about it]]" release the other person. Saying nothing, or only "okay", leaves them apologising again — which is exactly the {{loop}} a good response is supposed to end.'
    ],
    glossary: [
      { word: 'loop', en: 'a cycle that repeats without ending', pt: 'ciclo, looping' }
    ],
    translation_pt: 'O português tem "desculpa" fazendo um trabalho enorme — de esbarrar em alguém no ônibus a machucar de verdade um amigo. O inglês divide essa faixa entre várias expressões, e usar o tamanho errado é pior do que não dizer nada. Na ponta pequena fica "Sorry" sozinho, ou "Sorry about that". Cotovelada, dois minutos de atraso, anexo errado. Diga mais que isso e você torna estranha uma coisa pequena. O meio é onde vive o trabalho: "I\'m really sorry about the delay". Este é o registro para um erro que custou tempo ou dinheiro a alguém mas não quebrou nada permanente. E, crucialmente, ele é seguido da parte que os aprendizes pulam. Essa parte é a assunção. "That was my mistake" é a frase que separa uma desculpa adulta da de uma criança. Falantes de inglês, principalmente no trabalho, escutam esperando por ela. Sem ela, "sorry" soa como se você lamentasse que a situação exista, e não que você a causou. Depois, um reparo: "I should have checked the date" nomeia o que você faria diferente, e "It won\'t happen again" — ou o mais suave "I\'ll make sure it doesn\'t happen again" — fecha o ciclo. Uma desculpa sem reparo deixa a outra pessoa ainda segurando o problema. Um aviso sobre o topo da escala. "I\'m so, so sorry" e o pedido repetido são reservados para dano genuinamente sério. Usados para um e-mail atrasado, deixam quem ouve desconfortável e, curiosamente, menos disposto a perdoar — desculpar-se demais é lido como ansiedade, não como responsabilidade. E receber importa tanto quanto oferecer. "It happens" e "Don\'t worry about it" liberam a outra pessoa. Não dizer nada, ou só "okay", a deixa se desculpando de novo — que é exatamente o ciclo que uma boa resposta deveria encerrar.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the central idea about "sorry" in English?',
      options: [
        { text: 'It should be avoided at work.', correct: false },
        { text: 'It is a scale, and the size must match the problem.', correct: true, feedback: 'Isso: usar o tamanho errado é pior que não dizer nada.' },
        { text: 'It always requires a long explanation.', correct: false }
      ], answer: 'It is a scale, and the size must match the problem.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which sentence does the writer call the mark of an adult apology?',
      options: [
        { text: '"That was my mistake."', correct: true },
        { text: '"I\'m so, so sorry."', correct: false },
        { text: '"It happens."', correct: false }
      ], answer: '"That was my mistake."', evidence: 'separates an adult apology from a child\'s'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What happens if you over-apologise for something small?',
      options: [
        { text: 'It reads as anxiety rather than responsibility.', correct: true },
        { text: 'It makes the listener more forgiving.', correct: false },
        { text: 'It is considered very polite.', correct: false }
      ], answer: 'It reads as anxiety rather than responsibility.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does an apology need a repair?',
      options: [
        { text: 'Because it is grammatically required.', correct: false },
        { text: 'Because without it the other person is still holding the problem.', correct: true },
        { text: 'Because it makes the apology longer.', correct: false }
      ], answer: 'Because without it the other person is still holding the problem.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks responding with only "okay" is enough when someone apologises.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'leaves them apologising again'
    }
  ],

  items: [
    {
      id: 'LEX-fun6-imreallysorryabout', form: "I'm really sorry about", type: 'chunk',
      pattern: "I'm really sorry about + [O PROBLEMA]",
      ipa: '/aɪm ˈrɪəli ˈsɒri əˈbaʊt/',
      meaning_en: 'Apologize for something that cost someone time or trouble.', meaning_pt: 'Sinto muito por…',
      register: 'neutral', freq: 'high', functions: ['apologising'],
      usage_note: 'O registro do trabalho: sério sem ser dramático. Depois de "about" vem substantivo ou -ing: "sorry about the delay", "sorry about being late".',
      common_errors: ["I'm really sorry for the delay (aceito, mas 'about' é mais natural aqui)", 'I have sorry'],
      examples: [
        { en: "I'm really sorry about that. That was my mistake.", pt: 'Sinto muito por isso. O erro foi meu.' },
        { en: "I'm really sorry about the delay.", pt: 'Sinto muito pelo atraso.' }
      ],
      cloze: 'really sorry about'
    },
    {
      id: 'LEX-fun6-thatwasmymistake', form: 'That was my mistake', type: 'chunk',
      ipa: '/ðæt wəz maɪ mɪˈsteɪk/',
      meaning_en: 'Take responsibility explicitly.', meaning_pt: 'O erro foi meu.',
      register: 'neutral', freq: 'high', functions: ['apologising'],
      usage_note: 'A frase que transforma "sorry" em desculpa adulta. No trabalho, é ela que quem ouve está esperando. Variante: "That\'s on me."',
      common_errors: ['That was my fault (mais pesado, sugere culpa moral)', 'The mistake was of me'],
      examples: [
        { en: "I'm really sorry about that. That was my mistake.", pt: 'Sinto muito por isso. O erro foi meu.' },
        { en: 'That was my mistake, not the team\'s.', pt: 'O erro foi meu, não do time.' }
      ],
      accept: ["that's on me"]
    },
    {
      id: 'LEX-fun6-ishouldhave', form: 'I should have', type: 'chunk',
      pattern: 'I should have + [PARTICÍPIO]',
      ipa: '/aɪ ʃəd əv/',
      meaning_en: 'Name what you failed to do.', meaning_pt: 'Eu deveria ter…',
      register: 'neutral', freq: 'high', functions: ['apologising'],
      usage_note: 'Sempre com o particípio: should have checked, should have asked, should have told you. Na fala vira /ˈʃʊdəv/ — nunca "should of" na escrita, mesmo soando igual.',
      common_errors: ['I should of checked', 'I should checked', 'I should have check'],
      examples: [
        { en: 'I should have checked the date.', pt: 'Eu deveria ter conferido a data.' },
        { en: 'I should have told you earlier.', pt: 'Eu deveria ter te contado antes.' }
      ],
      cloze: 'should have'
    },
    {
      id: 'LEX-fun6-itwonthappenagain', form: "It won't happen again", type: 'chunk',
      ipa: '/ɪt ˈwəʊnt ˈhæpən əˈɡen/',
      meaning_en: 'Promise the mistake will not repeat.', meaning_pt: 'Não vai acontecer de novo.',
      register: 'neutral', freq: 'high', functions: ['apologising'],
      usage_note: 'Fecha o ciclo da desculpa. A versão mais suave e menos absoluta é "I\'ll make sure it doesn\'t happen again" — melhor quando você não controla tudo.',
      common_errors: ['It will not happen more', "It doesn't happen again"],
      examples: [
        { en: "It won't happen again.", pt: 'Não vai acontecer de novo.' },
        { en: "I'll make sure it doesn't happen again.", pt: 'Vou garantir que não aconteça de novo.' }
      ],
      accept: ["I'll make sure it doesn't happen again"]
    },
    {
      id: 'LEX-fun6-sorrytohavecaused', form: 'Sorry to have caused', type: 'chunk',
      pattern: 'Sorry to have caused + [O TRANSTORNO]',
      ipa: '/ˈsɒri tə həv ˈkɔːzd/',
      meaning_en: 'Apologize for the trouble your mistake created for others.', meaning_pt: 'Desculpa por ter causado…',
      register: 'formal', freq: 'mid', functions: ['apologising'],
      usage_note: 'Reconhece o custo para a outra pessoa, não só o erro em si. Comum em e-mail de trabalho: "Sorry to have caused the extra work."',
      common_errors: ['Sorry for have caused', 'Sorry to caused'],
      examples: [
        { en: 'Of course. Sorry to have caused the extra work.', pt: 'Claro. Desculpa por ter causado o trabalho extra.' },
        { en: 'Sorry to have caused any confusion.', pt: 'Desculpa por ter causado qualquer confusão.' }
      ],
      cloze: 'to have caused'
    },
    {
      id: 'LEX-fun6-ithappens', form: 'It happens', type: 'chunk', ipa: '/ɪt ˈhæpənz/',
      meaning_en: 'Accept an apology by normalising the mistake.', meaning_pt: 'Acontece.',
      register: 'informal', freq: 'high', functions: ['responding'],
      usage_note: 'Libera a outra pessoa sem minimizar o erro. Duas palavras que encerram o assunto — é o que se espera de quem recebe a desculpa.',
      common_errors: ['It happen', 'Its happens'],
      examples: [
        { en: 'Okay. It happens.', pt: 'Tudo bem. Acontece.' },
        { en: "It happens — just let me know next time.", pt: 'Acontece — só me avise da próxima.' }
      ]
    },
    {
      id: 'LEX-fun6-dontworryaboutit', form: "Don't worry about it", type: 'chunk',
      ipa: '/dəʊnt ˈwʌri əˈbaʊt ɪt/',
      meaning_en: 'Tell someone to stop feeling bad about a mistake.', meaning_pt: 'Não esquenta.',
      register: 'informal', freq: 'high', functions: ['responding'],
      usage_note: 'Mais caloroso que "It happens". Encerra o assunto de vez e evita que a pessoa se desculpe de novo.',
      common_errors: ["Don't worry with it", 'No worry about it'],
      examples: [
        { en: "Don't worry about it. Just flag it earlier next time.", pt: 'Não esquenta. Só avise antes da próxima vez.' },
        { en: "Don't worry about it, honestly.", pt: 'Não esquenta, sério.' }
      ]
    },
    {
      id: 'LEX-fun6-thanksforowningit', form: 'Thanks for owning it', type: 'chunk',
      ipa: '/ˈθæŋks fər ˈəʊnɪŋ ɪt/',
      meaning_en: 'Thank someone for taking responsibility.', meaning_pt: 'Obrigado por assumir.',
      register: 'informal', freq: 'mid', functions: ['responding'],
      usage_note: '"Own" aqui é assumir responsabilidade, não possuir. Muito usado em ambiente de trabalho anglófono, e sinaliza que a assunção foi notada e valorizada.',
      common_errors: ['Thanks for assume it', 'Thanks for owning them'],
      examples: [
        { en: 'Honestly, thanks for owning it — that makes it easier.', pt: 'Sinceramente, obrigado por assumir — isso facilita.' },
        { en: 'Thanks for owning it and fixing it so fast.', pt: 'Obrigado por assumir e resolver tão rápido.' }
      ],
      cloze: 'owning it'
    },
    {
      id: 'LEX-fun6-flagit', form: 'flag it', type: 'phrasal_verb', ipa: '/ˈflæɡ ɪt/',
      meaning_en: 'Point out a problem early so others know.', meaning_pt: 'sinalizar, avisar',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'Vocabulário de trabalho: sinalizar um problema antes que ele cresça. "Flag it earlier", "flag it to your manager". Não tem nada a ver com bandeira física.',
      common_errors: ['signal it', 'flag him'],
      examples: [
        { en: 'Just flag it earlier next time if you spot something.', pt: 'Só avise antes da próxima vez, se notar algo.' },
        { en: "I'll flag it to the team.", pt: 'Vou sinalizar isso para o time.' }
      ]
    },
    {
      id: 'LEX-fun6-willdo', form: 'Will do', type: 'chunk', ipa: '/ˈwɪl duː/',
      meaning_en: 'Agree briefly to do what was asked.', meaning_pt: 'Pode deixar.',
      register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Resposta curta e cooperativa a um pedido ou instrução. Sem sujeito — é uma redução de "I will do that". Muito comum no trabalho.',
      common_errors: ['I will do (mais pesado aqui)', 'Will make'],
      examples: [
        { en: 'Will do. Thanks for being decent about it.', pt: 'Pode deixar. Obrigado por ser gente boa.' },
        { en: '— Send it by Friday? — Will do.', pt: '— Manda até sexta? — Pode deixar.' }
      ]
    }
  ],

  recycled: ['LEX-pol-imsorry', 'LEX-pol-sorryaboutthat', 'LEX-pol-thatsokay', 'LEX-rel-noworries', 'LEX-day6-whathappened'],

  grammar: {
    id: 'GRM-should-have-past',
    name_pt: 'should have + particípio: o que eu deveria ter feito',
    noticing: [
      "[[I should have]] checked the date.",
      "[[I should have]] told you earlier.",
      "It [[won't]] happen again.",
      "[[Sorry to have]] caused the extra work."
    ],
    question: 'Nas duas primeiras frases, a ação aconteceu ou não aconteceu? E que forma o verbo toma depois de "should have"?',
    rule_pt: '"Should have + particípio" descreve algo que NÃO foi feito e que teria sido a atitude certa: I should have checked (não conferi), I should have asked (não perguntei). É a estrutura central de qualquer desculpa adulta em inglês, porque nomeia o que faltou. O verbo depois de "have" vai sempre no particípio — checked, told, asked, seen — nunca no infinitivo. Na fala, "should have" reduz para /ˈʃʊdəv/, e é por isso que muita gente escreve "should of", que está errado. A negativa é "shouldn\'t have + particípio": I shouldn\'t have sent it.',
    practice: [
      { stem: 'I should have ___ the date. (check)', answer: 'checked', pt: 'Eu deveria ter conferido a data.' },
      { stem: 'I should have ___ you earlier. (tell)', answer: 'told', pt: 'Eu deveria ter te contado antes.' },
      { stem: "I shouldn't have ___ it without asking. (send)", answer: 'sent', pt: 'Eu não deveria ter mandado sem perguntar.' },
      { stem: "It ___ happen again.", answer: "won't", alts: ['will not'], pt: 'Não vai acontecer de novo.' },
      { stem: 'That was my ___.', answer: 'mistake', pt: 'O erro foi meu.' }
    ]
  },

  pronunciation: {
    focus: 'A redução de "should have" e por que ela produz um erro de escrita',
    tip_pt: 'Na fala, "should have" vira /ˈʃʊdəv/ — o "have" perde tudo e sobra um /əv/ colado. Soa exatamente igual a "should of", e é por isso que até nativos escrevem errado. Ouça a redução, produza a redução, mas escreva sempre "should have" ou "should\'ve". O mesmo vale para "would have" /ˈwʊdəv/ e "could have" /ˈkʊdəv/.',
    minimal_pairs: [
      { a: "should've /ˈʃʊdəv/", b: 'should of ✗', ipa_a: 'a fala correta', ipa_b: 'a escrita errada', pt: 'soam igual, só uma existe' },
      { a: "won't /wəʊnt/", b: 'want /wɒnt/', ipa_a: 'não vai', ipa_b: 'querer', pt: 'a vogal separa as duas' },
      { a: 'Sorry /ˈsɒri/', b: 'Sari /ˈsɑːri/', ipa_a: 'desculpa', ipa_b: 'outro som', pt: 'vogal curta e aberta' }
    ],
    sentence: "I should have checked it, and it won't happen again — sorry about that."
  },

  l1: [
    {
      id: 'L1-sorry-no-ownership', category: 'pragmatic',
      pt_trigger: 'Desculpa, deu um problema no relatório.', wrong: "Sorry, there was a problem with the report.",
      correct_forms: ["I'm really sorry about that. That was my mistake.", "Sorry — that was my mistake, I should have checked."],
      why_pt: 'O português aceita a desculpa impessoal, com o problema aparecendo sozinho. Em inglês, principalmente no trabalho, espera-se a assunção explícita. Sem ela, soa como se você lamentasse a existência do problema, não a sua parte nele.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-fun6-thatwasmymistake', 'LEX-fun6-imreallysorryabout']
    },
    {
      id: 'L1-should-of', category: 'morphology',
      pt_trigger: 'Eu deveria ter conferido.', wrong: 'I should of checked.',
      correct_forms: ['I should have checked.', "I should've checked."],
      why_pt: 'A redução /ˈʃʊdəv/ soa idêntica a "should of", e o aprendiz escreve o que ouve. "Of" é preposição e não pode carregar particípio — a forma é sempre "have".',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-fun6-ishouldhave']
    },
    {
      id: 'L1-over-apologising', category: 'pragmatic',
      pt_trigger: '(por um e-mail atrasado) Desculpa mesmo, desculpa, foi mal.', wrong: "I'm so so sorry, really, I'm so sorry.",
      correct_forms: ['Sorry about the delay.', "Sorry — that was my mistake. It won't happen again."],
      why_pt: 'A repetição enfática é natural em português e soa calorosa. Em inglês, para um problema pequeno, ela é lida como ansiedade e deixa quem ouve desconfortável — o efeito é o oposto do pretendido.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-fun6-imreallysorryabout']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO assume responsabilidade?', options: ['That was my mistake.', "That's on me.", 'I should have checked.', 'There was a problem.'], answer: 'There was a problem.', why: 'Descreve o problema sem dizer de quem foi — é justamente o que falta na desculpa brasileira típica.' },
    { prompt: 'Qual NÃO serve para RECEBER uma desculpa?', options: ['It happens.', "Don't worry about it.", 'Thanks for owning it.', 'That was my mistake.'], answer: 'That was my mistake.', why: 'Essa é de quem está se desculpando, não de quem recebe.' },
    { prompt: 'Qual está ERRADO?', options: ['I should have checked.', "I should've checked.", 'I should of checked.', "I shouldn't have sent it."], answer: 'I should of checked.', why: '"Of" nunca carrega particípio. A forma é "should have".' }
  ],

  sorting: {
    title: 'Quem está falando?',
    bins: [
      { key: 'apologise', label: 'Quem errou' },
      { key: 'receive', label: 'Quem recebe a desculpa' }
    ],
    tokens: [
      { text: "I'm really sorry about that.", bin: 'apologise', lexId: 'LEX-fun6-imreallysorryabout' },
      { text: 'That was my mistake.', bin: 'apologise', lexId: 'LEX-fun6-thatwasmymistake' },
      { text: 'I should have checked.', bin: 'apologise', lexId: 'LEX-fun6-ishouldhave' },
      { text: "It won't happen again.", bin: 'apologise', lexId: 'LEX-fun6-itwonthappenagain' },
      { text: 'It happens.', bin: 'receive', lexId: 'LEX-fun6-ithappens' },
      { text: "Don't worry about it.", bin: 'receive', lexId: 'LEX-fun6-dontworryaboutit' },
      { text: 'Thanks for owning it.', bin: 'receive', lexId: 'LEX-fun6-thanksforowningit' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você mandou um relatório com dados desatualizados. Assuma o erro.', must_use: 'LEX-fun6-thatwasmymistake', models: ["I'm really sorry about that. That was my mistake.", "That was my mistake — sorry."] },
    { scaffold: 'high', situation_pt: 'Diga o que você deixou de fazer e que causou o erro.', must_use: 'LEX-fun6-ishouldhave', models: ['I should have checked the date.', 'I should have asked before sending it.'] },
    { scaffold: 'mid', situation_pt: 'Feche a desculpa prometendo que não se repete, sem prometer o impossível.', must_use: 'LEX-fun6-itwonthappenagain', models: ["I'll make sure it doesn't happen again.", "It won't happen again."] },
    { scaffold: 'mid', situation_pt: 'Um colega se desculpa por ter atrasado sua parte. Libere-o.', must_use: 'LEX-fun6-dontworryaboutit', models: ["Don't worry about it — it happens.", "Honestly, don't worry about it."] },
    { scaffold: 'low', situation_pt: 'Escreva a desculpa completa por e-mail: assuma, explique em uma linha, e diga o que já fez para corrigir.', must_use: 'LEX-fun6-imreallysorryabout', models: ["I'm really sorry about the figures in section three — that was my mistake. I pulled the file before the update went through, and I should have checked the date. I've already sent the corrected version.", "I'm really sorry about the delay. That was my mistake, and I'll make sure it doesn't happen again."] },
    { scaffold: 'low', situation_pt: 'Você é o gestor. Um membro do time assumiu um erro com clareza. Responda reconhecendo isso.', must_use: 'LEX-fun6-thanksforowningit', models: ["Thanks for owning it — that makes it much easier to fix. Just flag it earlier next time.", "It happens. Thanks for owning it and sorting it out so quickly."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I'm really sorry about that. That was my mistake. I pulled the file before the update went through, and I should have checked the date. I've already sent the corrected version, and I'll make sure it doesn't happen again. Sorry to have caused the extra work.",
    translation_pt: 'Sinto muito por isso. O erro foi meu. Peguei o arquivo antes de a atualização entrar, e eu deveria ter conferido a data. Já mandei a versão corrigida, e vou garantir que não aconteça de novo. Desculpa por ter causado o trabalho extra.',
    tips_pt: 'Repare na estrutura: desculpa → assunção → o que faltou → o que já foi feito. É a sequência inteira de uma desculpa profissional em inglês. Deixe "should have" reduzir para /ˈʃʊdəv/, mas sem apagá-lo.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva o e-mail de desculpa por um erro real ou plausível do seu trabalho: assuma o erro, diga em uma linha o que aconteceu, o que você deveria ter feito, e o que já fez para corrigir. Não repita a desculpa mais de duas vezes.',
    prompt_en: 'Write a work apology email: own it, explain briefly, say what you should have done, and what you have already fixed.',
    goal: 'A pessoa terminar de ler sem precisar cobrar nada de você.',
    min_length: 60,
    required_items: ['LEX-fun6-imreallysorryabout', 'LEX-fun6-thatwasmymistake', 'LEX-fun6-ishouldhave', 'LEX-fun6-itwonthappenagain'],
    model_answers: [
      "Hi Marta,\n\nI'm really sorry about the figures in section three of yesterday's report — that was my mistake. I pulled the file before the quarterly update had gone through, and I should have checked the date before sending it on to the client.\n\nI've already sent them the corrected version with a short note, and I've added a check to my own process so it won't happen again. Sorry to have caused the extra work on your side.\n\nHappy to talk it through if useful.\n\nAndré"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English at Work', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'A2–B1', duration: '5 min', accent: 'BrE', transcript: true,
      why_pt: 'Série de escritório com conflitos e reparos reais — mostra a desculpa profissional em situação, que é onde o registro do meio deste módulo vive.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: modals of regret', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Trata "should have" e os modais de arrependimento — o ponto gramatical exato deste módulo, com transcrição.'
    },
    {
      title: 'Youglish — busque "should have"', provider: 'youglish', media: 'video', role: 'shadowing',
      url: 'https://youglish.com/',
      level: 'A2–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Centenas de falantes reais produzindo a redução /ˈʃʊdəv/. Repita logo depois de cada ocorrência até a redução sair sem esforço.'
    }
  ]
});
