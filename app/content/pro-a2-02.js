/* PRO-A2-02 · /æ/ vs /ɛ/: bad / bed (A2) — categoria PRO, espinha dorsal
   Variante "Pronunciation Lab" do Documento 4 §4. */
Content.register({
  id: 'PRO-A2-02',
  minutes: 12, difficulty: 3,

  objectives: [
    { en: 'I can hear the difference between /æ/ and /ɛ/.', pt: 'Consigo ouvir a diferença entre /æ/ e /ɛ/.', skill: 'listening' },
    { en: 'I can produce /æ/, which does not exist in Portuguese.', pt: 'Consigo produzir /æ/, que não existe em português.', skill: 'speaking_production' },
    { en: 'I can say the everyday words where this pair decides the meaning.', pt: 'Consigo dizer as palavras do dia a dia em que esse par decide o sentido.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Diga em voz alta: "bad" e "bed". Sua boca abriu diferente nas duas?',
    prompt_en: 'Say "bad" and "bed" out loud. Did your mouth open differently?',
    options: ['Saíram iguais', 'Um pouco diferentes', 'Bem diferentes', 'Não sei julgar']
  },

  audio: {
    accent: 'AmE', wpm: 105,
    lines: [
      { speaker: 'Teacher', text: 'Bad. Bed. Bad. Bed. Can you hear it?' },
      { speaker: 'You', text: 'Barely. The first one sounds wider.', me: true },
      { speaker: 'Teacher', text: 'Exactly — wider is the right word. Drop your jaw for bad.' },
      { speaker: 'You', text: 'Bad. Bed. Oh, my mouth opens a lot more on the first one.', me: true },
      { speaker: 'Teacher', text: "That's it. Portuguese doesn't have that sound at all — your 'é' is closer to bed." },
      { speaker: 'You', text: 'So I say "bed" for both?', me: true },
      { speaker: 'Teacher', text: 'Most learners do. Which is fine until you say "I had a bad day" and it comes out as "bed day".' },
      { speaker: 'You', text: 'Or when I ask for a pen and get a pan.', me: true },
      { speaker: 'Teacher', text: 'Ha — that one happens constantly. Same problem, opposite direction.' },
      { speaker: 'You', text: 'So I need to open wider than feels natural.', me: true },
      { speaker: 'Teacher', text: 'Much wider. It will feel exaggerated for a while. It is not.' }
    ]
  },

  text: {
    genre: 'article', title: 'The sound your jaw has never made', coverage: 95,
    body: [
      'Portuguese has an "é" that sits comfortably where English puts [[/ɛ/]] — the vowel in [[bed]], [[pen]], [[said]]. That part is easy, and Brazilian learners get it right without trying.',
      'The problem is the other one. [[/æ/]] — the vowel in [[bad]], [[pan]], [[cat]] — does not exist in Portuguese at all. Not approximately, not in some regional accent. It simply is not in the inventory.',
      'So the mouth does the only thing it can: it substitutes the nearest sound it owns, which is /ɛ/. The result is that both English vowels come out as the Portuguese "é", and the two words collapse into one.',
      'The fix is physical and slightly undignified. /æ/ requires you to drop your jaw much further than any Portuguese vowel asks for, and to spread your lips sideways at the same time. It is the shape your mouth makes at the doctor, or when you are about to say something rude and stop yourself.',
      'Say "bed" and hold it. Now, without changing anything else, open your jaw another centimetre and pull the corners of your mouth wide. That is /æ/. It will feel absurd. Native speakers do it constantly without noticing.',
      'The pairs are, again, disappointingly ordinary: [[bad]] and bed, [[pan]] and [[pen]], [[man]] and [[men]], [[sat]] and [[set]], [[had]] and [[head]]. That last one catches people out in job interviews — "I had a team" versus "I head a team" — and the difference between the past and the present of your own career is not a small thing to leave to chance.',
      'One caveat worth knowing: in some British accents /æ/ is noticeably less open than in American English, closer to the Portuguese "é". If you are learning from British material and your /æ/ still sounds narrow, you may be copying accurately. The American version is the {{safer}} target for a learner, because it maximises the distance between the two vowels.'
    ],
    glossary: [
      { word: 'safer', en: 'less likely to cause a problem', pt: 'mais seguro' }
    ],
    translation_pt: 'O português tem um "é" que fica confortavelmente onde o inglês põe /ɛ/ — a vogal de bed, pen, said. Essa parte é fácil, e o aprendiz brasileiro acerta sem esforço. O problema é a outra. /æ/ — a vogal de bad, pan, cat — não existe em português de jeito nenhum. Nem aproximadamente, nem em algum sotaque regional. Simplesmente não está no inventário. Então a boca faz a única coisa que pode: substitui pelo som mais próximo que possui, que é /ɛ/. O resultado é que as duas vogais inglesas saem como o "é" português, e as duas palavras colapsam numa só. A correção é física e um pouco constrangedora. /æ/ exige que você abaixe o queixo bem mais do que qualquer vogal portuguesa pede, e ao mesmo tempo estique os lábios para os lados. É o formato que sua boca faz no médico, ou quando você vai dizer algo grosseiro e se segura. Diga "bed" e sustente. Agora, sem mudar mais nada, abra o queixo mais um centímetro e puxe os cantos da boca para os lados. Isso é /æ/. Vai parecer absurdo. Falantes nativos fazem isso o tempo todo sem notar. Os pares são, de novo, decepcionantemente comuns: bad e bed, pan e pen, man e men, sat e set, had e head. Esse último pega gente em entrevista de emprego — "I had a team" contra "I head a team" — e a diferença entre o passado e o presente da sua própria carreira não é coisa pequena para deixar ao acaso. Uma ressalva que vale saber: em alguns sotaques britânicos o /æ/ é bem menos aberto que no inglês americano, mais perto do "é" português. Se você aprende com material britânico e seu /æ/ ainda soa fechado, pode ser que esteja copiando com precisão. A versão americana é o alvo mais seguro para um aprendiz, porque maximiza a distância entre as duas vogais.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do the two English vowels collapse into one for Brazilian learners?',
      options: [
        { text: 'Because both exist in Portuguese but sound similar.', correct: false },
        { text: 'Because /æ/ does not exist in Portuguese, so the mouth substitutes /ɛ/.', correct: true, feedback: 'Isso: não é aproximação difícil, é ausência total do som.' },
        { text: 'Because English speakers pronounce them the same.', correct: false }
      ], answer: 'Because /æ/ does not exist in Portuguese, so the mouth substitutes /ɛ/.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does /æ/ physically require?',
      options: [
        { text: 'Dropping the jaw further and spreading the lips sideways.', correct: true },
        { text: 'Rounding the lips forward.', correct: false },
        { text: 'Raising the tongue to the roof of the mouth.', correct: false }
      ], answer: 'Dropping the jaw further and spreading the lips sideways.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which pair does the writer say causes trouble in job interviews?',
      options: [
        { text: 'had / head', correct: true },
        { text: 'bad / bed', correct: false },
        { text: 'pan / pen', correct: false }
      ], answer: 'had / head', evidence: '"I had a team" versus "I head a team"'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer recommend the American /æ/ as the target?',
      options: [
        { text: 'Because American English is more correct.', correct: false },
        { text: 'Because it maximises the distance between the two vowels.', correct: true },
        { text: 'Because British speakers cannot produce it.', correct: false }
      ], answer: 'Because it maximises the distance between the two vowels.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says the exaggerated mouth position is a temporary trick you should later abandon.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'It will feel absurd. Native speakers do it constantly without noticing.'
    }
  ],

  items: [
    {
      id: 'LEX-pro6-bad', form: 'bad', type: 'single_word', ipa: '/bæd/',
      meaning_en: 'Not good.', meaning_pt: 'ruim, mau',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /æ/: queixo BEM aberto, lábios esticados para os lados. Se sua boca não abriu mais que no português, saiu "bed".',
      common_errors: ['bed'],
      examples: [
        { en: 'I had a bad day.', pt: 'Tive um dia ruim.' },
        { en: "It's not bad, actually.", pt: 'Não está ruim, na verdade.' }
      ]
    },
    {
      id: 'LEX-pro6-bed', form: 'bed', type: 'single_word', ipa: '/bed/',
      meaning_en: 'The furniture you sleep on.', meaning_pt: 'cama',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɛ/, que é praticamente o "é" do português. Esta é a fácil — o desafio é não usá-la também em "bad".',
      common_errors: ['bad'],
      examples: [
        { en: 'I went to bed early.', pt: 'Fui dormir cedo.' },
        { en: 'The bed is very comfortable.', pt: 'A cama é muito confortável.' }
      ]
    },
    {
      id: 'LEX-pro6-pan', form: 'pan', type: 'single_word', ipa: '/pæn/',
      meaning_en: 'A flat metal container for cooking.', meaning_pt: 'panela, frigideira',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /æ/ aberta. Pedir "a pen" e receber "a pan" é o mal-entendido mais frequente deste par no dia a dia.',
      common_errors: ['pen'],
      examples: [
        { en: 'Put the pan on the stove.', pt: 'Ponha a panela no fogão.' },
        { en: 'Do you have a bigger pan?', pt: 'Você tem uma panela maior?' }
      ]
    },
    {
      id: 'LEX-pro6-pen', form: 'pen', type: 'single_word', ipa: '/pen/',
      meaning_en: 'A tool for writing with ink.', meaning_pt: 'caneta',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɛ/, igual ao "é" português. Frase de teste: "Could I borrow a pen?" — se sair /æ/, você pediu uma panela emprestada.',
      common_errors: ['pan'],
      examples: [
        { en: 'Could I borrow a pen?', pt: 'Você me empresta uma caneta?' },
        { en: 'I need a pen to fill in this form.', pt: 'Preciso de uma caneta para preencher este formulário.' }
      ]
    },
    {
      id: 'LEX-pro6-man', form: 'man', type: 'single_word', ipa: '/mæn/',
      meaning_en: 'An adult male.', meaning_pt: 'homem',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /æ/ aberta. O plural "men" /men/ muda a vogal para /ɛ/ — o par singular/plural depende inteiramente deste contraste.',
      common_errors: ['men'],
      examples: [
        { en: 'The man at the door is waiting.', pt: 'O homem na porta está esperando.' },
        { en: "There's a man here to see you.", pt: 'Tem um homem aqui para te ver.' }
      ]
    },
    {
      id: 'LEX-pro6-men', form: 'men', type: 'single_word', ipa: '/men/',
      meaning_en: 'More than one man.', meaning_pt: 'homens',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɛ/. Singular e plural se distinguem SÓ pela vogal — não há "s" para socorrer. É o par em que o contraste mais pesa gramaticalmente.',
      common_errors: ['man (para plural)', 'mens'],
      examples: [
        { en: 'Two men were waiting outside.', pt: 'Dois homens estavam esperando lá fora.' },
        { en: 'The men in the photo are my uncles.', pt: 'Os homens da foto são meus tios.' }
      ]
    },
    {
      id: 'LEX-pro6-sat', form: 'sat', type: 'single_word', ipa: '/sæt/',
      meaning_en: 'Past of "sit".', meaning_pt: 'sentou, sentei',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /æ/ aberta. Passado de "sit". Com /ɛ/ vira "set", verbo diferente e irregular.',
      common_errors: ['set'],
      examples: [
        { en: 'I sat near the window.', pt: 'Sentei perto da janela.' },
        { en: 'We sat there for an hour.', pt: 'Ficamos sentados lá por uma hora.' }
      ]
    },
    {
      id: 'LEX-pro6-had', form: 'had', type: 'single_word', ipa: '/hæd/',
      meaning_en: 'Past of "have".', meaning_pt: 'tive, tinha',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /æ/ aberta. Com /ɛ/ vira "head", que como verbo significa liderar — "I had a team" e "I head a team" dizem coisas opostas sobre a sua carreira.',
      common_errors: ['head'],
      examples: [
        { en: 'I had a bad day yesterday.', pt: 'Tive um dia ruim ontem.' },
        { en: 'We had a great time.', pt: 'A gente se divertiu muito.' }
      ]
    },
    {
      id: 'LEX-pro6-head', form: 'head', type: 'single_word', ipa: '/hed/',
      meaning_en: 'The top part of the body; also, to lead something.', meaning_pt: 'cabeça; liderar',
      register: 'neutral', freq: 'high',
      usage_note: 'Vogal /ɛ/. Note o /h/ aspirado no começo — som que o português também não tem, o que torna esta palavra duplamente difícil.',
      common_errors: ['had', "'ead (sem o /h/)"],
      examples: [
        { en: 'My head hurts.', pt: 'Minha cabeça dói.' },
        { en: 'She heads the design team.', pt: 'Ela lidera o time de design.' }
      ]
    },
    {
      id: 'LEX-pro6-ihadabadday', form: 'I had a bad day', type: 'chunk', ipa: '/aɪ ˈhæd ə ˈbæd ˈdeɪ/',
      meaning_en: 'Say your day went badly.', meaning_pt: 'Tive um dia ruim.',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'Três /æ/ na mesma frase — had, bad, e o "a" reduzido. É a frase-teste deste módulo: se sair "I hed a bed day", o contraste ainda não entrou.',
      common_errors: ['I hed a bed day', 'I had a bed day'],
      examples: [
        { en: 'Sorry, I had a bad day.', pt: 'Desculpa, tive um dia ruim.' },
        { en: 'I had a bad day at work.', pt: 'Tive um dia ruim no trabalho.' }
      ],
      cloze: 'a bad day'
    }
  ],

  recycled: ['LEX-pro1-house', 'LEX-pro5-sit', 'LEX-pro5-seat', 'LEX-hom1-bedroom', 'LEX-pro2-thanks'],

  pronunciation: {
    focus: '/æ/ aberto — a vogal que o português não tem — contra o /ɛ/ que ele tem',
    tip_pt: 'O /ɛ/ de "bed" você já sabe: é o "é" de "café". O trabalho todo está no /æ/ de "bad". Diga "bed" e sustente o som. Sem mexer na língua, ABAIXE o queixo mais um centímetro e puxe os cantos da boca para os lados, como num sorriso forçado. Isso é /æ/. Vai parecer exagerado por uma semana — não é. Ponha a mão embaixo do queixo: em "bad" ela deve descer visivelmente mais que em "bed".',
    minimal_pairs: [
      { a: 'bad', b: 'bed', ipa_a: '/bæd/', ipa_b: '/bed/', pt: 'ruim × cama' },
      { a: 'pan', b: 'pen', ipa_a: '/pæn/', ipa_b: '/pen/', pt: 'panela × caneta' },
      { a: 'man', b: 'men', ipa_a: '/mæn/', ipa_b: '/men/', pt: 'homem × homens' },
      { a: 'sat', b: 'set', ipa_a: '/sæt/', ipa_b: '/set/', pt: 'sentou × colocar' },
      { a: 'had', b: 'head', ipa_a: '/hæd/', ipa_b: '/hed/', pt: 'tive × cabeça, liderar' },
      { a: 'cat', b: 'kept', ipa_a: '/kæt/', ipa_b: '/kept/', pt: 'gato × guardou' },
      { a: 'and', b: 'end', ipa_a: '/ænd/', ipa_b: '/end/', pt: 'e × fim' },
      { a: 'sad', b: 'said', ipa_a: '/sæd/', ipa_b: '/sed/', pt: 'triste × disse' }
    ],
    sentence: 'I had a bad day: the man sat on the pan, not the pen, and my head hurts.'
  },

  l1: [
    {
      id: 'L1-ae-missing', category: 'phonology',
      pt_trigger: 'bad', wrong: 'bed /bed/',
      correct_forms: ['bad /bæd/'],
      why_pt: 'O /æ/ não existe no inventário do português — não é um som difícil, é um som ausente. A boca substitui pelo vizinho mais próximo, o "é", e as duas palavras inglesas viram uma só.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-pro6-bad', 'LEX-pro6-bed']
    },
    {
      id: 'L1-pen-pan', category: 'phonology',
      pt_trigger: 'Você me empresta uma caneta?', wrong: 'Could I borrow a pan? /pæn/',
      correct_forms: ['Could I borrow a pen? /pen/'],
      why_pt: 'Aqui o erro anda na direção oposta: por hipercorreção, o aprendiz que acabou de aprender /æ/ passa a usá-lo também onde cabe /ɛ/. Os dois sons precisam ser separados, não trocados.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-pro6-pan', 'LEX-pro6-pen']
    },
    {
      id: 'L1-man-men-plural', category: 'phonology',
      pt_trigger: 'Dois homens estavam esperando.', wrong: 'Two man were waiting.',
      correct_forms: ['Two men were waiting.'],
      why_pt: 'Como o plural de "man" não leva "s", a única marca é a vogal. Um erro de pronúncia vira erro de concordância, e a frase fica gramaticalmente quebrada além de foneticamente estranha.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-pro6-man', 'LEX-pro6-men']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual palavra tem o /æ/ aberto?', options: ['bed', 'pen', 'sat', 'head'], answer: 'sat', why: 'As outras três têm /ɛ/, o "é" do português.' },
    { prompt: 'Qual palavra tem o /ɛ/ (o "é" português)?', options: ['bad', 'pan', 'man', 'said'], answer: 'said', why: '"Said" tem /sed/, apesar da grafia enganosa. As outras três têm /æ/.' },
    { prompt: 'Qual par NÃO depende do contraste /æ/ × /ɛ/?', options: ['bad / bed', 'man / men', 'had / head', 'ship / sheep'], answer: 'ship / sheep', why: 'Esse é o contraste /ɪ/ × /iː/, tratado em PRO-A2-01.' }
  ],

  sorting: {
    title: 'Queixo aberto ou "é" do português?',
    bins: [
      { key: 'ae', label: '/æ/ aberto (bad)' },
      { key: 'eh', label: '/ɛ/ como "é" (bed)' }
    ],
    tokens: [
      { text: 'bad', bin: 'ae', lexId: 'LEX-pro6-bad' },
      { text: 'pan', bin: 'ae', lexId: 'LEX-pro6-pan' },
      { text: 'man', bin: 'ae', lexId: 'LEX-pro6-man' },
      { text: 'sat', bin: 'ae', lexId: 'LEX-pro6-sat' },
      { text: 'had', bin: 'ae', lexId: 'LEX-pro6-had' },
      { text: 'bed', bin: 'eh', lexId: 'LEX-pro6-bed' },
      { text: 'pen', bin: 'eh', lexId: 'LEX-pro6-pen' },
      { text: 'men', bin: 'eh', lexId: 'LEX-pro6-men' },
      { text: 'head', bin: 'eh', lexId: 'LEX-pro6-head' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Conte que seu dia foi ruim, com os dois /æ/ bem abertos.', must_use: 'LEX-pro6-ihadabadday', models: ['I had a bad day.', 'Sorry — I had a really bad day.'] },
    { scaffold: 'high', situation_pt: 'Peça uma caneta emprestada, com o "é" do português.', must_use: 'LEX-pro6-pen', models: ['Could I borrow a pen?', 'Do you have a pen I could use?'] },
    { scaffold: 'mid', situation_pt: 'Diga que dois homens estavam esperando do lado de fora, cuidando do plural.', must_use: 'LEX-pro6-men', models: ['Two men were waiting outside.', 'There were two men at the door.'] },
    { scaffold: 'mid', situation_pt: 'Numa entrevista, diga que você TINHA um time — passado, não presente.', must_use: 'LEX-pro6-had', models: ['I had a team of six in my last job.', 'I had a small team reporting to me.'] },
    { scaffold: 'low', situation_pt: 'Monte uma frase única com pelo menos três palavras deste módulo, alternando as duas vogais.', must_use: 'LEX-pro6-bad', models: ['I had a bad day: the man sat on my pen.', 'The bed is bad, and my head hurts.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I had a bad day. The man sat down and asked for a pen, but I gave him a pan. Two men laughed. My head hurts and I want to go to bed. Not bad, just tiring.",
    translation_pt: 'Tive um dia ruim. O homem sentou e pediu uma caneta, mas eu dei uma panela. Dois homens riram. Minha cabeça dói e eu quero ir para a cama. Não é ruim, só cansativo.',
    tips_pt: 'Este trecho alterna as duas vogais de propósito, às vezes na mesma frase. Ponha a mão embaixo do queixo: ela deve descer visivelmente em had, bad, man, sat, pan — e ficar quase parada em bed, pen, men, head. Se a mão não se mexer, você está dizendo tudo com o "é" português.'
  },

  resources: [
    {
      title: 'BBC Learning English — The Sounds of English: /æ/ and /e/', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A1–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Mostra a abertura da boca em close. Como o /æ/ é um som ausente do português, ver a posição vale mais que qualquer descrição — e o vídeo permite comparar com o /æ/ britânico, mais fechado.'
    },
    {
      title: 'Youglish — busque "bad" e "bed"', provider: 'youglish', media: 'video', role: 'listening',
      url: 'https://youglish.com/',
      level: 'A1–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Dezenas de falantes reais dizendo cada palavra em contexto. Filtre por sotaque americano para ouvir a versão mais aberta, que é o alvo mais seguro.'
    },
    {
      title: 'VOA Learning English — Pronunciation practice', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1581',
      level: 'A1–A2', duration: '4 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, ritmo lento e transcrição exata — repita com a mão no queixo para monitorar se a abertura está acontecendo de verdade.'
    }
  ]
});
