/* DAY-A1-06 · Talking About Your Weekend (A1) — trilha central, cotidiano
   É o módulo que introduz o past simple, e o pré-requisito de DAY-A2-01. */
Content.register({
  id: 'DAY-A1-06',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can say what I did at the weekend.', pt: 'Consigo dizer o que fiz no fim de semana.', skill: 'speaking_production' },
    { en: 'I can ask someone about their weekend and react to the answer.', pt: 'Consigo perguntar sobre o fim de semana de alguém e reagir à resposta.', skill: 'speaking_interaction' },
    { en: 'I can say I did nothing without sounding boring.', pt: 'Consigo dizer que não fiz nada sem soar entediante.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Segunda de manhã, o colega pergunta "How was your weekend?". Quanto você costuma responder?',
    prompt_en: 'How much do you usually say when asked about your weekend?',
    options: ['Só "good"', 'Uma frase', 'Duas ou três frases', 'Depende do colega']
  },

  audio: {
    accent: 'BrE', wpm: 125,
    lines: [
      { speaker: 'Colleague', text: 'Morning! How was your weekend?' },
      { speaker: 'You', text: 'Not bad, thanks. I went to my sister\'s place on Saturday.', me: true },
      { speaker: 'Colleague', text: 'Oh nice. Did you do anything special?' },
      { speaker: 'You', text: 'We had lunch and just talked for hours. Then I stayed in on Sunday.', me: true },
      { speaker: 'Colleague', text: 'Sounds relaxing.' },
      { speaker: 'You', text: 'It was, actually. I didn\'t do much — I watched a film and went to bed early.', me: true },
      { speaker: 'Colleague', text: 'Honestly, that sounds perfect. Mine was chaos.' },
      { speaker: 'You', text: 'What happened?', me: true },
      { speaker: 'Colleague', text: 'We moved my mum\'s furniture. Three flights of stairs, no lift.' },
      { speaker: 'You', text: 'Oh no. How did it go?', me: true },
      { speaker: 'Colleague', text: 'We finished at nine on Sunday night. I\'m still sore.' },
      { speaker: 'You', text: 'That sounds rough. At least it\'s done!', me: true }
    ]
  },

  text: {
    genre: 'post', title: 'The Monday question nobody prepares for', coverage: 96,
    body: [
      'Every Monday, in every office in the English-speaking world, someone asks: "How was your weekend?" It is the most predictable question in professional life, and learners still freeze on it.',
      'Part of the problem is grammar. The answer needs the past simple, and the past simple in English has two shapes to remember: regular verbs take -ed (I watched, I stayed, I finished), and a small group of very common verbs simply change (go → [[went]], have → [[had]], do → did, see → saw). There is no rule for the second group. You learn them one at a time, and the good news is that the twenty most common cover almost everything you will say about a weekend.',
      'The other part is social. The question is not really a request for information — it is an invitation to talk for thirty seconds. Answering "Good" and stopping is not wrong, but it closes the door. Two sentences open it: what you did, and how it felt.',
      'There is also permission here that learners rarely give themselves. You do not need an interesting weekend. "[[I didn\'t do much]]" is a completely normal answer, and "[[I stayed in]]" — meaning you stayed home — is one of the most common things anyone says on a Monday. Doing nothing is a socially acceptable weekend in English.',
      'Then comes the part most learners skip: asking back. "[[How about you?]]" or "And yours?" turns your answer into a conversation. Without it, the exchange ends, and you have used your English for eight seconds instead of two minutes.',
      'One warning about the negative. After "didn\'t", the verb goes back to its base form: I didn\'t {{go}}, not "I didn\'t went". The past is already marked in "didn\'t" — marking it twice is the single most common error at this level.'
    ],
    glossary: [
      { word: 'go', en: 'base form of the verb, with no ending', pt: 'forma base do verbo, sem terminação' }
    ],
    translation_pt: 'Toda segunda-feira, em todo escritório do mundo de língua inglesa, alguém pergunta: "How was your weekend?". É a pergunta mais previsível da vida profissional, e os aprendizes ainda travam nela. Parte do problema é gramática. A resposta precisa do past simple, e o past simple em inglês tem duas formas a lembrar: verbos regulares levam -ed (I watched, I stayed, I finished), e um grupo pequeno de verbos muito comuns simplesmente muda (go → went, have → had, do → did, see → saw). Não há regra para o segundo grupo. Você os aprende um a um, e a boa notícia é que os vinte mais comuns cobrem quase tudo o que você vai dizer sobre um fim de semana. A outra parte é social. A pergunta não é realmente um pedido de informação — é um convite para falar por trinta segundos. Responder "Good" e parar não é errado, mas fecha a porta. Duas frases a abrem: o que você fez, e como foi. Há também aqui uma permissão que os aprendizes raramente se dão. Você não precisa de um fim de semana interessante. "I didn\'t do much" é uma resposta completamente normal, e "I stayed in" — que significa que você ficou em casa — é uma das coisas mais comuns que alguém diz numa segunda. Não fazer nada é um fim de semana socialmente aceitável em inglês. Depois vem a parte que a maioria dos aprendizes pula: devolver a pergunta. "How about you?" ou "And yours?" transforma a sua resposta numa conversa. Sem isso, a troca acaba, e você usou o seu inglês por oito segundos em vez de dois minutos. Um aviso sobre a negativa. Depois de "didn\'t", o verbo volta à forma base: I didn\'t go, não "I didn\'t went". O passado já está marcado no "didn\'t" — marcá-lo duas vezes é o erro mais comum deste nível.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main point about "How was your weekend?"',
      options: [
        { text: 'It is a request for detailed information.', correct: false },
        { text: 'It is an invitation to talk briefly, not just to answer.', correct: true, feedback: 'Isso: responder "Good" e parar fecha a porta que a pergunta abriu.' },
        { text: 'It is a question you should avoid answering.', correct: false }
      ], answer: 'It is an invitation to talk briefly, not just to answer.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What are the two shapes of the past simple mentioned?',
      options: [
        { text: 'Verbs with -ed, and verbs that change form.', correct: true },
        { text: 'Long verbs and short verbs.', correct: false },
        { text: 'Formal verbs and informal verbs.', correct: false }
      ], answer: 'Verbs with -ed, and verbs that change form.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "I stayed in" mean?',
      options: [
        { text: 'You stayed at home.', correct: true },
        { text: 'You stayed at a hotel.', correct: false },
        { text: 'You stayed late at work.', correct: false }
      ], answer: 'You stayed at home.', evidence: 'meaning you stayed home'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say asking back matters?',
      options: [
        { text: 'Because it is polite in every culture.', correct: false },
        { text: 'Because without it the exchange ends and you barely speak.', correct: true },
        { text: 'Because your colleague expects a full report.', correct: false }
      ], answer: 'Because without it the exchange ends and you barely speak.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks you need an interesting weekend to answer well.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'You do not need an interesting weekend.'
    }
  ],

  items: [
    {
      id: 'LEX-day6-howwasyourweekend', form: 'How was your weekend?', type: 'chunk',
      ipa: '/ˈhaʊ wəz jɔː ˈwiːkend/',
      meaning_en: 'The standard Monday opener.', meaning_pt: 'Como foi seu fim de semana?',
      register: 'informal', freq: 'high', functions: ['opening_conversation'],
      usage_note: 'A pergunta de segunda-feira. Variantes: "Good weekend?" e "Did you have a good weekend?". Espera-se uma resposta de duas frases, não uma palavra.',
      common_errors: ['How was your final of week?', 'How were your weekend?'],
      examples: [
        { en: 'Morning! How was your weekend?', pt: 'Bom dia! Como foi seu fim de semana?' },
        { en: 'Hey — how was your weekend?', pt: 'Oi — como foi seu fim de semana?' }
      ],
      cloze: 'How was your weekend'
    },
    {
      id: 'LEX-day6-iwentto', form: 'I went to', type: 'chunk', pattern: 'I went to + [LUGAR]',
      ipa: '/aɪ ˈwent tuː/',
      meaning_en: 'Say where you went in the past.', meaning_pt: 'Eu fui a/para…',
      register: 'neutral', freq: 'high', functions: ['narrating'],
      usage_note: '"Went" é o passado de "go" — irregular, não existe "goed". Com lugares, quase sempre "to": went to the beach, went to my sister\'s.',
      common_errors: ['I goed to', 'I went in the beach', 'I go to the beach yesterday'],
      examples: [
        { en: "I went to my sister's place on Saturday.", pt: 'Fui à casa da minha irmã no sábado.' },
        { en: 'I went to the beach on Sunday.', pt: 'Fui à praia no domingo.' }
      ],
      cloze: 'went to'
    },
    {
      id: 'LEX-day6-wehad', form: 'We had', type: 'chunk', pattern: 'We had + [COISA]',
      ipa: '/wiː ˈhæd/',
      meaning_en: 'Say what you ate, drank or experienced.', meaning_pt: 'A gente teve / comeu…',
      register: 'neutral', freq: 'high', functions: ['narrating'],
      usage_note: '"Had" é o passado de "have" — serve para refeições (had lunch), experiências (had a good time) e posse. Extremamente produtivo.',
      common_errors: ['We haved lunch', 'We have lunch yesterday'],
      examples: [
        { en: 'We had lunch and just talked for hours.', pt: 'A gente almoçou e ficou conversando por horas.' },
        { en: 'We had a really good time.', pt: 'A gente se divertiu muito.' }
      ]
    },
    {
      id: 'LEX-day6-ididntdomuch', form: "I didn't do much", type: 'chunk',
      ipa: "/aɪ ˈdɪdnt duː ˈmʌtʃ/",
      meaning_en: 'Say your weekend was quiet, without apologising.', meaning_pt: 'Não fiz muita coisa.',
      register: 'informal', freq: 'high', functions: ['narrating'],
      usage_note: 'Resposta totalmente normal e muito frequente. Note o "do" na forma base depois de "didn\'t" — o passado já está no auxiliar.',
      common_errors: ["I didn't did much", "I didn't nothing"],
      examples: [
        { en: "I didn't do much — I watched a film and went to bed early.", pt: 'Não fiz muita coisa — assisti a um filme e fui dormir cedo.' },
        { en: "Honestly, I didn't do much at all.", pt: 'Sinceramente, não fiz nada demais.' }
      ],
      cloze: "didn't do much"
    },
    {
      id: 'LEX-day6-istayedin', form: 'I stayed in', type: 'chunk', ipa: '/aɪ ˈsteɪd ˈɪn/',
      meaning_en: 'Say you stayed at home instead of going out.', meaning_pt: 'Fiquei em casa.',
      register: 'informal', freq: 'high', functions: ['narrating'],
      usage_note: '"Stay in" é ficar em casa; "go out" é sair. Não confunda com "stay at a hotel", que é hospedar-se.',
      common_errors: ['I stayed at home in', 'I stayed inside the house'],
      examples: [
        { en: 'Then I stayed in on Sunday.', pt: 'Aí fiquei em casa no domingo.' },
        { en: 'We stayed in and ordered pizza.', pt: 'A gente ficou em casa e pediu pizza.' }
      ],
      collocation: { a: 'stayed', b: 'in' }
    },
    {
      id: 'LEX-day6-onsaturday', form: 'on Saturday', type: 'chunk', pattern: 'on + [DIA DA SEMANA]',
      ipa: '/ɒn ˈsætədeɪ/',
      meaning_en: 'Say which day something happened.', meaning_pt: 'no sábado',
      register: 'neutral', freq: 'high', functions: ['narrating'],
      usage_note: 'Dias da semana levam "on". No inglês britânico, o fim de semana leva "at": at the weekend. No americano, "on": on the weekend.',
      common_errors: ['in Saturday', 'at Saturday'],
      examples: [
        { en: "I went to my sister's place on Saturday.", pt: 'Fui à casa da minha irmã no sábado.' },
        { en: 'We finished at nine on Sunday night.', pt: 'A gente terminou às nove de domingo à noite.' }
      ]
    },
    {
      id: 'LEX-day6-didyoudoanything', form: 'Did you do anything special?', type: 'chunk',
      ipa: '/dɪd juː duː ˈeniθɪŋ ˈspeʃl/',
      meaning_en: 'Ask for more detail about someone\'s weekend.', meaning_pt: 'Você fez alguma coisa especial?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Segunda pergunta natural depois de "How was your weekend?". "Anything" aparece porque é pergunta — em afirmativa seria "something".',
      common_errors: ['Did you did anything', 'Do you did anything'],
      examples: [
        { en: 'Oh nice. Did you do anything special?', pt: 'Que bom. Você fez alguma coisa especial?' },
        { en: 'Did you do anything on Sunday?', pt: 'Você fez alguma coisa no domingo?' }
      ],
      cloze: 'Did you do anything'
    },
    {
      id: 'LEX-day6-whathappened', form: 'What happened?', type: 'chunk', ipa: '/wɒt ˈhæpənd/',
      meaning_en: 'Ask someone to tell the story.', meaning_pt: 'O que aconteceu?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Não leva auxiliar: "happened" já é o passado e "what" é o sujeito. Dizer "What did happen?" soa estranho fora de ênfase forte.',
      common_errors: ['What did happen?', 'What is happened?'],
      examples: [
        { en: 'What happened?', pt: 'O que aconteceu?' },
        { en: 'Oh no — what happened?', pt: 'Ah não — o que aconteceu?' }
      ]
    },
    {
      id: 'LEX-day6-thatsoundsrough', form: 'That sounds rough', type: 'chunk', ipa: '/ðæt ˈsaʊndz ˈrʌf/',
      meaning_en: 'Show sympathy about a difficult experience.', meaning_pt: 'Isso parece pesado.',
      register: 'informal', freq: 'high', functions: ['sympathising'],
      usage_note: 'Reação empática padrão. Variantes: "That sounds exhausting", "That sounds stressful". Para o oposto: "That sounds lovely".',
      common_errors: ['That sounds rude', 'It seems rough'],
      examples: [
        { en: "That sounds rough. At least it's done!", pt: 'Isso parece pesado. Pelo menos acabou!' },
        { en: 'Three flights of stairs? That sounds rough.', pt: 'Três lances de escada? Isso parece pesado.' }
      ]
    },
    {
      id: 'LEX-day6-andyours', form: 'And yours?', type: 'chunk', ipa: '/ənd ˈjɔːz/',
      meaning_en: 'Turn the question back to the other person.', meaning_pt: 'E o seu?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Duas palavras que transformam resposta em conversa. Equivale a "How about you?" e é ainda mais curto.',
      common_errors: ['And your?', 'And the yours?'],
      examples: [
        { en: 'Pretty quiet, thanks. And yours?', pt: 'Bem tranquilo, obrigado. E o seu?' },
        { en: 'It was good. And yours?', pt: 'Foi bom. E o seu?' }
      ]
    }
  ],

  recycled: ['LEX-rel-howsitgoing', 'LEX-rel-notbad', 'LEX-a1-howaboutyou', 'LEX-day5-seeyouon', 'LEX-day4-ihavetwosisters'],

  grammar: {
    id: 'GRM-past-simple',
    name_pt: 'Past simple: -ed, os irregulares, e o "didn\'t" que já marca o passado',
    noticing: [
      'I [[went]] to my sister\'s place on Saturday.',
      'We [[had]] lunch and just [[talked]] for hours.',
      'I [[watched]] a film and [[stayed]] in.',
      "I [[didn't do]] much."
    ],
    question: 'Compare "I watched" com "I went". Qual dos dois recebeu uma terminação? E na última frase, o verbo depois de "didn\'t" está no passado ou na forma base?',
    rule_pt: 'O passado simples tem duas formas. Verbos regulares acrescentam -ed: watch → watched, stay → stayed, talk → talked. Um grupo pequeno de verbos muito comuns muda inteiro: go → went, have → had, do → did, see → saw, eat → ate, get → got. Não há regra: aprende-se um a um. Na negativa e na pergunta, o passado vai para o auxiliar "did" e o verbo volta à forma base: I didn\'t go (nunca "didn\'t went"), Did you go? (nunca "Did you went?"). Marcar o passado duas vezes é o erro mais frequente deste nível.',
    practice: [
      { stem: 'I ___ to the beach on Sunday. (go)', answer: 'went', pt: 'Fui à praia no domingo.' },
      { stem: 'We ___ lunch at my mum\'s. (have)', answer: 'had', pt: 'A gente almoçou na casa da minha mãe.' },
      { stem: 'I ___ a film and went to bed. (watch)', answer: 'watched', pt: 'Assisti a um filme e fui dormir.' },
      { stem: "I didn't ___ much. (do)", answer: 'do', pt: 'Não fiz muita coisa.' },
      { stem: '___ you do anything special?', answer: 'Did', pt: 'Você fez alguma coisa especial?' },
      { stem: 'She ___ in on Saturday. (stay)', answer: 'stayed', pt: 'Ela ficou em casa no sábado.' }
    ]
  },

  pronunciation: {
    focus: 'As três pronúncias do -ed, que ninguém ensina e todo mundo precisa',
    tip_pt: 'A terminação -ed tem três sons e você não escolhe: a boca escolhe. Depois de som surdo (p, k, f, s, ʃ, tʃ), sai /t/: watched /wɒtʃt/, talked /tɔːkt/. Depois de som sonoro ou vogal, sai /d/: stayed /steɪd/, played /pleɪd/. E só depois de /t/ ou /d/ é que vira uma sílaba nova /ɪd/: wanted /ˈwɒntɪd/, needed /ˈniːdɪd/. O erro brasileiro é usar /ɪd/ em tudo — "watch-ed", "stay-ed" — o que acrescenta uma sílaba que não existe.',
    minimal_pairs: [
      { a: 'watched /wɒtʃt/', b: 'watch-ed /ˈwɒtʃɪd/', ipa_a: 'uma sílaba', ipa_b: '✗ duas sílabas', pt: 'som surdo pede /t/' },
      { a: 'stayed /steɪd/', b: 'stay-ed /ˈsteɪɪd/', ipa_a: 'uma sílaba', ipa_b: '✗', pt: 'som sonoro pede /d/' },
      { a: 'wanted /ˈwɒntɪd/', b: 'want /wɒnt/', ipa_a: 'duas sílabas — aqui sim', ipa_b: 'uma', pt: 'só depois de /t/ ou /d/' }
    ],
    sentence: 'I watched a film, stayed in, and wanted to sleep all day.'
  },

  l1: [
    {
      id: 'L1-double-past', category: 'tense_aspect',
      pt_trigger: 'Eu não fui à festa.', wrong: "I didn't went to the party.",
      correct_forms: ["I didn't go to the party."],
      why_pt: 'O português marca o passado no próprio verbo mesmo na negativa ("não fui"), então o brasileiro marca duas vezes em inglês. Em inglês o "did" já carrega o passado e o verbo principal volta à forma base.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-day6-ididntdomuch', 'LEX-day6-iwentto']
    },
    {
      id: 'L1-present-for-past', category: 'tense_aspect',
      pt_trigger: 'Ontem eu vou à praia. (contando um fato passado)', wrong: 'Yesterday I go to the beach.',
      correct_forms: ['Yesterday I went to the beach.'],
      why_pt: 'O português coloquial usa o presente para narrar o passado com muito mais liberdade que o inglês. Em inglês, com marcador temporal passado ("yesterday", "on Saturday"), o verbo tem que ir para o passado.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-day6-iwentto', 'LEX-day6-onsaturday']
    },
    {
      id: 'L1-weekend-preposition', category: 'preposition',
      pt_trigger: 'no sábado', wrong: 'in Saturday',
      correct_forms: ['on Saturday'],
      why_pt: 'O "no/na" do português cobre in, on e at. Dias da semana e datas levam "on"; o brasileiro escolhe "in" por ser a preposição mais genérica que conhece.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-day6-onsaturday']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual verbo NÃO é irregular no passado?', options: ['go', 'have', 'watch', 'see'], answer: 'watch', why: '"Watch" é regular: watched. Os outros três mudam de forma (went, had, saw).' },
    { prompt: 'Qual frase está ERRADA?', options: ["I didn't go out.", "Did you go out?", "I didn't went out.", 'I went out.'], answer: "I didn't went out.", why: 'Depois de "didn\'t" o verbo volta à forma base: didn\'t go.' },
    { prompt: 'Qual NÃO serve para reagir a uma história difícil?', options: ['That sounds rough.', 'That sounds exhausting.', 'That sounds lovely.', 'Oh no, what happened?'], answer: 'That sounds lovely.', why: 'Essa reage a algo bom — usada numa história ruim, soa sarcástica.' }
  ],

  sorting: {
    title: 'O passado é regular ou irregular?',
    bins: [
      { key: 'reg', label: 'Regular (-ed)' },
      { key: 'irreg', label: 'Irregular (muda)' }
    ],
    tokens: [
      { text: 'stay → stayed', bin: 'reg', lexId: 'LEX-day6-istayedin' },
      { text: 'watch → watched', bin: 'reg' },
      { text: 'talk → talked', bin: 'reg' },
      { text: 'happen → happened', bin: 'reg', lexId: 'LEX-day6-whathappened' },
      { text: 'go → went', bin: 'irreg', lexId: 'LEX-day6-iwentto' },
      { text: 'have → had', bin: 'irreg', lexId: 'LEX-day6-wehad' },
      { text: 'do → did', bin: 'irreg', lexId: 'LEX-day6-didyoudoanything' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Segunda de manhã. Pergunte ao colega como foi o fim de semana dele.', must_use: 'LEX-day6-howwasyourweekend', models: ['Morning! How was your weekend?', 'Hey, how was your weekend?'] },
    { scaffold: 'high', situation_pt: 'Diga que você foi à casa da sua irmã no sábado.', must_use: 'LEX-day6-iwentto', models: ["I went to my sister's place on Saturday.", "I went to my sister's on Saturday."] },
    { scaffold: 'mid', situation_pt: 'Seu fim de semana foi tranquilo: filme e dormir cedo. Conte sem se desculpar por isso.', must_use: 'LEX-day6-ididntdomuch', models: ["I didn't do much — I watched a film and went to bed early.", "Honestly, I didn't do much. It was nice, actually."] },
    { scaffold: 'mid', situation_pt: 'O colega contou que passou o domingo carregando móveis por três lances de escada. Reaja.', must_use: 'LEX-day6-thatsoundsrough', models: ['That sounds rough. At least it\'s done!', 'Oh no, that sounds rough.'] },
    { scaffold: 'low', situation_pt: 'Responda sobre o seu fim de semana em duas frases e devolva a pergunta.', must_use: 'LEX-day6-andyours', models: ["I stayed in and watched a film. It was pretty quiet. And yours?", "I went to the beach on Saturday and did nothing on Sunday. And yours?"] },
    { scaffold: 'low', situation_pt: 'O colega disse que o fim de semana dele foi um caos. Peça a história.', must_use: 'LEX-day6-whathappened', models: ['Oh no — what happened?', 'Chaos? What happened?'] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "How was your weekend? Not bad, thanks. I went to my sister's place on Saturday — we had lunch and talked for hours. Then I stayed in on Sunday. I didn't do much, honestly. I watched a film and went to bed early. And yours?",
    translation_pt: 'Como foi seu fim de semana? Nada mal, obrigado. Fui à casa da minha irmã no sábado — a gente almoçou e conversou por horas. Aí fiquei em casa no domingo. Não fiz muita coisa, sinceramente. Assisti a um filme e fui dormir cedo. E o seu?',
    tips_pt: 'Preste atenção aos -ed: "watched" e "stayed" são UMA sílaba cada. Se sair "watch-ed", você acrescentou uma sílaba que não existe. Este trecho é literalmente a sua segunda-feira — vale automatizar inteiro.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se respondendo "How was your weekend?" sobre o seu último fim de semana real: o que você fez no sábado, o que fez no domingo, como foi, e devolva a pergunta. Use pelo menos dois verbos irregulares.',
    prompt_en: 'Record your answer to "How was your weekend?" — Saturday, Sunday, how it felt, and ask back.',
    goal: 'Falar 45 segundos no passado sem marcar o passado duas vezes depois de "didn\'t".',
    min_length: 45,
    required_items: ['LEX-day6-iwentto', 'LEX-day6-onsaturday', 'LEX-day6-ididntdomuch', 'LEX-day6-andyours'],
    model_answers: [
      "It was pretty good, thanks. On Saturday I went to a friend's birthday — we had dinner and stayed until midnight. On Sunday I didn't do much at all. I stayed in, watched two films and cooked something simple. Honestly, that was the best part. I needed a quiet day after the week I had. And yours?"
    ]
  },

  resources: [
    {
      title: 'VOA Learning English — Everyday Grammar: past simple', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A1–A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Trata o passado simples e os irregulares mais comuns com transcrição — exatamente o ponto gramatical deste módulo.'
    },
    {
      title: 'BBC Learning English — 6 Minute English', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Dois apresentadores conversando de forma natural, com muitas narrativas em passado e transcrição completa para conferir os -ed.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Notícias são narrativa em passado por definição: um locutor, frases curtas e transcrição exata para repetir cada verbo logo depois de ouvir.'
    }
  ]
});
