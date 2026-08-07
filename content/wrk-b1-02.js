/* WRK-B1-02 · Job Interviews: Answering Common Questions (B1) */
Content.register({
  id: 'WRK-B1-02',
  minutes: 18, difficulty: 3,

  objectives: [
    { en: 'I can answer the five questions that appear in almost every interview.', pt: 'Consigo responder as cinco perguntas que aparecem em quase toda entrevista.', skill: 'speaking_production' },
    { en: 'I can talk about a weakness without damaging my chances.', pt: 'Consigo falar de um ponto fraco sem prejudicar minhas chances.', skill: 'speaking_production' },
    { en: 'I can ask the interviewer good questions at the end.', pt: 'Consigo fazer boas perguntas ao entrevistador no fim.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Numa entrevista em inglês, qual pergunta te assusta mais: "fale sobre você", "qual seu ponto fraco", ou "por que quer sair do emprego atual"?',
    prompt_en: 'Which interview question scares you most: tell me about yourself, your weakness, or why you are leaving?'
  },

  audio: {
    accent: 'AmE', wpm: 148,
    lines: [
      { speaker: 'Interviewer', text: "So, tell me a bit about yourself." },
      { speaker: 'You', text: "Sure. I've been working in logistics for about six years, mostly in operations.", me: true },
      { speaker: 'Interviewer', text: "And what brings you here?" },
      { speaker: 'You', text: "I'm looking for a role with more ownership. I've taken this one as far as I can.", me: true },
      { speaker: 'Interviewer', text: "Makes sense. Can you tell me about a challenge you faced?" },
      { speaker: 'You', text: "Sure. Last year we lost a supplier two weeks before peak season.", me: true },
      { speaker: 'Interviewer', text: "What did you do?" },
      { speaker: 'You', text: "I mapped the alternatives, negotiated with two, and we switched in nine days.", me: true },
      { speaker: 'Interviewer', text: "And the outcome?" },
      { speaker: 'You', text: "We hit the season with no stockouts, and costs came down four percent.", me: true },
      { speaker: 'Interviewer', text: "Nice. What would you say your biggest weakness is?" },
      { speaker: 'You', text: "I used to take on too much rather than delegate. I've been working on it.", me: true },
      { speaker: 'Interviewer', text: "How, specifically?" },
      { speaker: 'You', text: "I now hand off one project a quarter deliberately. It was uncomfortable at first.", me: true },
      { speaker: 'Interviewer', text: "Good. Any questions for me?" },
      { speaker: 'You', text: "Yes — what does success look like in this role after six months?", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Same Five Questions, Everywhere', coverage: 95,
    body: [
      'Job interviews in English feel unpredictable and are not. Beneath the variations, five questions do almost all the work, and each one is really asking something other than what it says.',
      '"[[Tell me about yourself]]" is not an invitation to narrate your life. It is asking: why are you plausible for this job? The answer is thirty to sixty seconds, professional only, ending where this job begins. Start with how long and in what: "I\'ve been working in logistics for about six years."',
      '"[[What brings you here?]]" or "why are you leaving?" is testing whether you speak badly about employers. Never criticise your current company, however justified — interviewers hear it as a preview of how you will talk about them. Frame it forward: "I\'m looking for a role with more [[ownership]]", not "my manager micromanages me."',
      'The challenge question — "[[tell me about a time when]]…" — is the one worth preparing properly, because it has a known structure. Describe the [[situation]], your [[task]], the [[action]] you personally took, and the [[result]] with a number if you have one. Recruiters call this STAR, and the mistake learners make is spending all their time on the situation and none on the result. The result is the part that gets you hired.',
      'The weakness question is where honesty and strategy have to meet. "I\'m a perfectionist" is the answer everyone gives and nobody believes. What works is a real, contained weakness plus what you are doing about it: "I [[used to]] take on too much rather than delegate. I now hand off one project a quarter." Note the grammar doing the work — "used to" places the problem in the past, and the present tense shows the fix is live.',
      'Finally, "[[any questions for me?]]" is a real question, and answering "no" reads as indifference. Two that always land: "[[What does success look like in this role]] after six months?" and "What is the biggest challenge the team is facing?" Both signal that you are thinking about doing the job, not just getting it.'
    ],
    glossary: [
      { word: 'ownership', en: 'responsibility for and control over your work', pt: 'autonomia, responsabilidade' },
      { word: 'stockout', en: 'running out of a product', pt: 'ruptura de estoque' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main claim about interviews?',
      options: [
        { text: 'Five questions do most of the work, and each asks something other than what it says.', correct: true },
        { text: 'Interviews are unpredictable and cannot be prepared.', correct: false },
        { text: 'Only fluent speakers can succeed in English interviews.', correct: false }
      ], answer: 'Five questions, each with a hidden purpose.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What is "Tell me about yourself" really asking?',
      options: [
        { text: 'Why are you plausible for this job?', correct: true },
        { text: 'What is your life story?', correct: false },
        { text: 'What are your hobbies?', correct: false }
      ], answer: 'Why are you plausible for this job?'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why should you never criticise your current employer?',
      options: [
        { text: 'Interviewers hear it as a preview of how you will talk about them.', correct: true },
        { text: 'Because it is legally risky.', correct: false },
        { text: 'Because they will contact your employer.', correct: false }
      ], answer: 'It previews how you will talk about them.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What mistake do learners make with the STAR structure?',
      options: [
        { text: 'Spending all the time on the situation and none on the result.', correct: true },
        { text: 'Forgetting to describe the company.', correct: false },
        { text: 'Using the past tense.', correct: false }
      ], answer: 'Too much situation, no result.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What grammar makes the weakness answer work?',
      options: [
        { text: '"Used to" for the past problem, present tense for the live fix.', correct: true },
        { text: 'The passive voice throughout.', correct: false },
        { text: 'Conditional sentences.', correct: false }
      ], answer: '"Used to" plus present tense.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says answering "no" to "any questions for me?" is acceptable.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'answering "no" reads as indifference'
    }
  ],

  items: [
    {
      id: 'LEX-wrk2-tellmeaboutyourself', form: 'Tell me about yourself', type: 'chunk', ipa: '/ˌtel miː əˈbaʊt jɔːˈself/',
      meaning_en: 'Opening interview question — give a professional summary.',
      meaning_pt: 'Fale um pouco sobre você.', register: 'neutral', freq: 'high', functions: ['interview'],
      usage_note: '⚠️ Não é sobre vida pessoal. Trinta a sessenta segundos, só profissional, terminando no motivo de estar ali.',
      examples: [
        { en: 'So, tell me a bit about yourself.', pt: 'Então, fale um pouco sobre você.' },
        { en: "Sure. I've been working in logistics for six years.", pt: 'Claro. Trabalho com logística há seis anos.' }
      ]
    },
    {
      id: 'LEX-wrk2-ivebeenworkingin', form: "I've been working in… for…", type: 'chunk', ipa: '/aɪv bɪn ˈwɜːkɪŋ ɪn/',
      meaning_en: 'State your field and how long.',
      meaning_pt: 'Trabalho em… há…', register: 'neutral', freq: 'high', functions: ['interview'],
      pattern: "I've been working in + [ÁREA] + for + [TEMPO]",
      usage_note: 'Present perfect continuous: começou no passado e continua. ⚠️ "I work here since 2019" está errado — é "I\'ve been working here since 2019".',
      examples: [
        { en: "I've been working in logistics for about six years.", pt: 'Trabalho com logística há uns seis anos.' },
        { en: "I've been working in marketing since 2019.", pt: 'Trabalho com marketing desde 2019.' }
      ]
    },
    {
      id: 'LEX-wrk2-whatbringsyouhere', form: 'What brings you here?', type: 'chunk', ipa: '/ˌwɒt ˈbrɪŋz juː ˈhɪə/',
      meaning_en: 'Why are you applying / leaving your current role?',
      meaning_pt: 'O que te traz aqui? / Por que está saindo?', register: 'neutral', freq: 'high', functions: ['interview'],
      usage_note: 'Testa se você fala mal de empregadores. Responda para a frente, com o que busca — nunca com o que odeia.',
      examples: [
        { en: "I'm looking for a role with more ownership.", pt: 'Busco um cargo com mais autonomia.' },
        { en: "I've taken this one as far as I can.", pt: 'Levei este cargo o mais longe que consegui.' }
      ]
    },
    {
      id: 'LEX-wrk2-tellmeaboutatime', form: 'Tell me about a time when…', type: 'chunk', ipa: '/ˌtel miː əˌbaʊt ə ˈtaɪm wen/',
      meaning_en: 'Behavioural question — give a concrete past example.',
      meaning_pt: 'Me conte sobre uma vez em que…', register: 'neutral', freq: 'high', functions: ['interview'],
      usage_note: 'Pede exemplo REAL, não teoria. Responda em quatro passos: situação, sua tarefa, sua ação, e o resultado com número.',
      examples: [
        { en: 'Tell me about a time when you faced a challenge.', pt: 'Me conte sobre uma vez em que enfrentou um desafio.' },
        { en: 'Tell me about a time you disagreed with your manager.', pt: 'Me conte de uma vez em que discordou do seu gestor.' }
      ]
    },
    {
      id: 'LEX-wrk2-theoutcome', form: 'the outcome / the result', type: 'chunk', ipa: '/ðə ˈaʊtkʌm/',
      meaning_en: 'What happened in the end, ideally measurable.',
      meaning_pt: 'o resultado', register: 'neutral', freq: 'high', functions: ['interview'],
      usage_note: 'A parte que contrata. Use número sempre que possível: percentual, prazo, volume. Sem resultado, a história vira anedota.',
      examples: [
        { en: 'We hit the season with no stockouts, and costs came down four percent.', pt: 'Chegamos à alta temporada sem ruptura, e os custos caíram 4%.' },
        { en: 'The outcome was a 20% faster process.', pt: 'O resultado foi um processo 20% mais rápido.' }
      ]
    },
    {
      id: 'LEX-wrk2-usedto', form: 'I used to…', type: 'grammar_pattern', ipa: '/aɪ ˈjuːst tuː/',
      meaning_en: 'A past habit that is no longer true.',
      meaning_pt: 'Eu costumava… / Eu tinha o hábito de…', register: 'neutral', freq: 'high', functions: ['interview'],
      pattern: 'I used to + [VERBO BASE]',
      usage_note: 'A estrutura que salva a pergunta do ponto fraco: coloca o problema no passado. Depois de "used to" vem verbo base. Pronúncia: /juːst/, com /s/, não /z/.',
      examples: [
        { en: 'I used to take on too much rather than delegate.', pt: 'Eu costumava assumir demais em vez de delegar.' },
        { en: 'I used to struggle with public speaking.', pt: 'Eu tinha dificuldade com falar em público.' }
      ]
    },
    {
      id: 'LEX-wrk2-ivebeenworkingonit', form: "I've been working on it", type: 'chunk', ipa: '/aɪv bɪn ˈwɜːkɪŋ ɒn ɪt/',
      meaning_en: 'The improvement is ongoing.',
      meaning_pt: 'Tenho trabalhado nisso.', register: 'neutral', freq: 'high', functions: ['interview'],
      usage_note: 'A segunda metade obrigatória da resposta sobre ponto fraco. Sempre seguida do COMO — sem exemplo concreto, soa vazio.',
      examples: [
        { en: "I've been working on it — I now delegate one project a quarter.", pt: 'Tenho trabalhado nisso — agora delego um projeto por trimestre.' },
        { en: "It's something I've been working on deliberately.", pt: 'É algo em que venho trabalhando de propósito.' }
      ]
    },
    {
      id: 'LEX-wrk2-handoff', form: 'hand off / delegate', type: 'phrasal_verb', ipa: '/ˌhænd ˈɒf/',
      meaning_en: 'Give a task to someone else.',
      meaning_pt: 'passar adiante / delegar', register: 'neutral', freq: 'high', functions: ['work'],
      usage_note: '"Hand off" é mais coloquial, "delegate" mais formal — ambos servem em entrevista. Separável: "hand it off".',
      examples: [
        { en: 'I now hand off one project a quarter.', pt: 'Agora passo adiante um projeto por trimestre.' },
        { en: "I've learned to delegate more.", pt: 'Aprendi a delegar mais.' }
      ]
    },
    {
      id: 'LEX-wrk2-anyquestionsforme', form: 'Any questions for me?', type: 'chunk', ipa: '/ˌeni ˈkwestʃənz fə miː/',
      meaning_en: 'Closing invitation to ask about the role.',
      meaning_pt: 'Alguma pergunta para mim?', register: 'neutral', freq: 'high', functions: ['interview'],
      usage_note: '⚠️ Responder "no" lê-se como desinteresse. Chegue com duas perguntas preparadas, sempre.',
      examples: [
        { en: '— Any questions for me? — Yes, a couple.', pt: '— Alguma pergunta? — Sim, algumas.' },
        { en: 'Do you have any questions for us?', pt: 'Você tem alguma pergunta para nós?' }
      ]
    },
    {
      id: 'LEX-wrk2-whatdoessuccesslooklike', form: 'What does success look like in this role?', type: 'chunk', ipa: '/ˌwɒt dəz səkˈses lʊk ˈlaɪk/',
      meaning_en: 'Ask how performance will be judged.',
      meaning_pt: 'Como é o sucesso nesse cargo?', register: 'neutral', freq: 'medium', functions: ['interview'],
      usage_note: 'A melhor pergunta final: mostra que você pensa em fazer o trabalho, não só em consegui-lo. Acrescente prazo: "after six months".',
      examples: [
        { en: 'What does success look like in this role after six months?', pt: 'Como é o sucesso nesse cargo depois de seis meses?' },
        { en: "What's the biggest challenge the team is facing?", pt: 'Qual é o maior desafio da equipe hoje?' }
      ]
    }
  ],

  recycled: ['LEX-a1-whatdoyoudo', 'LEX-wrk-howlonghaveyoubeen', 'LEX-wrk-inchargeof', 'LEX-wrk-workcloselywith', 'LEX-fun4-idsay', 'LEX-hedge-imaybemissing', 'LEX-day3r-ittakes'],

  grammar: {
    id: 'GRM-present-perfect-continuous-career',
    name_pt: 'Present perfect continuous: a carreira que começou antes e continua',
    noticing: [
      "[[I've been working]] in logistics for six years.",
      "[[I've been working]] on it deliberately.",
      "[[I've taken]] this role as far as I can.",
      "[[I used to]] take on too much."
    ],
    question: 'Três tempos diferentes numa entrevista só. Qual descreve duração, qual descreve conclusão, e qual descreve o passado encerrado?',
    rule_pt: 'Três ferramentas com funções distintas. **Present perfect continuous** (`have been + -ing`) para duração de algo que continua: "I\'ve been working in logistics for six years" — ainda trabalho. **Present perfect** (`have + particípio`) para resultado acumulado: "I\'ve taken this role as far as I can" — o processo terminou, o efeito permanece. **Used to** para hábito passado que acabou: "I used to take on too much" — não faço mais. O erro que mais aparece em entrevista de brasileiro é usar presente simples com "for/since": "I work here for six years" está errado; o correto é "I\'ve been working here for six years". Como essa é literalmente a primeira frase da sua resposta, vale automatizar.',
    practice: [
      { stem: "I ___ been working in logistics for six years.", answer: "'ve", alts: ['have'], pt: 'Trabalho com logística há seis anos.' },
      { stem: "I've been working ___ this since January.", answer: 'on', pt: 'Venho trabalhando nisso desde janeiro.' },
      { stem: "I ___ to take on too much.", answer: 'used', pt: 'Eu costumava assumir demais.' },
      { stem: "I've taken this role ___ far as I can.", answer: 'as', pt: 'Levei este cargo o mais longe que consegui.' }
    ]
  },

  pronunciation: {
    focus: 'Palavras de entrevista que traem o nível',
    tip_pt: 'Quatro armadilhas que aparecem justamente nos momentos mais visíveis. "Used to" soa /ˈjuːst tuː/ com /s/, não /z/ — o "used" de hábito passado é surdo, diferente de "I used a computer" /juːzd/. "Career" tem a tônica na SEGUNDA sílaba, /kəˈrɪə/, e não é "CA-reer". "Experience" tem quatro sílabas, /ɪkˈspɪəriəns/, com tônica na segunda. E "manager" é /ˈmænɪdʒə/, com /dʒ/ e tônica na primeira — não "mana-JER".',
    minimal_pairs: [
      { a: 'used to /s/', b: 'used /z/', ipa_a: '/ˈjuːst tuː/ hábito', ipa_b: '/juːzd/ utilizou', pt: 'surdo × sonoro' },
      { a: 'caREER', b: 'CAreer', ipa_a: '/kəˈrɪə/', ipa_b: '/ˈkæriə/', pt: 'tônica na 2ª sílaba' },
      { a: 'exPErience', b: 'experiENCE', ipa_a: '/ɪkˈspɪəriəns/', ipa_b: '/ekspeˈriens/', pt: 'tônica na 2ª sílaba' },
      { a: 'MANager', b: 'manaGER', ipa_a: '/ˈmænɪdʒə/', ipa_b: '/mænaˈdʒer/', pt: 'tônica na 1ª sílaba' }
    ],
    sentence: "I've been working in logistics for six years. I used to take on too much, but I've been working on it."
  },

  l1: [
    {
      id: 'L1-interview-work-since', category: 'grammatical',
      pt_trigger: 'Trabalho aqui há seis anos.', wrong: 'I work here since six years. · I am working here for six years.',
      correct_forms: ["I've been working here for six years.", "I've worked here since 2019."],
      why_pt: 'Português usa presente com "há/desde". Inglês exige present perfect. Como isso costuma ser a PRIMEIRA frase da entrevista, o erro define a impressão inicial.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-wrk2-ivebeenworkingin']
    },
    {
      id: 'L1-interview-badmouth', category: 'pragmatic',
      pt_trigger: 'Explicar por que está saindo do emprego.', wrong: 'My manager is terrible. · The company is disorganised. · I hate my job.',
      correct_forms: ["I'm looking for a role with more ownership.", "I've taken this one as far as I can."],
      why_pt: 'Em português é comum desabafar sobre o trabalho. Em entrevista anglófona, criticar o empregador atual é lido como previsão de como você falará da nova empresa — custa a vaga com frequência.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-wrk2-whatbringsyouhere']
    },
    {
      id: 'L1-interview-perfectionist', category: 'pragmatic',
      pt_trigger: 'Qual seu maior defeito?', wrong: "I'm a perfectionist. · I work too hard. · I have no weaknesses.",
      correct_forms: ["I used to take on too much rather than delegate. I now hand off one project a quarter."],
      why_pt: 'Não é erro de língua, é resposta gasta que o entrevistador já ouviu mil vezes e lê como evasiva. A fórmula que funciona é ponto fraco real e contido, mais a ação concreta de correção.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-wrk2-usedto', 'LEX-wrk2-ivebeenworkingonit']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual está CORRETO para dizer há quanto tempo você trabalha na área?', options: ["I've been working in logistics for six years", 'I work in logistics since six years', 'I am working in logistics for six years', 'I work in logistics for six years'], answer: "I've been working in logistics for six years", why: 'Duração até agora pede present perfect continuous, e "for" antes do período.' },
    { prompt: 'Qual parte da resposta STAR é a que mais contrata?', options: ['O resultado, com número', 'A situação, em detalhe', 'A empresa onde foi', 'Quantas pessoas havia'], answer: 'O resultado, com número', why: 'Aprendizes gastam tempo na situação e esquecem o resultado, que é o que demonstra impacto.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Abra a entrevista dizendo sua área e há quanto tempo atua.', must_use: 'LEX-wrk2-ivebeenworkingin', models: ["I've been working in logistics for about six years, mostly in operations.", "I've been working in marketing since 2019, focused on content."] },
    { scaffold: 'high', situation_pt: 'Explique por que está saindo, sem criticar ninguém.', must_use: 'LEX-wrk2-whatbringsyouhere', models: ["I'm looking for a role with more ownership.", "I've taken this one as far as I can, and I want a bigger scope."] },
    { scaffold: 'mid', situation_pt: 'Conte um desafio em quatro passos, terminando com número.', must_use: 'LEX-wrk2-theoutcome', models: ['We lost a supplier two weeks before peak season. I mapped the alternatives, negotiated with two, and we switched in nine days. The outcome: no stockouts and costs down four percent.'] },
    { scaffold: 'mid', situation_pt: 'Responda sobre um ponto fraco de forma crível, com a correção concreta.', must_use: 'LEX-wrk2-usedto', models: ["I used to take on too much rather than delegate. I've been working on it — I now hand off one project a quarter.", "I used to avoid difficult conversations. I've been working on it by raising issues within 48 hours."] },
    { scaffold: 'low', situation_pt: 'Escreva a entrevista inteira, os dois lados, cobrindo as cinco perguntas e terminando com as suas duas perguntas ao entrevistador.', must_use: 'LEX-wrk2-whatdoessuccesslooklike', models: ["— Tell me about yourself. — I've been working in logistics for six years, mostly operations. — What brings you here? — I'm looking for a role with more ownership; I've taken this one as far as I can. — Tell me about a challenge. — We lost a supplier two weeks before peak season. I mapped alternatives, negotiated with two, and we switched in nine days. No stockouts, and costs came down four percent. — Your biggest weakness? — I used to take on too much rather than delegate. I've been working on it — I now hand off one project a quarter. — Any questions for me? — Yes. What does success look like in this role after six months? And what's the biggest challenge the team is facing right now?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Sure. I've been working in logistics for about six years, mostly in operations. I'm looking for a role with more ownership — I've taken this one as far as I can. Last year we lost a supplier two weeks before peak season. I mapped the alternatives, negotiated with two, and we switched in nine days. We hit the season with no stockouts, and costs came down four percent.",
    translation_pt: 'Claro. Trabalho com logística há uns seis anos, principalmente em operações. Busco um cargo com mais autonomia — levei este o mais longe que consegui. Ano passado perdemos um fornecedor duas semanas antes da alta temporada. Mapeei as alternativas, negociei com dois, e trocamos em nove dias. Chegamos à temporada sem ruptura de estoque, e os custos caíram quatro por cento.',
    tips_pt: 'Cronometre: isso leva cerca de 35 segundos e cobre três das cinco perguntas. Repita até fluir sem hesitação — numa entrevista, a hesitação nas primeiras frases contamina toda a impressão seguinte.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 90 segundos de entrevista respondendo às cinco perguntas sobre a SUA carreira real: quem você é profissionalmente, por que busca mudança, um desafio concreto em quatro passos com resultado numérico, um ponto fraco com correção em andamento, e duas perguntas suas ao final.',
    prompt_en: 'Record a 90-second interview answering the five standard questions about your real career.',
    goal: 'Uma entrevista em que você não trave nas três primeiras frases.',
    min_length: 90,
    required_items: ['LEX-wrk2-ivebeenworkingin', 'LEX-wrk2-usedto', 'LEX-wrk2-whatdoessuccesslooklike'],
    model_answers: [
      "Sure. I've been working in software development for about five years, mostly on backend systems for e-commerce. I'm looking for a role with more ownership over architecture decisions — I've taken my current position as far as I can there. A challenge? Last year our checkout service started failing under load during a campaign. I was on call, so I isolated the bottleneck to a database query, rewrote it and added caching. We went from 40% failures to under 1% within a day, and the campaign finished without further incidents. As for a weakness, I used to avoid asking for help early — I'd spend two days on something a colleague could unblock in ten minutes. I've been working on it: I now set a two-hour rule before escalating. Two questions, if I may: what does success look like in this role after six months, and what's the biggest technical challenge the team is facing right now?",
      "I've been working in HR for about eight years, mainly in recruitment for mid-size tech companies. I'm here because I want to move from pure recruitment into broader people operations, and this role covers both. A time I faced a challenge: we needed to hire twelve engineers in one quarter with no budget increase. I redesigned the referral scheme and cut our agency spend entirely. We filled eleven of the twelve roles and reduced cost per hire by about thirty percent. My weakness — I used to over-promise on timelines because I wanted to be helpful. I've been working on it by giving ranges instead of single dates. My questions: what does success look like after six months, and how does the team currently measure candidate experience?"
    ]
  },

  resources: [
    {
      title: 'BBC — English at Work: interviews', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/english-at-work',
      level: 'B1–B2', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Série narrativa de escritório com episódios sobre entrevista e progressão, com transcrição. Registro britânico, mais indireto que o americano.'
    },
    {
      title: 'TED Talks — palestras sobre carreira e trabalho', provider: 'ted', media: 'video', role: 'listening',
      url: 'https://www.ted.com/topics/work',
      level: 'B1–B2', duration: '12 min', accent: 'variado', transcript: true,
      why_pt: 'Fala planejada e articulada com transcrição oficial. Palestrantes contam histórias com estrutura situação-ação-resultado — o mesmo formato da pergunta comportamental.'
    },
    {
      title: 'Suits — entrevistas, negociação e linguagem corporativa', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Suits_(American_TV_series)',
      level: 'B1–B2', duration: '42 min', accent: 'AmE', transcript: false,
      why_pt: 'O episódio piloto abre justamente com uma entrevista de emprego. A série inteira vive de registro profissional e negociação. Legendas em inglês.'
    },
    {
      title: 'TED Talks (mesma palestra, para repetir)', provider: 'ted', media: 'video', role: 'shadowing',
      url: 'https://www.ted.com/topics/work',
      level: 'B1–B2', duration: '12 min', accent: 'variado', transcript: true,
      why_pt: 'Falante único, áudio limpo e transcrição exata. Repita atento à tônica de "career", "experience" e "manager" — as três que mais denunciam nível numa entrevista.'
    }
  ]
});
