/* DAY-A2-01 · Describing Your Week in Detail (A2) — trilha central, cotidiano
   Continuação direta de DAY-A1-06: o mesmo assunto, agora com sequência,
   duração e reação em vez de frases soltas. */
Content.register({
  id: 'DAY-A2-01',
  minutes: 15, difficulty: 3,

  objectives: [
    { en: 'I can tell what I did in a sequence, not as separate sentences.', pt: 'Consigo contar o que fiz numa sequência, não em frases soltas.', skill: 'speaking_production' },
    { en: 'I can say how long something took and how often it happened.', pt: 'Consigo dizer quanto tempo algo levou e com que frequência aconteceu.', skill: 'speaking_production' },
    { en: 'I can react to someone else\'s week so the conversation continues.', pt: 'Consigo reagir à semana da outra pessoa para a conversa continuar.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Quando alguém pergunta como foi sua semana, quanto você costuma contar?',
    prompt_en: 'When someone asks about your week, how much do you usually say?',
    options: ['Uma palavra', 'Uma frase', 'Umas três frases', 'Depende do dia']
  },

  audio: {
    accent: 'BrE', wpm: 130,
    lines: [
      { speaker: 'Friend', text: 'Haven\'t seen you in ages. How\'s your week been?' },
      { speaker: 'You', text: 'Pretty full, actually. It started badly and got better.', me: true },
      { speaker: 'Friend', text: 'Go on.' },
      { speaker: 'You', text: 'On Monday the server went down, so I spent the whole day fixing it. Took about six hours.', me: true },
      { speaker: 'Friend', text: 'Six hours! On a Monday.' },
      { speaker: 'You', text: 'I know. Then on Wednesday we finally launched the new page, which went really well.', me: true },
      { speaker: 'Friend', text: 'Oh nice, that\'s the one you\'d been working on for months?' },
      { speaker: 'You', text: 'That\'s the one. After that the week was much calmer.', me: true },
      { speaker: 'Friend', text: 'Sounds like a rollercoaster.' },
      { speaker: 'You', text: 'A bit. How about yours? Any better?', me: true },
      { speaker: 'Friend', text: 'Quiet, mostly. I barely left the house.' },
      { speaker: 'You', text: 'Honestly, that sounds lovely right now.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'From four sentences to a story', coverage: 96,
    body: [
      'At A1 you learned to answer "How was your weekend?" with a couple of sentences. That gets you through Monday morning. But it does not yet sound like someone telling you about their life — it sounds like a list.',
      'What turns a list into a story is three things, and none of them is more vocabulary.',
      'The first is sequence. English narratives run on a small set of connectors that place events in time: [[on Monday]], [[then]], [[after that]], [[by Friday]], [[in the end]]. Without them each sentence starts from zero. With them, the listener knows where they are.',
      'The second is duration. "[[It took about six hours]]" tells the listener the scale of the thing, which is what makes them react. Compare "I fixed the server" with "I spent the whole day fixing the server" — same fact, completely different response. English marks this with [[spend + time + -ing]] and with "take", and both are worth automating.',
      'The third is shape. A week is not a list of equal events; it has a direction. "[[It started badly and got better]]" gives the whole thing an arc in seven words, and everything after that is detail hanging off it. Native speakers do this almost without noticing, and it is the single biggest difference between an A1 answer and an A2 one.',
      'Then there is what the other person does. A good listener does not wait silently: they say "[[Go on]]", or repeat the surprising bit back at you — "Six hours!" — which is an invitation to continue rather than a question. Learning to give those signals is what stops you being the person who only answers.',
      'And the return. "[[How about yours?]]" hands the conversation back. Without it, you have delivered a monologue and the exchange {{stalls}}, however good your story was.'
    ],
    glossary: [
      { word: 'stalls', en: 'stops moving forward', pt: 'trava, empaca' }
    ],
    translation_pt: 'No A1 você aprendeu a responder "How was your weekend?" com duas frases. Isso te salva na manhã de segunda. Mas ainda não soa como alguém te contando da vida — soa como uma lista. O que transforma uma lista numa história são três coisas, e nenhuma delas é mais vocabulário. A primeira é sequência. Narrativas em inglês rodam sobre um conjunto pequeno de conectores que situam os eventos no tempo: on Monday, then, after that, by Friday, in the end. Sem eles, cada frase começa do zero. Com eles, o ouvinte sabe onde está. A segunda é duração. "It took about six hours" diz ao ouvinte a escala da coisa, e é isso que o faz reagir. Compare "I fixed the server" com "I spent the whole day fixing the server" — mesmo fato, resposta completamente diferente. O inglês marca isso com "spend + tempo + -ing" e com "take", e vale automatizar os dois. A terceira é forma. Uma semana não é uma lista de eventos iguais; ela tem uma direção. "It started badly and got better" dá um arco à coisa inteira em sete palavras, e tudo depois disso é detalhe pendurado nele. Falantes nativos fazem isso quase sem notar, e é a maior diferença entre uma resposta A1 e uma A2. Depois tem o que a outra pessoa faz. Um bom ouvinte não espera em silêncio: ele diz "Go on", ou repete de volta a parte surpreendente — "Six hours!" — o que é um convite para continuar, não uma pergunta. Aprender a dar esses sinais é o que impede você de ser a pessoa que só responde. E a devolução. "How about yours?" entrega a conversa de volta. Sem isso, você fez um monólogo e a troca trava, por melhor que fosse a sua história.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What turns a list of events into a story?',
      options: [
        { text: 'More vocabulary.', correct: false },
        { text: 'Sequence, duration and an overall shape.', correct: true, feedback: 'Isso: e o texto diz explicitamente que nenhuma delas é vocabulário.' },
        { text: 'Speaking faster.', correct: false }
      ], answer: 'Sequence, duration and an overall shape.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does adding duration achieve?',
      options: [
        { text: 'It tells the listener the scale, which makes them react.', correct: true },
        { text: 'It makes the sentence grammatically correct.', correct: false },
        { text: 'It makes the story shorter.', correct: false }
      ], answer: 'It tells the listener the scale, which makes them react.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is "Six hours!" doing when the listener says it?',
      options: [
        { text: 'Inviting you to continue.', correct: true },
        { text: 'Asking a real question.', correct: false },
        { text: 'Correcting your grammar.', correct: false }
      ], answer: 'Inviting you to continue.', evidence: 'an invitation to continue rather than a question'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say a week has "a direction"?',
      options: [
        { text: 'Because events are not all equal — the arc organises the detail.', correct: true },
        { text: 'Because weeks always improve.', correct: false },
        { text: 'Because English requires chronological order.', correct: false }
      ], answer: 'Because events are not all equal — the arc organises the detail.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says a good story is enough on its own, even without handing the conversation back.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'the exchange stalls, however good your story was'
    }
  ],

  items: [
    {
      id: 'LEX-day7-howsyourweekbeen', form: "How's your week been?", type: 'chunk',
      ipa: '/ˈhaʊz jɔː ˈwiːk biːn/',
      meaning_en: 'Ask about someone\'s week so far.', meaning_pt: 'Como foi sua semana?',
      register: 'informal', freq: 'high', functions: ['opening_conversation'],
      usage_note: 'Present perfect porque a semana ainda não acabou. Se já acabou, "How was your week?". A diferença é sutil e nativa.',
      common_errors: ['How is your week?', 'How was your week been?'],
      examples: [
        { en: "Haven't seen you in ages. How's your week been?", pt: 'Faz tempo que não te vejo. Como foi sua semana?' },
        { en: "How's your week been so far?", pt: 'Como foi sua semana até agora?' }
      ],
      cloze: 'How\'s your week been'
    },
    {
      id: 'LEX-day7-itstartedbadly', form: 'It started badly and got better', type: 'chunk',
      ipa: '/ɪt ˈstɑːtɪd ˈbædli ənd ɡɒt ˈbetə/',
      meaning_en: 'Give the shape of a period in one sentence.', meaning_pt: 'Começou mal e melhorou.',
      register: 'informal', freq: 'mid', functions: ['narrating'],
      usage_note: 'O arco da história em sete palavras. Depois dele, tudo o que você contar é detalhe organizado. Padrão produtivo: "It started X and got Y."',
      common_errors: ['It started bad', 'It began badly and stayed better'],
      examples: [
        { en: 'Pretty full, actually. It started badly and got better.', pt: 'Bem cheia, na verdade. Começou mal e melhorou.' },
        { en: 'It started well and got worse, honestly.', pt: 'Começou bem e piorou, sinceramente.' }
      ],
      cloze: 'started badly and got better'
    },
    {
      id: 'LEX-day7-onmonday', form: 'On Monday', type: 'chunk', pattern: 'On + [DIA] + , …',
      ipa: '/ɒn ˈmʌndeɪ/',
      meaning_en: 'Place an event on a specific day.', meaning_pt: 'Na segunda…',
      register: 'neutral', freq: 'high', functions: ['narrating'],
      usage_note: 'Abrir a frase com o dia organiza a narrativa e é muito mais natural que empilhar o dia no fim. Dias levam "on", sempre.',
      common_errors: ['In Monday', 'At Monday'],
      examples: [
        { en: 'On Monday the server went down.', pt: 'Na segunda o servidor caiu.' },
        { en: 'On Friday I finally finished it.', pt: 'Na sexta eu finalmente terminei.' }
      ]
    },
    {
      id: 'LEX-day7-afterthat', form: 'After that', type: 'discourse_marker', ipa: '/ˈɑːftə ðæt/',
      meaning_en: 'Move the story to the next stage.', meaning_pt: 'Depois disso…',
      register: 'informal', freq: 'high', functions: ['organising_talk'],
      usage_note: 'Conector de sequência mais forte que "then", porque marca uma virada. Família: then, after that, by Friday, in the end.',
      common_errors: ['After this (menos natural em narrativa)', 'After of that'],
      examples: [
        { en: 'After that the week was much calmer.', pt: 'Depois disso a semana ficou bem mais calma.' },
        { en: 'After that, everything went smoothly.', pt: 'Depois disso, tudo correu bem.' }
      ]
    },
    {
      id: 'LEX-day7-ispentthewholeday', form: 'I spent the whole day', type: 'chunk',
      pattern: 'I spent + [TEMPO] + [VERBO-ing]',
      ipa: '/aɪ ˈspent ðə ˈhəʊl ˈdeɪ/',
      meaning_en: 'Say how long an activity occupied.', meaning_pt: 'Passei o dia inteiro…',
      register: 'informal', freq: 'high', functions: ['narrating'],
      usage_note: 'Depois de "spend + tempo" vem verbo em -ing, sem "to": "I spent the day fixing it", nunca "to fix it". Comunica escala e por isso gera reação.',
      common_errors: ['I spent the whole day to fix it', 'I passed the whole day'],
      examples: [
        { en: 'I spent the whole day fixing it.', pt: 'Passei o dia inteiro consertando.' },
        { en: 'She spent two hours writing that email.', pt: 'Ela passou duas horas escrevendo aquele e-mail.' }
      ],
      cloze: 'spent the whole day'
    },
    {
      id: 'LEX-day7-ittookabout', form: 'It took about', type: 'chunk', pattern: 'It took about + [TEMPO]',
      ipa: '/ɪt ˈtʊk əˈbaʊt/',
      meaning_en: 'Say approximately how long something needed.', meaning_pt: 'Levou mais ou menos…',
      register: 'informal', freq: 'high', functions: ['narrating'],
      usage_note: 'O "It" é obrigatório — sujeito vazio. "Took about six hours" sem o "It" é o erro brasileiro clássico, herdado da omissão de sujeito.',
      common_errors: ['Took about six hours', 'It took around of six hours'],
      examples: [
        { en: 'Took about six hours.', pt: 'Levou umas seis horas.' },
        { en: 'It took about twenty minutes to get there.', pt: 'Levou uns vinte minutos para chegar lá.' }
      ],
      cloze: 'It took about'
    },
    {
      id: 'LEX-day7-whichwentreallywell', form: 'which went really well', type: 'chunk',
      ipa: '/wɪtʃ ˈwent ˈrɪəli ˈwel/',
      meaning_en: 'Add an evaluation to something you just mentioned.', meaning_pt: 'o que correu muito bem',
      register: 'informal', freq: 'mid', functions: ['narrating'],
      usage_note: 'A oração com "which" gruda uma avaliação no fato sem começar frase nova — é o que faz a narrativa fluir em vez de picotar. Oposto: "which was a disaster".',
      common_errors: ['that went really well (em oração explicativa)', 'what went really well'],
      examples: [
        { en: 'We finally launched the new page, which went really well.', pt: 'A gente finalmente lançou a página nova, o que correu muito bem.' },
        { en: 'I called him back, which helped a lot.', pt: 'Liguei de volta para ele, o que ajudou muito.' }
      ],
      cloze: 'which went really well'
    },
    {
      id: 'LEX-day7-goon', form: 'Go on', type: 'chunk', ipa: '/ˈɡəʊ ˈɒn/',
      meaning_en: 'Invite someone to continue their story.', meaning_pt: 'Conta. / Continua.',
      register: 'informal', freq: 'high', functions: ['reacting'],
      usage_note: 'Duas palavras que mantêm o outro falando. Dito com curiosidade, não com impaciência. Alternativas: "And then?", "What happened?".',
      common_errors: ['Continue (soa a ordem)', 'Go ahead (que é permissão, não curiosidade)'],
      examples: [
        { en: 'Go on — what happened next?', pt: 'Conta — o que aconteceu depois?' },
        { en: 'Really? Go on.', pt: 'Sério? Conta.' }
      ]
    },
    {
      id: 'LEX-day7-soundslikea', form: 'Sounds like a', type: 'chunk',
      pattern: 'Sounds like a + [SUBSTANTIVO]',
      ipa: '/ˈsaʊndz laɪk ə/',
      meaning_en: 'React by summing up what you just heard.', meaning_pt: 'Parece um(a)…',
      register: 'informal', freq: 'high', functions: ['reacting'],
      usage_note: 'Sem o sujeito "It" — a redução é o normal na fala. Resume a história do outro numa imagem: "Sounds like a rollercoaster", "Sounds like a nightmare".',
      common_errors: ['It seems a rollercoaster', 'Sounds like rollercoaster (sem artigo)'],
      examples: [
        { en: 'Sounds like a rollercoaster.', pt: 'Parece uma montanha-russa.' },
        { en: 'Sounds like a long week.', pt: 'Parece uma semana longa.' }
      ],
      cloze: 'Sounds like a'
    },
    {
      id: 'LEX-day7-howaboutyours', form: 'How about yours?', type: 'chunk', ipa: '/ˈhaʊ əˈbaʊt ˈjɔːz/',
      meaning_en: 'Hand the same question back to the other person.', meaning_pt: 'E a sua?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: '"Yours" já contém o substantivo — não se diz "How about your week?". Sem essa devolução, a troca vira monólogo e trava.',
      common_errors: ['How about your?', 'And your week was?'],
      examples: [
        { en: 'How about yours? Any better?', pt: 'E a sua? Foi melhor?' },
        { en: 'That was my week. How about yours?', pt: 'Essa foi minha semana. E a sua?' }
      ]
    }
  ],

  recycled: ['LEX-day6-howwasyourweekend', 'LEX-day6-iwentto', 'LEX-day6-andyours', 'LEX-day6-thatsoundsrough', 'LEX-fun5-ohreally'],

  grammar: {
    id: 'GRM-spend-take-duration',
    name_pt: 'spend e take: duas formas de dizer quanto tempo levou',
    noticing: [
      'I [[spent the whole day fixing]] it.',
      'It [[took about six hours]].',
      'She [[spent two hours writing]] that email.',
      'It [[took twenty minutes]] to get there.'
    ],
    question: 'Nas frases com "spend", que forma o verbo seguinte assume? E nas com "take", quem é o sujeito?',
    rule_pt: 'Duas estruturas dizem quanto tempo algo levou, e elas não se misturam. Com "spend", o sujeito é a PESSOA e o verbo seguinte vai em -ing, sem "to": I spent the whole day fixing it. She spent two hours writing. Com "take", o sujeito é o "it" vazio e o verbo vem com "to": It took six hours to fix it. It took twenty minutes to get there. Os erros mais comuns são cruzar as duas — "I spent the day to fix it" ou "It took me fixing" — e omitir o "It" de "It took", porque o português dispensa sujeito. Para frequência, use "how often" e a resposta com "every": every day, every Monday, twice a week.',
    practice: [
      { stem: 'I spent the whole day ___ it. (fix)', answer: 'fixing', pt: 'Passei o dia inteiro consertando.' },
      { stem: '___ took about six hours.', answer: 'It', pt: 'Levou umas seis horas.' },
      { stem: 'It took twenty minutes ___ get there.', answer: 'to', pt: 'Levou vinte minutos para chegar lá.' },
      { stem: 'She spent two hours ___ that email. (write)', answer: 'writing', pt: 'Ela passou duas horas escrevendo aquele e-mail.' },
      { stem: '___ Monday the server went down.', answer: 'On', pt: 'Na segunda o servidor caiu.' }
    ]
  },

  pronunciation: {
    focus: 'A redução dos conectores, que são átonos e quase somem',
    tip_pt: 'Os conectores de narrativa nunca carregam a batida — ela vai no conteúdo. "After that" sai /ˈɑːftəðæt/, comprimido; "It took about" vira /ɪtˈtʊkəbaʊt/, quase uma palavra; e "How about yours" sai /haʊəˈbaʊtjɔːz/. Se você acentuar o conector, a frase soa soletrada e a história perde o ritmo. Reduza sem apagar: o "It" de "It took" tem que continuar audível, por mais curto que fique.',
    minimal_pairs: [
      { a: 'It took about /ɪtˈtʊkəbaʊt/', b: 'Took about ✗', ipa_a: 'com o sujeito vazio', ipa_b: 'sem sujeito', pt: 'reduzir não é apagar' },
      { a: 'after THAT', b: 'AFTER that', ipa_a: 'batida no conteúdo', ipa_b: '✗ soletrado', pt: 'o conector é átono' },
      { a: 'spent /spent/', b: 'spend /spend/', ipa_a: 'passado', ipa_b: 'presente', pt: 'o /t/ final marca o passado' }
    ],
    sentence: 'On Monday it took about six hours, and after that the week got better.'
  },

  l1: [
    {
      id: 'L1-spend-to-infinitive', category: 'tense_aspect',
      pt_trigger: 'Passei o dia inteiro consertando isso.', wrong: 'I spent the whole day to fix it.',
      correct_forms: ['I spent the whole day fixing it.'],
      why_pt: 'O português usa gerúndio ou infinitivo com liberdade aqui. Em inglês, depois de "spend + tempo" o verbo é obrigatoriamente -ing, e o infinitivo com "to" pertence à outra estrutura, a de "take".',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-day7-ispentthewholeday', 'LEX-day7-ittookabout']
    },
    {
      id: 'L1-took-no-subject', category: 'pronoun_drop',
      pt_trigger: 'Levou umas seis horas.', wrong: 'Took about six hours.',
      correct_forms: ['It took about six hours.'],
      why_pt: 'O português dispensa o sujeito, e como "levou" já traz a informação, o brasileiro começa a frase pelo verbo. O inglês exige o "it" vazio na frente, mesmo que ele não signifique nada.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-day7-ittookabout']
    },
    {
      id: 'L1-passar-o-dia', category: 'false_friend',
      pt_trigger: 'Passei o dia trabalhando.', wrong: 'I passed the day working.',
      correct_forms: ['I spent the day working.'],
      why_pt: '"Passar" puxa "pass", que em inglês é atravessar, aprovar ou passar por. Para tempo dedicado a algo, o verbo é "spend" — o mesmo que se usa para dinheiro.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-day7-ispentthewholeday']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é um conector de sequência?', options: ['on Monday', 'after that', 'in the end', 'which went well'], answer: 'which went well', why: 'Essa acrescenta avaliação, não posição no tempo.' },
    { prompt: 'Qual frase está ERRADA?', options: ['I spent the day fixing it.', 'It took six hours to fix it.', 'I spent the day to fix it.', 'It took about an hour.'], answer: 'I spent the day to fix it.', why: 'Depois de "spend + tempo" vem -ing, nunca infinitivo com "to".' },
    { prompt: 'Qual NÃO convida o outro a continuar?', options: ['Go on.', 'Six hours!', 'What happened next?', 'How about yours?'], answer: 'How about yours?', why: 'Essa DEVOLVE a conversa — encerra a sua vez em vez de pedir mais.' }
  ],

  sorting: {
    title: 'Contando ou reagindo?',
    bins: [
      { key: 'tell', label: 'Quem conta' },
      { key: 'react', label: 'Quem escuta' }
    ],
    tokens: [
      { text: 'It started badly and got better.', bin: 'tell', lexId: 'LEX-day7-itstartedbadly' },
      { text: 'On Monday the server went down.', bin: 'tell', lexId: 'LEX-day7-onmonday' },
      { text: 'I spent the whole day fixing it.', bin: 'tell', lexId: 'LEX-day7-ispentthewholeday' },
      { text: 'It took about six hours.', bin: 'tell', lexId: 'LEX-day7-ittookabout' },
      { text: 'After that the week was calmer.', bin: 'tell', lexId: 'LEX-day7-afterthat' },
      { text: 'Go on.', bin: 'react', lexId: 'LEX-day7-goon' },
      { text: 'Sounds like a rollercoaster.', bin: 'react', lexId: 'LEX-day7-soundslikea' },
      { text: 'How about yours?', bin: 'react', lexId: 'LEX-day7-howaboutyours' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um amigo pergunta da sua semana. Dê o arco dela em uma frase.', must_use: 'LEX-day7-itstartedbadly', models: ['It started badly and got better.', 'It started well and got worse, honestly.'] },
    { scaffold: 'high', situation_pt: 'Conte o que aconteceu na segunda e quanto tempo levou.', must_use: 'LEX-day7-ittookabout', models: ['On Monday the server went down. It took about six hours to fix.', 'It took about two hours, so I lost the morning.'] },
    { scaffold: 'mid', situation_pt: 'Diga que você passou o dia inteiro numa tarefa só.', must_use: 'LEX-day7-ispentthewholeday', models: ['I spent the whole day fixing it.', 'I spent the whole day answering emails.'] },
    { scaffold: 'mid', situation_pt: 'Seu amigo contou algo surpreendente e parou. Peça mais.', must_use: 'LEX-day7-goon', models: ['Go on — what happened next?', 'Really? Go on.'] },
    { scaffold: 'low', situation_pt: 'Conte a sua semana real em três frases, com sequência, duração e o arco geral.', must_use: 'LEX-day7-afterthat', models: ['It started badly — on Monday I spent the whole day fixing a problem, and it took about six hours. After that things calmed down, and by Friday I was almost ahead.', 'On Tuesday we launched the new page, which went really well. After that the week was much quieter.'] },
    { scaffold: 'low', situation_pt: 'Depois de contar a sua semana, devolva a pergunta e reaja à resposta dele.', must_use: 'LEX-day7-howaboutyours', models: ['How about yours? — Quiet? Honestly, that sounds lovely right now.', 'Anyway, how about yours? Any better than mine?'] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Pretty full, actually. It started badly and got better. On Monday the server went down, so I spent the whole day fixing it — took about six hours. Then on Wednesday we launched the new page, which went really well. After that the week was much calmer. How about yours?",
    translation_pt: 'Bem cheia, na verdade. Começou mal e melhorou. Na segunda o servidor caiu, então passei o dia inteiro consertando — levou umas seis horas. Aí na quarta a gente lançou a página nova, o que correu muito bem. Depois disso a semana ficou bem mais calma. E a sua?',
    tips_pt: 'Este trecho é a estrutura inteira: arco, sequência, duração, avaliação e devolução. Mantenha os conectores átonos e rápidos — "after that", "took about" — e a batida no conteúdo. É assim que a narrativa soa contada, e não recitada.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se contando a sua semana real em cerca de um minuto: comece pelo arco geral, situe dois ou três eventos com conectores de sequência, diga quanto tempo algo levou, avalie um deles, e devolva a pergunta no fim.',
    prompt_en: 'Record your real week: give the arc, sequence two or three events, add duration, evaluate one, and hand the question back.',
    goal: 'Sair de uma lista de frases e chegar a uma narrativa com começo, meio e devolução.',
    min_length: 60,
    required_items: ['LEX-day7-itstartedbadly', 'LEX-day7-ispentthewholeday', 'LEX-day7-afterthat', 'LEX-day7-howaboutyours'],
    model_answers: [
      "Honestly, it started badly and got better. On Monday I woke up to about forty emails and I spent the whole morning just answering them — it took about three hours before I did anything real. Then on Tuesday the client moved the deadline forward, which was not ideal. But we finished the draft on Wednesday, which went really well, and after that the week was much calmer. By Friday I was almost ahead of schedule, which never happens. How about yours?"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores contam histórias curtas com sequência e reação natural — exatamente a habilidade deste módulo, com transcrição para conferir os conectores.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: spend and take', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Trata as duas estruturas de duração que este módulo ensina, com transcrição — bom reforço para não cruzá-las.'
    },
    {
      title: 'News in Levels — Level 2', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A2', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Notícia é narrativa organizada por sequência e duração. Um locutor, transcrição exata: repita marcando os conectores enquanto fala.'
    }
  ]
});
