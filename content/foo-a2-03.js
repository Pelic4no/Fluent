/* FOO-A2-03 · Supermarket and Grocery Shopping (A2) — trilha central, comida
   O ponto gramatical sao os quantificadores e a divisao contavel/incontavel,
   que o portugues nao faz e que decide entre "many" e "much". */
Content.register({
  id: 'FOO-A2-03',
  minutes: 15, difficulty: 3,

  objectives: [
    { en: 'I can choose between much, many, a few and a little correctly.', pt: 'Consigo escolher entre much, many, a few e a little corretamente.', skill: 'speaking_production' },
    { en: 'I can use the right container word for each product.', pt: 'Consigo usar a palavra de embalagem certa para cada produto.', skill: 'speaking_production' },
    { en: 'I can ask where something is and understand the answer.', pt: 'Consigo perguntar onde fica algo e entender a resposta.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: '"Quantos" em inglês tem duas formas: many e much. Você sabe quando usar cada uma?',
    prompt_en: 'How many or how much — do you know which goes where?',
    options: ['Sei', 'Confundo às vezes', 'Uso "much" sempre', 'Não sabia que tinha diferença']
  },

  audio: {
    accent: 'BrE', wpm: 125,
    lines: [
      { speaker: 'Flatmate', text: "I'm going to the supermarket. Do we need anything?" },
      { speaker: 'You', text: "We haven't got much milk left. And we need a few eggs.", me: true },
      { speaker: 'Flatmate', text: 'How many eggs?' },
      { speaker: 'You', text: 'Half a dozen should do. Oh, and a loaf of bread.', me: true },
      { speaker: 'Flatmate', text: 'Anything else?' },
      { speaker: 'You', text: "A bit of cheese, if it's not too expensive. And rice.", me: true },
      { speaker: 'Flatmate', text: 'How much rice?' },
      { speaker: 'You', text: "A bag — the big one lasts us a month.", me: true },
      { speaker: 'Flatmate', text: "Right. I've got no idea where the rice is in that shop." },
      { speaker: 'You', text: "It's in the aisle with the pasta. Ask someone if you can't find it.", me: true },
      { speaker: 'Flatmate', text: 'Will do. Back in twenty minutes.' },
      { speaker: 'You', text: 'Thanks — grab a receipt and I\'ll pay you half.', me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The supermarket is where countability becomes real', coverage: 95,
    body: [
      'English divides every noun into two groups, and Portuguese does not. Some things can be counted one by one — eggs, apples, bottles. Others cannot — milk, rice, cheese, water. Grammar books call this countable and uncountable, and learners nod along and then forget it, because in most conversations the distinction never bites.',
      'In a supermarket it bites immediately, because the two groups take different words for the same idea.',
      'For "how much of something", countable nouns take [[many]] and uncountable take [[much]]: [[How many eggs]]? [[How much rice]]? Getting this backwards — "how much eggs" — is one of the most audible A2 errors there is.',
      'For a small amount, the split repeats. Countable takes [[a few]]: [[a few eggs]], a few apples. Uncountable takes [[a little]] or, more naturally in speech, "[[a bit of]]": [[a bit of cheese]], a little milk. Portuguese uses "um pouco de" for both, which is exactly why the two get swapped.',
      'Then there is the vocabulary that rescues you from the whole problem: container words. Uncountable things become countable the moment you name what they come in. You cannot ask for "two breads", but you can ask for "[[two loaves of bread]]". Not "three milks", but "three cartons of milk". A [[bag of rice]], a bottle of oil, a jar of jam, a packet of biscuits. This is not decoration — it is how English speakers actually shop, and it sidesteps the countability question entirely.',
      'One practical piece: the word for the long passage between shelves is [[aisle]], with a silent S — it sounds exactly like "I\'ll". "It\'s in the aisle with the pasta" is the answer you will hear when you ask where something is, and not recognising the word means not understanding the {{directions}} you just requested.'
    ],
    glossary: [
      { word: 'directions', en: 'instructions telling you how to get somewhere', pt: 'orientações, instruções de caminho' }
    ],
    translation_pt: 'O inglês divide todo substantivo em dois grupos, e o português não. Algumas coisas podem ser contadas uma a uma — ovos, maçãs, garrafas. Outras não — leite, arroz, queijo, água. Os livros de gramática chamam isso de contável e incontável, e os aprendizes concordam com a cabeça e depois esquecem, porque na maioria das conversas a distinção nunca morde. Num supermercado ela morde na hora, porque os dois grupos usam palavras diferentes para a mesma ideia. Para "quanto de algo", substantivos contáveis levam "many" e incontáveis levam "much": How many eggs? How much rice? Inverter isso — "how much eggs" — é um dos erros de A2 mais audíveis que existem. Para uma quantidade pequena, a divisão se repete. Contável leva "a few": a few eggs, a few apples. Incontável leva "a little" ou, mais natural na fala, "a bit of": a bit of cheese, a little milk. O português usa "um pouco de" para os dois, e é exatamente por isso que se trocam. Depois vem o vocabulário que te salva do problema inteiro: as palavras de embalagem. Coisas incontáveis viram contáveis no momento em que você nomeia o recipiente. Você não pode pedir "two breads", mas pode pedir "two loaves of bread". Não "three milks", mas "three cartons of milk". A bag of rice, a bottle of oil, a jar of jam, a packet of biscuits. Isso não é enfeite — é como falantes de inglês de fato fazem compras, e contorna a questão da contabilidade por completo. Uma peça prática: a palavra para o corredor entre as prateleiras é "aisle", com o S mudo — soa exatamente como "I\'ll". "It\'s in the aisle with the pasta" é a resposta que você vai ouvir ao perguntar onde fica algo, e não reconhecer a palavra significa não entender a orientação que você mesmo pediu.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer say the supermarket makes countability "real"?',
      options: [
        { text: 'Because the two groups take different words for the same idea.', correct: true, feedback: 'Isso: many/much e a few/a little dependem inteiramente da divisão.' },
        { text: 'Because supermarkets use formal English.', correct: false },
        { text: 'Because food words are very difficult.', correct: false }
      ], answer: 'Because the two groups take different words for the same idea.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Which word goes with uncountable nouns?',
      options: [
        { text: 'much', correct: true },
        { text: 'many', correct: false },
        { text: 'a few', correct: false }
      ], answer: 'much', evidence: 'countable nouns take many and uncountable take much'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How do container words help?',
      options: [
        { text: 'They make uncountable things countable.', correct: true },
        { text: 'They make the sentence more formal.', correct: false },
        { text: 'They replace the need for numbers.', correct: false }
      ], answer: 'They make uncountable things countable.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer warn about the word "aisle"?',
      options: [
        { text: 'Because the silent S means you may not recognise it when spoken.', correct: true },
        { text: 'Because it is a rare word.', correct: false },
        { text: 'Because it has two meanings.', correct: false }
      ], answer: 'Because the silent S means you may not recognise it when spoken.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks container words are optional decoration.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'This is not decoration — it is how English speakers actually shop'
    }
  ],

  items: [
    {
      id: 'LEX-foo5-howmanyeggs', form: 'How many eggs?', type: 'chunk', pattern: 'How many + [CONTÁVEL PLURAL]?',
      ipa: '/ˈhaʊ ˈmeni ˈeɡz/',
      meaning_en: 'Ask the quantity of something countable.', meaning_pt: 'Quantos ovos?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: '"Many" só com contáveis no plural: how many eggs, how many people, how many times. Com incontável, use "much".',
      common_errors: ['How much eggs?', 'How many egg?'],
      examples: [
        { en: 'How many eggs?', pt: 'Quantos ovos?' },
        { en: 'How many people are coming?', pt: 'Quantas pessoas vêm?' }
      ],
      cloze: 'How many eggs'
    },
    {
      id: 'LEX-foo5-howmuchrice', form: 'How much rice?', type: 'chunk', pattern: 'How much + [INCONTÁVEL]?',
      ipa: '/ˈhaʊ ˈmʌtʃ ˈraɪs/',
      meaning_en: 'Ask the quantity of something uncountable.', meaning_pt: 'Quanto arroz?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: '"Much" com incontáveis: rice, milk, water, money, time. Também é a forma de perguntar preço: "How much is it?"',
      common_errors: ['How many rice?', 'How much rices?'],
      examples: [
        { en: 'How much rice?', pt: 'Quanto arroz?' },
        { en: 'How much milk do we need?', pt: 'Quanto leite a gente precisa?' }
      ],
      cloze: 'How much rice'
    },
    {
      id: 'LEX-foo5-afeweggs', form: 'a few eggs', type: 'chunk', pattern: 'a few + [CONTÁVEL PLURAL]',
      ipa: '/ə ˈfjuː ˈeɡz/',
      meaning_en: 'A small number of countable things.', meaning_pt: 'alguns ovos',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: '"A few" com contáveis. Cuidado: "few" sem o artigo significa "poucos" com tom negativo — "few friends" é quase nenhum amigo.',
      common_errors: ['a little eggs', 'few eggs (sem artigo, muda o sentido)'],
      examples: [
        { en: 'We need a few eggs.', pt: 'A gente precisa de alguns ovos.' },
        { en: 'I bought a few apples.', pt: 'Comprei algumas maçãs.' }
      ],
      cloze: 'a few eggs'
    },
    {
      id: 'LEX-foo5-abitofcheese', form: 'a bit of cheese', type: 'chunk', pattern: 'a bit of + [INCONTÁVEL]',
      ipa: '/ə ˈbɪt əv ˈtʃiːz/',
      meaning_en: 'A small amount of something uncountable.', meaning_pt: 'um pouco de queijo',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: '"A bit of" é a forma mais natural na fala; "a little" é o equivalente mais neutro. Os dois só com incontáveis.',
      common_errors: ['a few cheese', 'a bit of eggs'],
      examples: [
        { en: "A bit of cheese, if it's not too expensive.", pt: 'Um pouco de queijo, se não estiver muito caro.' },
        { en: 'Just a bit of milk in my coffee, please.', pt: 'Só um pouco de leite no meu café, por favor.' }
      ],
      accept: ['a little cheese'],
      cloze: 'a bit of'
    },
    {
      id: 'LEX-foo5-aloafofbread', form: 'a loaf of bread', type: 'chunk', ipa: '/ə ˈləʊf əv ˈbred/',
      meaning_en: 'One whole unit of bread.', meaning_pt: 'um pão (de forma)',
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'Não existe "a bread". O plural de "loaf" é irregular: two loaves. Uma fatia é "a slice of bread".',
      common_errors: ['a bread', 'two loafs'],
      examples: [
        { en: 'Oh, and a loaf of bread.', pt: 'Ah, e um pão de forma.' },
        { en: 'Could I have two loaves, please?', pt: 'Eu poderia levar dois pães, por favor?' }
      ],
      cloze: 'a loaf of bread'
    },
    {
      id: 'LEX-foo5-abagofrice', form: 'a bag of rice', type: 'chunk', pattern: 'a + [EMBALAGEM] + of + [PRODUTO]',
      ipa: '/ə ˈbæɡ əv ˈraɪs/',
      meaning_en: 'One packaged unit of an uncountable product.', meaning_pt: 'um pacote de arroz',
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'A estrutura que torna qualquer incontável contável: a bottle of water, a carton of milk, a jar of jam, a packet of biscuits, a tin of tomatoes.',
      common_errors: ['a rice', 'two rices'],
      examples: [
        { en: 'A bag — the big one lasts us a month.', pt: 'Um pacote — o grande dura um mês para a gente.' },
        { en: 'We need a bottle of oil and a carton of milk.', pt: 'A gente precisa de uma garrafa de óleo e uma caixa de leite.' }
      ],
      cloze: 'a bag of rice'
    },
    {
      id: 'LEX-foo5-wehaventgotmuch', form: "We haven't got much", type: 'chunk',
      pattern: "We haven't got much + [INCONTÁVEL] + left",
      ipa: '/wiː ˈhævnt ˈɡɒt ˈmʌtʃ/',
      meaning_en: 'Say the supply is running low.', meaning_pt: 'A gente não tem muito…',
      register: 'informal', freq: 'high', functions: ['informing'],
      usage_note: '"Much" aparece sobretudo em negativa e pergunta. Em afirmativa, prefira "a lot of": "We\'ve got a lot of milk", não "much milk".',
      common_errors: ["We haven't got many milk", "We don't have much milks"],
      examples: [
        { en: "We haven't got much milk left.", pt: 'Não sobrou muito leite.' },
        { en: "There isn't much time.", pt: 'Não tem muito tempo.' }
      ],
      cloze: "haven't got much"
    },
    {
      id: 'LEX-foo5-aisle', form: 'aisle', type: 'single_word', ipa: '/aɪl/',
      meaning_en: 'The passage between shelves in a shop.', meaning_pt: 'corredor (de supermercado)',
      register: 'neutral', freq: 'high',
      usage_note: 'O "s" é MUDO: soa exatamente como "I\'ll". A mesma palavra serve no avião: "an aisle seat". Não reconhecê-la falada é o problema.',
      common_errors: ['aisle pronunciado /aɪsl/', 'corridor (que é corredor de prédio)'],
      examples: [
        { en: "It's in the aisle with the pasta.", pt: 'Fica no corredor da massa.' },
        { en: 'Which aisle is the rice in?', pt: 'Em que corredor fica o arroz?' }
      ]
    },
    {
      id: 'LEX-foo5-doweneedanything', form: 'Do we need anything?', type: 'chunk',
      ipa: '/dʊ wiː ˈniːd ˈeniθɪŋ/',
      meaning_en: 'Ask whether anything is missing before shopping.', meaning_pt: 'A gente precisa de alguma coisa?',
      register: 'informal', freq: 'high', functions: ['asking'],
      usage_note: '"Anything" em pergunta e negativa; "something" em afirmativa. A resposta natural inclui a quantidade, não só o produto.',
      common_errors: ['Do we need something?', 'We need anything?'],
      examples: [
        { en: "I'm going to the supermarket. Do we need anything?", pt: 'Vou ao supermercado. A gente precisa de alguma coisa?' },
        { en: 'Do we need anything else?', pt: 'A gente precisa de mais alguma coisa?' }
      ],
      cloze: 'need anything'
    },
    {
      id: 'LEX-foo5-halfadozen', form: 'half a dozen', type: 'chunk', ipa: '/ˌhɑːf ə ˈdʌzn/',
      meaning_en: 'Six of something.', meaning_pt: 'meia dúzia',
      register: 'informal', freq: 'mid', functions: ['describing'],
      usage_note: 'Ordem fixa: "half a dozen", não "a half dozen" no britânico. "Dozen" não leva -s depois de número: two dozen eggs.',
      common_errors: ['a half dozen', 'half of a dozen', 'two dozens'],
      examples: [
        { en: 'Half a dozen should do.', pt: 'Meia dúzia deve dar.' },
        { en: 'We need two dozen eggs for the cake.', pt: 'Precisamos de duas dúzias de ovos para o bolo.' }
      ],
      cloze: 'half a dozen'
    }
  ],

  recycled: ['LEX-foo1-someany', 'LEX-foo1-aglassof', 'LEX-sho-howmuchisthis', 'LEX-hom1-thereisnta', 'LEX-foo4-imallergicto'],

  grammar: {
    id: 'GRM-countable-quantifiers',
    name_pt: 'much, many, a few, a little: contável ou incontável decide',
    noticing: [
      '[[How many]] eggs?',
      '[[How much]] rice?',
      'We need [[a few]] eggs.',
      '[[A bit of]] cheese, please.',
      "We haven't got [[much]] milk left."
    ],
    question: 'Olhe para o substantivo depois de cada quantificador. O que "eggs" tem que "rice" não tem?',
    rule_pt: 'Substantivos contáveis têm plural e podem vir com número: one egg, two eggs. Incontáveis não: rice, milk, money, time, advice. A escolha do quantificador segue essa divisão. Para perguntar quantidade: "how many" + contável plural, "how much" + incontável. Para pouca quantidade: "a few" + contável, "a little" ou "a bit of" + incontável. "Much" e "many" aparecem sobretudo em pergunta e negativa; na afirmativa o natural é "a lot of", que serve para os dois. E qualquer incontável vira contável com uma palavra de embalagem: a bag of rice, a carton of milk, a loaf of bread.',
    practice: [
      { stem: 'How ___ eggs do we need?', answer: 'many', pt: 'Quantos ovos a gente precisa?' },
      { stem: 'How ___ milk is left?', answer: 'much', pt: 'Quanto leite sobrou?' },
      { stem: 'We need ___ apples. (alguns)', answer: 'a few', pt: 'A gente precisa de algumas maçãs.' },
      { stem: 'Just ___ of cheese, please. (um pouco)', answer: 'a bit', alts: ['a little'], pt: 'Só um pouco de queijo, por favor.' },
      { stem: 'Could I have a ___ of bread?', answer: 'loaf', pt: 'Eu poderia levar um pão?' },
      { stem: "We haven't got ___ time.", answer: 'much', pt: 'A gente não tem muito tempo.' }
    ]
  },

  pronunciation: {
    focus: 'O "s" mudo de "aisle" e o plural irregular "loaves"',
    tip_pt: '"Aisle" soa exatamente como "I\'ll": /aɪl/, com o S completamente mudo. É a palavra que você mais vai OUVIR num supermercado ao perguntar onde algo fica, então reconhecê-la importa mais que produzi-la. E "loaf" vira "loaves" no plural, com a mudança de F para V — o mesmo padrão de knife/knives e life/lives.',
    minimal_pairs: [
      { a: 'aisle /aɪl/', b: "I'll /aɪl/", ipa_a: 'corredor', ipa_b: 'eu vou', pt: 'homófonos perfeitos' },
      { a: 'loaf /ləʊf/', b: 'loaves /ləʊvz/', ipa_a: 'singular com /f/', ipa_b: 'plural com /v/', pt: 'como knife/knives' },
      { a: 'much /mʌtʃ/', b: 'match /mætʃ/', ipa_a: 'vogal central', ipa_b: 'vogal aberta', pt: 'a vogal separa as duas' }
    ],
    sentence: "How much rice and how many eggs? They're in the aisle with the bread."
  },

  l1: [
    {
      id: 'L1-much-many-swap', category: 'countability',
      pt_trigger: 'Quantos ovos?', wrong: 'How much eggs?',
      correct_forms: ['How many eggs?'],
      why_pt: 'O português usa "quanto/quantos" apenas variando o número, sem distinguir contável de incontável. O inglês tem duas palavras diferentes, e a troca é um dos erros de A2 mais audíveis.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-foo5-howmanyeggs', 'LEX-foo5-howmuchrice']
    },
    {
      id: 'L1-a-bread', category: 'countability',
      pt_trigger: 'um pão', wrong: 'a bread',
      correct_forms: ['a loaf of bread', 'a roll'],
      why_pt: '"Pão" é contável em português e incontável em inglês. Sem a palavra de embalagem, a frase fica agramatical — e o mesmo vale para "a rice", "a milk", "an advice".',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-foo5-aloafofbread', 'LEX-foo5-abagofrice']
    },
    {
      id: 'L1-few-little-swap', category: 'countability',
      pt_trigger: 'um pouco de queijo / alguns ovos', wrong: 'a few cheese / a little eggs',
      correct_forms: ['a bit of cheese', 'a few eggs'],
      why_pt: 'O português cobre os dois com "um pouco de" e "alguns", sem que a escolha dependa da contabilidade do substantivo. Em inglês depende, e a inversão soa imediatamente estranha.',
      severity: 'sounds_foreign', frequency: 'common', related: ['LEX-foo5-afeweggs', 'LEX-foo5-abitofcheese']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é incontável?', options: ['rice', 'milk', 'egg', 'cheese'], answer: 'egg', why: 'Ovo se conta: one egg, two eggs. Os outros três precisam de embalagem para serem contados.' },
    { prompt: 'Qual frase está ERRADA?', options: ['How many eggs?', 'How much rice?', 'How much eggs?', 'How many people?'], answer: 'How much eggs?', why: '"Eggs" é contável: pede "how many".' },
    { prompt: 'Qual NÃO é palavra de embalagem?', options: ['a bag of', 'a loaf of', 'a carton of', 'a few of'], answer: 'a few of', why: '"A few" é quantificador, não embalagem — e só vai com contáveis.' }
  ],

  sorting: {
    title: 'Contável ou incontável?',
    bins: [
      { key: 'count', label: 'Contável (many, a few)' },
      { key: 'uncount', label: 'Incontável (much, a bit of)' }
    ],
    tokens: [
      { text: 'eggs', bin: 'count', lexId: 'LEX-foo5-afeweggs' },
      { text: 'apples', bin: 'count' },
      { text: 'people', bin: 'count' },
      { text: 'rice', bin: 'uncount', lexId: 'LEX-foo5-howmuchrice' },
      { text: 'milk', bin: 'uncount' },
      { text: 'cheese', bin: 'uncount', lexId: 'LEX-foo5-abitofcheese' },
      { text: 'bread', bin: 'uncount', lexId: 'LEX-foo5-aloafofbread' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Seu colega vai ao mercado. Diga que o leite está acabando.', must_use: 'LEX-foo5-wehaventgotmuch', models: ["We haven't got much milk left.", "There isn't much milk left."] },
    { scaffold: 'high', situation_pt: 'Peça uma quantidade pequena de ovos.', must_use: 'LEX-foo5-afeweggs', models: ['We need a few eggs.', 'Just a few eggs, please.'] },
    { scaffold: 'mid', situation_pt: 'Pergunte a quantidade exata de dois produtos: um contável e um incontável.', must_use: 'LEX-foo5-howmanyeggs', models: ['How many eggs and how much rice?', 'How many apples do we need? And how much milk?'] },
    { scaffold: 'mid', situation_pt: 'Peça pão e arroz usando as palavras de embalagem certas.', must_use: 'LEX-foo5-aloafofbread', models: ['A loaf of bread and a bag of rice, please.', 'Could I have two loaves of bread?'] },
    { scaffold: 'low', situation_pt: 'Você não acha um produto no mercado. Pergunte a um funcionário e entenda a resposta.', must_use: 'LEX-foo5-aisle', models: ["Excuse me, which aisle is the rice in? — It's in the aisle with the pasta, thanks.", 'Sorry, where do I find the olive oil? Which aisle?'] },
    { scaffold: 'low', situation_pt: 'Faça uma lista de compras falada com cinco itens, usando quantificadores e embalagens variados.', must_use: 'LEX-foo5-abagofrice', models: ["A bag of rice, a loaf of bread, half a dozen eggs, a bit of cheese and a carton of milk.", "We need a bag of rice, a few onions, a bottle of oil and not much else."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "I'm going to the supermarket — do we need anything? We haven't got much milk left, and we need a few eggs. How many? Half a dozen should do. Oh, and a loaf of bread and a bit of cheese. How much rice? A bag. It's in the aisle with the pasta.",
    translation_pt: 'Vou ao supermercado — a gente precisa de alguma coisa? Não sobrou muito leite, e a gente precisa de alguns ovos. Quantos? Meia dúzia deve dar. Ah, e um pão e um pouco de queijo. Quanto arroz? Um pacote. Fica no corredor da massa.',
    tips_pt: 'Repare no revezamento entre "many" e "much" e entre "a few" e "a bit of" — cada um puxado pelo substantivo que vem depois. E lembre: "aisle" soa igual a "I\'ll", sem nenhum S.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Escreva uma mensagem para alguém que vai ao supermercado por você, com pelo menos seis itens. Use quantificadores e palavras de embalagem corretos para cada tipo de produto.',
    prompt_en: 'Write a shopping message with at least six items, using the correct quantifiers and container words.',
    goal: 'A pessoa comprar exatamente o que você precisa, na quantidade certa.',
    min_length: 60,
    required_items: ['LEX-foo5-afeweggs', 'LEX-foo5-abitofcheese', 'LEX-foo5-aloafofbread', 'LEX-foo5-abagofrice'],
    model_answers: [
      "Thanks for going! Here's the list. We need a few eggs — half a dozen is fine — and a loaf of bread, the brown one if they have it. We haven't got much milk left, so grab two cartons. A bag of rice, the big one, and a bit of cheese if it's not too expensive. Also a few onions and a bottle of olive oil. I think that's everything. The rice is in the aisle with the pasta, in case you can't find it. Keep the receipt and I'll pay you half."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English You Need: shopping for food', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'Compras de supermercado em inglês britânico, com transcrição — as palavras de embalagem e os quantificadores aparecem em contexto real.'
    },
    {
      title: 'VOA Learning English — Everyday Grammar: count and noncount nouns', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1644',
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Ataca diretamente a distinção contável/incontável, que é o ponto gramatical do módulo e a origem de todos os erros aqui.'
    },
    {
      title: 'News in Levels — Level 2', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A2', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata. Notícias sobre preços e alimentos usam quantificadores o tempo todo.'
    }
  ]
});
