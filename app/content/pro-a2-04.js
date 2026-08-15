/* PRO-A2-04 · The -s Ending: /s/ /z/ /ɪz/ (A2) — categoria PRO, espinha dorsal
   Mesma lógica de PRO-A2-03, aplicada ao -s. Variante "Pronunciation Lab". */
Content.register({
  id: 'PRO-A2-04',
  minutes: 12, difficulty: 3,

  objectives: [
    { en: 'I can pronounce final -s as /s/, /z/ or /ɪz/ automatically.', pt: 'Consigo pronunciar o -s final como /s/, /z/ ou /ɪz/ automaticamente.', skill: 'speaking_production' },
    { en: 'I can hear plurals and third-person verbs in fast speech.', pt: 'Consigo ouvir plurais e verbos de terceira pessoa na fala rápida.', skill: 'listening' },
    { en: 'I can stop dropping the -s that carries grammar.', pt: 'Consigo parar de engolir o -s que carrega a gramática.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Diga em voz alta: "books", "jobs", "watches". O som final é o mesmo nas três?',
    prompt_en: 'Say "books", "jobs", "watches". Is the final sound the same?',
    options: ['Sim, todas com "s"', 'Duas iguais, uma diferente', 'Todas diferentes', 'Não sei dizer']
  },

  audio: {
    accent: 'BrE', wpm: 105,
    lines: [
      { speaker: 'Teacher', text: 'Books. Jobs. Watches. Same ending?' },
      { speaker: 'You', text: 'They all have an s at the end.', me: true },
      { speaker: 'Teacher', text: 'On paper, yes. In the mouth, three different sounds. Books ends in a hiss. Jobs ends in a buzz.' },
      { speaker: 'You', text: 'Books... jobs... oh, the second one vibrates.', me: true },
      { speaker: 'Teacher', text: 'Exactly. And watches gets a whole extra syllable: WATCH-iz.' },
      { speaker: 'You', text: 'Why that one?' },
      { speaker: 'Teacher', text: "Because it already ends in a hissing sound. You can't add another one without a vowel in between." },
      { speaker: 'You', text: 'Same reason as "wanted" in the past tense.', me: true },
      { speaker: 'Teacher', text: 'Precisely the same reason. Your mouth solves both problems the same way.' },
      { speaker: 'You', text: "So I don't have to memorise two rules, just one idea.", me: true },
      { speaker: 'Teacher', text: 'One idea. And it costs you a tense or a plural every time you skip it.' }
    ]
  },

  text: {
    genre: 'article', title: 'The smallest sound with the biggest job', coverage: 96,
    body: [
      'The final [[-s]] in English is doing an enormous amount of grammatical work for something so small. It marks plurals ([[books]]), third-person verbs ([[she works]]), possession ([[my sister\'s]]) and contractions ([[it\'s]]). Four jobs, one letter — and Portuguese speakers drop it constantly.',
      'There are two reasons for that. The first is that Portuguese plurals are often carried by the article and the whole phrase, so the final consonant feels optional. The second is that Portuguese syllables rarely end in a hissing consonant, so the mouth simply is not trained to land there.',
      'The sound follows exactly the same logic as the -ed ending, which means you are learning one idea and not two.',
      'After a voiceless sound — /p/, /t/, /k/, /f/, /θ/ — the -s is [[/s/]], a hiss. Books is /bʊks/. Cats is /kæts/. Stops is /stɒps/.',
      'After a voiced sound or any vowel, it is [[/z/]], a buzz. [[Jobs]] is /dʒɒbz/. Days is /deɪz/. [[Lives]] is /laɪvz/. This one surprises people, because the letter is s but the sound is z — and English never bothered to change the spelling.',
      'And after a hissing sound already — /s/, /z/, /ʃ/, /tʃ/, /dʒ/ — it becomes a full extra syllable, [[/ɪz/]]: [[watches]] /ˈwɒtʃɪz/, [[glasses]] /ˈɡlɑːsɪz/, boxes /ˈbɒksɪz/. Same mechanical reason as before: you cannot hiss twice in a row without a vowel to separate them.',
      'The cost of skipping it is grammatical, not cosmetic. "My friend works here" without the /s/ becomes "my friend work here", which is a different sentence to an English ear — one that sounds like a beginner\'s. And "two book" instead of "two books" makes the listener {{pause}}, because the number and the noun no longer agree.'
    ],
    glossary: [
      { word: 'pause', en: 'to stop briefly, here to hesitate while processing', pt: 'pausar, hesitar' }
    ],
    translation_pt: 'O -s final do inglês faz uma quantidade enorme de trabalho gramatical para algo tão pequeno. Ele marca plurais (books), verbos de terceira pessoa (she works), posse (my sister\'s) e contrações (it\'s). Quatro funções, uma letra — e falantes de português a deixam cair o tempo todo. Há dois motivos. O primeiro é que o plural do português costuma ser carregado pelo artigo e pela frase inteira, então a consoante final parece opcional. O segundo é que sílabas do português raramente terminam num som sibilante, então a boca simplesmente não foi treinada para pousar ali. O som segue exatamente a mesma lógica da terminação -ed, o que significa que você está aprendendo uma ideia, e não duas. Depois de som surdo — /p/, /t/, /k/, /f/, /θ/ — o -s é /s/, um chiado. Books é /bʊks/. Cats é /kæts/. Stops é /stɒps/. Depois de som sonoro ou de qualquer vogal, é /z/, um zumbido. Jobs é /dʒɒbz/. Days é /deɪz/. Lives é /laɪvz/. Essa surpreende as pessoas, porque a letra é s mas o som é z — e o inglês nunca se deu ao trabalho de mudar a grafia. E depois de um som já sibilante — /s/, /z/, /ʃ/, /tʃ/, /dʒ/ — vira uma sílaba extra completa, /ɪz/: watches /ˈwɒtʃɪz/, glasses /ˈɡlɑːsɪz/, boxes /ˈbɒksɪz/. Mesmo motivo mecânico de antes: não dá para chiar duas vezes seguidas sem uma vogal separando. O custo de pular é gramatical, não cosmético. "My friend works here" sem o /s/ vira "my friend work here", que é outra frase para um ouvido inglês — uma que soa a iniciante. E "two book" em vez de "two books" faz o ouvinte hesitar, porque o número e o substantivo deixam de concordar.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do Portuguese speakers drop the final -s?',
      options: [
        { text: 'Because they do not know the grammar.', correct: false },
        { text: 'Because Portuguese carries plurals elsewhere and rarely ends syllables in a hiss.', correct: true, feedback: 'Isso: é hábito articulatório e redundância do português, não desconhecimento.' },
        { text: 'Because English speakers also drop it.', correct: false }
      ], answer: 'Because Portuguese carries plurals elsewhere and rarely ends syllables in a hiss.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What sound does the -s make in "jobs"?',
      options: [
        { text: '/z/, a buzz', correct: true },
        { text: '/s/, a hiss', correct: false },
        { text: '/ɪz/, an extra syllable', correct: false }
      ], answer: '/z/, a buzz', evidence: 'Jobs is /dʒɒbz/'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When does -s become an extra syllable?',
      options: [
        { text: 'After a hissing sound like /s/, /ʃ/ or /tʃ/.', correct: true },
        { text: 'After any consonant.', correct: false },
        { text: 'After a vowel.', correct: false }
      ], answer: 'After a hissing sound like /s/, /ʃ/ or /tʃ/.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say you are learning one idea, not two?',
      options: [
        { text: 'Because -s and -ed follow the same voicing logic.', correct: true },
        { text: 'Because both endings are silent.', correct: false },
        { text: 'Because both are optional.', correct: false }
      ], answer: 'Because -s and -ed follow the same voicing logic.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer treats dropping the -s as a small cosmetic issue.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'The cost of skipping it is grammatical, not cosmetic.'
    }
  ],

  items: [
    {
      id: 'LEX-pro8-books', form: 'books', type: 'single_word', ipa: '/bʊks/',
      meaning_en: 'More than one book.', meaning_pt: 'livros',
      register: 'neutral', freq: 'high',
      usage_note: 'O /k/ é surdo, então o -s sai como chiado /s/. Uma sílaba só: /bʊks/, sem vogal de apoio no fim.',
      common_errors: ['book (sem o -s)', 'bookes'],
      examples: [
        { en: 'I bought two books yesterday.', pt: 'Comprei dois livros ontem.' },
        { en: 'These books are mine.', pt: 'Estes livros são meus.' }
      ]
    },
    {
      id: 'LEX-pro8-cats', form: 'cats', type: 'single_word', ipa: '/kæts/',
      meaning_en: 'More than one cat.', meaning_pt: 'gatos',
      register: 'neutral', freq: 'high',
      usage_note: 'O /t/ é surdo → /s/. Repare que a vogal continua sendo o /æ/ aberto de PRO-A2-02: /kæts/, não /kɛts/.',
      common_errors: ['cat (sem o -s)', 'catis'],
      examples: [
        { en: 'They have three cats.', pt: 'Eles têm três gatos.' },
        { en: 'The cats are asleep.', pt: 'Os gatos estão dormindo.' }
      ]
    },
    {
      id: 'LEX-pro8-jobs', form: 'jobs', type: 'single_word', ipa: '/dʒɒbz/',
      meaning_en: 'More than one job.', meaning_pt: 'empregos',
      register: 'neutral', freq: 'high',
      usage_note: 'O /b/ é sonoro → o -s vira ZUMBIDO /z/, apesar de escrito com "s". Esta é a categoria que mais surpreende.',
      common_errors: ['jobs com /s/ chiado', 'job (sem o -s)'],
      examples: [
        { en: 'She had two jobs last year.', pt: 'Ela teve dois empregos ano passado.' },
        { en: 'There are no jobs in that area.', pt: 'Não tem emprego naquela área.' }
      ]
    },
    {
      id: 'LEX-pro8-days', form: 'days', type: 'single_word', ipa: '/deɪz/',
      meaning_en: 'More than one day.', meaning_pt: 'dias',
      register: 'neutral', freq: 'high',
      usage_note: 'Termina em vogal → /z/. Palavra frequentíssima, e o zumbido final é o que a distingue de "daze" só na grafia.',
      common_errors: ['days com /s/', 'day (sem o -s)'],
      examples: [
        { en: 'I was there for three days.', pt: 'Fiquei lá por três dias.' },
        { en: 'These days I work from home.', pt: 'Atualmente eu trabalho de casa.' }
      ]
    },
    {
      id: 'LEX-pro8-lives', form: 'lives', type: 'single_word', ipa: '/lɪvz/',
      meaning_en: 'Third person of "live" — he/she lives.', meaning_pt: 'mora (ele/ela)',
      register: 'neutral', freq: 'high',
      usage_note: 'O /v/ é sonoro → /z/. Junta dois pontos: a vogal /ɪ/ relaxada de PRO-A2-01 e o zumbido final. É /lɪvz/, não /liːvs/.',
      common_errors: ['live (sem o -s na terceira pessoa)', '/liːvz/'],
      examples: [
        { en: 'She lives near the park.', pt: 'Ela mora perto do parque.' },
        { en: 'He lives with his parents.', pt: 'Ele mora com os pais.' }
      ]
    },
    {
      id: 'LEX-pro8-watches', form: 'watches', type: 'single_word', ipa: '/ˈwɒtʃɪz/',
      meaning_en: 'Third person of "watch"; also, more than one watch.', meaning_pt: 'assiste; relógios',
      register: 'neutral', freq: 'high',
      usage_note: 'DUAS sílabas: WATCH-iz. Termina em /tʃ/, som sibilante, então precisa da vogal de apoio. Mesma lógica de "wanted" no passado.',
      common_errors: ['watchs', 'watches numa sílaba só'],
      examples: [
        { en: 'He watches a film every night.', pt: 'Ele assiste a um filme toda noite.' },
        { en: 'She watches the news at eight.', pt: 'Ela assiste ao noticiário às oito.' }
      ]
    },
    {
      id: 'LEX-pro8-glasses', form: 'glasses', type: 'single_word', ipa: '/ˈɡlɑːsɪz/',
      meaning_en: 'Lenses worn to see better; also, more than one glass.', meaning_pt: 'óculos; copos',
      register: 'neutral', freq: 'high',
      usage_note: 'DUAS sílabas: GLA-siz. Termina em /s/, então a sílaba extra é obrigatória — não dá para chiar duas vezes seguidas.',
      common_errors: ['glass (para óculos)', 'glasses numa sílaba'],
      examples: [
        { en: 'He wears glasses.', pt: 'Ele usa óculos.' },
        { en: 'Two glasses of water, please.', pt: 'Dois copos de água, por favor.' }
      ]
    },
    {
      id: 'LEX-pro8-sheworks', form: 'She works', type: 'chunk', pattern: '[He / She] + works',
      ipa: '/ʃi ˈwɜːks/',
      meaning_en: 'Third-person present of "work".', meaning_pt: 'Ela trabalha.',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'O -s da terceira pessoa é o mais engolido de todos por brasileiros, porque o português não marca isso no verbo. Sem ele, a frase soa a iniciante mesmo com vocabulário avançado.',
      common_errors: ['She work here', 'She works /wɜːkz/'],
      examples: [
        { en: 'She works in marketing.', pt: 'Ela trabalha em marketing.' },
        { en: 'He works from home on Fridays.', pt: 'Ele trabalha de casa às sextas.' }
      ],
      cloze: 'She works'
    },
    {
      id: 'LEX-pro8-mysisters', form: "my sister's", type: 'chunk', ipa: '/maɪ ˈsɪstəz/',
      meaning_en: 'Belonging to my sister.', meaning_pt: 'da minha irmã',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'O genitivo segue a MESMA regra de som do plural: depois de /ə/ sonoro, sai /z/. Escrita e som divergem, e o apóstrofo não muda nada na fala.',
      common_errors: ["my sister (sem o 's)", "the house of my sister"],
      examples: [
        { en: "I stayed at my sister's place.", pt: 'Fiquei na casa da minha irmã.' },
        { en: "That's my sister's car.", pt: 'Aquele é o carro da minha irmã.' }
      ],
      accept: ['my sisters']
    },
    {
      id: 'LEX-pro8-itsnotmine', form: "It's not mine", type: 'chunk', ipa: '/ɪts ˈnɒt ˈmaɪn/',
      meaning_en: 'Say something does not belong to you.', meaning_pt: 'Não é meu.',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'Aqui o -s é contração de "is", e sai /s/ porque vem depois do /t/ surdo. Quarta função do -s: plural, terceira pessoa, posse e contração.',
      common_errors: ['Its not mine (sem apóstrofo)', 'Is not mine'],
      examples: [
        { en: "It's not mine — I think it's hers.", pt: 'Não é meu — acho que é dela.' },
        { en: "It's not mine, sorry.", pt: 'Não é meu, desculpa.' }
      ],
      cloze: "It's not mine"
    }
  ],

  recycled: ['LEX-pro7-worked', 'LEX-pro5-live', 'LEX-bod2-glasses', 'LEX-day4-mymotherside', 'LEX-pro6-bad'],

  pronunciation: {
    focus: 'Os três sons do -s, pela mesma vibração que decide o -ed',
    tip_pt: 'É a mesma ideia de PRO-A2-03, aplicada ao outro fim de palavra. Dedos na garganta: se o som antes do -s NÃO vibra (p, t, k, f, th), sai o chiado /s/ — books, cats, stops. Se VIBRA, ou é vogal, sai o zumbido /z/ — jobs, days, lives, sisters. E se a palavra já termina num som sibilante (s, z, sh, ch, ge), aparece a sílaba /ɪz/ — watches, glasses, boxes. Repare: a grafia é sempre "s", mas o som é /z/ na maioria dos plurais. O inglês nunca ajustou a escrita.',
    minimal_pairs: [
      { a: 'books /bʊks/', b: 'jobs /dʒɒbz/', ipa_a: 'chiado', ipa_b: 'zumbido', pt: 'surdo × sonoro antes do -s' },
      { a: 'watches /ˈwɒtʃɪz/', b: 'watch /wɒtʃ/', ipa_a: 'duas sílabas', ipa_b: 'uma', pt: 'sibilante pede sílaba extra' },
      { a: 'She works', b: 'She work ✗', ipa_a: '/wɜːks/', ipa_b: 'sem o -s', pt: 'a terceira pessoa some sem ele' },
      { a: 'lives /lɪvz/', b: 'leaves /liːvz/', ipa_a: 'mora', ipa_b: 'folhas, parte', pt: 'a vogal ainda decide a palavra' }
    ],
    sentence: 'She works six days a week, watches films at night, and lives near my sister\'s place.'
  },

  l1: [
    {
      id: 'L1-drop-third-person-s', category: 'morphology',
      pt_trigger: 'Ela trabalha em marketing.', wrong: 'She work in marketing.',
      correct_forms: ['She works in marketing.'],
      why_pt: 'O português não marca a terceira pessoa com consoante final audível, então o brasileiro não sente falta do -s. É o erro que mais rapidamente identifica um falante como iniciante, mesmo quando o resto da frase é avançado.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro8-sheworks', 'LEX-pro8-lives']
    },
    {
      id: 'L1-plural-s-dropped', category: 'morphology',
      pt_trigger: 'dois livros', wrong: 'two book',
      correct_forms: ['two books /bʊks/'],
      why_pt: 'Em português o plural é redundante — "os livros" marca duas vezes — então o falante confia no numeral e solta a consoante final. Em inglês o -s é a única marca, e sem ele o número e o substantivo deixam de concordar.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro8-books', 'LEX-pro8-cats']
    },
    {
      id: 'L1-s-always-hiss', category: 'phonology',
      pt_trigger: 'jobs, days', wrong: 'jobs e days com chiado /s/',
      correct_forms: ['jobs /dʒɒbz/', 'days /deɪz/'],
      why_pt: 'Como a letra escrita é "s", o brasileiro produz sempre o chiado. Mas depois de som sonoro o inglês exige zumbido /z/ — e a diferença, embora sutil, é constante em quase todo plural da língua.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-pro8-jobs', 'LEX-pro8-days']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual termina com o ZUMBIDO /z/?', options: ['books', 'cats', 'stops', 'days'], answer: 'days', why: 'Termina em vogal, então o -s vira /z/. Os outros três terminam em som surdo → /s/.' },
    { prompt: 'Qual ganha uma SÍLABA extra?', options: ['jobs', 'lives', 'glasses', 'books'], answer: 'glasses', why: 'Termina em /s/ sibilante, então precisa da vogal de apoio: GLA-siz.' },
    { prompt: 'Qual função o -s NÃO exerce em inglês?', options: ['plural', 'terceira pessoa', 'posse', 'passado'], answer: 'passado', why: 'O passado é marcado pelo -ed, não pelo -s.' }
  ],

  sorting: {
    title: 'Como sai o -s final?',
    bins: [
      { key: 's', label: '/s/ chiado' },
      { key: 'z', label: '/z/ zumbido' },
      { key: 'iz', label: '/ɪz/ sílaba nova' }
    ],
    tokens: [
      { text: 'books', bin: 's', lexId: 'LEX-pro8-books' },
      { text: 'cats', bin: 's', lexId: 'LEX-pro8-cats' },
      { text: 'works', bin: 's', lexId: 'LEX-pro8-sheworks' },
      { text: 'jobs', bin: 'z', lexId: 'LEX-pro8-jobs' },
      { text: 'days', bin: 'z', lexId: 'LEX-pro8-days' },
      { text: 'lives', bin: 'z', lexId: 'LEX-pro8-lives' },
      { text: 'watches', bin: 'iz', lexId: 'LEX-pro8-watches' },
      { text: 'glasses', bin: 'iz', lexId: 'LEX-pro8-glasses' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga em que área uma colega trabalha, sem engolir o -s da terceira pessoa.', must_use: 'LEX-pro8-sheworks', models: ['She works in marketing.', 'She works for a small company.'] },
    { scaffold: 'high', situation_pt: 'Diga quantos livros você comprou, com o plural audível.', must_use: 'LEX-pro8-books', models: ['I bought two books yesterday.', 'I have too many books.'] },
    { scaffold: 'mid', situation_pt: 'Conte quantos dias você ficou numa viagem.', must_use: 'LEX-pro8-days', models: ['I was there for three days.', 'We stayed five days.'] },
    { scaffold: 'mid', situation_pt: 'Descreva o hábito noturno de alguém, com um verbo que ganha sílaba extra.', must_use: 'LEX-pro8-watches', models: ['He watches a film every night.', 'She watches the news before bed.'] },
    { scaffold: 'low', situation_pt: 'Escreva uma frase sobre sua irmã em que apareçam o genitivo e a terceira pessoa.', must_use: 'LEX-pro8-mysisters', models: ["My sister's flat is near the park, and she works from home.", "I stayed at my sister's place — she lives with two cats."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "She works six days a week and lives near my sister's place. She watches films at night, wears glasses, and has two cats. It's not an easy job, but she says it pays the bills.",
    translation_pt: 'Ela trabalha seis dias por semana e mora perto da casa da minha irmã. Ela assiste a filmes à noite, usa óculos e tem dois gatos. Não é um trabalho fácil, mas ela diz que paga as contas.',
    tips_pt: 'Conte os -s deste trecho: são mais de dez, e cada um sai diferente. Ponha os dedos na garganta e sinta: works chia, lives zumbe, watches e glasses ganham sílaba. Se todos saírem iguais — ou pior, se sumirem — a gramática inteira da frase se perde no ar.'
  },

  resources: [
    {
      title: 'BBC Learning English — Pronunciation: final -s', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Trata as três realizações do -s com exemplos falados, usando o mesmo critério de vibração deste módulo.'
    },
    {
      title: 'Youglish — busque "she works" e "watches"', provider: 'youglish', media: 'video', role: 'listening',
      url: 'https://youglish.com/',
      level: 'A2–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Ouvir o -s da terceira pessoa aparecendo consistentemente em falantes reais é o que convence o ouvido de que ele não é opcional.'
    },
    {
      title: 'News in Levels — Level 2', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A2', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Notícias são densas em plurais e terceira pessoa. Um locutor, transcrição exata: repita marcando mentalmente cada -s que passa.'
    }
  ]
});
