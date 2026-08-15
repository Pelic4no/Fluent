/* GOV-A2-02 · Understanding Official Instructions (A2) — trilha central, burocracia
   Pre-requisito de SHO-B1-03 e FIN-B1-03. O foco e a leitura de modais de
   obrigacao e proibicao, que decidem se algo e opcional ou nao. */
Content.register({
  id: 'GOV-A2-02',
  minutes: 15, difficulty: 3,

  objectives: [
    { en: 'I can tell whether an instruction is obligatory, optional or forbidden.', pt: 'Consigo distinguir se uma instrução é obrigatória, opcional ou proibida.', skill: 'reading' },
    { en: 'I can understand deadlines and what happens if I miss them.', pt: 'Consigo entender prazos e o que acontece se eu perdê-los.', skill: 'reading' },
    { en: 'I can ask an official to confirm what I have to do.', pt: 'Consigo pedir a um funcionário que confirme o que preciso fazer.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Num aviso oficial, "You may bring a witness" significa que você...',
    prompt_en: 'In an official notice, "You may bring a witness" means you...',
    options: ['Tem que trazer', 'Pode trazer, se quiser', 'Não pode trazer', 'Não sei']
  },

  audio: {
    accent: 'BrE', wpm: 122,
    lines: [
      { speaker: 'You', text: "Sorry, I got this letter and I'm not sure what I have to do.", me: true },
      { speaker: 'Officer', text: 'Let me see. Right — you must reply within fourteen days.' },
      { speaker: 'You', text: 'Fourteen days from today, or from the date on the letter?', me: true },
      { speaker: 'Officer', text: 'From the date on the letter. That gives you until the twelfth.' },
      { speaker: 'You', text: 'And what happens if I miss the deadline?', me: true },
      { speaker: 'Officer', text: 'Your application will be closed and you have to start again.' },
      { speaker: 'You', text: "Understood. It says I may bring a witness — is that required?", me: true },
      { speaker: 'Officer', text: '"May" means optional. You can if you want to, but you do not have to.' },
      { speaker: 'You', text: 'Good. And do I need to bring the original documents?', me: true },
      { speaker: 'Officer', text: 'Originals, yes. Photocopies are not accepted.' },
      { speaker: 'You', text: 'So just to confirm: reply by the twelfth, bring originals, witness optional.', me: true },
      { speaker: 'Officer', text: "That's right. Anything else?" }
    ]
  },

  text: {
    genre: 'article', title: 'Four words that decide whether you have a problem', coverage: 95,
    body: [
      'Official English is not difficult because the vocabulary is rare. It is difficult because a handful of very short words carry enormous consequences, and Portuguese does not divide them the same way.',
      'The first is [[must]]. "You [[must reply]] within fourteen days" is an obligation with a consequence attached. So is "you [[have to]]" — in practice they are interchangeable in official writing, though "must" is more common in print and "have to" more common in speech.',
      'The second is [[may]], and it is the one that catches people. In everyday English "may" sounds like a polite "might". In official English it means [[permitted but optional]]: "You may bring a witness" tells you that a witness is allowed, not expected. Reading it as an instruction wastes your time; reading an instruction as a permission costs you the application.',
      'The third is the negative, where English splits in a way Portuguese does not. "[[You must not]] leave the building" is a prohibition — do not do this. But "[[you do not have to]] pay a fee" is the absence of an obligation — you may pay if you like, but nobody requires it. Portuguese uses "não precisa" and "não pode" for these, and learners routinely swap them, which turns "this is optional" into "this is forbidden".',
      'The fourth is the deadline vocabulary. "[[Within fourteen days]]" means at any point up to that limit. "[[By the twelfth]]" means on or before that date — including the twelfth itself, which people often misread. And the phrase that tells you the stakes is "[[failure to]] respond": official writing uses it instead of "if you do not", and it is always followed by the consequence.',
      'The safest habit with any official letter is the one the speaker uses at the end of the dialogue above: restate the whole thing in your own words and let the official confirm. "[[So just to confirm]]…" costs ten seconds and removes almost all the {{ambiguity}} that these documents produce.'
    ],
    glossary: [
      { word: 'ambiguity', en: 'the state of having more than one possible meaning', pt: 'ambiguidade' }
    ],
    translation_pt: 'O inglês oficial não é difícil porque o vocabulário seja raro. É difícil porque um punhado de palavras muito curtas carrega consequências enormes, e o português não as divide da mesma forma. A primeira é "must". "You must reply within fourteen days" é uma obrigação com consequência anexada. "You have to" também — na prática são intercambiáveis na escrita oficial, embora "must" seja mais comum em texto impresso e "have to" na fala. A segunda é "may", e é a que pega as pessoas. No inglês do dia a dia "may" soa como um "might" educado. No inglês oficial significa permitido mas opcional: "You may bring a witness" te diz que uma testemunha é permitida, não esperada. Ler isso como instrução desperdiça seu tempo; ler uma instrução como permissão custa o seu pedido. A terceira é a negativa, onde o inglês se divide de um jeito que o português não faz. "You must not leave the building" é proibição — não faça isso. Mas "you do not have to pay a fee" é ausência de obrigação — você pode pagar se quiser, mas ninguém exige. O português usa "não precisa" e "não pode" para essas, e os aprendizes trocam as duas rotineiramente, o que transforma "isso é opcional" em "isso é proibido". A quarta é o vocabulário de prazo. "Within fourteen days" significa em qualquer momento até esse limite. "By the twelfth" significa no dia doze ou antes — incluindo o próprio dia doze, que as pessoas frequentemente leem errado. E a expressão que revela o risco é "failure to respond": a escrita oficial a usa no lugar de "if you do not", e ela é sempre seguida da consequência. O hábito mais seguro com qualquer carta oficial é o que o falante usa no fim do diálogo acima: reformule tudo com suas palavras e deixe o funcionário confirmar. "So just to confirm..." custa dez segundos e elimina quase toda a ambiguidade que esses documentos produzem.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why is official English difficult, according to the writer?',
      options: [
        { text: 'The vocabulary is rare and technical.', correct: false },
        { text: 'A few short words carry big consequences and Portuguese divides them differently.', correct: true, feedback: 'Isso: o problema não é o tamanho do vocabulário, é a precisão dele.' },
        { text: 'The sentences are extremely long.', correct: false }
      ], answer: 'A few short words carry big consequences and Portuguese divides them differently.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'In official English, what does "may" mean?',
      options: [
        { text: 'Permitted but optional.', correct: true },
        { text: 'Probably going to happen.', correct: false },
        { text: 'Required.', correct: false }
      ], answer: 'Permitted but optional.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "you do not have to pay a fee" mean?',
      options: [
        { text: 'Paying is forbidden.', correct: false },
        { text: 'Nobody requires you to pay.', correct: true },
        { text: 'You must pay later.', correct: false }
      ], answer: 'Nobody requires you to pay.', evidence: 'the absence of an obligation'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer recommend restating the instructions?',
      options: [
        { text: 'Because it removes almost all the ambiguity for ten seconds of effort.', correct: true },
        { text: 'Because officials expect you to repeat things.', correct: false },
        { text: 'Because it is required by law.', correct: false }
      ], answer: 'Because it removes almost all the ambiguity for ten seconds of effort.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says "must not" and "do not have to" mean roughly the same thing.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'a prohibition ... the absence of an obligation'
    }
  ],

  items: [
    {
      id: 'LEX-gov2-mustreply', form: 'You must reply', type: 'chunk', pattern: 'You must + [VERBO]',
      ipa: '/juː məst rɪˈplaɪ/',
      meaning_en: 'State an obligation.', meaning_pt: 'Você deve responder.',
      register: 'formal', freq: 'high', functions: ['instructing'],
      usage_note: 'Obrigação com consequência. Depois de "must" o verbo vai na forma base, sem "to": must reply, nunca "must to reply".',
      common_errors: ['You must to reply', 'You must replying'],
      examples: [
        { en: 'You must reply within fourteen days.', pt: 'Você deve responder em até quatorze dias.' },
        { en: 'You must bring photo identification.', pt: 'Você deve trazer documento com foto.' }
      ],
      cloze: 'must reply'
    },
    {
      id: 'LEX-gov2-haveto', form: 'you have to', type: 'chunk', pattern: 'you have to + [VERBO]',
      ipa: '/juː ˈhæf tuː/',
      meaning_en: 'State an obligation, in speech.', meaning_pt: 'você tem que',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Equivale a "must" na prática, e é o que se usa na fala. Note a pronúncia: "have to" sai /ˈhæf tuː/, com som de F.',
      common_errors: ['you have that', 'you must have to'],
      examples: [
        { en: 'Your application will be closed and you have to start again.', pt: 'Seu pedido será encerrado e você tem que começar de novo.' },
        { en: 'Do I have to bring the originals?', pt: 'Tenho que trazer os originais?' }
      ]
    },
    {
      id: 'LEX-gov2-maybring', form: 'You may bring', type: 'chunk', pattern: 'You may + [VERBO]',
      ipa: '/juː meɪ ˈbrɪŋ/',
      meaning_en: 'State that something is permitted but optional.', meaning_pt: 'Você pode trazer (se quiser).',
      register: 'formal', freq: 'high', functions: ['permitting'],
      usage_note: 'Em texto oficial "may" é permissão, não probabilidade. É o falso amigo mais caro deste módulo: ler como obrigação faz você levar coisas à toa.',
      common_errors: ['may = talvez, em texto oficial', 'You may to bring'],
      examples: [
        { en: 'It says I may bring a witness — is that required?', pt: 'Diz que eu posso trazer uma testemunha — isso é exigido?' },
        { en: 'You may pay by card or cash.', pt: 'Você pode pagar com cartão ou dinheiro.' }
      ],
      cloze: 'may bring'
    },
    {
      id: 'LEX-gov2-mustnot', form: 'You must not', type: 'chunk', pattern: 'You must not + [VERBO]',
      ipa: '/juː məst ˈnɒt/',
      meaning_en: 'State a prohibition.', meaning_pt: 'Você não pode / é proibido.',
      register: 'formal', freq: 'high', functions: ['forbidding'],
      usage_note: 'PROIBIÇÃO. Não confundir com "do not have to", que é ausência de obrigação. A diferença entre as duas decide se algo é opcional ou ilegal.',
      common_errors: ['must not = não precisa', 'You not must'],
      examples: [
        { en: 'You must not leave the building during the test.', pt: 'Você não pode sair do prédio durante a prova.' },
        { en: 'Applicants must not submit photocopies.', pt: 'Os candidatos não podem enviar fotocópias.' }
      ],
      cloze: 'must not'
    },
    {
      id: 'LEX-gov2-donthaveto', form: "You don't have to", type: 'chunk', pattern: "You don't have to + [VERBO]",
      ipa: '/juː ˈdəʊnt ˈhæf tuː/',
      meaning_en: 'State that something is not required.', meaning_pt: 'Você não precisa.',
      register: 'neutral', freq: 'high', functions: ['permitting'],
      usage_note: 'AUSÊNCIA de obrigação, não proibição. "You don\'t have to pay" significa que é opcional pagar — o oposto de "you must not pay".',
      common_errors: ["don't have to = não pode", 'You have not to'],
      examples: [
        { en: 'You can if you want to, but you do not have to.', pt: 'Você pode se quiser, mas não precisa.' },
        { en: "You don't have to bring a witness.", pt: 'Você não precisa trazer testemunha.' }
      ],
      accept: ['you do not have to'],
      cloze: "don't have to"
    },
    {
      id: 'LEX-gov2-withinfourteendays', form: 'within fourteen days', type: 'chunk',
      pattern: 'within + [PERÍODO]',
      ipa: '/wɪˈðɪn ˌfɔːˈtiːn ˈdeɪz/',
      meaning_en: 'At any time up to that limit.', meaning_pt: 'em até quatorze dias',
      register: 'formal', freq: 'high', functions: ['informing'],
      usage_note: '"Within" marca um limite, contado normalmente a partir da data da carta, não da data em que você a leu. Sempre confirme de quando conta.',
      common_errors: ['in fourteen days (que sugere exatamente no 14º)', 'until fourteen days'],
      examples: [
        { en: 'You must reply within fourteen days.', pt: 'Você deve responder em até quatorze dias.' },
        { en: 'You will get an answer within two weeks.', pt: 'Você receberá uma resposta em até duas semanas.' }
      ],
      cloze: 'within fourteen days'
    },
    {
      id: 'LEX-gov2-bythetwelfth', form: 'by the twelfth', type: 'chunk', pattern: 'by + [DATA]',
      ipa: '/baɪ ðə ˈtwelfθ/',
      meaning_en: 'On or before that date.', meaning_pt: 'até o dia doze (inclusive)',
      register: 'formal', freq: 'high', functions: ['informing'],
      usage_note: '"By" inclui o próprio dia. Diferente de "before the twelfth", que exclui. Confundir os dois custa um dia inteiro de prazo.',
      common_errors: ['by = depois de', 'until the twelfth para prazo'],
      examples: [
        { en: 'That gives you until the twelfth.', pt: 'Isso te dá até o dia doze.' },
        { en: 'Please respond by Friday.', pt: 'Por favor responda até sexta.' }
      ]
    },
    {
      id: 'LEX-gov2-deadline', form: 'deadline', type: 'single_word', ipa: '/ˈdedlaɪn/',
      meaning_en: 'The final date by which something must be done.', meaning_pt: 'prazo final',
      register: 'neutral', freq: 'high',
      usage_note: 'Perder o prazo é "miss the deadline"; cumprir é "meet the deadline". Note as colocações: nunca "lose the deadline".',
      common_errors: ['lose the deadline', 'final date'],
      examples: [
        { en: 'And what happens if I miss the deadline?', pt: 'E o que acontece se eu perder o prazo?' },
        { en: 'We met the deadline by one day.', pt: 'Cumprimos o prazo por um dia.' }
      ],
      collocation: { a: 'miss the', b: 'deadline' }
    },
    {
      id: 'LEX-gov2-failureto', form: 'Failure to', type: 'chunk', pattern: 'Failure to + [VERBO] + will/may + [CONSEQUÊNCIA]',
      ipa: '/ˈfeɪljə tuː/',
      meaning_en: 'Official way to say "if you do not".', meaning_pt: 'A não realização de… / Se você não…',
      register: 'formal', freq: 'mid', functions: ['warning'],
      usage_note: 'Sempre seguida da consequência. Quando aparece num documento, é a frase que diz o que você perde — vale ler duas vezes.',
      common_errors: ['Fail to respond', 'Failure of respond'],
      examples: [
        { en: 'Failure to respond will result in your application being closed.', pt: 'A falta de resposta resultará no encerramento do seu pedido.' },
        { en: 'Failure to attend may cancel your appointment.', pt: 'O não comparecimento pode cancelar sua consulta.' }
      ],
      cloze: 'Failure to'
    },
    {
      id: 'LEX-gov2-sojusttoconfirm', form: 'So just to confirm', type: 'chunk',
      ipa: '/səʊ dʒʌst tə kənˈfɜːm/',
      meaning_en: 'Restate what you understood so it can be checked.', meaning_pt: 'Só para confirmar…',
      register: 'neutral', freq: 'high', functions: ['clarifying'],
      usage_note: 'A ferramenta mais eficiente deste módulo. Reformule tudo com suas palavras e deixe a outra pessoa corrigir — dez segundos que evitam um erro caro.',
      common_errors: ['Just for confirm', 'Only to confirm'],
      examples: [
        { en: 'So just to confirm: reply by the twelfth, bring originals.', pt: 'Só para confirmar: responder até o dia doze, trazer originais.' },
        { en: 'So just to confirm, I do not need a witness?', pt: 'Só para confirmar, eu não preciso de testemunha?' }
      ],
      cloze: 'just to confirm'
    }
  ],

  recycled: ['LEX-gov1-fillinaform', 'LEX-gov1-signanddate', 'LEX-fun-isthatright', 'LEX-fun-didntcatch', 'LEX-tra1-doesthisbusgoto'],

  grammar: {
    id: 'GRM-modals-obligation',
    name_pt: 'must, have to, may: obrigação, permissão e proibição',
    noticing: [
      'You [[must]] reply within fourteen days.',
      'You [[may]] bring a witness.',
      'You [[must not]] leave the building.',
      "You [[don't have to]] pay a fee."
    ],
    question: 'Compare a terceira e a quarta frase. As duas são negativas — mas uma proíbe e a outra libera. Qual é qual?',
    rule_pt: 'Depois de must e may o verbo vai na forma base, sem "to": must reply, may bring. "Must" e "have to" são obrigação e funcionam como equivalentes; "must" domina o texto impresso, "have to" a fala. "May" em texto oficial é permissão, não probabilidade: "you may bring" significa que é opcional. A armadilha está na negativa, porque as duas formas se separam: "must not" é PROIBIÇÃO — não faça isso; "don\'t have to" é AUSÊNCIA de obrigação — faça se quiser. O português usa "não pode" e "não precisa", e traduzir os dois por "must not" transforma o que era opcional em proibido.',
    practice: [
      { stem: 'You ___ reply within fourteen days. (obrigação)', answer: 'must', alts: ['have to'], pt: 'Você deve responder em até quatorze dias.' },
      { stem: 'You ___ bring a witness if you want. (permissão)', answer: 'may', alts: ['can'], pt: 'Você pode trazer uma testemunha se quiser.' },
      { stem: 'You ___ smoke in the building. (proibição)', answer: 'must not', alts: ["mustn't"], pt: 'Você não pode fumar no prédio.' },
      { stem: "You ___ pay a fee — it's free. (não é necessário)", answer: "don't have to", alts: ['do not have to'], pt: 'Você não precisa pagar taxa — é grátis.' },
      { stem: 'Please respond ___ Friday.', answer: 'by', pt: 'Por favor responda até sexta.' }
    ]
  },

  pronunciation: {
    focus: 'A redução de "have to" e a força de "must not"',
    tip_pt: '"Have to" quase nunca sai como se escreve: na fala vira /ˈhæf tuː/, com som de F, e "has to" vira /ˈhæs tuː/. Já "must not" costuma contrair para "mustn\'t" /ˈmʌsnt/, com o primeiro T MUDO. Como as duas negativas decidem entre proibido e opcional, vale exagerá-las ao praticar: mustn\'t (proibido) × don\'t have to (opcional).',
    minimal_pairs: [
      { a: "mustn't /ˈmʌsnt/", b: "don't have to /dəʊnt ˈhæf tuː/", ipa_a: 'proibido', ipa_b: 'opcional', pt: 'as duas negativas que não se misturam' },
      { a: 'have to /ˈhæf tuː/', b: 'have /hæv/', ipa_a: 'som de F', ipa_b: 'som de V', pt: 'a redução muda a consoante' },
      { a: 'by the twelfth', b: 'before the twelfth', ipa_a: 'inclui o dia 12', ipa_b: 'exclui o dia 12', pt: 'um dia inteiro de diferença' }
    ],
    sentence: "You must reply by the twelfth, but you don't have to bring a witness."
  },

  l1: [
    {
      id: 'L1-mustnot-donthaveto', category: 'tense_aspect',
      pt_trigger: 'Você não precisa pagar.', wrong: 'You must not pay.',
      correct_forms: ["You don't have to pay.", 'You do not have to pay.'],
      why_pt: 'O português usa "não precisa" e "não pode" como se fossem próximos, e o aprendiz traduz os dois por "must not". Mas "must not" proíbe. Num contexto oficial, isso transforma uma opção em uma infração.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-gov2-mustnot', 'LEX-gov2-donthaveto']
    },
    {
      id: 'L1-may-maybe', category: 'false_friend',
      pt_trigger: 'You may bring a witness.', wrong: 'entender como "talvez tragam uma testemunha"',
      correct_forms: ['may = permitido, opcional (em texto oficial)'],
      why_pt: 'No inglês do dia a dia "may" sugere probabilidade, e o aprendiz leva essa leitura para o texto oficial. Em documento, "may" concede permissão — ler errado faz você levar documentos desnecessários ou, pior, ignorar uma opção que te beneficiava.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-gov2-maybring']
    },
    {
      id: 'L1-must-to', category: 'morphology',
      pt_trigger: 'Você deve responder.', wrong: 'You must to reply.',
      correct_forms: ['You must reply.'],
      why_pt: 'Como "have to" e "need to" levam "to", o aprendiz generaliza para "must". Mas os modais puros — must, may, can, should — são seguidos direto pela forma base.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-gov2-mustreply']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO indica obrigação?', options: ['You must reply.', 'You have to reply.', 'You are required to reply.', 'You may reply.'], answer: 'You may reply.', why: '"May" concede permissão — responder é opcional.' },
    { prompt: 'Qual significa que algo é PROIBIDO?', options: ["You don't have to pay.", 'You must not pay.', "You needn't pay.", "You're not required to pay."], answer: 'You must not pay.', why: 'As outras três dizem que pagar não é necessário; só "must not" proíbe.' },
    { prompt: 'Qual colocação está ERRADA?', options: ['miss the deadline', 'meet the deadline', 'extend the deadline', 'lose the deadline'], answer: 'lose the deadline', why: 'Prazo se "misses", não se "loses".' }
  ],

  sorting: {
    title: 'Obrigatório, opcional ou proibido?',
    bins: [
      { key: 'must', label: 'Obrigatório' },
      { key: 'optional', label: 'Opcional' },
      { key: 'forbidden', label: 'Proibido' }
    ],
    tokens: [
      { text: 'You must reply within 14 days.', bin: 'must', lexId: 'LEX-gov2-mustreply' },
      { text: 'You have to bring the originals.', bin: 'must', lexId: 'LEX-gov2-haveto' },
      { text: 'You may bring a witness.', bin: 'optional', lexId: 'LEX-gov2-maybring' },
      { text: "You don't have to pay a fee.", bin: 'optional', lexId: 'LEX-gov2-donthaveto' },
      { text: 'You must not leave the building.', bin: 'forbidden', lexId: 'LEX-gov2-mustnot' },
      { text: 'Photocopies are not accepted.', bin: 'forbidden' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você recebeu uma carta e não sabe o prazo. Pergunte o que acontece se perder.', must_use: 'LEX-gov2-deadline', models: ['What happens if I miss the deadline?', "What's the deadline, and what happens if I miss it?"] },
    { scaffold: 'high', situation_pt: 'A carta diz que você pode levar testemunha. Confirme se é obrigatório.', must_use: 'LEX-gov2-maybring', models: ['It says I may bring a witness — is that required?', 'Do I have to bring a witness, or may I?'] },
    { scaffold: 'mid', situation_pt: 'Você é o funcionário. Explique que pagar não é necessário, sem sugerir que é proibido.', must_use: 'LEX-gov2-donthaveto', models: ["You don't have to pay a fee — it's free for this application.", "You can pay online if you prefer, but you don't have to."] },
    { scaffold: 'mid', situation_pt: 'Explique o prazo de forma que inclua o próprio dia final.', must_use: 'LEX-gov2-bythetwelfth', models: ['You must reply by the twelfth — the twelfth counts.', 'Send it by the twelfth at the latest.'] },
    { scaffold: 'low', situation_pt: 'No fim do atendimento, reformule tudo o que você entendeu para o funcionário confirmar.', must_use: 'LEX-gov2-sojusttoconfirm', models: ['So just to confirm: reply by the twelfth, bring the originals, and the witness is optional.', 'So just to confirm — I have to send it by Friday, and photocopies are not accepted?'] },
    { scaffold: 'low', situation_pt: 'Escreva o aviso oficial que explica o que acontece se a pessoa não responder.', must_use: 'LEX-gov2-failureto', models: ['Failure to respond within fourteen days will result in your application being closed.', 'Failure to attend may result in cancellation of your appointment.'] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "You must reply within fourteen days — that gives you until the twelfth. What happens if I miss the deadline? Your application will be closed and you have to start again. It says I may bring a witness. May means optional: you can if you want to, but you don't have to. So just to confirm: reply by the twelfth, bring originals, witness optional.",
    translation_pt: 'Você deve responder em até quatorze dias — isso te dá até o dia doze. O que acontece se eu perder o prazo? Seu pedido será encerrado e você tem que começar de novo. Diz que eu posso trazer uma testemunha. "May" significa opcional: você pode se quiser, mas não precisa. Só para confirmar: responder até o dia doze, trazer originais, testemunha opcional.',
    tips_pt: 'Repare no contraste central: "you have to" (obrigatório) contra "you don\'t have to" (opcional). E treine a redução de "have to" para /hæf tuː/ — é assim que sai na fala real de um atendimento.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Você recebeu uma carta oficial em inglês. Escreva um resumo para um amigo brasileiro explicando: o que ele é obrigado a fazer, o que é opcional, o que é proibido, e qual é o prazo.',
    prompt_en: 'Summarise an official letter for a friend: what is required, what is optional, what is forbidden, and the deadline.',
    goal: 'Seu amigo saber exatamente o que fazer sem precisar ler a carta original.',
    min_length: 70,
    required_items: ['LEX-gov2-mustreply', 'LEX-gov2-donthaveto', 'LEX-gov2-deadline', 'LEX-gov2-sojusttoconfirm'],
    model_answers: [
      "Here's what the letter says. You must reply within fourteen days of the date on the letter, so the deadline is the twelfth — and the twelfth itself still counts. You have to bring the original documents; photocopies are not accepted, so don't waste time at the photocopier. You may bring a witness, but that one is optional — you don't have to. And you must not leave the building once the interview starts. If you miss the deadline, the application is closed and you start again from scratch. When you get there, say 'so just to confirm' and repeat it all back to them."
    ]
  },

  resources: [
    {
      title: 'GOV.UK — cartas e guias oficiais reais', provider: 'wikipedia', media: 'video', role: 'listening',
      url: 'https://www.gov.uk/',
      level: 'A2–B1', duration: '10 min', accent: 'BrE', transcript: false,
      why_pt: 'Documentos autênticos com exatamente estes modais. Ler um guia real e classificar cada instrução em obrigatório, opcional ou proibido é o exercício mais direto que existe para este módulo.'
    },
    {
      title: 'BBC Learning English — Everyday English: modals of obligation', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/lower-intermediate',
      level: 'A2–B1', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Trata must, have to e mustn\'t com transcrição — a diferença entre proibição e ausência de obrigação em contexto falado.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: modals', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, transcrição exata e foco em modais — bom para automatizar a redução de "have to" e a contração "mustn\'t".'
    }
  ]
});
