/* HEA-A1-02 · At the Pharmacy (A1) — trilha central, saúde
   Segurança crítica: é o módulo em que um erro de vocabulário tem
   consequência física, não só social. */
Content.register({
  id: 'HEA-A1-02',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can ask for something for a common symptom.', pt: 'Consigo pedir algo para um sintoma comum.', skill: 'speaking_interaction' },
    { en: 'I can warn a pharmacist about an allergy or a medicine I take.', pt: 'Consigo avisar o farmacêutico de uma alergia ou remédio que eu tomo.', skill: 'speaking_interaction' },
    { en: 'I can understand instructions about how often to take something.', pt: 'Consigo entender instruções sobre de quanto em quanto tempo tomar algo.', skill: 'listening' }
  ],

  warmup: {
    prompt_pt: 'Numa farmácia no exterior, o que você acha mais arriscado?',
    prompt_en: 'At a pharmacy abroad, what feels riskiest to you?',
    options: ['Não saber o nome do remédio', 'Não entender a dosagem', 'Não conseguir explicar o sintoma', 'Esquecer de avisar de uma alergia']
  },

  audio: {
    accent: 'BrE', wpm: 115,
    lines: [
      { speaker: 'Pharmacist', text: 'Hello — how can I help?' },
      { speaker: 'You', text: "Hi. Do you have something for a sore throat?", me: true },
      { speaker: 'Pharmacist', text: 'Of course. Is it painful when you swallow?' },
      { speaker: 'You', text: 'Yes, quite. And I have a bit of a headache too.', me: true },
      { speaker: 'Pharmacist', text: 'How long have you had it?' },
      { speaker: 'You', text: 'Since yesterday morning.', me: true },
      { speaker: 'Pharmacist', text: 'Right. These lozenges should help, and paracetamol for the headache.' },
      { speaker: 'You', text: "Sorry — I'm allergic to aspirin. Is there any in these?", me: true },
      { speaker: 'Pharmacist', text: 'No, none at all. Paracetamol is completely different.' },
      { speaker: 'You', text: 'Good. How often should I take them?', me: true },
      { speaker: 'Pharmacist', text: 'One every four hours, and no more than eight in a day.' },
      { speaker: 'You', text: 'Got it. Do I need a prescription for anything stronger?', me: true },
      { speaker: 'Pharmacist', text: "Yes, you would. But try these first — most people don't need more." }
    ]
  },

  text: {
    genre: 'article', title: 'The one place where getting a word wrong actually hurts', coverage: 95,
    body: [
      'Most language mistakes are social. You sound odd, someone smiles, life continues. A pharmacy is the exception: here the words carry doses, and a misunderstanding has a physical consequence.',
      'The good news is that the whole interaction runs on a short, fixed script. It opens with one question: "[[Do you have something for]] a sore throat?" You do not need the name of a medicine — you name the symptom, and the pharmacist supplies the product. That single pattern replaces an entire vocabulary of drug names.',
      'Then come the questions you will be asked, and they are always the same three. "[[How long have you had it?]]" — answer with "since" for a starting point (since yesterday) or "for" for a duration (for two days). "Are you taking anything else?" And "Any allergies?"',
      'That third one deserves care. "[[I\'m allergic to]]" is not a phrase to soften or apologise for; state it plainly and early. And be specific: many Brazilians say "remédio para dor" where English needs the actual drug name — [[paracetamol]] (called "acetaminophen" in the United States), [[ibuprofen]], aspirin. These are not interchangeable, and one of them may be exactly what you must avoid.',
      'The instructions come back in a fixed shape too. "[[One every four hours]]" is the standard frequency formula, usually followed by a ceiling: "no more than eight in a day". If you catch nothing else, catch the number and the interval.',
      'Finally, the word that decides whether you can buy at all: a [[prescription]] is the paper from a doctor. Without one, you are limited to what is sold [[over the counter]] — which, in most countries, is far less than what a Brazilian pharmacy will hand you {{freely}}.'
    ],
    glossary: [
      { word: 'freely', en: 'without restriction or control', pt: 'livremente, sem restrição' }
    ],
    translation_pt: 'A maioria dos erros de língua é social. Você soa estranho, alguém sorri, a vida continua. Uma farmácia é a exceção: aqui as palavras carregam doses, e um mal-entendido tem consequência física. A boa notícia é que a interação inteira roda sobre um roteiro curto e fixo. Ela abre com uma pergunta: "Do you have something for a sore throat?". Você não precisa do nome de um remédio — você nomeia o sintoma, e o farmacêutico fornece o produto. Esse padrão sozinho substitui um vocabulário inteiro de nomes de medicamentos. Depois vêm as perguntas que farão a você, e são sempre as mesmas três. "How long have you had it?" — responda com "since" para um ponto de início (since yesterday) ou "for" para uma duração (for two days). "Are you taking anything else?" E "Any allergies?". Essa terceira merece cuidado. "I\'m allergic to" não é uma frase para suavizar ou pedir desculpa; diga com clareza e cedo. E seja específico: muitos brasileiros dizem "remédio para dor" onde o inglês precisa do nome real do medicamento — paracetamol (chamado "acetaminophen" nos Estados Unidos), ibuprofen, aspirina. Eles não são intercambiáveis, e um deles pode ser exatamente o que você precisa evitar. As instruções voltam num formato fixo também. "One every four hours" é a fórmula padrão de frequência, geralmente seguida de um teto: "no more than eight in a day". Se você não pegar mais nada, pegue o número e o intervalo. Por fim, a palavra que decide se você pode comprar: "prescription" é o papel do médico. Sem ele, você fica limitado ao que é vendido "over the counter" — o que, na maioria dos países, é bem menos do que uma farmácia brasileira te entrega livremente.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why does the writer call the pharmacy an exception among language situations?',
      options: [
        { text: 'Because pharmacists speak faster than other people.', correct: false },
        { text: 'Because a misunderstanding there has a physical consequence, not just a social one.', correct: true, feedback: 'Isso: as palavras carregam doses.' },
        { text: 'Because the vocabulary is very large.', correct: false }
      ], answer: 'Because a misunderstanding there has a physical consequence, not just a social one.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What replaces knowing many medicine names?',
      options: [
        { text: 'Naming the symptom instead of the product.', correct: true },
        { text: 'Showing the pharmacist your phone.', correct: false },
        { text: 'Asking for the strongest option.', correct: false }
      ], answer: 'Naming the symptom instead of the product.', evidence: 'you name the symptom, and the pharmacist supplies the product'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is paracetamol called in the United States?',
      options: [
        { text: 'acetaminophen', correct: true },
        { text: 'ibuprofen', correct: false },
        { text: 'aspirin', correct: false }
      ], answer: 'acetaminophen'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer warn against saying only "remédio para dor"?',
      options: [
        { text: 'Because it is grammatically wrong.', correct: false },
        { text: 'Because the specific drug matters — one of them may be the one you must avoid.', correct: true },
        { text: 'Because pharmacists prefer brand names.', correct: false }
      ], answer: 'Because the specific drug matters — one of them may be the one you must avoid.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer suggests you should soften how you mention an allergy.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'not a phrase to soften or apologise for'
    }
  ],

  items: [
    {
      id: 'LEX-hea2-doyouhavesomethingfor', form: 'Do you have something for', type: 'chunk',
      pattern: 'Do you have something for + [SINTOMA]?',
      ipa: '/dʒuː ˈhæv ˈsʌmθɪŋ fɔː/',
      meaning_en: 'Ask a pharmacist for a remedy by naming the symptom.', meaning_pt: 'Você tem alguma coisa para…?',
      register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'A pergunta que abre a farmácia inteira. Você nomeia o SINTOMA, não o remédio — isso dispensa saber nomes de medicamentos.',
      common_errors: ['Do you have some for headache?', 'Have you something for'],
      examples: [
        { en: 'Do you have something for a sore throat?', pt: 'Você tem alguma coisa para dor de garganta?' },
        { en: 'Do you have something for a cough?', pt: 'Você tem alguma coisa para tosse?' }
      ],
      cloze: 'something for'
    },
    {
      id: 'LEX-hea2-sorethroat', form: 'a sore throat', type: 'chunk', ipa: '/ə ˈsɔː ˈθrəʊt/',
      meaning_en: 'Pain in the throat, usually from illness.', meaning_pt: 'dor de garganta',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: '"Sore" é o adjetivo de dor por inflamação ou esforço: sore throat, sore muscles, sore eyes. Não confundir com "sour" (azedo).',
      common_errors: ['throat pain', 'sour throat'],
      examples: [
        { en: 'Do you have something for a sore throat?', pt: 'Você tem alguma coisa para dor de garganta?' },
        { en: "I've had a sore throat since yesterday.", pt: 'Estou com dor de garganta desde ontem.' }
      ]
    },
    {
      id: 'LEX-hea2-howlonghaveyouhadit', form: 'How long have you had it?', type: 'chunk',
      ipa: '/ˈhaʊ ˈlɒŋ həv juː ˈhæd ɪt/',
      meaning_en: 'Ask since when someone has had a symptom.', meaning_pt: 'Há quanto tempo você está assim?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'Present perfect porque o sintoma começou no passado e continua. A resposta usa "since" (ponto de início) ou "for" (duração).',
      common_errors: ['How long do you have it?', 'How much time you have it?'],
      examples: [
        { en: 'How long have you had it?', pt: 'Há quanto tempo você está assim?' },
        { en: 'How long have you had the cough?', pt: 'Há quanto tempo você está com essa tosse?' }
      ],
      cloze: 'How long have you had'
    },
    {
      id: 'LEX-hea2-sinceyesterday', form: 'since yesterday', type: 'chunk', pattern: 'since + [PONTO NO TEMPO]',
      ipa: '/sɪns ˈjestədeɪ/',
      meaning_en: 'Say when something started.', meaning_pt: 'desde ontem',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"Since" marca o ponto de início: since yesterday, since Monday, since 2010. Para duração, use "for": for two days, for a week.',
      common_errors: ['for yesterday', 'since two days'],
      examples: [
        { en: 'Since yesterday morning.', pt: 'Desde ontem de manhã.' },
        { en: "I've felt like this since Monday.", pt: 'Estou me sentindo assim desde segunda.' }
      ]
    },
    {
      id: 'LEX-hea2-imallergictoaspirin', form: "I'm allergic to", type: 'chunk',
      pattern: "I'm allergic to + [SUBSTÂNCIA]",
      ipa: '/aɪm əˈlɜːdʒɪk tuː/',
      meaning_en: 'Warn that a substance makes you ill.', meaning_pt: 'Sou alérgico(a) a…',
      register: 'neutral', freq: 'high', functions: ['warning'],
      usage_note: 'Preposição obrigatória: "to", nunca "of" ou "with". Diga cedo e sem suavizar — é informação de segurança, não pedido.',
      common_errors: ["I'm allergic of aspirin", 'I have allergy to aspirin'],
      examples: [
        { en: "I'm allergic to aspirin.", pt: 'Sou alérgico a aspirina.' },
        { en: "She's allergic to penicillin.", pt: 'Ela é alérgica a penicilina.' }
      ],
      cloze: 'allergic to'
    },
    {
      id: 'LEX-hea2-paracetamol', form: 'paracetamol', type: 'single_word', ipa: '/ˌpærəˈsiːtəmɒl/',
      meaning_en: 'A common painkiller and fever reducer.', meaning_pt: 'paracetamol',
      register: 'neutral', freq: 'high',
      usage_note: 'Nos Estados Unidos chama-se "acetaminophen" — mesmo remédio, nome completamente diferente. No Reino Unido e no Brasil, "paracetamol".',
      common_errors: ['paracetamol pronunciado à portuguesa'],
      examples: [
        { en: 'Paracetamol for the headache.', pt: 'Paracetamol para a dor de cabeça.' },
        { en: 'Can I take paracetamol with this?', pt: 'Posso tomar paracetamol junto com isso?' }
      ],
      accept: ['acetaminophen']
    },
    {
      id: 'LEX-hea2-howoftenshoulditake', form: 'How often should I take them?', type: 'chunk',
      ipa: '/ˈhaʊ ˈɒfn ʃəd aɪ ˈteɪk ðəm/',
      meaning_en: 'Ask about dosage frequency.', meaning_pt: 'De quanto em quanto tempo devo tomar?',
      register: 'neutral', freq: 'high', functions: ['asking'],
      usage_note: 'O verbo para medicamento é "take", nunca "drink" nem "use". Se você fizer uma pergunta só na farmácia, que seja esta.',
      common_errors: ['How much time I should take?', 'How often should I drink them?'],
      examples: [
        { en: 'How often should I take them?', pt: 'De quanto em quanto tempo devo tomar?' },
        { en: 'How often should I take this?', pt: 'De quanto em quanto tempo devo tomar isto?' }
      ],
      cloze: 'How often should I take'
    },
    {
      id: 'LEX-hea2-oneeveryfourhours', form: 'one every four hours', type: 'chunk',
      pattern: 'one every + [NÚMERO] + hours',
      ipa: '/wʌn ˈevri ˈfɔːr ˈaʊəz/',
      meaning_en: 'State how frequently to take a dose.', meaning_pt: 'um a cada quatro horas',
      register: 'neutral', freq: 'high', functions: ['instructing'],
      usage_note: 'Fórmula fixa da dosagem. Costuma vir com um teto: "no more than eight in a day". Se pegar só o número e o intervalo, já está seguro.',
      common_errors: ['one each four hours', 'one every four hour'],
      examples: [
        { en: 'One every four hours, and no more than eight in a day.', pt: 'Um a cada quatro horas, e não mais que oito por dia.' },
        { en: 'Take one every six hours.', pt: 'Tome um a cada seis horas.' }
      ],
      cloze: 'every four hours'
    },
    {
      id: 'LEX-hea2-prescription', form: 'a prescription', type: 'single_word', ipa: '/ə prɪˈskrɪpʃn/',
      meaning_en: 'The paper from a doctor that lets you buy certain medicines.', meaning_pt: 'receita médica',
      register: 'neutral', freq: 'high',
      usage_note: '"Prescription" é a receita; "recipe" é receita de COMIDA — falso cognato clássico. Pergunta útil: "Do I need a prescription for this?"',
      common_errors: ['a recipe', 'a medical recipe'],
      examples: [
        { en: 'Do I need a prescription for anything stronger?', pt: 'Preciso de receita para algo mais forte?' },
        { en: 'You need a prescription for that one.', pt: 'Você precisa de receita para esse.' }
      ]
    },
    {
      id: 'LEX-hea2-overthecounter', form: 'over the counter', type: 'chunk', ipa: '/ˌəʊvə ðə ˈkaʊntə/',
      meaning_en: 'Sold without a prescription.', meaning_pt: 'sem receita, de venda livre',
      register: 'neutral', freq: 'mid', functions: ['describing'],
      usage_note: 'Expressão fixa da farmácia. Muitas vezes abreviada "OTC" em embalagens e sites. Oposto: "prescription only".',
      common_errors: ['on the counter', 'without recipe'],
      examples: [
        { en: 'Is this available over the counter?', pt: 'Isso é de venda livre?' },
        { en: 'You can buy it over the counter.', pt: 'Você pode comprar sem receita.' }
      ],
      cloze: 'over the counter'
    }
  ],

  recycled: ['LEX-hea1-haveaheadache', 'LEX-hea1-doyouhaveafever', 'LEX-hea1-painkiller', 'LEX-foo4-imallergicto', 'LEX-pol-couldyou'],

  grammar: {
    id: 'GRM-since-for-present-perfect',
    name_pt: 'since e for: desde quando, e por quanto tempo',
    noticing: [
      '[[How long have you had]] it?',
      "[[Since]] yesterday morning.",
      "I've had a sore throat [[for]] two days.",
      "[[How often]] should I take them?"
    ],
    question: 'Compare "since yesterday" com "for two days". Qual das duas dá um PONTO no tempo e qual dá uma DURAÇÃO?',
    rule_pt: 'Para um sintoma que começou no passado e continua agora, o inglês usa o present perfect: "I have had a sore throat", "How long have you had it?". Nunca o presente simples — "I have a sore throat since yesterday" está errado. Depois dele, duas preposições dividem o trabalho: "since" marca o PONTO em que começou (since yesterday, since Monday, since 3 o\'clock) e "for" marca a DURAÇÃO (for two days, for a week, for an hour). O erro brasileiro mais comum é usar "since" com duração — "since two days" — porque o português usa "desde" e "há" de forma mais solta.',
    practice: [
      { stem: "I've had it ___ yesterday.", answer: 'since', pt: 'Estou assim desde ontem.' },
      { stem: "I've had it ___ two days.", answer: 'for', pt: 'Estou assim há dois dias.' },
      { stem: 'How long ___ you had it?', answer: 'have', pt: 'Há quanto tempo você está assim?' },
      { stem: "I'm allergic ___ aspirin.", answer: 'to', pt: 'Sou alérgico a aspirina.' },
      { stem: 'Take one ___ four hours.', answer: 'every', pt: 'Tome um a cada quatro horas.' },
      { stem: 'Do I need a ___ for this? (receita)', answer: 'prescription', pt: 'Preciso de receita para isto?' }
    ]
  },

  pronunciation: {
    focus: 'As palavras longas de farmácia, e onde cai a batida em cada uma',
    tip_pt: 'Três palavras deste módulo são longas e o acento não está onde o português colocaria. "allergic" bate na SEGUNDA sílaba: a-LER-jic /əˈlɜːdʒɪk/ — não A-lergic. "prescription" bate na segunda também: pre-SCRIP-tion. E "paracetamol" tem cinco sílabas com a batida na terceira: pa-ra-CE-ta-mol /ˌpærəˈsiːtəmɒl/. Errar o acento aqui é o que faz o farmacêutico pedir para repetir — justamente no momento em que você não quer repetir.',
    minimal_pairs: [
      { a: 'a-LER-jic', b: 'A-lergic', ipa_a: '/əˈlɜːdʒɪk/', ipa_b: '✗', pt: 'batida na segunda sílaba' },
      { a: 'sore /sɔː/', b: 'sour /ˈsaʊə/', ipa_a: 'dolorido', ipa_b: 'azedo', pt: 'sore throat, não sour throat' },
      { a: 'prescription', b: 'recipe', ipa_a: '/prɪˈskrɪpʃn/ receita médica', ipa_b: '/ˈresəpi/ receita de comida', pt: 'falso cognato clássico' }
    ],
    sentence: "I'm allergic to aspirin — do I need a prescription for the sore throat?"
  },

  l1: [
    {
      id: 'L1-since-duration', category: 'preposition',
      pt_trigger: 'Estou assim há dois dias.', wrong: "I have a sore throat since two days.",
      correct_forms: ["I've had a sore throat for two days.", "I've had it since Monday."],
      why_pt: 'Dois erros de uma vez: o português usa presente onde o inglês exige present perfect, e "há" vira "since" em vez de "for". "Since" só aceita ponto no tempo; duração pede "for".',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-hea2-sinceyesterday', 'LEX-hea2-howlonghaveyouhadit']
    },
    {
      id: 'L1-recipe-prescription', category: 'false_friend',
      pt_trigger: 'Preciso de receita?', wrong: 'Do I need a recipe?',
      correct_forms: ['Do I need a prescription?'],
      why_pt: '"Receita" cobre as duas coisas em português; em inglês "recipe" é só de cozinha. Numa farmácia, perguntar por "recipe" gera confusão exatamente onde a clareza importa.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-hea2-prescription']
    },
    {
      id: 'L1-drink-medicine', category: 'collocation',
      pt_trigger: 'Tomar remédio', wrong: 'drink the medicine',
      correct_forms: ['take the medicine', 'take one every four hours'],
      why_pt: 'O português "tomar" cobre líquidos e comprimidos. Em inglês, medicamento se "take", independentemente da forma — "drink" restringe a líquidos e soa estranho para comprimido.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-hea2-howoftenshoulditake', 'LEX-hea2-oneeveryfourhours']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO é um sintoma?', options: ['a sore throat', 'a headache', 'a cough', 'a prescription'], answer: 'a prescription', why: '"Prescription" é o papel do médico, não um sintoma.' },
    { prompt: 'Qual frase está ERRADA?', options: ["I've had it since Monday.", "I've had it for two days.", "I have it since two days.", "How long have you had it?"], answer: 'I have it since two days.', why: 'Dois erros: precisa de present perfect, e duração pede "for", não "since".' },
    { prompt: 'Qual verbo se usa com remédio?', options: ['take', 'drink', 'use', 'eat'], answer: 'take', why: 'Em inglês, medicamento sempre se "take" — comprimido, xarope ou gota.' }
  ],

  sorting: {
    title: 'since ou for?',
    bins: [
      { key: 'since', label: 'since (ponto de início)' },
      { key: 'for', label: 'for (duração)' }
    ],
    tokens: [
      { text: '___ yesterday', bin: 'since', lexId: 'LEX-hea2-sinceyesterday' },
      { text: '___ Monday', bin: 'since' },
      { text: '___ this morning', bin: 'since' },
      { text: '___ two days', bin: 'for' },
      { text: '___ a week', bin: 'for' },
      { text: '___ a few hours', bin: 'for' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Você entra numa farmácia com dor de garganta. Peça algo.', must_use: 'LEX-hea2-doyouhavesomethingfor', models: ['Do you have something for a sore throat?', 'Hi — do you have something for a sore throat?'] },
    { scaffold: 'high', situation_pt: 'O farmacêutico pergunta há quanto tempo você está assim. Começou ontem de manhã.', must_use: 'LEX-hea2-sinceyesterday', models: ['Since yesterday morning.', "I've had it since yesterday."] },
    { scaffold: 'mid', situation_pt: 'Antes de aceitar o remédio, avise da sua alergia.', must_use: 'LEX-hea2-imallergictoaspirin', models: ["Sorry — I'm allergic to aspirin. Is there any in these?", "Just so you know, I'm allergic to aspirin."] },
    { scaffold: 'mid', situation_pt: 'Você aceitou o remédio. Descubra a dosagem antes de sair.', must_use: 'LEX-hea2-howoftenshoulditake', models: ['How often should I take them?', 'And how often should I take it?'] },
    { scaffold: 'low', situation_pt: 'Você quer saber se dá para comprar sem ir ao médico.', must_use: 'LEX-hea2-overthecounter', models: ['Is this available over the counter, or do I need a prescription?', 'Can I get something like this over the counter?'] },
    { scaffold: 'low', situation_pt: 'Explique ao farmacêutico dois sintomas seus e há quanto tempo estão acontecendo.', must_use: 'LEX-hea2-sorethroat', models: ["I've had a sore throat since yesterday, and a headache since this morning.", "I have a sore throat and a bit of a headache — it started two days ago."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "Hi. Do you have something for a sore throat? Yes, it's painful when I swallow, and I have a bit of a headache too. Since yesterday morning. Sorry — I'm allergic to aspirin. Is there any in these? Good. How often should I take them? One every four hours. Do I need a prescription for anything stronger?",
    translation_pt: 'Oi. Você tem alguma coisa para dor de garganta? Sim, dói quando engulo, e estou com um pouco de dor de cabeça também. Desde ontem de manhã. Desculpa — sou alérgico a aspirina. Tem alguma nesses? Bom. De quanto em quanto tempo devo tomar? Um a cada quatro horas. Preciso de receita para algo mais forte?',
    tips_pt: 'Este é um roteiro de segurança: vale automatizar inteiro, porque você vai usá-lo doente, cansado e sem paciência para montar frase. Cuide do acento de "a-LER-jic" e "pre-SCRIP-tion" — errar essas duas é o que faz pedirem para repetir.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave-se numa farmácia no exterior: descreva dois sintomas, diga desde quando, avise de uma alergia sua (real ou inventada), pergunte a dosagem e se precisa de receita.',
    prompt_en: 'Record a pharmacy conversation: symptoms, how long, an allergy, dosage, and whether you need a prescription.',
    goal: 'Sair da farmácia sabendo a dosagem exata e tendo avisado da alergia.',
    min_length: 45,
    required_items: ['LEX-hea2-doyouhavesomethingfor', 'LEX-hea2-imallergictoaspirin', 'LEX-hea2-howoftenshoulditake', 'LEX-hea2-prescription'],
    model_answers: [
      "Hello — do you have something for a sore throat? It's been painful since yesterday morning, and I've had a headache for about two days as well. Before you recommend anything: I'm allergic to aspirin, so I need to avoid that completely. Is there any aspirin in these? Good. How often should I take them? One every four hours, no more than eight a day — got it. And do I need a prescription for anything stronger, or is this available over the counter?"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — English You Need: at the chemist', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/course/english-you-need',
      level: 'A1–A2', duration: '4 min', accent: 'BrE', transcript: true,
      why_pt: 'No Reino Unido a farmácia é "chemist" e o vocabulário muda um pouco — vale ouvir a variante britânica com transcrição.'
    },
    {
      title: 'VOA Learning English — Health Report', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/1581',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Traz "acetaminophen" e o vocabulário americano de medicamentos, que é o que você encontra numa farmácia nos Estados Unidos.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata. Notícias de saúde reaproveitam este vocabulário com frequência.'
    }
  ]
});
