# Como adicionar um módulo novo

O motor está pronto para os 386 módulos do Documento 3. Cada módulo é **um arquivo `.js`** dentro de `app/content/`. Nada mais precisa ser tocado no código.

## Os dois passos

1. Crie `app/content/codigo-do-modulo.js` (minúsculas, ex.: `hea-a1-01.js`).
2. Acrescente o nome do arquivo em `app/content/_manifest.js`.

Recarregue a página com **Ctrl+F5** (o navegador guarda os arquivos em cache).

> O `id` precisa bater exatamente com um código do catálogo em `app/assets/js/catalog.js`. Se não bater, aparece um aviso no console e o módulo não fica acessível pelo mapa.

---

## Esqueleto completo

Nem toda seção é obrigatória: **o que você escrever é o que aparece**. Se um módulo não tem `text`, a seção de texto não é exibida. Use isso para as variantes do Documento 4 §4 — um Pronunciation Lab (PRO) normalmente tem `pronunciation` e jogos, mas não tem `text` nem `production`.

```js
Content.register({
  id: 'HEA-A1-01',              // obrigatório, tem que existir no catálogo
  minutes: 16,                  // duração estimada
  difficulty: 2,                // 1 a 5, dentro do nível

  objectives: [                 // 3 a 5 can-do statements
    { en: 'I can describe basic symptoms.', pt: 'Consigo descrever sintomas básicos.', skill: 'speaking_interaction' }
  ],

  warmup: {                     // ~1 min, nunca ensina nada
    prompt_pt: 'Pergunta pessoal em português.',
    prompt_en: 'Same question in English.',
    options: ['A', 'B', 'C']    // opcional; sem isso vira campo aberto
  },

  audio: {                      // vira TTS; a 1ª escuta é sem transcrição
    accent: 'AmE',              // 'AmE' | 'BrE' | 'AuE'
    wpm: 110,                   // só informativo, aparece como metadado
    lines: [
      { speaker: 'Doctor', text: 'What seems to be the problem?' },
      { speaker: 'You', text: "I've had a headache since yesterday.", me: true, pt: 'tradução opcional' }
    ]
  },

  text: {
    genre: 'article',           // dialogue | email | article | post | review | essay | story...
    title: 'Título do texto',
    coverage: 95,               // % de cobertura lexical declarada
    body: [
      'Parágrafo com [[chunk-alvo destacado]] e {{palavra-glossada}}.',
      'Outro parágrafo.'
    ],
    glossary: [
      { word: 'palavra-glossada', en: 'simple definition', pt: 'tradução' }
    ],
    translation_pt: 'Tradução completa — só use em A1, aparece atrás de um botão.'
  },

  comprehension: [              // 4 a 6, em ordem de profundidade
    {
      depth: 'global',          // global | explicit_detail | inference | attitude_tone
      format: 'mcq',            // mcq | true_false_notgiven | short_answer
      stem: 'Pergunta em inglês?',
      options: [
        { text: 'Opção certa', correct: true, feedback: 'Por que está certa.' },
        { text: 'Opção errada', correct: false, feedback: 'Por que está errada.' }
      ],
      answer: 'Resposta esperada',
      evidence: 'Trecho do texto que justifica'
    }
  ],

  items: [                      // 8 a 12 — o coração do módulo
    {
      id: 'LEX-hea-headache',   // único em TODA a plataforma
      form: 'I have a headache',
      type: 'chunk',            // chunk | collocation | phrasal_verb | idiom | single_word | grammar_pattern | discourse_marker
      pattern: 'I have a + [SINTOMA]',   // o slot variável, quando houver
      ipa: '/aɪ hæv ə ˈhedeɪk/',
      meaning_en: 'Definição em inglês simples.',
      meaning_pt: 'Glosa curta em português.',
      register: 'neutral',      // very_informal | informal | neutral | formal | very_formal
      freq: 'high',             // high | mid | low
      variety: 'general',       // general | AmE | BrE | AuE
      functions: ['complaining'],
      usage_note: '⚠️ Quando NÃO usar, o que soa estranho.',
      common_errors: ["I'm with headache"],
      examples: [               // 2 a 3; pelo menos UM precisa conter a forma literal
        { en: 'I have a headache — I need to lie down.', pt: 'Estou com dor de cabeça — preciso deitar.' }
      ],
      collocation: { a: 'have', b: 'a headache' },   // habilita o jogo de colocações
      accept: ['I have a head ache'],                 // grafias alternativas aceitas
      cloze: 'have a headache',                       // o que vira lacuna, se a forma não bater
      source: 'De onde este item foi verificado.'
    }
  ],

  recycled: ['LEX-p0-thankyou'],   // ids de módulos anteriores (meta: ≥30% do total)

  grammar: {
    id: 'GRM-nome-do-ponto',
    name_pt: 'Título da explicação',
    noticing: ['Frase [[do próprio texto]] com a estrutura destacada.'],
    question: 'Pergunta indutiva — o aluno responde ANTES de ver a regra.',
    rule_pt: 'Regra em português. TETO RÍGIDO DE 120 PALAVRAS.',
    practice: [
      { stem: 'She ___ here since 2019.', answer: 'has worked', alts: ["'s worked"], pt: 'tradução' }
    ]
  },

  pronunciation: {
    focus: 'Um problema fonológico só.',
    tip_pt: 'Instrução física: onde põe a língua, o que corta, o que alonga.',
    minimal_pairs: [
      { a: 'ship', b: 'sheep', ipa_a: '/ʃɪp/', ipa_b: '/ʃiːp/', pt: 'navio × ovelha' }
    ],
    sentence: 'Frase que junta os alvos.'
  },

  l1: [                          // 1 a 3 armadilhas PT→EN
    {
      id: 'L1-nome-unico',
      category: 'collocation',   // false_friend | collocation | preposition | word_order | tense_aspect | countability | article | pronoun_drop | morphology | phonology | pragmatic
      pt_trigger: 'O que o aluno quer dizer em português',
      wrong: 'A forma errada que ele produz',
      correct_forms: ['A forma natural', 'Uma alternativa'],
      why_pt: 'Por que o português induz o erro.',
      severity: 'sounds_foreign',       // blocks_meaning | sounds_foreign | minor
      frequency: 'very_common',
      related: ['LEX-hea-headache']     // liga o erro ao item; vira distrator nos quizzes
    }
  ],

  odd_one_out: [                 // opcional; habilita o jogo "qual não pertence"
    { prompt: 'Qual não combina?', options: ['a','b','c','d'], answer: 'd', why: 'Explicação.' }
  ],

  sorting: {                     // opcional; sobrepõe a categorização automática por registro
    title: 'Classifique por função',
    bins: [{ key: 'agree', label: 'Concordar' }, { key: 'hedge', label: 'Suavizar' }],
    tokens: [{ text: 'Absolutely', bin: 'agree', lexId: 'LEX-...' }]
  },

  sentence_builders: [           // 4 a 6, com andaime decrescente
    {
      scaffold: 'high',          // high | mid | low
      situation_pt: 'Situação em português — nunca uma frase para traduzir.',
      must_use: 'LEX-hea-headache',
      models: ['Resposta-modelo 1', 'Resposta-modelo 2']
    }
  ],

  shadowing: {
    accent: 'AmE',
    text: 'Trecho de 20 a 45 segundos, um falante só.',
    translation_pt: 'Tradução.',
    tips_pt: 'Como praticar ESTE trecho especificamente.'
  },

  production: {
    modality: 'writing',         // writing | speaking
    prompt_pt: 'Situação comunicativa com resultado real.',
    prompt_en: 'Same in English.',
    goal: 'O resultado verificável.',
    min_length: 60,              // palavras (writing) ou segundos (speaking)
    required_items: ['LEX-hea-headache'],
    model_answers: ['Resposta-modelo completa.']
  },

  resources: [                   // input externo — Documento 6
    {
      title: 'Nome do material', provider: 'voa',   // voa | bbc_le | ted | youtube | podcast | librivox | wikipedia...
      url: 'https://...', media: 'audio',           // audio | video | podcast | series
      role: 'listening',                            // listening | shadowing — todo módulo deve ter ao menos 1 de cada (Doc 4 §14)
      level: 'A2', duration: '5 min', accent: 'AmE', transcript: true,
      why_pt: 'Por que ESTE material para ESTE módulo.'
    },
    {
      // recomendação de shadowing: precisa de 1 único falante, áudio limpo, transcrição exata (Doc 6 §3.2)
      // séries/filmes nunca são embutidos — apenas recomendados (media: 'series'), e não servem bem para shadowing
      // (múltiplos falantes, ruído de fundo); use-os no papel 'listening', não 'shadowing'.
      title: 'Nome do material 2', provider: 'ted', url: 'https://...', media: 'video',
      role: 'shadowing', level: 'B1', duration: '6 min', accent: 'AmE', transcript: true,
      why_pt: 'Por que este é bom para SHADOWING neste módulo (falante único, ritmo natural).'
    }
  ],

  references: [                  // obrigatório se houver fato histórico ou cultural
    { claim: 'A afirmação feita', url: 'https://fonte-verificavel' }
  ]
});
```

---

## Regras que o motor cobra

O Documento 4 §5 e o Documento 7 §11 viraram restrições práticas. Vale conferir antes de dar um módulo por pronto:

| Regra | Onde importa |
|---|---|
| **8 a 12 itens-alvo** | Menos que 8 e vários jogos não conseguem ser gerados. |
| **Todo item precisa de um exemplo contendo a forma literal** | Senão o cloze do SRS não é montado. Use `cloze:` quando a forma for de citação (`be in charge of`). |
| **Regra gramatical ≤ 120 palavras** | O motor mostra a contagem embaixo da explicação. |
| **≥30% de itens reciclados** | Preencha `recycled` com ids de módulos anteriores; o percentual aparece na abertura. |
| **Ao menos 1 exercício de recuperação livre** | Garantido automaticamente pelo compositor, desde que haja exemplos utilizáveis. |
| **Nenhum fato histórico sem fonte** | Preencha `references`. |
| **Nunca invente chunks** | Confira em Cambridge, Oxford Learner's ou Longman antes. É a regra mais importante das sete. |

---

## Verificador automático

Cole isto no console do navegador (F12) com a plataforma aberta. Ele checa todos os módulos carregados de uma vez:

```js
(function(){
  const p=[];
  Object.keys(Content.MODULES).forEach(id=>{
    const m=Content.get(id), items=m.items||[];
    if(!Catalog.get(id)) p.push(id+': fora do catálogo');
    if(items.length<8||items.length>12) p.push(id+': '+items.length+' itens (regra 8–12)');
    if(m.grammar&&m.grammar.rule_pt){
      const w=m.grammar.rule_pt.trim().split(/\s+/).length;
      if(w>120) p.push(id+': regra com '+w+' palavras (teto 120)');
    }
    items.forEach(it=>{
      if(!Exercises.clozeOf(it)) p.push(id+'/'+it.id+': sem cloze possível → card fraco no SRS');
      if(!it.meaning_pt) p.push(id+'/'+it.id+': sem meaning_pt');
    });
    (m.recycled||[]).forEach(r=>{ if(!Content.lex(r)) p.push(id+': recycled inexistente '+r); });
    (m.sentence_builders||[]).forEach(s=>{ if(s.must_use&&!Content.lex(s.must_use)) p.push(id+': must_use inexistente '+s.must_use); });
    const c=Exercises.compose(m,items,Catalog.levelOf(id),[]);
    if(c.length<3) p.push(id+': só '+c.length+' exercícios gerados');
  });
  console.log(p.length? p : '✅ Tudo certo em '+Object.keys(Content.MODULES).length+' módulos');
})()
```

---

## Ordem sugerida para escrever os próximos

Seguindo o roteiro do Documento 0 e a lógica de espinha dorsal do Documento 3:

1. **Completar o A1 central** — faltam ~33 módulos. É onde o aluno passa mais tempo e onde o catálogo está mais granular do que deveria.
2. **FUN, PRO e PTX antes das eletivas.** São as três categorias que decidem se você vai soar natural, e nenhuma plataforma internacional as tem.
3. **Módulo de revisão a cada 8–10** (variante `review` do Documento 4 §4): sem `text` nem `noticing`, só compreensão + jogos intercalados + produção.
4. **Eletivas por objetivo declarado** — se a meta é trabalho e tecnologia, PRG e WRK rendem mais que SPT ou ART.
