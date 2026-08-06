/* REL-A2-01 · Small Talk: Starting and Ending Conversations (A2) */
Content.register({
  id: 'REL-A2-01',
  minutes: 15, difficulty: 2,

  objectives: [
    { en: 'I can open a conversation with someone I already know.', pt: 'Consigo abrir uma conversa com alguém que já conheço.', skill: 'speaking_interaction' },
    { en: 'I can keep small talk going for a minute without running out of things to say.', pt: 'Consigo manter o small talk por um minuto sem ficar sem assunto.', skill: 'speaking_interaction' },
    { en: 'I can end a conversation politely instead of just disappearing.', pt: 'Consigo encerrar uma conversa educadamente em vez de simplesmente sumir.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Em português você encontra um conhecido na rua. Quanto tempo dura essa conversa antes de vocês se despedirem? E o que você diz para encerrar?',
    prompt_en: 'You run into someone you know. How long does that conversation last, and how do you end it?'
  },

  audio: {
    accent: 'AmE', wpm: 130,
    lines: [
      { speaker: 'Maya', text: "Hey! Long time no see. How've you been?" },
      { speaker: 'You', text: "Hey Maya! Good, yeah. Kinda busy, but good. What about you?", me: true },
      { speaker: 'Maya', text: "Same, honestly. Work's been crazy. What's up with you these days? Still at the same place?" },
      { speaker: 'You', text: "Yeah, still there. Nothing much has changed. How's the new apartment?", me: true },
      { speaker: 'Maya', text: "Oh, it's great. Way quieter than the old one. You should come by sometime." },
      { speaker: 'You', text: "I'd love to. We should catch up properly — it's been ages.", me: true },
      { speaker: 'Maya', text: "For real. Text me and we'll figure something out." },
      { speaker: 'You', text: "Will do. Anyway, I'll let you go — I'm running late for a thing.", me: true },
      { speaker: 'Maya', text: "No worries. Good seeing you!" },
      { speaker: 'You', text: "You too. Take care!", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Two Hardest Seconds in English', coverage: 95,
    body: [
      'Most learners can survive the middle of a conversation. What breaks them is the first two seconds and the last two seconds — the opening and the exit. In Portuguese you have a hundred automatic ways to do both. In English you have whatever you memorized, and under pressure that list gets very short.',
      'The opening is easier than it looks, because English recycles about five phrases forever. "How\'s it going?" and "How are you?" you already know. Add "[[What\'s up?]]" (very casual, and the honest answer is almost always "not much"), "[[How have you been?]]" (for someone you have not seen in a while), and "[[Long time no see]]" — which is grammatically broken and completely standard.',
      'The middle runs on one move: answer, then bounce it back. "Good, you?" is a complete turn. Nobody expects a paragraph. What keeps small talk alive is not interesting content — it is the ball going back and forth. A short answer that returns the question beats a long answer that ends the exchange.',
      'The exit is where Brazilians most often sound cold without meaning to. Walking away after "bye" reads as abrupt in English. Native speakers signal first: "[[Anyway]]…", "[[I should let you go]]", "[[We should catch up]] sometime." Then they close warmly. This is not extra politeness — it is the standard shape, and skipping it is the difference between "friendly" and "in a hurry to get away from you."'
    ],
    glossary: [
      { word: 'bounce it back', en: 'return the question to the other person', pt: 'devolver a pergunta' },
      { word: 'abrupt', en: 'sudden, in a way that feels rude', pt: 'brusco' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say is the hardest part of a conversation for learners?',
      options: [
        { text: 'The opening and the ending, not the middle.', correct: true },
        { text: 'The vocabulary in the middle.', correct: false },
        { text: 'The grammar of questions.', correct: false }
      ], answer: 'The opening and the ending, not the middle.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the usual honest answer to "What\'s up?"',
      options: [
        { text: 'Not much.', correct: true },
        { text: 'A detailed update about your week.', correct: false },
        { text: 'I am fine, thank you.', correct: false }
      ], answer: 'Not much.', evidence: 'the honest answer is almost always "not much"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'According to the text, what keeps small talk alive?',
      options: [
        { text: 'Returning the question, so the ball goes back and forth.', correct: true },
        { text: 'Having genuinely interesting things to say.', correct: false },
        { text: 'Speaking for as long as possible on your turn.', correct: false }
      ], answer: 'Returning the question.', evidence: 'What keeps small talk alive is not interesting content — it is the ball going back and forth.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say "Long time no see" is worth learning?',
      options: [
        { text: 'Because it is standard despite being grammatically broken.', correct: true },
        { text: 'Because it is the most formal greeting available.', correct: false },
        { text: 'Because it works only in writing.', correct: false }
      ], answer: 'Because it is standard despite being grammatically broken.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks signalling before you leave is optional extra politeness.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'This is not extra politeness — it is the standard shape.'
    }
  ],

  items: [
    {
      id: 'LEX-rel2-whatsup', form: "What's up?", type: 'chunk', ipa: '/ˌwʌts ˈʌp/',
      meaning_en: 'A very casual greeting — roughly "what is happening with you?"',
      meaning_pt: 'E aí? / Como é que é?', register: 'informal', freq: 'high', functions: ['greeting'],
      usage_note: 'Não é uma pergunta real — é saudação. Responda "Not much" ou "Not much, you?" e siga. Responder com um relatório da sua semana confunde.',
      examples: [
        { en: "Hey! What's up?", pt: 'Oi! E aí?' },
        { en: "What's up with you these days?", pt: 'E aí, como você tem andado?' }
      ],
      source: 'Cambridge Dictionary (entrada "what\'s up"); saudação informal de altíssima frequência em AmE.'
    },
    {
      id: 'LEX-rel2-notmuch', form: 'Not much', type: 'chunk', ipa: '/ˌnɒt ˈmʌtʃ/',
      meaning_en: 'The standard answer to "What\'s up?" — "nothing new."',
      meaning_pt: 'Nada demais. / Tudo tranquilo.', register: 'informal', freq: 'high', functions: ['greeting'],
      pattern: 'Not much + [você? / and you?]',
      usage_note: 'Par fixo com "What\'s up?". Mesmo que sua semana tenha sido intensa, "Not much" é a resposta social padrão — e aí você devolve a pergunta.',
      examples: [
        { en: '— What\'s up? — Not much. You?', pt: '— E aí? — Nada demais. E você?' },
        { en: 'Not much, just work.', pt: 'Nada demais, só trabalho.' }
      ]
    },
    {
      id: 'LEX-rel2-howhaveyoubeen', form: 'How have you been?', type: 'chunk', ipa: '/ˌhaʊ həv juː ˈbɪn/',
      meaning_en: 'Greeting for someone you have not seen for a while.',
      meaning_pt: 'Como você tem passado?', register: 'neutral', freq: 'high', functions: ['greeting'],
      usage_note: 'Na fala vira "How\'ve you been?" /ˌhaʊv juː ˈbɪn/. Use só com quem você não vê há um tempo — com quem você vê todo dia, soa estranho.',
      examples: [
        { en: "How've you been? It's been ages!", pt: 'Como você tem passado? Faz um tempão!' },
        { en: 'Good to see you — how have you been?', pt: 'Que bom te ver — como você tem passado?' }
      ]
    },
    {
      id: 'LEX-rel2-longtimenosee', form: 'Long time no see', type: 'chunk', ipa: '/ˌlɒŋ taɪm nəʊ ˈsiː/',
      meaning_en: 'A fixed friendly phrase for meeting someone after a long gap.',
      meaning_pt: 'Quanto tempo!', register: 'informal', freq: 'high', functions: ['greeting'],
      usage_note: 'Gramaticalmente "errada" e completamente normal — é um bloco fixo, não tente consertar para "I have not seen you for a long time".',
      examples: [
        { en: 'Hey! Long time no see.', pt: 'Oi! Quanto tempo.' },
        { en: 'Long time no see — how have you been?', pt: 'Quanto tempo! Como você tem passado?' }
      ],
      source: 'Cambridge Dictionary (entrada "long time no see").'
    },
    {
      id: 'LEX-rel2-itsbeenages', form: "it's been ages", type: 'chunk', ipa: '/ɪts bɪn ˈeɪdʒɪz/',
      meaning_en: 'A long time has passed since we last met.',
      meaning_pt: 'Faz um tempão. / Faz séculos.', register: 'informal', freq: 'high', functions: ['greeting'],
      usage_note: '"Ages" aqui é exagero afetuoso, não medida real — pode ser dois meses. Combina naturalmente com "Long time no see".',
      examples: [
        { en: "It's been ages! How are you?", pt: 'Faz um tempão! Como você está?' },
        { en: "We should meet up — it's been ages.", pt: 'A gente devia se encontrar — faz séculos.' }
      ]
    },
    {
      id: 'LEX-rel2-catchup', form: 'catch up', type: 'phrasal_verb', ipa: '/ˌkætʃ ˈʌp/',
      meaning_en: 'Meet and share news after time apart.',
      meaning_pt: 'colocar o papo em dia', register: 'informal', freq: 'high', functions: ['making_plans'],
      pattern: 'We should catch up + [sometime / soon]',
      usage_note: 'Cuidado: "catch up" também significa "alcançar alguém que está à frente". No contexto social, é sempre pôr a conversa em dia.',
      examples: [
        { en: 'We should catch up sometime.', pt: 'A gente devia colocar o papo em dia qualquer hora.' },
        { en: 'Let\'s catch up over coffee next week.', pt: 'Vamos pôr o papo em dia num café semana que vem.' }
      ],
      source: 'Oxford Learner\'s Dictionaries (entrada "catch up", sentido social).'
    },
    {
      id: 'LEX-rel2-comeby', form: 'come by', type: 'phrasal_verb', ipa: '/ˌkʌm ˈbaɪ/',
      meaning_en: 'Visit someone informally, usually briefly.',
      meaning_pt: 'dar uma passada / aparecer', register: 'informal', freq: 'medium', functions: ['inviting'],
      usage_note: 'Convite leve, sem data marcada — "You should come by sometime" é mais um gesto simpático que um convite formal. Ninguém espera que você apareça amanhã.',
      examples: [
        { en: 'You should come by sometime.', pt: 'Você devia dar uma passada qualquer hora.' },
        { en: 'Come by after work if you want.', pt: 'Dá uma passada depois do trabalho se quiser.' }
      ]
    },
    {
      id: 'LEX-rel2-anyway', form: 'Anyway…', type: 'chunk', ipa: '/ˈeniweɪ/',
      meaning_en: 'A signal that you are about to change topic or end the conversation.',
      meaning_pt: 'Enfim… / Bom…', register: 'informal', freq: 'high', functions: ['closing_conversation'],
      usage_note: 'É o "tiro de aviso" da despedida. Dito com a voz caindo, avisa que a conversa vai fechar — sem ele, sair soa brusco.',
      examples: [
        { en: "Anyway, I should get going.", pt: 'Enfim, preciso ir andando.' },
        { en: 'Anyway, it was good seeing you.', pt: 'Enfim, foi bom te ver.' }
      ]
    },
    {
      id: 'LEX-rel2-illetyougo', form: "I'll let you go", type: 'chunk', ipa: '/aɪl let juː ˈɡəʊ/',
      meaning_en: 'A polite way to end a conversation, framing it as freeing the other person.',
      meaning_pt: 'Não vou te prender. / Vou te liberar.', register: 'informal', freq: 'high', functions: ['closing_conversation'],
      usage_note: 'Elegante porque a saída é apresentada como gentileza com o outro, não pressa sua. Muito comum ao telefone também.',
      examples: [
        { en: "Anyway, I'll let you go.", pt: 'Enfim, não vou te prender.' },
        { en: "I'll let you go — I know you're busy.", pt: 'Vou te liberar — sei que você está ocupado.' }
      ]
    },
    {
      id: 'LEX-rel2-goodseeingyou', form: 'Good seeing you', type: 'chunk', ipa: '/ˌɡʊd ˈsiːɪŋ juː/',
      meaning_en: 'A warm closing after an unplanned meeting.',
      meaning_pt: 'Foi bom te ver.', register: 'informal', freq: 'high', functions: ['closing_conversation'],
      usage_note: 'Versão mais casual de "Good to see you", e sempre no fim (nunca na abertura). Resposta padrão: "You too".',
      examples: [
        { en: 'Good seeing you! Take care.', pt: 'Foi bom te ver! Se cuida.' },
        { en: '— Good seeing you. — You too!', pt: '— Foi bom te ver. — Igualmente!' }
      ]
    }
  ],

  recycled: ['LEX-rel-howsitgoing', 'LEX-rel-takecare', 'LEX-rel-noworries', 'LEX-rel-ishouldgetgoing', 'LEX-a1-howaboutyou', 'LEX-prob-kinda'],

  grammar: {
    id: 'GRM-present-perfect-social',
    name_pt: 'Present perfect nas saudações: "How have you been?" e "It\'s been ages"',
    noticing: [
      "[[How have you been?]]",
      "[[It's been ages]] since we talked.",
      "Nothing much [[has changed]].",
      "Work [[has been]] crazy."
    ],
    question: 'Todas essas frases falam de um período que começou no passado. O que elas têm em comum na forma — e por que não é past simple?',
    rule_pt: 'Use present perfect (have/has + particípio) quando o período ainda está aberto — do último encontro até agora. "How have you been?" pergunta pelo intervalo inteiro, que continua até este momento. Se você usar past simple ("How were you?"), o inglês entende que o período acabou, e a pergunta soa como se a pessoa tivesse morrido ou o assunto estivesse encerrado. Na fala, quase sempre contraído: "How\'ve you been?", "It\'s been ages", "Work\'s been crazy".',
    practice: [
      { stem: "Long time no see! How ___ you been?", answer: 'have', pt: 'Quanto tempo! Como você tem passado?' },
      { stem: "It's ___ ages since we caught up.", answer: 'been', pt: 'Faz séculos desde que a gente pôs o papo em dia.' },
      { stem: "Work ___ been crazy lately.", answer: 'has', alts: ["'s"], pt: 'O trabalho tem sido uma loucura ultimamente.' },
      { stem: "Nothing much ___ changed.", answer: 'has', pt: 'Não mudou muita coisa.' }
    ]
  },

  pronunciation: {
    focus: 'As saudações são blocos colados, não palavras separadas',
    tip_pt: 'Nenhuma dessas frases é dita palavra por palavra. "What\'s up" vira quase "wassup". "How have you been" vira "How\'ve you been" e depois quase "howv-you-bin". Se você pronuncia cada palavra com clareza, soa a robô — o inglês nativo comprime tudo que não é acentuado. Ouça cada par abaixo: à esquerda a versão cuidadosa, à direita a versão real.',
    minimal_pairs: [
      { a: "What's up?", b: 'Wassup?', ipa_a: '/ˌwʌts ˈʌp/', ipa_b: '/wəˈsʌp/', pt: 'cuidadoso × real' },
      { a: 'How have you been?', b: "How've you been?", ipa_a: '/haʊ hæv juː biːn/', ipa_b: '/ˌhaʊv juː ˈbɪn/', pt: 'cuidadoso × real' },
      { a: 'It has been ages', b: "It's been ages", ipa_a: '/ɪt hæz biːn ˈeɪdʒɪz/', ipa_b: '/ɪts bɪn ˈeɪdʒɪz/', pt: 'cuidadoso × real' },
      { a: 'Good to see you', b: 'Good seeing you', ipa_a: '/ˌɡʊd tə ˈsiː juː/', ipa_b: '/ˌɡʊd ˈsiːɪŋ juː/', pt: 'abertura × fechamento' }
    ],
    sentence: "Hey! Long time no see — how've you been? Not much here. Anyway, I'll let you go. Good seeing you!"
  },

  l1: [
    {
      id: 'L1-smalltalk-longanswer', category: 'pragmatic',
      pt_trigger: 'Responder "What\'s up?" contando o que aconteceu na sua semana.', wrong: "— What's up? — I woke up early, then I went to work, and after that…",
      correct_forms: ['— What\'s up? — Not much. You?', '— What\'s up? — Not much, just work.'],
      why_pt: 'Em português, "e aí, tudo bem?" às vezes abre espaço para contar de verdade. "What\'s up?" quase nunca abre — é saudação pura. A resposta longa faz o outro travar, porque ele não pediu informação.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-rel2-whatsup', 'LEX-rel2-notmuch']
    },
    {
      id: 'L1-smalltalk-noexit', category: 'pragmatic',
      pt_trigger: 'Encerrar a conversa e ir embora direto.', wrong: 'OK. Bye. (e sai)',
      correct_forms: ["Anyway, I'll let you go. Good seeing you!", "Anyway, I should get going — take care!"],
      why_pt: 'Em português a saída pode ser mais rápida e ninguém estranha. Em inglês, sair sem sinalizar antes lê-se como irritação ou desinteresse. O "Anyway" + fechamento caloroso é obrigatório na prática.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-rel2-anyway', 'LEX-rel2-illetyougo']
    },
    {
      id: 'L1-smalltalk-longtime', category: 'lexical',
      pt_trigger: 'Quanto tempo!', wrong: 'How much time! · What a long time!',
      correct_forms: ['Long time no see!', "It's been ages!"],
      why_pt: 'Tradução literal de "quanto tempo" não existe como saudação em inglês. São duas fórmulas fixas — decorar é mais rápido que raciocinar.',
      severity: 'blocks_meaning', frequency: 'common',
      related: ['LEX-rel2-longtimenosee', 'LEX-rel2-itsbeenages']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas NÃO serve para encerrar uma conversa?', options: ["I'll let you go", 'Anyway…', 'Good seeing you', 'Long time no see'], answer: 'Long time no see', why: 'É saudação de abertura, para quem você não vê há tempos. As outras três fecham.' },
    { prompt: 'Qual é a resposta natural a "What\'s up?"', options: ['Not much.', 'I am very well, thank you.', 'Yes, please.', 'Long time no see.'], answer: 'Not much.', why: 'Par fixo. As outras ou soam de livro didático ou respondem outra pergunta.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você encontra na rua alguém que não vê há meses. Cumprimente.', must_use: 'LEX-rel2-longtimenosee', models: ['Hey! Long time no see.', "Long time no see — how've you been?"] },
    { scaffold: 'high', situation_pt: 'Um amigo pergunta "What\'s up?". Responda e devolva.', must_use: 'LEX-rel2-notmuch', models: ['Not much. You?', 'Not much, just work — what about you?'] },
    { scaffold: 'mid', situation_pt: 'A conversa foi boa, mas você está atrasado. Sinalize que vai encerrar.', must_use: 'LEX-rel2-illetyougo', models: ["Anyway, I'll let you go — I'm running late.", "I'll let you go, I know you're busy."] },
    { scaffold: 'mid', situation_pt: 'Antes de se despedir, sugira se encontrarem outra hora sem marcar data.', must_use: 'LEX-rel2-catchup', models: ['We should catch up sometime.', "Let's catch up properly soon — it's been ages."] },
    { scaffold: 'low', situation_pt: 'Escreva o encerramento completo: aviso + sugestão de reencontro + despedida calorosa.', must_use: 'LEX-rel2-goodseeingyou', models: ["Anyway, I'll let you go. We should catch up sometime — good seeing you!", "I should get going, but let's catch up soon. Good seeing you, take care!"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hey! Long time no see. How've you been? Good, yeah — kinda busy, but good. What about you? Same, honestly. We should catch up properly, it's been ages. Anyway, I'll let you go. Good seeing you! Take care.",
    translation_pt: 'Oi! Quanto tempo. Como você tem passado? Bem, é — meio corrido, mas bem. E você? Igual, sinceramente. A gente devia pôr o papo em dia direito, faz séculos. Enfim, não vou te prender. Foi bom te ver! Se cuida.',
    tips_pt: 'Este é o arco completo de um encontro casual de 20 segundos: abrir, trocar, sugerir reencontro, fechar. Repita até sair sem pensar — em small talk, hesitar já é o erro.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 45 segundos: você encontra por acaso um antigo colega no supermercado. Abra a conversa, troque duas informações, sugira se verem outra hora e encerre — tudo sem pausas longas.',
    prompt_en: 'Record a 45-second chance encounter with an old colleague, from greeting to goodbye.',
    goal: 'Uma conversa completa que não soa brusca no fim.',
    min_length: 45,
    required_items: ['LEX-rel2-longtimenosee', 'LEX-rel2-catchup', 'LEX-rel2-illetyougo'],
    model_answers: [
      "Hey! Long time no see — how've you been? Yeah, good, kinda busy but good. Still at the same place, nothing much has changed. How about you? Oh nice, that's great. We should catch up properly sometime, it's been ages. Anyway, I'll let you go — good seeing you! Take care.",
      "Oh hey! What's up? It's been ages! Not much here, just work. How've you been? That sounds great, honestly. Listen, we should catch up soon. Anyway, I'll let you go, I'm running late. Good seeing you!"
    ]
  },

  resources: [
    {
      title: 'BBC — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Uma expressão coloquial por episódio, em 3 minutos. É o formato certo para acumular fórmulas sociais como as deste módulo, sem virar estudo pesado.'
    },
    {
      title: 'Friends — as cenas de encontro na Central Perk', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'A2–B1', duration: '3 min por cena', accent: 'AmE', transcript: false,
      why_pt: 'A série é praticamente um catálogo de abertura e encerramento de conversa entre amigos. Assista uma cena curta prestando atenção só em COMO eles entram e saem da conversa, não no enredo.'
    },
    {
      title: 'Ted Lasso — conversas de corredor e vestiário', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Ted_Lasso',
      level: 'A2–B1', duration: '30 min', accent: 'AmE', transcript: false,
      why_pt: 'O personagem principal abre conversa com todo mundo o tempo todo, em dicção muito clara — e a série mistura small talk americano e britânico no mesmo episódio.'
    },
    {
      title: 'BBC — The English We Speak (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Áudio limpo, dois apresentadores isoláveis e transcrição exata. Repita só as falas de um deles: o objetivo aqui é velocidade e ritmo, não vocabulário novo.'
    }
  ]
});
