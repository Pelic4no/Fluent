/* DAY-A1-03 · My Daily Routine (A1) */
Content.register({
  id: 'DAY-A1-03',
  minutes: 14, difficulty: 1,

  objectives: [
    { en: 'I can describe my normal day from morning to night.', pt: 'Consigo descrever meu dia normal, da manhã à noite.', skill: 'speaking_production' },
    { en: 'I can say how often I do something.', pt: 'Consigo dizer com que frequência faço algo.', skill: 'speaking_production' },
    { en: 'I can ask someone about their routine and keep the conversation going.', pt: 'Consigo perguntar sobre a rotina de alguém e manter a conversa.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Descreva seu dia de ontem em três frases, em português. Agora repare: quantos desses verbos você sabe em inglês?',
    prompt_en: 'Describe yesterday in three sentences. How many of those verbs do you know in English?'
  },

  audio: {
    accent: 'AmE', wpm: 120,
    lines: [
      { speaker: 'Kim', text: "So what's your day usually like?" },
      { speaker: 'You', text: "Pretty normal. I get up around seven and have breakfast.", me: true },
      { speaker: 'Kim', text: "Seven! That's early. Do you go straight to work?" },
      { speaker: 'You', text: "Almost. I take a shower first, then I leave at eight.", me: true },
      { speaker: 'Kim', text: "How do you get there?" },
      { speaker: 'You', text: "I usually take the bus. It takes about half an hour.", me: true },
      { speaker: 'Kim', text: "Not bad. And after work?" },
      { speaker: 'You', text: "It depends. I sometimes go to the gym, but mostly I just go home.", me: true },
      { speaker: 'Kim', text: "Same. I never have energy after six." },
      { speaker: 'You', text: "Tell me about it. I usually have dinner around eight and go to bed at eleven.", me: true },
      { speaker: 'Kim', text: "That's a full day. Do you ever work weekends?" },
      { speaker: 'You', text: "Hardly ever, thankfully. What about you?", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Verbs Your Whole Day Runs On', coverage: 96,
    body: [
      'Describing your day is the most reused thing you will ever say in English. It comes up in small talk, in interviews, in the first ten minutes with anyone new. And the good news is that a normal day runs on about twelve verbs.',
      'Most of them are fixed pairs, not free choices. You [[get up]] (leave the bed) — which is different from "wake up" (stop sleeping). You [[have breakfast]], never "eat breakfast" as the default, and never "take breakfast". You [[take a shower]] in American English or "have a shower" in British. You [[go to work]] with no article — not "go to the work".',
      'The pattern to notice is that English pairs these activities with specific verbs, and the pairs rarely translate word for word from Portuguese. "Tomar banho" is [[take a shower]], not "take a bath" (which means sitting in a bathtub). "Tomar café da manhã" is have breakfast. Learning the pair as one block saves you from translating twice.',
      'Then there is frequency, and here English is strict about position. The words [[usually]], [[sometimes]], [[never]], [[hardly ever]] and [[always]] go BEFORE the main verb: "I [[usually take]] the bus." But with the verb "to be", they go AFTER: "I am usually tired." Portuguese puts these words almost anywhere, so this needs deliberate practice.',
      'One last thing that makes routine talk sound natural: nobody lists their day like a robot. Real speakers hedge — "[[it depends]]", "[[pretty normal]]", "mostly", "around seven". Adding "around" to a time makes you sound like a person instead of a train schedule.'
    ],
    glossary: [
      { word: 'hedge', en: 'soften a statement so it sounds less absolute', pt: 'suavizar, relativizar' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main point?',
      options: [
        { text: 'A normal day runs on about twelve verbs, mostly in fixed pairs.', correct: true },
        { text: 'You should describe your day in as much detail as possible.', correct: false },
        { text: 'Routine vocabulary is only useful for interviews.', correct: false }
      ], answer: 'A day runs on about twelve verbs in fixed pairs.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the difference between "get up" and "wake up"?',
      options: [
        { text: 'Get up = leave the bed; wake up = stop sleeping.', correct: true },
        { text: 'They are exactly the same.', correct: false },
        { text: 'Get up is formal, wake up is informal.', correct: false }
      ], answer: 'Get up = leave the bed.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Where do frequency words go with a normal verb?',
      options: [
        { text: 'Before the main verb.', correct: true },
        { text: 'After the main verb.', correct: false },
        { text: 'Always at the end of the sentence.', correct: false }
      ], answer: 'Before the main verb.', evidence: 'go BEFORE the main verb: "I usually take the bus"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "take a bath" mean, as opposed to "take a shower"?',
      options: [
        { text: 'Sitting in a bathtub.', correct: true },
        { text: 'Washing quickly in the morning.', correct: false },
        { text: 'The same as taking a shower.', correct: false }
      ], answer: 'Sitting in a bathtub.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer recommend saying "around seven"?',
      options: [
        { text: 'Because it makes you sound like a person, not a schedule.', correct: true },
        { text: 'Because exact times are considered rude.', correct: false },
        { text: 'Because English has no word for exact times.', correct: false }
      ], answer: 'It sounds more natural and human.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says frequency words go in the same position with the verb "to be".',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'with the verb "to be", they go AFTER'
    }
  ],

  items: [
    {
      id: 'LEX-day3r-getup', form: 'get up', type: 'phrasal_verb', ipa: '/ˌɡet ˈʌp/',
      meaning_en: 'Leave the bed in the morning.',
      meaning_pt: 'levantar (da cama)', register: 'neutral', freq: 'high', functions: ['routine'],
      usage_note: 'Diferente de "wake up" (acordar). Você pode acordar às seis e levantar às sete — em inglês essas são duas frases distintas.',
      examples: [
        { en: 'I get up around seven.', pt: 'Eu levanto por volta das sete.' },
        { en: 'I wake up at six but I get up at seven.', pt: 'Acordo às seis mas levanto às sete.' }
      ]
    },
    {
      id: 'LEX-day3r-havebreakfast', form: 'have breakfast / lunch / dinner', type: 'chunk', ipa: '/ˌhæv ˈbrekfəst/',
      meaning_en: 'Eat the morning / midday / evening meal.',
      meaning_pt: 'tomar café da manhã / almoçar / jantar', register: 'neutral', freq: 'high', functions: ['routine'],
      usage_note: 'O verbo é "have", não "take" nem "eat" por padrão. E as refeições vão sem artigo: "have breakfast", nunca "have the breakfast".',
      examples: [
        { en: 'I have breakfast at seven thirty.', pt: 'Tomo café da manhã às sete e meia.' },
        { en: 'We usually have dinner around eight.', pt: 'Normalmente jantamos por volta das oito.' }
      ]
    },
    {
      id: 'LEX-day3r-takeashower', form: 'take a shower', type: 'chunk', ipa: '/ˌteɪk ə ˈʃaʊə/',
      meaning_en: 'Wash standing under running water.',
      meaning_pt: 'tomar banho (de chuveiro)', register: 'neutral', freq: 'high', functions: ['routine'],
      usage_note: '"Take a shower" nos EUA, "have a shower" no Reino Unido. ⚠️ "Take a bath" é banheira, não chuveiro — erro comum de brasileiro.',
      examples: [
        { en: 'I take a shower before work.', pt: 'Tomo banho antes do trabalho.' },
        { en: 'I take a quick shower in the morning.', pt: 'Tomo um banho rápido de manhã.' }
      ]
    },
    {
      id: 'LEX-day3r-gotowork', form: 'go to work / go to bed', type: 'chunk', ipa: '/ˌɡəʊ tə ˈwɜːk/',
      meaning_en: 'Travel to your job / go to sleep.',
      meaning_pt: 'ir trabalhar / ir dormir', register: 'neutral', freq: 'high', functions: ['routine'],
      usage_note: 'Sem artigo: "go to work", "go to bed", "go to school". ⚠️ "Go to the work" e "go to the bed" são erros clássicos de brasileiro.',
      examples: [
        { en: 'I go to work at eight.', pt: 'Vou trabalhar às oito.' },
        { en: 'I go to bed around eleven.', pt: 'Vou dormir por volta das onze.' }
      ]
    },
    {
      id: 'LEX-day3r-ittakes', form: 'It takes + [TEMPO]', type: 'grammar_pattern', ipa: '/ɪt ˈteɪks/',
      meaning_en: 'State how long something lasts.',
      meaning_pt: 'Leva / demora…', register: 'neutral', freq: 'high', functions: ['routine'],
      pattern: 'It takes + [TEMPO] + to + [VERBO]',
      usage_note: 'O sujeito é sempre "it", mesmo sem referente claro: "it takes half an hour". Não se diz "I take half an hour to go" nesse sentido.',
      examples: [
        { en: 'It takes about half an hour.', pt: 'Leva mais ou menos meia hora.' },
        { en: 'It takes me twenty minutes to get there.', pt: 'Levo vinte minutos para chegar lá.' }
      ]
    },
    {
      id: 'LEX-day3r-usually', form: 'usually / sometimes / never / hardly ever', type: 'chunk', ipa: '/ˈjuːʒuəli/',
      meaning_en: 'Frequency adverbs.',
      meaning_pt: 'normalmente / às vezes / nunca / quase nunca', register: 'neutral', freq: 'high', functions: ['routine'],
      pattern: 'sujeito + [FREQUÊNCIA] + verbo',
      usage_note: 'Vão ANTES do verbo principal ("I usually take the bus") mas DEPOIS do verbo "to be" ("I am usually tired"). "Hardly ever" = quase nunca.',
      examples: [
        { en: 'I usually take the bus.', pt: 'Normalmente pego o ônibus.' },
        { en: 'I hardly ever work weekends.', pt: 'Quase nunca trabalho nos fins de semana.' }
      ]
    },
    {
      id: 'LEX-day3r-itdepends', form: 'It depends', type: 'chunk', ipa: '/ɪt dɪˈpendz/',
      meaning_en: 'The answer is not fixed.',
      meaning_pt: 'Depende.', register: 'informal', freq: 'high', functions: ['hedging'],
      usage_note: 'Resposta honesta e muito usada. Se especificar, a preposição é "on": "it depends on the day" — nunca "depends of".',
      examples: [
        { en: "It depends. Some days I do, some days I don't.", pt: 'Depende. Uns dias sim, outros não.' },
        { en: 'It depends on the weather.', pt: 'Depende do tempo.' }
      ]
    },
    {
      id: 'LEX-day3r-whatsyourdaylike', form: "What's your day usually like?", type: 'chunk', ipa: '/ˌwɒts jɔː ˈdeɪ ˈjuːʒuəli laɪk/',
      meaning_en: 'Ask about someone\'s routine.',
      meaning_pt: 'Como é o seu dia normalmente?', register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'O "like" aqui é "como", não "gostar". Mesma estrutura de "What\'s it like?" (Como é?).',
      examples: [
        { en: "So what's your day usually like?", pt: 'Então, como é o seu dia normalmente?' },
        { en: "What's your morning like?", pt: 'Como é a sua manhã?' }
      ]
    },
    {
      id: 'LEX-day3r-prettynormal', form: 'pretty normal', type: 'chunk', ipa: '/ˌprɪti ˈnɔːml/',
      meaning_en: 'Fairly ordinary — a natural low-key answer.',
      meaning_pt: 'bem normal / nada demais', register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: '"Pretty" aqui significa "bastante", não "bonito". Serve com quase qualquer adjetivo: pretty good, pretty tired, pretty busy.',
      examples: [
        { en: 'Pretty normal, honestly.', pt: 'Bem normal, sinceramente.' },
        { en: "It's pretty busy on Mondays.", pt: 'Fica bem cheio nas segundas.' }
      ]
    },
    {
      id: 'LEX-day3r-doyouever', form: 'Do you ever…?', type: 'chunk', ipa: '/dʒə ˈevə/',
      meaning_en: 'Ask if something happens at all, even rarely.',
      meaning_pt: 'Você alguma vez…? / Você chega a…?', register: 'informal', freq: 'high', functions: ['asking'],
      pattern: 'Do you ever + [VERBO BASE]?',
      usage_note: 'Pergunta aberta que mantém a conversa viva. Respostas típicas: "Sometimes", "Hardly ever", "All the time".',
      examples: [
        { en: 'Do you ever work weekends?', pt: 'Você chega a trabalhar nos fins de semana?' },
        { en: 'Do you ever cook at home?', pt: 'Você alguma vez cozinha em casa?' }
      ]
    }
  ],

  recycled: ['LEX-a1-whatdoyoudo', 'LEX-a1-howaboutyou', 'LEX-day2-onthe', 'LEX-day2-halfpast', 'LEX-dayb-tellmeaboutit', 'LEX-emo-wornout'],

  grammar: {
    id: 'GRM-present-simple-frequency',
    name_pt: 'Presente simples e a posição do advérbio de frequência',
    noticing: [
      "I [[usually take]] the bus.",
      "I [[hardly ever work]] weekends.",
      "She [[always gets]] up at six.",
      "I [[am usually]] tired by six."
    ],
    question: 'Nas três primeiras o advérbio vem antes do verbo. Na última, vem depois. O que mudou?',
    rule_pt: 'O presente simples descreve rotina e fato permanente. Duas coisas para acertar. Primeiro, a terceira pessoa leva **-s**: I take / she takes, I go / he goes. Segundo, a posição do advérbio de frequência: ele vem **antes do verbo principal** (I usually take, she never works), mas **depois do verbo "to be"** (I am usually tired, he is never late). Em perguntas e negativas, o -s migra para o auxiliar: "Does she work?" e "She doesn\'t work" — nunca "Does she works". Em português os advérbios circulam livremente pela frase, e é por isso que essa posição fixa exige treino.',
    practice: [
      { stem: "I ___ take the bus to work.", answer: 'usually', pt: 'Normalmente pego o ônibus.' },
      { stem: "She ___ up at six every day.", answer: 'gets', pt: 'Ela levanta às seis todo dia.' },
      { stem: "I am ___ tired after work.", answer: 'usually', pt: 'Normalmente fico cansado depois do trabalho.' },
      { stem: "___ she work on Saturdays?", answer: 'Does', pt: 'Ela trabalha aos sábados?' }
    ]
  },

  pronunciation: {
    focus: 'O -s da terceira pessoa: três sons diferentes',
    tip_pt: 'O "-s" de "she works" não tem um som só, e o brasileiro tende a colocar uma vogal antes dele ("workis"). São três casos, e o seu ouvido já sabe qual usar em português: depois de som surdo (/k/, /p/, /t/, /f/) sai /s/ — works, sleeps, gets. Depois de som sonoro (/b/, /g/, /d/, /n/, /l/, vogal) sai /z/ — goes /ɡəʊz/, lives /lɪvz/, runs. E depois de sibilante (/s/, /z/, /ʃ/, /tʃ/, /dʒ/) sai /ɪz/ como sílaba extra — watches /ˈwɒtʃɪz/, finishes. Regra prática: só vira sílaba nova no terceiro caso.',
    minimal_pairs: [
      { a: 'works', b: 'workis', ipa_a: '/wɜːks/', ipa_b: '/ˈwɜːkɪs/', pt: '1 sílaba × vogal extra (errado)' },
      { a: 'goes', b: 'gos', ipa_a: '/ɡəʊz/', ipa_b: '/ɡəʊs/', pt: 'som /z/, não /s/' },
      { a: 'watches', b: 'watchs', ipa_a: '/ˈwɒtʃɪz/', ipa_b: '/wɒtʃs/', pt: 'aqui SIM vira sílaba nova' },
      { a: 'lives (verbo)', b: 'lives (plural de life)', ipa_a: '/lɪvz/', ipa_b: '/laɪvz/', pt: 'mora × vidas' }
    ],
    sentence: "She gets up at six, has breakfast, takes a shower and goes to work."
  },

  l1: [
    {
      id: 'L1-routine-gotothework', category: 'grammatical',
      pt_trigger: 'Eu vou para o trabalho às oito.', wrong: 'I go to the work at eight. · I go to the bed at eleven.',
      correct_forms: ['I go to work at eight.', 'I go to bed at eleven.'],
      why_pt: 'Português exige o artigo ("o trabalho", "a cama"), inglês proíbe nessas expressões fixas. Vale também para "go to school" e "go home" (este último sem preposição nenhuma).',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-day3r-gotowork']
    },
    {
      id: 'L1-routine-takebreakfast', category: 'lexical',
      pt_trigger: 'Eu tomo café da manhã às sete.', wrong: 'I take breakfast at seven. · I take coffee of the morning.',
      correct_forms: ['I have breakfast at seven.'],
      why_pt: '"Tomar" vira "have" nas refeições, não "take". E "café da manhã" é uma palavra só, "breakfast" — traduzir termo a termo produz frase incompreensível.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-day3r-havebreakfast']
    },
    {
      id: 'L1-routine-adverb-position', category: 'grammatical',
      pt_trigger: 'Eu pego o ônibus normalmente.', wrong: 'I take usually the bus. · I take the bus usually.',
      correct_forms: ['I usually take the bus.'],
      why_pt: 'Em português o advérbio flutua pela frase sem prejuízo. Em inglês a posição é fixa: antes do verbo principal. Fora dali, soa estrangeiro mesmo estando compreensível.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-day3r-usually']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual está CORRETO?', options: ['I usually take the bus', 'I take usually the bus', 'I take the bus usually', 'Usually I take bus'], answer: 'I usually take the bus', why: 'Advérbio de frequência vem antes do verbo principal.' },
    { prompt: 'Qual NÃO leva artigo em inglês?', options: ['go to ___ work', 'go to ___ cinema', 'go to ___ station', 'go to ___ park'], answer: 'go to ___ work', why: '"Go to work" é expressão fixa sem artigo. As outras levam "the".' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga a que horas você levanta e o que faz em seguida.', must_use: 'LEX-day3r-getup', models: ['I get up around seven and have breakfast.', 'I get up at six thirty, then I take a shower.'] },
    { scaffold: 'high', situation_pt: 'Diga como você vai ao trabalho e quanto tempo leva.', must_use: 'LEX-day3r-ittakes', models: ['I usually take the bus. It takes about half an hour.', 'I walk to work — it takes twenty minutes.'] },
    { scaffold: 'mid', situation_pt: 'Responda com que frequência você vai à academia, sem dizer "sempre" nem "nunca".', must_use: 'LEX-day3r-usually', models: ['I sometimes go to the gym after work.', 'I hardly ever go, honestly.'] },
    { scaffold: 'mid', situation_pt: 'Alguém pergunta se você trabalha nos fins de semana. Responda que depende.', must_use: 'LEX-day3r-itdepends', models: ["It depends. Sometimes, but hardly ever.", "It depends on the week — usually not."] },
    { scaffold: 'low', situation_pt: 'Descreva seu dia inteiro em cinco frases, da manhã à noite, incluindo pelo menos dois advérbios de frequência e um "around".', must_use: 'LEX-day3r-whatsyourdaylike', models: ["I get up around seven and have breakfast. Then I take a shower and leave at eight. I usually take the bus — it takes about half an hour. After work I sometimes go to the gym, but mostly I go straight home. I have dinner around eight and go to bed at eleven.", "I wake up at six but I hardly ever get up before seven. I have breakfast, take a quick shower and go to work. It takes me forty minutes by train. I never work weekends, thankfully."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Pretty normal. I get up around seven and have breakfast. I take a shower first, then I leave at eight. I usually take the bus — it takes about half an hour. It depends, but mostly I just go home. I have dinner around eight and go to bed at eleven.",
    translation_pt: 'Bem normal. Levanto por volta das sete e tomo café da manhã. Tomo banho primeiro, depois saio às oito. Normalmente pego o ônibus — leva mais ou menos meia hora. Depende, mas na maioria das vezes eu só vou para casa. Janto por volta das oito e vou dormir às onze.',
    tips_pt: 'Repare quantos "around" e "about" aparecem. Rotina descrita com horários exatos demais soa a depoimento; com aproximações, soa a conversa.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 60 segundos descrevendo seu dia típico, da hora que levanta até a hora que dorme. Use pelo menos três advérbios de frequência em posição correta, dois horários aproximados com "around", e termine devolvendo a pergunta.',
    prompt_en: 'Record 60 seconds describing your typical day, ending by returning the question.',
    goal: 'Uma descrição de rotina que soe conversa, não lista.',
    min_length: 60,
    required_items: ['LEX-day3r-getup', 'LEX-day3r-usually', 'LEX-day3r-ittakes'],
    model_answers: [
      "My day is pretty normal, honestly. I usually get up around seven — I wake up before that, but I hardly ever get out of bed straight away. I have breakfast, take a quick shower, and leave at about eight. I normally take the bus to work and it takes around half an hour, sometimes more if there's traffic. After work it depends: I sometimes go to the gym, but mostly I just go home and cook. I have dinner around eight and I usually go to bed at eleven. I never work weekends, thankfully. What about you — what's your day like?",
      "I get up at six thirty during the week, which is early, but I'm used to it. I always have breakfast at home because I hardly ever have time to buy anything on the way. I walk to work — it only takes fifteen minutes, so I never take the bus. In the evening it depends on the day. I sometimes see friends, but usually I'm home by seven. I go to bed around eleven. How about you?"
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English Level 1 (rotina diária)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Personagens descrevendo o próprio dia em fala lenta e com transcrição. Repetição dos mesmos verbos em contextos ligeiramente diferentes.'
    },
    {
      title: 'BBC — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios de 3 minutos com transcrição — formato curto o bastante para virar hábito diário, que é exatamente o tema do módulo.'
    },
    {
      title: 'Extra English — a rotina compartilhada dos personagens', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Feita para aprendizes: os personagens dividem apartamento e falam de rotina o tempo todo, em ritmo compreensível.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita focando no -s da terceira pessoa, sem inserir vogal antes dele.'
    }
  ]
});
