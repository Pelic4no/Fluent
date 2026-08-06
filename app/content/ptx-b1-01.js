/* PTX-B1-01 · Present Perfect vs Past Simple: Why PT Confuses You (B1) — Contrast Lab */
Content.register({
  id: 'PTX-B1-01',
  minutes: 15, difficulty: 4,

  objectives: [
    { en: 'I can choose between present perfect and past simple without guessing.', pt: 'Consigo escolher entre present perfect e past simple sem chutar.', skill: 'writing' },
    { en: 'I can talk about experiences, duration and recent news correctly.', pt: 'Consigo falar de experiências, duração e novidades corretamente.', skill: 'speaking_production' },
    { en: 'I can hear which tense a native speaker used.', pt: 'Consigo ouvir qual tempo o nativo usou.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Traduza mentalmente: "Eu moro aqui há três anos." Qual tempo verbal você usou em inglês?',
    prompt_en: 'Translate: "Eu moro aqui há três anos."',
    options: ['I live here for three years', "I've lived here for three years", 'I lived here for three years', 'Não tenho certeza']
  },

  audio: {
    accent: 'BrE', wpm: 145,
    lines: [
      { speaker: 'Jo', text: "Have you ever been to Japan?" },
      { speaker: 'You', text: "No, I haven't. But I've always wanted to go.", me: true },
      { speaker: 'Jo', text: 'I went last spring. It was incredible.' },
      { speaker: 'You', text: "How long were you there?", me: true },
      { speaker: 'Jo', text: 'Two weeks. I stayed with a friend in Osaka.' },
      { speaker: 'You', text: "Nice. How long have you known her?", me: true },
      { speaker: 'Jo', text: "We've known each other since university, so about ten years." },
      { speaker: 'You', text: "That's a long time. Have you seen her since the trip?", me: true },
      { speaker: 'Jo', text: "Not yet, actually. She's just started a new job, so she's been really busy." },
      { speaker: 'You', text: "Fair enough. I've been meaning to visit a friend in Lisbon myself, but I haven't got round to it.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The line that Portuguese does not draw', coverage: 95,
    body: [
      'English has a border that Portuguese does not have. On one side sits the finished past: events with a time, a place and an end. On the other side sits the past that still touches now.',
      '"I went to Japan last spring" is on the finished side. It happened, it ended, and the sentence tells you when. "[[I\'ve been to]] Japan" is on the other side: no date, no story — the point is that the experience is part of who I am today.',
      'Portuguese draws this line differently, and much more weakly. "Eu fui ao Japão" covers both. Worse, the Portuguese present covers a case where English absolutely demands the perfect: duration. "Moro aqui há três anos" is present in Portuguese and [[has been]] in English — "I\'ve lived here for three years". Saying "I live here for three years" is the single most persistent structural error Brazilian learners make, and it survives well into C1.',
      'Three tests decide almost every case. First: is there a finished time expression — yesterday, last week, in 2019, when I was a child? Then past simple, always. Second: does the situation continue up to now? Then present perfect with [[for]] or [[since]]. Third: is this news, with no date attached? Then present perfect: "[[She\'s just started]] a new job."',
      'The rest is practice. But notice that none of the three tests is about the {{translation}} — they are about what the sentence is doing. That is why translating the tense never works.'
    ],
    glossary: [
      { word: 'translation', en: 'putting something into another language', pt: 'tradução' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the "border" the writer describes?',
      options: [
        { text: 'Between a past that is finished and a past that still touches the present.', correct: true },
        { text: 'Between formal and informal English.', correct: false },
        { text: 'Between British and American usage.', correct: false }
      ], answer: 'Between finished past and past that touches now.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which case does the writer call the most persistent Brazilian error?',
      options: [
        { text: 'Using the present for duration: "I live here for three years".', correct: true },
        { text: 'Using the past for experiences.', correct: false },
        { text: 'Confusing "for" and "since".', correct: false }
      ], answer: 'Using the present for duration.', evidence: 'the single most persistent structural error'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does a finished time expression require?',
      options: [{ text: 'Past simple, always.', correct: true }, { text: 'Present perfect.', correct: false }, { text: 'Either one.', correct: false }],
      answer: 'Past simple, always.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say translating the tense never works?',
      options: [
        { text: 'Because the choice depends on what the sentence does, not on the Portuguese words.', correct: true },
        { text: 'Because Portuguese has no past tenses.', correct: false },
        { text: 'Because translation is always inaccurate.', correct: false }
      ], answer: 'Because the choice depends on function, not on the Portuguese words.'
    },
    {
      depth: 'explicit_detail', format: 'true_false_notgiven', stem: 'In the dialogue, Jo has seen her friend since the trip.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'Not yet, actually.'
    }
  ],

  items: [
    {
      id: 'LEX-ptxb-ivebeento', form: "I've been to", type: 'grammar_pattern', ipa: '/aɪv ˈbiːn tuː/',
      meaning_en: 'I have visited this place at some point in my life.',
      meaning_pt: 'Eu já fui a / já estive em', register: 'neutral', freq: 'high',
      pattern: "I've been to + [LUGAR]",
      usage_note: 'Cuidado com a diferença: "I\'ve been to Japan" = fui e voltei. "I\'ve gone to Japan" = fui e ainda estou lá (raro na primeira pessoa).',
      common_errors: ['I have gone to Japan', 'I already went to Japan (aceitável em AmE, estranho em BrE)'],
      examples: [
        { en: "I've been to Japan twice.", pt: 'Já estive no Japão duas vezes.' },
        { en: "I've never been to Asia.", pt: 'Nunca estive na Ásia.' }
      ]
    },
    {
      id: 'LEX-ptxb-haveyouever', form: 'Have you ever…?', type: 'chunk', ipa: '/həv juː ˈevə/',
      meaning_en: 'Ask about experience at any point in someone\'s life.',
      meaning_pt: 'Você já…?', register: 'neutral', freq: 'high',
      pattern: 'Have you ever + [PARTICÍPIO]?',
      usage_note: '"ever" só aparece na pergunta e na negativa ("I\'ve never…"). Na afirmativa some.',
      common_errors: ['Did you ever go to Japan? (possível em AmE, mas não é o padrão)', 'Have you ever went'],
      examples: [
        { en: 'Have you ever been to Japan?', pt: 'Você já esteve no Japão?' },
        { en: 'Have you ever tried surfing?', pt: 'Você já tentou surfar?' }
      ]
    },
    {
      id: 'LEX-ptxb-forsince', form: 'for / since', type: 'grammar_pattern', ipa: '/fə/ /sɪns/',
      meaning_en: '"for" + a period of time; "since" + a starting point.',
      meaning_pt: 'há (período) / desde (ponto de partida)', register: 'neutral', freq: 'high',
      pattern: 'for + [PERÍODO] · since + [PONTO NO TEMPO]',
      usage_note: 'for three years, for a while, for ages · since 2019, since Monday, since I moved here. Ambos exigem present perfect quando a situação continua.',
      common_errors: ['since three years', 'for 2019'],
      accept: ['for', 'since'],
      cloze: ['for three years', 'since university'],
      examples: [
        { en: "I've lived here for three years.", pt: 'Moro aqui há três anos.' },
        { en: "We've known each other since university.", pt: 'Nos conhecemos desde a faculdade.' }
      ]
    },
    {
      id: 'LEX-ptxb-havelivedfor', form: "I've lived here for", type: 'grammar_pattern', ipa: '/aɪv ˈlɪvd hɪə fə/',
      meaning_en: 'State how long a situation has continued up to now.',
      meaning_pt: 'Moro aqui há…', register: 'neutral', freq: 'high',
      pattern: "I've + [PARTICÍPIO] + for + [PERÍODO]",
      usage_note: 'Este é o padrão que substitui o presente do português. Nunca "I live here for three years".',
      common_errors: ['I live here for three years', 'I am living here since three years'],
      examples: [
        { en: "I've lived here for three years.", pt: 'Moro aqui há três anos.' },
        { en: "I've worked there since 2021.", pt: 'Trabalho lá desde 2021.' }
      ]
    },
    {
      id: 'LEX-ptxb-shesjuststarted', form: "she's just started", type: 'grammar_pattern', ipa: '/ʃiːz dʒʌst ˈstɑːtɪd/',
      meaning_en: 'Announce recent news with present relevance.',
      meaning_pt: 'ela acabou de começar', register: 'neutral', freq: 'high',
      pattern: "have/has + just + [PARTICÍPIO]",
      usage_note: '"just", "already" e "yet" são os marcadores clássicos do present perfect. Em inglês americano o past simple também aparece com "just".',
      common_errors: ['She just start', 'She has just start'],
      examples: [
        { en: "She's just started a new job.", pt: 'Ela acabou de começar num emprego novo.' },
        { en: "I've just finished the report.", pt: 'Acabei de terminar o relatório.' }
      ]
    },
    {
      id: 'LEX-ptxb-notyet', form: 'not yet', type: 'chunk', ipa: '/ˌnɒt ˈjet/',
      meaning_en: 'It has not happened up to now, but it is expected.',
      meaning_pt: 'ainda não', register: 'neutral', freq: 'high',
      usage_note: '"yet" vai no fim da frase em perguntas e negativas. Carrega expectativa: significa que ainda se espera que aconteça.',
      common_errors: ['I not yet finished', 'Yet I have not finished'],
      examples: [
        { en: "Not yet, actually.", pt: 'Ainda não, na verdade.' },
        { en: "I haven't finished it yet.", pt: 'Ainda não terminei.' }
      ]
    },
    {
      id: 'LEX-ptxb-ivebeenmeaningto', form: "I've been meaning to", type: 'chunk', ipa: '/aɪv bɪn ˈmiːnɪŋ tuː/',
      meaning_en: 'I have intended to do something for a while but have not done it.',
      meaning_pt: 'Estou querendo… (e ainda não fiz)', register: 'informal', freq: 'mid',
      pattern: "I've been meaning to + [VERBO BASE]",
      usage_note: 'Carrega um leve pedido de desculpas embutido. Muito usado antes de explicar por que algo não foi feito.',
      examples: [
        { en: "I've been meaning to visit a friend in Lisbon.", pt: 'Estou querendo visitar um amigo em Lisboa.' },
        { en: "I've been meaning to call you.", pt: 'Estou querendo te ligar faz tempo.' }
      ]
    },
    {
      id: 'LEX-ptxb-getroundto', form: "get round to", type: 'phrasal_verb', ipa: '/ˌɡet ˈraʊnd tuː/',
      meaning_en: 'Finally do something you have been postponing.',
      meaning_pt: 'arrumar tempo para, finalmente fazer', register: 'informal', freq: 'mid', variety: 'BrE',
      pattern: 'get round to + [VERBO -ING]',
      usage_note: 'Americano diz "get around to". Depois de "to" vem -ing, porque "to" aqui é preposição.',
      common_errors: ['get round to visit', 'get round visiting'],
      examples: [
        { en: "I haven't got round to it yet.", pt: 'Ainda não arrumei tempo para isso.' },
        { en: "I finally got round to fixing the bike.", pt: 'Finalmente arrumei tempo para consertar a bicicleta.' }
      ]
    },
    {
      id: 'LEX-ptxb-fairenough', form: 'Fair enough', type: 'chunk', ipa: '/ˌfeər ɪˈnʌf/',
      meaning_en: 'I accept that — it is a reasonable point.',
      meaning_pt: 'Justo. / Faz sentido.', register: 'informal', freq: 'high', functions: ['agreeing'], variety: 'BrE',
      usage_note: 'Aceita o argumento do outro sem necessariamente concordar com entusiasmo. Extremamente comum no inglês britânico.',
      examples: [
        { en: 'Fair enough. I see your point.', pt: 'Justo. Entendi seu ponto.' },
        { en: "— I'd rather not. — Fair enough.", pt: '— Prefiro não. — Justo.' }
      ]
    },
    {
      id: 'LEX-ptxb-howlongwereyou', form: 'How long were you there?', type: 'chunk', ipa: '/ˌhaʊ ˈlɒŋ wə juː ðeə/',
      meaning_en: 'Ask about the duration of a finished visit.',
      meaning_pt: 'Quanto tempo você ficou lá?', register: 'neutral', freq: 'high',
      usage_note: 'Contraste crucial: "How long were you there?" (a viagem acabou) × "How long have you been there?" (ainda está lá). O tempo verbal muda o sentido inteiro.',
      examples: [
        { en: 'How long were you there?', pt: 'Quanto tempo você ficou lá?' },
        { en: 'How long were you at the old company?', pt: 'Quanto tempo você ficou na empresa antiga?' }
      ]
    }
  ],

  recycled: ['LEX-wrk-howlonghaveyoubeen', 'LEX-emo-lookingforwardto', 'LEX-rel-notbad', 'LEX-wrk-mostofthetime'],

  grammar: {
    id: 'GRM-present-perfect-vs-past',
    name_pt: 'Os três testes que decidem o tempo verbal',
    noticing: [
      "I [[went]] last spring. It [[was]] incredible.",
      "[[Have you ever been]] to Japan?",
      "We[['ve known]] each other since university.",
      "She[['s just started]] a new job."
    ],
    question: 'Duas dessas frases usam past simple e duas usam present perfect. Antes de ler a regra: o que existe na primeira que não existe nas outras?',
    rule_pt: 'Três testes, nesta ordem. 1) Existe um marcador de tempo terminado — yesterday, last week, in 2019, when I was a kid? Use past simple, sem exceção. 2) A situação continua até agora, com "for" ou "since"? Use present perfect: "I\'ve lived here for three years". 3) É notícia recente sem data, ou experiência de vida sem data? Use present perfect: "She\'s just started", "I\'ve been to Japan". Nada disso depende da tradução: em português os três casos usam presente ou pretérito perfeito indiferentemente.',
    practice: [
      { stem: "I ___ to Japan last spring.", answer: 'went', pt: 'Fui ao Japão na primavera passada.' },
      { stem: "I ___ here for three years.", answer: "'ve lived", alts: ['have lived', "'ve been living", 'have been living'], pt: 'Moro aqui há três anos.' },
      { stem: "___ you ever been to Asia?", answer: 'Have', pt: 'Você já esteve na Ásia?' },
      { stem: "She's just ___ a new job.", answer: 'started', pt: 'Ela acabou de começar num emprego novo.' },
      { stem: "We've known each other ___ university.", answer: 'since', pt: 'Nos conhecemos desde a faculdade.' }
    ]
  },

  pronunciation: {
    focus: 'As contrações que carregam o present perfect',
    tip_pt: 'Na fala real, o "have" quase desaparece: "I\'ve" sai /aɪv/, "she\'s" sai /ʃiːz/, "we\'ve" sai /wiːv/. Se você não treinar o ouvido para isso, vai continuar ouvindo past simple onde o nativo disse present perfect — e a distinção que você estudou não vai servir de nada na conversa.',
    minimal_pairs: [
      { a: "I've lived here", b: 'I lived here', ipa_a: '/aɪv ˈlɪvd/', ipa_b: '/aɪ ˈlɪvd/', pt: 'ainda moro × não moro mais' },
      { a: "She's started", b: 'She started', ipa_a: '/ʃiːz ˈstɑːtɪd/', ipa_b: '/ʃiː ˈstɑːtɪd/', pt: 'acabou de começar × começou (em algum momento)' },
      { a: "We've known", b: 'We know', ipa_a: '/wiːv ˈnəʊn/', ipa_b: '/wiː ˈnəʊ/', pt: 'conhecemos desde × conhecemos agora' }
    ],
    sentence: "I've lived here for three years, but I went to Japan last spring."
  },

  l1: [
    {
      id: 'L1-present-for-duration', category: 'tense_aspect',
      pt_trigger: 'Moro aqui há três anos.', wrong: 'I live here for three years.',
      correct_forms: ["I've lived here for three years.", "I've been living here for three years."],
      why_pt: 'O português usa presente + "há" para duração que continua. O inglês usa present perfect. Este é o erro estrutural mais persistente de brasileiros: sobrevive até o C1 porque nunca impede a comunicação, então ninguém corrige.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptxb-havelivedfor', 'LEX-ptxb-forsince']
    },
    {
      id: 'L1-since-period', category: 'preposition',
      pt_trigger: 'Trabalho aqui há dois anos.', wrong: "I've worked here since two years.",
      correct_forms: ["I've worked here for two years.", "I've worked here since 2024."],
      why_pt: '"Desde" em português combina com período e com ponto. Em inglês, "since" só aceita ponto de partida; período pede "for".',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptxb-forsince']
    },
    {
      id: 'L1-perfect-with-date', category: 'tense_aspect',
      pt_trigger: 'Eu já fui ao Japão no ano passado.', wrong: "I've been to Japan last year.",
      correct_forms: ['I went to Japan last year.', "I've been to Japan."],
      why_pt: 'Present perfect é incompatível com marcador de tempo terminado. Se você disser "last year", o verbo tem de ir para o past simple — não há escolha.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-ptxb-ivebeento']
    },
    {
      id: 'L1-have-gone-been', category: 'tense_aspect',
      pt_trigger: 'Eu já fui ao Japão (e voltei).', wrong: "I've gone to Japan.",
      correct_forms: ["I've been to Japan."],
      why_pt: '"Have gone" significa que a pessoa foi e ainda não voltou. "Have been" significa que foi e voltou. Em português "já fui" cobre os dois.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-ptxb-ivebeento']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual frase NÃO pode usar present perfect?', options: ['I ___ here for three years.', 'She ___ just started a new job.', 'I ___ to Japan last spring.', '___ you ever been to Asia?'], answer: 'I ___ to Japan last spring.', why: '"last spring" é tempo terminado — obriga past simple.' },
    { prompt: 'Qual não combina com "since"?', options: ['since 2019', 'since Monday', 'since I moved here', 'since three years'], answer: 'since three years', why: 'Período pede "for": for three years.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga há quanto tempo você mora na sua cidade.', must_use: 'LEX-ptxb-havelivedfor', models: ["I've lived here for five years.", "I've lived in São Paulo for most of my life."] },
    { scaffold: 'high', situation_pt: 'Pergunte a alguém se ela já esteve na Europa.', must_use: 'LEX-ptxb-haveyouever', models: ['Have you ever been to Europe?', 'Have you ever travelled to Europe?'] },
    { scaffold: 'mid', situation_pt: 'Conte uma viagem específica que você fez ano passado. Atenção: tempo terminado.', must_use: 'LEX-ptxb-howlongwereyou', models: ['I went to Chile last year. How long were you there? Two weeks.', 'I went to Portugal in 2024 — I was there for ten days.'] },
    { scaffold: 'mid', situation_pt: 'Uma coisa que você quer fazer há meses e ainda não fez.', must_use: 'LEX-ptxb-ivebeenmeaningto', models: ["I've been meaning to start running, but I haven't got round to it.", "I've been meaning to call my grandmother."] },
    { scaffold: 'low', situation_pt: 'Escreva três frases sobre você: uma experiência de vida sem data, uma situação que continua, e um evento terminado. Use um tempo verbal diferente em cada uma.', must_use: 'LEX-ptxb-ivebeento', models: ["I've been to Argentina twice. I've lived in São Paulo for eight years. I moved here in 2018.", "I've never been to Asia. I've worked at this company since 2022. I started learning English when I was twelve."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Have you ever been to Japan? No, I haven't, but I've always wanted to go. I went to Portugal last spring — I was there for two weeks. We've known each other since university. She's just started a new job, so she's been really busy. I've been meaning to visit, but I haven't got round to it.",
    translation_pt: 'Você já esteve no Japão? Não, mas sempre quis ir. Fui a Portugal na primavera passada — fiquei lá duas semanas. Nos conhecemos desde a faculdade. Ela acabou de começar num emprego novo, então tem estado bem ocupada. Estou querendo visitar, mas ainda não arrumei tempo.',
    tips_pt: 'Este trecho alterna os dois tempos verbais várias vezes. Repita prestando atenção nas contrações — é ouvindo /aɪv/ e /ʃiːz/ na sua própria boca que a distinção deixa de ser regra e vira reflexo.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva 90 palavras respondendo: onde você mora e há quanto tempo, um lugar ao qual você já foi, e uma viagem específica que fez com data. Depois releia caçando qualquer presente usado com "for" ou "since".',
    prompt_en: 'Write about where you live, a place you have visited, and one specific trip.',
    goal: 'Três situações temporais diferentes, cada uma com o tempo verbal correto.',
    min_length: 90,
    required_items: ['LEX-ptxb-havelivedfor', 'LEX-ptxb-ivebeento', 'LEX-ptxb-forsince'],
    model_answers: [
      "I've lived in São Paulo for about eight years now. Before that I lived in Curitiba, where I grew up. I've been to Argentina and Chile, but I've never been to Europe — that's still on the list. Last year I went to Buenos Aires for a week with two friends. We stayed in San Telmo and walked everywhere. I've been meaning to go back ever since, but I haven't got round to booking anything.",
      "I've been living in Lisbon since 2023. It's the first time I've lived outside Brazil. I've been to Spain and France on short trips, and last spring I went to Morocco for ten days, which was the best trip I've had in years."
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute Grammar: present perfect vs past simple', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-grammar',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Explicação com exemplos falados e quiz, exatamente sobre este contraste. Ouvir a distinção falada é o que falta na maioria dos estudos desse tópico.'
    },
    {
      title: 'VOA — Everyday Grammar', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Vale ouvir a versão americana: o inglês dos EUA usa past simple em alguns casos onde o britânico exige perfect, e conhecer essa margem evita insegurança desnecessária.'
    },
    {
      title: 'Friends — qualquer episódio (present perfect e past simple em fala espontânea)', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'O contraste que você estudou aparece dezenas de vezes por episódio em conversa real, não em frases isoladas de livro de gramática.'
    },
    {
      title: 'BBC — 6 Minute Grammar (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-grammar',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Transcrição oficial e falantes claros — repita os exemplos até a escolha entre os dois tempos verbais sair sem pensar.'
    }
  ]
});
