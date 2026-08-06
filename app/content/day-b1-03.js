/* DAY-B1-03 · Telling Anecdotes (B1) */
Content.register({
  id: 'DAY-B1-03',
  minutes: 17, difficulty: 3,

  objectives: [
    { en: 'I can tell a short everyday story with a clear beginning, middle and point.', pt: 'Consigo contar um causo do dia a dia com começo, meio e desfecho claros.', skill: 'speaking_production' },
    { en: 'I can use the storytelling markers native speakers actually use.', pt: 'Consigo usar os marcadores de narrativa que nativos realmente usam.', skill: 'speaking_production' },
    { en: 'I can react to someone else\'s story so they keep telling it.', pt: 'Consigo reagir à história do outro de forma que ele continue contando.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Pense num causo que você conta bem em português. Quanto tempo ele leva? E qual é a primeira frase que você usa para começar?',
    prompt_en: 'Think of a story you tell well in Portuguese. How does the first sentence go?'
  },

  audio: {
    accent: 'AmE', wpm: 150,
    lines: [
      { speaker: 'Theo', text: "Okay, so you'll never guess what happened to me yesterday." },
      { speaker: 'You', text: "Oh no. What?", me: true },
      { speaker: 'Theo', text: "So basically, I'd been waiting for this delivery all week, right? Expensive thing." },
      { speaker: 'You', text: "Right.", me: true },
      { speaker: 'Theo', text: "So I'm working from home, and out of nowhere the doorbell rings. I run down, open the door — nobody's there." },
      { speaker: 'You', text: "Wait, nobody?", me: true },
      { speaker: 'Theo', text: "Nobody. But there's a box. And I'm like, great, finally. So I bring it in, open it up…" },
      { speaker: 'You', text: "Don't tell me it was the wrong thing.", me: true },
      { speaker: 'Theo', text: "It was a box of forty rubber ducks." },
      { speaker: 'You', text: "No way. Shut up!", me: true },
      { speaker: 'Theo', text: "I swear. Wrong address, wrong everything. Long story short, my actual package showed up two days later, and I still have the ducks." },
      { speaker: 'You', text: "That's amazing. What are you gonna do with forty ducks?", me: true },
      { speaker: 'Theo', text: "Honestly? No idea." }
    ]
  },

  text: {
    genre: 'article', title: 'Every Good Story Has the Same Five Bones', coverage: 95,
    body: [
      'Telling a story is where B1 learners suddenly sound like beginners again. The grammar is fine, the words are there, and yet it comes out flat — a list of events instead of a story. The reason is almost never vocabulary. It is that English stories run on a small set of signposts, and without them the listener does not know when to react.',
      'It starts with a hook: "[[You\'ll never guess what happened]]" or just "So this happened yesterday." This is a promise that something is coming, and it buys you the floor. Then the setup, and here is the trick learners miss: English narrators switch into the **present tense** for the exciting part. "So I\'m working from home, and [[out of nowhere]] the doorbell rings." That is not a mistake. It is the historical present, and it makes the story feel like it is happening now.',
      'The third bone is the twist, and English marks it out loud: "and [[I\'m like]], great, finally…" The quotative "I\'m like" introduces what you said, thought or felt — and it is now the most common way to report speech in casual English, far more frequent than "I said". "[[I was like]]" is the past version.',
      'Fourth, the listener. Stories in English are not monologues: the listener is expected to interrupt with "[[No way]]", "[[Shut up!]]" (which means "I cannot believe it", not "be quiet"), or "wait, what?" A silent listener in English reads as bored, so if you are the one listening, say something. Portuguese speakers often stay politely quiet and accidentally kill the story.',
      'Finally, the landing. "[[Long story short]]" lets you skip ahead when it is running on, and every story needs an ending line — even a small one: "and I still have the ducks." Without a landing, the listener does not know it is over, and you get that awkward pause where nobody is sure whose turn it is.'
    ],
    glossary: [
      { word: 'signposts', en: 'small phrases that show the listener where you are in the story', pt: 'sinalizadores' },
      { word: 'quotative', en: 'a word used to introduce what someone said or thought', pt: 'introdutor de fala' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do B1 learners sound flat when telling stories?',
      options: [
        { text: 'They lack the signposts that tell the listener when to react.', correct: true },
        { text: 'Their vocabulary is too small.', correct: false },
        { text: 'They speak too quickly.', correct: false }
      ], answer: 'They lack the signposts.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why do English narrators switch to the present tense mid-story?',
      options: [
        { text: 'It makes the story feel like it is happening now.', correct: true },
        { text: 'Because past tense is grammatically wrong there.', correct: false },
        { text: 'Because it is easier to pronounce.', correct: false }
      ], answer: 'It makes the story feel immediate.', evidence: 'it makes the story feel like it is happening now'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "Shut up!" mean when reacting to a story?',
      options: [
        { text: 'I cannot believe it.', correct: true },
        { text: 'Be quiet, I want to talk.', correct: false },
        { text: 'I am not interested.', correct: false }
      ], answer: 'I cannot believe it.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is "I\'m like" used for?',
      options: [
        { text: 'To introduce what you said, thought or felt.', correct: true },
        { text: 'To compare two things.', correct: false },
        { text: 'To express that you enjoy something.', correct: false }
      ], answer: 'To introduce speech or thought.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the text warn Portuguese speakers about staying quiet?',
      options: [
        { text: 'Because a silent listener reads as bored in English and kills the story.', correct: true },
        { text: 'Because interrupting is considered rude in English.', correct: false },
        { text: 'Because the narrator will speak faster.', correct: false }
      ], answer: 'Silence reads as boredom.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says a story can end without any closing line.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'every story needs an ending line'
    }
  ],

  items: [
    {
      id: 'LEX-day3-youllneverguess', form: "You'll never guess what happened", type: 'chunk', ipa: '/jul ˌnevə ˈɡes wɒt ˈhæpənd/',
      meaning_en: 'Story opener that promises something surprising.',
      meaning_pt: 'Você não vai adivinhar o que aconteceu.', register: 'informal', freq: 'high', functions: ['storytelling'],
      usage_note: 'Abre a história e garante a atenção. Ninguém tenta adivinhar de verdade — a resposta esperada é "What?" ou "Oh no, what?".',
      examples: [
        { en: "You'll never guess what happened to me yesterday.", pt: 'Você não vai adivinhar o que aconteceu comigo ontem.' },
        { en: "You'll never guess who I ran into.", pt: 'Você não vai adivinhar quem eu encontrei.' }
      ]
    },
    {
      id: 'LEX-day3-sobasically', form: 'So basically…', type: 'chunk', ipa: '/səʊ ˈbeɪsɪkli/',
      meaning_en: 'Signal the start of the background information.',
      meaning_pt: 'Então, basicamente… / Tipo assim…', register: 'informal', freq: 'high', functions: ['storytelling'],
      usage_note: 'Marcador de abertura do contexto. Não significa literalmente "de forma básica" — é só um sinal de "vou começar a contar".',
      examples: [
        { en: "So basically, I'd been waiting all week.", pt: 'Então, basicamente, eu estava esperando a semana toda.' },
        { en: 'So basically the whole thing was a misunderstanding.', pt: 'Então, basicamente, a coisa toda foi um mal-entendido.' }
      ]
    },
    {
      id: 'LEX-day3-outofnowhere', form: 'out of nowhere', type: 'chunk', ipa: '/ˌaʊt əv ˈnəʊweə/',
      meaning_en: 'Suddenly and unexpectedly.',
      meaning_pt: 'do nada / de repente', register: 'informal', freq: 'high', functions: ['storytelling'],
      usage_note: 'Marca a virada da história. Colocado logo antes do evento surpresa, avisa o ouvinte de que a parte boa está chegando.',
      examples: [
        { en: 'Out of nowhere, the doorbell rings.', pt: 'Do nada, a campainha toca.' },
        { en: 'And then out of nowhere she just laughed.', pt: 'E aí do nada ela simplesmente riu.' }
      ]
    },
    {
      id: 'LEX-day3-imlike', form: "I'm like / I was like", type: 'chunk', ipa: '/aɪm ˈlaɪk/',
      meaning_en: 'Introduce what you said, thought or felt.',
      meaning_pt: 'E eu, tipo… / Aí eu falei…', register: 'informal', freq: 'high', functions: ['storytelling'],
      pattern: "I'm like + [FALA / PENSAMENTO]",
      usage_note: 'Hoje é a forma mais comum de reportar fala em conversa casual, mais que "I said". Só na fala — nunca em texto formal. Serve também para pensamento não dito.',
      examples: [
        { en: "And I'm like, great, finally.", pt: 'E eu, tipo, ótimo, até que enfim.' },
        { en: "She was like, 'no way', and I was like, 'I know!'", pt: 'Ela, tipo, "não acredito", e eu, tipo, "pois é!"' }
      ],
      source: 'Merriam-Webster (entrada "like", uso quotativo); Cambridge Dictionary (quotative like).'
    },
    {
      id: 'LEX-day3-noway', form: 'No way!', type: 'chunk', ipa: '/ˌnəʊ ˈweɪ/',
      meaning_en: 'Expression of disbelief — "I can\'t believe it."',
      meaning_pt: 'Não acredito! / Sério?!', register: 'informal', freq: 'high', functions: ['reacting'],
      usage_note: 'Reação padrão do ouvinte. Não é discordância nem recusa — é surpresa. Com outra entonação, "no way" também significa "de jeito nenhum".',
      examples: [
        { en: 'No way! What did you do?', pt: 'Não acredito! O que você fez?' },
        { en: '— And it was empty. — No way.', pt: '— E estava vazio. — Não acredito.' }
      ]
    },
    {
      id: 'LEX-day3-shutup', form: 'Shut up!', type: 'chunk', ipa: '/ˌʃʌt ˈʌp/',
      meaning_en: 'Playful disbelief — "I can\'t believe that."',
      meaning_pt: 'Para! / Mentira!', register: 'informal', freq: 'high', functions: ['reacting'],
      usage_note: '⚠️ Aqui NÃO significa "cale a boca". Dito com sorriso e voz subindo, é surpresa animada entre amigos. Só com quem tem intimidade — com estranhos, soa como o sentido literal.',
      examples: [
        { en: '— I got the job. — Shut up! Seriously?', pt: '— Consegui o emprego. — Para! Sério?' },
        { en: 'Shut up, that did not happen!', pt: 'Mentira, isso não aconteceu!' }
      ]
    },
    {
      id: 'LEX-day3-longstoryshort', form: 'Long story short', type: 'chunk', ipa: '/ˌlɒŋ ˈstɔːri ˈʃɔːt/',
      meaning_en: 'Skip to the end of the story.',
      meaning_pt: 'Resumindo… / Encurtando a história…', register: 'informal', freq: 'high', functions: ['storytelling'],
      usage_note: 'Ferramenta de resgate: use quando perceber que a história está longa demais. Sinaliza que o desfecho vem agora, e o ouvinte agradece.',
      examples: [
        { en: 'Long story short, I still have the ducks.', pt: 'Resumindo, eu ainda tenho os patos.' },
        { en: "Long story short, we missed the flight.", pt: 'Encurtando, perdemos o voo.' }
      ]
    },
    {
      id: 'LEX-day3-itturnsout', form: 'It turns out…', type: 'chunk', ipa: '/ɪt ˈtɜːnz aʊt/',
      meaning_en: 'Reveal information discovered later.',
      meaning_pt: 'Acontece que… / No fim das contas…', register: 'informal', freq: 'high', functions: ['storytelling'],
      pattern: 'It turns out (that) + [ORAÇÃO]',
      usage_note: 'Introduz a revelação — o momento em que a história faz sentido. Frequentemente aparece como "turns out" só, sem o "it", na fala rápida.',
      examples: [
        { en: 'It turns out it was the wrong address.', pt: 'Acontece que era o endereço errado.' },
        { en: 'Turns out she knew the whole time.', pt: 'No fim das contas, ela sabia o tempo todo.' }
      ]
    },
    {
      id: 'LEX-day3-guesswhat', form: 'Guess what?', type: 'chunk', ipa: '/ˌɡes ˈwɒt/',
      meaning_en: 'Short attention-grabbing story opener.',
      meaning_pt: 'Adivinha? / Sabe o que aconteceu?', register: 'informal', freq: 'high', functions: ['storytelling'],
      usage_note: 'Versão curta do gancho. A resposta esperada é "What?" — funciona como um pedido de permissão para contar.',
      examples: [
        { en: 'Guess what? I got the job!', pt: 'Adivinha? Consegui o emprego!' },
        { en: '— Guess what. — What?', pt: '— Adivinha. — O quê?' }
      ]
    },
    {
      id: 'LEX-day3-ranintosomeone', form: 'run into someone', type: 'phrasal_verb', ipa: '/ˌrʌn ˈɪntuː/',
      meaning_en: 'Meet someone by chance.',
      meaning_pt: 'encontrar por acaso / dar de cara com', register: 'informal', freq: 'high', functions: ['storytelling'],
      usage_note: 'Sempre acidental — nunca um encontro marcado. É o gatilho mais comum de causo em inglês: "you\'ll never guess who I ran into".',
      examples: [
        { en: 'I ran into my old boss at the airport.', pt: 'Dei de cara com meu ex-chefe no aeroporto.' },
        { en: 'Guess who I ran into yesterday!', pt: 'Adivinha quem eu encontrei ontem!' }
      ]
    }
  ],

  recycled: ['LEX-rel2-longtimenosee', 'LEX-dayb-drivesmenuts', 'LEX-dayb-theworst', 'LEX-dayb-right', 'LEX-prob-gonna', 'LEX-prob-kinda', 'LEX-relb-goingincircles'],

  grammar: {
    id: 'GRM-narrative-tenses',
    name_pt: 'Os tempos da narrativa: past perfect para o antes, presente para o clímax',
    noticing: [
      "[[I'd been waiting]] for this delivery all week.",
      "So [[I'm working]] from home, and the doorbell [[rings]].",
      "I [[ran]] down and [[opened]] the door.",
      "My package [[showed up]] two days later."
    ],
    question: 'Quatro tempos verbais diferentes numa história só. Qual é a função de cada um?',
    rule_pt: 'Histórias em inglês usam três camadas. **Past perfect** (`had + particípio`) para o que já tinha acontecido ANTES do ponto da história: "I\'d been waiting all week" — o cenário. **Past simple** para os eventos na ordem em que aconteceram: "I ran down and opened the door" — a espinha dorsal. E o **presente histórico** para a parte mais emocionante: "so I\'m working from home, and the doorbell rings". Não é erro nem descuido — é escolha estilística que aproxima a cena do ouvinte, e todo nativo faz. Você não precisa produzir o presente histórico para ser entendido, mas precisa reconhecê-lo, ou vai achar que a pessoa se confundiu no tempo verbal.',
    practice: [
      { stem: "I ___ been waiting for it all week.", answer: "'d", alts: ['had'], pt: 'Eu estava esperando por isso a semana toda.' },
      { stem: "So I'm working from home, and the doorbell ___.", answer: 'rings', pt: 'Então estou trabalhando em casa, e a campainha toca.' },
      { stem: "I ___ down and opened the door.", answer: 'ran', pt: 'Eu desci correndo e abri a porta.' },
      { stem: "It turns ___ it was the wrong address.", answer: 'out', pt: 'Acontece que era o endereço errado.' }
    ]
  },

  pronunciation: {
    focus: 'A melodia do causo: a história é contada com a voz, não só com as palavras',
    tip_pt: 'Aqui a entonação não é detalhe, é a história inteira. O gancho sobe ("You\'ll never GUESS what happened"). O contexto é rápido e plano, quase sem emoção — é só informação. Antes da virada há uma PAUSA curta, e ela vale mais que qualquer palavra: "and I open it up… …forty rubber ducks." O desfecho desce e desacelera. Se você contar tudo na mesma velocidade e no mesmo tom, a história morre mesmo com o vocabulário perfeito. Treine exagerando: é quase impossível exagerar demais num causo em inglês.',
    minimal_pairs: [
      { a: 'Shut up! ↗ (sorrindo)', b: 'Shut up. ↘ (sério)', ipa_a: 'não acredito!', ipa_b: 'cale a boca', pt: 'a entonação inverte o sentido' },
      { a: 'No way! ↗', b: 'No way. ↘', ipa_a: 'surpresa', ipa_b: 'recusa firme', pt: 'mesma frase, funções opostas' },
      { a: "I'm like", b: 'I like', ipa_a: '/aɪm ˈlaɪk/', ipa_b: '/aɪ ˈlaɪk/', pt: 'eu falei × eu gosto' },
      { a: 'ran into', b: 'run into', ipa_a: '/ˌræn ˈɪntuː/ passado', ipa_b: '/ˌrʌn ˈɪntuː/ presente', pt: 'a vogal marca o tempo' }
    ],
    sentence: "You'll never guess what happened. So basically, out of nowhere the doorbell rings — and I'm like, finally. Long story short, it was forty rubber ducks."
  },

  l1: [
    {
      id: 'L1-story-silent-listener', category: 'pragmatic',
      pt_trigger: 'Ouvir a história de alguém em silêncio, por educação.', wrong: '(silêncio total até o fim da história)',
      correct_forms: ['No way! · Shut up! · Wait, what? · Oh my god. · Right.'],
      why_pt: 'Em português, ouvir calado pode ser sinal de atenção. Em inglês, silêncio lê-se como tédio, e o narrador acelera ou desiste. Interromper com reação curta é obrigatório — é assim que se demonstra interesse.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-day3-noway', 'LEX-day3-shutup']
    },
    {
      id: 'L1-story-shutup-literal', category: 'pragmatic',
      pt_trigger: 'Ouvir "Shut up!" no meio da sua história e achar que foi grosseria.', wrong: '(ficar ofendido e parar de contar)',
      correct_forms: ['(continuar contando — é entusiasmo, não repreensão)'],
      why_pt: 'Traduzido é "cale a boca", mas com sorriso e voz subindo significa "não acredito". Mal-entendido clássico que pode gerar constrangimento real entre amigos.',
      severity: 'blocks_meaning', frequency: 'common',
      related: ['LEX-day3-shutup']
    },
    {
      id: 'L1-story-i-said', category: 'register',
      pt_trigger: 'Aí eu falei "não acredito".', wrong: 'Then I said "I don\'t believe". · And I spoke "no way".',
      correct_forms: ['And I was like, "no way."', 'And I said, "no way."'],
      why_pt: 'Dois problemas: "speak" não introduz fala direta em inglês (é "say"), e em conversa casual o mais natural hoje é "I was like". Usar só "I said" não está errado, mas soa mais formal e datado entre jovens.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-day3-imlike']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas é reação de OUVINTE, não de narrador?', options: ['No way!', 'So basically…', 'Long story short', 'It turns out'], answer: 'No way!', why: 'As outras três são marcadores de quem está contando. "No way" é de quem escuta.' },
    { prompt: 'Um amigo diz "Shut up!" enquanto você conta algo incrível. O que ele quer dizer?', options: ['Não acredito!', 'Cale a boca', 'Estou entediado', 'Fale mais baixo'], answer: 'Não acredito!', why: 'Com sorriso e entonação subindo, é surpresa animada — o oposto do sentido literal.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Comece uma história prometendo que ela é surpreendente.', must_use: 'LEX-day3-youllneverguess', models: ["You'll never guess what happened to me yesterday.", "Guess what? You'll never guess who I ran into."] },
    { scaffold: 'high', situation_pt: 'Um amigo conta que achou uma caixa com quarenta patos de borracha. Reaja.', must_use: 'LEX-day3-noway', models: ['No way! Seriously?', 'Shut up! That did not happen.'] },
    { scaffold: 'mid', situation_pt: 'Marque a virada da sua história — o momento em que algo inesperado acontece.', must_use: 'LEX-day3-outofnowhere', models: ['And then out of nowhere, the doorbell rings.', 'Out of nowhere, he just started laughing.'] },
    { scaffold: 'mid', situation_pt: 'Sua história está ficando longa. Pule para o desfecho e revele o que descobriu depois.', must_use: 'LEX-day3-longstoryshort', models: ['Long story short, it turns out it was the wrong address.', 'Long story short, we missed the flight and had to sleep at the airport.'] },
    { scaffold: 'low', situation_pt: 'Escreva um causo real seu em cinco movimentos: gancho, contexto, virada com "out of nowhere", reação sua com "I was like", e desfecho.', must_use: 'LEX-day3-imlike', models: ["You'll never guess what happened yesterday. So basically, I'd been waiting for a delivery all week. I'm working from home and out of nowhere the doorbell rings — I run down, and there's nobody there, just a box. And I'm like, finally. I open it up… forty rubber ducks. Turns out it was the wrong address. Long story short, my actual package came two days later, and I still have the ducks.", "Guess what happened to me on Friday. So basically I was late for a meeting, running through the station, and out of nowhere someone shouts my name. I turn around and it's my old boss from ten years ago. I was like, of all the days. Long story short, we ended up having coffee and I missed the meeting entirely."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Okay, so you'll never guess what happened to me yesterday. So basically, I'd been waiting for this delivery all week. So I'm working from home, and out of nowhere the doorbell rings. I run down, open the door — nobody's there. But there's a box. And I'm like, great, finally. Long story short: forty rubber ducks. Wrong address, wrong everything.",
    translation_pt: 'Certo, você não vai adivinhar o que aconteceu comigo ontem. Então, basicamente, eu estava esperando essa entrega a semana toda. Aí estou trabalhando em casa, e do nada a campainha toca. Desço correndo, abro a porta — não tem ninguém. Mas tem uma caixa. E eu, tipo, ótimo, até que enfim. Resumindo: quarenta patos de borracha. Endereço errado, tudo errado.',
    tips_pt: 'Faça uma pausa de verdade antes de "forty rubber ducks" — o silêncio é parte do texto. E exagere na diferença de velocidade: contexto rápido, virada devagar. Se você repetir isso plano, vai perceber sozinho que a história perde a graça.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 90 segundos contando um causo real da sua vida — algo engraçado, constrangedor ou inesperado. Use os cinco ossos: gancho, contexto no past perfect, virada com "out of nowhere", sua reação com "I was like", e desfecho com "long story short" ou "it turns out". Ouça a gravação e pergunte-se: a minha voz mudou de velocidade em algum momento?',
    prompt_en: 'Record a 90-second real anecdote using the five storytelling bones.',
    goal: 'Uma história que faça alguém reagir — não uma lista de fatos em ordem.',
    min_length: 90,
    required_items: ['LEX-day3-youllneverguess', 'LEX-day3-outofnowhere', 'LEX-day3-longstoryshort'],
    model_answers: [
      "Okay, you'll never guess what happened to me last month. So basically, I'd booked this flight really early, like six in the morning, and I'd set three alarms because I never wake up. So I'm asleep, and out of nowhere my phone rings — it's the airline. And I'm like, why is the airline calling me. Turns out the flight had been moved to nine, and nobody had told me. Long story short, I got three extra hours of sleep and I've never been so happy about a delay in my life.",
      "Guess what happened to me on Saturday. So basically I'd been trying to fix this shelf for about a week. I'm standing there with a drill, and out of nowhere my neighbour knocks on the door. Turns out he'd been listening to me fail for three days and he just couldn't take it anymore. And I'm like, honestly, fair enough. Long story short, he fixed it in ten minutes and now we have coffee on Sundays."
    ]
  },

  resources: [
    {
      title: 'The Moth — histórias reais contadas ao vivo', provider: 'podcast', media: 'podcast', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/The_Moth',
      level: 'B1–C1', duration: '10–15 min', accent: 'variado', transcript: false,
      why_pt: 'Podcast dedicado exclusivamente a pessoas comuns contando causos reais no palco, sem roteiro. É o material mais alinhado que existe com este módulo — e mostra a estrutura de cinco ossos sendo usada de verdade.'
    },
    {
      title: 'BBC — 6 Minute English', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1–B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores contam pequenas histórias pessoais entre as explicações, com transcrição para você conferir quais marcadores usaram.'
    },
    {
      title: 'How I Met Your Mother — a série é uma anedota longa', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/How_I_Met_Your_Mother',
      level: 'B1–B2', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'A estrutura inteira da série é um narrador contando um causo, com flashbacks, interrupções e correções. Nenhuma outra sitcom expõe tanto os mecanismos de narrativa oral. Legendas em inglês.'
    },
    {
      title: 'The Moth — um episódio curto, para repetir', provider: 'podcast', media: 'podcast', role: 'shadowing',
      url: 'https://en.wikipedia.org/wiki/The_Moth',
      level: 'B1–C1', duration: '10 min', accent: 'variado', transcript: false,
      why_pt: 'Falante único, áudio limpo de palco e fala natural não roteirizada. Escolha 30 segundos e repita imitando as PAUSAS e a mudança de velocidade, não só as palavras — é isso que este módulo treina.'
    }
  ]
});
