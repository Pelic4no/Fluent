/* REL-A1-02 · Friends and People in My Life (A1) — trilha central, relacionamentos */
Content.register({
  id: 'REL-A1-02',
  minutes: 14, difficulty: 2,

  objectives: [
    { en: 'I can introduce the people in my life and say how I know them.', pt: 'Consigo apresentar as pessoas da minha vida e dizer de onde as conheço.', skill: 'speaking_production' },
    { en: 'I can describe someone\'s personality in one or two sentences.', pt: 'Consigo descrever a personalidade de alguém em uma ou duas frases.', skill: 'speaking_production' },
    { en: 'I can use the right possessive without confusing his and her.', pt: 'Consigo usar o possessivo certo sem confundir his e her.', skill: 'speaking_production' }
  ],

  warmup: {
    prompt_pt: 'Pense na pessoa que você mais vê fora da família. Como você a descreveria em uma palavra?',
    prompt_en: 'Think of the person you see most outside your family. One word to describe them?',
    options: ['Engraçada', 'Calma', 'Faladeira', 'Difícil de descrever']
  },

  audio: {
    accent: 'BrE', wpm: 125,
    lines: [
      { speaker: 'New colleague', text: 'Who\'s that in the photo?' },
      { speaker: 'You', text: 'That\'s Bruno. He\'s an old friend — we\'ve known each other since school.', me: true },
      { speaker: 'New colleague', text: 'Since school! That\'s a long time.' },
      { speaker: 'You', text: 'Almost twenty years. His sister is my flatmate, actually.', me: true },
      { speaker: 'New colleague', text: 'Small world. What\'s he like?' },
      { speaker: 'You', text: 'Very easy-going. He gets on with everyone.', me: true },
      { speaker: 'New colleague', text: 'And the woman next to him?' },
      { speaker: 'You', text: 'That\'s Marina, a colleague from my old job. We keep in touch.', me: true },
      { speaker: 'New colleague', text: 'Do you see them much?' },
      { speaker: 'You', text: 'Not as much as I\'d like. We meet up every couple of months.', me: true },
      { speaker: 'New colleague', text: 'That\'s still pretty good, honestly.' },
      { speaker: 'You', text: 'True. Her flat is near mine, so it\'s easy.', me: true }
    ]
  },

  text: {
    genre: 'post', title: 'How you know someone is half the introduction', coverage: 96,
    body: [
      'In English, naming a person is rarely enough. "That\'s Bruno" leaves the listener waiting. What they want next is the relationship — how you know each other — because that is what tells them how to place the person in your life.',
      'The formula is short: name, then category, then origin. "That\'s Bruno. He\'s [[an old friend]] — we\'ve known each other [[since school]]." Three pieces, and the listener now knows everything they need.',
      'The categories matter more than learners expect. "An old friend" does not mean the person is old; it means the friendship is. A [[colleague]] is someone you work with, and it is neutral — it does not claim friendship. A [[flatmate]] (American: "roommate") is someone you share a home with, which in English is a specific relationship, not a vague one.',
      'Then there is the possessive, which trips up Portuguese speakers constantly. English possessives agree with the OWNER, not with the thing owned: [[his sister]] if Bruno owns her, [[her flat]] if Marina owns it. Portuguese does the opposite — "sua irmã" agrees with "irmã" — so Brazilian learners say "his sister" and "her sister" almost at random until they consciously rewire it.',
      'For personality, two chunks do enormous work. "[[He gets on with everyone]]" means he has good relationships with people easily — one of the highest compliments in British English. And "[[easy-going]]" describes someone relaxed and hard to annoy.',
      'Finally, the phrases for maintenance. "[[Keep in touch]]" is staying in contact over distance; "[[meet up]]" is arranging to see each other in person. Together they describe how adult friendships actually survive, which is to say {{intermittently}}, and that is normal enough to say out loud.'
    ],
    glossary: [
      { word: 'intermittently', en: 'happening sometimes, with gaps in between', pt: 'de forma intermitente, com intervalos' }
    ],
    translation_pt: 'Em inglês, nomear uma pessoa raramente basta. "That\'s Bruno" deixa o ouvinte esperando. O que ele quer em seguida é a relação — como vocês se conhecem — porque é isso que diz a ele onde colocar essa pessoa na sua vida. A fórmula é curta: nome, depois categoria, depois origem. "That\'s Bruno. He\'s an old friend — we\'ve known each other since school." Três peças, e o ouvinte já sabe tudo o que precisa. As categorias importam mais do que os aprendizes esperam. "An old friend" não significa que a pessoa é velha; significa que a amizade é. "Colleague" é alguém com quem você trabalha, e é neutro — não reivindica amizade. "Flatmate" (americano: "roommate") é alguém com quem você divide a casa, o que em inglês é uma relação específica, não vaga. Depois vem o possessivo, que derruba falantes de português constantemente. Os possessivos ingleses concordam com o DONO, não com a coisa possuída: "his sister" se o dono é o Bruno, "her flat" se a dona é a Marina. O português faz o contrário — "sua irmã" concorda com "irmã" — então o aprendiz brasileiro diz "his sister" e "her sister" quase ao acaso até reprogramar isso conscientemente. Para personalidade, dois blocos trabalham muito. "He gets on with everyone" significa que ele se dá bem com as pessoas com facilidade — um dos maiores elogios do inglês britânico. E "easy-going" descreve alguém relaxado e difícil de irritar. Por fim, as expressões de manutenção. "Keep in touch" é manter contato à distância; "meet up" é combinar de se ver pessoalmente. Juntas, descrevem como as amizades adultas de fato sobrevivem, isto é, de forma intermitente — e isso é normal o bastante para se dizer em voz alta.'
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What does the writer say a listener wants after hearing a name?',
      options: [
        { text: 'The person\'s age.', correct: false },
        { text: 'How you know each other.', correct: true, feedback: 'Isso: a relação é o que situa a pessoa na sua vida.' },
        { text: 'Where the person works.', correct: false }
      ], answer: 'How you know each other.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "an old friend" mean?',
      options: [
        { text: 'The friendship is old, not necessarily the person.', correct: true },
        { text: 'The person is elderly.', correct: false },
        { text: 'A friend you no longer see.', correct: false }
      ], answer: 'The friendship is old, not necessarily the person.', evidence: 'it means the friendship is'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What do English possessives agree with?',
      options: [
        { text: 'The owner.', correct: true },
        { text: 'The thing owned.', correct: false },
        { text: 'The person listening.', correct: false }
      ], answer: 'The owner.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why do Brazilian learners mix up "his" and "her"?',
      options: [
        { text: 'Because English has too many possessives.', correct: false },
        { text: 'Because Portuguese possessives agree with the thing owned, not the owner.', correct: true },
        { text: 'Because the words sound the same.', correct: false }
      ], answer: 'Because Portuguese possessives agree with the thing owned, not the owner.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The writer thinks seeing friends only occasionally is a problem to hide.',
      options: [{ text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }],
      answer: 'False', evidence: 'that is normal enough to say out loud'
    }
  ],

  items: [
    {
      id: 'LEX-rel12-anoldfriend', form: 'an old friend', type: 'chunk', ipa: '/ən ˈəʊld ˈfrend/',
      meaning_en: 'Someone you have been friends with for a long time.', meaning_pt: 'um amigo antigo',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: '"Old" qualifica a AMIZADE, não a idade da pessoa. Um amigo de infância de 25 anos é "an old friend". Para idade, "an elderly friend".',
      common_errors: ['a friend old', 'an ancient friend'],
      examples: [
        { en: "That's Bruno. He's an old friend.", pt: 'Esse é o Bruno. É um amigo antigo.' },
        { en: 'She\'s an old friend from university.', pt: 'Ela é uma amiga antiga da faculdade.' }
      ]
    },
    {
      id: 'LEX-rel12-weveknowneachother', form: "We've known each other since", type: 'chunk',
      pattern: "We've known each other since + [ÉPOCA]",
      ipa: '/wiːv ˈnəʊn iːtʃ ˈʌðə sɪns/',
      meaning_en: 'Say when a relationship started.', meaning_pt: 'A gente se conhece desde…',
      register: 'neutral', freq: 'high', functions: ['informing'],
      usage_note: '"Since" marca o ponto de início: since school, since 2010. Para duração use "for": for twenty years. O verbo fica no present perfect porque a relação continua.',
      common_errors: ['We know each other since school', "We've known each other for school"],
      examples: [
        { en: "We've known each other since school.", pt: 'A gente se conhece desde a escola.' },
        { en: "We've known each other since 2010.", pt: 'A gente se conhece desde 2010.' }
      ],
      cloze: 'known each other since'
    },
    {
      id: 'LEX-rel12-colleague', form: 'a colleague', type: 'single_word', ipa: '/ə ˈkɒliːɡ/',
      meaning_en: 'Someone you work with.', meaning_pt: 'um colega de trabalho',
      register: 'neutral', freq: 'high',
      usage_note: 'Neutro: não afirma amizade. "A colleague from my old job" é a fórmula completa. Batida na primeira sílaba: CO-league.',
      common_errors: ['a college (que é faculdade)', 'colleague pronunciado co-LEAGUE'],
      examples: [
        { en: "That's Marina, a colleague from my old job.", pt: 'Essa é a Marina, uma colega do meu emprego antigo.' },
        { en: 'A colleague of mine recommended it.', pt: 'Um colega meu recomendou.' }
      ]
    },
    {
      id: 'LEX-rel12-flatmate', form: 'flatmate', type: 'single_word', ipa: '/ˈflætmeɪt/',
      meaning_en: 'Someone you share a flat with.', meaning_pt: 'colega de apartamento',
      register: 'informal', freq: 'high',
      usage_note: 'Britânico. Americano: "roommate". Note que em inglês americano "roommate" serve mesmo quando cada um tem seu quarto.',
      common_errors: ['flat friend', 'partner de apartamento'],
      examples: [
        { en: 'His sister is my flatmate, actually.', pt: 'A irmã dele é minha colega de apartamento, na verdade.' },
        { en: 'I live with two flatmates.', pt: 'Moro com dois colegas de apartamento.' }
      ],
      accept: ['roommate']
    },
    {
      id: 'LEX-rel12-hissister', form: 'his sister', type: 'chunk', pattern: '[his / her] + [PESSOA OU COISA]',
      ipa: '/hɪz ˈsɪstə/',
      meaning_en: 'The sister belonging to a male person.', meaning_pt: 'a irmã dele',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'O possessivo concorda com o DONO: "his sister" quando o dono é homem, "her sister" quando é mulher — independentemente do gênero de "sister". É o oposto do português.',
      common_errors: ['her sister (para o irmão de um homem)', 'the sister of him'],
      examples: [
        { en: 'His sister is my flatmate.', pt: 'A irmã dele é minha colega de apartamento.' },
        { en: 'I met his parents last year.', pt: 'Conheci os pais dele ano passado.' }
      ]
    },
    {
      id: 'LEX-rel12-herflat', form: 'her flat', type: 'chunk', ipa: '/hə ˈflæt/',
      meaning_en: 'The flat belonging to a female person.', meaning_pt: 'o apartamento dela',
      register: 'neutral', freq: 'high', functions: ['describing'],
      usage_note: 'O par de "his sister": aqui a dona é mulher, então "her", mesmo que "flat" não tenha gênero. Britânico "flat" = americano "apartment".',
      common_errors: ['his flat (para o apartamento de uma mulher)', 'the flat of her'],
      examples: [
        { en: "Her flat is near mine, so it's easy.", pt: 'O apartamento dela é perto do meu, então é fácil.' },
        { en: 'Her brother works with me.', pt: 'O irmão dela trabalha comigo.' }
      ]
    },
    {
      id: 'LEX-rel12-getsonwitheveryone', form: 'gets on with everyone', type: 'chunk',
      ipa: '/ˈɡets ˈɒn wɪð ˈevriwʌn/',
      meaning_en: 'Has good relationships with people easily.', meaning_pt: 'se dá bem com todo mundo',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Britânico. Americano: "gets along with everyone". Um dos elogios mais fortes que se pode fazer a alguém em inglês britânico.',
      common_errors: ['gets on with all', 'get along everyone'],
      examples: [
        { en: 'Very easy-going. He gets on with everyone.', pt: 'Muito tranquilo. Ele se dá bem com todo mundo.' },
        { en: 'She gets on with everyone in the team.', pt: 'Ela se dá bem com todo mundo do time.' }
      ],
      accept: ['gets along with everyone']
    },
    {
      id: 'LEX-rel12-easygoing', form: 'easy-going', type: 'single_word', ipa: '/ˌiːzi ˈɡəʊɪŋ/',
      meaning_en: 'Relaxed and not easily annoyed.', meaning_pt: 'tranquilo, de boa',
      register: 'informal', freq: 'high',
      usage_note: 'Com hífen. Descreve temperamento, não preguiça. Oposto: "uptight". Muito usado em descrições de personalidade e anúncios de vaga.',
      common_errors: ['easy going person (sem hífen, em atributivo)', 'easy'],
      examples: [
        { en: "He's very easy-going.", pt: 'Ele é muito tranquilo.' },
        { en: "She's easy-going about deadlines.", pt: 'Ela é tranquila com prazos.' }
      ],
      accept: ['easygoing', 'easy going']
    },
    {
      id: 'LEX-rel12-keepintouch', form: 'keep in touch', type: 'chunk', ipa: '/ˈkiːp ɪn ˈtʌtʃ/',
      meaning_en: 'Stay in contact with someone over time or distance.', meaning_pt: 'manter contato',
      register: 'informal', freq: 'high', functions: ['describing'],
      usage_note: 'Serve como descrição ("We keep in touch") e como despedida ("Keep in touch!"). Perder contato é "lose touch".',
      common_errors: ['keep contact', 'keep in contact with touch'],
      examples: [
        { en: 'A colleague from my old job. We keep in touch.', pt: 'Uma colega do meu emprego antigo. A gente mantém contato.' },
        { en: 'Keep in touch — let me know how it goes.', pt: 'Mantém contato — me conta como foi.' }
      ]
    },
    {
      id: 'LEX-rel12-meetup', form: 'meet up', type: 'phrasal_verb', ipa: '/ˈmiːt ˈʌp/',
      meaning_en: 'Arrange to see someone in person.', meaning_pt: 'encontrar-se, marcar de se ver',
      register: 'informal', freq: 'high', functions: ['arranging'],
      usage_note: '"Meet up" é combinar de se ver com quem você já conhece. "Meet" sozinho, sem o "up", costuma significar conhecer alguém pela primeira vez.',
      common_errors: ['meet with up', 'find up'],
      examples: [
        { en: 'We meet up every couple of months.', pt: 'A gente se encontra a cada dois meses.' },
        { en: 'Shall we meet up on Friday?', pt: 'Vamos nos encontrar na sexta?' }
      ]
    }
  ],

  recycled: ['LEX-day4-hernameis', 'LEX-day4-wereveryclose', 'LEX-rel-goodtoseeyou', 'LEX-day5-canwemakeit', 'LEX-hom1-whatsitlike'],

  grammar: {
    id: 'GRM-possessive-adjectives',
    name_pt: 'my, your, his, her: o possessivo concorda com o dono',
    noticing: [
      '[[His]] sister is my flatmate.',
      '[[Her]] flat is near mine.',
      '[[My]] old job was in the centre.',
      "[[Their]] children go to my school."
    ],
    question: 'Na primeira frase, quem é o dono da irmã: um homem ou uma mulher? E na segunda, quem é o dono do apartamento? O que decidiu entre "his" e "her"?',
    rule_pt: 'Os possessivos ingleses são my, your, his, her, its, our, their — e concordam com o DONO, nunca com a coisa possuída. Se o dono é homem, é "his" para tudo: his sister, his car, his ideas. Se é mulher, é "her" para tudo: her brother, her flat, her ideas. O português faz o contrário: "sua irmã" e "seu apartamento" concordam com irmã e apartamento, e o dono fica ambíguo. Por isso o brasileiro alterna his e her sem perceber. Nenhum deles leva apóstrofo — "his" e "her", nunca "hi\'s". E não confunda "its" (possessivo) com "it\'s" (it is).',
    practice: [
      { stem: "Bruno is here with ___ sister. (dele)", answer: 'his', pt: 'O Bruno está aqui com a irmã dele.' },
      { stem: 'Marina invited us to ___ flat. (dela)', answer: 'her', pt: 'A Marina nos convidou para o apartamento dela.' },
      { stem: 'They came with ___ children.', answer: 'their', pt: 'Eles vieram com os filhos deles.' },
      { stem: "That's not my coat, it's ___ coat. (dele)", answer: 'his', pt: 'Esse não é meu casaco, é o casaco dele.' },
      { stem: 'We\'ve known each other ___ school.', answer: 'since', pt: 'A gente se conhece desde a escola.' }
    ]
  },

  pronunciation: {
    focus: 'O /h/ de his e her, que não pode sumir nem virar "r" de garganta',
    tip_pt: '"His" e "her" começam com o /h/ aspirado — um sopro de ar, não o "rr" raspado de "carro". Se o /h/ some, "her flat" vira "er flat" e o ouvinte perde a informação de gênero justamente onde ela importa. Na fala rápida entre palavras o /h/ de "her" pode enfraquecer, mas no começo da frase ele é sempre audível. E cuidado com "colleague": a batida vai na PRIMEIRA sílaba, CO-league.',
    minimal_pairs: [
      { a: 'his /hɪz/', b: "'is /ɪz/", ipa_a: 'com sopro', ipa_b: '✗ sem o /h/', pt: 'sem o /h/ some o possessivo' },
      { a: 'her /hɜː/', b: 'er /ɜː/', ipa_a: 'com sopro', ipa_b: '✗', pt: 'o mesmo problema' },
      { a: 'CO-league /ˈkɒliːɡ/', b: 'co-LEAGUE', ipa_a: 'batida na primeira', ipa_b: '✗', pt: 'e não confunda com "college"' }
    ],
    sentence: "His sister is my flatmate, and her flat is near mine."
  },

  l1: [
    {
      id: 'L1-possessive-agreement', category: 'pronoun_drop',
      pt_trigger: 'a irmã dele', wrong: 'her sister (falando do irmão de um homem)',
      correct_forms: ['his sister'],
      why_pt: 'Em português "sua/seu" concorda com a coisa possuída, então o falante procura o gênero de "irmã" e escolhe o feminino. Em inglês a concordância é com o dono, e escolher errado troca a pessoa de quem se fala.',
      severity: 'blocks_meaning', frequency: 'very_common', related: ['LEX-rel12-hissister', 'LEX-rel12-herflat']
    },
    {
      id: 'L1-know-since-present', category: 'tense_aspect',
      pt_trigger: 'A gente se conhece desde a escola.', wrong: 'We know each other since school.',
      correct_forms: ["We've known each other since school."],
      why_pt: 'O português usa o presente para uma situação que começou no passado e continua. O inglês exige o present perfect com "since" ou "for" — usar o presente simples soa como se a relação tivesse começado agora.',
      severity: 'sounds_foreign', frequency: 'very_common', related: ['LEX-rel12-weveknowneachother']
    },
    {
      id: 'L1-colleague-college', category: 'false_friend',
      pt_trigger: 'um colega de trabalho', wrong: 'a college from my old job',
      correct_forms: ['a colleague from my old job'],
      why_pt: '"College" é faculdade; "colleague" é colega de trabalho. A grafia parecida e a pronúncia próxima fazem os dois se misturarem, e a frase resultante fica sem sentido.',
      severity: 'blocks_meaning', frequency: 'common', related: ['LEX-rel12-colleague']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual NÃO descreve como você conhece alguém?', options: ['an old friend', 'a colleague', 'a flatmate', 'easy-going'], answer: 'easy-going', why: '"Easy-going" descreve a personalidade, não a relação.' },
    { prompt: 'Falando da irmã do Bruno, qual está certo?', options: ['his sister', 'her sister', 'their sister', 'its sister'], answer: 'his sister', why: 'O dono é o Bruno, um homem: "his". O gênero de "sister" não importa.' },
    { prompt: 'Qual NÃO significa manter ou retomar contato?', options: ['keep in touch', 'meet up', 'lose touch', 'catch up'], answer: 'lose touch', why: '"Lose touch" é justamente perder o contato — o oposto das outras três.' }
  ],

  sorting: {
    title: 'his ou her?',
    bins: [
      { key: 'his', label: 'his (o dono é homem)' },
      { key: 'her', label: 'her (a dona é mulher)' }
    ],
    tokens: [
      { text: 'a irmã do Bruno', bin: 'his', lexId: 'LEX-rel12-hissister' },
      { text: 'os pais do Bruno', bin: 'his' },
      { text: 'o apartamento da Marina', bin: 'her', lexId: 'LEX-rel12-herflat' },
      { text: 'o irmão da Marina', bin: 'her' },
      { text: 'o carro do meu pai', bin: 'his' },
      { text: 'o trabalho da minha mãe', bin: 'her' }
    ]
  },

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Mostre uma foto e apresente um amigo de longa data.', must_use: 'LEX-rel12-anoldfriend', models: ["That's Bruno. He's an old friend.", "This is an old friend of mine, Bruno."] },
    { scaffold: 'high', situation_pt: 'Diga desde quando vocês se conhecem.', must_use: 'LEX-rel12-weveknowneachother', models: ["We've known each other since school.", "We've known each other since university."] },
    { scaffold: 'mid', situation_pt: 'Alguém pergunta como ele é. Elogie a facilidade dele com as pessoas.', must_use: 'LEX-rel12-getsonwitheveryone', models: ['He gets on with everyone.', "He's really easy-going — he gets on with everyone."] },
    { scaffold: 'mid', situation_pt: 'Explique que a irmã do seu amigo divide apartamento com você.', must_use: 'LEX-rel12-hissister', models: ['His sister is my flatmate, actually.', 'Funnily enough, his sister lives with me.'] },
    { scaffold: 'low', situation_pt: 'Diga com que frequência você vê uma amiga que mora perto, sem se desculpar por não ser sempre.', must_use: 'LEX-rel12-meetup', models: ["We meet up every couple of months. Her flat is near mine, so it's easy.", "We don't see each other that often, but we meet up when we can."] },
    { scaffold: 'low', situation_pt: 'Um colega está saindo da empresa. Peça para não perderem contato.', must_use: 'LEX-rel12-keepintouch', models: ["Let's keep in touch — send me a message when you settle in.", "Keep in touch, seriously. It's been great working with you."] }
  ],

  shadowing: {
    accent: 'BrE',
    text: "That's Bruno. He's an old friend — we've known each other since school. His sister is my flatmate, actually. He's very easy-going; he gets on with everyone. And that's Marina, a colleague from my old job. We keep in touch and meet up every couple of months. Her flat is near mine, so it's easy.",
    translation_pt: 'Esse é o Bruno. É um amigo antigo — a gente se conhece desde a escola. A irmã dele é minha colega de apartamento, na verdade. Ele é muito tranquilo; se dá bem com todo mundo. E essa é a Marina, uma colega do meu emprego antigo. A gente mantém contato e se encontra a cada dois meses. O apartamento dela é perto do meu, então é fácil.',
    tips_pt: 'Este trecho alterna "his" e "her" de propósito. Sopre o /h/ nos dois — sem ele, o ouvinte perde justamente a informação de quem é o dono. E mantenha a batida de "COlleague" na primeira sílaba.'
  },

  production: {
    modality: 'writing',
    prompt_pt: 'Apresente por escrito três pessoas importantes da sua vida fora da família: quem são, como você as conhece, há quanto tempo, como elas são, e com que frequência vocês se veem. Escreva 6 a 8 frases.',
    prompt_en: 'Introduce three important people in your life: who they are, how you know them, and how often you see them.',
    goal: 'Escrever oito frases acertando his e her todas as vezes e usando o present perfect com "since".',
    min_length: 60,
    required_items: ['LEX-rel12-anoldfriend', 'LEX-rel12-weveknowneachother', 'LEX-rel12-hissister', 'LEX-rel12-meetup'],
    model_answers: [
      "The person I see most is Bruno. He's an old friend — we've known each other since school, so almost twenty years. His sister is my flatmate, which makes things easy. He's very easy-going and gets on with everyone, so he's the one who organises things. Then there's Marina, a colleague from my old job. We keep in touch by message and meet up every couple of months. Her flat is near mine, so we usually have dinner somewhere between the two. I don't see either of them as much as I'd like, but that's normal at our age."
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — 6 Minute English: friendship', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      level: 'A2–B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Dois apresentadores falando de amizade com naturalidade — cheio de "get on with", "keep in touch" e "meet up" em uso real, com transcrição completa.'
    },
    {
      title: 'VOA Learning English — Let\'s Learn English: people and relationships', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/p/5644.html',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Traz a variante americana — "roommate", "get along with" — e apresenta possessivos no ritmo A1, com transcrição alinhada.'
    },
    {
      title: 'News in Levels — Level 1', provider: 'news_in_levels', media: 'audio', role: 'shadowing',
      url: 'https://www.newsinlevels.com/',
      level: 'A1', duration: '2 min', accent: 'AmE', transcript: true,
      why_pt: 'Um locutor, frases curtas e transcrição exata. Notícias sobre pessoas usam his e her o tempo todo — bom treino para o /h/ aspirado.'
    }
  ]
});
