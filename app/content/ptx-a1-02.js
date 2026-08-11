/* PTX-A1-02 · The Missing Subject: "Is very good" (A1) — categoria PTX, espinha dorsal */
Content.register({
  id: 'PTX-A1-02',
  minutes: 12, difficulty: 2,

  objectives: [
    { en: 'I can start a sentence with the subject English needs, even when Portuguese drops it.', pt: 'Consigo começar a frase com o sujeito que o inglês exige, mesmo quando o português o omite.', skill: 'speaking_production' },
    { en: 'I can use "it" for weather, time and distance.', pt: 'Consigo usar "it" para tempo, horas e distância.', skill: 'speaking_production' },
    { en: 'I can say what exists with "there is" and "there are".', pt: 'Consigo dizer o que existe com "there is" e "there are".', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: '"Tem um problema com o meu pedido." Como você começaria essa frase em inglês?',
    prompt_en: 'How do you start that sentence in English?',
    options: ['Has a problem…', 'There is a problem…', 'It has a problem…', 'Have a problem…']
  },

  audio: {
    accent: 'AmE', wpm: 115,
    lines: [
      { speaker: 'Friend', text: 'How was the new place?' },
      { speaker: 'You', text: "It's really good. There's a park right behind the building.", me: true },
      { speaker: 'Friend', text: 'Nice. Is it far from work?' },
      { speaker: 'You', text: "It's not far — about twenty minutes.", me: true },
      { speaker: 'Friend', text: 'And the neighbourhood?' },
      { speaker: 'You', text: "There are two supermarkets and a gym. There aren't any good cafés yet.", me: true },
      { speaker: 'Friend', text: 'Give it time. What about the flat itself?' },
      { speaker: 'You', text: "It's small, but it's easy to clean. It looks bigger in the photos.", me: true },
      { speaker: 'Friend', text: 'Ha! They always do. Can I visit on Saturday?' },
      { speaker: 'You', text: "Sure. It's raining all week, so come when it stops. I'm coming to town Friday anyway.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The word English will not let you skip', coverage: 96,
    body: [
      'Portuguese is a language that trusts its verb endings. "É muito bom" tells you everything: the verb "é" already carries the person. Nobody needs to say who.',
      'English does not work like that. The verb "is" is the same for he, she and it, so the verb alone tells you nothing. English solves this by making the subject compulsory. "Is very good" is not a shorter sentence — it is a broken one.',
      'This produces three errors so common that they mark a Brazilian speaker within thirty seconds. The first is dropping the subject: "Is very good" instead of "[[It\'s]] very good". The second is using "has" for existence: "Has a problem" instead of "[[There is]] a problem" — a direct copy of the Portuguese "tem". The third is dropping the empty "it" for weather and time: "Is raining" instead of "[[It\'s raining]]".',
      'What makes this worth fixing early is that the fix is {{mechanical}}. You do not need to understand anything new. You need one habit: before the verb, something must be there. If nothing real is doing the action — the rain, the clock, the distance — then the word is "it". If you are saying that something exists, the words are "there is" or "there are".',
      'Get this one habit and a whole layer of foreign accent disappears from your grammar, permanently.'
    ],
    glossary: [
      { word: 'mechanical', en: 'automatic, done without thinking', pt: 'mecânico, automático' }
    ],
    translation_pt: 'O português é uma língua que confia nas terminações do verbo. "É muito bom" já diz tudo: o verbo "é" carrega a pessoa. Ninguém precisa dizer quem. O inglês não funciona assim. O verbo "is" é o mesmo para he, she e it, então o verbo sozinho não diz nada. O inglês resolve isso tornando o sujeito obrigatório. "Is very good" não é uma frase mais curta — é uma frase quebrada. Isso produz três erros tão comuns que identificam um falante brasileiro em trinta segundos. O primeiro é omitir o sujeito: "Is very good" em vez de "It\'s very good". O segundo é usar "has" para existência: "Has a problem" em vez de "There is a problem" — cópia direta do "tem" do português. O terceiro é omitir o "it" vazio de tempo e clima: "Is raining" em vez de "It\'s raining". O que torna isso valioso de corrigir cedo é que a correção é mecânica. Você não precisa entender nada novo. Precisa de um hábito: antes do verbo, alguma coisa tem que estar lá. Se nada real está fazendo a ação — a chuva, o relógio, a distância — a palavra é "it". Se você está dizendo que algo existe, as palavras são "there is" ou "there are". Adquira esse único hábito e uma camada inteira de sotaque estrangeiro some da sua gramática, para sempre.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does English need a subject when Portuguese does not?',
      options: [
        { text: 'Because English verbs do not show who is speaking.', correct: true, feedback: 'Isso: "is" serve para he, she e it, então o sujeito tem que aparecer.' },
        { text: 'Because English sentences must be longer.', correct: false },
        { text: 'Because it is more polite.', correct: false }
      ], answer: 'Because English verbs do not show who is speaking.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which Portuguese word causes the "Has a problem" mistake?',
      options: [
        { text: 'é', correct: false },
        { text: 'tem', correct: true },
        { text: 'está', correct: false }
      ], answer: 'tem', evidence: 'a direct copy of the Portuguese "tem"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'According to the text, what do you use when nothing real is doing the action?',
      options: [
        { text: 'there', correct: false },
        { text: 'it', correct: true },
        { text: 'this', correct: false }
      ], answer: 'it'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer call the fix "mechanical"?',
      options: [
        { text: 'Because it needs a machine.', correct: false },
        { text: 'Because it is a habit to apply, not a new idea to understand.', correct: true },
        { text: 'Because only advanced learners can do it.', correct: false }
      ], answer: 'Because it is a habit to apply, not a new idea to understand.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks this problem is difficult to correct.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'the fix is mechanical'
    }
  ],

  items: [
    {
      id: 'LEX-ptx2-itsreallygood', form: "It's really good", type: 'chunk', ipa: '/ɪts ˈrɪəli ˈɡʊd/',
      meaning_en: 'Give a positive opinion about a thing or place.', meaning_pt: 'É muito bom.',
      register: 'informal', freq: 'high', functions: ['evaluating'],
      usage_note: 'O "It" não some nunca, por mais óbvio que o assunto seja. "Is really good" não existe em inglês — é o erro brasileiro mais audível de todos.',
      common_errors: ['Is really good', 'Is very good'],
      examples: [
        { en: "It's really good. There's a park right behind the building.", pt: 'É muito bom. Tem um parque bem atrás do prédio.' },
        { en: "— How's the coffee? — It's really good.", pt: '— E o café? — É muito bom.' }
      ],
      cloze: "It's really good"
    },
    {
      id: 'LEX-ptx2-itsraining', form: "It's raining", type: 'chunk', ipa: '/ɪts ˈreɪnɪŋ/',
      meaning_en: 'Talk about the weather happening now.', meaning_pt: 'Está chovendo.',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Aqui o "it" não aponta para nada — é um sujeito vazio, exigido só pela estrutura. Vale para todo o clima: it\'s snowing, it\'s windy, it\'s hot.',
      common_errors: ['Is raining', 'Are raining'],
      examples: [
        { en: "It's raining all week, so come when it stops.", pt: 'Vai chover a semana toda, então venha quando parar.' },
        { en: "Take an umbrella — it's raining.", pt: 'Leve um guarda-chuva — está chovendo.' }
      ]
    },
    {
      id: 'LEX-ptx2-thereis', form: "There's a", type: 'chunk', pattern: "There's a + [COISA NO SINGULAR]",
      ipa: '/ðeəz ə/', meaning_en: 'Say that one thing exists somewhere.', meaning_pt: 'Tem um / Há um.',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'O "tem" existencial do português vira "there is", nunca "has". "Has a park behind the building" soa como se o prédio possuísse o parque.',
      common_errors: ['Has a park behind the building', 'It has a problem'],
      examples: [
        { en: "There's a park right behind the building.", pt: 'Tem um parque bem atrás do prédio.' },
        { en: "There's a problem with my order.", pt: 'Tem um problema com o meu pedido.' }
      ],
      accept: ['there is a'],
      cloze: "There's a"
    },
    {
      id: 'LEX-ptx2-thereare', form: 'There are', type: 'chunk', pattern: 'There are + [COISAS NO PLURAL]',
      ipa: '/ðeər ɑː/', meaning_en: 'Say that more than one thing exists somewhere.', meaning_pt: 'Tem / Há (plural).',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'O português usa "tem" tanto no singular quanto no plural. O inglês obriga a escolher: there IS a supermarket, there ARE two supermarkets.',
      common_errors: ['There is two supermarkets', 'Have two supermarkets'],
      examples: [
        { en: 'There are two supermarkets and a gym.', pt: 'Tem dois supermercados e uma academia.' },
        { en: 'There are a lot of people here.', pt: 'Tem muita gente aqui.' }
      ]
    },
    {
      id: 'LEX-ptx2-therearent', form: "There aren't any", type: 'chunk', pattern: "There aren't any + [COISAS NO PLURAL]",
      ipa: '/ðeər ɑːnt ˈeni/', meaning_en: 'Say that something does not exist somewhere.', meaning_pt: 'Não tem nenhum / Não há.',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Negativa de existência. No singular: "There isn\'t a…". O "any" acompanha plural e incontáveis na negativa.',
      common_errors: ["There aren't no good cafés", "Not have good cafés"],
      examples: [
        { en: "There aren't any good cafés yet.", pt: 'Ainda não tem nenhum café bom.' },
        { en: "There aren't any tickets left.", pt: 'Não sobrou nenhum ingresso.' }
      ],
      accept: ['there are not any'],
      cloze: "There aren't any"
    },
    {
      id: 'LEX-ptx2-itsnotfar', form: "It's not far", type: 'chunk', ipa: '/ɪts nɒt ˈfɑː/',
      meaning_en: 'Say that a place is close.', meaning_pt: 'Não é longe.',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Distância também usa o "it" vazio: "How far is it?" / "It\'s about twenty minutes." Nunca "Is not far".',
      common_errors: ['Is not far', 'Not is far'],
      examples: [
        { en: "It's not far — about twenty minutes.", pt: 'Não é longe — uns vinte minutos.' },
        { en: "It's not far from the station.", pt: 'Não é longe da estação.' }
      ]
    },
    {
      id: 'LEX-ptx2-itseasyto', form: "It's easy to", type: 'chunk', pattern: "It's easy to + [VERBO]",
      ipa: '/ɪts ˈiːzi tuː/', meaning_en: 'Say that doing something is not difficult.', meaning_pt: 'É fácil de / É fácil fazer.',
      register: 'neutral', freq: 'high', functions: ['evaluating'],
      usage_note: 'Estrutura muito produtiva: it\'s hard to, it\'s important to, it\'s difficult to. O "it" anuncia o que vem depois do "to".',
      common_errors: ['Is easy to clean', "It's easy clean"],
      examples: [
        { en: "It's small, but it's easy to clean.", pt: 'É pequeno, mas é fácil de limpar.' },
        { en: "It's easy to get lost here.", pt: 'É fácil se perder aqui.' }
      ]
    },
    {
      id: 'LEX-ptx2-itlookslike', form: 'It looks', type: 'chunk', pattern: 'It looks + [ADJETIVO]',
      ipa: '/ɪt ˈlʊks/', meaning_en: 'Give an impression based on what you see.', meaning_pt: 'Parece / Está com cara de.',
      register: 'informal', freq: 'high', functions: ['evaluating'],
      usage_note: 'Sem "to be": "It looks bigger", não "It looks to be bigger". Com substantivo, entra o "like": "It looks like rain".',
      common_errors: ['Looks bigger in the photos', 'It looks to be big'],
      examples: [
        { en: 'It looks bigger in the photos.', pt: 'Parece maior nas fotos.' },
        { en: 'It looks expensive.', pt: 'Parece caro.' }
      ]
    },
    {
      id: 'LEX-ptx2-imcoming', form: "I'm coming", type: 'chunk', ipa: '/aɪm ˈkʌmɪŋ/',
      meaning_en: 'Say you are on your way or will be there.', meaning_pt: 'Estou indo / Já vou.',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'O português deixa "eu" de fora ("já vou"). Em inglês o "I" é obrigatório. E é "coming", não "going", quando você se move na direção de quem ouve.',
      common_errors: ['Am coming', "I'm going" ],
      examples: [
        { en: "I'm coming to town Friday anyway.", pt: 'Vou à cidade na sexta de qualquer jeito.' },
        { en: "Wait — I'm coming!", pt: 'Espera — já estou indo!' }
      ]
    },
    {
      id: 'LEX-ptx2-whattimeisit', form: 'What time is it?', type: 'chunk', ipa: '/wɒt ˈtaɪm ɪz ɪt/',
      meaning_en: 'Ask for the time.', meaning_pt: 'Que horas são?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'O português pergunta no plural ("que horas SÃO"); o inglês usa o "it" vazio no singular. A resposta também: "It\'s ten o\'clock."',
      common_errors: ['What hours are?', 'What time are they?'],
      examples: [
        { en: "What time is it? — It's almost eight.", pt: 'Que horas são? — Quase oito.' },
        { en: 'Sorry, what time is it?', pt: 'Desculpa, que horas são?' }
      ]
    }
  ],

  recycled: ['LEX-ptx-imhungry', 'LEX-ptx-imcold', 'LEX-day3r-itdepends', 'LEX-day2-quarterpast', 'LEX-a1-ilivein'],

  grammar: {
    id: 'GRM-obligatory-subject',
    name_pt: 'O sujeito obrigatório e o "it" que não significa nada',
    noticing: [
      "[[It's]] really good.",
      "[[It's]] raining all week.",
      "[[There's]] a park right behind the building.",
      "[[There are]] two supermarkets and a gym.",
      "[[It's]] not far — about twenty minutes."
    ],
    question: 'Nas frases acima, o que vem imediatamente antes do verbo em todas elas? E o "It" de "It\'s raining" se refere a quê exatamente?',
    rule_pt: 'Toda frase em inglês precisa de sujeito antes do verbo, mesmo quando não há ninguém fazendo nada. Para clima, horas, distância e opiniões gerais, o sujeito é "it", que não traduz nada: It\'s raining. It\'s eight o\'clock. It\'s far. Para dizer que algo existe, use "there is" no singular e "there are" no plural — nunca "has", que é o "tem" do português copiado. Compare: "Tem um problema" = "There is a problem". "O carro tem um problema" = "The car has a problem". A diferença é se algo existe ou se alguém possui.',
    practice: [
      { stem: '___ really good.', answer: "It's", alts: ['It is'], pt: 'É muito bom.' },
      { stem: '___ a problem with my order.', answer: "There's", alts: ['There is'], pt: 'Tem um problema com o meu pedido.' },
      { stem: '___ three restaurants on this street.', answer: 'There are', pt: 'Tem três restaurantes nesta rua.' },
      { stem: '___ raining — take an umbrella.', answer: "It's", alts: ['It is'], pt: 'Está chovendo — leve um guarda-chuva.' },
      { stem: 'What time ___ it?', answer: 'is', pt: 'Que horas são?' },
      { stem: "___ any milk left." , answer: "There isn't", alts: ['There is not'], pt: 'Não sobrou leite.' }
    ]
  },

  pronunciation: {
    focus: 'O sujeito reduzido que quase some — mas nunca some de verdade',
    tip_pt: 'Na fala rápida, "It\'s" vira /ɪts/ colado na palavra seguinte e "There\'s" vira /ðəz/. Você vai OUVIR quase nada, e é por isso que a impressão de que o inglês omite o sujeito nasce. Ele não omite: ele reduz. Ao falar, produza a redução — não o silêncio.',
    minimal_pairs: [
      { a: "It's raining", b: 'Is raining', ipa_a: '/ɪts ˈreɪnɪŋ/', ipa_b: '/ɪz ˈreɪnɪŋ/ ✗', pt: 'a diferença é um /t/ — e é a diferença entre certo e errado' },
      { a: "There's a park", b: 'Has a park', ipa_a: '/ðəz ə ˈpɑːk/', ipa_b: '/hæz ə ˈpɑːk/ ✗', pt: 'existir × possuir' },
      { a: "It's easy", b: 'Is easy', ipa_a: '/ɪts ˈiːzi/', ipa_b: '/ɪz ˈiːzi/ ✗', pt: 'o sujeito reduzido continua lá' }
    ],
    sentence: "It's raining and there's no bus, so it's easy to be late."
  },

  l1: [
    {
      id: 'L1-missing-subject', category: 'pronoun_drop',
      pt_trigger: 'É muito bom.', wrong: 'Is very good.',
      correct_forms: ["It's very good.", "It's really good."],
      why_pt: 'O português é uma língua de sujeito nulo: a desinência do verbo já diz quem é. O inglês perdeu essas desinências e passou a exigir o sujeito escrito e falado. É o erro estrutural número um de brasileiros iniciantes.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx2-itsreallygood']
    },
    {
      id: 'L1-tem-has', category: 'collocation',
      pt_trigger: 'Tem um problema com o meu pedido.', wrong: 'Has a problem with my order.',
      correct_forms: ["There's a problem with my order.", 'There is a problem with my order.'],
      why_pt: 'O "tem" existencial do português coincide com o "tem" de posse, e o brasileiro traduz os dois como "have/has". O inglês separa: existência é "there is/are", posse é "have/has".',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-ptx2-thereis']
    },
    {
      id: 'L1-weather-no-it', category: 'pronoun_drop',
      pt_trigger: 'Está chovendo.', wrong: 'Is raining.',
      correct_forms: ["It's raining.", 'It is raining.'],
      why_pt: 'Clima e horas não têm sujeito real em nenhuma das duas línguas, mas o inglês inventa um — o "it" vazio — porque a estrutura não aceita a posição vazia.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-ptx2-itsraining']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual frase está ERRADA?', options: ["It's very good.", 'There are two cafés.', 'Has a problem with my order.', "It's not far."], answer: 'Has a problem with my order.', why: 'Existência em inglês é "There is/are". "Has" só serve para posse: "The car has a problem".' },
    { prompt: 'Em qual destas o "it" NÃO é um sujeito vazio?', options: ["It's raining.", "It's eight o'clock.", "It's far from here.", "It's my brother's car."], answer: "It's my brother's car.", why: 'Aqui o "it" aponta para uma coisa concreta que já se sabe qual é — não é vazio.' },
    { prompt: 'Qual NÃO cabe depois de "There are"?', options: ['two supermarkets', 'a lot of people', 'a park', 'three restaurants'], answer: 'a park', why: '"a park" é singular: pede "There is a park".' }
  ],

  sorting: {
    title: 'Qual sujeito esta frase precisa?',
    bins: [
      { key: 'it', label: 'It (sujeito vazio)' },
      { key: 'there', label: 'There is / There are' }
    ],
    tokens: [
      { text: '___ raining again.', bin: 'it', lexId: 'LEX-ptx2-itsraining' },
      { text: '___ a park behind the building.', bin: 'there', lexId: 'LEX-ptx2-thereis' },
      { text: '___ two supermarkets here.', bin: 'there', lexId: 'LEX-ptx2-thereare' },
      { text: '___ not far from work.', bin: 'it', lexId: 'LEX-ptx2-itsnotfar' },
      { text: '___ easy to clean.', bin: 'it', lexId: 'LEX-ptx2-itseasyto' },
      { text: "___ any good cafés yet.", bin: 'there', lexId: 'LEX-ptx2-therearent' },
      { text: '___ almost eight.', bin: 'it', lexId: 'LEX-ptx2-whattimeisit' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um amigo pergunta o que você achou do restaurante novo. Você gostou.', must_use: 'LEX-ptx2-itsreallygood', models: ["It's really good.", "It's really good — you should go."] },
    { scaffold: 'high', situation_pt: 'Descreva o que existe perto da sua casa: dois supermercados e uma academia.', must_use: 'LEX-ptx2-thereare', models: ['There are two supermarkets and a gym near my house.', "There are two supermarkets and a gym, and there's a park too."] },
    { scaffold: 'mid', situation_pt: 'Você recebeu o pedido errado e vai avisar o atendente.', must_use: 'LEX-ptx2-thereis', models: ["Excuse me, there's a problem with my order.", "Sorry, there's a mistake with my order."] },
    { scaffold: 'mid', situation_pt: 'Alguém pergunta se o metrô é longe. É perto, uns dez minutos a pé.', must_use: 'LEX-ptx2-itsnotfar', models: ["It's not far — about ten minutes on foot.", "It's not far, ten minutes walking."] },
    { scaffold: 'low', situation_pt: 'Descreva o tempo de hoje e diga por que isso mudou o seu plano.', must_use: 'LEX-ptx2-itsraining', models: ["It's raining, so I'm not going to the park today.", "It's raining and there aren't any taxis, so I'm staying home."] },
    { scaffold: 'low', situation_pt: 'Um colega quer saber se vale a pena morar no seu bairro. Dê uma coisa boa e uma que falta.', must_use: 'LEX-ptx2-therearent', models: ["There are two supermarkets, but there aren't any good cafés yet.", "It's quiet and it's not far from work, but there aren't any restaurants."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "It's really good. There's a park right behind the building. It's not far from work — about twenty minutes. There are two supermarkets and a gym, but there aren't any good cafés yet. It's small, but it's easy to clean. It's raining all week, so come when it stops.",
    translation_pt: 'É muito bom. Tem um parque bem atrás do prédio. Não é longe do trabalho — uns vinte minutos. Tem dois supermercados e uma academia, mas ainda não tem nenhum café bom. É pequeno, mas é fácil de limpar. Vai chover a semana toda, então venha quando parar.',
    tips_pt: 'Todas as frases começam com "It\'s" ou "There\'s/There are". Exagere esse começo nas primeiras repetições: é justamente a parte que o seu português quer apagar.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Descreva o lugar onde você mora para alguém que nunca foi: o que existe por perto, o que não existe, como é o clima e a que distância fica do seu trabalho. Escreva 6 a 8 frases.',
    prompt_en: 'Describe where you live: what there is nearby, what there is not, the weather, and how far it is from work.',
    goal: 'Escrever oito frases sem omitir nenhum sujeito e sem usar "has" para existência.',
    min_length: 60,
    required_items: ['LEX-ptx2-thereis', 'LEX-ptx2-thereare', 'LEX-ptx2-itsnotfar', 'LEX-ptx2-itsraining'],
    model_answers: [
      "I live in a small flat near the centre. There's a park right behind the building and there are two supermarkets on the same street. There aren't any good cafés yet, but there's a bakery that opens early. It's not far from work — about twenty minutes by bus. It's raining a lot this month, so I don't walk much. The flat is small, but it's easy to clean and it looks bigger with the windows open."
    ]
  },

  resources: [
    {
      title: 'VOA Learning English — Everyday Grammar: There is / There are', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A1–A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Trata exatamente da estrutura existencial que substitui o "tem" do português, com transcrição para conferir.'
    },
    {
      title: 'BBC Learning English — Basic Grammar: pronouns and subjects', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Mostra o sujeito obrigatório em inglês britânico falado, onde a redução de "It\'s" e "There\'s" é ainda mais forte — bom treino de ouvido.'
    },
    {
      title: 'News in Levels — Level 1 (qualquer notícia)', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor só, frases curtas e transcrição exata. As notícias de nível 1 são cheias de "There is/are" e "It\'s" — repita cada frase logo depois de ouvir.'
    }
  ]
});
