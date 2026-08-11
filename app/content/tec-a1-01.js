/* TEC-A1-01 · Devices and Basic Actions (A1) — trilha central, tecnologia
   Pré-requisito de TEC-A2-01 e de PRG-A2-01. O foco é o imperativo das
   instruções de interface, que é o inglês que o aluno mais lê por dia. */
Content.register({
  id: 'TEC-A1-01',
  minutes: 14, difficulty: 1,

  objectives: [
    { en: 'I can follow instructions on a screen in English.', pt: 'Consigo seguir instruções de tela em inglês.', skill: 'reading' },
    { en: 'I can tell someone how to do something on a device, step by step.', pt: 'Consigo dizer a alguém como fazer algo num aparelho, passo a passo.', skill: 'speaking_production' },
    { en: 'I can describe a simple problem with a device.', pt: 'Consigo descrever um problema simples num aparelho.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Seu celular está em inglês ou em português?',
    prompt_en: 'Is your phone in English or in Portuguese?',
    options: ['Em português', 'Em inglês', 'Já mudei e voltei', 'Nunca pensei nisso']
  },

  audio: {
    accent: 'AmE', wpm: 115,
    lines: [
      { speaker: 'You', text: 'Dad, the printer isn\'t working again.', me: true },
      { speaker: 'Dad', text: 'Is it plugged in?' },
      { speaker: 'You', text: 'Yes. The screen says "offline".', me: true },
      { speaker: 'Dad', text: 'Okay. Turn it off, wait ten seconds, and turn it on again.' },
      { speaker: 'You', text: 'Done. Still offline.', me: true },
      { speaker: 'Dad', text: 'Open the settings on your laptop. Click on "Printers".' },
      { speaker: 'You', text: 'Okay, I clicked on it. Now what?', me: true },
      { speaker: 'Dad', text: 'Do you see the printer in the list? Select it and press "Connect".' },
      { speaker: 'You', text: 'It\'s asking for a password.', me: true },
      { speaker: 'Dad', text: 'Type the one on the sticker, under the printer.' },
      { speaker: 'You', text: 'That worked! It\'s printing. Thanks — you\'re a lifesaver.', me: true },
      { speaker: 'Dad', text: 'Anytime. Now save your work before it crashes again.' }
    ]
  },

  text: {
    genre: 'article', title: 'The English you already read every day', coverage: 96,
    body: [
      'You probably read more English than you think. Every phone, laptop and app is full of it: Save. Delete. Sign in. [[Turn off]]. Most learners scroll past these words for years without ever learning them properly, because the buttons are in familiar places and you can operate the machine by memory rather than by reading.',
      'That works until the moment something breaks — and then the instructions are the only thing that can help you, and they are all in English.',
      'The grammar here is the simplest in the language: the imperative. You take the verb, put nothing in front of it, and that is the whole instruction. "[[Click on]] Settings." "[[Press]] Connect." "[[Type]] your password." No subject, no auxiliary, no ending. It is the one place where English is shorter than Portuguese.',
      'The verbs themselves are worth separating, because Portuguese blurs two of them. In English you [[click on]] something with a mouse, but you [[press]] a physical button and you [[tap]] a touchscreen. Portuguese uses "apertar" and "clicar" more loosely, so learners say "press the link" where a native says "click the link".',
      'Then there are the on/off pairs, which are phrasal verbs and behave in a way that surprises people: "[[turn off]] the printer" and "turn the printer off" are both correct. The object can go in the middle. But if the object is a pronoun, it MUST go in the middle: "turn it off", never "turn off it".',
      'Finally, the two verbs that describe failure. A device that is [[not working]] has stopped doing its job. A program that [[crashes]] closes suddenly by itself. And a screen that [[freezes]] stops responding while staying visible. Knowing which one to say gets you help faster, because it tells the other person where to look — which is, in the end, the only reason any of this vocabulary {{matters}}.'
    ],
    glossary: [
      { word: 'matters', en: 'is important; has real consequences', pt: 'importa, faz diferença' }
    ],
    translation_pt: 'Você provavelmente lê mais inglês do que imagina. Todo celular, laptop e aplicativo está cheio dele: Save. Delete. Sign in. Turn off. A maioria dos aprendizes passa anos rolando por essas palavras sem nunca aprendê-las direito, porque os botões estão em lugares familiares e dá para operar a máquina de memória, não pela leitura. Isso funciona até o momento em que algo quebra — e aí as instruções são a única coisa que pode te ajudar, e estão todas em inglês. A gramática aqui é a mais simples da língua: o imperativo. Pega o verbo, não põe nada na frente, e essa é a instrução inteira. "Click on Settings." "Press Connect." "Type your password." Sem sujeito, sem auxiliar, sem terminação. É o único lugar onde o inglês é mais curto que o português. Os verbos em si merecem separação, porque o português mistura dois deles. Em inglês você "clica em" algo com o mouse, mas "aperta" um botão físico e "toca" numa tela sensível. O português usa "apertar" e "clicar" de forma mais solta, então o aprendiz diz "press the link" onde o nativo diz "click the link". Depois vêm os pares de ligar/desligar, que são phrasal verbs e se comportam de um jeito que surpreende: "turn off the printer" e "turn the printer off" estão os dois certos. O objeto pode ir no meio. Mas se o objeto é um pronome, ele TEM que ir no meio: "turn it off", nunca "turn off it". Por fim, os dois verbos que descrevem falha. Um aparelho que está "not working" parou de fazer o seu trabalho. Um programa que "crashes" fecha sozinho de repente. E uma tela que "freezes" para de responder mas continua visível. Saber qual dizer traz ajuda mais rápido, porque diz à outra pessoa onde procurar — o que é, no fim, a única razão pela qual todo esse vocabulário importa.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do learners not learn interface English properly?',
      options: [
        { text: 'Because it is too difficult.', correct: false },
        { text: 'Because they operate devices by memory instead of reading.', correct: true, feedback: 'Isso: os botões estão em lugares conhecidos, então ninguém precisa ler — até quebrar.' },
        { text: 'Because the words change too often.', correct: false }
      ], answer: 'Because they operate devices by memory instead of reading.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the grammar of a screen instruction?',
      options: [
        { text: 'The imperative — just the verb, with no subject.', correct: true },
        { text: 'The present continuous.', correct: false },
        { text: 'A question with an auxiliary.', correct: false }
      ], answer: 'The imperative — just the verb, with no subject.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Where must a pronoun go in "turn off"?',
      options: [
        { text: 'In the middle: turn it off.', correct: true },
        { text: 'At the end: turn off it.', correct: false },
        { text: 'Either position works.', correct: false }
      ], answer: 'In the middle: turn it off.', evidence: 'it MUST go in the middle'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say knowing "crash" vs "freeze" gets you help faster?',
      options: [
        { text: 'Because it sounds more advanced.', correct: false },
        { text: 'Because it tells the other person where to look for the problem.', correct: true },
        { text: 'Because technicians only accept English.', correct: false }
      ], answer: 'Because it tells the other person where to look for the problem.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says the imperative is one of the harder structures in English.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'the simplest in the language'
    }
  ],

  items: [
    {
      id: 'LEX-tec1-clickon', form: 'click on', type: 'phrasal_verb', pattern: 'click on + [ITEM NA TELA]',
      ipa: '/ˈklɪk ɒn/',
      meaning_en: 'Select something on screen with a mouse.', meaning_pt: 'clicar em',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Com mouse. "Click on Settings" ou só "Click Settings" — as duas formas existem. Para tela sensível ao toque, o verbo é "tap".',
      common_errors: ['click in Settings', 'press the link'],
      examples: [
        { en: 'Open the settings and click on "Printers".', pt: 'Abra as configurações e clique em "Impressoras".' },
        { en: 'Click on the blue button.', pt: 'Clique no botão azul.' }
      ]
    },
    {
      id: 'LEX-tec1-press', form: 'press', type: 'single_word', ipa: '/pres/',
      meaning_en: 'Push a physical button.', meaning_pt: 'apertar',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Para botões FÍSICOS: press the power button, press Enter. Para links e ícones na tela, o verbo é "click" ou "tap".',
      common_errors: ['press the link', 'press on the icon'],
      examples: [
        { en: 'Select it and press "Connect".', pt: 'Selecione e aperte "Conectar".' },
        { en: 'Press the power button for five seconds.', pt: 'Aperte o botão de ligar por cinco segundos.' }
      ]
    },
    {
      id: 'LEX-tec1-type', form: 'type', type: 'single_word', ipa: '/taɪp/',
      meaning_en: 'Enter text using a keyboard.', meaning_pt: 'digitar',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Digitar é "type", não "write" nem "digit". "Write" é escrever no sentido de compor; "digit" nem é verbo em inglês.',
      common_errors: ['digit your password', 'write your password (num campo)'],
      examples: [
        { en: 'Type the one on the sticker.', pt: 'Digite a que está no adesivo.' },
        { en: 'Type your email and press Enter.', pt: 'Digite seu e-mail e aperte Enter.' }
      ]
    },
    {
      id: 'LEX-tec1-turnoff', form: 'turn off', type: 'phrasal_verb', pattern: 'turn + [COISA] + off',
      ipa: '/ˈtɜːn ˈɒf/',
      meaning_en: 'Switch a device off.', meaning_pt: 'desligar',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Separável: "turn off the printer" e "turn the printer off" valem os dois. Mas com pronome o objeto vai OBRIGATORIAMENTE no meio: "turn it off", nunca "turn off it".',
      common_errors: ['turn off it', 'disconnect the printer (para desligar)'],
      examples: [
        { en: 'Turn it off, wait ten seconds, and turn it on again.', pt: 'Desligue, espere dez segundos e ligue de novo.' },
        { en: 'Could you turn off the TV?', pt: 'Você poderia desligar a TV?' }
      ]
    },
    {
      id: 'LEX-tec1-pluggedin', form: 'plugged in', type: 'chunk', ipa: '/ˈplʌɡd ˈɪn/',
      meaning_en: 'Connected to electricity.', meaning_pt: 'ligado na tomada',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'A primeira pergunta de qualquer suporte técnico do mundo: "Is it plugged in?". Diferente de "turned on" — pode estar na tomada e desligado.',
      common_errors: ['connected in the plug', 'is it in the energy'],
      examples: [
        { en: 'Is it plugged in?', pt: 'Está ligado na tomada?' },
        { en: "The laptop isn't plugged in, that's why.", pt: 'O laptop não está na tomada, é por isso.' }
      ]
    },
    {
      id: 'LEX-tec1-isntworking', form: "isn't working", type: 'chunk', pattern: '[COISA] + isn\'t working',
      ipa: '/ˈɪznt ˈwɜːkɪŋ/',
      meaning_en: 'Say a device has stopped doing its job.', meaning_pt: 'não está funcionando',
      register: 'informal', freq: 'high', functions: ['reporting_problem'],
      usage_note: 'A descrição genérica de falha. Mais preciso: "it crashed" (fechou sozinho) ou "it froze" (travou na tela). "Doesn\'t work" descreve algo que nunca funcionou.',
      common_errors: ["isn't functioning", 'is not works'],
      examples: [
        { en: "Dad, the printer isn't working again.", pt: 'Pai, a impressora não está funcionando de novo.' },
        { en: "My wifi isn't working.", pt: 'Meu wi-fi não está funcionando.' }
      ],
      cloze: "isn't working"
    },
    {
      id: 'LEX-tec1-crash', form: 'crash', type: 'single_word', ipa: '/kræʃ/',
      meaning_en: 'When a program closes suddenly by itself.', meaning_pt: 'fechar sozinho, quebrar (programa)',
      register: 'informal', freq: 'high',
      usage_note: 'Programa que fecha de repente: "the app crashed". Distinto de "freeze", que trava sem fechar. Também substantivo: "a crash".',
      common_errors: ['the app closed alone', 'the app broke'],
      examples: [
        { en: 'Save your work before it crashes again.', pt: 'Salve seu trabalho antes que feche sozinho de novo.' },
        { en: 'The app crashed when I opened the file.', pt: 'O aplicativo fechou sozinho quando abri o arquivo.' }
      ]
    },
    {
      id: 'LEX-tec1-charger', form: 'charger', type: 'single_word', ipa: '/ˈtʃɑːdʒə/',
      meaning_en: 'The cable and plug that charge a device.', meaning_pt: 'carregador',
      register: 'informal', freq: 'high',
      usage_note: 'O verbo é "charge": "I need to charge my phone." Bateria acabando é "my battery is low"; acabada é "my phone died".',
      common_errors: ['charge (para o objeto)', 'loader'],
      examples: [
        { en: 'Have you got a charger? My battery is low.', pt: 'Você tem um carregador? Minha bateria está baixa.' },
        { en: 'I left my charger at home.', pt: 'Esqueci meu carregador em casa.' }
      ]
    },
    {
      id: 'LEX-tec1-saveyourwork', form: 'save your work', type: 'chunk', ipa: '/ˈseɪv jɔː ˈwɜːk/',
      meaning_en: 'Store what you have done so it is not lost.', meaning_pt: 'salvar o que você fez',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: '"Save" é salvar arquivo; "save" também é economizar. Oposto útil: "I lost everything" quando não deu tempo.',
      common_errors: ['save the work of you', 'guard your work'],
      examples: [
        { en: 'Now save your work before it crashes again.', pt: 'Agora salve seu trabalho antes que feche sozinho de novo.' },
        { en: 'Did you save your work?', pt: 'Você salvou seu trabalho?' }
      ]
    },
    {
      id: 'LEX-tec1-youarealifesaver', form: "You're a lifesaver", type: 'chunk', ipa: '/jɔːr ə ˈlaɪfseɪvə/',
      meaning_en: 'Thank someone who solved a real problem for you.', meaning_pt: 'Você me salvou.',
      register: 'informal', freq: 'high', functions: ['thanking'],
      usage_note: 'Agradecimento caloroso e informal, perfeito para quem resolveu um problema técnico. Resposta típica: "Anytime" ou "No worries".',
      common_errors: ['You are a life saver of me', "You're my savior"],
      examples: [
        { en: "That worked! Thanks — you're a lifesaver.", pt: 'Funcionou! Obrigado — você me salvou.' },
        { en: "You're a lifesaver, honestly.", pt: 'Você me salvou, sério.' }
      ]
    }
  ],

  recycled: ['LEX-pol-couldyou', 'LEX-fun-gotit', 'LEX-pol-thanksalot', 'LEX-hom1-thereisnta', 'LEX-day6-whathappened'],

  grammar: {
    id: 'GRM-imperative-phrasal-order',
    name_pt: 'O imperativo e a ordem dos phrasal verbs separáveis',
    noticing: [
      '[[Turn]] it off, [[wait]] ten seconds, and [[turn]] it on again.',
      '[[Open]] the settings on your laptop.',
      '[[Click]] on "Printers".',
      '[[Type]] the one on the sticker.'
    ],
    question: 'Nas quatro frases, o que vem ANTES do verbo? E na primeira, onde está o "it" em relação a "turn" e "off"?',
    rule_pt: 'O imperativo é só o verbo na forma base, sem sujeito e sem auxiliar: Click. Press. Type. Open. Save. Para a negativa, acrescente "don\'t": Don\'t close the window. É a estrutura das instruções de tela, das receitas e das placas. Phrasal verbs separáveis como "turn off" e "turn on" aceitam o objeto em dois lugares: "turn off the printer" ou "turn the printer off". Mas quando o objeto é um pronome (it, them), ele tem de ficar no meio: "turn it off" — "turn off it" está errado. E cuidado com os verbos de tela: click ou tap para o que está na tela, press para botão físico, type para texto.',
    practice: [
      { stem: '___ on "Settings".', answer: 'Click', pt: 'Clique em "Configurações".' },
      { stem: '___ your password and press Enter.', answer: 'Type', pt: 'Digite sua senha e aperte Enter.' },
      { stem: 'Turn ___ off and wait ten seconds.', answer: 'it', pt: 'Desligue e espere dez segundos.' },
      { stem: '___ your work before you close it.', answer: 'Save', pt: 'Salve seu trabalho antes de fechar.' },
      { stem: 'Is it ___ in?', answer: 'plugged', pt: 'Está ligado na tomada?' }
    ]
  },

  pronunciation: {
    focus: 'O -ed de "plugged" e a ligação entre verbo e partícula',
    tip_pt: '"Plugged" termina em /d/ e é UMA sílaba: /plʌɡd/ — não "plug-ued". E nos phrasal verbs, o verbo cola na partícula: "turn it off" sai /ˈtɜːnɪˈtɒf/, com o /t/ ligando na vogal seguinte. Separar as três palavras com pausas é o que faz a frase soar soletrada.',
    minimal_pairs: [
      { a: 'plugged /plʌɡd/', b: 'plug-ued /ˈplʌɡid/', ipa_a: 'uma sílaba', ipa_b: '✗ duas', pt: 'o -ed não vira sílaba aqui' },
      { a: 'turn it off (ligado)', b: 'turn / it / off', ipa_a: '/ˈtɜːnɪˈtɒf/', ipa_b: '✗ separado', pt: 'o /t/ liga na vogal' },
      { a: 'crash /kræʃ/', b: 'crashe /ˈkræʃi/', ipa_a: 'sem vogal final', ipa_b: '✗', pt: 'termina no /ʃ/ e para' }
    ],
    sentence: "Turn it off, check that it's plugged in, and turn it on again."
  },

  l1: [
    {
      id: 'L1-press-the-link', category: 'collocation',
      pt_trigger: 'Aperte no link.', wrong: 'Press the link.',
      correct_forms: ['Click the link.', 'Click on the link.', 'Tap the link.'],
      why_pt: 'O português usa "apertar" tanto para botão físico quanto para item de tela. O inglês separa: press só para botão físico, click para mouse, tap para toque.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-tec1-clickon', 'LEX-tec1-press']
    },
    {
      id: 'L1-turn-off-it', category: 'word_order',
      pt_trigger: 'Desligue ele.', wrong: 'Turn off it.',
      correct_forms: ['Turn it off.'],
      why_pt: 'O português põe o pronome depois do verbo inteiro. Em inglês, com phrasal verb separável, o pronome tem de ficar entre o verbo e a partícula — é uma regra sem exceção e o erro é imediatamente audível.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-tec1-turnoff']
    },
    {
      id: 'L1-digit-password', category: 'false_friend',
      pt_trigger: 'Digite sua senha.', wrong: 'Digit your password.',
      correct_forms: ['Type your password.', 'Enter your password.'],
      why_pt: '"Digitar" puxa "digit", que em inglês é apenas o substantivo "algarismo" e não existe como verbo. O verbo correto é "type" — ou "enter" na linguagem de formulário.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-tec1-type']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual verbo NÃO serve para algo na tela?', options: ['click', 'tap', 'select', 'press'], answer: 'press', why: '"Press" é para botão físico. Na tela, use click, tap ou select.' },
    { prompt: 'Qual frase está ERRADA?', options: ['Turn it off.', 'Turn off the printer.', 'Turn the printer off.', 'Turn off it.'], answer: 'Turn off it.', why: 'Com pronome, o objeto vai obrigatoriamente no meio: turn it off.' },
    { prompt: 'Qual NÃO descreve um aparelho com problema?', options: ["isn't working", 'crashed', 'froze', 'plugged in'], answer: 'plugged in', why: '"Plugged in" só diz que está na tomada — não indica problema nenhum.' }
  ],

  sorting: {
    title: 'Qual verbo para qual ação?',
    bins: [
      { key: 'screen', label: 'Na tela' },
      { key: 'physical', label: 'Botão físico' },
      { key: 'keyboard', label: 'No teclado' }
    ],
    tokens: [
      { text: 'click on the icon', bin: 'screen', lexId: 'LEX-tec1-clickon' },
      { text: 'tap the link', bin: 'screen' },
      { text: 'select the printer', bin: 'screen' },
      { text: 'press the power button', bin: 'physical', lexId: 'LEX-tec1-press' },
      { text: 'press Enter', bin: 'physical' },
      { text: 'type your password', bin: 'keyboard', lexId: 'LEX-tec1-type' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Avise que a impressora parou de funcionar.', must_use: 'LEX-tec1-isntworking', models: ["The printer isn't working.", "The printer isn't working again, sorry."] },
    { scaffold: 'high', situation_pt: 'Dê a primeira instrução de qualquer suporte técnico: desligar e ligar.', must_use: 'LEX-tec1-turnoff', models: ['Turn it off, wait ten seconds, and turn it on again.', 'Turn it off and on again.'] },
    { scaffold: 'mid', situation_pt: 'Explique a um colega onde clicar para achar as impressoras.', must_use: 'LEX-tec1-clickon', models: ['Open the settings and click on "Printers".', 'Click on the icon at the top right.'] },
    { scaffold: 'mid', situation_pt: 'Sua bateria está acabando numa reunião. Peça ajuda ao colega ao lado.', must_use: 'LEX-tec1-charger', models: ['Have you got a charger? My battery is low.', 'Sorry — do you have a charger I could borrow?'] },
    { scaffold: 'low', situation_pt: 'Escreva as três instruções para alguém conectar-se a uma impressora nova.', must_use: 'LEX-tec1-type', models: ['Open the settings, click on "Printers", select the new one and type the password on the sticker.', 'Click on "Add printer", select it from the list, and type the password.'] },
    { scaffold: 'low', situation_pt: 'Alguém resolveu seu problema técnico depois de vinte minutos. Agradeça de verdade.', must_use: 'LEX-tec1-youarealifesaver', models: ["That worked! Thanks — you're a lifesaver.", "You're a lifesaver, honestly. I'd have been stuck all afternoon."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "The printer isn't working again. Is it plugged in? Yes, but the screen says offline. Okay — turn it off, wait ten seconds, and turn it on again. Now open the settings, click on Printers, select it and press Connect. Type the password on the sticker. That worked! Thanks, you're a lifesaver.",
    translation_pt: 'A impressora não está funcionando de novo. Está ligada na tomada? Sim, mas a tela diz offline. Certo — desligue, espere dez segundos e ligue de novo. Agora abra as configurações, clique em Impressoras, selecione e aperte Conectar. Digite a senha do adesivo. Funcionou! Obrigado, você me salvou.',
    tips_pt: 'Repare que os imperativos vêm em cadeia, sem sujeito nenhum: turn, wait, turn, open, click, select, press, type. Não acrescente "you" na frente. E ligue "turn it off" numa palavra só, sem pausas entre as três.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem explicando a um amigo, passo a passo, como fazer algo no computador ou no celular — conectar a uma impressora, mudar uma senha, instalar um app. Use pelo menos cinco imperativos.',
    prompt_en: 'Write step-by-step instructions for a friend to do something on a device.',
    goal: 'A pessoa conseguir seguir os passos sem perguntar mais nada.',
    min_length: 60,
    required_items: ['LEX-tec1-clickon', 'LEX-tec1-type', 'LEX-tec1-turnoff', 'LEX-tec1-saveyourwork'],
    model_answers: [
      "Okay, here's what to do. First, check that the printer is plugged in — that's usually the problem. If it is, turn it off, wait ten seconds and turn it on again. Then open the settings on your laptop and click on \"Printers\". You should see it in the list. Select it and press \"Connect\". It will ask for a password: type the one on the sticker under the printer. Save your work before you try to print, just in case it crashes. Message me if it still isn't working."
    ]
  },

  resources: [
    {
      title: 'Mude o seu celular para inglês por uma semana', provider: 'wikipedia', media: 'video', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/User_interface',
      level: 'A1–A2', duration: '5 min', accent: 'general', transcript: false,
      why_pt: 'A tarefa de input mais barata que existe: você já usa o aparelho horas por dia, e trocar o idioma transforma isso em exposição constante ao vocabulário exato deste módulo.'
    },
    {
      title: 'BBC Learning English — English You Need: technology', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Traz o vocabulário de aparelhos e problemas técnicos em contexto falado, com transcrição para conferir os phrasal verbs.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English, Lesson 12', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Uma apresentadora só, fala pausada e transcrição exata — repita as instruções em imperativo frase por frase, sem acrescentar sujeito.'
    }
  ]
});
