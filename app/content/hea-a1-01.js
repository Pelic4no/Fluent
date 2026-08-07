/* HEA-A1-01 · Parts of the Body and Basic Symptoms (A1) */
Content.register({
  id: 'HEA-A1-01',
  minutes: 13, difficulty: 1,

  objectives: [
    { en: 'I can name the parts of the body I might need to talk about.', pt: 'Consigo nomear as partes do corpo que posso precisar mencionar.', skill: 'speaking_production' },
    { en: 'I can say what hurts using the two English patterns.', pt: 'Consigo dizer o que dói usando os dois padrões do inglês.', skill: 'speaking_interaction' },
    { en: 'I can ask someone if they are okay.', pt: 'Consigo perguntar se alguém está bem.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Sem pensar muito: quantas partes do corpo você sabe dizer em inglês? Agora, quantas você saberia usar numa frase de dor?',
    prompt_en: 'How many body parts can you name in English? How many could you use in a sentence about pain?'
  },

  audio: {
    accent: 'AmE', wpm: 118,
    lines: [
      { speaker: 'Lea', text: "Hey, are you okay? You don't look great." },
      { speaker: 'You', text: "I'm alright. I just have a headache.", me: true },
      { speaker: 'Lea', text: "Since when?" },
      { speaker: 'You', text: "Since this morning. And my back hurts a little too.", me: true },
      { speaker: 'Lea', text: "Your back? Did you sleep badly?" },
      { speaker: 'You', text: "Maybe. Or I sat at the desk too long.", me: true },
      { speaker: 'Lea', text: "That'll do it. Do you have a fever?" },
      { speaker: 'You', text: "No, I don't think so. I'm just tired.", me: true },
      { speaker: 'Lea', text: "Do you want some water? Or a painkiller?" },
      { speaker: 'You', text: "Water would be great, thanks. My throat is dry.", me: true },
      { speaker: 'Lea', text: "Here you go. Feel better!" },
      { speaker: 'You', text: "Thanks. I'm sure it'll pass.", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'Two Ways to Say It Hurts', coverage: 96,
    body: [
      'English gives you two patterns for pain, and they are not interchangeable. Getting them straight early saves a lot of confusion later, because the wrong one does not just sound odd — it can be misunderstood.',
      'The first is with the verb [[hurt]]: "My back [[hurts]]." Here the body part is the subject, and the verb takes an -s in the present. You can also use it the other way round: "My shoulder hurts" or "It hurts here." This pattern works for anything, anywhere.',
      'The second is with [[have]] plus a named condition: "I [[have a headache]]", "I have a [[stomachache]]", "I have a [[sore throat]]", "I have a [[cough]]". Notice that these are nouns, not verbs — and most of them take "a". These are fixed names for common problems, and English prefers them when one exists.',
      'So which one? If English has a name for it, use the name: headache, toothache, backache, stomachache, sore throat. If it does not, use "hurts": "my knee hurts", "my finger hurts". A native speaker says "I have a headache", not "my head hurts" — both are correct, but the first is what you actually hear.',
      'There is a third pattern worth knowing because it is everywhere in casual speech: "[[My throat is]] dry", "my eyes are tired", "my legs are sore". Just [[be]] plus an adjective. Simple and very common.',
      'Finally, the social side. "[[Are you okay?]]" is the standard check-in, and it is used constantly — for someone who looks unwell, who tripped, who went quiet. The expected reply is short and reassuring: "[[I\'m alright]]", "I\'m fine, thanks". And when someone tells you they are unwell, English has a fixed closing line: "[[Feel better!]]"'
    ],
    glossary: [
      { word: 'interchangeable', en: 'able to be used in place of each other', pt: 'intercambiável' },
      { word: 'painkiller', en: 'medicine that reduces pain', pt: 'analgésico' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What are the two main patterns the text describes?',
      options: [
        { text: '"My X hurts" and "I have a [named condition]".', correct: true },
        { text: 'Past tense and present tense.', correct: false },
        { text: 'Formal and informal vocabulary.', correct: false }
      ], answer: '"My X hurts" and "I have a…".'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When should you use the "have a…" pattern?',
      options: [
        { text: 'When English has a fixed name for the problem.', correct: true },
        { text: 'Only when speaking to a doctor.', correct: false },
        { text: 'Only for serious conditions.', correct: false }
      ], answer: 'When a name exists.', evidence: 'If English has a name for it, use the name'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which does a native speaker more commonly say?',
      options: [
        { text: 'I have a headache.', correct: true },
        { text: 'My head hurts.', correct: false },
        { text: 'My head is paining.', correct: false }
      ], answer: 'I have a headache.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the standard reply to "Are you okay?"',
      options: [
        { text: 'Short and reassuring, like "I\'m alright".', correct: true },
        { text: 'A full description of your symptoms.', correct: false },
        { text: 'Silence, to avoid complaining.', correct: false }
      ], answer: 'Short and reassuring.'
    },
    {
      depth: 'inference', format: 'true_false_notgiven', stem: 'The text says "my head hurts" is grammatically wrong.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'both are correct, but the first is what you actually hear'
    }
  ],

  items: [
    {
      id: 'LEX-hea1-myXhurts', form: 'My + [PARTE] + hurts', type: 'grammar_pattern', ipa: '/maɪ … ˈhɜːts/',
      meaning_en: 'State that a body part is painful.',
      meaning_pt: 'Meu/minha … dói', register: 'neutral', freq: 'high', functions: ['health'],
      pattern: 'My + [PARTE DO CORPO] + hurts',
      usage_note: 'A parte do corpo é o sujeito, então leva -s no presente: "my back hurts". Plural perde o -s: "my legs hurt".',
      examples: [
        { en: 'My back hurts a little.', pt: 'Minhas costas doem um pouco.' },
        { en: 'My knee hurts when I walk.', pt: 'Meu joelho dói quando eu ando.' }
      ]
    },
    {
      id: 'LEX-hea1-haveaheadache', form: 'I have a headache', type: 'chunk', ipa: '/aɪ ˌhæv ə ˈhedeɪk/',
      meaning_en: 'Pain in the head.',
      meaning_pt: 'Estou com dor de cabeça.', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: 'Substantivo com "a". A família -ache: headache, toothache, stomachache, backache, earache. ⚠️ "ache" soa /eɪk/ — o "ch" é /k/, não /tʃ/.',
      examples: [
        { en: 'I have a headache.', pt: 'Estou com dor de cabeça.' },
        { en: 'I had a terrible toothache last night.', pt: 'Tive uma dor de dente terrível ontem à noite.' }
      ]
    },
    {
      id: 'LEX-hea1-areyouokay', form: 'Are you okay?', type: 'chunk', ipa: '/ə juː əʊˈkeɪ/',
      meaning_en: 'Check if someone is well.',
      meaning_pt: 'Você está bem?', register: 'informal', freq: 'high', functions: ['health', 'caring'],
      usage_note: 'Usadíssimo: para quem parece doente, tropeçou ou ficou calado. Também "You alright?" no inglês britânico.',
      examples: [
        { en: "Hey, are you okay? You don't look great.", pt: 'Ei, você está bem? Você não parece bem.' },
        { en: 'Are you okay? That looked painful.', pt: 'Você está bem? Isso pareceu doloroso.' }
      ]
    },
    {
      id: 'LEX-hea1-imalright', form: "I'm alright", type: 'chunk', ipa: '/aɪm ɔːlˈraɪt/',
      meaning_en: 'Reassuring reply — I am okay.',
      meaning_pt: 'Estou bem. / Estou de boa.', register: 'informal', freq: 'high', functions: ['health'],
      usage_note: 'Resposta curta e tranquilizadora. Também "I\'m fine, thanks". Pode vir seguida do problema: "I\'m alright, I just have a headache".',
      examples: [
        { en: "I'm alright, just tired.", pt: 'Estou bem, só cansado.' },
        { en: "I'm alright — nothing serious.", pt: 'Estou bem — nada sério.' }
      ]
    },
    {
      id: 'LEX-hea1-feelbetter', form: 'Feel better!', type: 'chunk', ipa: '/ˌfiːl ˈbetə/',
      meaning_en: 'Wish someone a quick recovery.',
      meaning_pt: 'Melhoras!', register: 'informal', freq: 'high', functions: ['caring'],
      usage_note: 'Frase de encerramento fixa quando alguém diz que está mal. Também "Hope you feel better soon" e "Get well soon" (para caso mais sério).',
      examples: [
        { en: 'Here you go. Feel better!', pt: 'Aqui está. Melhoras!' },
        { en: 'Hope you feel better soon.', pt: 'Espero que melhore logo.' }
      ]
    },
    {
      id: 'LEX-hea1-doyouhaveafever', form: 'Do you have a fever?', type: 'chunk', ipa: '/dʒə ˌhæv ə ˈfiːvə/',
      meaning_en: 'Ask about high temperature.',
      meaning_pt: 'Você está com febre?', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: '⚠️ Febre usa "have", não "be": "I have a fever", nunca "I am fever". No Reino Unido também se diz "a temperature".',
      examples: [
        { en: 'Do you have a fever?', pt: 'Você está com febre?' },
        { en: "I don't think I have a fever.", pt: 'Acho que não estou com febre.' }
      ]
    },
    {
      id: 'LEX-hea1-mythroatisdry', form: 'My + [PARTE] + is + [ADJETIVO]', type: 'grammar_pattern', ipa: '/maɪ … ɪz/',
      meaning_en: 'Describe a body part with an adjective.',
      meaning_pt: 'Meu/minha … está …', register: 'informal', freq: 'high', functions: ['health'],
      pattern: 'My + [PARTE] + is/are + [ADJETIVO]',
      usage_note: 'O terceiro padrão, muito comum na fala: my throat is dry, my eyes are tired, my legs are sore. Plural pede "are".',
      examples: [
        { en: 'My throat is dry.', pt: 'Minha garganta está seca.' },
        { en: 'My eyes are tired.', pt: 'Meus olhos estão cansados.' }
      ]
    },
    {
      id: 'LEX-hea1-painkiller', form: 'a painkiller', type: 'chunk', ipa: '/ə ˈpeɪnkɪlə/',
      meaning_en: 'Medicine that reduces pain.',
      meaning_pt: 'um analgésico', register: 'informal', freq: 'high', functions: ['health'],
      usage_note: 'Palavra do dia a dia, mais comum que "analgesic". Nos EUA as marcas viram substantivo: "Do you have any Tylenol / Advil?".',
      examples: [
        { en: 'Do you want a painkiller?', pt: 'Você quer um analgésico?' },
        { en: 'I took a painkiller an hour ago.', pt: 'Tomei um analgésico há uma hora.' }
      ]
    },
    {
      id: 'LEX-hea1-youdontlookgreat', form: "You don't look great", type: 'chunk', ipa: '/juː ˌdəʊnt lʊk ˈɡreɪt/',
      meaning_en: 'Gently observe that someone looks unwell.',
      meaning_pt: 'Você não está com boa cara.', register: 'informal', freq: 'high', functions: ['caring'],
      usage_note: 'Suavizado por negação — dizer "you look terrible" seria grosseiro. O verbo "look" aqui é "parecer", não "olhar".',
      examples: [
        { en: "Are you okay? You don't look great.", pt: 'Você está bem? Não está com boa cara.' },
        { en: "You look a bit pale.", pt: 'Você está meio pálido.' }
      ]
    },
    {
      id: 'LEX-hea1-itllpass', form: "It'll pass", type: 'chunk', ipa: '/ˌɪtl ˈpɑːs/',
      meaning_en: 'It will get better on its own.',
      meaning_pt: 'Vai passar.', register: 'informal', freq: 'high', functions: ['reassuring'],
      usage_note: 'Minimiza o problema com tranquilidade — o inglês valoriza não dramatizar sintoma leve. Contração de "it will".',
      examples: [
        { en: "I'm sure it'll pass.", pt: 'Tenho certeza que vai passar.' },
        { en: "It's nothing serious, it'll pass.", pt: 'Não é nada sério, vai passar.' }
      ]
    }
  ],

  recycled: ['LEX-ptx-haveaheadache', 'LEX-hea-ivehad', 'LEX-hea-idontfeelwell', 'LEX-emo-wornout', 'LEX-foo1-doyouwantsome', 'LEX-hom-sincefor'],

  grammar: {
    id: 'GRM-possessive-body',
    name_pt: 'my, your, his, her: o inglês exige o possessivo no corpo',
    noticing: [
      "[[My]] back hurts.",
      "[[My]] throat is dry.",
      "Did you hurt [[your]] hand?",
      "[[His]] leg is broken."
    ],
    question: 'Em português dizemos "quebrei o braço". Repare no que o inglês coloca antes da parte do corpo.',
    rule_pt: 'Em inglês, partes do corpo levam quase sempre o **possessivo** (my, your, his, her, our, their), onde o português usa artigo. "Lavei as mãos" é "I washed **my** hands", nunca "I washed the hands". "Quebrei o braço" é "I broke **my** arm". A lógica: o inglês precisa marcar de quem é a parte, porque não tem a informação embutida no verbo como o português tem com o reflexivo. Cuidado extra com "his/her": referem-se ao dono, não à parte. "Her leg" é a perna dela, independentemente de "leg" não ter gênero.',
    practice: [
      { stem: "___ back hurts.", answer: 'My', pt: 'Minhas costas doem.' },
      { stem: "Did you hurt ___ hand?", answer: 'your', pt: 'Você machucou a mão?' },
      { stem: "I washed ___ hands before dinner.", answer: 'my', pt: 'Lavei as mãos antes do jantar.' },
      { stem: "She broke ___ arm last year.", answer: 'her', pt: 'Ela quebrou o braço ano passado.' }
    ]
  },

  pronunciation: {
    focus: '-ache /eɪk/ e outras palavras do corpo que enganam',
    tip_pt: 'A armadilha número um deste módulo: **-ache** soa /eɪk/, "êik". O "ch" NÃO faz som de "tch". Então headache é /ˈhedeɪk/ ("RÉD-êik"), stomachache é /ˈstʌməkeɪk/, toothache é /ˈtuːθeɪk/. Outras que enganam: "stomach" termina em /k/, /ˈstʌmək/, e não em "tch"; e "knee" tem o "k" MUDO, /niː/, igual a "ne". O mesmo vale para "knuckle" e "know".',
    minimal_pairs: [
      { a: 'headache /eɪk/', b: 'head-atch', ipa_a: '/ˈhedeɪk/', ipa_b: '/ˈhedætʃ/', pt: 'o "ch" soa /k/' },
      { a: 'knee', b: 'kuh-nee', ipa_a: '/niː/', ipa_b: '/kəˈniː/', pt: 'o "k" é mudo' },
      { a: 'stomach', b: 'stomatch', ipa_a: '/ˈstʌmək/', ipa_b: '/ˈstʌmætʃ/', pt: 'termina em /k/' },
      { a: 'hurt', b: 'heart', ipa_a: '/hɜːt/', ipa_b: '/hɑːt/', pt: 'doer × coração' }
    ],
    sentence: "I have a headache and my back hurts, but my knee is fine."
  },

  l1: [
    {
      id: 'L1-body-article', category: 'grammatical',
      pt_trigger: 'Lavei as mãos. / Quebrei o braço.', wrong: 'I washed the hands. · I broke the arm.',
      correct_forms: ['I washed my hands.', 'I broke my arm.'],
      why_pt: 'Português usa artigo com parte do corpo porque o dono já está claro no verbo. Inglês exige o possessivo, sempre. É um dos erros mais frequentes e mais fáceis de corrigir.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-hea1-myXhurts']
    },
    {
      id: 'L1-body-painting', category: 'lexical',
      pt_trigger: 'Minha cabeça está doendo.', wrong: 'My head is paining. · I am with headache. · My head is hurting me.',
      correct_forms: ['I have a headache.', 'My head hurts.'],
      why_pt: '"Pain" é substantivo em inglês, não verbo comum. E "estar com" não traduz por "be with". Os dois padrões corretos são "have a headache" ou "my head hurts".',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-hea1-haveaheadache', 'LEX-hea1-myXhurts']
    },
    {
      id: 'L1-body-amfever', category: 'grammatical',
      pt_trigger: 'Estou com febre.', wrong: 'I am fever. · I am with fever.',
      correct_forms: ['I have a fever.', "I've got a temperature."],
      why_pt: 'Febre é a exceção do grupo "estar com": fome, sede, frio e calor usam "be", mas febre usa "have" + artigo. Vale decorar isoladamente.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-hea1-doyouhaveafever']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual está correto?', options: ['I have a headache', 'My head is paining', 'I am with headache', 'I have headache'], answer: 'I have a headache', why: 'Precisa do artigo "a", e o verbo é "have". "Paining" não existe nesse uso.' },
    { prompt: 'Qual NÃO leva possessivo em inglês?', options: ['Nenhuma — todas levam', 'I washed ___ hands', 'She broke ___ arm', '___ back hurts'], answer: 'Nenhuma — todas levam', why: 'Partes do corpo em inglês levam sempre possessivo, onde o português usa artigo.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Diga que está com dor de cabeça.', must_use: 'LEX-hea1-haveaheadache', models: ['I have a headache.', "I've had a headache since this morning."] },
    { scaffold: 'high', situation_pt: 'Alguém parece mal. Pergunte se está bem, com cuidado.', must_use: 'LEX-hea1-areyouokay', models: ["Are you okay? You don't look great.", 'Hey, are you okay?'] },
    { scaffold: 'mid', situation_pt: 'Diga que suas costas doem e explique o provável motivo.', must_use: 'LEX-hea1-myXhurts', models: ['My back hurts — I think I slept badly.', 'My back hurts a little. I sat at the desk too long.'] },
    { scaffold: 'mid', situation_pt: 'Ofereça ajuda a alguém que está mal e encerre desejando melhoras.', must_use: 'LEX-hea1-feelbetter', models: ['Do you want some water, or a painkiller? Feel better!', 'Here you go. Hope you feel better soon.'] },
    { scaffold: 'low', situation_pt: 'Escreva a conversa inteira: alguém nota que você está mal, você descreve dois sintomas usando padrões diferentes, recebe uma oferta de ajuda e responde com tranquilidade.', must_use: 'LEX-hea1-itllpass', models: ["— Are you okay? You don't look great. — I'm alright. I just have a headache, since this morning. And my back hurts a little too. — Did you sleep badly? — Maybe. Or I sat at the desk too long. — Do you have a fever? — No, I don't think so. Just tired. — Do you want some water? — Water would be great, thanks, my throat is dry. — Feel better! — Thanks. I'm sure it'll pass.", "— Hey, are you okay? — I'm alright, just a bad stomachache since lunch. My stomach hurts when I move. — Do you want a painkiller? — No thanks, it'll pass. — Okay. Feel better!"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I'm alright. I just have a headache, since this morning. And my back hurts a little too. Maybe I slept badly. No, I don't think I have a fever — I'm just tired. Water would be great, thanks. My throat is dry. Thanks. I'm sure it'll pass.",
    translation_pt: 'Estou bem. Só estou com dor de cabeça, desde hoje de manhã. E minhas costas doem um pouco também. Talvez eu tenha dormido mal. Não, acho que não estou com febre — só estou cansado. Água seria ótimo, obrigado. Minha garganta está seca. Obrigado. Tenho certeza que vai passar.',
    tips_pt: 'Repare que os três padrões aparecem aqui: "I have a headache", "my back hurts" e "my throat is dry". Repetir os três juntos ajuda a fixar qual serve para qual caso.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 50 segundos descrevendo como você se sente num dia ruim. Use os TRÊS padrões pelo menos uma vez cada: "I have a…", "my … hurts" e "my … is …". Termine tranquilizando quem pergunta.',
    prompt_en: 'Record 50 seconds describing how you feel, using all three pain patterns.',
    goal: 'Descrever mal-estar leve sem dramatizar e sem travar no padrão errado.',
    min_length: 50,
    required_items: ['LEX-hea1-haveaheadache', 'LEX-hea1-myXhurts', 'LEX-hea1-imalright'],
    model_answers: [
      "I'm alright, honestly, but today isn't great. I have a headache — it started this morning and it hasn't really gone. My back hurts too, probably because I sat at my desk for six hours without moving. And my throat is a bit dry, but I don't think I have a fever. I took a painkiller an hour ago, so I'm sure it'll pass. Thanks for asking, though.",
      "I'm okay, just tired. I have a bad stomachache since lunch — my stomach hurts every time I stand up. My eyes are tired too, from the screen. Nothing serious, no fever. I'll drink some water and go to bed early. It'll pass."
    ]
  },

  resources: [
    {
      title: 'VOA — Let\'s Learn English Level 1 (corpo e saúde)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Partes do corpo e sintomas em fala lenta com transcrição e apoio visual — a combinação que torna vocabulário concreto fácil de fixar.'
    },
    {
      title: 'BBC Learning English — Real Easy English', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Contraponto britânico, onde se diz "I\'ve got a headache" e "a temperature" em vez de "a fever". Vale conhecer as duas formas.'
    },
    {
      title: 'Extra English — personagens doentes e cuidando uns dos outros', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Extra_(franchise)',
      level: 'A1–A2', duration: '25 min', accent: 'BrE', transcript: false,
      why_pt: 'Sitcom para aprendizes, com linguagem simples. "Are you okay?" e ofertas de ajuda aparecem com frequência, em ritmo compreensível.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita a família -ache até o /eɪk/ sair automático, sem virar "tch".'
    }
  ]
});
