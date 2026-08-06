/* HEA-A2-01 · At the Doctor's: Describing Symptoms (A2) */
Content.register({
  id: 'HEA-A2-01',
  minutes: 16, difficulty: 3,

  objectives: [
    { en: 'I can describe a symptom, where it is and how long I have had it.', pt: 'Consigo descrever um sintoma, onde é e há quanto tempo tenho.', skill: 'speaking_interaction' },
    { en: 'I can answer the questions a doctor actually asks.', pt: 'Consigo responder às perguntas que um médico realmente faz.', skill: 'speaking_interaction' },
    { en: 'I can say how bad the pain is on a scale.', pt: 'Consigo dizer o quanto a dor é forte numa escala.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Imagine que você passa mal viajando. Você conseguiria dizer em inglês onde dói, que tipo de dor é e desde quando? Qual das três é a mais difícil?',
    prompt_en: 'If you got sick abroad, could you say where it hurts, what kind of pain, and since when?'
  },

  audio: {
    accent: 'AmE', wpm: 130,
    lines: [
      { speaker: 'Doctor', text: "So, what brings you in today?" },
      { speaker: 'You', text: "I've had a sore throat and a headache since Monday. I don't feel well.", me: true },
      { speaker: 'Doctor', text: "Okay. Any fever?" },
      { speaker: 'You', text: "I think so. I felt hot last night but I didn't take my temperature.", me: true },
      { speaker: 'Doctor', text: "Alright. Where exactly does it hurt?" },
      { speaker: 'You', text: "Right here, on the side of my throat. It hurts when I swallow.", me: true },
      { speaker: 'Doctor', text: "Is it constant, or does it come and go?" },
      { speaker: 'You', text: "It comes and goes. It's worse in the morning.", me: true },
      { speaker: 'Doctor', text: "On a scale of one to ten, how bad is the pain?" },
      { speaker: 'You', text: "Maybe a five? It's not unbearable, but it's hard to sleep.", me: true },
      { speaker: 'Doctor', text: "Are you taking any medication? Any allergies?" },
      { speaker: 'You', text: "Just ibuprofen. And I'm allergic to penicillin.", me: true },
      { speaker: 'Doctor', text: "Good to know. Let's take a look." }
    ]
  },

  text: {
    genre: 'article', title: 'Four Answers That Get You Treated', coverage: 95,
    body: [
      'A medical appointment in English is not an open conversation. It is a short interview with four predictable questions, and if you can answer those four, you can be treated safely almost anywhere in the world. This is the module where vocabulary stops being about sounding good and starts being about safety.',
      'The first question is some version of "[[What brings you in today?]]" — which is not asking how you travelled there. It means "why are you here?" Your answer is the symptom plus how long: "I\'ve had a [[sore throat]] since Monday." That single sentence already answers half the interview, and it needs present perfect, because the problem started in the past and continues now.',
      'The second is location: "[[Where does it hurt?]]" Point and say "[[right here]]". Add the trigger if there is one — "[[it hurts when I]] swallow", "it hurts when I breathe in". A symptom with a trigger is far more informative than a symptom alone.',
      'Third, pattern: "Is it constant, or does it [[come and go]]?" This distinction matters medically and English has a fixed phrase for it. Add timing if you noticed one: "it\'s [[worse in the morning]]."',
      'Fourth, intensity: "[[On a scale of one to ten]], how bad is it?" Just give a number — this scale is used everywhere in English-speaking medicine and no one expects poetry. Then two questions that are pure safety: "Are you taking any [[medication]]?" and "Any [[allergies]]?" Answer both even if not asked. "[[I\'m allergic to]] penicillin" is possibly the single most important sentence in this entire course.'
    ],
    glossary: [
      { word: 'trigger', en: 'the thing that causes the symptom to appear', pt: 'gatilho, o que desencadeia' },
      { word: 'unbearable', en: 'too painful to tolerate', pt: 'insuportável' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'How does the writer describe a medical appointment in English?',
      options: [
        { text: 'A short interview with four predictable questions.', correct: true },
        { text: 'An open conversation about your life.', correct: false },
        { text: 'A written form you fill in alone.', correct: false }
      ], answer: 'A short interview with four predictable questions.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "What brings you in today?" mean?',
      options: [
        { text: 'Why are you here?', correct: true },
        { text: 'How did you travel here?', correct: false },
        { text: 'Who came with you?', correct: false }
      ], answer: 'Why are you here?'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why does the text say to add a trigger to your symptom?',
      options: [
        { text: 'Because a symptom with a trigger is far more informative.', correct: true },
        { text: 'Because it makes the sentence longer.', correct: false },
        { text: 'Because doctors require it legally.', correct: false }
      ], answer: 'It is far more informative.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does the writer call possibly the most important sentence in the course?',
      options: [
        { text: '"I\'m allergic to…"', correct: true },
        { text: '"Where does it hurt?"', correct: false },
        { text: '"It comes and goes."', correct: false }
      ], answer: '"I\'m allergic to…"'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does "I\'ve had a sore throat since Monday" need present perfect?',
      options: [
        { text: 'Because the problem started in the past and continues now.', correct: true },
        { text: 'Because it is more polite than past simple.', correct: false },
        { text: 'Because doctors prefer formal grammar.', correct: false }
      ], answer: 'It started in the past and continues now.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer treats this module as more about safety than about sounding good.',
      options: [
        { text: 'True', correct: true }, { text: 'False', correct: false }, { text: 'Not given', correct: false }
      ], answer: 'True', evidence: 'vocabulary stops being about sounding good and starts being about safety'
    }
  ],

  items: [
    {
      id: 'LEX-hea-whatbringsyouin', form: 'What brings you in today?', type: 'chunk', ipa: '/ˌwɒt ˈbrɪŋz juː ɪn təˈdeɪ/',
      meaning_en: "Doctor's opening question — why are you here?",
      meaning_pt: 'O que te traz aqui hoje? / Qual é a queixa?', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: 'Você vai ouvir, não dizer. ⚠️ Não é sobre transporte — é "por que você veio". Também aparece como "What seems to be the problem?".',
      examples: [
        { en: 'So, what brings you in today?', pt: 'Então, o que te traz aqui hoje?' },
        { en: 'What brings you in? — I\'ve had a sore throat.', pt: 'Qual é a queixa? — Estou com dor de garganta.' }
      ]
    },
    {
      id: 'LEX-hea-ivehad', form: "I've had… since / for…", type: 'chunk', ipa: '/aɪv ˈhæd/',
      meaning_en: 'State a symptom and how long it has lasted.',
      meaning_pt: 'Estou com… desde / há…', register: 'neutral', freq: 'high', functions: ['health'],
      pattern: "I've had + [SINTOMA] + since [MOMENTO] / for [PERÍODO]",
      usage_note: 'A frase mais rentável do módulo: responde sintoma e duração de uma vez. Exige present perfect — "I have a sore throat since Monday" está errado.',
      examples: [
        { en: "I've had a headache since Monday.", pt: 'Estou com dor de cabeça desde segunda.' },
        { en: "I've had this cough for about a week.", pt: 'Estou com essa tosse há mais ou menos uma semana.' }
      ]
    },
    {
      id: 'LEX-hea-sorethroat', form: 'a sore throat', type: 'chunk', ipa: '/ə ˌsɔː ˈθrəʊt/',
      meaning_en: 'Pain in the throat.',
      meaning_pt: 'dor de garganta', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: '"Sore" é o adjetivo para dor localizada por inflamação ou uso: sore throat, sore muscles, sore back. Não confundir com "sour" (azedo).',
      examples: [
        { en: "I've got a sore throat.", pt: 'Estou com dor de garganta.' },
        { en: 'My muscles are sore from the gym.', pt: 'Meus músculos estão doloridos da academia.' }
      ]
    },
    {
      id: 'LEX-hea-wheredoesithurt', form: 'Where does it hurt?', type: 'chunk', ipa: '/ˌweə dəz ɪt ˈhɜːt/',
      meaning_en: 'Ask for the location of pain.',
      meaning_pt: 'Onde dói?', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: 'Resposta mais útil é apontar e dizer "right here". Não perca tempo procurando o nome anatômico — apontar é aceito e mais rápido.',
      examples: [
        { en: '— Where does it hurt? — Right here.', pt: '— Onde dói? — Bem aqui.' },
        { en: 'Does it hurt when I press here?', pt: 'Dói quando eu aperto aqui?' }
      ]
    },
    {
      id: 'LEX-hea-ithurtswhen', form: 'It hurts when I…', type: 'chunk', ipa: '/ɪt ˈhɜːts wen aɪ/',
      meaning_en: 'Name the action that triggers the pain.',
      meaning_pt: 'Dói quando eu…', register: 'neutral', freq: 'high', functions: ['health'],
      pattern: 'It hurts when I + [VERBO BASE]',
      usage_note: 'Acrescentar o gatilho vale mais que qualquer adjetivo de dor. "It hurts when I swallow" direciona o diagnóstico imediatamente.',
      examples: [
        { en: 'It hurts when I swallow.', pt: 'Dói quando eu engulo.' },
        { en: 'It only hurts when I breathe in.', pt: 'Só dói quando eu inspiro.' }
      ]
    },
    {
      id: 'LEX-hea-comeandgo', form: 'It comes and goes', type: 'chunk', ipa: '/ɪt ˈkʌmz ənd ˈɡəʊz/',
      meaning_en: 'The symptom is intermittent, not constant.',
      meaning_pt: 'Vai e volta. / É intermitente.', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: 'Expressão fixa e clinicamente relevante — o oposto é "it\'s constant". Serve para dor, tontura, febre, qualquer sintoma.',
      examples: [
        { en: '— Is it constant? — No, it comes and goes.', pt: '— É constante? — Não, vai e volta.' },
        { en: 'The pain comes and goes during the day.', pt: 'A dor vai e volta durante o dia.' }
      ]
    },
    {
      id: 'LEX-hea-scaleoneToten', form: 'On a scale of one to ten', type: 'chunk', ipa: '/ɒn ə ˈskeɪl əv ˈwʌn tə ˈten/',
      meaning_en: 'Standard way to measure pain intensity.',
      meaning_pt: 'Numa escala de um a dez', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: 'Padrão universal na medicina anglófona. Responda só com o número — não é preciso justificar, embora "maybe a five" seja natural.',
      examples: [
        { en: 'On a scale of one to ten, how bad is the pain?', pt: 'Numa escala de um a dez, o quanto dói?' },
        { en: 'Maybe a five or six.', pt: 'Uns cinco ou seis.' }
      ]
    },
    {
      id: 'LEX-hea-idontfeelwell', form: "I don't feel well", type: 'chunk', ipa: '/aɪ ˌdəʊnt fiːl ˈwel/',
      meaning_en: 'General statement that you are unwell.',
      meaning_pt: 'Não estou me sentindo bem.', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: '⚠️ É "feel well" (saúde), não "feel good" (ânimo/prazer). "I don\'t feel good" existe mas é mais vago; no médico, use "well".',
      examples: [
        { en: "I don't feel well today.", pt: 'Não estou me sentindo bem hoje.' },
        { en: "I haven't been feeling well all week.", pt: 'Não estou me sentindo bem a semana toda.' }
      ]
    },
    {
      id: 'LEX-hea-allergicto', form: "I'm allergic to…", type: 'chunk', ipa: '/aɪm əˈlɜːdʒɪk tuː/',
      meaning_en: 'Declare an allergy — safety-critical information.',
      meaning_pt: 'Sou alérgico a…', register: 'neutral', freq: 'high', functions: ['health'],
      pattern: "I'm allergic to + [SUBSTÂNCIA]",
      usage_note: 'Diga sempre, mesmo sem ser perguntado. Se for grave, acrescente "it\'s a severe allergy". Note a preposição fixa "to", nunca "of".',
      examples: [
        { en: "I'm allergic to penicillin.", pt: 'Sou alérgico a penicilina.' },
        { en: "I'm allergic to nuts — it's severe.", pt: 'Sou alérgico a castanhas — é grave.' }
      ]
    },
    {
      id: 'LEX-hea-medication', form: 'Are you taking any medication?', type: 'chunk', ipa: '/ə juː ˈteɪkɪŋ ˌeni ˌmedɪˈkeɪʃn/',
      meaning_en: 'Ask what medicines the patient currently uses.',
      meaning_pt: 'Você está tomando algum medicamento?', register: 'neutral', freq: 'high', functions: ['health'],
      usage_note: 'O verbo é "take" medication, nunca "drink" nem "use". Inclua vitaminas e anticoncepcional — contam como medicação.',
      examples: [
        { en: 'Are you taking any medication?', pt: 'Está tomando algum medicamento?' },
        { en: "I'm taking ibuprofen for the pain.", pt: 'Estou tomando ibuprofeno para a dor.' }
      ]
    }
  ],

  recycled: ['LEX-ptx-haveaheadache', 'LEX-hom-sincefor', 'LEX-hom-keepsdoing', 'LEX-foo3-imallergicto', 'LEX-emo-wornout', 'LEX-p0-slowly', 'LEX-fun-didntcatch'],

  grammar: {
    id: 'GRM-present-perfect-symptoms',
    name_pt: 'Present perfect para sintomas: o problema que ainda está acontecendo',
    noticing: [
      "[[I've had]] a sore throat since Monday.",
      "[[I've been feeling]] dizzy for two days.",
      "[[I haven't slept]] well all week.",
      "[[Have you had]] a fever?"
    ],
    question: 'Todas descrevem algo que começou antes e continua agora. Por que não past simple?',
    rule_pt: 'Sintoma que ainda existe pede present perfect: **have/has + particípio**. "I\'ve had a headache since Monday" = comecei segunda e ainda estou com. Se você usar past simple ("I had a headache since Monday"), o inglês entende que já passou — e o médico pode concluir que você veio à toa. Para sintomas contínuos e incômodos, o present perfect continuous é ainda melhor: "I\'ve been feeling dizzy". Vale lembrar o par do módulo de casa: **since** = quando começou; **for** = quanto tempo dura.',
    practice: [
      { stem: "I ___ had a sore throat since Monday.", answer: "'ve", alts: ['have'], pt: 'Estou com dor de garganta desde segunda.' },
      { stem: "I've had this cough ___ about a week.", answer: 'for', pt: 'Estou com essa tosse há uma semana.' },
      { stem: "I've been ___ dizzy for two days.", answer: 'feeling', pt: 'Estou me sentindo tonto há dois dias.' },
      { stem: "___ you had a fever?", answer: 'Have', pt: 'Você teve febre?' }
    ]
  },

  pronunciation: {
    focus: 'Palavras de saúde que confundem — e uma que pode causar erro real',
    tip_pt: 'Duas armadilhas neste módulo. A primeira é grave: "I don\'t feel well" × "I don\'t feel good" — a segunda soa mais a desânimo que a doença. A segunda é sonora: "sore" /sɔː/ (dolorido) × "sour" /ˈsaʊə/ (azedo). Dizer "I have a sour throat" muda o sentido completamente. Treine também "ache", que é /eɪk/ — o "ch" NÃO faz som de "tch": headache é /ˈhedeɪk/, stomachache é /ˈstʌməkeɪk/.',
    minimal_pairs: [
      { a: 'sore', b: 'sour', ipa_a: '/sɔː/', ipa_b: '/ˈsaʊə/', pt: 'dolorido × azedo' },
      { a: 'ache', b: 'atch', ipa_a: '/eɪk/', ipa_b: '/ætʃ/', pt: 'o "ch" soa /k/, não /tʃ/' },
      { a: 'feel well', b: 'feel good', ipa_a: 'saúde', ipa_b: 'ânimo / prazer', pt: 'no médico, use "well"' },
      { a: 'hurt', b: 'heart', ipa_a: '/hɜːt/', ipa_b: '/hɑːt/', pt: 'doer × coração' }
    ],
    sentence: "I've had a sore throat since Monday and it hurts when I swallow. I don't feel well."
  },

  l1: [
    {
      id: 'L1-health-since-present', category: 'grammatical',
      pt_trigger: 'Estou com dor de garganta desde segunda.', wrong: 'I have a sore throat since Monday. · I am with sore throat since Monday.',
      correct_forms: ["I've had a sore throat since Monday."],
      why_pt: 'Português usa presente com "desde"; inglês exige present perfect. E "I am with" é decalque direto — para sintomas, o verbo é "have", não "be with".',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-hea-ivehad']
    },
    {
      id: 'L1-health-allergic-of', category: 'grammatical',
      pt_trigger: 'Sou alérgico a penicilina.', wrong: "I'm allergic of penicillin. · I have allergy to penicillin.",
      correct_forms: ["I'm allergic to penicillin.", 'I have an allergy to penicillin.'],
      why_pt: 'A preposição é "to", nunca "of". E se usar o substantivo, ele pede artigo: "an allergy". Erro pequeno, mas num contexto onde a informação é crítica.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-hea-allergicto']
    },
    {
      id: 'L1-health-drink-medicine', category: 'lexical',
      pt_trigger: 'Estou tomando remédio.', wrong: "I'm drinking medicine. · I'm using medicine.",
      correct_forms: ["I'm taking medication.", "I'm taking ibuprofen."],
      why_pt: 'Em português "tomar" serve para líquido e comprimido. Em inglês, medicamento é sempre "take", mesmo sendo xarope. "Drink medicine" soa estranho e infantil.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-hea-medication']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual destas o MÉDICO diz, e não o paciente?', options: ['What brings you in today?', "I've had a headache since Monday", 'It hurts when I swallow', "I'm allergic to penicillin"], answer: 'What brings you in today?', why: 'É a pergunta de abertura da consulta. As outras três são respostas do paciente.' },
    { prompt: 'Qual informação é crítica para a SEGURANÇA, mesmo sem ser perguntada?', options: ["I'm allergic to penicillin", 'It comes and goes', "It's worse in the morning", 'Maybe a five'], answer: "I'm allergic to penicillin", why: 'Alergia medicamentosa pode ser fatal. Diga sempre, mesmo que ninguém pergunte.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'O médico pergunta o que te traz. Diga o sintoma e desde quando.', must_use: 'LEX-hea-ivehad', models: ["I've had a sore throat since Monday.", "I've had a headache and a fever for two days."] },
    { scaffold: 'high', situation_pt: 'Diga onde dói e o que faz doer.', must_use: 'LEX-hea-ithurtswhen', models: ['Right here — it hurts when I swallow.', 'It hurts here, especially when I breathe in.'] },
    { scaffold: 'mid', situation_pt: 'O médico pergunta se a dor é constante. Explique o padrão e quando piora.', must_use: 'LEX-hea-comeandgo', models: ["It comes and goes. It's worse in the morning.", "It's not constant — it comes and goes during the day."] },
    { scaffold: 'mid', situation_pt: 'Informe sua alergia e o que você está tomando, sem esperar a pergunta.', must_use: 'LEX-hea-allergicto', models: ["I should mention I'm allergic to penicillin. I'm taking ibuprofen for the pain.", "I'm allergic to penicillin — it's severe. And I'm not taking any other medication."] },
    { scaffold: 'low', situation_pt: 'Escreva a consulta inteira do lado do paciente: sintoma, duração, local, gatilho, padrão, intensidade, alergia e medicação.', must_use: 'LEX-hea-idontfeelwell', models: ["I don't feel well. I've had a sore throat and a headache since Monday. It hurts right here, especially when I swallow. It comes and goes, and it's worse in the morning. On a scale of one to ten, maybe a five. I'm taking ibuprofen, and I'm allergic to penicillin.", "I've been feeling dizzy for about three days. It comes and goes, usually when I stand up quickly. It's maybe a four out of ten, but it's constant enough to worry me. I'm not taking any medication, and I have no allergies."] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "I've had a sore throat and a headache since Monday. I don't feel well. It hurts right here, especially when I swallow. It comes and goes, and it's worse in the morning. On a scale of one to ten, maybe a five. I'm taking ibuprofen, and I'm allergic to penicillin.",
    translation_pt: 'Estou com dor de garganta e dor de cabeça desde segunda. Não estou me sentindo bem. Dói bem aqui, principalmente quando engulo. Vai e volta, e piora de manhã. Numa escala de um a dez, uns cinco. Estou tomando ibuprofeno e sou alérgico a penicilina.',
    tips_pt: 'Este é o único shadowing do curso que pode ter consequência real. Repita até sair inteiro sem hesitar — se um dia você precisar dessas frases, será num momento em que não dá para consultar tradutor.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 60 segundos como paciente numa consulta. Cubra os seis pontos, nesta ordem: sintoma e há quanto tempo; onde dói; o que faz doer; se é constante ou vai e volta; intensidade de um a dez; alergias e medicação atual. Use um problema de saúde real ou inventado.',
    prompt_en: 'Record a 60-second patient account covering symptom, duration, location, trigger, pattern, intensity, allergies and medication.',
    goal: 'Uma descrição que permita um médico anglófono te atender com segurança.',
    min_length: 60,
    required_items: ['LEX-hea-ivehad', 'LEX-hea-ithurtswhen', 'LEX-hea-allergicto'],
    model_answers: [
      "Hi. I've had a sore throat since Monday, so about four days now, and a headache that came a day later. I don't feel well in general — I felt hot last night but I didn't take my temperature. It hurts right here, on the left side of my throat, and it's much worse when I swallow. It's not constant, it comes and goes, but it's worse in the morning. On a scale of one to ten, I'd say a five — it's not unbearable, but it's hard to sleep. I'm taking ibuprofen twice a day, and I'm allergic to penicillin. That's important, it's a severe allergy.",
      "I've been having stomach pain for about a week. It comes and goes, usually about an hour after I eat. It hurts here, below the ribs on the right. On a scale of one to ten, normally a three, but twice it went up to about seven. I haven't had a fever. I'm not taking any medication except vitamins, and I don't have any allergies that I know of."
    ]
  },

  resources: [
    {
      title: 'VOA Learning English — Health & Lifestyle', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Reportagens de saúde em fala lenta e com transcrição, em domínio público. Vocabulário médico básico em contexto, sem o jargão de série de hospital.'
    },
    {
      title: 'BBC — 6 Minute English: health and the body', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Contraponto britânico importante: o sistema de saúde é diferente (NHS, "GP" em vez de "family doctor") e o vocabulário de consulta muda um pouco.'
    },
    {
      title: 'Grey\'s Anatomy — as cenas de anamnese com pacientes', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Grey%27s_Anatomy',
      level: 'B1–B2', duration: '43 min', accent: 'AmE', transcript: false,
      why_pt: 'Use as cenas de médico PERGUNTANDO ao paciente, não as de cirurgia — são elas que repetem "where does it hurt", "on a scale of one to ten", "any allergies". Ignore o jargão técnico, que é ruído aqui.'
    },
    {
      title: 'VOA — Health & Lifestyle (mesma reportagem, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único, fala pausada e transcrição exata. Repita até as frases de sintoma saírem automáticas — é o tipo de conteúdo que você precisa ter decorado, não construído na hora.'
    }
  ]
});
