/* PRO-A2-01 · /ɪ/ vs /iː/: ship / sheep (A2) — categoria PRO, espinha dorsal
   Aprofunda o segundo ponto cego mapeado em PRO-A1-01.
   Variante "Pronunciation Lab" do Documento 4 §4. */
Content.register({
  id: 'PRO-A2-01',
  minutes: 12, difficulty: 3,

  objectives: [
    { en: 'I can hear the difference between /ɪ/ and /iː/ reliably.', pt: 'Consigo ouvir a diferença entre /ɪ/ e /iː/ com segurança.', skill: 'listening' },
    { en: 'I can produce both vowels so listeners hear the word I mean.', pt: 'Consigo produzir as duas vogais de modo que ouçam a palavra que eu quis dizer.', skill: 'speaking_production' },
    { en: 'I can repair the misunderstanding when the wrong word comes out.', pt: 'Consigo consertar o mal-entendido quando sai a palavra errada.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Diga em voz alta: "I live here" e "I leave here". Saíram diferentes?',
    prompt_en: 'Say "I live here" and "I leave here" out loud. Did they sound different?',
    options: ['Saíram iguais', 'Um pouco diferentes', 'Bem diferentes', 'Não consigo julgar']
  },

  audio: {
    accent: 'AmE', wpm: 105,
    lines: [
      { speaker: 'Teacher', text: 'Listen carefully. Ship. Sheep. Ship. Sheep.' },
      { speaker: 'You', text: 'They sound almost the same to me.', me: true },
      { speaker: 'Teacher', text: 'Almost — but not quite. The first is short and relaxed. The second is long and tense.' },
      { speaker: 'Teacher', text: "It's not really about length, though. It's about where the tongue sits." },
      { speaker: 'You', text: 'Where should it be?', me: true },
      { speaker: 'Teacher', text: 'For sheep, high and forward, with your lips spread like a small smile. For ship, let it drop and relax.' },
      { speaker: 'You', text: 'Sheep. Ship. Oh — I can feel the difference now.', me: true },
      { speaker: 'Teacher', text: 'Good. Now the dangerous pair: I live here. I leave here.' },
      { speaker: 'You', text: 'I live here. I leave here.', me: true },
      { speaker: 'Teacher', text: "Perfect. Those two sentences mean completely different things, and people won't ask." },
      { speaker: 'You', text: "That's the scary part, honestly.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The vowel that decides whether you live or leave', coverage: 95,
    body: [
      'Portuguese has one vowel where English has two. Our "i" sits comfortably in the middle of a space that English divides into [[/ɪ/]] and [[/iː/]] — and because we hear both through a single category, our ears register them as the same sound and our mouths produce a compromise that is neither.',
      'The compromise usually lands closer to /iː/. That is why a Brazilian saying "I live in São Paulo" is often heard as "I leave in São Paulo", and why "[[ship]]" arrives as "[[sheep]]".',
      'Almost every course explains this as long versus short, and that description is not wrong, but it is unusable. Length is the easiest part of a vowel to fake and the least reliable to hear, especially in fast speech where everything shortens.',
      'The useful description is muscular. For /iː/, the tongue is high and pushed forward, and the lips spread as if starting a small smile — the vowel feels tense, and you can hold it. For /ɪ/, everything relaxes: the tongue drops slightly, the lips go neutral, and the sound is produced with almost no effort. If your mouth is working, you are making /iː/.',
      'Test it with a finger under your chin and say "sheep, ship, sheep, ship". You should feel the muscle release on each "ship".',
      'The pairs that matter most are the ones that appear in ordinary sentences: [[live]] and [[leave]], [[sit]] and [[seat]], [[fill]] and [[feel]], [[it]] and [[eat]], [[bin]] and [[bean]]. Notice how mundane they are — this is not a laboratory problem, it is a Tuesday afternoon problem.',
      'And when the wrong one comes out, you rarely find out. Nobody stops a conversation to check whether you meant to live or to leave; they build the wrong picture and carry on. That silence is precisely why this needs {{deliberate}} practice rather than exposure alone.'
    ],
    glossary: [
      { word: 'deliberate', en: 'done on purpose, with focused attention', pt: 'deliberado, com atenção consciente' }
    ],
    translation_pt: 'O português tem uma vogal onde o inglês tem duas. Nosso "i" fica confortavelmente no meio de um espaço que o inglês divide em /ɪ/ e /iː/ — e porque ouvimos as duas através de uma categoria só, nossos ouvidos registram como o mesmo som e nossa boca produz um meio-termo que não é nem um nem outro. O meio-termo geralmente cai mais perto de /iː/. É por isso que um brasileiro dizendo "I live in São Paulo" costuma ser ouvido como "I leave in São Paulo", e por isso que "ship" chega como "sheep". Quase todo curso explica isso como longo contra curto, e a descrição não está errada, mas é inutilizável. Duração é a parte mais fácil de fingir numa vogal e a menos confiável de ouvir, principalmente na fala rápida, em que tudo encurta. A descrição útil é muscular. Para /iː/, a língua fica alta e empurrada para frente, e os lábios se esticam como se começassem um sorrisinho — a vogal fica tensa, e dá para sustentá-la. Para /ɪ/, tudo relaxa: a língua desce um pouco, os lábios ficam neutros, e o som sai com quase nenhum esforço. Se sua boca está trabalhando, você está fazendo /iː/. Teste com um dedo embaixo do queixo dizendo "sheep, ship, sheep, ship". Você deve sentir o músculo soltar em cada "ship". Os pares que mais importam são os que aparecem em frases comuns: live e leave, sit e seat, fill e feel, it e eat, bin e bean. Repare como são banais — isto não é um problema de laboratório, é um problema de terça-feira à tarde. E quando sai o errado, você raramente fica sabendo. Ninguém interrompe a conversa para conferir se você quis dizer morar ou partir; a pessoa monta a imagem errada e segue em frente. Esse silêncio é justamente o motivo de isto exigir prática deliberada, e não só exposição.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do Brazilian speakers merge these two vowels?',
      options: [
        { text: 'Because they never studied phonetics.', correct: false },
        { text: 'Because Portuguese has one category where English has two, so both are heard as the same sound.', correct: true, feedback: 'Isso: o problema começa na percepção, não na boca.' },
        { text: 'Because English speakers pronounce them identically.', correct: false }
      ], answer: 'Because Portuguese has one category where English has two, so both are heard as the same sound.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the writer reject "long versus short" as a description?',
      options: [
        { text: 'Because it is factually wrong.', correct: false },
        { text: 'Because length is easy to fake and unreliable to hear in fast speech.', correct: true },
        { text: 'Because only linguists understand it.', correct: false }
      ], answer: 'Because length is easy to fake and unreliable to hear in fast speech.', evidence: 'the easiest part of a vowel to fake'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What happens to the mouth for /ɪ/?',
      options: [
        { text: 'Everything relaxes — tongue drops, lips neutral.', correct: true },
        { text: 'The lips spread into a smile.', correct: false },
        { text: 'The tongue pushes high and forward.', correct: false }
      ], answer: 'Everything relaxes — tongue drops, lips neutral.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer call this "a Tuesday afternoon problem"?',
      options: [
        { text: 'Because the pairs appear in completely ordinary sentences.', correct: true },
        { text: 'Because it only happens on weekdays.', correct: false },
        { text: 'Because it is easy to fix.', correct: false }
      ], answer: 'Because the pairs appear in completely ordinary sentences.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer believes exposure alone will fix this over time.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'requires deliberate practice rather than exposure alone'
    }
  ],

  items: [
    {
      id: 'LEX-pro5-ship', form: 'ship', type: 'single_word', ipa: '/ʃɪp/',
      meaning_en: 'A large boat.', meaning_pt: 'navio',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɪ/: curta e RELAXADA. Boca sem esforço, língua caída. Se você está esticando os lábios, saiu "sheep".',
      common_errors: ['sheep'],
      examples: [
        { en: 'The ship left the port at six.', pt: 'O navio saiu do porto às seis.' },
        { en: 'We watched the ship come in.', pt: 'A gente viu o navio chegar.' }
      ]
    },
    {
      id: 'LEX-pro5-sheep', form: 'sheep', type: 'single_word', ipa: '/ʃiːp/',
      meaning_en: 'The farm animal that gives wool.', meaning_pt: 'ovelha',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /iː/: TENSA, língua alta e para frente, lábios esticados num sorrisinho. Plural igual ao singular: one sheep, ten sheep.',
      common_errors: ['ship', 'sheeps'],
      examples: [
        { en: 'The sheep are in the field.', pt: 'As ovelhas estão no campo.' },
        { en: 'There were about fifty sheep.', pt: 'Tinha umas cinquenta ovelhas.' }
      ]
    },
    {
      id: 'LEX-pro5-live', form: 'live', type: 'single_word', ipa: '/lɪv/',
      meaning_en: 'To have your home somewhere.', meaning_pt: 'morar',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɪ/ relaxada. Com /iː/ vira "leave", que é partir — e ninguém vai te corrigir, porque as duas frases fazem sentido.',
      common_errors: ['leave'],
      examples: [
        { en: 'I live in São Paulo.', pt: 'Eu moro em São Paulo.' },
        { en: 'Where do you live?', pt: 'Onde você mora?' }
      ]
    },
    {
      id: 'LEX-pro5-leave', form: 'leave', type: 'single_word', ipa: '/liːv/',
      meaning_en: 'To go away from a place.', meaning_pt: 'partir, sair, deixar',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /iː/ tensa. O par com "live" é o mais perigoso da língua para brasileiros, porque as duas frases são gramaticais e plausíveis.',
      common_errors: ['live'],
      examples: [
        { en: 'The train will leave at six.', pt: 'O trem parte às seis.' },
        { en: 'What time do you leave work?', pt: 'Que horas você sai do trabalho?' }
      ]
    },
    {
      id: 'LEX-pro5-sit', form: 'sit', type: 'single_word', ipa: '/sɪt/',
      meaning_en: 'To rest on a chair.', meaning_pt: 'sentar',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɪ/ relaxada. Com /iː/ vira "seat", que é o assento — substantivo, não verbo.',
      common_errors: ['seat'],
      examples: [
        { en: 'Please sit down.', pt: 'Por favor, sente-se.' },
        { en: 'Can I sit here?', pt: 'Posso sentar aqui?' }
      ]
    },
    {
      id: 'LEX-pro5-seat', form: 'seat', type: 'single_word', ipa: '/siːt/',
      meaning_en: 'A place to sit.', meaning_pt: 'assento',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /iː/ tensa. É substantivo: "Is this seat taken?". O verbo é "sit". Trocar os dois produz frases sem sentido gramatical.',
      common_errors: ['sit (como substantivo)'],
      examples: [
        { en: 'Is this seat taken?', pt: 'Este assento está ocupado?' },
        { en: "I'd like a window seat.", pt: 'Eu gostaria de um assento na janela.' }
      ]
    },
    {
      id: 'LEX-pro5-fill', form: 'fill', type: 'single_word', ipa: '/fɪl/',
      meaning_en: 'To make something full.', meaning_pt: 'encher, preencher',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɪ/ relaxada. Aparece muito em "fill in a form" — preencher um formulário. Com /iː/ vira "feel", que é sentir.',
      common_errors: ['feel'],
      examples: [
        { en: 'Could you fill in this form?', pt: 'Você poderia preencher este formulário?' },
        { en: 'Fill the glass, please.', pt: 'Encha o copo, por favor.' }
      ]
    },
    {
      id: 'LEX-pro5-feel', form: 'feel', type: 'single_word', ipa: '/fiːl/',
      meaning_en: 'To experience an emotion or sensation.', meaning_pt: 'sentir',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /iː/ tensa. "How do you feel?" com /ɪ/ vira "How do you fill?", que não faz sentido — e o ouvinte gasta um segundo tentando entender.',
      common_errors: ['fill'],
      examples: [
        { en: 'How do you feel today?', pt: 'Como você está se sentindo hoje?' },
        { en: 'I feel much better, thanks.', pt: 'Estou me sentindo bem melhor, obrigado.' }
      ]
    },
    {
      id: 'LEX-pro5-eat', form: 'eat', type: 'single_word', ipa: '/iːt/',
      meaning_en: 'To take food into your mouth.', meaning_pt: 'comer',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /iː/ tensa, sem consoante antes — o que a torna ainda mais exposta. Com /ɪ/ vira "it", uma das palavras mais frequentes da língua.',
      common_errors: ['it'],
      examples: [
        { en: 'What time do you usually eat?', pt: 'Que horas você costuma comer?' },
        { en: "I didn't eat anything today.", pt: 'Não comi nada hoje.' }
      ]
    },
    {
      id: 'LEX-pro5-sorryimeant', form: 'Sorry, I meant', type: 'chunk',
      pattern: 'Sorry, I meant + [A PALAVRA CERTA]',
      ipa: '/ˈsɒri aɪ ˈment/',
      meaning_en: 'Correct yourself when the wrong word came out.', meaning_pt: 'Desculpa, eu quis dizer…',
      register: 'informal', freq: 'high', functions: ['repairing'],
      usage_note: 'O reparo. Como ninguém te corrige nesses pares, o conserto tem que partir de você assim que perceber. Duas palavras que evitam um mal-entendido inteiro.',
      common_errors: ['Sorry, I wanted to say', 'Sorry, I mean to say'],
      examples: [
        { en: "Sorry, I meant live — I live in São Paulo.", pt: 'Desculpa, eu quis dizer "live" — eu moro em São Paulo.' },
        { en: 'Sorry, I meant Thursday, not Tuesday.', pt: 'Desculpa, eu quis dizer quinta, não terça.' }
      ],
      cloze: 'I meant'
    }
  ],

  recycled: ['LEX-pro1-shipsheep', 'LEX-pro1-livelive', 'LEX-hom2-iliveinneighbourhood', 'LEX-trv2-windowseat', 'LEX-fun-didntcatch'],

  pronunciation: {
    focus: '/ɪ/ relaxado × /iː/ tenso — músculo, não duração',
    tip_pt: 'Esqueça "longo e curto": pense em TENSO e RELAXADO. Para /iː/ (sheep, leave, feel), empurre a língua para cima e para frente e estique os lábios num sorrisinho — a boca trabalha, e você consegue sustentar o som. Para /ɪ/ (ship, live, fill), solte tudo: língua cai, lábios neutros, esforço zero. Ponha um dedo embaixo do queixo e alterne "sheep–ship–sheep–ship": você deve sentir o músculo soltar a cada "ship". Se os dois saírem iguais, é sinal de que você está fazendo /iː/ nas duas.',
    minimal_pairs: [
      { a: 'ship', b: 'sheep', ipa_a: '/ʃɪp/', ipa_b: '/ʃiːp/', pt: 'navio × ovelha' },
      { a: 'live', b: 'leave', ipa_a: '/lɪv/', ipa_b: '/liːv/', pt: 'morar × partir' },
      { a: 'sit', b: 'seat', ipa_a: '/sɪt/', ipa_b: '/siːt/', pt: 'sentar × assento' },
      { a: 'fill', b: 'feel', ipa_a: '/fɪl/', ipa_b: '/fiːl/', pt: 'encher × sentir' },
      { a: 'it', b: 'eat', ipa_a: '/ɪt/', ipa_b: '/iːt/', pt: 'isso × comer' },
      { a: 'bin', b: 'bean', ipa_a: '/bɪn/', ipa_b: '/biːn/', pt: 'lixeira × feijão' },
      { a: 'this', b: 'these', ipa_a: '/ðɪs/', ipa_b: '/ðiːz/', pt: 'este × estes' },
      { a: 'chip', b: 'cheap', ipa_a: '/tʃɪp/', ipa_b: '/tʃiːp/', pt: 'batata frita × barato' }
    ],
    sentence: 'I live here, so I leave at six — please sit in this seat and fill in the form.'
  },

  l1: [
    {
      id: 'L1-single-i-category', category: 'phonology',
      pt_trigger: 'ship, sheep', wrong: 'os dois com o mesmo "i"',
      correct_forms: ['ship /ʃɪp/ relaxado', 'sheep /ʃiːp/ tenso'],
      why_pt: 'O português tem uma categoria só de "i", então o ouvido brasileiro assimila as duas vogais inglesas a ela e a boca produz um meio-termo. O problema nasce na percepção: enquanto o ouvido não separar, a boca não separa.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-pro5-ship', 'LEX-pro5-sheep']
    },
    {
      id: 'L1-live-leave', category: 'phonology',
      pt_trigger: 'Eu moro em São Paulo.', wrong: 'I leave in São Paulo. /liːv/',
      correct_forms: ['I live in São Paulo. /lɪv/'],
      why_pt: 'O meio-termo brasileiro cai mais perto de /iː/, então "live" tende a sair como "leave". As duas frases são gramaticais e plausíveis, então ninguém pede esclarecimento — o ouvinte apenas entende errado.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-pro5-live', 'LEX-pro5-leave']
    },
    {
      id: 'L1-sit-seat-confusion', category: 'phonology',
      pt_trigger: 'Posso sentar aqui?', wrong: 'Can I seat here?',
      correct_forms: ['Can I sit here?'],
      why_pt: 'Além da vogal, há confusão de categoria: "sit" é verbo e "seat" é substantivo. O erro de som arrasta um erro de gramática junto, e a frase resultante fica duplamente estranha.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-pro5-sit', 'LEX-pro5-seat']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual palavra tem a vogal TENSA /iː/?', options: ['ship', 'sit', 'fill', 'leave'], answer: 'leave', why: 'As outras três têm /ɪ/ relaxado. Só "leave" tem /iː/.' },
    { prompt: 'Qual palavra tem a vogal RELAXADA /ɪ/?', options: ['sheep', 'seat', 'bin', 'feel'], answer: 'bin', why: 'As outras três têm /iː/ tenso.' },
    { prompt: 'Qual par NÃO é um par mínimo de /ɪ/ × /iː/?', options: ['ship / sheep', 'live / leave', 'sit / seat', 'ship / shop'], answer: 'ship / shop', why: 'Esse par muda para /ɒ/, outra vogal completamente — não é o contraste deste módulo.' }
  ],

  sorting: {
    title: 'Vogal relaxada ou tensa?',
    bins: [
      { key: 'lax', label: '/ɪ/ relaxada (ship)' },
      { key: 'tense', label: '/iː/ tensa (sheep)' }
    ],
    tokens: [
      { text: 'ship', bin: 'lax', lexId: 'LEX-pro5-ship' },
      { text: 'live', bin: 'lax', lexId: 'LEX-pro5-live' },
      { text: 'sit', bin: 'lax', lexId: 'LEX-pro5-sit' },
      { text: 'fill', bin: 'lax', lexId: 'LEX-pro5-fill' },
      { text: 'sheep', bin: 'tense', lexId: 'LEX-pro5-sheep' },
      { text: 'leave', bin: 'tense', lexId: 'LEX-pro5-leave' },
      { text: 'seat', bin: 'tense', lexId: 'LEX-pro5-seat' },
      { text: 'feel', bin: 'tense', lexId: 'LEX-pro5-feel' },
      { text: 'eat', bin: 'tense', lexId: 'LEX-pro5-eat' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga onde você mora, com a vogal relaxada.', must_use: 'LEX-pro5-live', models: ['I live in São Paulo.', 'I live in a small town near the coast.'] },
    { scaffold: 'high', situation_pt: 'Diga a que horas você sai do trabalho, com a vogal tensa.', must_use: 'LEX-pro5-leave', models: ['I leave work at six.', 'I usually leave around five thirty.'] },
    { scaffold: 'mid', situation_pt: 'Num avião, pergunte se o assento está ocupado.', must_use: 'LEX-pro5-seat', models: ['Is this seat taken?', 'Sorry, is this seat free?'] },
    { scaffold: 'mid', situation_pt: 'Pergunte a um amigo como ele está se sentindo depois de uma semana difícil.', must_use: 'LEX-pro5-feel', models: ['How do you feel today?', 'How are you feeling after all that?'] },
    { scaffold: 'low', situation_pt: 'Você disse "I leave in São Paulo" e viu a pessoa confusa. Conserte.', must_use: 'LEX-pro5-sorryimeant', models: ["Sorry, I meant live — I live in São Paulo, I don't leave.", "Sorry, I meant 'live'. That vowel gets me every time."] },
    { scaffold: 'low', situation_pt: 'Monte uma frase única que contenha pelo menos três palavras deste módulo, alternando as duas vogais.', must_use: 'LEX-pro5-ship', models: ['I live near the port, so I can see the ship and the sheep from my window.', 'Sit in this seat and fill in the form before you leave.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I live here, so I leave at six. Please sit in this seat and fill in the form. How do you feel? The ship is near the field with the sheep. It's easy to eat before you leave.",
    translation_pt: 'Eu moro aqui, então saio às seis. Por favor, sente-se neste assento e preencha o formulário. Como você está se sentindo? O navio está perto do campo com as ovelhas. É fácil comer antes de sair.',
    tips_pt: 'Cada frase alterna deliberadamente as duas vogais. Ponha um dedo embaixo do queixo e sinta o músculo soltar nas relaxadas (live, sit, fill, ship) e tensionar nas tensas (leave, seat, feel, sheep, eat). Grave-se e compare com o áudio: se as duas saírem iguais, você ainda está fazendo /iː/ nas duas.'
  },

  resources: [
    {
      title: 'BBC Learning English — The Sounds of English: /ɪ/ and /iː/', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A1–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Mostra a boca em close para as duas vogais. Como o contraste é muscular e não de duração, ver a posição da língua e dos lábios vale mais que qualquer explicação escrita.'
    },
    {
      title: 'Youglish — busque "live" e "leave"', provider: 'youglish', media: 'video', role: 'listening',
      url: 'https://youglish.com/',
      level: 'A1–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Ouvir dezenas de falantes reais alternando as duas palavras em contexto é o treino de percepção que este módulo pede — e a percepção tem que vir antes da produção.'
    },
    {
      title: 'VOA Learning English — Pronunciation practice', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1581',
      level: 'A1–A2', duration: '4 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, ritmo lento e transcrição exata. Repita cada frase logo depois de ouvir, com o dedo no queixo para monitorar a tensão muscular.'
    }
  ]
});
