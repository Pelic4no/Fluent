/* PRO-A1-02 · /θ/ and /ð/: think, this (A1) — categoria PRO, espinha dorsal
   Variante "Pronunciation Lab" do Documento 4 §4: sem tarefa de produção
   escrita, o peso vai todo para percepção, pares mínimos e shadowing. */
Content.register({
  id: 'PRO-A1-02',
  minutes: 11, difficulty: 2,

  objectives: [
    { en: 'I can hear the difference between think and sink.', pt: 'Consigo ouvir a diferença entre think e sink.', skill: 'listening' },
    { en: 'I can produce /θ/ and /ð/ with my tongue between my teeth.', pt: 'Consigo produzir /θ/ e /ð/ com a língua entre os dentes.', skill: 'speaking_production' },
    { en: 'I can say the ten most frequent th-words without stopping to think.', pt: 'Consigo dizer as dez palavras com th mais frequentes sem travar.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Diga "thank you" em voz alta agora. Onde está a ponta da sua língua no primeiro som?',
    prompt_en: 'Where is the tip of your tongue in the first sound of "thank you"?',
    options: ['Atrás dos dentes de cima', 'Entre os dentes, aparecendo um pouco', 'No céu da boca', 'Não sei dizer']
  },

  audio: {
    accent: 'BrE', wpm: 105,
    lines: [
      { speaker: 'Teacher', text: 'Listen: think, thing, three, thanks. Now: this, that, they, mother.' },
      { speaker: 'Teacher', text: 'The first four are voiceless. Only air comes out.' },
      { speaker: 'Teacher', text: 'The last four are voiced. Your throat vibrates.' },
      { speaker: 'You', text: 'Think… this. Think… this.', me: true },
      { speaker: 'Teacher', text: 'Good. Both have the tongue in the same place — between the teeth.' },
      { speaker: 'Teacher', text: 'Now the hard part: think and sink. Thing and sing. Three and free.' },
      { speaker: 'You', text: 'Think, sink. Thing, sing. Three, free.', me: true },
      { speaker: 'Teacher', text: 'And a full sentence: I think this is the third thing they said.' },
      { speaker: 'You', text: 'I think this is the third thing they said.', me: true },
      { speaker: 'Teacher', text: "Slowly. Let the tongue come out. Nobody will laugh — it's what English does." }
    ]
  },

  text: {
    genre: 'article', title: 'The sound that feels wrong until it does not', coverage: 95,
    body: [
      'Portuguese has no /θ/ and no /ð/. Your mouth has never needed them, so it substitutes the closest thing it knows: /t/, /f/ or /s/ for [[think]], and /d/ for [[this]]. "I think this" becomes "I fink dis", and nobody corrects you, because they still understand.',
      'That is exactly the problem. A mistake that never blocks communication never gets fixed on its own. It just stays, for thirty years.',
      'The physical instruction is embarrassingly simple. Put the tip of your tongue lightly between your teeth — it should be visible if someone is watching — and blow. That is [[three]]. Keep the tongue in the same place, and turn your voice on. That is [[they]].',
      'The two sounds are the same {{gesture}}. The only difference is whether your throat vibrates. Put a finger on your throat and say "think" and then "this": the first is silent, the second buzzes.',
      'It will feel exaggerated for about a week. It is not. English speakers really do put their tongue out, dozens of times a minute — "the" alone is the most frequent word in the language.'
    ],
    glossary: [
      { word: 'gesture', en: 'a movement of part of the body', pt: 'gesto, movimento' }
    ],
    translation_pt: 'O português não tem /θ/ nem /ð/. Sua boca nunca precisou deles, então ela substitui pelo mais próximo que conhece: /t/, /f/ ou /s/ para "think", e /d/ para "this". "I think this" vira "I fink dis", e ninguém corrige, porque continuam entendendo. Esse é exatamente o problema. Um erro que nunca bloqueia a comunicação nunca se corrige sozinho. Ele simplesmente fica, por trinta anos. A instrução física é constrangedoramente simples. Ponha a ponta da língua levemente entre os dentes — ela deve ficar visível para quem olha — e sopre. Isso é "three". Mantenha a língua no mesmo lugar e ligue a voz. Isso é "they". Os dois sons são o mesmo gesto. A única diferença é se a garganta vibra. Ponha o dedo na garganta e diga "think" e depois "this": o primeiro é silencioso, o segundo zumbe. Vai parecer exagerado por uma semana mais ou menos. Não é. Falantes de inglês realmente põem a língua para fora, dezenas de vezes por minuto — só "the" já é a palavra mais frequente da língua.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer say this mistake never fixes itself?',
      options: [
        { text: 'Because it never stops people understanding you.', correct: true, feedback: 'Isso: erro que não atrapalha não recebe correção, e sem correção não muda.' },
        { text: 'Because it is impossible to learn.', correct: false },
        { text: 'Because teachers do not teach it.', correct: false }
      ], answer: 'Because it never stops people understanding you.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the only difference between /θ/ and /ð/?',
      options: [
        { text: 'The position of the tongue.', correct: false, feedback: 'A língua fica no MESMO lugar nos dois.' },
        { text: 'Whether the throat vibrates.', correct: true },
        { text: 'How wide you open your mouth.', correct: false }
      ], answer: 'Whether the throat vibrates.', evidence: 'The only difference is whether your throat vibrates.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which sounds does Portuguese use instead?',
      options: [
        { text: '/t/, /f/, /s/ and /d/', correct: true },
        { text: '/p/ and /b/', correct: false },
        { text: '/k/ and /g/', correct: false }
      ], answer: '/t/, /f/, /s/ and /d/'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks putting your tongue out looks silly and you should avoid it.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'It will feel exaggerated for about a week. It is not.'
    }
  ],

  items: [
    {
      id: 'LEX-pro2-think', form: 'think', type: 'single_word', ipa: '/θɪŋk/',
      meaning_en: 'Have an opinion; use your mind.', meaning_pt: 'achar, pensar',
      register: 'neutral', freq: 'high',
      usage_note: 'Língua entre os dentes e sopro, sem voz. "fink" e "sink" são as duas substituições brasileiras mais comuns — e "sink" é uma palavra de verdade, o que gera confusão real.',
      common_errors: ['fink', 'sink', 'tink'],
      examples: [
        { en: 'I think this is the right one.', pt: 'Acho que é esse.' },
        { en: 'What do you think?', pt: 'O que você acha?' }
      ]
    },
    {
      id: 'LEX-pro2-thing', form: 'thing', type: 'single_word', ipa: '/θɪŋ/',
      meaning_en: 'An object or a matter you do not name exactly.', meaning_pt: 'coisa',
      register: 'neutral', freq: 'high',
      usage_note: 'Começa com /θ/ e termina com /ŋ/ — sem o "g" solto no fim. Nem "thingui" nem "sing".',
      common_errors: ['sing', 'thingui', 'fing'],
      examples: [
        { en: 'One more thing before you go.', pt: 'Mais uma coisa antes de você ir.' },
        { en: 'That thing on the table is mine.', pt: 'Aquela coisa na mesa é minha.' }
      ]
    },
    {
      id: 'LEX-pro2-three', form: 'three', type: 'single_word', ipa: '/θriː/',
      meaning_en: 'The number 3.', meaning_pt: 'três',
      register: 'neutral', freq: 'high',
      usage_note: 'O par com "free" atrapalha de verdade: "three days" e "free days" significam coisas diferentes. Sopre com a língua entre os dentes antes do /r/.',
      common_errors: ['free', 'tree'],
      examples: [
        { en: 'I have three brothers.', pt: 'Tenho três irmãos.' },
        { en: 'It costs three pounds.', pt: 'Custa três libras.' }
      ]
    },
    {
      id: 'LEX-pro2-thanks', form: 'thanks', type: 'single_word', ipa: '/θæŋks/',
      meaning_en: 'Short way to say thank you.', meaning_pt: 'obrigado(a)',
      register: 'informal', freq: 'high',
      usage_note: 'A palavra com /θ/ que você mais vai dizer na vida. Se só uma sair certa, que seja esta.',
      common_errors: ['tanks', 'fanks', 'sanks'],
      examples: [
        { en: 'Thanks for your help.', pt: 'Obrigado pela ajuda.' },
        { en: 'Thanks, see you tomorrow.', pt: 'Obrigado, até amanhã.' }
      ]
    },
    {
      id: 'LEX-pro2-birthday', form: 'birthday', type: 'single_word', ipa: '/ˈbɜːθdeɪ/',
      meaning_en: 'The day you were born, celebrated each year.', meaning_pt: 'aniversário',
      register: 'neutral', freq: 'high',
      usage_note: 'O /θ/ vem no MEIO, colado num /d/. Não pare entre os dois: a língua sai para o /θ/ e volta para o /d/ num movimento só.',
      common_errors: ['birdday', 'birfday'],
      examples: [
        { en: 'Happy birthday!', pt: 'Feliz aniversário!' },
        { en: "It's my birthday on Sunday.", pt: 'Meu aniversário é domingo.' }
      ]
    },
    {
      id: 'LEX-pro2-this', form: 'this', type: 'single_word', ipa: '/ðɪs/',
      meaning_en: 'The thing near you.', meaning_pt: 'este, isto',
      register: 'neutral', freq: 'high',
      usage_note: 'Mesma língua entre os dentes de "think", mas AGORA com voz. Ponha o dedo na garganta: tem que vibrar.',
      common_errors: ['dis', 'zis'],
      examples: [
        { en: 'This is my brother.', pt: 'Este é meu irmão.' },
        { en: 'How much is this?', pt: 'Quanto custa isto?' }
      ]
    },
    {
      id: 'LEX-pro2-that', form: 'that', type: 'single_word', ipa: '/ðæt/',
      meaning_en: 'The thing further away, or the one already mentioned.', meaning_pt: 'aquele, aquilo, que',
      register: 'neutral', freq: 'high',
      usage_note: 'Na fala rápida vira /ðət/ e quase sujeita ao apagamento — mas o /ð/ sobrevive. "dat" entrega o sotaque na hora.',
      common_errors: ['dat', 'zat'],
      examples: [
        { en: "That's a good idea.", pt: 'Essa é uma boa ideia.' },
        { en: 'I know that place.', pt: 'Conheço aquele lugar.' }
      ]
    },
    {
      id: 'LEX-pro2-they', form: 'they', type: 'single_word', ipa: '/ðeɪ/',
      meaning_en: 'The people or things already mentioned.', meaning_pt: 'eles, elas',
      register: 'neutral', freq: 'high',
      usage_note: 'O par com "day" é traiçoeiro: "they came" e "day came" são frases diferentes. /ð/ com voz, não /d/.',
      common_errors: ['day', 'dey'],
      examples: [
        { en: 'They live near the park.', pt: 'Eles moram perto do parque.' },
        { en: 'They said it was free.', pt: 'Eles disseram que era de graça.' }
      ]
    },
    {
      id: 'LEX-pro2-mother', form: 'mother', type: 'single_word', ipa: '/ˈmʌðə/',
      meaning_en: 'Your female parent.', meaning_pt: 'mãe',
      register: 'neutral', freq: 'high',
      usage_note: '/ð/ no meio da palavra, entre duas vogais — a posição mais fácil para começar a treinar, porque a língua já está solta. Vale também para father, brother, other, weather.',
      common_errors: ['moder', 'mozer'],
      examples: [
        { en: 'My mother lives in São Paulo.', pt: 'Minha mãe mora em São Paulo.' },
        { en: 'I called my mother yesterday.', pt: 'Liguei para minha mãe ontem.' }
      ]
    },
    {
      id: 'LEX-pro2-the', form: 'the', type: 'single_word', ipa: '/ðə/ · /ðiː/',
      meaning_en: 'The definite article.', meaning_pt: 'o, a, os, as',
      register: 'neutral', freq: 'high',
      usage_note: 'A palavra mais frequente do inglês, e ela começa com o som que o português não tem — por isso o /ð/ paga tanto. /ðə/ antes de consoante, /ðiː/ antes de vogal: the book /ðə/, the apple /ðiː/.',
      common_errors: ['de', 'ze'],
      examples: [
        { en: 'The book on the table is mine.', pt: 'O livro na mesa é meu.' },
        { en: 'Close the door, please.', pt: 'Feche a porta, por favor.' }
      ]
    }
  ],

  recycled: ['LEX-p0-thankyou', 'LEX-fun-isthatright', 'LEX-fun-somethinglikethat', 'LEX-fun-onemorething', 'LEX-ptx2-thereis'],

  pronunciation: {
    focus: 'As duas fricativas dentais: /θ/ sem voz e /ð/ com voz',
    tip_pt: 'Ponha a ponta da língua LEVEMENTE entre os dentes — não morda, só encoste — e sopre. Isso é /θ/ (think, three, thanks). Sem tirar a língua do lugar, ligue a voz: agora é /ð/ (this, they, mother). Teste com o dedo na garganta: /θ/ não vibra, /ð/ vibra. Regra prática que resolve 90% dos casos: se a palavra é gramatical e curta (the, this, that, they, them, there, then), o som é com voz; se é uma palavra de conteúdo (think, thing, three, thanks, birthday), é sem voz.',
    minimal_pairs: [
      { a: 'think', b: 'sink', ipa_a: '/θɪŋk/', ipa_b: '/sɪŋk/', pt: 'achar × pia' },
      { a: 'thing', b: 'sing', ipa_a: '/θɪŋ/', ipa_b: '/sɪŋ/', pt: 'coisa × cantar' },
      { a: 'three', b: 'free', ipa_a: '/θriː/', ipa_b: '/friː/', pt: 'três × livre, grátis' },
      { a: 'thin', b: 'tin', ipa_a: '/θɪn/', ipa_b: '/tɪn/', pt: 'magro × lata' },
      { a: 'mouth', b: 'mouse', ipa_a: '/maʊθ/', ipa_b: '/maʊs/', pt: 'boca × rato' },
      { a: 'they', b: 'day', ipa_a: '/ðeɪ/', ipa_b: '/deɪ/', pt: 'eles × dia' },
      { a: 'breathe', b: 'breeze', ipa_a: '/briːð/', ipa_b: '/briːz/', pt: 'respirar × brisa' },
      { a: 'thank', b: 'tank', ipa_a: '/θæŋk/', ipa_b: '/tæŋk/', pt: 'agradecer × tanque' }
    ],
    sentence: 'I think this is the third thing they said, and thanks for the other three.'
  },

  l1: [
    {
      id: 'L1-th-to-f-s', category: 'phonology',
      pt_trigger: 'think, thing, three', wrong: 'fink, sing, free',
      correct_forms: ['think /θɪŋk/', 'thing /θɪŋ/', 'three /θriː/'],
      why_pt: 'O português não tem /θ/, então a boca escolhe o vizinho mais próximo: /f/ ou /s/. O problema é que "sink", "sing" e "free" são palavras reais — a substituição não gera sotaque, gera outra palavra.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-pro2-think', 'LEX-pro2-thing', 'LEX-pro2-three']
    },
    {
      id: 'L1-th-to-d', category: 'phonology',
      pt_trigger: 'this, that, they', wrong: 'dis, dat, dey',
      correct_forms: ['this /ðɪs/', 'that /ðæt/', 'they /ðeɪ/'],
      why_pt: 'Para o /ð/ com voz, a substituição natural é /d/, porque os dois são sonoros e feitos perto. Raramente impede o entendimento, e é justamente por isso que fica cristalizado por décadas.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-pro2-this', 'LEX-pro2-that', 'LEX-pro2-they']
    },
    {
      id: 'L1-th-extra-vowel', category: 'phonology',
      pt_trigger: 'thanks, birthday', wrong: 'thanks-i, birfdei',
      correct_forms: ['thanks /θæŋks/', 'birthday /ˈbɜːθdeɪ/'],
      why_pt: 'Além de trocar o som, o brasileiro tende a colocar uma vogal de apoio no encontro consonantal. "Thanks" tem quatro consoantes seguidas no fim (/ŋks/) e nenhuma vogal entre elas.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-pro2-thanks', 'LEX-pro2-birthday']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas NÃO tem o som /θ/ (sem voz)?', options: ['think', 'three', 'thanks', 'mother'], answer: 'mother', why: '"mother" tem /ð/, com voz — a garganta vibra.' },
    { prompt: 'Qual destas NÃO tem o som /ð/ (com voz)?', options: ['this', 'they', 'the', 'birthday'], answer: 'birthday', why: 'O "th" de birthday é /θ/, sem voz: /ˈbɜːθdeɪ/.' },
    { prompt: 'Qual palavra NÃO forma par mínimo com "three"?', options: ['free', 'tree', 'thin', 'agree'], answer: 'agree', why: 'Par mínimo muda um som só. "agree" tem duas sílabas e outra estrutura inteira.' }
  ],

  sorting: {
    title: 'A garganta vibra ou não?',
    bins: [
      { key: 'voiceless', label: '/θ/ sem voz (só ar)' },
      { key: 'voiced', label: '/ð/ com voz (vibra)' }
    ],
    tokens: [
      { text: 'think', bin: 'voiceless', lexId: 'LEX-pro2-think' },
      { text: 'thing', bin: 'voiceless', lexId: 'LEX-pro2-thing' },
      { text: 'three', bin: 'voiceless', lexId: 'LEX-pro2-three' },
      { text: 'thanks', bin: 'voiceless', lexId: 'LEX-pro2-thanks' },
      { text: 'birthday', bin: 'voiceless', lexId: 'LEX-pro2-birthday' },
      { text: 'this', bin: 'voiced', lexId: 'LEX-pro2-this' },
      { text: 'that', bin: 'voiced', lexId: 'LEX-pro2-that' },
      { text: 'they', bin: 'voiced', lexId: 'LEX-pro2-they' },
      { text: 'mother', bin: 'voiced', lexId: 'LEX-pro2-mother' },
      { text: 'the', bin: 'voiced', lexId: 'LEX-pro2-the' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Alguém te mostra duas opções e pergunta qual você prefere. Aponte para a mais perto de você.', must_use: 'LEX-pro2-this', models: ['I think this one.', 'This one, thanks.'] },
    { scaffold: 'high', situation_pt: 'Diga quantos irmãos você tem, usando o número 3.', must_use: 'LEX-pro2-three', models: ['I have three brothers.', 'There are three of us.'] },
    { scaffold: 'mid', situation_pt: 'Você quer dizer a sua opinião sobre um restaurante, com cuidado.', must_use: 'LEX-pro2-think', models: ['I think it was really good.', "I think that's the best one here."] },
    { scaffold: 'mid', situation_pt: 'Fale sobre a sua mãe: onde ela mora.', must_use: 'LEX-pro2-mother', models: ['My mother lives in Recife.', 'My mother and my brother live together.'] },
    { scaffold: 'low', situation_pt: 'Monte uma frase única que junte pelo menos quatro palavras com "th" deste módulo.', must_use: 'LEX-pro2-thing', models: ['I think this is the third thing they said.', 'Thanks — I think that thing is my mother\'s.'] }
  ],

  shadowing: {
    accent: 'BrE',
    text: 'I think this is the third thing they said. Thanks for that. My mother says the weather is better on Thursday, so they think we should go then. Three things, that\'s all: this, that, and the other.',
    translation_pt: 'Acho que essa é a terceira coisa que eles disseram. Obrigado por isso. Minha mãe diz que o tempo fica melhor na quinta, então eles acham que a gente deveria ir nesse dia. Três coisas, só isso: esta, aquela e a outra.',
    tips_pt: 'Comece MUITO devagar, com a língua exageradamente para fora — a ponto de parecer ridículo. Só depois de dez repetições limpas aumente a velocidade. Grave-se na primeira e na última repetição e compare: é o único jeito de ouvir o próprio progresso.'
  },

  resources: [
    {
      title: 'BBC Learning English — The Sounds of English: /θ/ and /ð/', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/pronunciation',
      level: 'A1–B1', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Mostra a boca em close, de frente e de lado. Para um som que depende de onde a língua está, ver é mais eficiente do que qualquer explicação escrita.'
    },
    {
      title: 'Youglish — busque "think" e "this"', provider: 'youglish', media: 'video', role: 'listening',
      url: 'https://youglish.com/',
      level: 'A1–C1', duration: '5 min', accent: 'AmE/BrE', transcript: true,
      why_pt: 'Devolve centenas de falantes reais dizendo a mesma palavra em contextos diferentes, com legenda sincronizada. É o laboratório de percepção que este módulo pede.'
    },
    {
      title: 'VOA Learning English — Pronunciation practice', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/1581',
      level: 'A1–A2', duration: '4 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor só, ritmo lento e transcrição exata — as três condições do shadowing. Repita cada frase imediatamente depois de ouvir, sem pausar o áudio.'
    }
  ]
});
