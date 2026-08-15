/* PTX-A2-01 · Do / Make / Take / Get: The Four Traps (A2) — categoria PTX, espinha dorsal */
Content.register({
  id: 'PTX-A2-01',
  minutes: 15, difficulty: 3,

  objectives: [
    { en: 'I can choose between do and make without guessing.', pt: 'Consigo escolher entre do e make sem chutar.', skill: 'speaking_production' },
    { en: 'I can use the fixed collocations with take and get.', pt: 'Consigo usar as colocações fixas com take e get.', skill: 'speaking_production' },
    { en: 'I can recognise when Portuguese "fazer" and "ter" are leading me wrong.', pt: 'Consigo perceber quando "fazer" e "ter" do português estão me levando ao erro.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: '"Fazer uma pergunta" em inglês é do, make, take ou get a question?',
    prompt_en: 'Which verb goes with "a question"?',
    options: ['do a question', 'make a question', 'take a question', 'ask a question']
  },

  audio: {
    accent: 'AmE', wpm: 125,
    lines: [
      { speaker: 'Colleague', text: 'Can I make a suggestion before you send that?' },
      { speaker: 'You', text: 'Please do. I made a few changes already, but I might have missed something.', me: true },
      { speaker: 'Colleague', text: 'You could take a look at the second paragraph. It repeats the first.' },
      { speaker: 'You', text: "Good catch. I'll take another look at the whole thing, actually.", me: true },
      { speaker: 'Colleague', text: 'Do you want me to do the formatting while you do that?' },
      { speaker: 'You', text: "That would help a lot. I need to make a call in ten minutes.", me: true },
      { speaker: 'Colleague', text: 'No problem. Did you get my email about Thursday, by the way?' },
      { speaker: 'You', text: "I got it but I haven't had time to reply. Sorry.", me: true },
      { speaker: 'Colleague', text: "Don't worry. Just let me know before Wednesday." },
      { speaker: 'You', text: "Will do. And thanks for taking the time to look at this.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Four verbs, one Portuguese word, endless small errors', coverage: 95,
    body: [
      'Portuguese "fazer" covers a range that English splits between [[do]] and [[make]], and "ter" covers a range that English splits between "have", [[get]] and [[take]]. There is no elegant rule here — the collocations are fixed, and native speakers learned them as blocks in childhood.',
      'But there is a rough pattern, and it gets you most of the way. [[Do]] goes with work, tasks and unspecified activity: [[do the formatting]], do the dishes, do your homework, do nothing. If you cannot name the product, it is usually "do".',
      '[[Make]] goes with things you create or produce, including abstract ones: [[make a suggestion]], [[make a call]], make a mistake, make a decision, make dinner. If something exists at the end that did not exist before, it is usually "make".',
      'That distinction handles most cases, but the exceptions are frequent enough that you will meet them daily: you "do someone a favour", but you "make an effort". Learn those as blocks, not as logic.',
      '[[Take]] is the verb of time, transport and attention: [[take a look]], take your time, take the bus, take a break, take a photo. Portuguese speakers usually reach for "see" where English wants "take a look", and for "have" where English wants "take a break".',
      '[[Get]] is the most flexible verb in the language and the hardest to pin down: [[get an email]] (receive), get tired (become), get home (arrive), get it (understand). When in doubt at A2 level, a more specific verb is almost always safer — but "get" is what you will hear constantly, so you need to recognise it even before you produce it.',
      'The practical advice is uncomfortable but honest: do not try to derive these. Notice them, collect them as blocks, and accept that the logic you are looking for does not fully {{exist}}.'
    ],
    glossary: [
      { word: 'exist', en: 'to be real or present', pt: 'existir' }
    ],
    translation_pt: 'O "fazer" do português cobre uma faixa que o inglês divide entre "do" e "make", e o "ter" cobre uma faixa que o inglês divide entre "have", "get" e "take". Não há regra elegante aqui — as colocações são fixas, e os nativos as aprenderam como blocos na infância. Mas há um padrão aproximado, e ele te leva quase até o fim. "Do" vai com trabalho, tarefas e atividade não especificada: do the formatting, do the dishes, do your homework, do nothing. Se você não consegue nomear o produto, geralmente é "do". "Make" vai com coisas que você cria ou produz, inclusive abstratas: make a suggestion, make a call, make a mistake, make a decision, make dinner. Se no fim existe algo que antes não existia, geralmente é "make". Essa distinção resolve a maioria dos casos, mas as exceções são frequentes o bastante para você encontrá-las diariamente: você "do someone a favour", mas "make an effort". Aprenda essas como blocos, não como lógica. "Take" é o verbo do tempo, do transporte e da atenção: take a look, take your time, take the bus, take a break, take a photo. Falantes de português costumam recorrer a "see" onde o inglês quer "take a look", e a "have" onde o inglês quer "take a break". "Get" é o verbo mais flexível da língua e o mais difícil de fixar: get an email (receber), get tired (ficar), get home (chegar), get it (entender). Na dúvida, no nível A2, um verbo mais específico é quase sempre mais seguro — mas "get" é o que você vai ouvir o tempo todo, então precisa reconhecê-lo antes mesmo de produzi-lo. O conselho prático é desconfortável mas honesto: não tente deduzir isso. Note, colecione como blocos, e aceite que a lógica que você procura não existe completamente.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s honest advice about these four verbs?',
      options: [
        { text: 'Derive them from a clear rule.', correct: false },
        { text: 'Collect them as blocks, because the logic does not fully exist.', correct: true, feedback: 'Isso: há um padrão aproximado, mas as exceções são diárias.' },
        { text: 'Avoid them and use other verbs.', correct: false }
      ], answer: 'Collect them as blocks, because the logic does not fully exist.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the rough pattern for "make"?',
      options: [
        { text: 'Something exists at the end that did not exist before.', correct: true },
        { text: 'Work and unspecified tasks.', correct: false },
        { text: 'Time and transport.', correct: false }
      ], answer: 'Something exists at the end that did not exist before.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which verb goes with "a look"?',
      options: [
        { text: 'take', correct: true },
        { text: 'do', correct: false },
        { text: 'make', correct: false }
      ], answer: 'take', evidence: 'take a look'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say you must recognise "get" before producing it?',
      options: [
        { text: 'Because it is easy to produce but hard to hear.', correct: false },
        { text: 'Because you will hear it constantly even if a safer verb is better for you to use.', correct: true },
        { text: 'Because it is only used in writing.', correct: false }
      ], answer: 'Because you will hear it constantly even if a safer verb is better for you to use.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer claims a clean rule separates do and make in every case.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'the exceptions are frequent enough that you will meet them daily'
    }
  ],

  items: [
    {
      id: 'LEX-ptx4-makeasuggestion', form: 'make a suggestion', type: 'collocation',
      ipa: '/ˈmeɪk ə səˈdʒestʃən/',
      meaning_en: 'Offer an idea.', meaning_pt: 'fazer uma sugestão',
      register: 'neutral', freq: 'high', functions: ['suggesting'],
      usage_note: 'A sugestão não existia antes: por isso "make". Vale para o padrão inteiro — make a comment, make a point, make an offer.',
      common_errors: ['do a suggestion', 'give a suggestion'],
      examples: [
        { en: 'Can I make a suggestion before you send that?', pt: 'Posso fazer uma sugestão antes de você mandar isso?' },
        { en: 'She made a suggestion that saved us a week.', pt: 'Ela fez uma sugestão que economizou uma semana.' }
      ],
      collocation: { a: 'make', b: 'a suggestion' }
    },
    {
      id: 'LEX-ptx4-makeacall', form: 'make a call', type: 'collocation', ipa: '/ˈmeɪk ə ˈkɔːl/',
      meaning_en: 'Telephone someone.', meaning_pt: 'fazer uma ligação',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Nunca "do a call". A ligação passa a existir, logo "make". Note também "give someone a call", que é mais informal.',
      common_errors: ['do a call', 'take a call (que é ATENDER)'],
      examples: [
        { en: 'I need to make a call in ten minutes.', pt: 'Preciso fazer uma ligação em dez minutos.' },
        { en: 'Can I make a quick call?', pt: 'Posso fazer uma ligação rápida?' }
      ],
      collocation: { a: 'make', b: 'a call' }
    },
    {
      id: 'LEX-ptx4-makeamistake', form: 'make a mistake', type: 'collocation', ipa: '/ˈmeɪk ə mɪˈsteɪk/',
      meaning_en: 'Do something wrong.', meaning_pt: 'cometer um erro',
      register: 'neutral', freq: 'high', functions: ['apologising'],
      usage_note: 'Em português se "comete" um erro; em inglês se "faz". "Do a mistake" é um dos erros de colocação mais reconhecíveis de brasileiros.',
      common_errors: ['do a mistake', 'commit a mistake'],
      examples: [
        { en: 'I made a mistake in the second paragraph.', pt: 'Cometi um erro no segundo parágrafo.' },
        { en: 'Everyone makes mistakes.', pt: 'Todo mundo comete erros.' }
      ],
      collocation: { a: 'make', b: 'a mistake' }
    },
    {
      id: 'LEX-ptx4-dotheformatting', form: 'do the formatting', type: 'collocation',
      pattern: 'do the + [TAREFA]',
      ipa: '/ˈduː ðə ˈfɔːmætɪŋ/',
      meaning_en: 'Carry out a task.', meaning_pt: 'fazer a formatação',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'Tarefa sem produto novo nomeável: "do". Mesmo padrão de do the dishes, do the shopping, do your homework.',
      common_errors: ['make the formatting', 'make the dishes'],
      examples: [
        { en: 'Do you want me to do the formatting?', pt: 'Quer que eu faça a formatação?' },
        { en: "I'll do the shopping on my way home.", pt: 'Vou fazer as compras no caminho de casa.' }
      ],
      collocation: { a: 'do', b: 'the formatting' },
      cloze: 'do the formatting'
    },
    {
      id: 'LEX-ptx4-doafavour', form: 'do someone a favour', type: 'collocation',
      ipa: '/ˈduː ˈsʌmwʌn ə ˈfeɪvə/',
      meaning_en: 'Help someone with something.', meaning_pt: 'fazer um favor a alguém',
      register: 'informal', freq: 'high', functions: ['requesting'],
      usage_note: 'Exceção ao padrão: o favor "passa a existir", mas ainda assim é "do", não "make". Decore como bloco. Grafia americana: "favor".',
      common_errors: ['make me a favour', 'make a favor'],
      examples: [
        { en: 'Could you do me a favour?', pt: 'Você poderia me fazer um favor?' },
        { en: 'She did me a huge favour last week.', pt: 'Ela me fez um enorme favor semana passada.' }
      ],
      collocation: { a: 'do', b: 'me a favour' },
      accept: ['do someone a favor', 'do me a favour']
    },
    {
      id: 'LEX-ptx4-takealook', form: 'take a look', type: 'collocation', ipa: '/ˈteɪk ə ˈlʊk/',
      meaning_en: 'Look at something briefly.', meaning_pt: 'dar uma olhada',
      register: 'informal', freq: 'high', functions: ['requesting'],
      usage_note: 'O português "dar uma olhada" puxa "give a look", que não existe. É sempre "take". Variante: "have a look" (mais britânico).',
      common_errors: ['give a look', 'make a look', 'see it (quando se quer pedir atenção)'],
      examples: [
        { en: 'You could take a look at the second paragraph.', pt: 'Você podia dar uma olhada no segundo parágrafo.' },
        { en: "I'll take another look at the whole thing.", pt: 'Vou dar outra olhada em tudo.' }
      ],
      collocation: { a: 'take', b: 'a look' },
      accept: ['have a look']
    },
    {
      id: 'LEX-ptx4-takeabreak', form: 'take a break', type: 'collocation', ipa: '/ˈteɪk ə ˈbreɪk/',
      meaning_en: 'Stop working for a short time.', meaning_pt: 'fazer uma pausa',
      register: 'informal', freq: 'high', functions: ['suggesting'],
      usage_note: 'Em português se "faz" uma pausa; em inglês se "take". Mesmo padrão: take a nap, take a holiday, take a day off.',
      common_errors: ['make a break', 'do a pause'],
      examples: [
        { en: "Let's take a break for ten minutes.", pt: 'Vamos fazer uma pausa de dez minutos.' },
        { en: 'You should take a break.', pt: 'Você devia fazer uma pausa.' }
      ],
      collocation: { a: 'take', b: 'a break' }
    },
    {
      id: 'LEX-ptx4-takethetime', form: 'take the time', type: 'collocation',
      pattern: 'take the time to + [VERBO]',
      ipa: '/ˈteɪk ðə ˈtaɪm/',
      meaning_en: 'Spend effort on something willingly.', meaning_pt: 'ter a gentileza de / dedicar tempo a',
      register: 'neutral', freq: 'mid', functions: ['thanking'],
      usage_note: 'Muito usado para agradecer: "Thanks for taking the time to look at this." Diferente de "take your time", que significa "sem pressa".',
      common_errors: ['have the time to (que é disponibilidade, não gentileza)', 'make the time'],
      examples: [
        { en: 'Thanks for taking the time to look at this.', pt: 'Obrigado por dedicar um tempo a isso.' },
        { en: 'She took the time to explain it properly.', pt: 'Ela teve a gentileza de explicar direito.' }
      ],
      collocation: { a: 'take', b: 'the time' }
    },
    {
      id: 'LEX-ptx4-getanemail', form: 'get an email', type: 'collocation', ipa: '/ˈɡet ən ˈiːmeɪl/',
      meaning_en: 'Receive an email.', meaning_pt: 'receber um e-mail',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: '"Get" aqui é receber. É a função mais frequente do verbo na fala: get a message, get a call, get a present. "Receive" existe mas soa formal.',
      common_errors: ['receive an email (correto mas formal demais na fala)', 'take an email'],
      examples: [
        { en: 'I get an email every time someone replies.', pt: 'Recebo um e-mail toda vez que alguém responde.' },
        { en: 'Did you get my email about Thursday?', pt: 'Você recebeu meu e-mail sobre quinta?' },
        { en: "I got it but I haven't had time to reply.", pt: 'Recebi mas não tive tempo de responder.' }
      ],
      collocation: { a: 'get', b: 'an email' }
    },
    {
      id: 'LEX-ptx4-getit', form: 'get it', type: 'chunk', ipa: '/ˈɡet ɪt/',
      meaning_en: 'Understand something.', meaning_pt: 'entender, sacar',
      register: 'informal', freq: 'high', functions: ['confirming'],
      usage_note: 'Terceira função de "get": entender. "I get it" = entendi. "I don\'t get it" = não entendi. Muito mais frequente na fala que "understand".',
      common_errors: ['I get (sem o it)', 'I take it (que é outra coisa: presumir)'],
      examples: [
        { en: "Sorry, I don't get it — can you explain again?", pt: 'Desculpa, não entendi — pode explicar de novo?' },
        { en: 'Ah, I get it now.', pt: 'Ah, entendi agora.' }
      ]
    }
  ],

  recycled: ['LEX-fun6-thatwasmymistake', 'LEX-fun-gotit', 'LEX-tec1-clickon', 'LEX-pol-couldyou', 'LEX-fun6-willdo'],

  grammar: {
    id: 'GRM-do-make-collocation',
    name_pt: 'do e make: tarefa contra produto',
    noticing: [
      'Can I [[make]] a suggestion?',
      'I [[made]] a few changes already.',
      'Do you want me to [[do]] the formatting?',
      'Could you [[do]] me a favour?'
    ],
    question: 'Nas duas primeiras frases, existe algo no fim que não existia antes? E nas duas últimas, o que está sendo descrito: uma tarefa ou um produto?',
    rule_pt: 'Use "make" quando algo passa a existir: make a suggestion, make a call, make a mistake, make dinner, make a decision. Use "do" para tarefas e trabalho sem produto nomeável: do the formatting, do the dishes, do your homework, do nothing. O teste rápido: se você consegue apontar para a coisa criada, é "make". Duas exceções frequentes precisam ser decoradas como blocos, porque contrariam o padrão: "do someone a favour" e "make an effort". Nada disso se traduz de "fazer" — o português usa um verbo só onde o inglês usa dois, e a escolha errada é imediatamente audível.',
    practice: [
      { stem: 'Can I ___ a suggestion?', answer: 'make', pt: 'Posso fazer uma sugestão?' },
      { stem: 'I need to ___ the dishes.', answer: 'do', pt: 'Preciso lavar a louça.' },
      { stem: 'Everyone ___ mistakes.', answer: 'makes', pt: 'Todo mundo comete erros.' },
      { stem: 'Could you ___ me a favour?', answer: 'do', pt: 'Você poderia me fazer um favor?' },
      { stem: "Let's ___ a break.", answer: 'take', pt: 'Vamos fazer uma pausa.' },
      { stem: 'Did you ___ my email?', answer: 'get', pt: 'Você recebeu meu e-mail?' }
    ]
  },

  pronunciation: {
    focus: 'Verbos átonos: como do, make, take e get somem na fala rápida',
    tip_pt: 'Nestas colocações o verbo raramente é a palavra tônica — a batida cai no substantivo. "make a suggestion" sai /meɪkəsəˈdʒestʃən/, com "make a" comprimido; "take a look" vira /teɪkəˈlʊk/, quase uma palavra. E "get" reduz tanto que o /t/ pode virar um leve toque: "get it" sai /ˈɡeɾɪt/ no inglês americano. Se você acentuar o verbo, a frase soa soletrada.',
    minimal_pairs: [
      { a: 'take a LOOK', b: 'TAKE a look', ipa_a: 'batida no substantivo', ipa_b: '✗ soletrado', pt: 'o verbo é átono' },
      { a: 'get it /ˈɡeɾɪt/', b: 'get - it', ipa_a: 'ligado, AmE', ipa_b: '✗ separado', pt: 'o /t/ vira toque' },
      { a: 'make a call', b: 'do a call ✗', ipa_a: 'colocação certa', ipa_b: 'não existe', pt: 'o som não salva a colocação errada' }
    ],
    sentence: "Take a look, make a suggestion, and let me know if you get it."
  },

  l1: [
    {
      id: 'L1-fazer-do-make', category: 'collocation',
      pt_trigger: 'Posso fazer uma sugestão?', wrong: 'Can I do a suggestion?',
      correct_forms: ['Can I make a suggestion?'],
      why_pt: 'O português tem um "fazer" só para o que o inglês divide entre "do" e "make". Sem o hábito da colocação, o falante escolhe pelo acaso e acerta metade das vezes.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx4-makeasuggestion', 'LEX-ptx4-dotheformatting']
    },
    {
      id: 'L1-dar-uma-olhada', category: 'collocation',
      pt_trigger: 'Dá uma olhada nisso.', wrong: 'Give a look at this.',
      correct_forms: ['Take a look at this.', 'Have a look at this.'],
      why_pt: 'O "dar" do português puxa "give" por tradução direta. A colocação inglesa é fixa com "take" (ou "have" no britânico) — "give a look" não existe.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx4-takealook']
    },
    {
      id: 'L1-cometer-erro', category: 'collocation',
      pt_trigger: 'Cometi um erro.', wrong: 'I did a mistake.',
      correct_forms: ['I made a mistake.'],
      why_pt: 'Nem "cometer" nem "fazer" mapeiam direto: o inglês usa "make" para erro. "Do a mistake" e "commit a mistake" são as duas versões erradas que brasileiros produzem.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx4-makeamistake']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO vai com "make"?', options: ['a suggestion', 'a call', 'a mistake', 'the dishes'], answer: 'the dishes', why: 'Louça é tarefa sem produto novo: "do the dishes".' },
    { prompt: 'Qual NÃO vai com "take"?', options: ['a look', 'a break', 'a photo', 'a favour'], answer: 'a favour', why: 'Favor vai com "do", apesar de contrariar o padrão — é exceção a decorar.' },
    { prompt: 'Em qual frase "get" significa RECEBER?', options: ['I got tired.', 'I got home late.', 'Did you get my email?', "I don't get it."], answer: 'Did you get my email?', why: 'As outras três são "ficar", "chegar" e "entender".' }
  ],

  sorting: {
    title: 'Qual verbo acompanha?',
    bins: [
      { key: 'do', label: 'do' },
      { key: 'make', label: 'make' },
      { key: 'take', label: 'take' }
    ],
    tokens: [
      { text: 'the formatting', bin: 'do', lexId: 'LEX-ptx4-dotheformatting' },
      { text: 'me a favour', bin: 'do', lexId: 'LEX-ptx4-doafavour' },
      { text: 'the dishes', bin: 'do' },
      { text: 'a suggestion', bin: 'make', lexId: 'LEX-ptx4-makeasuggestion' },
      { text: 'a call', bin: 'make', lexId: 'LEX-ptx4-makeacall' },
      { text: 'a mistake', bin: 'make', lexId: 'LEX-ptx4-makeamistake' },
      { text: 'a look', bin: 'take', lexId: 'LEX-ptx4-takealook' },
      { text: 'a break', bin: 'take', lexId: 'LEX-ptx4-takeabreak' },
      { text: 'the time', bin: 'take', lexId: 'LEX-ptx4-takethetime' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Antes de um colega enviar um documento, ofereça uma ideia.', must_use: 'LEX-ptx4-makeasuggestion', models: ['Can I make a suggestion before you send that?', 'Could I make a quick suggestion?'] },
    { scaffold: 'high', situation_pt: 'Peça a um colega que examine o segundo parágrafo.', must_use: 'LEX-ptx4-takealook', models: ['Could you take a look at the second paragraph?', 'Take a look at the second paragraph when you can.'] },
    { scaffold: 'mid', situation_pt: 'Assuma um erro que você cometeu num relatório.', must_use: 'LEX-ptx4-makeamistake', models: ['I made a mistake in the second paragraph.', "Sorry — I made a mistake with the figures."] },
    { scaffold: 'mid', situation_pt: 'Pergunte a um colega se ele recebeu o que você mandou.', must_use: 'LEX-ptx4-getanemail', models: ['Did you get my email about Thursday?', 'Did you get the message I sent?'] },
    { scaffold: 'low', situation_pt: 'Peça um favor a um colega e agradeça antecipadamente pelo tempo dele.', must_use: 'LEX-ptx4-takethetime', models: ["Could you do me a favour and take a look at this? Thanks for taking the time.", "Thanks for taking the time to check it — I know you're busy."] },
    { scaffold: 'low', situation_pt: 'Vocês trabalham há três horas. Sugira uma pausa e diga o que você vai fazer nela.', must_use: 'LEX-ptx4-takeabreak', models: ["Let's take a break — I need to make a call anyway.", "Shall we take a break? I'll do the formatting afterwards."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Can I make a suggestion? Take a look at the second paragraph — I made a mistake there. Could you do the formatting while I make a call? And thanks for taking the time. Did you get my email? Let's take a break after this.",
    translation_pt: 'Posso fazer uma sugestão? Dá uma olhada no segundo parágrafo — cometi um erro ali. Você poderia fazer a formatação enquanto eu faço uma ligação? E obrigado por dedicar um tempo. Você recebeu meu e-mail? Vamos fazer uma pausa depois disso.',
    tips_pt: 'Sete colocações em seis frases. Repita até o verbo vir automático junto do substantivo — o objetivo é que "a look" já puxe "take" na sua cabeça, sem passar pelo português. Mantenha o verbo átono: a batida vai no substantivo.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem a um colega sobre um documento que vocês estão fechando: sugira algo, peça que ele examine uma parte, assuma um erro seu, avise que vai ligar para alguém, e agradeça pelo tempo. Use pelo menos cinco colocações deste módulo.',
    prompt_en: 'Write a message to a colleague about a shared document, using at least five of these collocations.',
    goal: 'Cinco colocações certas, sem nenhum "do a suggestion" ou "give a look".',
    min_length: 60,
    required_items: ['LEX-ptx4-makeasuggestion', 'LEX-ptx4-takealook', 'LEX-ptx4-makeamistake', 'LEX-ptx4-takethetime'],
    model_answers: [
      "Hi Ana — can I make a suggestion before this goes out? I took another look at the report this morning and I made a mistake in section two: the figures are from last quarter. I've fixed it already.\n\nCould you do me a favour and take a look at the second paragraph? It repeats the first one and I can't decide what to cut. I'll do the formatting once you've read it — I just need to make a call first.\n\nThanks for taking the time. Let me know if you don't get the updated file."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English at Work', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'A2–B1', duration: '5 min', accent: 'BrE', transcript: true,
      why_pt: 'Escritório é onde estas colocações vivem. A série repete "take a look", "make a call" e "do the paperwork" em situação, com transcrição para conferir.'
    },
    {
      title: 'Cambridge Dictionary — confira a colocação antes de usar', provider: 'wikipedia', media: 'audio', role: 'listening',
      url: 'https://dictionary.cambridge.org/',
      level: 'A2–C1', duration: '2 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Cada verbete traz as colocações reais do substantivo. Como não há regra dedutível, consultar é o método — e dois minutos evitam um erro que fossiliza.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, transcrição exata. Repita as colocações inteiras como bloco, nunca o verbo isolado — é assim que elas se automatizam.'
    }
  ]
});
