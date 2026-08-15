/* PRO-A2-03 · The -ed Ending: /t/ /d/ /ɪd/ (A2) — categoria PRO, espinha dorsal
   Variante "Pronunciation Lab" do Documento 4 §4. */
Content.register({
  id: 'PRO-A2-03',
  minutes: 12, difficulty: 3,

  objectives: [
    { en: 'I can pronounce -ed as /t/, /d/ or /ɪd/ without thinking.', pt: 'Consigo pronunciar -ed como /t/, /d/ ou /ɪd/ sem pensar.', skill: 'speaking_production' },
    { en: 'I can hear the past tense in fast speech.', pt: 'Consigo ouvir o passado na fala rápida.', skill: 'listening' },
    { en: 'I can tell the difference between the three endings by feel, not by rule.', pt: 'Consigo distinguir as três terminações pelo tato, não pela regra.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Diga em voz alta: "worked", "played", "wanted". Quantas sílabas tem cada uma?',
    prompt_en: 'Say "worked", "played", "wanted". How many syllables does each have?',
    options: ['Todas com duas', 'Uma, uma e duas', 'Todas com uma', 'Não tenho certeza']
  },

  audio: {
    accent: 'AmE', wpm: 105,
    lines: [
      { speaker: 'Teacher', text: 'Worked. Played. Wanted. How many syllables?' },
      { speaker: 'You', text: 'Two each? Work-ed, play-ed, want-ed?', me: true },
      { speaker: 'Teacher', text: "That's the instinct, and it's wrong for the first two. Worked is one syllable. Played is one syllable." },
      { speaker: 'You', text: 'Just "workt"? "playd"?', me: true },
      { speaker: 'Teacher', text: 'Exactly. The -ed becomes a single consonant glued to the end.' },
      { speaker: 'You', text: 'So when is it two syllables?', me: true },
      { speaker: 'Teacher', text: "Only after a /t/ or a /d/ sound. Wanted. Needed. Decided. You can't say 'wantd', so English adds a vowel." },
      { speaker: 'You', text: "So it's not a rule I choose — it's what the mouth can physically do.", me: true },
      { speaker: 'Teacher', text: 'That is exactly right. Say it fast enough and your mouth chooses correctly on its own.' },
      { speaker: 'You', text: 'Worked, played, wanted. Workt, playd, want-id.', me: true },
      { speaker: 'Teacher', text: 'Perfect. Now never say "work-ed" again.' }
    ]
  },

  text: {
    genre: 'article', title: 'Three endings, and you do not get to choose', coverage: 96,
    body: [
      'Almost every Brazilian learner pronounces [[-ed]] as an extra syllable: work-ed, play-ed, call-ed. It is a reasonable guess — the spelling has two letters, so it looks like it should sound like something. But in most cases those two letters produce a single consonant, and no syllable at all.',
      'There are three possible endings, and which one you get is decided entirely by the sound immediately before it. Not by the spelling, not by the verb, and not by you.',
      'After a voiceless sound — /p/, /k/, /f/, /s/, /ʃ/, /tʃ/ — the ending is [[/t/]]. [[Worked]] is /wɜːkt/, one syllable. Watched is /wɒtʃt/. Stopped is /stɒpt/.',
      'After a voiced sound or any vowel, the ending is [[/d/]]. [[Played]] is /pleɪd/, one syllable. Called is /kɔːld/. Lived is /lɪvd/.',
      'And only after a /t/ or a /d/ does the ending become a real extra syllable, [[/ɪd/]]: [[wanted]] /ˈwɒntɪd/, [[needed]] /ˈniːdɪd/, decided /dɪˈsaɪdɪd/. The reason is purely mechanical — your mouth cannot produce "wantd" without a vowel in between, so English supplies one.',
      'That last point is the whole lesson. This is not a rule you apply; it is a description of what a mouth can physically do at speed. Put your fingers on your throat and say "sssss" then "zzzzz" — the vibration you feel on the second is what decides between /t/ and /d/.',
      'Why it matters beyond sounding native: the past tense often lives entirely in that one consonant. "I work here" and "I worked here" differ by a single /t/, and if you swallow it, your listener hears the present. The tense you spent months learning {{disappears}} at the last moment.'
    ],
    glossary: [
      { word: 'disappears', en: 'stops being visible or audible', pt: 'desaparece' }
    ],
    translation_pt: 'Quase todo aprendiz brasileiro pronuncia o -ed como uma sílaba extra: work-ed, play-ed, call-ed. É um chute razoável — a grafia tem duas letras, então parece que deveria soar como alguma coisa. Mas na maioria dos casos essas duas letras produzem uma consoante só, e nenhuma sílaba. Há três terminações possíveis, e qual delas você recebe é decidido inteiramente pelo som imediatamente anterior. Não pela grafia, não pelo verbo, e não por você. Depois de som surdo — /p/, /k/, /f/, /s/, /ʃ/, /tʃ/ — a terminação é /t/. "Worked" é /wɜːkt/, uma sílaba. "Watched" é /wɒtʃt/. "Stopped" é /stɒpt/. Depois de som sonoro ou de qualquer vogal, a terminação é /d/. "Played" é /pleɪd/, uma sílaba. "Called" é /kɔːld/. "Lived" é /lɪvd/. E só depois de /t/ ou /d/ é que a terminação vira uma sílaba extra de verdade, /ɪd/: wanted /ˈwɒntɪd/, needed /ˈniːdɪd/, decided /dɪˈsaɪdɪd/. O motivo é puramente mecânico — sua boca não consegue produzir "wantd" sem uma vogal no meio, então o inglês fornece uma. Esse último ponto é a lição inteira. Isto não é uma regra que você aplica; é a descrição do que uma boca consegue fazer fisicamente em velocidade. Ponha os dedos na garganta e diga "sssss" e depois "zzzzz" — a vibração que você sente na segunda é o que decide entre /t/ e /d/. Por que isso importa além de soar nativo: o passado muitas vezes vive inteiro naquela consoante. "I work here" e "I worked here" diferem por um único /t/, e se você o engolir, quem ouve entende o presente. O tempo verbal que você levou meses aprendendo desaparece no último instante.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What decides which -ed ending you get?',
      options: [
        { text: 'The spelling of the verb.', correct: false },
        { text: 'The sound immediately before the ending.', correct: true, feedback: 'Isso: é o som anterior, não a grafia nem a escolha do falante.' },
        { text: 'Whether the verb is regular or irregular.', correct: false }
      ], answer: 'The sound immediately before the ending.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When does -ed become a real extra syllable?',
      options: [
        { text: 'Only after a /t/ or /d/ sound.', correct: true },
        { text: 'After any consonant.', correct: false },
        { text: 'After a vowel.', correct: false }
      ], answer: 'Only after a /t/ or /d/ sound.', evidence: 'only after a /t/ or a /d/'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How many syllables does "played" have?',
      options: [
        { text: 'One', correct: true },
        { text: 'Two', correct: false },
        { text: 'It depends on the accent.', correct: false }
      ], answer: 'One'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say this is not a rule you apply?',
      options: [
        { text: 'Because it describes what the mouth can physically do at speed.', correct: true },
        { text: 'Because the rule has too many exceptions.', correct: false },
        { text: 'Because native speakers ignore it.', correct: false }
      ], answer: 'Because it describes what the mouth can physically do at speed.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says swallowing the -ed only affects how native you sound.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'your listener hears the present'
    }
  ],

  items: [
    {
      id: 'LEX-pro7-worked', form: 'worked', type: 'single_word', ipa: '/wɜːkt/',
      meaning_en: 'Past of "work".', meaning_pt: 'trabalhou, trabalhei',
      register: 'neutral', freq: 'high',
      usage_note: 'UMA sílaba: /wɜːkt/. O /k/ é surdo, então o -ed sai /t/. Dizer "work-ed" acrescenta uma sílaba que não existe.',
      common_errors: ['work-ed /ˈwɜːkɪd/', 'workd'],
      examples: [
        { en: 'I worked here for two years.', pt: 'Trabalhei aqui por dois anos.' },
        { en: 'She worked late yesterday.', pt: 'Ela trabalhou até tarde ontem.' }
      ]
    },
    {
      id: 'LEX-pro7-watched', form: 'watched', type: 'single_word', ipa: '/wɒtʃt/',
      meaning_en: 'Past of "watch".', meaning_pt: 'assistiu, assisti',
      register: 'neutral', freq: 'high',
      usage_note: 'UMA sílaba. O /tʃ/ é surdo, então o -ed vira /t/ colado. Cuidado: apesar de terminar em "ch", não vira /ɪd/ — só /t/ e /d/ de VERDADE geram sílaba.',
      common_errors: ['watch-ed /ˈwɒtʃɪd/'],
      examples: [
        { en: 'I watched a film last night.', pt: 'Assisti a um filme ontem à noite.' },
        { en: 'We watched the whole series.', pt: 'A gente assistiu à série inteira.' }
      ]
    },
    {
      id: 'LEX-pro7-stopped', form: 'stopped', type: 'single_word', ipa: '/stɒpt/',
      meaning_en: 'Past of "stop".', meaning_pt: 'parou, parei',
      register: 'neutral', freq: 'high',
      usage_note: 'UMA sílaba. O /p/ é surdo → /t/. Repare que o "pp" duplo da grafia não muda nada no som.',
      common_errors: ['stop-ped /ˈstɒpɪd/'],
      examples: [
        { en: 'The bus stopped at the corner.', pt: 'O ônibus parou na esquina.' },
        { en: 'It stopped raining.', pt: 'Parou de chover.' }
      ]
    },
    {
      id: 'LEX-pro7-played', form: 'played', type: 'single_word', ipa: '/pleɪd/',
      meaning_en: 'Past of "play".', meaning_pt: 'jogou, joguei',
      register: 'neutral', freq: 'high',
      usage_note: 'UMA sílaba. Termina em vogal, então o -ed vira /d/ com voz. Nunca "play-ed".',
      common_errors: ['play-ed /ˈpleɪɪd/'],
      examples: [
        { en: 'We played football on Sunday.', pt: 'A gente jogou futebol no domingo.' },
        { en: 'She played the piano for an hour.', pt: 'Ela tocou piano por uma hora.' }
      ]
    },
    {
      id: 'LEX-pro7-called', form: 'called', type: 'single_word', ipa: '/kɔːld/',
      meaning_en: 'Past of "call".', meaning_pt: 'ligou, liguei',
      register: 'neutral', freq: 'high',
      usage_note: 'UMA sílaba. O /l/ é sonoro → /d/. É um dos verbos mais frequentes no passado, e o erro nele é muito audível.',
      common_errors: ['call-ed /ˈkɔːlɪd/'],
      examples: [
        { en: 'I called my mother yesterday.', pt: 'Liguei para minha mãe ontem.' },
        { en: 'Nobody called back.', pt: 'Ninguém retornou a ligação.' }
      ]
    },
    {
      id: 'LEX-pro7-lived', form: 'lived', type: 'single_word', ipa: '/lɪvd/',
      meaning_en: 'Past of "live".', meaning_pt: 'morou, morei',
      register: 'neutral', freq: 'high',
      usage_note: 'UMA sílaba. O /v/ é sonoro → /d/. E a vogal continua sendo o /ɪ/ relaxado de PRO-A2-01 — não é /liːvd/.',
      common_errors: ['live-ed', 'leaved'],
      examples: [
        { en: 'I lived in Portugal for a year.', pt: 'Morei em Portugal por um ano.' },
        { en: 'They lived next door.', pt: 'Eles moravam na casa ao lado.' }
      ]
    },
    {
      id: 'LEX-pro7-wanted', form: 'wanted', type: 'single_word', ipa: '/ˈwɒntɪd/',
      meaning_en: 'Past of "want".', meaning_pt: 'quis, queria',
      register: 'neutral', freq: 'high',
      usage_note: 'DUAS sílabas: WANT-id. Aqui sim o -ed vira sílaba, porque o verbo já termina em /t/ e a boca não consegue emendar "wantd".',
      common_errors: ['wantd', 'want /wɒnt/'],
      examples: [
        { en: 'I wanted to call you.', pt: 'Eu queria te ligar.' },
        { en: 'She wanted a window seat.', pt: 'Ela queria um assento na janela.' }
      ]
    },
    {
      id: 'LEX-pro7-needed', form: 'needed', type: 'single_word', ipa: '/ˈniːdɪd/',
      meaning_en: 'Past of "need".', meaning_pt: 'precisou, precisei',
      register: 'neutral', freq: 'high',
      usage_note: 'DUAS sílabas: NEED-id. O verbo termina em /d/, então a vogal de apoio é obrigatória.',
      common_errors: ['needd', 'need /niːd/'],
      examples: [
        { en: 'I needed more time.', pt: 'Eu precisava de mais tempo.' },
        { en: 'We needed a bigger table.', pt: 'A gente precisava de uma mesa maior.' }
      ]
    },
    {
      id: 'LEX-pro7-decided', form: 'decided', type: 'single_word', ipa: '/dɪˈsaɪdɪd/',
      meaning_en: 'Past of "decide".', meaning_pt: 'decidiu, decidi',
      register: 'neutral', freq: 'high',
      usage_note: 'TRÊS sílabas: de-CI-did. Termina em /d/ → sílaba extra. A batida fica na segunda sílaba, não na última.',
      common_errors: ['decid-ed com batida no fim', 'decidd'],
      examples: [
        { en: 'We decided to stay another night.', pt: 'A gente decidiu ficar mais uma noite.' },
        { en: 'I decided not to go.', pt: 'Decidi não ir.' }
      ]
    },
    {
      id: 'LEX-pro7-iworkedhere', form: 'I worked here', type: 'chunk', ipa: '/aɪ ˈwɜːkt hɪə/',
      meaning_en: 'Say you had a job somewhere in the past.', meaning_pt: 'Eu trabalhei aqui.',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'A frase-teste do módulo. "I work here" e "I worked here" diferem por um único /t/. Engolir esse /t/ apaga o passado inteiro da frase.',
      common_errors: ['I work here (querendo dizer o passado)', 'I work-ed here'],
      examples: [
        { en: 'I worked here for two years.', pt: 'Trabalhei aqui por dois anos.' },
        { en: 'I worked here before, actually.', pt: 'Na verdade eu já trabalhei aqui antes.' }
      ],
      cloze: 'worked here'
    }
  ],

  recycled: ['LEX-day6-ididntdomuch', 'LEX-day6-istayedin', 'LEX-pro5-live', 'LEX-pro-stop', 'LEX-day6-iwentto'],

  pronunciation: {
    focus: 'Os três sons do -ed, escolhidos pela boca e não pelo falante',
    tip_pt: 'Ponha os dedos na garganta. Diga "sssss" — sem vibração, som surdo. Diga "zzzzz" — com vibração, som sonoro. É essa vibração que decide tudo. Se o som antes do -ed NÃO vibra (p, k, f, s, sh, ch), sai /t/: worked, stopped, watched. Se VIBRA, ou se é vogal, sai /d/: played, called, lived. E só se o verbo já termina em /t/ ou /d/ é que aparece uma sílaba nova /ɪd/: wanted, needed, decided — porque a boca não consegue emendar duas plosivas iguais. Fale rápido e a boca acerta sozinha; fale devagar demais e você acrescenta sílabas que não existem.',
    minimal_pairs: [
      { a: 'worked /wɜːkt/', b: 'work-ed /ˈwɜːkɪd/', ipa_a: 'uma sílaba', ipa_b: '✗ duas', pt: 'som surdo pede /t/ colado' },
      { a: 'played /pleɪd/', b: 'play-ed /ˈpleɪɪd/', ipa_a: 'uma sílaba', ipa_b: '✗ duas', pt: 'vogal pede /d/ colado' },
      { a: 'wanted /ˈwɒntɪd/', b: 'want /wɒnt/', ipa_a: 'duas sílabas — aqui sim', ipa_b: 'uma', pt: 'só depois de /t/ ou /d/' },
      { a: 'I work here', b: 'I worked here', ipa_a: 'presente', ipa_b: 'passado', pt: 'a diferença é um /t/ só' }
    ],
    sentence: 'I worked late, called my mother, watched a film and decided I needed a holiday.'
  },

  l1: [
    {
      id: 'L1-ed-extra-syllable', category: 'phonology',
      pt_trigger: 'worked, played, called', wrong: 'work-ed, play-ed, call-ed',
      correct_forms: ['worked /wɜːkt/', 'played /pleɪd/', 'called /kɔːld/'],
      why_pt: 'A grafia com duas letras sugere um som próprio, e o português não tem consoantes finais agrupadas, então a boca insere uma vogal de apoio. O resultado é uma sílaba que não existe, em quase todo verbo regular do passado.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro7-worked', 'LEX-pro7-played', 'LEX-pro7-called']
    },
    {
      id: 'L1-ed-swallowed', category: 'phonology',
      pt_trigger: 'Eu trabalhei aqui.', wrong: 'I work here.',
      correct_forms: ['I worked here. /wɜːkt/'],
      why_pt: 'Corrigido do excesso, o aprendiz cai no oposto: engole o -ed inteiro. Como o passado regular vive só nessa consoante, quem ouve entende presente — e o tempo verbal se perde no último instante da palavra.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-pro7-iworkedhere', 'LEX-pro7-worked']
    },
    {
      id: 'L1-ed-always-id', category: 'phonology',
      pt_trigger: 'watched', wrong: 'watch-id /ˈwɒtʃɪd/',
      correct_forms: ['watched /wɒtʃt/'],
      why_pt: 'Depois de aprender que "wanted" tem sílaba extra, o aprendiz generaliza para todo verbo terminado em som parecido. Só /t/ e /d/ REAIS geram a sílaba — "ch" e "sh" não.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-pro7-watched', 'LEX-pro7-wanted']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual tem DUAS sílabas?', options: ['worked', 'played', 'wanted', 'called'], answer: 'wanted', why: 'Só "wanted" termina em /t/ antes do -ed, então ganha a sílaba /ɪd/.' },
    { prompt: 'Qual termina com o som /t/?', options: ['played', 'lived', 'called', 'stopped'], answer: 'stopped', why: 'O /p/ é surdo, então o -ed sai /t/. Os outros três terminam em som sonoro → /d/.' },
    { prompt: 'Qual NÃO ganha sílaba extra?', options: ['wanted', 'needed', 'decided', 'watched'], answer: 'watched', why: '"Watch" termina em /tʃ/, não em /t/ — então é /wɒtʃt/, uma sílaba só.' }
  ],

  sorting: {
    title: 'Como termina o -ed?',
    bins: [
      { key: 't', label: '/t/ colado (surdo antes)' },
      { key: 'd', label: '/d/ colado (sonoro antes)' },
      { key: 'id', label: '/ɪd/ sílaba nova' }
    ],
    tokens: [
      { text: 'worked', bin: 't', lexId: 'LEX-pro7-worked' },
      { text: 'watched', bin: 't', lexId: 'LEX-pro7-watched' },
      { text: 'stopped', bin: 't', lexId: 'LEX-pro7-stopped' },
      { text: 'played', bin: 'd', lexId: 'LEX-pro7-played' },
      { text: 'called', bin: 'd', lexId: 'LEX-pro7-called' },
      { text: 'lived', bin: 'd', lexId: 'LEX-pro7-lived' },
      { text: 'wanted', bin: 'id', lexId: 'LEX-pro7-wanted' },
      { text: 'needed', bin: 'id', lexId: 'LEX-pro7-needed' },
      { text: 'decided', bin: 'id', lexId: 'LEX-pro7-decided' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga que você trabalhou num lugar por dois anos, sem engolir o -ed.', must_use: 'LEX-pro7-iworkedhere', models: ['I worked here for two years.', 'I worked there for about two years.'] },
    { scaffold: 'high', situation_pt: 'Conte o que você assistiu ontem à noite.', must_use: 'LEX-pro7-watched', models: ['I watched a film last night.', 'We watched two episodes.'] },
    { scaffold: 'mid', situation_pt: 'Diga que você precisava de mais tempo — verbo com sílaba extra.', must_use: 'LEX-pro7-needed', models: ['I needed more time.', 'We needed another day.'] },
    { scaffold: 'mid', situation_pt: 'Conte uma decisão que vocês tomaram na viagem.', must_use: 'LEX-pro7-decided', models: ['We decided to stay another night.', 'We decided to take the train instead.'] },
    { scaffold: 'low', situation_pt: 'Conte o seu fim de semana em três frases, usando pelo menos um verbo de cada uma das três terminações.', must_use: 'LEX-pro7-called', models: ['I worked on Saturday, called my sister in the evening, and decided to stay in on Sunday.', 'I played football, watched a film, and needed a nap afterwards.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I worked late on Friday, so I stopped on the way home and called my sister. We talked for an hour. On Saturday I played football, watched a film, and decided I needed a proper rest. I lived like that for years and never noticed.",
    translation_pt: 'Trabalhei até tarde na sexta, então parei no caminho de casa e liguei para minha irmã. A gente conversou por uma hora. No sábado joguei futebol, assisti a um filme, e decidi que precisava de um descanso de verdade. Vivi assim por anos e nunca percebi.',
    tips_pt: 'Conte as sílabas enquanto fala: worked (1), stopped (1), called (1), talked (1), played (1), watched (1), decided (3), needed (2), lived (1). Se alguma das de uma sílaba sair com duas, você acrescentou uma vogal que não existe. Ponha os dedos na garganta para sentir qual terminação a boca escolhe sozinha.'
  },

  resources: [
    {
      title: 'BBC Learning English — Pronunciation: -ed endings', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Trata exatamente as três terminações com exemplos falados e a explicação da vibração — o critério físico que este módulo usa.'
    },
    {
      title: 'Youglish — busque "worked" e "wanted"', provider: 'youglish', media: 'video', role: 'listening',
      url: 'https://youglish.com/',
      level: 'A2–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Falantes reais em velocidade natural. Ouvir "worked" saindo em uma sílaba dezenas de vezes convence o ouvido melhor que qualquer regra escrita.'
    },
    {
      title: 'News in Levels — Level 2', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A2', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Notícia é narrativa em passado por definição, então cada texto é denso em verbos regulares — um locutor só e transcrição exata para repetir logo depois.'
    }
  ]
});
