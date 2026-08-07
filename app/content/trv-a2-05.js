/* TRV-A2-05 · Travel Problems: Delays and Lost Luggage (A2) */
Content.register({
  id: 'TRV-A2-05',
  minutes: 16, difficulty: 3,

  objectives: [
    { en: 'I can understand airport announcements about delays and gates.', pt: 'Consigo entender anúncios de aeroporto sobre atrasos e portões.', skill: 'listening' },
    { en: 'I can report lost luggage and give the information they need.', pt: 'Consigo relatar bagagem extraviada e dar a informação que pedem.', skill: 'speaking_interaction' },
    { en: 'I can ask about rebooking, compensation and what happens next.', pt: 'Consigo perguntar sobre remarcação, compensação e o que acontece a seguir.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Seu voo foi cancelado e você está numa fila de cem pessoas. Qual é a PRIMEIRA pergunta que você faz quando chega ao balcão?',
    prompt_en: 'Your flight is cancelled and you are in a queue of a hundred people. What is your first question?'
  },

  audio: {
    accent: 'AmE', wpm: 145,
    lines: [
      { speaker: 'Agent', text: "Next, please. How can I help?" },
      { speaker: 'You', text: "Hi. My flight was cancelled — the 6pm to Lisbon.", me: true },
      { speaker: 'Agent', text: "Sorry about that. Do you have your booking reference?" },
      { speaker: 'You', text: "Yes, it's KX7-2M9.", me: true },
      { speaker: 'Agent', text: "Thanks. I can put you on the 9am tomorrow." },
      { speaker: 'You', text: "Is there anything earlier? I have a connection in Lisbon.", me: true },
      { speaker: 'Agent', text: "Let me look… There's a 7am, but it's via Madrid." },
      { speaker: 'You', text: "That works, as long as my bag comes with me.", me: true },
      { speaker: 'Agent', text: "It should. I'll tag it through to your final destination." },
      { speaker: 'You', text: "Great. And what about tonight — do you cover the hotel?", me: true },
      { speaker: 'Agent', text: "We do, since the cancellation was on us. Here's a voucher." },
      { speaker: 'You', text: "Thank you. Am I entitled to compensation as well?", me: true },
      { speaker: 'Agent', text: "You may be. There's a form on our website." },
      { speaker: 'You', text: "Perfect. Could you write down the new flight number?", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Three Questions That Get You Home', coverage: 95,
    body: [
      'Travel goes wrong in predictable ways, and the language is far more limited than the panic suggests. Learn what to ask at the desk and the situation stops being a language problem and becomes a logistics problem.',
      'First, the vocabulary of things going wrong. A [[delay]] means later; a [[cancellation]] means the flight is gone. If you miss a connecting flight you have "[[missed your connection]]". If your bag does not arrive, it is not lost yet — the airline calls it [[delayed baggage]], and most of it turns up within two days.',
      'At the desk, three questions do almost all the work. "[[What are my options?]]" is the single most useful sentence in this module, because it makes the agent list everything rather than offering the first thing. "[[Is there anything earlier?]]" often uncovers a seat they did not mention. And "[[What happens to my bag?]]" prevents the classic disaster of you arriving while your suitcase goes somewhere else.',
      'Then the money questions, which airlines rarely volunteer. "[[Do you cover the hotel?]]" applies when the delay is the airline\'s fault and forces an overnight stay. "[[Am I entitled to compensation?]]" is the formal phrase, and "entitled to" is worth learning exactly — it means you have a legal right, not that you are asking a favour. In the European Union and the UK, long delays and cancellations within the airline\'s control often carry statutory compensation, but you almost always have to claim it yourself.',
      'For a missing bag, they will ask for four things every time, so have them ready: your [[baggage tag]] number (the sticker from check-in), a description of the bag, your [[booking reference]], and the address where it should be delivered. Say them in that order and the report takes two minutes.',
      'One phrase to close with, whatever the outcome: "[[Could you write that down?]]" Flight numbers, reference codes and claim numbers said aloud in a noisy terminal, in a second language, after a cancelled flight, are exactly the information you will get wrong. Asking for it in writing is normal, and agents do it without blinking.'
    ],
    glossary: [
      { word: 'statutory', en: 'required by law', pt: 'previsto em lei' },
      { word: 'turn up', en: 'appear, be found', pt: 'aparecer' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'What is the writer\'s main claim about travel problems?',
      options: [
        { text: 'The language needed is far more limited than the panic suggests.', correct: true },
        { text: 'Travel problems cannot be solved without a translator.', correct: false },
        { text: 'You should always book with local airlines.', correct: false }
      ], answer: 'The language needed is limited.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'Why is "What are my options?" the most useful sentence?',
      options: [
        { text: 'It makes the agent list everything instead of offering the first thing.', correct: true },
        { text: 'It is the most polite phrasing available.', correct: false },
        { text: 'It is legally required.', correct: false }
      ], answer: 'It makes the agent list everything.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does "entitled to" mean?',
      options: [
        { text: 'You have a legal right to it.', correct: true },
        { text: 'You are asking for a favour.', correct: false },
        { text: 'You have already paid for it.', correct: false }
      ], answer: 'You have a legal right.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What four things does the airline ask for about a missing bag?',
      options: [
        { text: 'Baggage tag, description, booking reference, delivery address.', correct: true },
        { text: 'Passport, ticket, insurance and photo.', correct: false },
        { text: 'Only the booking reference.', correct: false }
      ], answer: 'Tag, description, reference, address.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the writer recommend asking for information in writing?',
      options: [
        { text: 'Because codes said aloud in a noisy terminal are easy to get wrong.', correct: true },
        { text: 'Because spoken information is not legally valid.', correct: false },
        { text: 'Because agents prefer writing to speaking.', correct: false }
      ], answer: 'Codes are easy to mishear.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says compensation is usually paid automatically.',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'you almost always have to claim it yourself'
    }
  ],

  items: [
    {
      id: 'LEX-trv5-whataremyoptions', form: 'What are my options?', type: 'chunk', ipa: '/ˌwɒt ə maɪ ˈɒpʃnz/',
      meaning_en: 'Ask to hear every alternative available.',
      meaning_pt: 'Quais são as minhas opções?', register: 'neutral', freq: 'high', functions: ['problem_solving'],
      usage_note: 'A pergunta mais rentável do módulo: obriga o atendente a listar tudo em vez de oferecer só a primeira saída. Serve muito além do aeroporto.',
      examples: [
        { en: 'What are my options?', pt: 'Quais são as minhas opções?' },
        { en: 'Okay. What are my options from here?', pt: 'Certo. Quais são minhas opções a partir daqui?' }
      ]
    },
    {
      id: 'LEX-trv5-cancelled', form: 'My flight was cancelled', type: 'chunk', ipa: '/maɪ ˈflaɪt wəz ˈkænsld/',
      meaning_en: 'The flight will not operate.',
      meaning_pt: 'Meu voo foi cancelado.', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: 'Voz passiva — a companhia cancelou, você sofreu a ação. ⚠️ Grafia dupla: "cancelled" (britânico) e "canceled" (americano) são ambos corretos.',
      examples: [
        { en: 'My flight was cancelled — the 6pm to Lisbon.', pt: 'Meu voo foi cancelado — o das 18h para Lisboa.' },
        { en: 'The flight was delayed by four hours.', pt: 'O voo atrasou quatro horas.' }
      ]
    },
    {
      id: 'LEX-trv5-missedmyconnection', form: 'I missed my connection', type: 'chunk', ipa: '/aɪ ˈmɪst maɪ kəˈnekʃn/',
      meaning_en: 'I did not catch the next flight in the itinerary.',
      meaning_pt: 'Perdi minha conexão.', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: '"Miss" para transporte perdido, nunca "lose". "I lost my flight" soa como se você tivesse extraviado o voo em algum lugar.',
      examples: [
        { en: 'I missed my connection in Madrid.', pt: 'Perdi minha conexão em Madri.' },
        { en: "I'm going to miss my connection.", pt: 'Vou perder minha conexão.' }
      ]
    },
    {
      id: 'LEX-trv5-bookingreference', form: 'booking reference', type: 'chunk', ipa: '/ˈbʊkɪŋ ˈrefrəns/',
      meaning_en: 'The code identifying your reservation.',
      meaning_pt: 'código da reserva / localizador', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: 'Também "confirmation code" ou "PNR". Seis caracteres com letras e números — sempre soletre usando o alfabeto, nunca corrido.',
      examples: [
        { en: "It's KX7-2M9.", pt: 'É KX7-2M9.' },
        { en: 'Do you have your booking reference?', pt: 'Você tem o código da reserva?' }
      ]
    },
    {
      id: 'LEX-trv5-isthereanythingearlier', form: 'Is there anything earlier?', type: 'chunk', ipa: '/ɪz ðeər ˈeniθɪŋ ˈɜːliə/',
      meaning_en: 'Ask for an earlier alternative.',
      meaning_pt: 'Tem alguma coisa mais cedo?', register: 'neutral', freq: 'high', functions: ['problem_solving'],
      usage_note: 'Frequentemente revela um voo que não foi oferecido de primeira. Também "Is there anything sooner?" e "anything direct?".',
      examples: [
        { en: 'Is there anything earlier?', pt: 'Tem algo mais cedo?' },
        { en: 'Is there anything earlier, even with a stop?', pt: 'Tem algo mais cedo, mesmo com escala?' }
      ]
    },
    {
      id: 'LEX-trv5-delayedbaggage', form: 'delayed baggage', type: 'chunk', ipa: '/dɪˌleɪd ˈbæɡɪdʒ/',
      meaning_en: 'Luggage that did not arrive with you.',
      meaning_pt: 'bagagem extraviada / atrasada', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: 'O termo oficial das companhias — "lost" só depois de 21 dias. Usar o termo certo acelera o atendimento.',
      examples: [
        { en: 'My bag did not arrive — delayed baggage.', pt: 'Minha mala não chegou — bagagem extraviada.' },
        { en: 'Where do I report delayed baggage?', pt: 'Onde eu relato bagagem extraviada?' }
      ]
    },
    {
      id: 'LEX-trv5-baggagetag', form: 'the baggage tag', type: 'chunk', ipa: '/ðə ˈbæɡɪdʒ tæɡ/',
      meaning_en: 'The sticker with the bag\'s tracking number.',
      meaning_pt: 'a etiqueta da bagagem', register: 'neutral', freq: 'high', functions: ['travel'],
      usage_note: 'Aquele adesivo colado no cartão de embarque no check-in. Sem ele o processo fica muito mais lento — fotografe sempre.',
      examples: [
        { en: 'Here is my baggage tag.', pt: 'Aqui está minha etiqueta de bagagem.' },
        { en: 'Do you have the baggage tag number?', pt: 'Você tem o número da etiqueta?' }
      ]
    },
    {
      id: 'LEX-trv5-entitledto', form: 'Am I entitled to…?', type: 'chunk', ipa: '/əm aɪ ɪnˈtaɪtld tuː/',
      meaning_en: 'Ask whether you have a legal right to something.',
      meaning_pt: 'Tenho direito a…?', register: 'formal', freq: 'medium', functions: ['negotiating'],
      pattern: 'Am I entitled to + [SUBSTANTIVO]?',
      usage_note: 'Palavra de peso: indica direito legal, não favor. Muda o tom da conversa. Preposição fixa "to".',
      examples: [
        { en: 'Am I entitled to compensation?', pt: 'Tenho direito a compensação?' },
        { en: 'Am I entitled to a refund if I cancel?', pt: 'Tenho direito a reembolso se eu cancelar?' }
      ]
    },
    {
      id: 'LEX-trv5-doyoucoverthehotel', form: 'Do you cover the hotel?', type: 'chunk', ipa: '/dʒə ˈkʌvə ðə həʊˈtel/',
      meaning_en: 'Ask whether the airline pays for accommodation.',
      meaning_pt: 'Vocês cobrem o hotel?', register: 'neutral', freq: 'medium', functions: ['negotiating'],
      usage_note: '"Cover" = pagar/arcar com. Aplica-se quando o atraso é culpa da companhia e força pernoite. Raramente oferecido sem pergunta.',
      examples: [
        { en: 'Do you cover the hotel?', pt: 'Vocês cobrem o hotel?' },
        { en: 'Does the airline cover meals as well?', pt: 'A companhia cobre as refeições também?' }
      ]
    },
    {
      id: 'LEX-trv5-couldyouwritethatdown', form: 'Could you write that down?', type: 'chunk', ipa: '/kʊd juː ˈraɪt ðæt ˈdaʊn/',
      meaning_en: 'Ask for information in writing.',
      meaning_pt: 'Você poderia anotar isso?', register: 'neutral', freq: 'high', functions: ['requesting'],
      usage_note: 'Ferramenta de sobrevivência para códigos e números em ambiente barulhento e segunda língua. Pedido absolutamente normal.',
      examples: [
        { en: 'Could you write that down, please?', pt: 'Você poderia anotar isso, por favor?' },
        { en: 'Could you write down the new flight number?', pt: 'Poderia anotar o número do novo voo?' }
      ]
    }
  ],

  recycled: ['LEX-trv-whatgate', 'LEX-trv-boarding', 'LEX-trv-flyingto', 'LEX-sho2-isthereanythingyoucando', 'LEX-sho3-hasntarrived', 'LEX-trv3-reservationunder', 'LEX-day2-fiveoh'],

  grammar: {
    id: 'GRM-passive-travel',
    name_pt: 'Voz passiva: quando quem age não importa',
    noticing: [
      "My flight [[was cancelled]].",
      "The flight [[was delayed]] by four hours.",
      "My bag [[wasn't loaded]] onto the plane.",
      "You [[will be notified]] by email."
    ],
    question: 'Em nenhuma dessas frases aparece quem fez a ação. Por que não?',
    rule_pt: 'A passiva se forma com **be + particípio passado**: was cancelled, is delayed, will be notified. Usa-se quando quem praticou a ação é irrelevante, desconhecido ou óbvio — e o aeroporto é o reino disso: ninguém diz "a companhia cancelou meu voo", diz-se "my flight was cancelled". Duas razões práticas para dominá-la aqui: **anúncios e avisos** são quase todos passivos ("passengers are requested to…", "the gate has been changed"), então você precisa entender; e ao relatar um problema, a passiva soa objetiva em vez de acusatória, o que ajuda a negociar. Em português a passiva existe, mas usamos muito mais "se" impessoal ("cancelaram o voo"), e é essa diferença que faz o brasileiro produzir "they cancelled my flight" onde o inglês prefere a passiva.',
    practice: [
      { stem: "My flight ___ cancelled.", answer: 'was', pt: 'Meu voo foi cancelado.' },
      { stem: "The flight was ___ by four hours. (delay)", answer: 'delayed', pt: 'O voo atrasou quatro horas.' },
      { stem: "My bag ___ loaded onto the plane.", answer: "wasn't", pt: 'Minha mala não foi embarcada.' },
      { stem: "You will ___ notified by email.", answer: 'be', pt: 'Você será notificado por e-mail.' }
    ]
  },

  pronunciation: {
    focus: 'Soletrar códigos e entender anúncios em terminal barulhento',
    tip_pt: 'Dois desafios reais. Primeiro, soletrar: códigos de reserva têm letras que se confundem no ouvido — M e N, B e V, E e I, S e F. Nativos usam o alfabeto fonético ("M for Mike, N for November") e você pode fazer o mesmo. Segundo, anúncios: são passivos, com sistema de som ruim, e a informação crítica vem NO FIM ("Flight BA249 to Madrid is now boarding at gate... twenty-three"). Treine ouvir o final da frase, que é onde está o número.',
    minimal_pairs: [
      { a: 'M', b: 'N', ipa_a: '/em/', ipa_b: '/en/', pt: 'letras que se confundem ao telefone' },
      { a: 'delayed', b: 'denied', ipa_a: '/dɪˈleɪd/', ipa_b: '/dɪˈnaɪd/', pt: 'atrasado × negado' },
      { a: 'cancelled', b: 'counselled', ipa_a: '/ˈkænsld/', ipa_b: '/ˈkaʊnsld/', pt: 'cancelado × aconselhado' },
      { a: 'baggage', b: 'luggage', ipa_a: '/ˈbæɡɪdʒ/', ipa_b: '/ˈlʌɡɪdʒ/', pt: 'sinônimos — ambos corretos' }
    ],
    sentence: "My flight was cancelled. What are my options? Could you write down the new flight number?"
  },

  l1: [
    {
      id: 'L1-travel-lose-flight', category: 'lexical',
      pt_trigger: 'Perdi meu voo. / Perdi a conexão.', wrong: 'I lost my flight. · I lost my connection.',
      correct_forms: ['I missed my flight.', 'I missed my connection.'],
      why_pt: 'Em português "perder" cobre os dois sentidos. Em inglês, "lose" é extraviar um objeto e "miss" é não conseguir pegar a tempo. "I lost my flight" soa como se o voo tivesse sumido da sua bolsa.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-trv5-missedmyconnection']
    },
    {
      id: 'L1-travel-active-blame', category: 'pragmatic',
      pt_trigger: 'Vocês cancelaram meu voo!', wrong: 'You cancelled my flight! · They lost my bag!',
      correct_forms: ['My flight was cancelled.', "My bag didn't arrive."],
      why_pt: 'A frase ativa aponta o dedo para a pessoa no balcão, que não decidiu nada disso. A passiva descreve o fato e mantém o atendente como aliado — e é ele quem vai resolver o seu problema.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-trv5-cancelled']
    },
    {
      id: 'L1-travel-have-right', category: 'grammatical',
      pt_trigger: 'Tenho direito a compensação?', wrong: 'I have right to compensation? · Do I have the right of compensation?',
      correct_forms: ['Am I entitled to compensation?', 'Do I have a right to compensation?'],
      why_pt: 'Duas correções: a expressão idiomática é "entitled to", e se usar "right" ele exige artigo e a preposição "to", nunca "of".',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-trv5-entitledto']
    }
  ],

  odd_one_out: [
    { prompt: 'Você não conseguiu embarcar a tempo. Qual verbo?', options: ['I missed my flight', 'I lost my flight', 'I forgot my flight', 'I dropped my flight'], answer: 'I missed my flight', why: '"Miss" para transporte perdido; "lose" é extraviar objeto.' },
    { prompt: 'Qual frase ajuda MAIS a resolver no balcão?', options: ['What are my options?', 'This is unacceptable!', 'You cancelled my flight!', 'I want to speak to someone else'], answer: 'What are my options?', why: 'Obriga o atendente a listar tudo, em vez de oferecer só a primeira saída.' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'Chegue ao balcão e diga o que aconteceu com seu voo.', must_use: 'LEX-trv5-cancelled', models: ['Hi. My flight was cancelled — the 6pm to Lisbon.', 'My flight was cancelled and I need to get to Lisbon today.'] },
    { scaffold: 'high', situation_pt: 'Peça para ouvir todas as alternativas.', must_use: 'LEX-trv5-whataremyoptions', models: ['What are my options?', 'Okay. What are my options from here?'] },
    { scaffold: 'mid', situation_pt: 'Ofereceram um voo amanhã de manhã. Verifique se tem algo antes e o que acontece com sua mala.', must_use: 'LEX-trv5-isthereanythingearlier', models: ['Is there anything earlier? And what happens to my bag?', 'Is there anything earlier, even with a stop?'] },
    { scaffold: 'mid', situation_pt: 'Você vai ter que dormir na cidade. Pergunte sobre hotel e sobre direito a compensação.', must_use: 'LEX-trv5-entitledto', models: ['Do you cover the hotel? And am I entitled to compensation?', 'Am I entitled to compensation for a cancellation?'] },
    { scaffold: 'low', situation_pt: 'Escreva o atendimento inteiro: voo cancelado, localizador, pedir opções, pedir algo mais cedo, confirmar a bagagem, hotel, compensação e anotação por escrito.', must_use: 'LEX-trv5-couldyouwritethatdown', models: ["— How can I help? — Hi. My flight was cancelled, the 6pm to Lisbon. — Booking reference? — KX7-2M9. — I can put you on the 9am tomorrow. — What are my options? Is there anything earlier? I have a connection in Lisbon. — There's a 7am via Madrid. — That works, as long as my bag comes with me. — I'll tag it through. — And do you cover the hotel tonight? — We do, here's a voucher. — Thank you. Am I entitled to compensation as well? — You may be, there's a form online. — Perfect. Could you write down the new flight number?", "— My bag didn't arrive. — Do you have the baggage tag? — Here it is, and my booking reference is KX7-2M9. It's a black suitcase, medium size. — We'll deliver it when it arrives. — What are my options if it doesn't arrive by tomorrow? Am I entitled to compensation? Could you write that down?"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Hi. My flight was cancelled — the 6pm to Lisbon. It's KX7-2M9. What are my options? Is there anything earlier? I have a connection in Lisbon. That works, as long as my bag comes with me. And what about tonight — do you cover the hotel? Am I entitled to compensation as well? Could you write down the new flight number?",
    translation_pt: 'Oi. Meu voo foi cancelado — o das 18h para Lisboa. É KX7-2M9. Quais são as minhas opções? Tem algo mais cedo? Tenho conexão em Lisboa. Isso funciona, desde que minha mala vá comigo. E quanto a hoje à noite — vocês cobrem o hotel? Tenho direito a compensação também? Você poderia anotar o número do novo voo?',
    tips_pt: 'Sete frases resolvem um voo cancelado. Repita até saírem sem hesitar — você vai precisar delas cansado, estressado e numa fila, que é o pior cenário possível para construir inglês na hora.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 70 segundos representando os dois lados de um problema de viagem. Escolha: voo cancelado OU mala extraviada. Cubra: o que aconteceu (voz passiva), o localizador, pedir todas as opções, verificar a bagagem, perguntar sobre hotel ou compensação, e pedir a informação por escrito.',
    prompt_en: 'Record a 70-second airport problem exchange, both roles, covering options, baggage and compensation.',
    goal: 'Um problema de viagem resolvido no balcão sem depender de tradutor.',
    min_length: 70,
    required_items: ['LEX-trv5-cancelled', 'LEX-trv5-whataremyoptions', 'LEX-trv5-entitledto'],
    model_answers: [
      "— Next, please. How can I help? — Hi. My flight was cancelled, the 6pm to Lisbon. — Sorry about that. Booking reference? — KX7-2M9. — I can put you on the 9am tomorrow. — Before I take that — what are my options? Is there anything earlier? I have a connection in Lisbon at midday. — There's a 7am but it goes via Madrid. — That works, as long as my bag comes with me. — I'll tag it through to your final destination. — Great. And do you cover the hotel tonight, since the cancellation was on your side? — We do, here's a voucher. — Thank you. Am I entitled to compensation as well? — You may be, there's a form on the website. — Perfect. Could you write down the new flight number and the form link?",
      "— How can I help? — My bag didn't arrive on flight KX401 from Madrid. — Do you have the baggage tag? — Yes, here — and my booking reference is KX7-2M9. It's a medium black suitcase with a red strap. — We'll open a report. — What are my options if it doesn't arrive tomorrow? Am I entitled to compensation for essentials? — Up to a limit, yes. — Could you write that down, and the reference for the report?"
    ]
  },

  resources: [
    {
      title: 'BBC — 6 Minute English: travel and transport', provider: 'bbc_le', media: 'audio', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/6-minute-english',
      level: 'B1', duration: '6 min', accent: 'BrE', transcript: true,
      why_pt: 'Conversa natural sobre viagem com transcrição. Útil também porque no Reino Unido e na UE as regras de compensação são as mais fortes do mundo.'
    },
    {
      title: 'VOA Learning English — notícias sobre aviação e viagem', provider: 'voa', media: 'audio', role: 'listening',
      url: 'https://learningenglish.voanews.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Reportagens em fala lenta com transcrição, e em domínio público. A voz passiva aparece o tempo todo em notícia de aviação — exatamente a gramática do módulo.'
    },
    {
      title: 'Anúncios reais de aeroporto (ao viajar ou em vídeos de terminal)', provider: 'youtube', media: 'video', role: 'listening',
      url: 'https://youglish.com/pronounce/boarding/english',
      level: 'A2–B1', duration: '5 min', accent: 'variado', transcript: true,
      why_pt: 'O Youglish mostra palavras de aeroporto em centenas de vídeos reais, com sotaques variados e som imperfeito — que é a condição em que você vai precisar entender de verdade.'
    },
    {
      title: 'VOA — notícias de viagem (mesma reportagem, para repetir)', provider: 'voa', media: 'audio', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/',
      level: 'A2–B1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita as frases passivas — "was cancelled", "was delayed" — até saírem prontas.'
    }
  ]
});
