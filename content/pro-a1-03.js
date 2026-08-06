/* PRO-A1-03 · No Extra Vowels: stop, speak, desk (A1) — Pronunciation Lab */
Content.register({
  id: 'PRO-A1-03',
  minutes: 10, difficulty: 2,

  objectives: [
    { en: 'I can end words on a consonant without adding a vowel.', pt: 'Consigo terminar palavras em consoante sem acrescentar vogal.', skill: 'speaking_production' },
    { en: 'I can start words with s + consonant without an "e" before it.', pt: 'Consigo começar palavras com s + consoante sem "e" na frente.', skill: 'speaking_production' },
    { en: 'I can hear the difference when someone else adds the extra vowel.', pt: 'Consigo ouvir quando alguém acrescenta a vogal extra.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Diga em voz alta: "I need to stop at the desk." Grave mentalmente o que saiu. Vamos voltar a isso no fim.',
    prompt_en: 'Say out loud: "I need to stop at the desk."'
  },

  audio: {
    accent: 'AmE', wpm: 105,
    lines: [
      { speaker: 'Coach', text: 'Listen to these three words: stop, speak, student.' },
      { speaker: 'Coach', text: 'Now listen again, slowly: stop. speak. student.' },
      { speaker: 'Coach', text: 'Each one begins with the s sound, immediately followed by a consonant. There is no vowel before the s.' },
      { speaker: 'Coach', text: 'Now the ends: desk. want. help. cold. Each one finishes on a consonant. Nothing comes after it.' },
      { speaker: 'Coach', text: 'Try this sentence with me. I want to stop and speak to the student at the front desk.' }
    ]
  },

  text: {
    genre: 'article', title: 'The vowel that follows you around', coverage: 98,
    body: [
      'Portuguese does not allow certain sound sequences. It does not begin a word with s plus a consonant, and it rarely ends a word on a hard consonant. So when a Brazilian mouth meets an English word that does both, it fixes the problem the only way it knows: it adds a vowel.',
      '"Stop" becomes "estop". "Desk" becomes "deski". "Hot dog" becomes "hot-i dog". The speaker does not hear themselves doing it, because in Portuguese that vowel is invisible — it is simply how words are allowed to sound.',
      'The cost is high and specific. English listeners use the number of {{syllables}} to identify a word. "Desk" has one syllable. "Deski" has two. Two-syllable words that should have one syllable do not match anything in the listener\'s head, so comprehension breaks — not because the sounds are wrong, but because the shape is wrong.',
      'The fix is mechanical, not musical. Stop the air. Do not release into a vowel. It feels unfinished, and that feeling of being unfinished is exactly right.'
    ],
    glossary: [
      { word: 'syllables', en: 'the beats a word is divided into when you say it', pt: 'sílabas' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do Brazilian speakers add an extra vowel?',
      options: [
        { text: 'Because Portuguese does not allow those sound sequences.', correct: true },
        { text: 'Because they speak too fast.', correct: false },
        { text: 'Because English spelling is confusing.', correct: false }
      ], answer: 'Because Portuguese does not allow those sound sequences.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the extra vowel break comprehension?',
      options: [
        { text: 'It changes the number of syllables, so the word stops matching.', correct: true },
        { text: 'It makes the word too loud.', correct: false },
        { text: 'It makes the speaker sound impolite.', correct: false }
      ], answer: 'It changes the number of syllables.', evidence: 'English listeners use the number of syllables to identify a word.'
    },
    {
      depth: 'attitude_tone', format: 'mcq', stem: 'How does the writer describe the correct feeling when you fix it?',
      options: [
        { text: 'It feels unfinished — and that is correct.', correct: true },
        { text: 'It feels natural immediately.', correct: false },
        { text: 'It feels aggressive.', correct: false }
      ], answer: 'It feels unfinished — and that is correct.'
    }
  ],

  items: [
    {
      id: 'LEX-pro-stop', form: 'stop', type: 'single_word', ipa: '/stɒp/',
      meaning_en: 'Finish moving or doing something.', meaning_pt: 'parar',
      register: 'neutral', freq: 'high',
      usage_note: 'Uma sílaba só. Comece direto no /s/, sem "e" antes, e termine no /p/ sem soltar vogal.',
      common_errors: ['estop', 'estopi'],
      examples: [
        { en: 'I need to stop at the bank.', pt: 'Preciso parar no banco.' },
        { en: 'Stop here, please.', pt: 'Pare aqui, por favor.' }
      ]
    },
    {
      id: 'LEX-pro-speak', form: 'speak', type: 'single_word', ipa: '/spiːk/',
      meaning_en: 'Say words; use a language.', meaning_pt: 'falar',
      register: 'neutral', freq: 'high',
      usage_note: 'Uma sílaba. O grupo /sp/ vem junto, sem vogal no meio nem antes.',
      common_errors: ['espeak', 'espiki'],
      examples: [
        { en: 'Do you speak English?', pt: 'Você fala inglês?' },
        { en: 'Could you speak more slowly?', pt: 'Pode falar mais devagar?' }
      ]
    },
    {
      id: 'LEX-pro-student', form: 'student', type: 'single_word', ipa: '/ˈstjuːdnt/',
      meaning_en: 'A person who studies.', meaning_pt: 'estudante',
      register: 'neutral', freq: 'high',
      usage_note: 'Duas sílabas em inglês (STU-dent), três em português (es-tu-DAN-te). E a tônica muda de lugar.',
      common_errors: ['estudent', 'studenti'],
      examples: [
        { en: "I'm a student at the university.", pt: 'Sou estudante na universidade.' },
        { en: 'The student asked a good question.', pt: 'O estudante fez uma boa pergunta.' }
      ]
    },
    {
      id: 'LEX-pro-desk', form: 'desk', type: 'single_word', ipa: '/desk/',
      meaning_en: 'A table you work at.', meaning_pt: 'mesa de trabalho, balcão',
      register: 'neutral', freq: 'high',
      usage_note: 'Termina em /sk/ — dois consoantes coladas, sem vogal depois. É o final mais difícil para brasileiros.',
      common_errors: ['deski', 'desque'],
      examples: [
        { en: 'Ask at the front desk.', pt: 'Pergunte no balcão da recepção.' },
        { en: 'My laptop is on the desk.', pt: 'Meu notebook está na mesa.' }
      ],
      collocation: { a: 'front', b: 'desk' }
    },
    {
      id: 'LEX-pro-want', form: 'want', type: 'single_word', ipa: '/wɒnt/',
      meaning_en: 'Wish to have or do something.', meaning_pt: 'querer',
      register: 'neutral', freq: 'high',
      usage_note: 'Termina em /nt/, sem vogal depois. "Wanti" tem duas sílabas e não existe.',
      common_errors: ['wanti', 'wante'],
      examples: [
        { en: 'I want to go home.', pt: 'Quero ir para casa.' },
        { en: 'What do you want to do?', pt: 'O que você quer fazer?' }
      ]
    },
    {
      id: 'LEX-pro-help', form: 'help', type: 'single_word', ipa: '/help/',
      meaning_en: 'Do something useful for someone.', meaning_pt: 'ajudar, ajuda',
      register: 'neutral', freq: 'high',
      usage_note: 'Termina em /lp/. O /l/ do inglês no fim de sílaba é escuro, quase um "u" — mas não vira "au" com vogal completa.',
      common_errors: ['helpi', 'hélpe'],
      examples: [
        { en: 'Can you help me?', pt: 'Você pode me ajudar?' },
        { en: 'I need some help with this.', pt: 'Preciso de ajuda com isso.' }
      ]
    },
    {
      id: 'LEX-pro-cold', form: 'cold', type: 'single_word', ipa: '/kəʊld/',
      meaning_en: 'Low in temperature.', meaning_pt: 'frio',
      register: 'neutral', freq: 'high',
      usage_note: 'Termina em /ld/. Duas consoantes, uma sílaba, nada depois.',
      common_errors: ['coldi', 'cóude'],
      examples: [
        { en: "It's cold outside.", pt: 'Está frio lá fora.' },
        { en: 'I have a cold.', pt: 'Estou resfriado.' }
      ]
    },
    {
      id: 'LEX-pro-school', form: 'school', type: 'single_word', ipa: '/skuːl/',
      meaning_en: 'A place where children learn.', meaning_pt: 'escola',
      register: 'neutral', freq: 'high',
      usage_note: '/sk/ no começo, uma sílaba só. Compare com "escola", que tem três.',
      common_errors: ['eschool', 'iscool'],
      examples: [
        { en: 'She goes to school at eight.', pt: 'Ela vai para a escola às oito.' },
        { en: 'I learned it at school.', pt: 'Aprendi isso na escola.' }
      ]
    }
  ],

  recycled: ['LEX-p0-slowly', 'LEX-p0-alittle', 'LEX-trv-takeoff'],

  pronunciation: {
    focus: 'Epêntese — a vogal que o português insere e o inglês não tem',
    tip_pt: 'Truque físico: para o final, pare o ar bruscamente e prenda a respiração meio segundo antes de soltar. Para o começo com s, comece o som antes de abrir a boca — sopre o /s/ e só depois posicione a consoante. Grave-se e ouça: você vai escutar a vogal extra que não percebe ao falar.',
    minimal_pairs: [
      { a: 'stop', b: 'estop', ipa_a: '/stɒp/', ipa_b: '/isˈtɒp/', pt: '1 sílaba × 2 sílabas' },
      { a: 'school', b: 'eschool', ipa_a: '/skuːl/', ipa_b: '/isˈkuːl/', pt: 'nada antes do /s/' },
      { a: 'desk', b: 'deski', ipa_a: '/desk/', ipa_b: '/ˈdeski/', pt: 'nada depois do /k/' },
      { a: 'want', b: 'wanti', ipa_a: '/wɒnt/', ipa_b: '/ˈwɒnti/', pt: 'corte no /t/' },
      { a: 'help', b: 'helpi', ipa_a: '/help/', ipa_b: '/ˈhelpi/', pt: 'corte no /p/' }
    ],
    sentence: 'I want to stop and speak to the student at the front desk.'
  },

  l1: [
    {
      id: 'L1-epenthesis-final', category: 'phonology',
      pt_trigger: 'Falar "desk", "want", "help".', wrong: 'deski · wanti · helpi',
      correct_forms: ['desk /desk/', 'want /wɒnt/', 'help /help/'],
      why_pt: 'O português quase não tem palavra terminada em consoante oclusiva. A boca resolve inserindo /i/. Como isso acrescenta uma sílaba, o ouvinte deixa de reconhecer a palavra.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-pro-desk', 'LEX-pro-want', 'LEX-pro-help']
    },
    {
      id: 'L1-epenthesis-initial', category: 'phonology',
      pt_trigger: 'Falar "stop", "school", "speak".', wrong: 'estop · eschool · espeak',
      correct_forms: ['stop /stɒp/', 'school /skuːl/', 'speak /spiːk/'],
      why_pt: 'Português não começa palavra com s + consoante — daí "escola", "estádio", "espanhol". A boca insere o /e/ automaticamente em inglês.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-pro-stop', 'LEX-pro-school', 'LEX-pro-speak']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas tem DUAS sílabas em inglês?', options: ['desk', 'school', 'student', 'help'], answer: 'student', why: 'STU-dent. As outras têm uma só — se você ouve duas, é a vogal extra.' },
    { prompt: 'Qual NÃO começa com o grupo /s/ + consoante?', options: ['stop', 'speak', 'school', 'help'], answer: 'help', why: 'Começa com /h/. As outras três exigem o ataque /st/, /sp/, /sk/ sem vogal antes.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga que você precisa parar no banco. Preste atenção ao final de "stop".', must_use: 'LEX-pro-stop', models: ['I need to stop at the bank.', 'Can we stop here?'] },
    { scaffold: 'mid', situation_pt: 'Peça ajuda a alguém no balcão da recepção — as duas palavras difíceis numa frase só.', must_use: 'LEX-pro-desk', models: ['Can you help me at the front desk?', 'I need some help — is the front desk over there?'] },
    { scaffold: 'low', situation_pt: 'Escreva uma frase que junte pelo menos três das palavras do módulo e diga em voz alta três vezes.', must_use: 'LEX-pro-school', models: ['The student wants to stop at the school desk.', 'I want to speak to a student at the school.'] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I want to stop and speak to the student at the front desk. It's cold outside, so I need some help with my coat. School starts at eight.",
    translation_pt: 'Quero parar e falar com o estudante no balcão da recepção. Está frio lá fora, então preciso de ajuda com o casaco. A aula começa às oito.',
    tips_pt: 'Grave a sua versão e ouça caçando as vogais extras. Elas são audíveis na gravação e invisíveis enquanto você fala — por isso a gravação é obrigatória neste módulo.'
  },

  resources: [
    {
      title: 'BBC Learning English — Pronunciation: consonant sounds', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A1–B1', duration: '2 min', accent: 'BrE', transcript: true,
      why_pt: 'Vídeos curtos mostrando a boca por dentro para cada som. Ver a posição da língua resolve o que a explicação escrita não resolve.'
    },
    {
      title: 'Youglish — ouça "desk" em centenas de vídeos reais', provider: 'youtube', media: 'video', role: 'listening',
      url: 'https://youglish.com/pronounce/desk/english',
      level: 'Todos', duration: '5 min', accent: 'variado', transcript: true,
      why_pt: 'Ouvir a mesma palavra em dezenas de vozes e contextos treina a percepção muito mais rápido do que ouvir um áudio isolado dez vezes.'
    }
  ],
  // Sem recurso externo de shadowing aqui de propósito: em A1–A2, o próprio áudio da
  // plataforma (acima) já é a fonte recomendada pelo Doc 6 §3.2 — controle total do ritmo
  // e dos sons-alvo, o que nenhuma fonte externa oferece para pares mínimos específicos.
});
