/* HOM-A1-02 · Where I Live: City, Street, Neighborhood (A1) — trilha central, casa
   O foco é in / on / at aplicado a endereços, a hierarquia que o português não faz. */
Content.register({
  id: 'HOM-A1-02',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can give my address with the right prepositions.', pt: 'Consigo dar meu endereço com as preposições certas.', skill: 'speaking_production' },
    { en: 'I can describe my neighbourhood and what is nearby.', pt: 'Consigo descrever meu bairro e o que tem por perto.', skill: 'speaking_production' },
    { en: 'I can say how long it takes me to get somewhere.', pt: 'Consigo dizer quanto tempo levo para chegar a algum lugar.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: '"Eu moro na Rua Augusta, no número 40, em São Paulo." Quantas preposições diferentes você acha que o inglês usa aí?',
    prompt_en: 'How many different prepositions does English use in a full address?',
    options: ['Uma só', 'Duas', 'Três', 'Não faço ideia']
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'New colleague', text: 'Whereabouts do you live?' },
      { speaker: 'You', text: 'I live in Pinheiros — it\'s a neighbourhood in the west of the city.', me: true },
      { speaker: 'New colleague', text: 'Nice area. What\'s it like?' },
      { speaker: 'You', text: 'Pretty lively. There are lots of cafés and it\'s close to the metro.', me: true },
      { speaker: 'New colleague', text: 'How long does it take you to get to work?' },
      { speaker: 'You', text: 'About forty minutes by metro. It takes longer if I drive.', me: true },
      { speaker: 'New colleague', text: 'Is it noisy at night?' },
      { speaker: 'You', text: 'A bit, on weekends. But I live on a quiet street, so it\'s fine.', me: true },
      { speaker: 'New colleague', text: 'And do you have everything nearby?' },
      { speaker: 'You', text: 'Yes — there\'s a supermarket around the corner and a park within walking distance.', me: true },
      { speaker: 'New colleague', text: 'That sounds ideal, honestly.' },
      { speaker: 'You', text: 'It works for me. The rent is the only problem.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The three prepositions of an address', coverage: 95,
    body: [
      'Portuguese gives you one preposition for almost every location: "em", which becomes no, na, em. You live "em São Paulo", "na Rua Augusta", "no número 40". One idea, one word, three contractions.',
      'English splits the same job three ways, and it does it by size. The rule is beautifully simple once you see it: the bigger the space, the bigger the word.',
      'Use [[in]] for anything you can be surrounded by — a country, a city, a neighbourhood: [[I live in]] Brazil, in São Paulo, in Pinheiros.',
      'Use [[on]] for a line — a street, a road, an avenue, a floor: [[I live on]] a quiet street, on the third floor. British English sometimes says "in" for streets, but "on" is safe everywhere.',
      'Use [[at]] for a point — a full address with a number, or a specific building: [[I live at]] 40 Augusta Street. This is also the one you use for "at home", "at work", "at the station".',
      'So a complete address zooms in: at 40, on Augusta Street, in São Paulo. Big to small, at to in — or the reverse, depending which end you start from.',
      'Two more expressions do a lot of work when describing where you live. "[[Around the corner]]" means very close, just past the nearest turn. "[[Within walking distance]]" means close enough to walk — and it is the phrase English speakers reach for when they want to say a place is convenient without giving a number in metres.',
      'And when someone asks how far it is, the natural answer is not a distance. It is a time: "[[It takes]] about forty minutes." English measures {{proximity}} in minutes far more often than in kilometres.'
    ],
    glossary: [
      { word: 'proximity', en: 'how near something is', pt: 'proximidade' }
    ],
    translation_pt: 'O português te dá uma preposição para quase todo lugar: "em", que vira no, na, em. Você mora "em São Paulo", "na Rua Augusta", "no número 40". Uma ideia, uma palavra, três contrações. O inglês divide o mesmo trabalho em três, e faz isso por tamanho. A regra é lindamente simples depois que você a vê: quanto maior o espaço, maior a palavra. Use "in" para qualquer coisa que possa te cercar — um país, uma cidade, um bairro: I live in Brazil, in São Paulo, in Pinheiros. Use "on" para uma linha — uma rua, uma estrada, uma avenida, um andar: I live on a quiet street, on the third floor. O inglês britânico às vezes diz "in" para ruas, mas "on" é seguro em todo lugar. Use "at" para um ponto — um endereço completo com número, ou um prédio específico: I live at 40 Augusta Street. É também o que se usa para "at home", "at work", "at the station". Então um endereço completo dá zoom: at 40, on Augusta Street, in São Paulo. Do grande ao pequeno, de "at" a "in" — ou o inverso, dependendo de onde você começa. Mais duas expressões trabalham bastante ao descrever onde você mora. "Around the corner" significa muito perto, logo depois da próxima esquina. "Within walking distance" significa perto o bastante para ir a pé — e é a expressão a que falantes de inglês recorrem quando querem dizer que um lugar é conveniente sem dar um número em metros. E quando alguém pergunta quão longe é, a resposta natural não é uma distância. É um tempo: "It takes about forty minutes." O inglês mede proximidade em minutos muito mais do que em quilômetros.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What decides which preposition English uses for a place?',
      options: [
        { text: 'The size of the space — surrounded, line, or point.', correct: true, feedback: 'Isso: in para volume, on para linha, at para ponto.' },
        { text: 'Whether the place is formal or informal.', correct: false },
        { text: 'Whether you live there or not.', correct: false }
      ], answer: 'The size of the space — surrounded, line, or point.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which preposition goes with a street?',
      options: [
        { text: 'on', correct: true },
        { text: 'at', correct: false },
        { text: 'to', correct: false }
      ], answer: 'on', evidence: 'Use on for a line — a street, a road'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "within walking distance" mean?',
      options: [
        { text: 'Close enough to walk there.', correct: true },
        { text: 'Exactly one kilometre away.', correct: false },
        { text: 'Too far to walk.', correct: false }
      ], answer: 'Close enough to walk there.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say English answers "how far" with a time?',
      options: [
        { text: 'Because English speakers cannot measure distance.', correct: false },
        { text: 'Because minutes are the more natural unit of proximity in English.', correct: true },
        { text: 'Because kilometres are a formal word.', correct: false }
      ], answer: 'Because minutes are the more natural unit of proximity in English.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer presents the three prepositions as arbitrary and impossible to predict.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'The rule is beautifully simple once you see it'
    }
  ],

  items: [
    {
      id: 'LEX-hom2-iliveinneighbourhood', form: 'I live in', type: 'chunk', pattern: 'I live in + [CIDADE / BAIRRO / PAÍS]',
      ipa: '/aɪ ˈlɪv ɪn/',
      meaning_en: 'Say the city, neighbourhood or country you live in.', meaning_pt: 'Eu moro em…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"In" para espaços que te cercam: países, cidades, bairros. Cuidado com o /ɪ/ curto de "live" — com vogal longa vira "leave", que é partir.',
      common_errors: ['I live at São Paulo', 'I live on Brazil'],
      examples: [
        { en: "I live in Pinheiros — it's a neighbourhood in the west of the city.", pt: 'Moro em Pinheiros — é um bairro na zona oeste da cidade.' },
        { en: 'I live in São Paulo.', pt: 'Moro em São Paulo.' }
      ],
      cloze: 'live in'
    },
    {
      id: 'LEX-hom2-liveonastreet', form: 'I live on', type: 'chunk', pattern: 'I live on + [RUA / ANDAR]',
      ipa: '/aɪ ˈlɪv ɒn/',
      meaning_en: 'Say the street or floor you live on.', meaning_pt: 'Eu moro na rua… / no andar…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"On" para linhas: ruas, avenidas, andares. "I live on the third floor", "on a quiet street". O britânico às vezes usa "in" para rua, mas "on" funciona em todo lugar.',
      common_errors: ['I live in a quiet street', 'I live at the third floor'],
      examples: [
        { en: 'I live on a quiet street, so it\'s fine.', pt: 'Moro numa rua tranquila, então está tudo bem.' },
        { en: 'They live on the third floor.', pt: 'Eles moram no terceiro andar.' }
      ],
      cloze: 'live on'
    },
    {
      id: 'LEX-hom2-liveat', form: 'I live at', type: 'chunk', pattern: 'I live at + [NÚMERO + RUA]',
      ipa: '/aɪ ˈlɪv ət/',
      meaning_en: 'Give a full address with a number.', meaning_pt: 'Eu moro no número…',
      register: 'neutral', freq: 'mid', functions: ['informing'],
      usage_note: '"At" para pontos exatos: endereço com número. Em inglês o número vem ANTES da rua: "at 40 Augusta Street", não "at Augusta Street 40".',
      common_errors: ['I live at Augusta Street 40', 'I live in 40 Augusta Street'],
      examples: [
        { en: 'I live at 40 Augusta Street.', pt: 'Moro na Rua Augusta, 40.' },
        { en: 'She lives at number 12.', pt: 'Ela mora no número 12.' }
      ],
      cloze: 'live at'
    },
    {
      id: 'LEX-hom2-neighbourhood', form: 'neighbourhood', type: 'single_word', ipa: '/ˈneɪbəhʊd/',
      meaning_en: 'The area of a city where you live.', meaning_pt: 'bairro',
      register: 'neutral', freq: 'high',
      usage_note: 'Grafia americana: "neighborhood". O britânico costuma dizer "area" ou "part of town". Note que o "gh" é mudo: NEI-ber-hood.',
      common_errors: ['neighborhood pronunciado com "g"', 'vicinity'],
      examples: [
        { en: "It's a neighbourhood in the west of the city.", pt: 'É um bairro na zona oeste da cidade.' },
        { en: 'I like my neighbourhood.', pt: 'Gosto do meu bairro.' }
      ],
      accept: ['neighborhood']
    },
    {
      id: 'LEX-hom2-closeto', form: 'close to', type: 'chunk', pattern: 'close to + [LUGAR]',
      ipa: '/ˈkləʊs tuː/',
      meaning_en: 'Near something.', meaning_pt: 'perto de',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Aqui "close" termina em /s/, o adjetivo — não /kləʊz/, o verbo "fechar". Sinônimo: "near", que dispensa o "to": near the metro.',
      common_errors: ['close of the metro', 'near to the metro'],
      examples: [
        { en: "There are lots of cafés and it's close to the metro.", pt: 'Tem muitos cafés e é perto do metrô.' },
        { en: "I live close to work.", pt: 'Moro perto do trabalho.' }
      ]
    },
    {
      id: 'LEX-hom2-aroundthecorner', form: 'around the corner', type: 'chunk', ipa: '/əˌraʊnd ðə ˈkɔːnə/',
      meaning_en: 'Very close, just past the nearest turn.', meaning_pt: 'logo ali na esquina',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Literal e figurado: pode ser uma esquina de verdade ou só "bem pertinho". Também significa "muito em breve": "Christmas is around the corner."',
      common_errors: ['in the corner', 'around of the corner'],
      examples: [
        { en: "There's a supermarket around the corner.", pt: 'Tem um supermercado logo ali na esquina.' },
        { en: 'The bakery is just around the corner.', pt: 'A padaria é logo ali na esquina.' }
      ]
    },
    {
      id: 'LEX-hom2-withinwalkingdistance', form: 'within walking distance', type: 'chunk',
      ipa: '/wɪˌðɪn ˈwɔːkɪŋ ˈdɪstəns/',
      meaning_en: 'Close enough to walk to.', meaning_pt: 'a uma distância que dá para ir a pé',
      register: 'neutral', freq: 'mid', functions: ['describing'],
      usage_note: 'A expressão que anúncios de imóveis e conversas usam para dizer "conveniente" sem dar números. Bloco fixo: não se troca "within" por "in".',
      common_errors: ['in walking distance', 'at walking distance'],
      examples: [
        { en: "There's a park within walking distance.", pt: 'Tem um parque a distância de caminhada.' },
        { en: 'Everything is within walking distance.', pt: 'Tudo dá para ir a pé.' }
      ],
      cloze: 'walking distance'
    },
    {
      id: 'LEX-hom2-howlongdoesittake', form: 'How long does it take?', type: 'chunk',
      ipa: '/ˈhaʊ ˈlɒŋ dəz ɪt ˈteɪk/',
      meaning_en: 'Ask how much time a journey needs.', meaning_pt: 'Quanto tempo leva?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'A pergunta padrão sobre distância em inglês — em tempo, não em quilômetros. Completa: "How long does it take you to get to work?"',
      common_errors: ['How much time it takes?', 'How long it takes?'],
      examples: [
        { en: 'How long does it take you to get to work?', pt: 'Quanto tempo você leva para chegar ao trabalho?' },
        { en: 'How long does it take by bus?', pt: 'Quanto tempo leva de ônibus?' }
      ],
      cloze: 'How long does it take'
    },
    {
      id: 'LEX-hom2-ittakesabout', form: 'It takes about', type: 'chunk', pattern: 'It takes about + [TEMPO]',
      ipa: '/ɪt ˈteɪks əˈbaʊt/',
      meaning_en: 'Say approximately how long a journey needs.', meaning_pt: 'Leva mais ou menos…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: 'O "It" é obrigatório — sujeito vazio, como no clima. "Takes about forty minutes" sem o "It" é o erro brasileiro clássico.',
      common_errors: ['Takes about forty minutes', 'It take about forty minutes'],
      examples: [
        { en: 'It takes about forty minutes by metro.', pt: 'Leva mais ou menos quarenta minutos de metrô.' },
        { en: 'It takes about ten minutes on foot.', pt: 'Leva uns dez minutos a pé.' }
      ],
      cloze: 'It takes about'
    },
    {
      id: 'LEX-hom2-whereaboutsdoyoulive', form: 'Whereabouts do you live?', type: 'chunk',
      ipa: '/ˈweərəbaʊts dʒuː ˈlɪv/',
      meaning_en: 'Ask which part of a city someone lives in.', meaning_pt: 'Em que parte você mora?',
      register: 'informal', freq: 'mid', functions: ['asking'],
      usage_note: 'Mais específico que "Where do you live?": pressupõe que já se sabe a cidade e pergunta a região. Muito comum no inglês britânico.',
      common_errors: ['Where about you live?', 'Whereabout do you live?'],
      examples: [
        { en: 'Whereabouts do you live?', pt: 'Em que parte você mora?' },
        { en: "Whereabouts in São Paulo?", pt: 'Em que parte de São Paulo?' }
      ],
      cloze: 'Whereabouts do you live'
    }
  ],

  recycled: ['LEX-a1-ilivein', 'LEX-day3r-ittakes', 'LEX-ptx2-itsnotfar', 'LEX-hom1-whatsitlike', 'LEX-nat-inthesummer'],

  grammar: {
    id: 'GRM-in-on-at-place',
    name_pt: 'in, on, at: a hierarquia de tamanho dos lugares',
    noticing: [
      'I live [[in]] Pinheiros.',
      "I live [[on]] a quiet street.",
      'I live [[at]] 40 Augusta Street.',
      "It's close [[to]] the metro."
    ],
    question: 'Nas três primeiras frases, o lugar vai ficando maior ou menor? E a preposição muda junto com o quê?',
    rule_pt: 'O inglês escolhe a preposição de lugar pelo tamanho do espaço. Use "in" para espaços que te cercam: países, cidades, bairros, cômodos — in Brazil, in São Paulo, in the kitchen. Use "on" para linhas e superfícies: ruas, avenidas, andares — on Augusta Street, on the third floor. Use "at" para pontos exatos: endereços com número e lugares vistos como um ponto no mapa — at 40 Augusta Street, at home, at work, at the station. Um endereço completo vai do menor ao maior: at 40, on Augusta Street, in São Paulo. E lembre: em inglês o número vem antes do nome da rua.',
    practice: [
      { stem: 'I live ___ São Paulo.', answer: 'in', pt: 'Moro em São Paulo.' },
      { stem: 'I live ___ a quiet street.', answer: 'on', pt: 'Moro numa rua tranquila.' },
      { stem: 'She lives ___ 40 Augusta Street.', answer: 'at', pt: 'Ela mora na Rua Augusta, 40.' },
      { stem: "I'm ___ work right now.", answer: 'at', pt: 'Estou no trabalho agora.' },
      { stem: 'They live ___ the fifth floor.', answer: 'on', pt: 'Eles moram no quinto andar.' },
      { stem: "It's close ___ the metro.", answer: 'to', pt: 'É perto do metrô.' }
    ]
  },

  pronunciation: {
    focus: 'A vogal curta de "live" e as sílabas que somem em palavras longas',
    tip_pt: '"Live" (morar) tem /ɪ/ curto e relaxado: /lɪv/. Com a vogal longa vira "leave" /liːv/, que é partir — e "I leave in São Paulo" não faz sentido nenhum. Já "neighbourhood" tem o "gh" completamente mudo e sai em três sílabas: NEI-ber-hud. E "comfortable-style" acontece de novo em "within walking distance": o "with-IN" bate na segunda sílaba.',
    minimal_pairs: [
      { a: 'live /lɪv/', b: 'leave /liːv/', ipa_a: 'morar', ipa_b: 'partir', pt: 'vogal curta × longa' },
      { a: 'close /kləʊs/', b: 'close /kləʊz/', ipa_a: 'perto (adjetivo)', ipa_b: 'fechar (verbo)', pt: 'o /s/ final marca o adjetivo' },
      { a: 'NEI-ber-hud', b: 'nei-gh-bour-hood', ipa_a: '/ˈneɪbəhʊd/', ipa_b: '✗ com "g"', pt: 'o "gh" é mudo' }
    ],
    sentence: 'I live on a quiet street in a nice neighbourhood, close to the metro.'
  },

  l1: [
    {
      id: 'L1-em-for-everything', category: 'preposition',
      pt_trigger: 'Moro na Rua Augusta.', wrong: 'I live in Augusta Street.',
      correct_forms: ['I live on Augusta Street.'],
      why_pt: 'O português usa "em" (no/na) para cidade, rua e número indistintamente. O inglês divide por tamanho, e o brasileiro escolhe "in" por ser a tradução mais direta de "em".',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-hom2-liveonastreet', 'LEX-hom2-iliveinneighbourhood']
    },
    {
      id: 'L1-address-order', category: 'word_order',
      pt_trigger: 'Rua Augusta, 40', wrong: 'Augusta Street 40',
      correct_forms: ['40 Augusta Street'],
      why_pt: 'O endereço português põe o número depois do nome da rua; o inglês põe antes, sem vírgula. Escrever na ordem portuguesa confunde formulários e entregas.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-hom2-liveat']
    },
    {
      id: 'L1-how-much-time', category: 'word_order',
      pt_trigger: 'Quanto tempo leva?', wrong: 'How much time it takes?',
      correct_forms: ['How long does it take?', 'How long is it?'],
      why_pt: 'Dois problemas de uma vez: "quanto tempo" é "how long", não "how much time", e a pergunta precisa do auxiliar "does" antes do sujeito. O português forma pergunta só com entonação.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-hom2-howlongdoesittake']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO leva "in"?', options: ['Brazil', 'São Paulo', 'Augusta Street', 'the kitchen'], answer: 'Augusta Street', why: 'Rua é linha: leva "on". As outras três são espaços que te cercam.' },
    { prompt: 'Qual NÃO significa "perto"?', options: ['close to', 'around the corner', 'within walking distance', 'far from'], answer: 'far from', why: '"Far from" é longe — o oposto das outras três.' },
    { prompt: 'Qual pergunta está ERRADA?', options: ['How long does it take?', 'Whereabouts do you live?', 'How much time it takes?', 'Where do you live?'], answer: 'How much time it takes?', why: 'Falta o auxiliar e a expressão certa é "how long": How long does it take?' }
  ],

  sorting: {
    title: 'in, on ou at?',
    bins: [
      { key: 'in', label: 'in (espaço que cerca)' },
      { key: 'on', label: 'on (linha)' },
      { key: 'at', label: 'at (ponto)' }
    ],
    tokens: [
      { text: '___ São Paulo', bin: 'in', lexId: 'LEX-hom2-iliveinneighbourhood' },
      { text: '___ Pinheiros', bin: 'in' },
      { text: '___ a quiet street', bin: 'on', lexId: 'LEX-hom2-liveonastreet' },
      { text: '___ the third floor', bin: 'on' },
      { text: '___ 40 Augusta Street', bin: 'at', lexId: 'LEX-hom2-liveat' },
      { text: '___ home', bin: 'at' },
      { text: '___ work', bin: 'at' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um colega novo pergunta onde você mora. Diga a cidade e o bairro.', must_use: 'LEX-hom2-iliveinneighbourhood', models: ['I live in São Paulo, in a neighbourhood called Pinheiros.', 'I live in Pinheiros, in the west of the city.'] },
    { scaffold: 'high', situation_pt: 'Diga que a sua rua é tranquila.', must_use: 'LEX-hom2-liveonastreet', models: ['I live on a quiet street.', 'I live on a really quiet street, so it\'s peaceful.'] },
    { scaffold: 'mid', situation_pt: 'Pergunte a um colega quanto tempo ele leva para chegar ao trabalho.', must_use: 'LEX-hom2-howlongdoesittake', models: ['How long does it take you to get to work?', 'How long does it take from your place?'] },
    { scaffold: 'mid', situation_pt: 'Você leva uns quarenta minutos de metrô. Responda.', must_use: 'LEX-hom2-ittakesabout', models: ['It takes about forty minutes by metro.', 'It takes about forty minutes, door to door.'] },
    { scaffold: 'low', situation_pt: 'Explique por que seu bairro é conveniente, citando duas coisas que ficam perto.', must_use: 'LEX-hom2-withinwalkingdistance', models: ["There's a supermarket around the corner and a park within walking distance.", "Everything is within walking distance — the metro, the market, a good bakery."] },
    { scaffold: 'low', situation_pt: 'Alguém acabou de dizer que mora em São Paulo. Pergunte em que parte.', must_use: 'LEX-hom2-whereaboutsdoyoulive', models: ['Oh nice — whereabouts do you live?', 'Whereabouts? I lived there for two years.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I live in Pinheiros — it's a neighbourhood in the west of the city. I live on a quiet street, close to the metro. There's a supermarket around the corner and a park within walking distance. How long does it take me to get to work? It takes about forty minutes by metro.",
    translation_pt: 'Moro em Pinheiros — é um bairro na zona oeste da cidade. Moro numa rua tranquila, perto do metrô. Tem um supermercado logo ali na esquina e um parque a distância de caminhada. Quanto tempo eu levo para chegar ao trabalho? Leva mais ou menos quarenta minutos de metrô.',
    tips_pt: 'Este trecho tem "in", "on", "at" e "to" em sequência. Não engula as preposições — em inglês elas são átonas e curtas, mas nunca desaparecem. Repare também no /ɪ/ curto de "live": se sair longo, você disse "leave".'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se descrevendo onde você mora para um colega estrangeiro: a cidade, o bairro, como é a rua, o que tem por perto, e quanto tempo leva até o trabalho ou a escola.',
    prompt_en: 'Describe where you live: city, neighbourhood, street, what is nearby, and how long it takes you to get to work.',
    goal: 'Falar 45 segundos acertando in/on/at e respondendo distância em tempo, não em quilômetros.',
    min_length: 45,
    required_items: ['LEX-hom2-iliveinneighbourhood', 'LEX-hom2-liveonastreet', 'LEX-hom2-ittakesabout', 'LEX-hom2-closeto'],
    model_answers: [
      "I live in São Paulo, in a neighbourhood called Pinheiros — it's in the west of the city. I live on a quiet street, which is lucky, because the area is pretty lively. It's close to the metro, and there's a supermarket around the corner. A park is within walking distance too, so I run there on Sundays. It takes about forty minutes to get to work by metro. It takes longer if I drive, so I don't."
    ]
  },

  resources: [
    {
      title: 'VOA Learning English — Let\'s Learn English, Lesson 2: Hello, I\'m Anna', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Episódio sobre encontrar e descrever lugares na cidade, no ritmo de quem está começando, com transcrição alinhada.'
    },
    {
      title: 'BBC Learning English — English You Need: prepositions of place', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Trata in/on/at diretamente — o ponto gramatical do módulo — e no inglês britânico, onde "in the street" também aparece.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas, transcrição exata. Notícias sempre localizam eventos com in/on/at — bom treino de ouvido para as preposições átonas.'
    }
  ]
});
