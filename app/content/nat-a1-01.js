/* NAT-A1-01 · Animals and Pets (A1) — eletiva, natureza
   Pre-requisito de SCI-A2-01. O ponto forte e o "have got" e os plurais
   irregulares, que aparecem concentrados neste campo lexical. */
Content.register({
  id: 'NAT-A1-01',
  minutes: 13, difficulty: 1,

  objectives: [
    { en: 'I can talk about my pets or say I do not have any.', pt: 'Consigo falar dos meus bichos ou dizer que não tenho nenhum.', skill: 'speaking_production' },
    { en: 'I can use the irregular plurals that cluster in this topic.', pt: 'Consigo usar os plurais irregulares que se concentram neste tema.', skill: 'speaking_production' },
    { en: 'I can ask about someone\'s pet without assuming its gender.', pt: 'Consigo perguntar sobre o bicho de alguém sem presumir o sexo.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você tem algum bicho de estimação?',
    prompt_en: 'Have you got any pets?',
    options: ['Cachorro', 'Gato', 'Outro bicho', 'Nenhum']
  },

  audio: {
    accent: 'BrE', wpm: 118,
    lines: [
      { speaker: 'Neighbour', text: 'Have you got any pets?' },
      { speaker: 'You', text: "Yes, I've got a dog and two cats.", me: true },
      { speaker: 'Neighbour', text: 'What kind of dog?' },
      { speaker: 'You', text: "She's a mix — part Labrador, we think. Her name is Luna.", me: true },
      { speaker: 'Neighbour', text: 'How old is she?' },
      { speaker: 'You', text: "She's three. We got her from a shelter two years ago.", me: true },
      { speaker: 'Neighbour', text: 'That\'s lovely. Is she good with children?' },
      { speaker: 'You', text: "Very. She's a bit scared of other dogs, though.", me: true },
      { speaker: 'Neighbour', text: 'Mine is the opposite — terrified of people, fine with dogs.' },
      { speaker: 'You', text: 'Ha! Do you take him for a walk in the park?', me: true },
      { speaker: 'Neighbour', text: 'Every morning. Come along sometime.' },
      { speaker: 'You', text: "We'd like that. Luna needs the exercise.", me: true }
    ]
  },

  text: {
    genre: 'post', title: 'Why English refuses to call your dog "it"', coverage: 96,
    body: [
      'Talking about animals looks like a beginner topic, and in vocabulary terms it is. But it hides two grammar points that show up everywhere else, and one small cultural rule that surprises Brazilian learners.',
      'The first grammar point is [[have got]]. "[[Have you got]] any pets?" and "[[I\'ve got]] a dog" are the standard British forms; Americans say "Do you have" and "I have". Both are correct everywhere, but "have got" is what you will hear most in Britain, and its question form has no "do": you say "Have you got a dog?", not "Do you have got a dog?"',
      'The second is that this topic is where English keeps most of its irregular plurals. One [[mouse]], two [[mice]]. One [[fish]], two fish — unchanged. One sheep, two sheep. Learners who add -s to everything discover the exceptions here first, which is useful, because the same irregularity shows up later in "children", "people" and "feet".',
      'Then the cultural rule. English grammar says an animal is "it", and for a wild animal or a stranger\'s pet you have never met, "it" is fine. But for a pet whose name you know, English speakers switch to [[he]] or [[she]] almost without exception — "She\'s three", "Do you take him for a walk?" Calling a named pet "it" sounds cold to an English-speaking ear, in a way that has no equivalent in Portuguese, where the noun\'s gender does the work anyway.',
      'Two chunks are worth keeping whole because they come up in every conversation on the subject. "[[We got her from a shelter]]" is the standard way to say where a pet came from — "got from", not "bought", even when money changed hands. And "[[take him for a walk]]" is the fixed expression for the daily walk: never "walk with the dog", which suggests the dog invited you.',
      'One last practical note: "[[good with children]]" and "[[scared of other dogs]]" are the two descriptions people actually ask about, and both take fixed prepositions — good WITH, scared OF. Get those two right and you can hold most of this conversation without {{improvising}}.'
    ],
    glossary: [
      { word: 'improvising', en: 'making something up as you go, without preparation', pt: 'improvisando' }
    ],
    translation_pt: 'Falar de animais parece um tema de iniciante, e em termos de vocabulário é. Mas esconde dois pontos gramaticais que aparecem em todo lugar, e uma pequena regra cultural que surpreende aprendizes brasileiros. O primeiro ponto gramatical é "have got". "Have you got any pets?" e "I\'ve got a dog" são as formas britânicas padrão; americanos dizem "Do you have" e "I have". As duas estão certas em qualquer lugar, mas "have got" é o que você mais vai ouvir na Grã-Bretanha, e a forma de pergunta não leva "do": diz-se "Have you got a dog?", não "Do you have got a dog?". O segundo é que este tema é onde o inglês guarda a maior parte dos seus plurais irregulares. Um mouse, dois mice. Um fish, dois fish — invariável. Uma sheep, duas sheep. Quem acrescenta -s em tudo descobre as exceções aqui primeiro, o que é útil, porque a mesma irregularidade reaparece depois em "children", "people" e "feet". Depois a regra cultural. A gramática inglesa diz que animal é "it", e para um animal selvagem ou o bicho de um desconhecido que você nunca viu, "it" está bem. Mas para um bicho de estimação de cujo nome você sabe, os falantes de inglês passam a "he" ou "she" quase sem exceção — "She\'s three", "Do you take him for a walk?". Chamar um bicho com nome de "it" soa frio para um ouvido de língua inglesa, de um jeito que não tem equivalente em português, onde o gênero do substantivo já faz esse trabalho. Dois blocos valem guardar inteiros porque aparecem em toda conversa sobre o assunto. "We got her from a shelter" é a forma padrão de dizer de onde veio o bicho — "got from", não "bought", mesmo quando houve dinheiro envolvido. E "take him for a walk" é a expressão fixa do passeio diário: nunca "walk with the dog", que sugere que o cachorro te convidou. Uma última nota prática: "good with children" e "scared of other dogs" são as duas descrições que as pessoas de fato perguntam, e as duas levam preposição fixa — good WITH, scared OF. Acerte essas duas e você sustenta quase toda essa conversa sem improvisar.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say this "beginner topic" hides?',
      options: [
        { text: 'Two grammar points and a cultural rule.', correct: true, feedback: 'Isso: have got, plurais irregulares, e o he/she para bichos com nome.' },
        { text: 'Very advanced vocabulary.', correct: false },
        { text: 'Nothing — it really is simple.', correct: false }
      ], answer: 'Two grammar points and a cultural rule.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is the plural of "mouse"?',
      options: [
        { text: 'mice', correct: true },
        { text: 'mouses', correct: false },
        { text: 'mouse', correct: false }
      ], answer: 'mice'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'When do English speakers use "he" or "she" for an animal?',
      options: [
        { text: 'For a pet whose name they know.', correct: true },
        { text: 'For all animals, always.', correct: false },
        { text: 'Only for wild animals.', correct: false }
      ], answer: 'For a pet whose name they know.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer say calling a named pet "it" has no Portuguese equivalent?',
      options: [
        { text: 'Because Portuguese nouns already carry gender.', correct: true },
        { text: 'Because Portuguese has no word for "it".', correct: false },
        { text: 'Because Brazilians do not have pets.', correct: false }
      ], answer: 'Because Portuguese nouns already carry gender.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer says the American forms "Do you have" and "I have" are incorrect.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'Both are correct everywhere'
    }
  ],

  items: [
    {
      id: 'LEX-nat1-haveyougotanypets', form: 'Have you got any pets?', type: 'chunk',
      ipa: '/həv juː ˈɡɒt eni ˈpets/',
      meaning_en: 'Ask whether someone has animals at home.', meaning_pt: 'Você tem bichos de estimação?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Britânico. Americano: "Do you have any pets?". Com "have got" a pergunta NÃO leva "do" — o "have" já é o auxiliar.',
      common_errors: ['Do you have got any pets?', 'Have you any pets?'],
      examples: [
        { en: 'Have you got any pets?', pt: 'Você tem bichos de estimação?' },
        { en: 'Have you got a dog?', pt: 'Você tem cachorro?' }
      ],
      accept: ['do you have any pets'],
      cloze: 'Have you got any pets'
    },
    {
      id: 'LEX-nat1-ivegota', form: "I've got a", type: 'chunk', pattern: "I've got a + [BICHO]",
      ipa: '/aɪv ˈɡɒt ə/',
      meaning_en: 'Say what you have.', meaning_pt: 'Eu tenho um…',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'Equivale a "I have a". Na negativa: "I haven\'t got a dog" ou "I don\'t have a dog" — as duas valem.',
      common_errors: ["I've got dog (sem artigo)", 'I have got to a dog'],
      examples: [
        { en: "Yes, I've got a dog and two cats.", pt: 'Sim, tenho um cachorro e dois gatos.' },
        { en: "I've got a cat called Nina.", pt: 'Tenho uma gata chamada Nina.' }
      ],
      accept: ['i have a'],
      cloze: "I've got a"
    },
    {
      id: 'LEX-nat1-mice', form: 'mice', type: 'single_word', ipa: '/maɪs/',
      meaning_en: 'Plural of mouse.', meaning_pt: 'camundongos, ratos',
      register: 'neutral', freq: 'mid',
      usage_note: 'Plural irregular: one mouse, two mice. Note que para o mouse do computador, o plural usual é "mouses" ou "mice" — os dois circulam.',
      common_errors: ['mouses (para o animal)', 'mices'],
      examples: [
        { en: 'There are mice in the garden.', pt: 'Tem camundongos no jardim.' },
        { en: 'One mouse, two mice.', pt: 'Um camundongo, dois camundongos.' }
      ]
    },
    {
      id: 'LEX-nat1-fish', form: 'fish', type: 'single_word', ipa: '/fɪʃ/',
      meaning_en: 'Fish — singular and plural are the same.', meaning_pt: 'peixe(s)',
      register: 'neutral', freq: 'high',
      usage_note: 'Invariável: one fish, two fish, ten fish. "Fishes" existe só em contexto científico, para espécies diferentes. O mesmo padrão vale para "sheep".',
      common_errors: ['fishes para contar peixes', 'two fishs'],
      examples: [
        { en: "I've got three fish in a tank.", pt: 'Tenho três peixes num aquário.' },
        { en: 'We saw a lot of fish in the river.', pt: 'Vimos muitos peixes no rio.' }
      ]
    },
    {
      id: 'LEX-nat1-whatkindofdog', form: 'What kind of dog?', type: 'chunk',
      pattern: 'What kind of + [COISA]?',
      ipa: '/wɒt ˈkaɪnd əv ˈdɒɡ/',
      meaning_en: 'Ask about the type or breed.', meaning_pt: 'Que tipo de cachorro?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: 'Padrão muito produtivo: what kind of music, what kind of food, what kind of work. Sinônimo: "What sort of…?" no britânico.',
      common_errors: ['What type dog?', 'Which kind of dog is?'],
      examples: [
        { en: 'What kind of dog?', pt: 'Que tipo de cachorro?' },
        { en: 'What kind of music are you into?', pt: 'Que tipo de música você curte?' }
      ],
      cloze: 'What kind of'
    },
    {
      id: 'LEX-nat1-wegotherfromashelter', form: 'We got her from a shelter', type: 'chunk',
      pattern: 'We got [him / her] from + [LUGAR]',
      ipa: '/wiː ˈɡɒt hə frəm ə ˈʃeltə/',
      meaning_en: 'Say where a pet came from.', meaning_pt: 'A gente pegou ela num abrigo.',
      register: 'informal', freq: 'mid', functions: ['narrating'],
      usage_note: '"Got from" é a forma padrão, mesmo quando houve pagamento. "Shelter" é abrigo; adotar é "adopt", mas "got from a shelter" é o que se diz na conversa.',
      common_errors: ['We took her in a shelter', 'We bought her in a shelter'],
      examples: [
        { en: 'We got her from a shelter two years ago.', pt: 'A gente pegou ela num abrigo dois anos atrás.' },
        { en: 'Where did you get him from?', pt: 'De onde vocês pegaram ele?' }
      ],
      cloze: 'got her from a shelter'
    },
    {
      id: 'LEX-nat1-goodwithchildren', form: 'good with children', type: 'chunk',
      pattern: 'good with + [PESSOAS / ANIMAIS]',
      ipa: '/ˈɡʊd wɪð ˈtʃɪldrən/',
      meaning_en: 'Say someone or something behaves well around a group.', meaning_pt: 'bom com crianças',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'Preposição fixa: good WITH. Serve para pessoas também: "She\'s good with people". E "children" é plural irregular de "child".',
      common_errors: ['good for children', 'good with childrens'],
      examples: [
        { en: 'Is she good with children?', pt: 'Ela é boa com crianças?' },
        { en: "He's very good with other animals.", pt: 'Ele é muito bom com outros animais.' }
      ]
    },
    {
      id: 'LEX-nat1-scaredof', form: 'scared of', type: 'chunk', pattern: 'scared of + [COISA]',
      ipa: '/ˈskeəd əv/',
      meaning_en: 'Afraid of something.', meaning_pt: 'com medo de',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Preposição fixa: scared OF, nunca "scared with" nem "scared to" (que existe mas com verbo: scared to go). Mais forte: "terrified of".',
      common_errors: ['scared with dogs', 'afraid from dogs'],
      examples: [
        { en: "She's a bit scared of other dogs.", pt: 'Ela tem um pouco de medo de outros cachorros.' },
        { en: "I'm scared of heights.", pt: 'Tenho medo de altura.' }
      ]
    },
    {
      id: 'LEX-nat1-takehimforawalk', form: 'take him for a walk', type: 'chunk',
      pattern: 'take [him / her] for a walk',
      ipa: '/ˈteɪk hɪm fər ə ˈwɔːk/',
      meaning_en: 'Take a dog outside for exercise.', meaning_pt: 'levar para passear',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Expressão fixa. Também "walk the dog", que é ainda mais curta. Nunca "walk with the dog", que sugere um passeio entre iguais.',
      common_errors: ['walk with the dog', 'take him to a walk'],
      examples: [
        { en: 'Do you take him for a walk in the park?', pt: 'Você leva ele para passear no parque?' },
        { en: 'I take her for a walk every morning.', pt: 'Levo ela para passear toda manhã.' }
      ],
      accept: ['walk the dog'],
      cloze: 'for a walk'
    },
    {
      id: 'LEX-nat1-shesthree', form: "She's three", type: 'chunk', pattern: "[He's / She's] + [IDADE]",
      ipa: '/ʃiːz ˈθriː/',
      meaning_en: 'Give a pet\'s age, using he or she.', meaning_pt: 'Ela tem três anos.',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: 'Duas coisas: idade com "be" (nunca "has three years"), e "she" em vez de "it" porque o bicho tem nome. Chamar de "it" soa frio.',
      common_errors: ['She has three years', "It's three years old"],
      examples: [
        { en: "She's three. We got her from a shelter.", pt: 'Ela tem três anos. Pegamos ela num abrigo.' },
        { en: "He's almost two.", pt: 'Ele tem quase dois anos.' }
      ]
    }
  ],

  recycled: ['LEX-ptx-imtwentyfive', 'LEX-ptx-howoldareyou', 'LEX-day4-hernameis', 'LEX-rel12-hissister', 'LEX-hom1-thereisa'],

  grammar: {
    id: 'GRM-have-got-plurals',
    name_pt: 'have got e os plurais irregulares',
    noticing: [
      '[[Have you got]] any pets?',
      "[[I've got]] a dog and two cats.",
      'One mouse, two [[mice]].',
      "[[She's]] three."
    ],
    question: 'Na primeira frase, onde está o auxiliar da pergunta? E na terceira, o que aconteceu com o plural de "mouse"?',
    rule_pt: '"Have got" significa "ter" e é a forma preferida no inglês britânico: I\'ve got a dog. Na pergunta, o "have" já é o auxiliar e vai para a frente — "Have you got a dog?" — sem "do". Na negativa: "I haven\'t got a dog". A forma americana usa "do": "Do you have a dog?", "I don\'t have a dog". As duas são aceitas em qualquer lugar. Este tema concentra plurais irregulares: mouse → mice, child → children, person → people, foot → feet. E alguns não mudam nada: one fish, two fish; one sheep, two sheep. Por fim, idade em inglês usa "be", não "have": she IS three, nunca "she has three years".',
    practice: [
      { stem: '___ you got any pets?', answer: 'Have', alts: ['Do'], pt: 'Você tem bichos de estimação?' },
      { stem: "I ___ got two cats.", answer: "'ve", alts: ['have'], pt: 'Tenho dois gatos.' },
      { stem: 'One mouse, two ___.', answer: 'mice', pt: 'Um camundongo, dois camundongos.' },
      { stem: "She ___ three years old.", answer: 'is', pt: 'Ela tem três anos.' },
      { stem: "She's scared ___ other dogs.", answer: 'of', pt: 'Ela tem medo de outros cachorros.' },
      { stem: 'Is he good ___ children?', answer: 'with', pt: 'Ele é bom com crianças?' }
    ]
  },

  pronunciation: {
    focus: 'A redução de "have got" e o /aɪ/ de "mice"',
    tip_pt: 'Na fala, "I have got" quase nunca aparece inteiro: vira "I\'ve got" /aɪv ˈɡɒt/, e às vezes só /aɪv/. Em "Have you got", o "have" fica átono e reduz para /həv/ ou até /əv/. E cuidado com "mice" /maɪs/: a vogal é o ditongo de "my", não o /i/ de "miss".',
    minimal_pairs: [
      { a: "I've got /aɪv ɡɒt/", b: 'I have got (inteiro)', ipa_a: 'fala natural', ipa_b: 'excessivamente formal', pt: 'a contração é o padrão' },
      { a: 'mice /maɪs/', b: 'miss /mɪs/', ipa_a: 'ditongo', ipa_b: 'vogal curta', pt: 'a vogal muda a palavra' },
      { a: 'walk /wɔːk/', b: 'work /wɜːk/', ipa_a: 'passear', ipa_b: 'trabalhar', pt: 'o "l" de walk é mudo' }
    ],
    sentence: "I've got a dog and two cats, and I take her for a walk every morning."
  },

  l1: [
    {
      id: 'L1-has-years-pet', category: 'collocation',
      pt_trigger: 'Ela tem três anos.', wrong: 'She has three years.',
      correct_forms: ["She's three.", "She's three years old."],
      why_pt: 'O português usa "ter" para idade; o inglês usa "be". O erro é o mesmo de PTX-A1-01 com pessoas, e reaparece aqui porque falar da idade do bicho é parte fixa da conversa.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-nat1-shesthree']
    },
    {
      id: 'L1-walk-with-dog', category: 'collocation',
      pt_trigger: 'passear com o cachorro', wrong: 'walk with the dog',
      correct_forms: ['take the dog for a walk', 'walk the dog'],
      why_pt: 'O português usa "passear com", e a tradução literal sugere que os dois saíram juntos por vontade mútua. A colocação inglesa põe o dono no comando: você leva o cachorro.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-nat1-takehimforawalk']
    },
    {
      id: 'L1-do-you-have-got', category: 'word_order',
      pt_trigger: 'Você tem cachorro?', wrong: 'Do you have got a dog?',
      correct_forms: ['Have you got a dog?', 'Do you have a dog?'],
      why_pt: 'O aprendiz mistura as duas estruturas: a britânica com "have got" e a americana com "do". Cada uma tem seu auxiliar, e usar os dois juntos é redundante.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-nat1-haveyougotanypets']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual plural está ERRADO?', options: ['mice', 'children', 'fish', 'sheeps'], answer: 'sheeps', why: '"Sheep" é invariável: one sheep, two sheep.' },
    { prompt: 'Qual preposição está ERRADA?', options: ['good with children', 'scared of dogs', 'scared with dogs', 'afraid of heights'], answer: 'scared with dogs', why: 'É "scared OF" — a preposição é fixa.' },
    { prompt: 'Qual NÃO se diz sobre um bicho com nome?', options: ["She's three.", 'Do you take him for a walk?', "It's three years old.", "Her name is Luna."], answer: "It's three years old.", why: 'Para um bicho de estimação com nome, o inglês usa he ou she — "it" soa frio.' }
  ],

  sorting: {
    title: 'O plural muda como?',
    bins: [
      { key: 'irregular', label: 'Muda de forma' },
      { key: 'same', label: 'Não muda' }
    ],
    tokens: [
      { text: 'mouse → mice', bin: 'irregular', lexId: 'LEX-nat1-mice' },
      { text: 'child → children', bin: 'irregular', lexId: 'LEX-nat1-goodwithchildren' },
      { text: 'person → people', bin: 'irregular' },
      { text: 'fish → fish', bin: 'same', lexId: 'LEX-nat1-fish' },
      { text: 'sheep → sheep', bin: 'same' },
      { text: 'deer → deer', bin: 'same' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Um vizinho pergunta se você tem bichos. Diga quantos e quais.', must_use: 'LEX-nat1-ivegota', models: ["I've got a dog and two cats.", "I've got a cat. What about you?"] },
    { scaffold: 'high', situation_pt: 'Pergunte a alguém se ele tem bicho de estimação.', must_use: 'LEX-nat1-haveyougotanypets', models: ['Have you got any pets?', 'Have you got a dog?'] },
    { scaffold: 'mid', situation_pt: 'Diga a idade do seu bicho e de onde ele veio.', must_use: 'LEX-nat1-wegotherfromashelter', models: ["She's three — we got her from a shelter two years ago.", "He's two. We got him from a shelter."] },
    { scaffold: 'mid', situation_pt: 'Descreva o temperamento do seu bicho: bom com um grupo, com medo de outro.', must_use: 'LEX-nat1-scaredof', models: ["She's good with children but a bit scared of other dogs.", "He's scared of loud noises, but he's very good with people."] },
    { scaffold: 'low', situation_pt: 'Fale da rotina de passeio do seu cachorro, dizendo com que frequência.', must_use: 'LEX-nat1-takehimforawalk', models: ['I take her for a walk every morning before work.', 'We take him for a walk twice a day, usually in the park.'] },
    { scaffold: 'low', situation_pt: 'Você não tem bichos, mas gostaria de ter. Explique por quê.', must_use: 'LEX-nat1-whatkindofdog', models: ["I haven't got any pets, but I'd love a dog. What kind of dog have you got?", "No pets at the moment. I'm not sure what kind of dog would suit my flat."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Have you got any pets? Yes, I've got a dog and two cats. She's a mix — part Labrador, we think. Her name is Luna and she's three. We got her from a shelter two years ago. She's very good with children, but a bit scared of other dogs. I take her for a walk every morning.",
    translation_pt: 'Você tem bichos de estimação? Tenho, um cachorro e dois gatos. Ela é vira-lata — parte Labrador, a gente acha. O nome dela é Luna e ela tem três anos. Pegamos ela num abrigo dois anos atrás. É muito boa com crianças, mas tem um pouco de medo de outros cachorros. Levo ela para passear toda manhã.',
    tips_pt: 'Repare que o bicho é "she" o tempo todo, nunca "it" — é assim que soa natural quando o animal tem nome. E o "l" de "walk" é mudo: /wɔːk/, não "uólk".'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva sobre um bicho de estimação — seu, de alguém da família, ou um que você gostaria de ter. Diga o tipo, a idade, de onde veio, o temperamento e a rotina.',
    prompt_en: 'Write about a pet: type, age, where it came from, temperament and routine.',
    goal: 'Escrever seis frases usando he ou she para o bicho, e acertando as preposições good with / scared of.',
    min_length: 60,
    required_items: ['LEX-nat1-ivegota', 'LEX-nat1-shesthree', 'LEX-nat1-goodwithchildren', 'LEX-nat1-takehimforawalk'],
    model_answers: [
      "I've got a dog called Luna. She's a mix — part Labrador, we think — and she's three years old. We got her from a shelter two years ago, so we don't know much about her first year. She's very good with children and with my sister's cat, but she's a bit scared of other dogs, especially big ones. I take her for a walk every morning before work, and my brother takes her again in the evening. She sleeps most of the afternoon."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English: animals', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Episódios sobre animais com transcrição completa — bom para ouvir "have got" e os plurais irregulares no ritmo natural britânico.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English: pets and animals', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Vocabulário de animais no ritmo A1, com apoio visual e transcrição, na variante americana com "do you have".'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata. Notícias sobre animais aparecem toda semana e reaproveitam este vocabulário.'
    }
  ]
});
