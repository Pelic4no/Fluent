/* PRO-A1-01 · The Sounds English Has and Portuguese Doesn't (A1) — categoria PRO, panorama
   Variante "Pronunciation Lab" do Documento 4 §4: sem tarefa de produção
   escrita. Este módulo é o mapa; os módulos seguintes de PRO (/θ/-/ð/,
   epêntese, acento) aprofundam cada ponto marcado aqui. */
Content.register({
  id: 'PRO-A1-01',
  minutes: 12, difficulty: 1,

  objectives: [
    { en: 'I can name the main sound differences between English and Portuguese.', pt: 'Consigo nomear as principais diferenças de som entre inglês e português.', skill: 'listening' },
    { en: 'I can hear five sounds that do not exist in Portuguese.', pt: 'Consigo ouvir cinco sons que não existem em português.', skill: 'listening' },
    { en: 'I can predict which of my own mistakes come from my mouth, not from not knowing the word.', pt: 'Consigo prever quais dos meus erros vêm da boca, não de não saber a palavra.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Pense num som do inglês que sua boca simplesmente recusa a fazer direito. Qual é?',
    prompt_en: 'Think of an English sound your mouth just refuses to get right. Which one?',
    options: ['O "th" de think', 'O "r" de right', 'O final de -ing', 'Não sei dizer']
  },

  audio: {
    accent: 'AmE', wpm: 105,
    lines: [
      { speaker: 'Teacher', text: 'Say "think". Now say "sink". Different words, right?' },
      { speaker: 'You', text: 'Think. Sink. Yes, different.', me: true },
      { speaker: 'Teacher', text: 'Good — but most Brazilian learners make them sound the same.' },
      { speaker: 'Teacher', text: 'Now say "ship". Now say "sheep".' },
      { speaker: 'You', text: 'Ship. Sheep.', me: true },
      { speaker: 'Teacher', text: "Same problem — Portuguese doesn't separate those two vowels." },
      { speaker: 'Teacher', text: "It's not that your English is bad. It's that your mouth learned a different set of sounds, twenty years before English arrived." },
      { speaker: 'You', text: "So it's not about vocabulary at all.", me: true },
      { speaker: 'Teacher', text: 'Exactly. You can know a word perfectly and still say it wrong — because your mouth was never trained to make that sound.' },
      { speaker: 'You', text: 'That actually makes me feel better.', me: true },
      { speaker: 'Teacher', text: "It should. It means the fix isn't more vocabulary. It's five specific sounds." }
    ]
  },

  text: {
    genre: 'article', title: 'Your accent is not a knowledge problem', coverage: 96,
    body: [
      'Here is something almost nobody explains clearly: a foreign accent is not a sign that you know less English. It is a sign that your mouth was trained, in early childhood, to produce the sounds of Portuguese — and only those sounds. English asks it to do things it was never built for.',
      'This module is a map, not a fix. Five gaps cause most of the trouble, and the rest of this course comes back to each one in its own lab.',
      'The first is [[/θ/ and /ð/]] — the two "th" sounds, as in think and this. Portuguese has neither, so the mouth substitutes /f/, /s/ or /d/.',
      'The second is the [[ship/sheep]] pair — short /ɪ/ versus long /iː/. Portuguese treats both as one vowel, "i", so the two English words can sound identical from a Brazilian mouth, even though they mean completely different things.',
      'The third is consonants at the end of a word — stop, work, desk. Portuguese syllables almost always end in a vowel, so the mouth wants to add one: "stopi", "worki". English wants the sound to stop dead, with nothing after it.',
      'The fourth is word stress — where the beat of a word falls. Portuguese marks it lightly; English marks it hard, and moving it can make a whole word unrecognisable.',
      'The fifth is the "h" sound, as in house or happy. Portuguese has no aspirated /h/ — the closest sound it has is the throat-scraping "r" of "carro" — and learners either skip the English /h/ entirely or replace it with that throat sound.',
      'None of this is corrected by studying more words. It is corrected the way a musician tunes an instrument: by hearing the target sound clearly, and then training the mouth, one sound at a time, until it becomes {{automatic}}.'
    ],
    glossary: [
      { word: 'automatic', en: 'done without needing to think about it', pt: 'automático, sem esforço consciente' }
    ],
    translation_pt: 'Eis algo que quase ninguém explica claramente: sotaque estrangeiro não é sinal de que você sabe menos inglês. É sinal de que sua boca foi treinada, na primeira infância, para produzir os sons do português — e só esses sons. O inglês pede que ela faça coisas para as quais nunca foi construída. Este módulo é um mapa, não um conserto. Cinco lacunas causam a maior parte do problema, e o resto do curso volta a cada uma delas em seu próprio laboratório. A primeira são /θ/ e /ð/ — os dois sons de "th", como em think e this. O português não tem nenhum dos dois, então a boca substitui por /f/, /s/ ou /d/. A segunda é o par ship/sheep — /ɪ/ curto contra /iː/ longo. O português trata as duas como uma vogal só, "i", então as duas palavras inglesas podem soar idênticas numa boca brasileira, mesmo significando coisas completamente diferentes. A terceira são consoantes no final da palavra — stop, work, desk. As sílabas do português quase sempre terminam em vogal, então a boca quer acrescentar uma: "stopi", "worki". O inglês quer que o som pare seco, sem nada depois. A quarta é o acento tônico — onde cai a batida da palavra. O português marca isso de leve; o inglês marca com força, e mudar o lugar pode tornar a palavra inteira irreconhecível. A quinta é o som de "h", como em house ou happy. O português não tem um /h/ aspirado — o som mais próximo que tem é o "r" raspado de "carro" — e os aprendizes ou pulam o /h/ inglês inteiramente ou o substituem por esse som de garganta. Nada disso se corrige estudando mais palavras. Corrige-se do jeito que um músico afina um instrumento: ouvindo o som-alvo com clareza, e depois treinando a boca, um som de cada vez, até virar automático.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the main claim of the text?',
      options: [
        { text: 'A foreign accent means you need to learn more vocabulary.', correct: false },
        { text: 'A foreign accent comes from mouth training, not from lack of knowledge.', correct: true, feedback: 'É exatamente o ponto central: a boca aprendeu outro conjunto de sons.' },
        { text: 'It is impossible to fix a foreign accent.', correct: false }
      ], answer: 'A foreign accent comes from mouth training, not from lack of knowledge.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why can "ship" and "sheep" sound the same from a Brazilian mouth?',
      options: [
        { text: 'Because Portuguese treats both vowels as one sound.', correct: true },
        { text: 'Because the two words are spelled similarly.', correct: false },
        { text: 'Because Brazilians never studied vowels.', correct: false }
      ], answer: 'Because Portuguese treats both vowels as one sound.', evidence: 'Portuguese treats both as one vowel, "i"'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does a word like "stop" tend to become "stopi"?',
      options: [
        { text: 'Because Portuguese syllables almost always end in a vowel.', correct: true },
        { text: 'Because English speakers pronounce it that way too.', correct: false },
        { text: 'Because it is easier to spell.', correct: false }
      ], answer: 'Because Portuguese syllables almost always end in a vowel.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'What comparison does the writer use to explain how to fix these sounds?',
      options: [
        { text: 'Learning a new language from scratch.', correct: false },
        { text: 'A musician tuning an instrument.', correct: true },
        { text: 'Memorising a dictionary.', correct: false }
      ], answer: 'A musician tuning an instrument.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says this module will fix the five sounds by itself.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'This module is a map, not a fix.'
    }
  ],

  items: [
    {
      id: 'LEX-pro1-thinkthis', form: 'think, this', type: 'single_word', ipa: '/θɪŋk/ · /ðɪs/',
      meaning_en: 'The two "th" sounds — voiceless and voiced.', meaning_pt: 'os dois sons de "th" — sem voz e com voz',
      register: 'neutral', freq: 'high',
      usage_note: 'Língua entre os dentes nos dois. "think" é soprado, "this" tem voz. Aprofundado inteiro em PRO-A1-02.',
      common_errors: ['fink / sink', 'dis'],
      examples: [
        { en: 'I think this is right.', pt: 'Acho que isso está certo.' },
        { en: 'This is what I think.', pt: 'É isso que eu acho.' }
      ]
    },
    {
      id: 'LEX-pro1-shipsheep', form: 'ship, sheep', type: 'single_word', ipa: '/ʃɪp/ · /ʃiːp/',
      meaning_en: 'A boat, and the animal that gives wool.', meaning_pt: 'navio, e o animal que dá lã',
      register: 'neutral', freq: 'high',
      usage_note: '/ɪ/ é curto e relaxado; /iː/ é longo e tenso. O português só tem o segundo. Confundir os dois muda palavras inteiras: "I live" /lɪv/ × "I leave" /liːv/.',
      common_errors: ['ship = sheep (mesmo som)'],
      cloze: 'ship',
      examples: [
        { en: 'The ship left the port.', pt: 'O navio saiu do porto.' },
        { en: 'The sheep are in the field.', pt: 'As ovelhas estão no campo.' }
      ]
    },
    {
      id: 'LEX-pro1-livelive', form: 'live, leave', type: 'single_word', ipa: '/lɪv/ · /liːv/',
      meaning_en: 'To reside somewhere; to depart.', meaning_pt: 'morar; partir',
      register: 'neutral', freq: 'high',
      usage_note: 'O mesmo par de vogais de ship/sheep, agora em dois verbos comuns. Confundi-los pode inverter o sentido de uma frase inteira.',
      common_errors: ['live = leave (mesmo som)'],
      cloze: 'live',
      examples: [
        { en: 'I live in São Paulo.', pt: 'Eu moro em São Paulo.' },
        { en: 'The train will leave at six.', pt: 'O trem vai partir às seis.' }
      ]
    },
    {
      id: 'LEX-pro1-stop', form: 'stop, work, desk', type: 'single_word', ipa: '/stɒp/ · /wɜːk/ · /desk/',
      meaning_en: 'Words ending in a consonant with no vowel after it.', meaning_pt: 'palavras que terminam em consoante, sem vogal depois',
      register: 'neutral', freq: 'high',
      usage_note: 'A sílaba fecha no consoante e para — nada de vogal de apoio no final. Aprofundado em PRO-A1-03.',
      common_errors: ['stopi', 'worki', 'deski'],
      cloze: 'stop',
      examples: [
        { en: 'Stop right there.', pt: 'Pare bem aí.' },
        { en: 'I need to finish this work.', pt: 'Preciso terminar esse trabalho.' }
      ]
    },
    {
      id: 'LEX-pro1-photograph', form: 'PHOtograph, phoTOgrapher', type: 'single_word', ipa: "/ˈfəʊtəɡrɑːf/ · /fəˈtɒɡrəfə/",
      meaning_en: 'The same root, stress in a different place, in a related word.', meaning_pt: 'a mesma raiz, com o acento em outro lugar, numa palavra parente',
      register: 'neutral', freq: 'mid',
      usage_note: 'O acento pula de sílaba quando o sufixo muda — e isso muda até a vogal que se ouve. Aprofundado inteiro em PRO-A1-04.',
      common_errors: ['photoGRAPH', 'PHOtographer'],
      cloze: 'photograph',
      examples: [
        { en: "Can you take a PHOtograph?", pt: 'Você pode tirar uma foto?' },
        { en: "She's a professional phoTOgrapher.", pt: 'Ela é fotógrafa profissional.' }
      ]
    },
    {
      id: 'LEX-pro1-house', form: 'house, happy, hungry', type: 'single_word', ipa: '/haʊs/ · /ˈhæpi/ · /ˈhʌŋɡri/',
      meaning_en: 'Words starting with the aspirated /h/.', meaning_pt: 'palavras que começam com o /h/ aspirado',
      register: 'neutral', freq: 'high',
      usage_note: 'É um sopro de ar, não o "rr" raspado de "carro" nem o "r" fraco de "para". Se está saindo som de garganta, está errado; se não sai nada, também.',
      common_errors: ['rouse (com R raspado)', "'ouse (sem nada)"],
      cloze: 'house',
      examples: [
        { en: "That's a beautiful house.", pt: 'Essa é uma casa bonita.' },
        { en: "I'm happy to help.", pt: 'Fico feliz em ajudar.' }
      ]
    },
    {
      id: 'LEX-pro1-itsnotaboutwords', form: "It's not about vocabulary", type: 'chunk', ipa: "/ɪts nɒt əˈbaʊt vəˈkæbjələri/",
      meaning_en: 'Say that a mistake is about pronunciation, not word choice.', meaning_pt: 'Não é sobre vocabulário',
      register: 'informal', freq: 'mid', functions: ['explaining'],
      usage_note: 'Frase útil para você mesmo, ao diagnosticar um erro: se a palavra está certa mas o som sai errado, o problema é de boca, não de conhecimento.',
      examples: [
        { en: "So it's not about vocabulary at all.", pt: 'Então não é sobre vocabulário de jeito nenhum.' },
        { en: "It's not about vocabulary — it's about the sound.", pt: 'Não é sobre vocabulário — é sobre o som.' }
      ]
    },
    {
      id: 'LEX-pro1-mymouthwasnever', form: 'My mouth was never trained to', type: 'chunk',
      pattern: 'My mouth was never trained to + [VERBO]',
      ipa: '/maɪ ˈmaʊθ wəz ˈnevə treɪnd tuː/',
      meaning_en: 'Explain a pronunciation gap without blaming yourself.', meaning_pt: 'Minha boca nunca foi treinada para',
      register: 'informal', freq: 'low', functions: ['explaining'],
      usage_note: 'Um jeito de descrever o próprio sotaque sem culpa: é treino de músculo, não falha de caráter.',
      examples: [
        { en: 'My mouth was never trained to make that sound.', pt: 'Minha boca nunca foi treinada para fazer esse som.' },
        { en: "It's hard because my mouth was never trained to do this.", pt: 'É difícil porque minha boca nunca foi treinada para isso.' }
      ]
    },
    {
      id: 'LEX-pro1-thatmakessense', form: 'That actually makes me feel better', type: 'chunk',
      ipa: '/ðæt ˈæktʃuəli ˈmeɪks miː fiːl ˈbetə/',
      meaning_en: 'React with relief to a reassuring explanation.', meaning_pt: 'Isso realmente me deixa mais tranquilo',
      register: 'informal', freq: 'mid', functions: ['reacting'],
      usage_note: '"actually" aqui reforça surpresa genuína, não contradição — cuidado para não confundir com "na verdade" de contraponto.',
      examples: [
        { en: 'That actually makes me feel better.', pt: 'Isso realmente me deixa mais tranquilo.' },
        { en: 'Knowing it happens to everyone actually helps.', pt: 'Saber que acontece com todo mundo realmente ajuda.' }
      ]
    },
    {
      id: 'LEX-pro1-onesoundatatime', form: 'one sound at a time', type: 'chunk', ipa: '/wʌn ˈsaʊnd ət ə ˈtaɪm/',
      meaning_en: 'Work on a single pronunciation target gradually.', meaning_pt: 'um som de cada vez',
      register: 'neutral', freq: 'low', functions: ['describing'],
      usage_note: 'Padrão produtivo: "one step at a time", "one day at a time". Útil para descrever qualquer progresso gradual.',
      examples: [
        { en: 'You train the mouth one sound at a time.', pt: 'Você treina a boca um som de cada vez.' },
        { en: "Let's do this one sound at a time.", pt: 'Vamos fazer isso um som de cada vez.' }
      ]
    }
  ],

  recycled: ['LEX-p0-thankyou', 'LEX-fun-isee', 'LEX-ptx2-itsreallygood', 'LEX-pol-couldyou', 'LEX-day4-imtheyoungest'],

  pronunciation: {
    focus: 'Os cinco pontos cegos do português falante de inglês',
    tip_pt: 'Este módulo é o panorama; cada ponto tem um laboratório próprio mais à frente. Por agora, o objetivo é só OUVIR a diferença — não precisa produzir perfeitamente ainda. Ouça cada par de exemplos e tente notar: é vogal curta contra longa? consoante que devia parar seca? acento que pulou de lugar?',
    minimal_pairs: [
      { a: 'think', b: 'sink', ipa_a: '/θɪŋk/', ipa_b: '/sɪŋk/', pt: '/θ/ que o português não tem' },
      { a: 'ship', b: 'sheep', ipa_a: '/ʃɪp/', ipa_b: '/ʃiːp/', pt: 'vogal curta × longa' },
      { a: 'live', b: 'leave', ipa_a: '/lɪv/', ipa_b: '/liːv/', pt: 'o mesmo par, em verbos' },
      { a: 'stop', b: 'stopi (✗)', ipa_a: '/stɒp/', ipa_b: '/ˈstɒpi/ ✗', pt: 'consoante final sem vogal de apoio' },
      { a: 'house', b: "'ouse (✗)", ipa_a: '/haʊs/', ipa_b: '/aʊs/ ✗', pt: '/h/ aspirado que não pode sumir' }
    ],
    sentence: 'I think this ship needs to stop at the house on the hill.'
  },

  l1: [
    {
      id: 'L1-panorama-th', category: 'phonology',
      pt_trigger: 'think, this', wrong: 'fink / sink, dis',
      correct_forms: ['think /θɪŋk/', 'this /ðɪs/'],
      why_pt: 'O português não tem /θ/ nem /ð/ e substitui pelo som mais próximo que conhece. Detalhado em PRO-A1-02.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro1-thinkthis']
    },
    {
      id: 'L1-panorama-vowel', category: 'phonology',
      pt_trigger: 'ship, sheep (soam iguais)', wrong: 'ship = sheep',
      correct_forms: ['ship /ʃɪp/ (curto)', 'sheep /ʃiːp/ (longo)'],
      why_pt: 'O português tem uma vogal "i" só; o inglês tem duas, e a diferença de duração muda o significado da palavra inteira.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-pro1-shipsheep', 'LEX-pro1-livelive']
    },
    {
      id: 'L1-panorama-epenthesis', category: 'phonology',
      pt_trigger: 'stop, work', wrong: 'stopi, worki',
      correct_forms: ['stop /stɒp/', 'work /wɜːk/'],
      why_pt: 'Sílabas em português quase sempre terminam em vogal, então a boca brasileira insere uma vogal fantasma no final de palavras inglesas que terminam em consoante. Detalhado em PRO-A1-03.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro1-stop']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual par NÃO é um par mínimo de vogal curta × longa?', options: ['ship / sheep', 'live / leave', 'think / this', 'sit / seat'], answer: 'think / this', why: 'Esse par é sobre /θ/ × /ð/ — voz ligada ou desligada —, não sobre duração de vogal.' },
    { prompt: 'Qual destes problemas NÃO é mencionado no texto?', options: ['Consoante final sem vogal de apoio', 'Acento tônico no lugar errado', 'Ordem das palavras na frase', 'O /h/ aspirado'], answer: 'Ordem das palavras na frase', why: 'O texto fala só de sons — os cinco pontos cegos fonológicos, não de gramática ou ordem de palavras.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um amigo pergunta por que você às vezes troca "ship" e "sheep". Explique com suas palavras.', must_use: 'LEX-pro1-shipsheep', models: ['In Portuguese, ship and sheep sound almost the same to me.', "I mix up ship and sheep because Portuguese only has one of those vowels."] },
    { scaffold: 'mid', situation_pt: 'Explique por que seu sotaque não significa que você sabe pouco inglês.', must_use: 'LEX-pro1-itsnotaboutwords', models: ["It's not about vocabulary — my mouth just wasn't trained for these sounds.", "Honestly, it's not about vocabulary at all."] },
    { scaffold: 'low', situation_pt: 'Alguém te dá essa explicação sobre sotaque pela primeira vez. Reaja.', must_use: 'LEX-pro1-thatmakessense', models: ['That actually makes me feel better about it.', "Wow, that actually makes me feel better — I always thought it was my vocabulary."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "It's not about vocabulary. My mouth was never trained to make these sounds — think, ship, stop, house. You train it one sound at a time, and eventually it becomes automatic. That actually makes me feel better.",
    translation_pt: 'Não é sobre vocabulário. Minha boca nunca foi treinada para fazer esses sons — think, ship, stop, house. Você a treina um som de cada vez, e no fim vira automático. Isso realmente me deixa mais tranquilo.',
    tips_pt: 'Este trecho junta os cinco pontos cegos numa frase só. Não se cobre perfeição agora — o objetivo é notar cada um deles passando pela sua boca, para reconhecê-los quando os módulos seguintes aprofundarem cada um.'
  },

  resources: [
    {
      title: 'Youglish — busque "ship" e "sheep"', provider: 'youglish', media: 'video', role: 'listening',
      url: 'https://youglish.com/',
      level: 'A1–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Centenas de falantes reais dizendo a mesma palavra, com legenda sincronizada — o laboratório de percepção ideal para calibrar o ouvido nos cinco pontos deste módulo.'
    },
    {
      title: 'BBC Learning English — Sounds of English', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A1–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Série curta que mostra a boca em close para cada som — apoio visual valioso para quem está mapeando os sons pela primeira vez.'
    },
    {
      title: 'VOA Learning English — Pronunciation practice', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1581',
      level: 'A1–A2', duration: '4 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor só, ritmo lento, transcrição exata — condições ideais para o primeiro shadowing da categoria PRO.'
    }
  ]
});
