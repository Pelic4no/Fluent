/* FUN-A1-03 · Yes / No / Maybe: Answering Naturally (A1) */
Content.register({
  id: 'FUN-A1-03',
  minutes: 13, difficulty: 2,

  objectives: [
    { en: 'I can answer yes and no in ways that do not sound abrupt.', pt: 'Consigo responder sim e não sem soar seco.', skill: 'speaking_interaction' },
    { en: 'I can give a vague answer when I am not sure.', pt: 'Consigo dar uma resposta vaga quando não tenho certeza.', skill: 'speaking_interaction' },
    { en: 'I can use short answers instead of repeating the whole question.', pt: 'Consigo usar respostas curtas em vez de repetir a pergunta inteira.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Alguém pergunta "Do you like coffee?". Você responde "Yes". Só isso. Como isso soa em inglês, na sua opinião?',
    prompt_en: 'Someone asks "Do you like coffee?" and you answer just "Yes." How does that sound?'
  },

  audio: {
    accent: 'AmE', wpm: 138,
    lines: [
      { speaker: 'Sam', text: "Do you like spicy food?" },
      { speaker: 'You', text: "Yeah, I do. Actually, the spicier the better.", me: true },
      { speaker: 'Sam', text: "Nice. Have you tried the Thai place on Main?" },
      { speaker: 'You', text: "I haven't, no. Is it good?", me: true },
      { speaker: 'Sam', text: "It's amazing. Do you want to go this week?" },
      { speaker: 'You', text: "I'd love to. Thursday maybe?", me: true },
      { speaker: 'Sam', text: "Thursday might be tricky. Friday?" },
      { speaker: 'You', text: "Friday works. Are you bringing anyone?", me: true },
      { speaker: 'Sam', text: "I might. Do you mind?" },
      { speaker: 'You', text: "Not at all. The more the merrier.", me: true },
      { speaker: 'Sam', text: "Cool. Is seven okay?" },
      { speaker: 'You', text: "Seven's perfect. See you then!", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Why "Yes" Alone Sounds Wrong', coverage: 96,
    body: [
      'A bare "yes" or "no" is grammatically perfect and socially strange. Native speakers almost never answer with one word — and learners who do often come across as cold or uninterested, which is the opposite of what they mean.',
      'The fix is the [[short answer]]: repeat the auxiliary verb from the question. "Do you like it?" → "[[Yes, I do]]." "Have you tried it?" → "[[No, I haven\'t]]." "Are you coming?" → "Yes, I am." The rule is simple: whatever auxiliary starts the question comes back in the answer — do/does, have/has, is/are, can, will. Portuguese does something similar by repeating the main verb ("Gosta?" "Gosto"), so the instinct is already there; it is just a different word that comes back.',
      'Second, English adds something after yes or no. Almost always. A reason, a comment, or a question back: "Yeah, I do — the spicier the better." "I haven\'t, no. Is it good?" That extra piece is what turns an answer into a conversation.',
      'Third, the middle ground. English has a rich set of maybes, and using them is not weakness — it is honesty. "[[I might]]", "[[maybe]]", "[[probably]]", "[[it depends]]", "[[I\'m not sure]]". For invitations there is a gentler set: "[[Thursday might be tricky]]" is a soft no that leaves the friendship intact.',
      'Fourth, the enthusiastic yes. "[[I\'d love to]]" is the standard warm acceptance, and it is much stronger than "yes". For agreement there is also "[[definitely]]", "[[absolutely]]", "[[for sure]]" — all common, all safe.',
      'One trap worth flagging. "[[Do you mind?]]" is answered backwards from what feels natural. If you are happy about it, the answer is "[[Not at all]]" or "No, go ahead" — because you are saying you do NOT mind. Answering "yes" means you object. Almost every learner gets this wrong once.'
    ],
    glossary: [
      { word: 'come across as', en: 'give the impression of being', pt: 'passar a impressão de' },
      { word: 'tricky', en: 'difficult, awkward to arrange', pt: 'complicado, difícil' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does a bare "yes" sound wrong?',
      options: [
        { text: 'It is socially cold, even though it is grammatically correct.', correct: true },
        { text: 'It is grammatically incorrect.', correct: false },
        { text: 'It is too formal for conversation.', correct: false }
      ], answer: 'It is socially cold.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What comes back in a short answer?',
      options: [
        { text: 'The auxiliary verb from the question.', correct: true },
        { text: 'The main verb from the question.', correct: false },
        { text: 'The subject only.', correct: false }
      ], answer: 'The auxiliary verb.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How do you answer "Do you mind?" if you are happy about it?',
      options: [
        { text: 'Not at all.', correct: true },
        { text: 'Yes, of course.', correct: false },
        { text: 'Yes, please.', correct: false }
      ], answer: 'Not at all.', evidence: 'you are saying you do NOT mind'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "Thursday might be tricky" function as?',
      options: [
        { text: 'A soft no.', correct: true },
        { text: 'An enthusiastic yes.', correct: false },
        { text: 'A request for more information.', correct: false }
      ], answer: 'A soft no.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say Portuguese speakers already have the instinct for short answers?',
      options: [
        { text: 'Because Portuguese repeats the main verb ("Gosta?" "Gosto").', correct: true },
        { text: 'Because Portuguese has the same auxiliaries.', correct: false },
        { text: 'Because Portuguese never uses one-word answers.', correct: false }
      ], answer: 'Portuguese repeats the main verb.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer treats vague answers as a weakness to be avoided.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'using them is not weakness — it is honesty'
    }
  ],

  items: [
    {
      id: 'LEX-fun3-yesido', form: 'Yes, I do / No, I don\'t', type: 'grammar_pattern', ipa: '/ˌjes aɪ ˈduː/',
      meaning_en: 'Short answer repeating the auxiliary.',
      meaning_pt: 'Sim (gosto) / Não (gosto)', register: 'neutral', freq: 'high', functions: ['answering'],
      pattern: 'Yes/No + sujeito + [AUXILIAR DA PERGUNTA]',
      usage_note: 'O auxiliar volta: Do you…? → I do. Have you…? → I have. Are you…? → I am. Can you…? → I can.',
      examples: [
        { en: '— Do you like it? — Yes, I do.', pt: '— Você gosta? — Gosto, sim.' },
        { en: "— Have you tried it? — No, I haven't.", pt: '— Você já provou? — Não, não provei.' }
      ]
    },
    {
      id: 'LEX-fun3-idloveto', form: "I'd love to", type: 'chunk', ipa: '/aɪd ˈlʌv tuː/',
      meaning_en: 'Warm, enthusiastic acceptance.',
      meaning_pt: 'Adoraria. / Eu adoraria!', register: 'neutral', freq: 'high', functions: ['accepting'],
      usage_note: 'A aceitação calorosa padrão, bem mais forte que "yes". O "to" fica solto no fim — o verbo fica subentendido.',
      examples: [
        { en: "— Do you want to go? — I'd love to.", pt: '— Quer ir? — Adoraria.' },
        { en: "I'd love to, but I'm busy Thursday.", pt: 'Eu adoraria, mas estou ocupado quinta.' }
      ]
    },
    {
      id: 'LEX-fun3-imight', form: 'I might', type: 'chunk', ipa: '/aɪ ˈmaɪt/',
      meaning_en: 'Possibly — a genuine maybe.',
      meaning_pt: 'Talvez. / Pode ser.', register: 'informal', freq: 'high', functions: ['hedging'],
      usage_note: 'Depois de "might" vem o verbo base, sem "to". Sozinho, "I might" já é resposta completa.',
      examples: [
        { en: '— Are you bringing anyone? — I might.', pt: '— Vai trazer alguém? — Talvez.' },
        { en: 'I might go, I\'m not sure yet.', pt: 'Talvez eu vá, ainda não tenho certeza.' }
      ]
    },
    {
      id: 'LEX-fun3-mightbetricky', form: '… might be tricky', type: 'chunk', ipa: '/maɪt biː ˈtrɪki/',
      meaning_en: 'Soft refusal — that is difficult for me.',
      meaning_pt: 'pode ser complicado', register: 'informal', freq: 'high', functions: ['refusing'],
      usage_note: 'Recusa suave que não fecha a porta. Muito melhor que "I can\'t", porque convida a propor outra opção.',
      examples: [
        { en: 'Thursday might be tricky. Friday?', pt: 'Quinta pode ser complicado. Sexta?' },
        { en: 'That might be tricky for me, honestly.', pt: 'Isso pode ser complicado para mim, sinceramente.' }
      ]
    },
    {
      id: 'LEX-fun3-notatall', form: 'Not at all', type: 'chunk', ipa: '/ˌnɒt ət ˈɔːl/',
      meaning_en: 'No problem — used to answer "Do you mind?"',
      meaning_pt: 'De jeito nenhum. / Imagina!', register: 'neutral', freq: 'high', functions: ['answering'],
      usage_note: '⚠️ Resposta invertida: significa "não me incomodo", ou seja, SIM pode. Responder "yes" a "Do you mind?" significa que você objeta.',
      examples: [
        { en: '— Do you mind? — Not at all.', pt: '— Você se importa? — Imagina!' },
        { en: '— Do you mind if I sit here? — Not at all, go ahead.', pt: '— Se importa se eu sentar aqui? — Imagina, fique à vontade.' }
      ]
    },
    {
      id: 'LEX-fun3-doyoumind', form: 'Do you mind?', type: 'chunk', ipa: '/dʒə ˈmaɪnd/',
      meaning_en: 'Ask permission — "is it a problem for you?"',
      meaning_pt: 'Você se importa?', register: 'neutral', freq: 'high', functions: ['asking_permission'],
      usage_note: 'A pergunta com lógica invertida. "No" libera, "yes" recusa. Por isso as respostas mais seguras são "Not at all" e "Go ahead".',
      examples: [
        { en: 'Do you mind if I bring a friend?', pt: 'Se importa se eu levar um amigo?' },
        { en: '— I might bring someone. Do you mind? — Not at all.', pt: '— Talvez eu leve alguém. Se importa? — Imagina.' }
      ]
    },
    {
      id: 'LEX-fun3-definitely', form: 'Definitely / Absolutely / For sure', type: 'chunk', ipa: '/ˈdefɪnətli/',
      meaning_en: 'Strong agreement.',
      meaning_pt: 'Com certeza! / Claro!', register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Resposta completa sozinha. ⚠️ "Definitely" tem quatro sílabas e o "-nite-" é /nət/, não "naite": /ˈdefɪnətli/.',
      examples: [
        { en: '— Want the recipe? — Definitely.', pt: '— Quer a receita? — Com certeza.' },
        { en: 'Absolutely, count me in.', pt: 'Com certeza, pode contar comigo.' }
      ]
    },
    {
      id: 'LEX-fun3-imnotsure', form: "I'm not sure", type: 'chunk', ipa: '/aɪm ˌnɒt ˈʃʊə/',
      meaning_en: 'Honest uncertainty.',
      meaning_pt: 'Não tenho certeza.', register: 'neutral', freq: 'high', functions: ['hedging'],
      usage_note: 'Melhor que ficar em silêncio ou inventar. Combina bem com um complemento: "I\'m not sure yet", "I\'m not sure, let me check".',
      examples: [
        { en: "I'm not sure yet — can I let you know tomorrow?", pt: 'Ainda não tenho certeza — posso te avisar amanhã?' },
        { en: "I'm not sure, honestly.", pt: 'Não tenho certeza, sinceramente.' }
      ]
    },
    {
      id: 'LEX-fun3-worksforme', form: '… works / … works for me', type: 'chunk', ipa: '/ˈwɜːks fə miː/',
      meaning_en: 'That option is fine for me.',
      meaning_pt: 'Funciona (para mim). / Por mim, tudo bem.', register: 'informal', freq: 'high', functions: ['agreeing'],
      usage_note: 'Aceitação prática e neutra, sobretudo para horário e data. "Friday works" já é frase completa.',
      examples: [
        { en: 'Friday works.', pt: 'Sexta funciona.' },
        { en: 'Seven works for me.', pt: 'Sete horas funciona para mim.' }
      ]
    },
    {
      id: 'LEX-fun3-themoremerrier', form: 'The more the merrier', type: 'chunk', ipa: '/ðə ˈmɔː ðə ˈmeriə/',
      meaning_en: 'More people are welcome.',
      meaning_pt: 'Quanto mais, melhor!', register: 'informal', freq: 'medium', functions: ['accepting'],
      usage_note: 'Expressão fixa e calorosa, usada quando alguém pergunta se pode levar mais gente. Não se altera nem se traduz literalmente.',
      examples: [
        { en: '— Can I bring a friend? — Sure, the more the merrier.', pt: '— Posso levar um amigo? — Claro, quanto mais melhor.' },
        { en: 'Bring whoever you want — the more the merrier.', pt: 'Traga quem quiser — quanto mais, melhor.' }
      ]
    }
  ],

  recycled: ['LEX-p0-alittle', 'LEX-day3r-itdepends', 'LEX-rel3-idlovetobut', 'LEX-rel3-raincheck', 'LEX-rel3-workforme', 'LEX-day5-imfree', 'LEX-p0-noproblem'],

  grammar: {
    id: 'GRM-short-answers',
    name_pt: 'Short answers: o auxiliar da pergunta volta na resposta',
    noticing: [
      "— Do you like it? — Yes, I [[do]].",
      "— Have you tried it? — No, I [[haven't]].",
      "— Are you coming? — Yes, I [[am]].",
      "— Can you drive? — No, I [[can't]]."
    ],
    question: 'A palavra que volta na resposta muda em cada caso. De onde ela vem?',
    rule_pt: 'A resposta curta devolve o **auxiliar da pergunta**, nunca o verbo principal. Do/does → do/does. Have/has → have/has. Is/are → am/is/are. Can → can. Will → will. Então "Do you like coffee?" pede "Yes, I do", nunca "Yes, I like". O erro clássico do brasileiro é justamente repetir o verbo principal, porque é isso que o português faz ("Gosta?" "Gosto"). Detalhe importante: na resposta afirmativa não se contrai o auxiliar final — é "Yes, I am", nunca "Yes, I\'m". Na negativa, contrai normalmente: "No, I\'m not".',
    practice: [
      { stem: "— Do you like it? — Yes, I ___.", answer: 'do', pt: 'Gosto, sim.' },
      { stem: "— Have you tried it? — No, I ___.", answer: "haven't", pt: 'Não, não provei.' },
      { stem: "— Are you coming? — Yes, I ___.", answer: 'am', pt: 'Sim, estou indo.' },
      { stem: "— Can you swim? — No, I ___.", answer: "can't", pt: 'Não, não sei nadar.' }
    ]
  },

  pronunciation: {
    focus: 'Entonação: a mesma palavra pode ser entusiasmo ou recusa',
    tip_pt: 'Neste módulo a melodia carrega mais informação que as palavras. "Yeah" com voz SUBINDO e alongada é entusiasmo; "yeah" curto e descendo é aceitação morna, quase indiferença. "Maybe" dito rápido é possibilidade real; "maaaybe" alongado costuma ser um não educado. E "definitely" precisa das quatro sílabas com força na primeira: DEF-i-nit-ly, /ˈdefɪnətli/ — brasileiros tendem a dizer "defi-NAIT-ly", que soa imediatamente estrangeiro.',
    minimal_pairs: [
      { a: 'Yeah! ↗ (entusiasmo)', b: 'Yeah. ↘ (morno)', ipa_a: 'longo, subindo', ipa_b: 'curto, descendo', pt: 'a entonação decide' },
      { a: 'Maybe (rápido)', b: 'Maaaybe (alongado)', ipa_a: 'possibilidade real', ipa_b: 'não educado', pt: 'duração muda o sentido' },
      { a: 'definitely', b: 'defi-NAIT-ly', ipa_a: '/ˈdefɪnətli/', ipa_b: '/defɪˈnaɪtli/', pt: 'tônica na 1ª sílaba' },
      { a: "I'd love to", b: 'I would love to', ipa_a: '/aɪd ˈlʌv tuː/', ipa_b: '/aɪ wʊd ˈlʌv tuː/', pt: 'real × livro' }
    ],
    sentence: "Yeah, I do — I'd love to. Thursday might be tricky, but Friday works. Do you mind? Not at all."
  },

  l1: [
    {
      id: 'L1-answers-repeat-main-verb', category: 'grammatical',
      pt_trigger: '— Você gosta? — Gosto.', wrong: '— Do you like it? — Yes, I like. · Yes, I like it very much (como resposta curta)',
      correct_forms: ['— Do you like it? — Yes, I do.'],
      why_pt: 'O português repete o verbo principal; o inglês repete o auxiliar. "Yes, I like" soa incompleto porque em inglês "like" exige objeto — e a resposta curta nem deveria trazer o verbo principal.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-fun3-yesido']
    },
    {
      id: 'L1-answers-doyoumind', category: 'pragmatic',
      pt_trigger: '— Do you mind if I bring a friend? — (querendo dizer "claro que pode")', wrong: 'Yes! Yes, of course!',
      correct_forms: ['Not at all.', 'No, go ahead.', 'Of course not!'],
      why_pt: '"Do you mind?" pergunta se INCOMODA. Responder "yes" significa que sim, incomoda — o oposto da intenção. Erro que praticamente todo aprendiz comete uma vez.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-fun3-doyoumind', 'LEX-fun3-notatall']
    },
    {
      id: 'L1-answers-bare-yes', category: 'pragmatic',
      pt_trigger: 'Responder perguntas com uma palavra só.', wrong: '— Do you like spicy food? — Yes. — Have you been there? — No.',
      correct_forms: ["Yeah, I do — the spicier the better.", "I haven't, no. Is it good?"],
      why_pt: 'Não é erro gramatical, é distância social. Em inglês espera-se acrescentar razão, comentário ou pergunta de volta. Sem isso, o interlocutor conclui que você não quer conversar.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-fun3-yesido']
    }
  ],

  odd_one_out: [
    { prompt: '— Do you mind if I open the window? Você não se importa. Como responde?', options: ['Not at all', 'Yes, of course', 'Yes, please', 'Yes, definitely'], answer: 'Not at all', why: '"Mind" é incomodar. "No/Not at all" libera; "yes" recusa.' },
    { prompt: 'Qual é a resposta curta correta para "Have you tried it?"', options: ["No, I haven't", 'No, I don\'t', 'No, I didn\'t try', 'No, I not'], answer: "No, I haven't", why: 'O auxiliar da pergunta é "have", então é ele que volta.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém pergunta "Do you like spicy food?". Responda que sim, com short answer e um complemento.', must_use: 'LEX-fun3-yesido', models: ['Yeah, I do — the spicier the better.', 'Yes, I do! I love it.'] },
    { scaffold: 'high', situation_pt: 'Você foi convidado para jantar e quer muito ir. Aceite calorosamente.', must_use: 'LEX-fun3-idloveto', models: ["I'd love to!", "I'd love to. What time?"] },
    { scaffold: 'mid', situation_pt: 'Quinta não dá para você, mas você não quer recusar o convite. Suavize e proponha outro dia.', must_use: 'LEX-fun3-mightbetricky', models: ['Thursday might be tricky — could we do Friday?', 'Thursday might be tricky for me. Friday works, though.'] },
    { scaffold: 'mid', situation_pt: 'Um amigo pergunta se pode levar mais uma pessoa. Responda que não tem problema nenhum.', must_use: 'LEX-fun3-notatall', models: ['Not at all — the more the merrier.', 'Not at all, bring whoever you want.'] },
    { scaffold: 'low', situation_pt: 'Escreva um diálogo curto que use: uma short answer, uma recusa suave, uma resposta vaga e um "Do you mind?" respondido corretamente.', must_use: 'LEX-fun3-imight', models: ["— Do you like Thai food? — Yeah, I do. Have you been to the place on Main? — I haven't, no. Want to go Thursday? — Thursday might be tricky. Friday? — Friday works. I might bring my sister — do you mind? — Not at all, the more the merrier!", "— Are you coming on Saturday? — I'm not sure yet, I might. — No pressure. Do you mind if I invite Ana? — Not at all. — Cool. Is seven okay? — Seven works for me."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Yeah, I do. Actually, the spicier the better. I haven't, no. Is it good? I'd love to. Thursday maybe? Friday works. I might. Not at all — the more the merrier. Seven's perfect. See you then!",
    translation_pt: 'Sim, gosto. Na verdade, quanto mais apimentado melhor. Não, ainda não. É bom? Eu adoraria. Quinta, talvez? Sexta funciona. Talvez. Imagina — quanto mais, melhor. Sete está perfeito. Até lá!',
    tips_pt: 'Repare que nenhuma resposta é uma palavra só. Todas trazem short answer mais alguma coisa. Repita mantendo esse ritmo de duas partes — é ele que faz a conversa fluir.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva um diálogo de 90 palavras em que um amigo te convida para sair. Você deve: responder uma pergunta com short answer, recusar suavemente uma data, propor outra, dar uma resposta vaga sobre levar alguém, e responder corretamente a um "Do you mind?".',
    prompt_en: 'Write a 90-word dialogue accepting an invitation, with short answers, a soft refusal and a "Do you mind?" exchange.',
    goal: 'Um convite negociado sem soar seco nem evasivo.',
    min_length: 90,
    required_items: ['LEX-fun3-yesido', 'LEX-fun3-mightbetricky', 'LEX-fun3-notatall'],
    model_answers: [
      "— Do you like Thai food? — Yeah, I do. Actually, the spicier the better. — Have you tried the place on Main Street? — I haven't, no. Is it good? — It's amazing. Want to go this week? — I'd love to. Thursday maybe? — Thursday might be tricky for me. Friday? — Friday works. Are you bringing anyone? — I might, I'm not sure yet. Do you mind? — Not at all, the more the merrier. — Cool. Is seven okay? — Seven's perfect. See you then!",
      "— Are you free on Saturday? — I am, yes. What's the plan? — Dinner at my place. — I'd love to. Can I bring something? — Do you mind bringing dessert? — Not at all. Should I bring my flatmate too? — Definitely, the more the merrier. — Is eight okay? — Eight might be tricky, I finish work at half past seven. Half past eight? — Works for me."
    ]
  },

  resources: [
    {
      title: 'BBC — The English We Speak', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores respondem um ao outro o tempo todo, com short answers naturais e reações. É este módulo em uso real, com transcrição para conferir.'
    },
    {
      title: 'VOA — Everyday Grammar', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/4456',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Cobre auxiliares e respostas curtas com muitos exemplos falados — exatamente a gramática deste módulo, em inglês americano.'
    },
    {
      title: 'Friends — perguntas e respostas rápidas entre amigos', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Friends',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Densidade altíssima de short answers e reações curtas por minuto. Conte quantos "Yeah, I do" e "No, I didn\'t" você reconhece num só episódio.'
    },
    {
      title: 'BBC — The English We Speak (mesmo episódio, para repetir)', provider: 'bbc_le', media: 'audio', role: 'shadowing',
      url: 'https://www.bbc.co.uk/learningenglish/features/the-english-we-speak',
      level: 'A2–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Áudio limpo e transcrição exata. Repita focando na ENTONAÇÃO das respostas — é ela que separa entusiasmo de recusa educada.'
    }
  ]
});
