/* FUN-A1-02 · Please, Thanks, Sorry: Politeness Basics (A1) — categoria FUN, espinha dorsal */
Content.register({
  id: 'FUN-A1-02',
  minutes: 13, difficulty: 1,

  objectives: [
    { en: 'I can ask for things without sounding rude.', pt: 'Consigo pedir coisas sem soar grosseiro.', skill: 'speaking_interaction' },
    { en: 'I can accept and refuse an offer politely.', pt: 'Consigo aceitar e recusar uma oferta com educação.', skill: 'speaking_interaction' },
    { en: 'I can apologize and respond to an apology.', pt: 'Consigo pedir desculpa e responder a um pedido de desculpa.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Em português, "Me vê um café" entre amigos é normal. Traduzido ao pé da letra para o inglês, como você acha que isso soa?',
    prompt_en: 'How does a direct request sound in English?',
    options: ['Igualzinho, normal', 'Um pouco seco', 'Bem grosseiro', 'Não faço ideia']
  },

  audio: {
    accent: 'BrE', wpm: 115,
    lines: [
      { speaker: 'Neighbour', text: 'Morning! Are you moving in today?' },
      { speaker: 'You', text: 'Yes, we are. Sorry about the noise.', me: true },
      { speaker: 'Neighbour', text: "Oh, that's okay. Do you need a hand with the boxes?" },
      { speaker: 'You', text: 'Yes, please — that would be great.', me: true },
      { speaker: 'Neighbour', text: 'Right. Could you hold the door?' },
      { speaker: 'You', text: 'Of course. After you.', me: true },
      { speaker: 'Neighbour', text: 'Thanks. Do you want a coffee after this?' },
      { speaker: 'You', text: "No, thanks — I've had three already.", me: true },
      { speaker: 'Neighbour', text: 'Fair enough. Well, shout if you need anything.' },
      { speaker: 'You', text: "Thanks a lot. You're very kind.", me: true },
      { speaker: 'Neighbour', text: "You're welcome. See you around." }
    ]
  },

  text: {
    genre: 'article', title: 'Politeness is not about being formal', coverage: 96,
    body: [
      'Brazilians are famously warm, and yet Brazilian learners often sound cold in English. The reason is not attitude. It is grammar.',
      'In Portuguese, you soften a request with your voice and your face. "Me passa o sal" between friends is affectionate, not rude. English does very little of that work with intonation. It does it with words — and if you leave the words out, the warmth disappears with them.',
      'The main word is [[could]]. "Pass the salt" is an order. "[[Could you]] pass the salt?" is a request. The second one is not more formal; it is simply the normal way to ask an adult for something, at work or at home.',
      'The second is [[please]], which almost always goes at the end: "Could you say that again, please?" Starting a sentence with "Please" is not wrong, but it sounds {{urgent}} — like someone begging.',
      'The third is knowing that "Sorry" and "Excuse me" are different tools. "Excuse me" comes before: you are about to interrupt, or to squeeze past someone. "[[I\'m sorry]]" comes after: something already went wrong.',
      'None of this is about being posh. It is the difference between sounding like a demanding stranger and sounding like a person people want to help.'
    ],
    glossary: [
      { word: 'urgent', en: 'needing attention immediately', pt: 'urgente, aflito' }
    ],
    translation_pt: 'Brasileiros são conhecidos por serem calorosos, e mesmo assim aprendizes brasileiros costumam soar frios em inglês. O motivo não é a atitude: é a gramática. Em português, você suaviza um pedido com a voz e com o rosto. "Me passa o sal" entre amigos é carinhoso, não grosseiro. O inglês faz muito pouco desse trabalho com entonação. Ele faz com palavras — e se você deixa as palavras de fora, o calor vai junto. A principal é "could". "Pass the salt" é uma ordem. "Could you pass the salt?" é um pedido. A segunda não é mais formal: é simplesmente o jeito normal de pedir algo a um adulto, no trabalho ou em casa. A segunda é "please", que quase sempre vai no fim. Começar a frase com "Please" não é errado, mas soa aflito, como quem implora. A terceira é saber que "Sorry" e "Excuse me" são ferramentas diferentes. "Excuse me" vem antes: você vai interromper ou passar por alguém. "I\'m sorry" vem depois: algo já deu errado. Nada disso é sobre ser fino. É a diferença entre soar como um estranho exigente e soar como alguém que as pessoas querem ajudar.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main point of the text?',
      options: [
        { text: 'Brazilians are rude in English.', correct: false, feedback: 'O texto diz o contrário: a atitude é calorosa, o problema é a forma.' },
        { text: 'English carries politeness in words, not in tone of voice.', correct: true, feedback: 'Exatamente — por isso omitir "could" e "please" muda tudo.' },
        { text: 'You should always speak formally in English.', correct: false, feedback: 'O texto diz explicitamente que não é sobre formalidade.' }
      ], answer: 'English carries politeness in words, not in tone of voice.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Where does "please" usually go?',
      options: [
        { text: 'At the end of the sentence.', correct: true },
        { text: 'At the beginning, always.', correct: false },
        { text: 'Right after the verb.', correct: false }
      ], answer: 'At the end of the sentence.', evidence: 'which almost always goes at the end'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When do you use "Excuse me"?',
      options: [
        { text: 'After you break something.', correct: false },
        { text: 'Before you interrupt or pass someone.', correct: true },
        { text: 'When you refuse an offer.', correct: false }
      ], answer: 'Before you interrupt or pass someone.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does "Pass the salt" sound worse in English than "Me passa o sal" in Portuguese?',
      options: [
        { text: 'Because English speakers are more sensitive.', correct: false },
        { text: 'Because English marks the request with words, and without them only the order remains.', correct: true },
        { text: 'Because salt is a formal subject.', correct: false }
      ], answer: 'Because English marks the request with words, and without them only the order remains.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks polite English means formal English.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'None of this is about being posh.'
    }
  ],

  items: [
    {
      id: 'LEX-pol-couldyou', form: 'Could you', type: 'chunk', pattern: 'Could you + [VERBO] + …?',
      ipa: '/kʊd juː/', meaning_en: 'Polite way to ask someone to do something.', meaning_pt: 'Você poderia…?',
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'A forma padrão de pedir qualquer coisa a um adulto — no trabalho, na loja, em casa. Não é formal: o imperativo sozinho ("Open the window") é que é seco.',
      common_errors: ['Could you to hold the door?', 'You could hold the door?'],
      examples: [
        { en: 'Could you hold the door?', pt: 'Você poderia segurar a porta?' },
        { en: 'Could you say that again, please?', pt: 'Você poderia repetir, por favor?' }
      ],
      collocation: { a: 'Could you', b: 'hold the door' },
      cloze: 'Could you'
    },
    {
      id: 'LEX-pol-yesplease', form: 'Yes, please', type: 'chunk', ipa: '/ˈjes pliːz/',
      meaning_en: 'Accept an offer politely.', meaning_pt: 'Sim, por favor.',
      register: 'neutral', freq: 'high', functions: ['accepting'],
      usage_note: 'Aceitar só com "Yes" soa curto e um pouco frio. O "please" aqui não é opcional na prática.',
      common_errors: ['Yes, thanks you', 'Yes, I want'],
      examples: [
        { en: 'Yes, please — that would be great.', pt: 'Sim, por favor — seria ótimo.' },
        { en: '— Milk? — Yes, please.', pt: '— Leite? — Sim, por favor.' }
      ]
    },
    {
      id: 'LEX-pol-nothanks', form: 'No, thanks', type: 'chunk', ipa: '/ˈnəʊ ˈθæŋks/',
      meaning_en: 'Refuse an offer politely.', meaning_pt: 'Não, obrigado(a).',
      register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: 'Recusar com "No" sozinho soa duro. Repare no par: aceita-se com "please", recusa-se com "thanks".',
      common_errors: ['No, please', 'Not, thanks'],
      examples: [
        { en: "No, thanks — I've had three already.", pt: 'Não, obrigado — já tomei três.' },
        { en: "No, thanks, I'm fine.", pt: 'Não, obrigado, estou bem.' }
      ]
    },
    {
      id: 'LEX-pol-thanksalot', form: 'Thanks a lot', type: 'chunk', ipa: '/ˈθæŋks ə ˈlɒt/',
      meaning_en: 'Thank someone warmly.', meaning_pt: 'Muito obrigado(a).',
      register: 'informal', freq: 'high', functions: ['thanking'],
      usage_note: 'Cuidado com a entonação: dito com voz caída e devagar, "Thanks a lot" vira ironia ("valeu, hein"). Dito com energia, é caloroso.',
      examples: [
        { en: "Thanks a lot. You're very kind.", pt: 'Muito obrigado. Você é muito gentil.' },
        { en: 'Thanks a lot for your help.', pt: 'Muito obrigado pela sua ajuda.' }
      ]
    },
    {
      id: 'LEX-pol-thanksanyway', form: 'Thanks anyway', type: 'chunk', ipa: '/ˈθæŋks ˈeniweɪ/',
      meaning_en: "Thank someone who tried to help but couldn't.", meaning_pt: 'Obrigado assim mesmo.',
      register: 'informal', freq: 'high', functions: ['thanking'],
      usage_note: 'Fecha bem a conversa quando a pessoa não conseguiu resolver: "Sorry, we\'re out of stock." → "Thanks anyway."',
      examples: [
        { en: "— Sorry, we don't have it. — Thanks anyway.", pt: '— Desculpe, não temos. — Obrigado assim mesmo.' },
        { en: "Thanks anyway, I'll try another shop.", pt: 'Obrigado assim mesmo, vou tentar outra loja.' }
      ]
    },
    {
      id: 'LEX-pol-yourewelcome', form: "You're welcome", type: 'chunk', ipa: '/jɔː ˈwelkəm/',
      meaning_en: 'Standard reply to "thank you".', meaning_pt: 'De nada.',
      register: 'neutral', freq: 'high', functions: ['responding'],
      usage_note: 'Alternativas muito comuns e mais leves: "No worries", "No problem", "Any time". Em inglês britânico, "That\'s all right" também.',
      common_errors: ['You welcome', 'For nothing', 'Of nothing'],
      examples: [
        { en: "You're welcome. See you around.", pt: 'De nada. Até mais.' },
        { en: "— Thanks for the ride. — You're welcome.", pt: '— Obrigado pela carona. — De nada.' }
      ],
      accept: ['you are welcome', 'youre welcome']
    },
    {
      id: 'LEX-pol-imsorry', form: "I'm sorry", type: 'chunk', ipa: '/aɪm ˈsɒri/',
      meaning_en: 'Apologize for something that already happened.', meaning_pt: 'Desculpa. / Sinto muito.',
      register: 'neutral', freq: 'high', functions: ['apologising'],
      usage_note: 'Vem DEPOIS do problema. Para interromper ou passar por alguém, o certo é "Excuse me" — trocar os dois é o erro brasileiro mais frequente deste módulo.',
      common_errors: ['Sorry me', "I'm sorry for interrupt"],
      examples: [
        { en: "I'm sorry — I didn't see you there.", pt: 'Desculpa — não te vi aí.' },
        { en: "I'm sorry I'm late.", pt: 'Desculpa pelo atraso.' }
      ],
      accept: ['im sorry', 'i am sorry']
    },
    {
      id: 'LEX-pol-sorryaboutthat', form: 'Sorry about that', type: 'chunk', ipa: '/ˈsɒri əˈbaʊt ðæt/',
      meaning_en: 'Light apology for a small problem you caused.', meaning_pt: 'Desculpa por isso.',
      register: 'informal', freq: 'high', functions: ['apologising'],
      usage_note: 'Para coisas pequenas: barulho, atraso de dois minutos, esbarrão. Para algo sério, "I\'m really sorry" ou "I do apologise".',
      examples: [
        { en: 'Sorry about that — the meeting ran late.', pt: 'Desculpa por isso — a reunião atrasou.' },
        { en: 'Sorry about the noise.', pt: 'Desculpa pelo barulho.' }
      ],
      cloze: 'Sorry about that'
    },
    {
      id: 'LEX-pol-thatsokay', form: "That's okay", type: 'chunk', ipa: '/ðæts əʊˈkeɪ/',
      meaning_en: 'Accept someone\'s apology.', meaning_pt: 'Tudo bem. / Não tem problema.',
      register: 'informal', freq: 'high', functions: ['responding'],
      usage_note: 'Deixar um pedido de desculpa sem resposta soa duro em inglês. Equivalentes: "No worries", "Don\'t worry about it", "It\'s fine".',
      examples: [
        { en: "Oh, that's okay. Don't worry about it.", pt: 'Ah, tudo bem. Não esquenta.' },
        { en: "— Sorry I'm late. — That's okay.", pt: '— Desculpa o atraso. — Tudo bem.' }
      ],
      accept: ['thats ok', "that's ok", 'that is okay']
    },
    {
      id: 'LEX-pol-afteryou', form: 'After you', type: 'chunk', ipa: '/ˈɑːftə juː/',
      meaning_en: 'Invite someone to go first, at a door or in a queue.', meaning_pt: 'Pode passar. / Primeiro você.',
      register: 'neutral', freq: 'mid', functions: ['offering'],
      usage_note: 'Duas palavras que resolvem uma situação diária inteira. Resposta usual: "Thanks" ou "After you" de volta.',
      examples: [
        { en: 'Of course. After you.', pt: 'Claro. Pode passar.' },
        { en: "After you — I'm not in a hurry.", pt: 'Pode ir primeiro — não estou com pressa.' }
      ]
    }
  ],

  recycled: ['LEX-p0-thankyou', 'LEX-p0-excuseme', 'LEX-p0-noproblem', 'LEX-rel-noworries', 'LEX-fun-couldyouspell'],

  grammar: {
    id: 'GRM-polite-requests',
    name_pt: 'Could, please e o lugar de cada um',
    noticing: [
      '[[Could you]] hold the door?',
      'Could you say that again, [[please]]?',
      '[[Yes, please]] — that would be great.',
      "[[No, thanks]] — I've had three already."
    ],
    question: 'Nas frases acima, onde a palavra "please" aparece: no começo ou no fim? E o que vem antes do verbo nos dois pedidos?',
    rule_pt: 'Para pedir algo, use "Could you" + verbo na forma base: "Could you help me?". Nunca use "to" depois de could. "Please" vai normalmente no fim da frase, depois de uma vírgula: "Could you repeat that, please?". No começo, "Please" soa aflito ou impaciente. Para aceitar uma oferta, diga "Yes, please"; para recusar, "No, thanks". Trocar os dois — "No, please" — confunde quem ouve. "Can you" também funciona e é mais informal; "Could you" cabe em qualquer situação, e por isso é o que vale automatizar primeiro.',
    practice: [
      { stem: '___ you open the window?', answer: 'Could', alts: ['Can'], pt: 'Você poderia abrir a janela?' },
      { stem: 'Could you repeat that, ___?', answer: 'please', pt: 'Você poderia repetir, por favor?' },
      { stem: '— More coffee? — Yes, ___.', answer: 'please', pt: '— Mais café? — Sim, por favor.' },
      { stem: '— Want a lift? — No, ___.', answer: 'thanks', pt: '— Quer uma carona? — Não, obrigado.' },
      { stem: 'Could you ___ me, please?', answer: 'help', pt: 'Você poderia me ajudar, por favor?' }
    ]
  },

  pronunciation: {
    focus: 'A entonação que separa o pedido da ordem',
    tip_pt: 'Em "Could you…?", a voz sobe no fim. Se descer, o pedido vira ordem, mesmo com todas as palavras certas. Já "Thanks a lot" precisa de energia na primeira sílaba: dito devagar e com voz caindo, vira ironia.',
    minimal_pairs: [
      { a: 'Could you help me? ↗', b: 'Could you help me. ↘', ipa_a: 'pedido', ipa_b: 'soa a cobrança', pt: 'a mesma frase, duas intenções' },
      { a: 'Thanks a LOT ↗', b: 'Thaaanks a lot ↘', ipa_a: 'gratidão', ipa_b: 'ironia', pt: 'a entonação decide' },
      { a: 'Sorry ↗', b: 'Sorry ↘', ipa_a: '"como? não ouvi"', ipa_b: '"desculpa"', pt: 'subindo vira pedido de repetição' }
    ],
    sentence: 'Could you say that again, please? Sorry about that. Thanks a lot!'
  },

  l1: [
    {
      id: 'L1-sorry-excuseme', category: 'pragmatic',
      pt_trigger: 'Com licença, posso passar?', wrong: 'Sorry, can I pass?',
      correct_forms: ['Excuse me, could I get past?', 'Excuse me, may I?'],
      why_pt: 'O português usa "desculpa" e "com licença" quase como sinônimos. Em inglês a divisão é temporal: "Excuse me" ANTES (vou interromper, vou passar), "Sorry" DEPOIS (já pisei no seu pé).',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pol-imsorry']
    },
    {
      id: 'L1-please-front', category: 'word_order',
      pt_trigger: 'Por favor, você pode me ajudar?', wrong: 'Please, you can help me?',
      correct_forms: ['Could you help me, please?', 'Can you help me, please?'],
      why_pt: 'Duas coisas de uma vez: o português põe "por favor" na frente, e forma pergunta sem auxiliar. Em inglês, "please" vai no fim e o auxiliar vem antes do sujeito.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pol-couldyou']
    },
    {
      id: 'L1-de-nada-literal', category: 'collocation',
      pt_trigger: 'De nada.', wrong: 'Of nothing.',
      correct_forms: ["You're welcome.", 'No worries.', 'No problem.', 'Any time.'],
      why_pt: 'Tradução literal de "de nada". A expressão inglesa não tem relação com "nada" — é uma fórmula fixa e precisa ser decorada como bloco.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-pol-yourewelcome']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO serve para recusar uma oferta?', options: ['No, thanks.', "I'm good, thanks.", 'Yes, please.', "I'm fine, thanks."], answer: 'Yes, please.', why: 'Essa aceita a oferta — é exatamente o oposto.' },
    { prompt: 'Qual NÃO se diz antes de interromper alguém?', options: ['Excuse me…', 'Sorry to bother you…', 'Sorry about that.', 'Can I ask you something?'], answer: 'Sorry about that.', why: 'Essa vem depois de um problema que você causou, não antes de interromper.' },
    { prompt: 'Qual NÃO responde a um "thank you"?', options: ["You're welcome.", 'No worries.', 'Any time.', 'Thanks anyway.'], answer: 'Thanks anyway.', why: '"Thanks anyway" é você agradecendo, não respondendo a um agradecimento.' }
  ],

  sorting: {
    title: 'Cada expressão em seu momento',
    bins: [
      { key: 'ask', label: 'Pedir' },
      { key: 'answer', label: 'Aceitar ou recusar' },
      { key: 'sorry', label: 'Desculpar-se ou responder' }
    ],
    tokens: [
      { text: 'Could you hold the door?', bin: 'ask', lexId: 'LEX-pol-couldyou' },
      { text: 'After you.', bin: 'ask', lexId: 'LEX-pol-afteryou' },
      { text: 'Yes, please.', bin: 'answer', lexId: 'LEX-pol-yesplease' },
      { text: 'No, thanks.', bin: 'answer', lexId: 'LEX-pol-nothanks' },
      { text: 'Thanks anyway.', bin: 'answer', lexId: 'LEX-pol-thanksanyway' },
      { text: "I'm sorry.", bin: 'sorry', lexId: 'LEX-pol-imsorry' },
      { text: 'Sorry about that.', bin: 'sorry', lexId: 'LEX-pol-sorryaboutthat' },
      { text: "That's okay.", bin: 'sorry', lexId: 'LEX-pol-thatsokay' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você está com as mãos cheias e precisa que alguém segure a porta.', must_use: 'LEX-pol-couldyou', models: ['Could you hold the door, please?', 'Sorry — could you get the door?'] },
    { scaffold: 'high', situation_pt: 'Alguém oferece ajuda com suas malas e você quer aceitar.', must_use: 'LEX-pol-yesplease', models: ['Yes, please — thank you.', 'Yes, please, that would be great.'] },
    { scaffold: 'mid', situation_pt: 'O garçom oferece sobremesa e você já está satisfeito.', must_use: 'LEX-pol-nothanks', models: ["No, thanks — I'm full.", "No, thanks, just the bill, please."] },
    { scaffold: 'mid', situation_pt: 'Você chegou dez minutos atrasado a uma reunião.', must_use: 'LEX-pol-sorryaboutthat', models: ['Sorry about that — the traffic was terrible.', 'Sorry about that, the bus was late.'] },
    { scaffold: 'low', situation_pt: 'Um colega pede desculpa por ter mandado o arquivo errado. Responda tranquilizando e peça o arquivo certo com educação.', must_use: 'LEX-pol-thatsokay', models: ["That's okay — could you send the right one when you have a minute?", "That's okay, no worries. Could you resend it, please?"] },
    { scaffold: 'low', situation_pt: 'Você procurou um produto na loja, o vendedor procurou junto e não encontrou. Encerre bem.', must_use: 'LEX-pol-thanksanyway', models: ["No problem — thanks anyway.", "Thanks anyway, you've been very helpful."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Sorry about the noise. Could you hold the door? Thanks a lot. Yes, please, that would be great. No, thanks — I've had three already. I'm sorry, I didn't see you there. That's okay, don't worry about it. After you. You're welcome.",
    translation_pt: 'Desculpa pelo barulho. Você poderia segurar a porta? Muito obrigado. Sim, por favor, seria ótimo. Não, obrigado — já tomei três. Desculpa, não te vi aí. Tudo bem, não esquenta. Pode passar. De nada.',
    tips_pt: 'Deixe a voz subir no fim de "Could you hold the door?" e cair em "That\'s okay". São nove frases que você vai usar todo dia — o objetivo é que saiam sem você pensar na gramática.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se num diálogo de vizinhos: você está fazendo barulho, se desculpa, recebe uma oferta de ajuda que aceita, uma oferta de café que recusa, e encerra agradecendo.',
    prompt_en: 'Record a short neighbour conversation: apologize, accept one offer, refuse another, and close warmly.',
    goal: 'Sair da conversa tendo aceitado, recusado e se desculpado sem soar seco.',
    min_length: 45,
    required_items: ['LEX-pol-sorryaboutthat', 'LEX-pol-yesplease', 'LEX-pol-nothanks', 'LEX-pol-thanksalot'],
    model_answers: [
      "Morning! Sorry about the noise — we're moving in today. Oh, do you need a hand? Yes, please, that would be great. Could you hold the door? Thanks. Do you want a coffee after? No, thanks, I've had three already. But thanks a lot — you're very kind."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — How to be polite', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/lower-intermediate',
      level: 'A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Cortesia britânica é o caso extremo do que este módulo ensina: quanto trabalho as palavras fazem quando a entonação não faz.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A1–A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Mostra o mesmo pedido em inglês americano, que é menos indireto que o britânico — útil para calibrar o quanto "could" é neutro, não formal.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English, Lesson 3', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Uma apresentadora só, fala pausada e transcrição exata — as condições que o shadowing exige. Repita os pedidos frase por frase.'
    }
  ]
});
