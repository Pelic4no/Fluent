/* GOV-A2-01 · Filling In Forms and Applications (A2) — trilha central, burocracia
   Baixa frequencia conversacional, altissimo custo de erro. Pre-requisito de
   GOV-B1-01, HEA-B1-03 e EDU-B1-01. */
Content.register({
  id: 'GOV-A2-01',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can understand what each field of an official form is asking.', pt: 'Consigo entender o que cada campo de um formulário oficial está pedindo.', skill: 'reading' },
    { en: 'I can write my name and address in the order English forms expect.', pt: 'Consigo escrever nome e endereço na ordem que os formulários em inglês esperam.', skill: 'writing' },
    { en: 'I can ask for help with a field I do not understand.', pt: 'Consigo pedir ajuda com um campo que não entendi.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Num formulário em inglês, o campo "Surname" pede o quê?',
    prompt_en: 'On an English form, what does "Surname" ask for?',
    options: ['Meu primeiro nome', 'Meu sobrenome', 'Meu apelido', 'Não tenho certeza']
  },

  audio: {
    accent: 'BrE', wpm: 120,
    lines: [
      { speaker: 'Clerk', text: 'Right, I just need you to fill in this form.' },
      { speaker: 'You', text: 'Sure. Sorry, what goes in "surname"?', me: true },
      { speaker: 'Clerk', text: 'Your family name. First name goes above it.' },
      { speaker: 'You', text: 'Got it. And "date of birth" — is that day first or month first?', me: true },
      { speaker: 'Clerk', text: 'Day, month, year here. Some forms do it the other way, so always check.' },
      { speaker: 'You', text: 'Right. What about "marital status"?', me: true },
      { speaker: 'Clerk', text: 'Single, married, divorced — just tick the box.' },
      { speaker: 'You', text: 'And this one says "N/A". What does that mean?', me: true },
      { speaker: 'Clerk', text: 'Not applicable — leave it blank if it does not apply to you.' },
      { speaker: 'You', text: 'One more thing — do I need to sign at the bottom?', me: true },
      { speaker: 'Clerk', text: 'Yes, sign and date it. Print your name underneath as well.' },
      { speaker: 'You', text: 'Done. Thanks for walking me through it.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Forms are a dialect, and nobody teaches it', coverage: 95,
    body: [
      'Official forms use a version of English that appears almost nowhere else. The words are short, the instructions are compressed, and a single misread field can mean a rejected application, a wrong appointment, or a document with your name spelled backwards.',
      'The most common trap is the name itself. [[Surname]] means family name — the one Brazilians would call "sobrenome". [[First name]] (or "given name") is the one your friends use. English-speaking forms almost always put first name first and surname second, which is the opposite order of how Brazilian documents often list you. If a form asks for "full name as it appears in your passport", copy it letter by letter, including the order.',
      'Dates are the second trap, and this one has no safe default. Britain and most of Europe write day/month/year; the United States writes month/day/year. On 03/04, half the world reads March the fourth and the other half reads the third of April. When a form does not label its boxes, ask — "[[Is that day first or month first?]]" is a completely normal question.',
      'A handful of abbreviations do a lot of work. [[N/A]] means "not applicable" and is what you write in a field that does not apply to you. "DOB" is date of birth. "[[Tick the box]]" (British) or "check the box" (American) means mark it with a ✓.',
      'Then there is the instruction that confuses almost everyone: "[[in block capitals]]", or "please print". It does not mean use a printer. It means write in separate capital letters rather than joined-up handwriting, so a stranger can read your name without guessing.',
      'And at the bottom, two verbs that are not the same. To [[sign]] is to write your signature; to "print your name" is to write it again, legibly, underneath. Forms ask for both because a signature proves who you are and rarely proves {{legible}} what you are called.'
    ],
    glossary: [
      { word: 'legible', en: 'clear enough to read', pt: 'legível' }
    ],
    translation_pt: 'Formulários oficiais usam uma versão do inglês que quase não aparece em nenhum outro lugar. As palavras são curtas, as instruções são comprimidas, e um único campo mal lido pode significar um pedido recusado, uma consulta na data errada, ou um documento com o seu nome invertido. A armadilha mais comum é o próprio nome. "Surname" significa nome de família — o que um brasileiro chamaria de sobrenome. "First name" (ou "given name") é aquele que seus amigos usam. Formulários em inglês quase sempre põem o primeiro nome antes e o sobrenome depois, ordem oposta à de muitos documentos brasileiros. Se um formulário pede "nome completo como aparece no passaporte", copie letra por letra, inclusive a ordem. Datas são a segunda armadilha, e esta não tem padrão seguro. O Reino Unido e a maior parte da Europa escrevem dia/mês/ano; os Estados Unidos escrevem mês/dia/ano. Em 03/04, metade do mundo lê 4 de março e a outra metade lê 3 de abril. Quando o formulário não identifica as caixas, pergunte — "Is that day first or month first?" é uma pergunta completamente normal. Um punhado de abreviações faz muito trabalho. "N/A" significa "não se aplica" e é o que se escreve num campo que não vale para você. "DOB" é data de nascimento. "Tick the box" (britânico) ou "check the box" (americano) significa marcar com um ✓. Depois vem a instrução que confunde quase todo mundo: "in block capitals", ou "please print". Não significa usar impressora. Significa escrever em letras maiúsculas separadas em vez de letra cursiva, para que um desconhecido consiga ler o seu nome sem adivinhar. E no fim, dois verbos que não são a mesma coisa. "Sign" é assinar; "print your name" é escrever o nome de novo, legível, embaixo. Formulários pedem os dois porque uma assinatura prova quem você é e raramente prova de forma legível como você se chama.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer call form English "a dialect"?',
      options: [
        { text: 'Because it is spoken in only one country.', correct: false },
        { text: 'Because it uses compressed language that appears almost nowhere else.', correct: true, feedback: 'Isso: é um registro próprio, e ninguém o ensina explicitamente.' },
        { text: 'Because it is very old-fashioned.', correct: false }
      ], answer: 'Because it uses compressed language that appears almost nowhere else.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "surname" mean?',
      options: [
        { text: 'Family name', correct: true },
        { text: 'First name', correct: false },
        { text: 'Nickname', correct: false }
      ], answer: 'Family name'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "in block capitals" ask you to do?',
      options: [
        { text: 'Use a printer.', correct: false },
        { text: 'Write in separate capital letters.', correct: true },
        { text: 'Write in cursive.', correct: false }
      ], answer: 'Write in separate capital letters.', evidence: 'write in separate capital letters rather than joined-up handwriting'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why do forms ask you to both sign and print your name?',
      options: [
        { text: 'Because a signature proves identity but is often unreadable.', correct: true },
        { text: 'Because it is a legal requirement everywhere.', correct: false },
        { text: 'Because it doubles the security.', correct: false }
      ], answer: 'Because a signature proves identity but is often unreadable.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says there is a safe default order for writing dates internationally.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'this one has no safe default'
    }
  ],

  items: [
    {
      id: 'LEX-gov1-surname', form: 'surname', type: 'single_word', ipa: '/ˈsɜːneɪm/',
      meaning_en: 'Your family name.', meaning_pt: 'sobrenome',
      register: 'formal', freq: 'high',
      usage_note: 'Sinônimos em formulários: "family name", "last name". O oposto é "first name" ou "given name". Note que "last name" não significa o último nome que você usa, mas o de família.',
      common_errors: ['sobrenome como first name', 'surname = nome completo'],
      examples: [
        { en: 'Sorry, what goes in "surname"?', pt: 'Desculpa, o que vai em "surname"?' },
        { en: 'Please write your surname in block capitals.', pt: 'Por favor escreva seu sobrenome em letras maiúsculas.' }
      ],
      accept: ['last name', 'family name']
    },
    {
      id: 'LEX-gov1-firstname', form: 'first name', type: 'single_word', ipa: '/ˈfɜːst neɪm/',
      meaning_en: 'Your given name, the one people call you by.', meaning_pt: 'primeiro nome',
      register: 'neutral', freq: 'high',
      usage_note: 'Também "given name" em documentos internacionais. Em formulários em inglês vem quase sempre ANTES do sobrenome — ordem oposta à de muitos documentos brasileiros.',
      common_errors: ['first name = nome completo', 'name = só o primeiro'],
      examples: [
        { en: 'Your family name. First name goes above it.', pt: 'Seu nome de família. O primeiro nome vai acima dele.' },
        { en: 'First name, then surname.', pt: 'Primeiro nome, depois sobrenome.' }
      ],
      accept: ['given name']
    },
    {
      id: 'LEX-gov1-dateofbirth', form: 'date of birth', type: 'chunk', ipa: '/ˈdeɪt əv ˈbɜːθ/',
      meaning_en: 'The day you were born.', meaning_pt: 'data de nascimento',
      register: 'formal', freq: 'high',
      usage_note: 'Abreviado como "DOB" em formulários. Sempre confira a ordem dos campos: dia/mês (Reino Unido) ou mês/dia (Estados Unidos).',
      common_errors: ['birth date como uma palavra', 'birthday (que é a data comemorada)'],
      examples: [
        { en: 'And "date of birth" — is that day first or month first?', pt: 'E "data de nascimento" — é dia primeiro ou mês primeiro?' },
        { en: 'Please enter your date of birth.', pt: 'Por favor insira sua data de nascimento.' }
      ],
      cloze: 'date of birth'
    },
    {
      id: 'LEX-gov1-isthatdayfirst', form: 'Is that day first or month first?', type: 'chunk',
      ipa: '/ɪz ðæt ˈdeɪ ˈfɜːst ɔː ˈmʌnθ ˈfɜːst/',
      meaning_en: 'Ask which date format a form uses.', meaning_pt: 'É dia primeiro ou mês primeiro?',
      register: 'neutral', freq: 'mid', functions: ['clarifying'],
      usage_note: 'Pergunta perfeitamente normal e que evita um erro caro. Reino Unido usa dia/mês; Estados Unidos, mês/dia.',
      common_errors: ['Is the day before the month?', 'What is the format?'],
      examples: [
        { en: 'Is that day first or month first?', pt: 'É dia primeiro ou mês primeiro?' },
        { en: 'Sorry — day first or month first?', pt: 'Desculpa — dia primeiro ou mês primeiro?' }
      ],
      cloze: 'day first or month first'
    },
    {
      id: 'LEX-gov1-fillinaform', form: 'fill in a form', type: 'chunk', ipa: '/ˈfɪl ɪn ə ˈfɔːm/',
      meaning_en: 'Complete a form by writing the information.', meaning_pt: 'preencher um formulário',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Britânico "fill in", americano "fill out" — os dois totalmente aceitos. Nunca "fill the form" sem preposição, nem "complete with".',
      common_errors: ['fill the form', 'complete the form with your data'],
      examples: [
        { en: 'I just need you to fill in this form.', pt: 'Só preciso que você preencha este formulário.' },
        { en: 'Could you fill out this form, please?', pt: 'Você poderia preencher este formulário, por favor?' }
      ],
      accept: ['fill out a form'],
      cloze: 'fill in'
    },
    {
      id: 'LEX-gov1-tickthebox', form: 'tick the box', type: 'chunk', ipa: '/ˈtɪk ðə ˈbɒks/',
      meaning_en: 'Mark a small square with a ✓.', meaning_pt: 'marcar a caixinha',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Britânico "tick", americano "check". A instrução "tick all that apply" significa que você pode marcar mais de uma opção.',
      common_errors: ['mark the box with an X quando pede tick', 'select the square'],
      examples: [
        { en: 'Single, married, divorced — just tick the box.', pt: 'Solteiro, casado, divorciado — é só marcar a caixinha.' },
        { en: 'Tick all that apply.', pt: 'Marque todas que se aplicam.' }
      ],
      accept: ['check the box']
    },
    {
      id: 'LEX-gov1-notapplicable', form: 'N/A', type: 'single_word', ipa: '/ˌen ˈeɪ/',
      meaning_en: 'Not applicable — this field does not apply to you.', meaning_pt: 'não se aplica',
      register: 'formal', freq: 'high',
      usage_note: 'Escreve-se N/A e lê-se "en-ay". Use em campos que não valem para o seu caso, em vez de deixar em branco sem explicação.',
      common_errors: ['NA sem barra', 'deixar em branco sem escrever nada'],
      examples: [
        { en: 'And this one says "N/A". What does that mean?', pt: 'E este diz "N/A". O que isso significa?' },
        { en: 'Write N/A if you have no middle name.', pt: 'Escreva N/A se você não tem nome do meio.' }
      ],
      accept: ['not applicable'],
      cloze: 'N/A'
    },
    {
      id: 'LEX-gov1-blockcapitals', form: 'in block capitals', type: 'chunk', ipa: '/ɪn ˈblɒk ˈkæpɪtlz/',
      meaning_en: 'Write in separate capital letters, not cursive.', meaning_pt: 'em letra de forma maiúscula',
      register: 'formal', freq: 'mid', functions: ['instructing'],
      usage_note: 'Sinônimo em formulários americanos: "please print". Nada a ver com impressora — é sobre a caligrafia ser legível.',
      common_errors: ['imprimir o formulário', 'block letters minúsculas'],
      examples: [
        { en: 'Please write your name in block capitals.', pt: 'Por favor escreva seu nome em letra de forma.' },
        { en: 'Complete the form in block capitals.', pt: 'Preencha o formulário em letra de forma.' }
      ],
      accept: ['block letters'],
      cloze: 'block capitals'
    },
    {
      id: 'LEX-gov1-signanddate', form: 'sign and date it', type: 'chunk', ipa: '/ˈsaɪn ənd ˈdeɪt ɪt/',
      meaning_en: 'Write your signature and today\'s date.', meaning_pt: 'assinar e datar',
      register: 'formal', freq: 'high', functions: ['instructing'],
      usage_note: '"Sign" é assinar; "date" aqui é verbo, escrever a data. E "print your name" é escrever o nome legível embaixo — as três coisas são diferentes.',
      common_errors: ['signature it', 'put the date and the sign'],
      examples: [
        { en: 'Yes, sign and date it at the bottom.', pt: 'Sim, assine e date no rodapé.' },
        { en: 'Sign and date the form before you hand it in.', pt: 'Assine e date o formulário antes de entregar.' }
      ],
      cloze: 'sign and date'
    },
    {
      id: 'LEX-gov1-whatgoesin', form: 'What goes in', type: 'chunk', pattern: 'What goes in + [CAMPO]?',
      ipa: '/ˈwɒt ɡəʊz ɪn/',
      meaning_en: 'Ask what information a field wants.', meaning_pt: 'O que vai em…?',
      register: 'informal', freq: 'mid', functions: ['clarifying'],
      usage_note: 'A pergunta mais eficiente para um campo que você não entendeu. Alternativa mais formal: "What should I put in this field?"',
      common_errors: ['What I put here?', 'What means this field?'],
      examples: [
        { en: 'Sorry, what goes in "surname"?', pt: 'Desculpa, o que vai em "surname"?' },
        { en: 'What goes in this box?', pt: 'O que vai nesta caixa?' }
      ],
      cloze: 'What goes in'
    }
  ],

  recycled: ['LEX-fun-whatdoesmean', 'LEX-fun-couldyouspell', 'LEX-day2-onthe', 'LEX-day4-hernameis', 'LEX-tec1-type'],

  grammar: {
    id: 'GRM-imperative-forms',
    name_pt: 'O imperativo das instruções e os phrasal verbs separáveis',
    noticing: [
      '[[Fill in]] this form.',
      '[[Tick]] the box.',
      '[[Sign and date]] it at the bottom.',
      '[[Write]] your name in block capitals.'
    ],
    question: 'As quatro instruções começam com o quê? E na primeira, o que acontece se você trocar "fill in this form" por "fill this form in"?',
    rule_pt: 'Instruções de formulário usam o imperativo: só o verbo, sem sujeito — Fill in, Tick, Sign, Write, Enter, Complete. É o mesmo padrão das instruções de tela. "Fill in" é um phrasal verb separável: "fill in this form" e "fill this form in" estão os dois certos. Mas com pronome o objeto tem de ficar no meio: "fill it in", nunca "fill in it". O americano prefere "fill out"; o britânico, "fill in" — os dois se entendem em qualquer lugar. E cuidado: nunca omita a preposição. "Fill the form" sozinho soa a encher o papel de alguma substância.',
    practice: [
      { stem: '___ in this form, please.', answer: 'Fill', pt: 'Preencha este formulário, por favor.' },
      { stem: 'Fill ___ in and hand it to me. (o formulário, como pronome)', answer: 'it', pt: 'Preencha e me entregue.' },
      { stem: '___ the box if you agree.', answer: 'Tick', alts: ['Check'], pt: 'Marque a caixinha se concordar.' },
      { stem: 'Write ___ if it does not apply.', answer: 'N/A', pt: 'Escreva N/A se não se aplicar.' },
      { stem: 'Please ___ and date the form.', answer: 'sign', pt: 'Por favor assine e date o formulário.' }
    ]
  },

  pronunciation: {
    focus: 'As letras mudas de "sign" e o soletrar que todo formulário exige',
    tip_pt: 'O "g" de "sign" é MUDO: /saɪn/, exatamente igual a "sine". Mas volta a aparecer em "signature" /ˈsɪɡnətʃə/ — mesma raiz, pronúncias diferentes. E como formulários sempre pedem seu nome, vale automatizar o alfabeto soletrado: as letras que mais derrubam brasileiros são E /iː/, I /aɪ/, G /dʒiː/, J /dʒeɪ/ e W /ˈdʌbljuː/.',
    minimal_pairs: [
      { a: 'sign /saɪn/', b: 'signature /ˈsɪɡnətʃə/', ipa_a: 'g mudo', ipa_b: 'g pronunciado', pt: 'mesma raiz, sons diferentes' },
      { a: 'E /iː/', b: 'I /aɪ/', ipa_a: 'letra E', ipa_b: 'letra I', pt: 'o par que mais confunde ao soletrar' },
      { a: 'G /dʒiː/', b: 'J /dʒeɪ/', ipa_a: 'letra G', ipa_b: 'letra J', pt: 'o segundo par mais confuso' }
    ],
    sentence: 'Please sign and date the form, and print your name in block capitals.'
  },

  l1: [
    {
      id: 'L1-fill-the-form', category: 'preposition',
      pt_trigger: 'preencher o formulário', wrong: 'fill the form',
      correct_forms: ['fill in the form', 'fill out the form'],
      why_pt: 'O português tem um verbo só, sem partícula. O inglês exige "in" ou "out" — sem eles, "fill the form" sugere encher fisicamente o papel de alguma coisa.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-gov1-fillinaform']
    },
    {
      id: 'L1-surname-firstname', category: 'false_friend',
      pt_trigger: 'nome / sobrenome', wrong: 'escrever o sobrenome no campo "first name"',
      correct_forms: ['first name = primeiro nome', 'surname = sobrenome'],
      why_pt: 'Documentos brasileiros muitas vezes listam o nome completo ou o sobrenome primeiro, então o campo "first name" é preenchido com o de família. O resultado é um documento oficial com o nome invertido, difícil de corrigir depois.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-gov1-surname', 'LEX-gov1-firstname']
    },
    {
      id: 'L1-date-format', category: 'pragmatic',
      pt_trigger: '03/04 (3 de abril)', wrong: 'assumir dia/mês num formulário americano',
      correct_forms: ['Reino Unido: 03/04 = 3 de abril', 'Estados Unidos: 03/04 = 4 de março'],
      why_pt: 'O brasileiro usa dia/mês e assume que o mundo todo faz igual. Nos Estados Unidos a ordem é invertida, e a data errada num formulário de visto, consulta ou passagem custa caro.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-gov1-dateofbirth', 'LEX-gov1-isthatdayfirst']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO significa sobrenome?', options: ['surname', 'family name', 'last name', 'given name'], answer: 'given name', why: '"Given name" é o primeiro nome — o oposto dos outros três.' },
    { prompt: 'Qual frase está ERRADA?', options: ['Fill in the form.', 'Fill out the form.', 'Fill it in.', 'Fill in it.'], answer: 'Fill in it.', why: 'Com pronome, o objeto vai no meio: fill it in.' },
    { prompt: 'O que "in block capitals" pede?', options: ['Letras maiúsculas separadas', 'Letra de forma legível', 'Não usar cursiva', 'Imprimir numa impressora'], answer: 'Imprimir numa impressora', why: 'Apesar de "print", nada tem a ver com impressora — é sobre a caligrafia.' }
  ],

  sorting: {
    title: 'O que vai em cada campo?',
    bins: [
      { key: 'name', label: 'Identificação' },
      { key: 'action', label: 'Ação a fazer' }
    ],
    tokens: [
      { text: 'surname', bin: 'name', lexId: 'LEX-gov1-surname' },
      { text: 'first name', bin: 'name', lexId: 'LEX-gov1-firstname' },
      { text: 'date of birth', bin: 'name', lexId: 'LEX-gov1-dateofbirth' },
      { text: 'tick the box', bin: 'action', lexId: 'LEX-gov1-tickthebox' },
      { text: 'sign and date it', bin: 'action', lexId: 'LEX-gov1-signanddate' },
      { text: 'fill in the form', bin: 'action', lexId: 'LEX-gov1-fillinaform' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você não sabe o que escrever no campo "surname". Pergunte.', must_use: 'LEX-gov1-whatgoesin', models: ['Sorry, what goes in "surname"?', 'What goes in this box?'] },
    { scaffold: 'high', situation_pt: 'O formulário pede a data e você não sabe a ordem. Pergunte.', must_use: 'LEX-gov1-isthatdayfirst', models: ['Is that day first or month first?', 'Sorry — day first or month first?'] },
    { scaffold: 'mid', situation_pt: 'Você é o atendente. Peça a alguém para preencher o formulário e assinar.', must_use: 'LEX-gov1-signanddate', models: ['Fill in this form and sign and date it at the bottom.', 'Please sign and date it here.'] },
    { scaffold: 'mid', situation_pt: 'Um campo pede nome do meio e você não tem. Diga o que vai escrever.', must_use: 'LEX-gov1-notapplicable', models: ["I don't have a middle name, so I'll write N/A.", "I'll put N/A there."] },
    { scaffold: 'low', situation_pt: 'Explique a um amigo brasileiro as duas armadilhas de um formulário em inglês.', must_use: 'LEX-gov1-surname', models: ["Careful: surname is your family name, not your first name. And check whether the date is day first or month first.", "Surname means sobrenome, and the date order changes between the UK and the US."] },
    { scaffold: 'low', situation_pt: 'Você é o atendente e o formulário está com a letra ilegível. Peça para refazer.', must_use: 'LEX-gov1-blockcapitals', models: ["Sorry, could you write it again in block capitals? I can't read the surname.", 'Could you fill this part in again, in block capitals please?'] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "I just need you to fill in this form. Sorry, what goes in surname? Your family name — first name goes above it. And date of birth: is that day first or month first? Just tick the box for marital status. Write N/A if it doesn't apply. Sign and date it at the bottom, in block capitals.",
    translation_pt: 'Só preciso que você preencha este formulário. Desculpa, o que vai em "surname"? Seu nome de família — o primeiro nome vai acima. E data de nascimento: é dia primeiro ou mês primeiro? É só marcar a caixinha para estado civil. Escreva N/A se não se aplicar. Assine e date no rodapé, em letra de forma.',
    tips_pt: 'Repare no "g" mudo de "sign". E treine as instruções em imperativo sem sujeito: fill, tick, write, sign. São a forma exata em que elas aparecem impressas no papel.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva as instruções, em inglês, para um amigo brasileiro preencher um formulário de visto pela primeira vez. Avise sobre as duas armadilhas: a ordem do nome e a ordem da data.',
    prompt_en: 'Write instructions for a friend filling in an official form for the first time, warning about name order and date order.',
    goal: 'A pessoa preencher o formulário sem inverter o nome nem a data.',
    min_length: 60,
    required_items: ['LEX-gov1-surname', 'LEX-gov1-fillinaform', 'LEX-gov1-dateofbirth', 'LEX-gov1-signanddate'],
    model_answers: [
      "Before you fill in the form, two things to watch out for. First, the name: surname means your family name, and first name is your given name. English forms put the first name above the surname, which is the opposite of what you might expect — don't swap them. Second, the date of birth: check whether it wants day first or month first. In the UK it's day/month, in the US it's month/day, so 03/04 means two different dates. Tick the boxes that apply and write N/A in any field that doesn't. At the bottom, sign and date it, and print your name in block capitals underneath."
    ]
  },

  resources: [
    {
      title: 'GOV.UK — formulários e guias oficiais', provider: 'wikipedia', media: 'video', role: 'listening',
      url: 'https://www.gov.uk/',
      level: 'A2–B1', duration: '10 min', accent: 'BrE', transcript: false,
      why_pt: 'Formulários reais do governo britânico, com a linguagem exata deste módulo. Ler um de verdade, sem precisar preencher, é o melhor treino que existe para esse registro.'
    },
    {
      title: 'BBC Learning English — English You Need: official language', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A2–B1', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Trata o registro formal e burocrático em contexto falado, com transcrição para conferir as instruções em imperativo.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, transcrição exata e foco em estrutura — bom para repetir instruções em imperativo até saírem sem sujeito.'
    }
  ]
});
