/* TEC-A2-01 · Apps, Accounts and Passwords (A2) */
Content.register({
  id: 'TEC-A2-01',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can create an account and sign in to an app in English.', pt: 'Consigo criar uma conta e entrar num app em inglês.', skill: 'reading' },
    { en: 'I can describe what an app is doing wrong.', pt: 'Consigo descrever o que um app está fazendo de errado.', skill: 'speaking_production' },
    { en: 'I can ask for help with a technical problem.', pt: 'Consigo pedir ajuda com um problema técnico.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Quantos botões de app em inglês você aperta por dia sem ter certeza do que significam? Qual palavra de interface você nunca entendeu direito?',
    prompt_en: 'How many English app buttons do you press daily without being sure what they mean?'
  },

  audio: {
    accent: 'AmE', wpm: 135,
    lines: [
      { speaker: 'You', text: "Hey, can you help me for a sec? I can't log into my account.", me: true },
      { speaker: 'Sam', text: "Sure. What's it saying — wrong password, or does it not load at all?" },
      { speaker: 'You', text: "It says 'incorrect password', but I'm pretty sure it's right.", me: true },
      { speaker: 'Sam', text: "Did you try resetting it? There should be a 'forgot password' link." },
      { speaker: 'You', text: "I clicked it, but the email never showed up.", me: true },
      { speaker: 'Sam', text: "Check your spam folder. It ends up there like half the time." },
      { speaker: 'You', text: "Oh — there it is. Okay, I'm resetting it now.", me: true },
      { speaker: 'Sam', text: "Nice. And while you're in there, turn on two-factor. It's worth it." },
      { speaker: 'You', text: "Will do. Oh, now the app crashed.", me: true },
      { speaker: 'Sam', text: "Classic. Force quit it and open it again — that usually does it." },
      { speaker: 'You', text: "Okay… yep, I'm in. Thanks, you're a lifesaver.", me: true },
      { speaker: 'Sam', text: "No problem. Back it up somewhere so you don't get locked out again." }
    ]
  },

  text: {
    genre: 'article', title: 'The Twenty Words That Run Every App', coverage: 95,
    body: [
      'Almost every app in the world uses the same small set of English words on its buttons. Learn those twenty and the interface stops being a guessing game — in any app, in any country.',
      'Getting in has two versions people constantly mix up. "[[Sign up]]" is to create a new account for the first time. "[[Log in]]" (or "sign in") is to enter an account you already have. Portuguese uses "entrar" for both, which is exactly why the confusion happens. And when you finish, you "[[log out]]".',
      'When something goes wrong, English again separates cases the same way it does for household appliances. "It [[crashed]]" means the app closed by itself, suddenly. "It [[froze]]" means it stopped responding but is still on screen. "It [[won\'t load]]" means it is trying and nothing appears. Three different problems, three different fixes — so the word you choose determines the help you get.',
      'For passwords, the verb is "[[reset]]", not "change" — "[[forgot password]]" is the link name on virtually every site. If you cannot get in at all, you are "[[locked out]]". And the security feature everyone should turn on is "[[two-factor authentication]]", usually shortened to 2FA.',
      'One last thing about "[[update]]" and "upgrade". An update is free and fixes things. An upgrade usually costs money and gives you more. Apps say "update available" constantly; when a screen says "upgrade", read carefully before tapping.',
      'And here is the cheapest practice available for this module: switch your phone to English for a week. You will meet these twenty words dozens of times a day, always with the action right next to them — which is exactly the condition under which vocabulary sticks without study.'
    ],
    glossary: [
      { word: 'guessing game', en: 'a situation where you have to guess instead of knowing', pt: 'jogo de adivinhação' },
      { word: 'interface', en: 'the screens and buttons you interact with', pt: 'interface' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main claim?',
      options: [
        { text: 'A small fixed set of English words runs almost every app interface.', correct: true },
        { text: 'Apps should be translated into Portuguese.', correct: false },
        { text: 'Technical English is too hard for A2 learners.', correct: false }
      ], answer: 'A small fixed set of words runs almost every app.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the difference between "sign up" and "log in"?',
      options: [
        { text: 'Sign up creates a new account; log in enters an existing one.', correct: true },
        { text: 'They mean exactly the same thing.', correct: false },
        { text: 'Sign up is for phones, log in is for computers.', correct: false }
      ], answer: 'Sign up creates; log in enters.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "it froze" mean?',
      options: [
        { text: 'It stopped responding but is still on screen.', correct: true },
        { text: 'It closed by itself suddenly.', correct: false },
        { text: 'It is trying to load and nothing appears.', correct: false }
      ], answer: 'It stopped responding but is still on screen.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the difference between update and upgrade?',
      options: [
        { text: 'Update is free and fixes things; upgrade usually costs money.', correct: true },
        { text: 'They are identical in meaning.', correct: false },
        { text: 'Upgrade is only for operating systems.', correct: false }
      ], answer: 'Update is free; upgrade usually costs.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say the word you choose determines the help you get?',
      options: [
        { text: 'Because crashed, froze and won\'t load are different problems with different fixes.', correct: true },
        { text: 'Because support staff only speak English.', correct: false },
        { text: 'Because longer words get faster service.', correct: false }
      ], answer: 'They are different problems with different fixes.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says Portuguese speakers confuse sign up and log in because Portuguese uses one verb for both.',
      options: [
        { text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }
      ], answer: 'True', evidence: 'Portuguese uses "entrar" for both, which is exactly why the confusion happens.'
    }
  ],

  items: [
    {
      id: 'LEX-tec-login', form: 'log in / log into', type: 'phrasal_verb', ipa: '/ˌlɒɡ ˈɪn/',
      meaning_en: 'Enter an account you already have.',
      meaning_pt: 'entrar (numa conta existente)', register: 'neutral', freq: 'high', functions: ['technology'],
      pattern: 'log into + [CONTA / SITE]',
      usage_note: 'Verbo separado: "log in". Substantivo junto: "the login page". Com objeto, vira "log into my account".',
      examples: [
        { en: "I can't log into my account.", pt: 'Não consigo entrar na minha conta.' },
        { en: 'Log in with your email.', pt: 'Entre com seu e-mail.' }
      ]
    },
    {
      id: 'LEX-tec-signup', form: 'sign up', type: 'phrasal_verb', ipa: '/ˌsaɪn ˈʌp/',
      meaning_en: 'Create a new account for the first time.',
      meaning_pt: 'cadastrar-se / criar conta', register: 'neutral', freq: 'high', functions: ['technology'],
      usage_note: '⚠️ Não confundir com "sign in", que é sinônimo de "log in" (entrar). "Sign UP" cria; "sign IN" entra. Uma letra muda tudo.',
      examples: [
        { en: 'Sign up for a free account.', pt: 'Cadastre-se para uma conta gratuita.' },
        { en: 'I signed up last year.', pt: 'Me cadastrei ano passado.' }
      ]
    },
    {
      id: 'LEX-tec-resetpassword', form: 'reset my password', type: 'chunk', ipa: '/rɪˌset maɪ ˈpɑːswɜːd/',
      meaning_en: 'Create a new password after forgetting the old one.',
      meaning_pt: 'redefinir minha senha', register: 'neutral', freq: 'high', functions: ['technology'],
      usage_note: 'O verbo é "reset", não "change", quando você esqueceu. "Change password" é quando você sabe a atual e quer trocar por opção.',
      examples: [
        { en: 'I need to reset my password.', pt: 'Preciso redefinir minha senha.' },
        { en: 'Click "forgot password" to reset it.', pt: 'Clique em "esqueci a senha" para redefinir.' }
      ]
    },
    {
      id: 'LEX-tec-crashed', form: 'It crashed', type: 'chunk', ipa: '/ɪt ˈkræʃt/',
      meaning_en: 'The app closed by itself, suddenly.',
      meaning_pt: 'Fechou sozinho. / Deu pau.', register: 'informal', freq: 'high', functions: ['technology', 'reporting_problems'],
      usage_note: 'Específico: o app SUMIU da tela sozinho. Se travou mas continua visível, é "froze", não "crashed".',
      examples: [
        { en: 'The app crashed again.', pt: 'O app fechou sozinho de novo.' },
        { en: 'It crashed while I was uploading.', pt: 'Fechou sozinho enquanto eu estava enviando.' }
      ]
    },
    {
      id: 'LEX-tec-froze', form: 'It froze', type: 'chunk', ipa: '/ɪt ˈfrəʊz/',
      meaning_en: 'It stopped responding but is still on screen.',
      meaning_pt: 'Travou.', register: 'informal', freq: 'high', functions: ['technology', 'reporting_problems'],
      usage_note: 'Passado de "freeze". Também "it\'s frozen" (está travado). Nada a ver com temperatura aqui.',
      examples: [
        { en: 'The screen froze.', pt: 'A tela travou.' },
        { en: "It's frozen — nothing responds.", pt: 'Está travado — nada responde.' }
      ]
    },
    {
      id: 'LEX-tec-wontload', form: "It won't load", type: 'chunk', ipa: '/ɪt ˌwəʊnt ˈləʊd/',
      meaning_en: 'It is trying to open but nothing appears.',
      meaning_pt: 'Não carrega.', register: 'neutral', freq: 'high', functions: ['technology', 'reporting_problems'],
      usage_note: 'Mesma estrutura de recusa vista em problemas domésticos: "won\'t" + verbo. Distingue-se de "crashed" e "froze" — aqui nada chegou a abrir.',
      examples: [
        { en: "The page won't load.", pt: 'A página não carrega.' },
        { en: "It won't load on wifi but works on data.", pt: 'Não carrega no wifi mas funciona nos dados.' }
      ]
    },
    {
      id: 'LEX-tec-lockedout', form: "I'm locked out", type: 'chunk', ipa: '/aɪm ˌlɒkt ˈaʊt/',
      meaning_en: 'I cannot access my own account at all.',
      meaning_pt: 'Estou sem acesso à conta. / Fui bloqueado.', register: 'informal', freq: 'high', functions: ['technology'],
      usage_note: 'Serve também para porta de casa ("locked out of my apartment"). Em suporte técnico, é a frase que descreve o pior caso.',
      examples: [
        { en: "I'm locked out of my account.", pt: 'Estou sem acesso à minha conta.' },
        { en: "Too many attempts and you get locked out.", pt: 'Muitas tentativas e você é bloqueado.' }
      ]
    },
    {
      id: 'LEX-tec-spamfolder', form: 'the spam folder', type: 'chunk', ipa: '/ðə ˈspæm ˌfəʊldə/',
      meaning_en: 'Where unwanted or misfiltered email goes.',
      meaning_pt: 'a pasta de spam / lixo eletrônico', register: 'neutral', freq: 'high', functions: ['technology'],
      usage_note: 'Também "junk folder". É a primeira sugestão de qualquer suporte quando um e-mail "não chegou" — e costuma resolver.',
      examples: [
        { en: 'Check your spam folder.', pt: 'Confira sua pasta de spam.' },
        { en: 'It went to spam.', pt: 'Foi para o spam.' }
      ]
    },
    {
      id: 'LEX-tec-twofactor', form: 'two-factor authentication', type: 'chunk', ipa: '/ˌtuː ˈfæktər ɔːˌθentɪˈkeɪʃn/',
      meaning_en: 'A second security step, usually a code on your phone.',
      meaning_pt: 'autenticação em dois fatores', register: 'neutral', freq: 'high', functions: ['technology'],
      usage_note: 'Quase sempre abreviado para "2FA" na fala e na tela. "Turn on 2FA" é a instrução padrão de segurança.',
      examples: [
        { en: 'Turn on two-factor authentication.', pt: 'Ative a autenticação em dois fatores.' },
        { en: 'I have 2FA on that account.', pt: 'Tenho 2FA nessa conta.' }
      ]
    },
    {
      id: 'LEX-tec-forcequit', form: 'force quit', type: 'chunk', ipa: '/ˌfɔːs ˈkwɪt/',
      meaning_en: 'Close a frozen app by force.',
      meaning_pt: 'forçar o fechamento', register: 'informal', freq: 'medium', functions: ['technology'],
      usage_note: 'No Windows costuma-se dizer "close it from Task Manager"; em celular e Mac, "force quit". É a solução padrão para app travado.',
      examples: [
        { en: 'Force quit it and open it again.', pt: 'Force o fechamento e abra de novo.' },
        { en: 'I had to force quit the app.', pt: 'Tive que forçar o fechamento do app.' }
      ]
    }
  ],

  recycled: ['LEX-hom-wontturnon', 'LEX-hom-keepsdoing', 'LEX-hom-notworking', 'LEX-p0-noproblem', 'LEX-rel4-dontworryaboutit', 'LEX-fun-didntcatch', 'LEX-dayb-drivesmenuts'],

  grammar: {
    id: 'GRM-phrasal-separable',
    name_pt: 'Phrasal verbs de tecnologia: quando o objeto entra no meio',
    noticing: [
      "[[Turn on]] two-factor.  /  [[Turn]] it [[on]].",
      "[[Log into]] your account.",
      "[[Back up]] your files.  /  [[Back]] them [[up]].",
      "[[Sign up]] for an account."
    ],
    question: 'Em alguns exemplos o objeto vem depois do phrasal verb; em outros, no meio. O que decide?',
    rule_pt: 'Muitos phrasal verbs de tecnologia são **separáveis**: o objeto pode vir depois ("turn on the wifi") ou no meio ("turn the wifi on"). Mas há uma regra sem exceção: **se o objeto for pronome (it, them), ele TEM que ir no meio.** "Turn it on" ✅, "turn on it" ❌. O mesmo vale para "back it up", "shut it down", "log me out". Já "log in", "sign up" e "log out" são **inseparáveis com preposição**: o objeto vem sempre depois — "log into my account", nunca "log my account into".',
    practice: [
      { stem: "The wifi is off. Can you turn ___ on?", answer: 'it', pt: 'Pode ligar?' },
      { stem: "I can't log ___ my account.", answer: 'into', pt: 'Não consigo entrar na minha conta.' },
      { stem: "Save your files — back ___ up before updating.", answer: 'them', pt: 'Faça backup antes de atualizar.' },
      { stem: "You need to sign ___ for a free account first.", answer: 'up', pt: 'Você precisa se cadastrar primeiro.' }
    ]
  },

  pronunciation: {
    focus: 'Palavras de tecnologia que o português "abrasileirou" — e que soam diferentes em inglês',
    tip_pt: 'Você já usa essas palavras em português, e é justamente isso que atrapalha: a versão brasileira tem sílabas e tônicas diferentes. "Password" tem a força na PRIMEIRA sílaba (PASS-word), não na segunda. "Update" como substantivo é UP-date, mas como verbo é up-DATE. "Delete" é /dɪˈliːt/, com a força no fim, não "DÉ-lete". E o clássico: "download" não tem vogal entre o "d" e o "l" final — é /ˈdaʊnləʊd/, duas sílabas.',
    minimal_pairs: [
      { a: 'PASSword (correto)', b: 'passWORD (errado)', ipa_a: '/ˈpɑːswɜːd/', ipa_b: '/pɑːsˈwɜːd/', pt: 'tônica na 1ª sílaba' },
      { a: 'UPdate (substantivo)', b: 'upDATE (verbo)', ipa_a: '/ˈʌpdeɪt/', ipa_b: '/ʌpˈdeɪt/', pt: 'a tônica muda a classe' },
      { a: 'delete', b: 'delet-e', ipa_a: '/dɪˈliːt/', ipa_b: '/deˈlete/', pt: 'sem vogal no fim' },
      { a: 'log in', b: 'login', ipa_a: '/ˌlɒɡ ˈɪn/ (verbo)', ipa_b: '/ˈlɒɡɪn/ (substantivo)', pt: 'separado × junto' }
    ],
    sentence: "I can't log into my account — I need to reset my password. The app keeps crashing."
  },

  l1: [
    {
      id: 'L1-tec-signup-signin', category: 'lexical',
      pt_trigger: 'Preciso entrar na minha conta.', wrong: 'I need to sign up in my account. · I need to make login.',
      correct_forms: ['I need to log into my account.', 'I need to sign in.'],
      why_pt: 'Português usa "entrar" tanto para criar conta quanto para acessar. Em inglês são coisas opostas: "sign UP" cria conta nova, "sign IN"/"log in" acessa a que já existe. E "make login" não existe.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-tec-login', 'LEX-tec-signup']
    },
    {
      id: 'L1-tec-pronoun-position', category: 'grammatical',
      pt_trigger: 'Pode ligar isso?', wrong: 'Can you turn on it? · Turn off it, please.',
      correct_forms: ['Can you turn it on?', 'Turn it off, please.'],
      why_pt: 'Regra sem exceção em inglês: pronome objeto (it, them, me) vai SEMPRE no meio do phrasal verb separável. Como o português não separa o verbo, o reflexo é deixar tudo junto.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-tec-forcequit']
    },
    {
      id: 'L1-tec-crash-vs-freeze', category: 'lexical',
      pt_trigger: 'O aplicativo travou.', wrong: 'The app crashed. (quando na verdade ficou travado na tela)',
      correct_forms: ['The app froze.', "It's frozen — nothing responds."],
      why_pt: 'Em português "travar" cobre os dois casos. Em inglês, "crashed" é fechar sozinho e "froze" é parar de responder continuando na tela. Descrever errado leva a solução errada.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-tec-crashed', 'LEX-tec-froze']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas cria uma conta NOVA?', options: ['sign up', 'sign in', 'log in', 'log out'], answer: 'sign up', why: 'As outras três entram ou saem de uma conta que já existe.' },
    { prompt: 'O app parou de responder mas continua na tela. Qual palavra usar?', options: ['It froze', 'It crashed', "It won't load", "I'm locked out"], answer: 'It froze', why: '"Crashed" é fechar sozinho, "won\'t load" é não abrir, "locked out" é perder acesso à conta.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você não consegue acessar sua conta. Peça ajuda dizendo o problema.', must_use: 'LEX-tec-login', models: ["I can't log into my account.", "I can't log in — it says my password is wrong."] },
    { scaffold: 'high', situation_pt: 'Você esqueceu a senha e precisa criar outra.', must_use: 'LEX-tec-resetpassword', models: ['I need to reset my password.', 'How do I reset my password?'] },
    { scaffold: 'mid', situation_pt: 'O app fecha sozinho toda vez que você tenta enviar uma foto. Descreva.', must_use: 'LEX-tec-crashed', models: ['The app crashes every time I try to upload a photo.', 'It keeps crashing when I upload photos.'] },
    { scaffold: 'mid', situation_pt: 'Um amigo diz que o e-mail de recuperação não chegou. Dê a sugestão padrão.', must_use: 'LEX-tec-spamfolder', models: ['Check your spam folder — it ends up there half the time.', 'Did you check the spam folder?'] },
    { scaffold: 'low', situation_pt: 'Escreva um pedido de ajuda ao suporte: o que você tentou fazer, o que aconteceu, o que já tentou para resolver.', must_use: 'LEX-tec-lockedout', models: ["Hi, I'm locked out of my account. When I log in it says 'incorrect password', so I clicked 'forgot password', but the reset email never arrived — I checked my spam folder too. The app also crashed twice while I was trying. Could you help me reset it?", "I can't log into my account and I think I'm locked out after too many attempts. I tried resetting my password but the email won't arrive. Is there another way to verify my identity?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hey, can you help me for a sec? I can't log into my account. It says 'incorrect password', but I'm pretty sure it's right. I clicked 'forgot password', but the email never showed up. Oh — spam folder. There it is. Okay, I'm resetting it now. And now the app crashed. Classic.",
    translation_pt: 'Ei, pode me ajudar rapidinho? Não consigo entrar na minha conta. Diz "senha incorreta", mas tenho quase certeza que está certa. Cliquei em "esqueci a senha", mas o e-mail nunca chegou. Ah — pasta de spam. Está aqui. Ok, estou redefinindo agora. E agora o app fechou sozinho. Clássico.',
    tips_pt: 'Note o "Classic." sozinho no fim: uma palavra que significa "isso é tão típico que nem me surpreende". Muito comum em inglês falado — e impossível de deduzir traduzindo.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem de 80 palavras ao suporte de um aplicativo. Diga o que você tentou fazer, o que exatamente aconteceu (use o verbo certo: crashed, froze ou won\'t load), há quanto tempo, e o que você já tentou para resolver sozinho.',
    prompt_en: 'Write an 80-word support message describing a technical problem precisely.',
    goal: 'Um chamado que o suporte consiga resolver sem pedir mais informação.',
    min_length: 80,
    required_items: ['LEX-tec-login', 'LEX-tec-resetpassword', 'LEX-tec-crashed'],
    model_answers: [
      "Hi, I can't log into my account on the mobile app. When I enter my password it says 'incorrect password', even though it works on the website. I tried to reset my password, but the reset email never arrived — I checked my spam folder as well. The app also crashed twice while I was on the login screen. This has been happening since Monday. Could you help me get back in? Thanks.",
      "Hello, I'm having trouble with the app. It won't load past the opening screen — it just spins and nothing happens. It's been like that for about three days. I've tried force quitting it, reinstalling it, and logging in on wifi and on data. Nothing worked. I'm not locked out, because I can still log into my account on a browser. Any suggestions?"
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: technology and the internet', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Vários episódios cobrem tecnologia, privacidade e senhas, com transcrição e vocabulário destacado. É o campo lexical deste módulo, um degrau acima.'
    },
    {
      title: 'VOA Learning English — Technology Report', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Notícias de tecnologia em fala controlada e com transcrição, em inglês americano. Reencontra o vocabulário deste módulo (accounts, updates, security) em contexto jornalístico.'
    },
    {
      title: 'The IT Crowd — suporte técnico levado ao absurdo', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_IT_Crowd',
      level: 'B1–B2', accent: 'BrE', duration: '25 min', transcript: false,
      why_pt: 'Sitcom passada num departamento de TI — "have you tried turning it off and on again?" virou meme mundial justamente ali. Vocabulário técnico coloquial em inglês britânico.'
    },
    {
      title: 'BBC — 6 Minute English (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Transcrição oficial e falantes isoláveis. Repita focando nas tônicas de PASSword, UPdate e deLETE — as três que o português desloca.'
    }
  ]
});
