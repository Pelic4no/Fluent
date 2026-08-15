/* EMO-A2-02 · Personality Adjectives (A2) — trilha central, emoções
   Pre-requisito indireto de EMO-B1-01 e EMO-B2-03. */
Content.register({
  id: 'EMO-A2-02',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can describe someone\'s personality with more than "good" and "bad".', pt: 'Consigo descrever a personalidade de alguém além de "bom" e "ruim".', skill: 'speaking_production' },
    { en: 'I can soften a negative description so it does not sound like an attack.', pt: 'Consigo suavizar uma descrição negativa para não soar como ataque.', skill: 'speaking_interaction' },
    { en: 'I can talk about myself in a job or social context without sounding arrogant.', pt: 'Consigo falar de mim num contexto social ou de trabalho sem soar arrogante.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Como você descreveria a si mesmo em uma palavra, em inglês?',
    prompt_en: 'One word to describe yourself in English?',
    options: ['Quiet', 'Outgoing', 'Hard-working', 'Não sei a palavra']
  },

  audio: {
    accent: 'AmE', wpm: 125,
    lines: [
      { speaker: 'Friend', text: "So what's your new flatmate like?" },
      { speaker: 'You', text: "Really easy-going. Very laid-back about everything.", me: true },
      { speaker: 'Friend', text: 'That sounds good after the last one.' },
      { speaker: 'You', text: "Honestly, yes. The last one was a bit difficult.", me: true },
      { speaker: 'Friend', text: 'Difficult how?' },
      { speaker: 'You', text: "He wasn't rude exactly — just not very easy to talk to.", me: true },
      { speaker: 'Friend', text: 'Ah, I know the type. And the new one is more sociable?' },
      { speaker: 'You', text: "Much more outgoing, yes. He knows everyone in the building already.", me: true },
      { speaker: 'Friend', text: "And you're the quiet one, as usual." },
      { speaker: 'You', text: "I'm not shy — I'm just quiet. There's a difference!", me: true },
      { speaker: 'Friend', text: 'Fair enough.' },
      { speaker: 'You', text: "He's also really generous. He cooks for everyone.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'How English criticises without criticising', coverage: 96,
    body: [
      'Describing personality is where a learner\'s English suddenly sounds either rich or extremely flat. Most people at A2 have "nice", "good" and "bad", and those three words cover almost nothing that matters about a person.',
      'The positive vocabulary is the easy half. Someone relaxed and hard to annoy is [[easy-going]] or [[laid-back]]. Someone who enjoys people and talks easily is [[outgoing]] or "sociable" — not "extrovert", which exists but sounds clinical. Someone who gives their time and things away is [[generous]]. Someone who works a lot is [[hard-working]], with the hyphen.',
      'The negative half is where the real skill is, because English almost never says the blunt version. Instead of "he is boring", "he is rude", "she is lazy", English reaches for three softening moves.',
      'The first is "[[a bit]]": "He was [[a bit difficult]]." The word does not really reduce the criticism — everyone knows what you mean — but it signals that you are choosing to be gentle, and that signal is the point.',
      'The second is negation of the positive. Rather than saying someone is unfriendly, you say they are "[[not very easy to talk to]]". Rather than saying stupid, "not the sharpest". This is so common that learning to hear it matters as much as producing it: when a British colleague says someone is "not the most organised person", that is not a mild observation.',
      'The third is the explicit denial that raises the softer version: "[[He wasn\'t rude exactly — just...]]". You name the harsh word, reject it, and then give the milder one. It sounds fair-minded, and it lets you say something negative without ever landing the hard label.',
      'One last thing worth knowing about yourself. In English-speaking professional culture, describing yourself as hard-working or organised is completely normal and expected in an interview. But "quiet" and "shy" are not the same claim: [[quiet]] describes a preference, [[shy]] describes {{discomfort}}. Saying you are quiet is neutral; saying you are shy suggests you find people difficult, which is a bigger statement than most learners intend.'
    ],
    glossary: [
      { word: 'discomfort', en: 'a feeling of unease or awkwardness', pt: 'desconforto' }
    ],
    translation_pt: 'Descrever personalidade é onde o inglês de um aprendiz de repente soa rico ou extremamente raso. A maioria das pessoas no A2 tem "nice", "good" e "bad", e essas três palavras não cobrem quase nada do que importa numa pessoa. O vocabulário positivo é a metade fácil. Alguém relaxado e difícil de irritar é "easy-going" ou "laid-back". Alguém que gosta de gente e conversa com facilidade é "outgoing" ou "sociable" — não "extrovert", que existe mas soa clínico. Alguém que dá seu tempo e suas coisas é "generous". Alguém que trabalha muito é "hard-working", com hífen. A metade negativa é onde está a habilidade de verdade, porque o inglês quase nunca diz a versão crua. Em vez de "he is boring", "he is rude", "she is lazy", o inglês recorre a três movimentos de suavização. O primeiro é "a bit": "He was a bit difficult". A palavra não reduz de fato a crítica — todo mundo entende o que você quis dizer — mas sinaliza que você está escolhendo ser gentil, e esse sinal é o ponto. O segundo é negar o positivo. Em vez de dizer que alguém é antipático, você diz que é "not very easy to talk to". Em vez de burro, "not the sharpest". Isso é tão comum que aprender a OUVIR importa tanto quanto produzir: quando um colega britânico diz que alguém "not the most organised person", isso não é uma observação branda. O terceiro é a negação explícita que levanta a versão mais suave: "He wasn\'t rude exactly — just...". Você nomeia a palavra dura, rejeita, e então dá a mais branda. Soa equilibrado, e permite dizer algo negativo sem nunca cravar o rótulo pesado. Uma última coisa que vale saber sobre você mesmo. Na cultura profissional de língua inglesa, descrever-se como esforçado ou organizado é completamente normal e esperado numa entrevista. Mas "quiet" e "shy" não são a mesma afirmação: "quiet" descreve uma preferência, "shy" descreve desconforto. Dizer que você é quiet é neutro; dizer que é shy sugere que você acha as pessoas difíceis, o que é uma afirmação maior do que a maioria dos aprendizes pretende.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say is the real skill in describing personality?',
      options: [
        { text: 'Knowing many positive adjectives.', correct: false },
        { text: 'Softening negative descriptions rather than saying the blunt version.', correct: true, feedback: 'Isso: o inglês quase nunca crava o rótulo duro.' },
        { text: 'Avoiding personality vocabulary altogether.', correct: false }
      ], answer: 'Softening negative descriptions rather than saying the blunt version.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "a bit" actually do in "He was a bit difficult"?',
      options: [
        { text: 'It signals you are choosing to be gentle.', correct: true },
        { text: 'It genuinely reduces the criticism to almost nothing.', correct: false },
        { text: 'It makes the sentence more formal.', correct: false }
      ], answer: 'It signals you are choosing to be gentle.', evidence: 'it signals that you are choosing to be gentle, and that signal is the point'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the difference between "quiet" and "shy"?',
      options: [
        { text: 'Quiet is a preference; shy suggests discomfort.', correct: true },
        { text: 'They mean exactly the same thing.', correct: false },
        { text: 'Quiet is negative; shy is positive.', correct: false }
      ], answer: 'Quiet is a preference; shy suggests discomfort.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say hearing these softeners matters as much as producing them?',
      options: [
        { text: 'Because "not the most organised person" is stronger criticism than it sounds.', correct: true },
        { text: 'Because they are only used in writing.', correct: false },
        { text: 'Because they are grammatically difficult.', correct: false }
      ], answer: 'Because "not the most organised person" is stronger criticism than it sounds.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says calling yourself hard-working in an interview sounds arrogant in English.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'completely normal and expected in an interview'
    }
  ],

  items: [
    {
      id: 'LEX-emo2-easygoing', form: 'easy-going', type: 'single_word', ipa: '/ˌiːzi ˈɡəʊɪŋ/',
      meaning_en: 'Relaxed and not easily annoyed.', meaning_pt: 'tranquilo, de boa',
      register: 'informal', freq: 'high',
      usage_note: 'Com hífen. Descreve temperamento, não preguiça. Sinônimo próximo: "laid-back". Oposto: "uptight".',
      common_errors: ['easy going person (sem hífen antes do substantivo)', 'easy'],
      examples: [
        { en: "He's really easy-going.", pt: 'Ele é bem tranquilo.' },
        { en: "She's easy-going about deadlines.", pt: 'Ela é tranquila com prazos.' }
      ],
      accept: ['easygoing', 'easy going']
    },
    {
      id: 'LEX-emo2-laidback', form: 'laid-back', type: 'single_word', ipa: '/ˌleɪd ˈbæk/',
      meaning_en: 'Calm and unworried about things.', meaning_pt: 'relaxado, sem estresse',
      register: 'informal', freq: 'high',
      usage_note: 'Muito próximo de "easy-going", mas com um toque a mais de despreocupação. Em excesso pode sugerir falta de urgência.',
      common_errors: ['lay-back', 'laid back de menos formal'],
      examples: [
        { en: 'Very laid-back about everything.', pt: 'Muito relaxado com tudo.' },
        { en: "It's a laid-back office.", pt: 'É um escritório tranquilo.' }
      ],
      accept: ['laidback', 'laid back']
    },
    {
      id: 'LEX-emo2-outgoing', form: 'outgoing', type: 'single_word', ipa: '/ˌaʊtˈɡəʊɪŋ/',
      meaning_en: 'Sociable, enjoys meeting and talking to people.', meaning_pt: 'extrovertido, sociável',
      register: 'neutral', freq: 'high',
      usage_note: 'Prefira a "extrovert", que soa clínico. Oposto natural na fala: "quiet", não "introvert".',
      common_errors: ['extrovert na conversa casual', 'expansive'],
      examples: [
        { en: 'Much more outgoing, yes.', pt: 'Bem mais extrovertido, sim.' },
        { en: "She's very outgoing — she knows everyone.", pt: 'Ela é muito extrovertida — conhece todo mundo.' }
      ]
    },
    {
      id: 'LEX-emo2-generous', form: 'generous', type: 'single_word', ipa: '/ˈdʒenərəs/',
      meaning_en: 'Willing to give time, money or help.', meaning_pt: 'generoso',
      register: 'neutral', freq: 'high',
      usage_note: 'Serve para dinheiro, tempo e atenção. Elogio forte e seguro. Note o /dʒ/ inicial, como em "jam", não o "g" do português.',
      common_errors: ['generous pronunciado com "g" duro', 'genereous'],
      examples: [
        { en: "He's also really generous. He cooks for everyone.", pt: 'Ele também é bem generoso. Cozinha para todo mundo.' },
        { en: 'That was very generous of you.', pt: 'Isso foi muito generoso da sua parte.' }
      ]
    },
    {
      id: 'LEX-emo2-hardworking', form: 'hard-working', type: 'single_word', ipa: '/ˌhɑːd ˈwɜːkɪŋ/',
      meaning_en: 'Puts a lot of effort into work.', meaning_pt: 'esforçado, trabalhador',
      register: 'neutral', freq: 'high',
      usage_note: 'Com hífen. É o autoelogio padrão de entrevista em inglês e não soa arrogante. Nada a ver com "hardly working", que significa o oposto.',
      common_errors: ['hard worker como adjetivo', 'hardly working'],
      examples: [
        { en: "She's very hard-working.", pt: 'Ela é muito esforçada.' },
        { en: "I'd say I'm hard-working and organised.", pt: 'Eu diria que sou esforçado e organizado.' }
      ],
      accept: ['hardworking']
    },
    {
      id: 'LEX-emo2-abitdifficult', form: 'a bit difficult', type: 'chunk',
      pattern: 'a bit + [ADJETIVO NEGATIVO]',
      ipa: '/ə ˈbɪt ˈdɪfɪkəlt/',
      meaning_en: 'Softened way to say someone is hard to deal with.', meaning_pt: 'meio complicado',
      register: 'informal', freq: 'high', functions: ['hedging', 'criticising'],
      usage_note: '"A bit" acompanha só adjetivo negativo: a bit difficult, a bit rude, a bit late. Nunca "a bit nice" — para positivo, use "quite" ou "really".',
      common_errors: ['a bit nice', 'a little bit difficult person'],
      examples: [
        { en: 'The last one was a bit difficult.', pt: 'O anterior era meio complicado.' },
        { en: "He was a bit rude, honestly.", pt: 'Ele foi meio grosso, sinceramente.' }
      ],
      cloze: 'a bit difficult'
    },
    {
      id: 'LEX-emo2-notveryeasytotalkto', form: 'not very easy to talk to', type: 'chunk',
      ipa: '/nɒt ˈveri ˈiːzi tə ˈtɔːk tuː/',
      meaning_en: 'Say someone is unfriendly, by negating the positive.', meaning_pt: 'não muito fácil de conversar',
      register: 'informal', freq: 'high', functions: ['hedging', 'criticising'],
      usage_note: 'Padrão produtivo: negar o positivo em vez de afirmar o negativo. "Not very organised", "not the friendliest". Soa diplomático mas a crítica chega inteira.',
      common_errors: ['not easy to talk with', 'difficult to talk'],
      examples: [
        { en: "He wasn't rude exactly — just not very easy to talk to.", pt: 'Ele não era grosso exatamente — só não era muito fácil de conversar.' },
        { en: "She's not very easy to work with.", pt: 'Ela não é muito fácil de trabalhar junto.' }
      ],
      cloze: 'not very easy to talk to'
    },
    {
      id: 'LEX-emo2-wasntexactlyjust', form: "wasn't rude exactly — just", type: 'chunk',
      pattern: "wasn't + [PALAVRA DURA] + exactly — just + [VERSÃO SUAVE]",
      ipa: "/ˈwɒznt ˈruːd ɪɡˈzæktli ˈdʒʌst/",
      meaning_en: 'Reject a harsh label and offer a milder one.', meaning_pt: 'não era grosso exatamente — só…',
      register: 'informal', freq: 'mid', functions: ['hedging'],
      usage_note: 'Estrutura de três tempos: nomear a palavra dura, negá-la, oferecer a branda. Soa justo e permite criticar sem cravar o rótulo.',
      common_errors: ['was not exactly rude, only', 'not rude, but just'],
      examples: [
        { en: "He wasn't rude exactly — just not very easy to talk to.", pt: 'Ele não era grosso exatamente — só não era muito fácil de conversar.' },
        { en: "It wasn't boring exactly — just very long.", pt: 'Não era chato exatamente — só muito longo.' }
      ],
      cloze: 'exactly — just'
    },
    {
      id: 'LEX-emo2-quiet', form: 'quiet', type: 'single_word', ipa: '/ˈkwaɪət/',
      meaning_en: 'Someone who does not talk much, by preference.', meaning_pt: 'quieto, reservado',
      register: 'neutral', freq: 'high',
      usage_note: 'Neutro e seguro para se descrever. Não confundir com "quite" /kwaɪt/, que significa "bastante" — a troca das duas é constante na escrita.',
      common_errors: ['quite em vez de quiet', 'silent (que sugere mudez)'],
      examples: [
        { en: "I'm not shy — I'm just quiet.", pt: 'Não sou tímido — sou só quieto.' },
        { en: "He's quiet, but he says smart things.", pt: 'Ele é quieto, mas fala coisas inteligentes.' }
      ]
    },
    {
      id: 'LEX-emo2-shy', form: 'shy', type: 'single_word', ipa: '/ʃaɪ/',
      meaning_en: 'Uncomfortable or nervous around people.', meaning_pt: 'tímido',
      register: 'neutral', freq: 'high',
      usage_note: 'Descreve desconforto, não preferência — afirmação mais forte do que "quiet". Dizer-se "shy" numa entrevista sugere dificuldade com pessoas.',
      common_errors: ['shy = quiet', 'ashamed (que é envergonhado por culpa)'],
      examples: [
        { en: "I'm not shy — I'm just quiet. There's a difference!", pt: 'Não sou tímido — sou só quieto. Tem diferença!' },
        { en: "She was too shy to ask.", pt: 'Ela estava tímida demais para perguntar.' }
      ]
    }
  ],

  recycled: ['LEX-rel12-easygoing', 'LEX-rel12-getsonwitheveryone', 'LEX-day4-wereveryclose', 'LEX-hom1-whatsitlike', 'LEX-foo4-imnotabigfanof'],

  grammar: {
    id: 'GRM-softening-adjectives',
    name_pt: 'a bit, not very e a negação que suaviza',
    noticing: [
      'The last one was [[a bit]] difficult.',
      "He's [[not very]] easy to talk to.",
      "He [[wasn't]] rude [[exactly]] — just quiet.",
      "She's [[really]] generous."
    ],
    question: 'Nas três primeiras frases a avaliação é negativa. Que palavra em cada uma impede que a crítica saia crua? E na quarta, que é positiva, o intensificador é o mesmo?',
    rule_pt: 'Para criticar em inglês, três recursos suavizam sem apagar o sentido. "A bit" vai antes de adjetivo negativo: a bit difficult, a bit late, a bit rude — e nunca antes de positivo ("a bit nice" está errado). "Not very" nega o positivo em vez de afirmar o negativo: not very organised em vez de disorganised. E a estrutura "wasn\'t X exactly — just Y" nomeia a palavra dura, rejeita e oferece a branda. Para elogiar, os intensificadores são outros: "really", "very" e "quite" — really generous, very hard-working. Repare que adjetivos compostos levam hífen antes do substantivo: an easy-going person, a hard-working colleague.',
    practice: [
      { stem: 'He was ___ bit difficult.', answer: 'a', pt: 'Ele era meio complicado.' },
      { stem: "She's ___ very easy to talk to. (não muito)", answer: 'not', pt: 'Ela não é muito fácil de conversar.' },
      { stem: "He's ___ generous. (bem)", answer: 'really', alts: ['very'], pt: 'Ele é bem generoso.' },
      { stem: "I'm not shy — I'm just ___.", answer: 'quiet', pt: 'Não sou tímido — sou só quieto.' },
      { stem: "I'd say I'm ___ and organised. (esforçado)", answer: 'hard-working', alts: ['hardworking'], pt: 'Eu diria que sou esforçado e organizado.' }
    ]
  },

  pronunciation: {
    focus: 'quiet × quite, e o /dʒ/ de "generous"',
    tip_pt: '"Quiet" tem duas sílabas: KWAI-et /ˈkwaɪət/. "Quite" tem uma só: /kwaɪt/. São palavras diferentes e a troca muda a frase inteira. E "generous" começa com /dʒ/, o som de "jam" — não o "g" duro do português de "gato". O mesmo /dʒ/ aparece em "gentle" e "generally".',
    minimal_pairs: [
      { a: 'quiet /ˈkwaɪət/', b: 'quite /kwaɪt/', ipa_a: 'quieto — duas sílabas', ipa_b: 'bastante — uma', pt: 'o par mais confundido do módulo' },
      { a: 'generous /ˈdʒenərəs/', b: 'generous com g duro', ipa_a: '/dʒ/ como em "jam"', ipa_b: '✗', pt: 'o "g" antes de e/i vira /dʒ/' },
      { a: 'shy /ʃaɪ/', b: 'chy /tʃaɪ/', ipa_a: '/ʃ/ como em "she"', ipa_b: '✗ /tʃ/', pt: 'sopro, não estalo' }
    ],
    sentence: "He's quite quiet, but he's really generous and very easy-going."
  },

  l1: [
    {
      id: 'L1-blunt-negative', category: 'pragmatic',
      pt_trigger: 'Ele é chato.', wrong: 'He is boring.',
      correct_forms: ['He can be a bit much.', "He's not the easiest person to talk to.", 'He was a bit difficult.'],
      why_pt: 'Em português o adjetivo negativo direto é comum e não soa agressivo. Em inglês, cravar "boring", "rude" ou "lazy" sobre uma pessoa soa muito mais duro do que o falante brasileiro pretende — o padrão é suavizar.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-emo2-abitdifficult', 'LEX-emo2-notveryeasytotalkto']
    },
    {
      id: 'L1-quiet-quite', category: 'phonology',
      pt_trigger: 'Ele é quieto.', wrong: 'He is quite.',
      correct_forms: ['He is quiet.'],
      why_pt: 'As duas palavras têm quase as mesmas letras e o brasileiro as troca na escrita e na fala. "Quite" é advérbio de grau e não pode ficar sozinho depois de "is" — a frase fica sem sentido.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-emo2-quiet']
    },
    {
      id: 'L1-shy-quiet', category: 'false_friend',
      pt_trigger: 'Sou reservado.', wrong: "I'm shy. (querendo dizer só que fala pouco)",
      correct_forms: ["I'm quiet.", "I'm fairly reserved."],
      why_pt: 'O brasileiro usa "tímido" de forma ampla, cobrindo desde falar pouco até desconforto real. Em inglês, "shy" carrega o desconforto — numa entrevista, sugere dificuldade com pessoas, o que raramente é a intenção.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-emo2-shy', 'LEX-emo2-quiet']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é um elogio?', options: ['generous', 'hard-working', 'outgoing', 'a bit difficult'], answer: 'a bit difficult', why: 'É crítica suavizada — as outras três são positivas.' },
    { prompt: 'Qual combinação está ERRADA?', options: ['a bit rude', 'a bit late', 'a bit difficult', 'a bit generous'], answer: 'a bit generous', why: '"A bit" só acompanha adjetivo negativo. Para positivo, use "really" ou "very".' },
    { prompt: 'Qual NÃO significa relaxado?', options: ['easy-going', 'laid-back', 'uptight', 'chilled'], answer: 'uptight', why: '"Uptight" é o oposto: tenso, rígido.' }
  ],

  sorting: {
    title: 'Elogio ou crítica suavizada?',
    bins: [
      { key: 'praise', label: 'Elogio' },
      { key: 'soft', label: 'Crítica suavizada' }
    ],
    tokens: [
      { text: 'easy-going', bin: 'praise', lexId: 'LEX-emo2-easygoing' },
      { text: 'generous', bin: 'praise', lexId: 'LEX-emo2-generous' },
      { text: 'hard-working', bin: 'praise', lexId: 'LEX-emo2-hardworking' },
      { text: 'outgoing', bin: 'praise', lexId: 'LEX-emo2-outgoing' },
      { text: 'a bit difficult', bin: 'soft', lexId: 'LEX-emo2-abitdifficult' },
      { text: 'not very easy to talk to', bin: 'soft', lexId: 'LEX-emo2-notveryeasytotalkto' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Descreva seu colega de apartamento novo, que é tranquilo com tudo.', must_use: 'LEX-emo2-easygoing', models: ["He's really easy-going.", "She's very easy-going about everything."] },
    { scaffold: 'high', situation_pt: 'Diga que o colega anterior era complicado, sem ser agressivo.', must_use: 'LEX-emo2-abitdifficult', models: ['The last one was a bit difficult.', 'Honestly, he was a bit difficult.'] },
    { scaffold: 'mid', situation_pt: 'Alguém pergunta se a pessoa era grossa. Ela não era, mas era fechada. Explique.', must_use: 'LEX-emo2-wasntexactlyjust', models: ["He wasn't rude exactly — just not very easy to talk to.", "She wasn't unfriendly exactly — just very quiet."] },
    { scaffold: 'mid', situation_pt: 'Um amigo te chamou de tímido e você discorda. Corrija a diferença.', must_use: 'LEX-emo2-quiet', models: ["I'm not shy — I'm just quiet.", "I'm quiet, not shy. There's a difference."] },
    { scaffold: 'low', situation_pt: 'Numa entrevista de emprego, descreva-se em duas ou três qualidades sem soar arrogante.', must_use: 'LEX-emo2-hardworking', models: ["I'd say I'm hard-working and fairly organised. I'm quiet, but I get on well with people.", "I'm hard-working and pretty easy-going — I don't get stressed easily."] },
    { scaffold: 'low', situation_pt: 'Um amigo vai trabalhar com alguém desorganizado. Avise-o sem falar mal da pessoa.', must_use: 'LEX-emo2-notveryeasytotalkto', models: ["He's great, but he's not the most organised person — check the deadlines yourself.", "She's not very easy to get hold of, so send a reminder."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "My new flatmate is really easy-going — very laid-back about everything. The last one was a bit difficult. He wasn't rude exactly, just not very easy to talk to. The new one is much more outgoing; he knows everyone already. And he's really generous. I'm not shy, by the way — I'm just quiet.",
    translation_pt: 'Meu colega de apartamento novo é bem tranquilo — muito relaxado com tudo. O anterior era meio complicado. Não era grosso exatamente, só não era muito fácil de conversar. O novo é bem mais extrovertido; já conhece todo mundo. E é bem generoso. Aliás, não sou tímido — sou só quieto.',
    tips_pt: 'Preste atenção em "quiet" (duas sílabas) e no /dʒ/ de "generous". E treine o ritmo de "wasn\'t rude exactly — just...": a pausa antes de "just" é o que faz a suavização funcionar.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Descreva três pessoas: alguém de quem você gosta muito, alguém com quem é difícil conviver, e você mesmo. Use pelo menos dois recursos de suavização na descrição negativa.',
    prompt_en: 'Describe three people: someone you like, someone difficult, and yourself — softening the negative description.',
    goal: 'A descrição negativa ser clara para quem lê e ainda assim não soar como ataque.',
    min_length: 70,
    required_items: ['LEX-emo2-easygoing', 'LEX-emo2-abitdifficult', 'LEX-emo2-notveryeasytotalkto', 'LEX-emo2-hardworking'],
    model_answers: [
      "My closest friend is really easy-going and very generous — she cooks for everyone and never seems stressed. I worked with someone last year who was a bit difficult. He wasn't rude exactly, just not very easy to talk to, and he wasn't the most organised person either, so we had to check everything twice. As for me, I'd say I'm hard-working and fairly quiet. Not shy — I just don't talk much until I know people. Once I do, I'm quite outgoing."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English: personality', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Os apresentadores britânicos usam suavização o tempo todo, de forma natural — ouvir "not the most..." em contexto real é o melhor treino de percepção para este módulo.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: adjectives', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Trata adjetivos e intensificadores com transcrição, cobrindo a diferença entre "a bit", "quite" e "really".'
    },
    {
      title: 'TED-Ed — vídeos sobre personalidade e psicologia', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://ed.ted.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Narração de um falante só, roteiro escrito e transcrição exata, num tema que reaproveita exatamente o vocabulário de personalidade do módulo.'
    }
  ]
});
