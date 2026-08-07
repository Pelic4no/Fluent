/* TRA-A1-02 · Taking a Taxi or Rideshare (A1) */
Content.register({
  id: 'TRA-A1-02',
  minutes: 13, difficulty: 2,

  objectives: [
    { en: 'I can tell a driver where I am going.', pt: 'Consigo dizer ao motorista para onde vou.', skill: 'speaking_interaction' },
    { en: 'I can ask how long the trip takes and how much it costs.', pt: 'Consigo perguntar quanto tempo demora e quanto custa.', skill: 'speaking_interaction' },
    { en: 'I can ask the driver to stop, wait or change route.', pt: 'Consigo pedir ao motorista para parar, esperar ou mudar o caminho.', skill: 'speaking_interaction' }
  ],

  warmup: {
    prompt_pt: 'Você entra num táxi no exterior. Além do endereço, o que mais você precisaria dizer? Pense em três coisas.',
    prompt_en: 'You get into a taxi abroad. Besides the address, what else might you need to say?'
  },

  audio: {
    accent: 'AmE', wpm: 135,
    lines: [
      { speaker: 'Driver', text: "Hey, how's it going? Where to?" },
      { speaker: 'You', text: "Hi! Could you take me to the Central Hotel, please?", me: true },
      { speaker: 'Driver', text: "Sure thing. Do you have the address?" },
      { speaker: 'You', text: "It's on Green Street, number forty. Four-zero.", me: true },
      { speaker: 'Driver', text: "Got it. Traffic's a little heavy, but we'll be fine." },
      { speaker: 'You', text: "No worries. How long does it take, roughly?", me: true },
      { speaker: 'Driver', text: "Twenty minutes, maybe twenty-five with this traffic." },
      { speaker: 'You', text: "That's fine. How much is it, more or less?", me: true },
      { speaker: 'Driver', text: "Around eighteen dollars. It's on the meter." },
      { speaker: 'You', text: "Perfect. Oh — could you drop me at the corner instead?", me: true },
      { speaker: 'Driver', text: "The corner works. Right here?" },
      { speaker: 'You', text: "Yes, right here is great. Can I pay by card?", me: true },
      { speaker: 'Driver', text: "Card is fine. There you go." },
      { speaker: 'You', text: "Thanks a lot. Have a good one!", me: true }
    ]
  },

  text: {
    genre: 'article', title: 'The Address Comes Last', coverage: 96,
    body: [
      'Getting into a taxi in English feels harder than it is, because learners rehearse the wrong sentence. They prepare a long polite request and then freeze when the driver opens with two words: "[[Where to?]]"',
      'That is the whole opening. "Where to?" means "what is your destination?", and the expected answer is short: the place name, or the address. "[[Could you take me to]] the Central Hotel?" is perfect, but so is just "The Central Hotel, please."',
      'Addresses in English go from small to big — the opposite of how they are often said in Portuguese. The number comes first, then the street: "[[forty Green Street]]", not "Green Street, forty". And because numbers are the highest-risk part of the whole ride, say them digit by digit when it matters: "four-zero".',
      'Two questions cover everything you need to know during the trip. "[[How long does it take?]]" for time and "[[How much is it?]]" for price. Add "[[roughly]]" or "more or less" and you sound natural rather than demanding — you are asking for an estimate, and drivers give estimates happily.',
      'The part learners never prepare is changing their mind mid-ride, which happens constantly. "Could you [[drop me]] at the corner?", "Could you [[pull over]] here?", "Could you [[wait]] a second?" All of these are just "Could you" plus a verb — the same polite request pattern you already know, applied to a moving car.',
      'One safety note that matters more than grammar. In a licensed taxi the price is [[on the meter]]; in a rideshare app it is fixed in advance. If a driver offers a price with no meter and no app, that is the moment to ask "Is it on the meter?" — and if the answer is vague, take another car.'
    ],
    glossary: [
      { word: 'rideshare', en: 'an app-based car service like Uber or Lyft', pt: 'aplicativo de carona/corrida' },
      { word: 'estimate', en: 'an approximate figure, not exact', pt: 'estimativa' }
    ]
  },

  comprehension: [
    {
      depth: 'global', format: 'mcq', stem: 'Why do learners freeze when getting into a taxi, according to the text?',
      options: [
        { text: 'They rehearse a long sentence and the driver opens with two words.', correct: true },
        { text: 'Drivers speak too quietly.', correct: false },
        { text: 'Taxis do not accept foreign passengers.', correct: false }
      ], answer: 'They rehearse the wrong sentence.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'How are addresses said in English?',
      options: [
        { text: 'Number first, then street.', correct: true },
        { text: 'Street first, then number.', correct: false },
        { text: 'City first, then street.', correct: false }
      ], answer: 'Number first, then street.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What does adding "roughly" do to your question?',
      options: [
        { text: 'It makes you sound natural, asking for an estimate.', correct: true },
        { text: 'It makes the question more formal.', correct: false },
        { text: 'It means you refuse to pay more.', correct: false }
      ], answer: 'It signals you want an estimate.'
    },
    {
      depth: 'explicit_detail', format: 'mcq', stem: 'What pattern do all the mid-ride requests share?',
      options: [
        { text: '"Could you" plus a verb.', correct: true },
        { text: 'They all start with "I want".', correct: false },
        { text: 'They must be said in the imperative.', correct: false }
      ], answer: '"Could you" plus a verb.'
    },
    {
      depth: 'inference', format: 'mcq', stem: 'Why does the text tell you to ask "Is it on the meter?"',
      options: [
        { text: 'Because a price with no meter and no app is a warning sign.', correct: true },
        { text: 'Because meters are always cheaper.', correct: false },
        { text: 'Because it is required by law to ask.', correct: false }
      ], answer: 'It is a safety check.'
    },
    {
      depth: 'attitude_tone', format: 'true_false_notgiven', stem: 'The text says you must give the full address to answer "Where to?".',
      options: [
        { text: 'True', correct: false }, { text: 'False', correct: true }, { text: 'Not given', correct: false }
      ], answer: 'False', evidence: 'so is just "The Central Hotel, please."'
    }
  ],

  items: [
    {
      id: 'LEX-tra-whereto', form: 'Where to?', type: 'chunk', ipa: '/ˈweə tuː/',
      meaning_en: 'Driver\'s opening question — what is your destination?',
      meaning_pt: 'Para onde?', register: 'informal', freq: 'high', functions: ['transport'],
      usage_note: 'Fala de motorista, curtíssima. Você vai ouvir e nunca dizer. Resposta esperada: o destino, sem preâmbulo.',
      examples: [
        { en: '— Where to? — The Central Hotel, please.', pt: '— Para onde? — Para o Hotel Central, por favor.' },
        { en: 'Where to, my friend?', pt: 'Para onde, amigo?' }
      ]
    },
    {
      id: 'LEX-tra-couldyoutakemeto', form: 'Could you take me to…?', type: 'chunk', ipa: '/kʊd juː ˈteɪk miː tuː/',
      meaning_en: 'Ask the driver to go to a destination.',
      meaning_pt: 'Pode me levar até…?', register: 'neutral', freq: 'high', functions: ['transport'],
      pattern: 'Could you take me to + [LUGAR]?',
      usage_note: 'A versão educada e completa. "The Central Hotel, please" também funciona e é igualmente aceitável.',
      examples: [
        { en: 'Could you take me to the airport, please?', pt: 'Pode me levar até o aeroporto, por favor?' },
        { en: 'Could you take me to this address?', pt: 'Pode me levar até este endereço?' }
      ]
    },
    {
      id: 'LEX-tra-howlongdoesittake', form: 'How long does it take?', type: 'chunk', ipa: '/ˌhaʊ ˈlɒŋ dəz ɪt ˈteɪk/',
      meaning_en: 'Ask the duration of the trip.',
      meaning_pt: 'Quanto tempo demora?', register: 'neutral', freq: 'high', functions: ['transport'],
      usage_note: 'Mesma estrutura de "it takes" da rotina. Serve para qualquer trajeto, não só táxi. Suavize com "roughly" no fim.',
      examples: [
        { en: 'How long does it take, roughly?', pt: 'Quanto tempo demora, mais ou menos?' },
        { en: 'How long does it take to get there?', pt: 'Quanto tempo leva para chegar lá?' }
      ]
    },
    {
      id: 'LEX-tra-roughly', form: 'roughly / more or less', type: 'chunk', ipa: '/ˈrʌfli/',
      meaning_en: 'Approximately.',
      meaning_pt: 'mais ou menos / aproximadamente', register: 'informal', freq: 'high', functions: ['hedging'],
      usage_note: 'Transforma exigência em pergunta amigável. Também "about", "around", "give or take". Sem isso, perguntar preço pode soar a cobrança.',
      examples: [
        { en: 'How much is it, roughly?', pt: 'Quanto custa, mais ou menos?' },
        { en: 'Twenty minutes, give or take.', pt: 'Uns vinte minutos, mais ou menos.' }
      ]
    },
    {
      id: 'LEX-tra-dropmeat', form: 'drop me at / drop me off', type: 'phrasal_verb', ipa: '/ˈdrɒp miː ɒf/',
      meaning_en: 'Let the passenger out at a place.',
      meaning_pt: 'me deixar em (um lugar)', register: 'informal', freq: 'high', functions: ['transport'],
      pattern: 'drop me off at + [LUGAR]',
      usage_note: 'O verbo padrão para descer do carro. Separável: "drop me off", nunca "drop off me". Também para outra pessoa: "drop her off".',
      examples: [
        { en: 'Could you drop me at the corner?', pt: 'Pode me deixar na esquina?' },
        { en: 'Drop me off here, please.', pt: 'Me deixa aqui, por favor.' }
      ]
    },
    {
      id: 'LEX-tra-pullover', form: 'pull over', type: 'phrasal_verb', ipa: '/ˌpʊl ˈəʊvə/',
      meaning_en: 'Stop the car at the side of the road.',
      meaning_pt: 'encostar (o carro)', register: 'informal', freq: 'medium', functions: ['transport'],
      usage_note: 'Específico de veículo: encostar e parar na lateral. Diferente de "stop", que é só parar — pode ser no meio da rua.',
      examples: [
        { en: 'Could you pull over here?', pt: 'Pode encostar aqui?' },
        { en: 'Pull over just after the lights.', pt: 'Encoste logo depois do sinal.' }
      ]
    },
    {
      id: 'LEX-tra-onthemeter', form: 'on the meter', type: 'chunk', ipa: '/ɒn ðə ˈmiːtə/',
      meaning_en: 'Priced by the taximeter, not a fixed offer.',
      meaning_pt: 'no taxímetro', register: 'neutral', freq: 'medium', functions: ['transport'],
      usage_note: 'Pergunta de segurança em táxi de rua: "Is it on the meter?". Preço combinado sem taxímetro e sem app é sinal de alerta.',
      examples: [
        { en: 'Is it on the meter?', pt: 'É no taxímetro?' },
        { en: "It's on the meter, don't worry.", pt: 'É no taxímetro, fique tranquilo.' }
      ]
    },
    {
      id: 'LEX-tra-righthere', form: 'right here / right there', type: 'chunk', ipa: '/ˌraɪt ˈhɪə/',
      meaning_en: 'Exactly at this spot.',
      meaning_pt: 'bem aqui / bem ali', register: 'informal', freq: 'high', functions: ['transport'],
      usage_note: 'O "right" intensifica: "here" é aqui, "right here" é exatamente neste ponto. Essencial para não descer meio quarteirão adiante.',
      examples: [
        { en: 'Right here is great, thanks.', pt: 'Bem aqui está ótimo, obrigado.' },
        { en: 'Just past the corner, right there.', pt: 'Logo depois da esquina, bem ali.' }
      ]
    },
    {
      id: 'LEX-tra-canipaybycard', form: 'Can I pay by card?', type: 'chunk', ipa: '/kən aɪ ˈpeɪ baɪ ˈkɑːd/',
      meaning_en: 'Ask whether card payment is accepted.',
      meaning_pt: 'Posso pagar com cartão?', register: 'neutral', freq: 'high', functions: ['paying'],
      usage_note: 'A preposição é "by" com o meio de pagamento: pay by card, pay by cash, pay in cash. Pergunte ANTES de entrar, se possível.',
      examples: [
        { en: 'Can I pay by card?', pt: 'Posso pagar com cartão?' },
        { en: 'Do you take card?', pt: 'Você aceita cartão?' }
      ]
    },
    {
      id: 'LEX-tra-haveagoodone', form: 'Have a good one!', type: 'chunk', ipa: '/ˌhæv ə ˈɡʊd wʌn/',
      meaning_en: 'Casual goodbye — "have a good day".',
      meaning_pt: 'Tenha um bom dia! / Até mais!', register: 'informal', freq: 'high', functions: ['greeting'],
      usage_note: 'Despedida americana muito comum com estranhos de serviço: motorista, caixa, garçom. O "one" substitui "day" sem especificar.',
      examples: [
        { en: 'Thanks a lot. Have a good one!', pt: 'Muito obrigado. Tenha um bom dia!' },
        { en: '— Have a good one. — You too!', pt: '— Tenha um bom dia. — Você também!' }
      ]
    }
  ],

  recycled: ['LEX-trv4-howdoigetto', 'LEX-day3r-ittakes', 'LEX-day2-fiveoh', 'LEX-sho-cashorcard', 'LEX-rel-howsitgoing', 'LEX-fun2-sorrytobother'],

  grammar: {
    id: 'GRM-could-you-requests',
    name_pt: '"Could you…?" — o pedido que funciona em qualquer situação',
    noticing: [
      "[[Could you take me]] to the Central Hotel?",
      "[[Could you drop me]] at the corner?",
      "[[Could you pull over]] here?",
      "[[Could you wait]] a second?"
    ],
    question: 'Quatro pedidos diferentes, uma estrutura só. O que vem depois de "Could you"?',
    rule_pt: 'Depois de **Could you** vem sempre o **verbo na forma base** — sem "to", sem -ing, sem conjugação: could you take, could you wait, could you stop. É o pedido educado mais versátil do inglês e funciona em qualquer contexto: táxi, restaurante, loja, trabalho. Duas coisas melhoram ainda mais: acrescentar "please" no fim e usar entonação subindo. Comparado com "Can you", o "Could you" é um pouco mais suave; comparado com o imperativo ("Take me to…"), a diferença é enorme — o imperativo soa a ordem, e com um desconhecido isso pega mal.',
    practice: [
      { stem: "Could you ___ me to the airport?", answer: 'take', pt: 'Pode me levar ao aeroporto?' },
      { stem: "Could you ___ over here, please?", answer: 'pull', pt: 'Pode encostar aqui, por favor?' },
      { stem: "Could you ___ me off at the corner?", answer: 'drop', pt: 'Pode me deixar na esquina?' },
      { stem: "Could you ___ a second?", answer: 'wait', pt: 'Pode esperar um segundo?' }
    ]
  },

  pronunciation: {
    focus: 'Frases de motorista vêm coladas — reconhecer o bloco',
    tip_pt: 'Motorista fala rápido e com a cabeça virada, o que piora tudo. As duas frases mais comprimidas: "Where to?" sai quase como um som só, /ˈweətə/; e "Could you" vira /ˈkʊdʒə/, "cudja". Repare também em "drop me off", em que o "p" quase some e sai "drah-mi-off". Não tente decompor: aprenda o som do bloco inteiro. E se perder, "Sorry, could you say that again?" continua sendo a ferramenta.',
    minimal_pairs: [
      { a: 'Where to?', b: 'Where two?', ipa_a: '/ˈweə tuː/', ipa_b: '/ˈweə tuː/', pt: 'sons iguais — contexto decide' },
      { a: 'Could you', b: 'Cudja', ipa_a: '/kʊd juː/', ipa_b: '/ˈkʊdʒə/', pt: 'cuidadoso × real' },
      { a: 'corner', b: 'coroner', ipa_a: '/ˈkɔːnə/', ipa_b: '/ˈkɒrənə/', pt: 'esquina × legista' },
      { a: 'wait', b: 'weight', ipa_a: '/weɪt/', ipa_b: '/weɪt/', pt: 'esperar × peso (iguais)' }
    ],
    sentence: "Could you take me to forty Green Street? And could you drop me at the corner?"
  },

  l1: [
    {
      id: 'L1-taxi-address-order', category: 'pragmatic',
      pt_trigger: 'Rua Verde, número quarenta.', wrong: 'Green Street, forty. · Street Green, number forty.',
      correct_forms: ['Forty Green Street.', "It's on Green Street, number forty."],
      why_pt: 'Endereço em inglês vai do menor para o maior: número, rua, cidade. A ordem invertida do português confunde o motorista justo no dado mais crítico.',
      severity: 'blocks_meaning', frequency: 'very_common',
      related: ['LEX-tra-couldyoutakemeto']
    },
    {
      id: 'L1-taxi-imperative', category: 'pragmatic',
      pt_trigger: 'Me leva até o hotel.', wrong: 'Take me to the hotel. · Stop here!',
      correct_forms: ['Could you take me to the hotel, please?', 'Could you pull over here?'],
      why_pt: 'Em português o imperativo com "por favor" é cordial. Em inglês, com desconhecido, soa a ordem. "Could you" custa duas palavras e muda a temperatura da corrida inteira.',
      severity: 'sounds_foreign', frequency: 'very_common',
      related: ['LEX-tra-couldyoutakemeto', 'LEX-tra-pullover']
    },
    {
      id: 'L1-taxi-howmuchtime', category: 'grammatical',
      pt_trigger: 'Quanto tempo demora?', wrong: 'How much time it takes? · How many time does it take?',
      correct_forms: ['How long does it take?'],
      why_pt: 'Tempo de duração em inglês é "how long", não "how much time". E a pergunta precisa do auxiliar "does" com a ordem invertida.',
      severity: 'sounds_foreign', frequency: 'common',
      related: ['LEX-tra-howlongdoesittake']
    }
  ],

  odd_one_out: [
    { prompt: 'Qual é a forma correta de dizer o endereço?', options: ['Forty Green Street', 'Green Street forty', 'Street Green, forty', 'Forty, Street Green'], answer: 'Forty Green Street', why: 'Em inglês o número vem antes da rua.' },
    { prompt: 'Qual pedido soa como ORDEM?', options: ['Stop here!', 'Could you pull over here?', 'Could you drop me here?', 'Right here is great, thanks'], answer: 'Stop here!', why: 'Imperativo sem suavizador. Com desconhecido, o padrão é "Could you…".' }
  ],

  sentence_builders: [
    { scaffold: 'high', situation_pt: 'O motorista pergunta "Where to?". Responda com o destino.', must_use: 'LEX-tra-couldyoutakemeto', models: ['Could you take me to the Central Hotel, please?', 'The Central Hotel, please.'] },
    { scaffold: 'high', situation_pt: 'Pergunte quanto tempo demora, de forma amigável.', must_use: 'LEX-tra-howlongdoesittake', models: ['How long does it take, roughly?', 'How long does it take to get there, more or less?'] },
    { scaffold: 'mid', situation_pt: 'Você mudou de ideia: quer descer na esquina, não na porta.', must_use: 'LEX-tra-dropmeat', models: ['Could you drop me at the corner instead?', 'Actually, could you drop me off at the corner?'] },
    { scaffold: 'mid', situation_pt: 'Confirme onde parar exatamente e pergunte sobre pagamento.', must_use: 'LEX-tra-righthere', models: ['Right here is great, thanks. Can I pay by card?', 'Right here, please. Do you take card?'] },
    { scaffold: 'low', situation_pt: 'Escreva a corrida inteira: destino com endereço, tempo, preço, mudança de local para descer, pagamento e despedida.', must_use: 'LEX-tra-haveagoodone', models: ["— Where to? — Could you take me to the Central Hotel? It's on Green Street, number forty — four-zero. — Got it. — How long does it take, roughly? — About twenty minutes. — And how much is it, more or less? — Around eighteen, it's on the meter. — Perfect. Oh, could you drop me at the corner instead? — Right here? — Yes, right here is great. Can I pay by card? — Card is fine. — Thanks a lot, have a good one!", "— Where to? — Forty Green Street, please. — Sure. — How long does it take? — Twenty minutes, give or take. — Is it on the meter? — It is. — Great. Could you pull over just after the lights? Right there is perfect. Can I pay by card? Thanks, have a good one!"] }
  ],

  shadowing: {
    accent: 'AmE',
    text: "Could you take me to the Central Hotel, please? It's on Green Street, number forty. Four-zero. How long does it take, roughly? That's fine. How much is it, more or less? Oh — could you drop me at the corner instead? Yes, right here is great. Can I pay by card? Thanks a lot. Have a good one!",
    translation_pt: 'Pode me levar até o Hotel Central, por favor? Fica na Rua Green, número quarenta. Quatro-zero. Quanto tempo demora, mais ou menos? Tudo bem. Quanto custa, mais ou menos? Ah — pode me deixar na esquina, em vez disso? Sim, bem aqui está ótimo. Posso pagar com cartão? Muito obrigado. Tenha um bom dia!',
    tips_pt: 'Repare que quase toda frase começa com "Could you". Repita até esse arranque sair automático — dentro de um carro em movimento, com o motorista de costas, não há tempo para montar a estrutura do zero.'
  },

  production: {
    modality: 'speaking',
    prompt_pt: 'Grave 50 segundos representando uma corrida de táxi do início ao fim: responder "Where to?" com um endereço em ordem inglesa, perguntar tempo e preço com aproximação, mudar o ponto de desembarque no meio do caminho, e pagar. Termine com uma despedida informal.',
    prompt_en: 'Record a 50-second complete taxi ride, both roles, from destination to goodbye.',
    goal: 'Uma corrida resolvida sem travar, com endereço compreendido de primeira.',
    min_length: 50,
    required_items: ['LEX-tra-couldyoutakemeto', 'LEX-tra-howlongdoesittake', 'LEX-tra-dropmeat'],
    model_answers: [
      "— Hey, where to? — Hi! Could you take me to the Central Hotel, please? It's on Green Street, number forty — four-zero. — Got it, traffic's a little heavy though. — No worries. How long does it take, roughly? — Twenty, maybe twenty-five minutes. — That's fine. And how much is it, more or less? — Around eighteen dollars, it's on the meter. — Perfect. … Actually, could you drop me at the corner instead? — Right here? — Yes, right here is great. Can I pay by card? — Card is fine. — Thanks a lot, have a good one!",
      "— Where to? — Could you take me to fifteen Park Avenue, please? One-five. — Sure thing. — How long does it take, roughly? — About half an hour with traffic. — Okay. Is it on the meter? — It is. — Great. Could you pull over just before the bridge? Right there is perfect. Can I pay by card? Thank you — have a good one!"
    ]
  },

  resources: [
    {
      title: 'BBC Learning English — Real Easy English: getting around', provider: 'bbc_le', media: 'video', role: 'listening',
      url: 'https://www.bbc.co.uk/learningenglish/features/real-easy-english',
      level: 'A1–A2', duration: '3 min', accent: 'BrE', transcript: true,
      why_pt: 'Situações de transporte com transcrição. No Reino Unido muda o vocabulário: "cab", "boot" para porta-malas e táxis pretos com regras próprias.'
    },
    {
      title: 'VOA — Let\'s Learn English Level 1 (transporte e direções)', provider: 'voa', media: 'video', role: 'listening',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Endereços e números em fala lenta com transcrição — onde treinar antes de precisar dizer o endereço certo dentro de um carro.'
    },
    {
      title: 'Modern Family — deslocamentos e discussões dentro do carro', provider: 'wikipedia', media: 'series', role: 'listening',
      url: 'https://en.wikipedia.org/wiki/Modern_Family',
      level: 'A2–B1', duration: '22 min', accent: 'AmE', transcript: false,
      why_pt: 'Muitas cenas dentro de carros, com fala natural e dicção clara. Bom para o ouvido se acostumar a conversa em movimento e com ruído. Legendas em inglês.'
    },
    {
      title: 'VOA — Let\'s Learn English (mesma lição, para repetir)', provider: 'voa', media: 'video', role: 'shadowing',
      url: 'https://learningenglish.voanews.com/z/3613',
      level: 'A1', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Locutor único e transcrição exata. Repita "Could you…" com verbos diferentes até a estrutura sair sem pensar.'
    }
  ]
});
