# Documento 3 — Mapa de Temas e Módulos

**Meta de volume:** 250–500 módulos. **Planejado aqui: 30 categorias, ~386 módulos (≈400 após rebalanceamento).**
**Etapa:** planejamento estrutural. Nenhum módulo é escrito neste documento — apenas especificado.

---

## 1. Arquitetura do catálogo

### 1.1 Duas camadas: Trilha Central + Trilhas Eletivas

| Camada | Módulos | Obrigatório? | Função |
|---|---|---|---|
| **Trilha Central (Core)** | ~186 | Sim, para passar de nível | Garante cobertura dos descritores CEFR e do vocabulário de alta frequência |
| **Trilhas Eletivas (Elective)** | ~186 | Não — o aluno escolhe | Motivação, relevância pessoal, vocabulário de domínio |

**Justificativa da separação.** Um currículo 100% obrigatório mata a autonomia (fator central de motivação intrínseca segundo a Self-Determination Theory) e obriga o programador a estudar módulos sobre esportes que não lhe interessam. Um currículo 100% livre deixa buracos: o aluno escolhe pelo interesse e nunca vê o vocabulário de saúde ou de burocracia até precisar dele numa emergência.

**Regra de mistura:** o algoritmo de recomendação sugere sempre **2 módulos da Trilha Central para cada 1 eletivo**, mas o aluno pode reordenar. Os portões de nível (Documento 1, §4.2) medem apenas a Trilha Central + os itens SRS acumulados.

### 1.2 Convenção de nomenclatura

```
[CATEGORIA-3LETRAS]-[NÍVEL]-[SEQ]  ·  Título em inglês  ·  (Título em português)

Ex.: FOO-A1-03 · Ordering at a Restaurant · (Pedindo em um restaurante)
     PRG-B2-05 · Reviewing Someone Else's Code · (Revisando código de outra pessoa)
```

**Por que título principal em inglês:** o aluno deve se acostumar a navegar em inglês desde cedo — é input gratuito. O subtítulo em português permanece para reduzir ansiedade nos níveis iniciais.

### 1.3 Sistema de pré-requisitos

Três tipos, declarados por módulo (ver Documento 7):

| Tipo | Significado | Exemplo |
|---|---|---|
| **Pré-requisito de nível** | O aluno precisa estar no nível X ou acima | `min_level: B1` |
| **Pré-requisito de módulo** | Módulo específico deve estar concluído | `requires: [FOO-A1-01]` |
| **Pré-requisito linguístico** | Estrutura/campo lexical que o texto pressupõe | `requires_grammar: [past_simple, present_perfect]` |

**Regra de desbloqueio:** o pré-requisito linguístico é o que realmente controla o grafo. Um módulo eletivo sobre "Debating Climate Policy" não deve exigir que o aluno tenha feito outro módulo eletivo específico — deve exigir que ele domine *condicionais* e *hedging*. Isso mantém o grafo raso e o aluno livre.

### 1.4 Como as 30 categorias se distribuem

| # | Categoria | Sigla | Módulos | Camada dominante | Faixa de nível |
|---|---|---|---|---|---|
| 1 | Cotidiano & Vida Pessoal | DAY | 16 | Central | A1–B1 |
| 2 | Casa & Moradia | HOM | 11 | Central | A1–B2 |
| 3 | Comida & Restaurantes | FOO | 13 | Central | A1–C1 |
| 4 | Compras & Consumo | SHO | 11 | Central | A1–B2 |
| 5 | Viagens & Turismo | TRV | 16 | Central | A1–B2 |
| 6 | Transporte & Mobilidade | TRA | 10 | Central | A1–B1 |
| 7 | Saúde & Bem-estar | HEA | 14 | Central | A1–C1 |
| 8 | Corpo, Aparência & Roupas | BOD | 9 | Central | A1–B1 |
| 9 | Relacionamentos & Vida Social | REL | 13 | Central | A1–C1 |
| 10 | Emoções & Personalidade | EMO | 11 | Central | A2–C1 |
| 11 | Educação & Universidade | EDU | 13 | Eletiva | A2–C1 |
| 12 | Trabalho & Mercado de Trabalho | WRK | 17 | Central | A2–C1 |
| 13 | Negócios & Empreendedorismo | BIZ | 13 | Eletiva | B1–C1 |
| 14 | Finanças Pessoais & Economia | FIN | 12 | Eletiva | A2–C1 |
| 15 | Tecnologia & Internet | TEC | 14 | Central | A1–C1 |
| 16 | Computação & Programação | PRG | 15 | Eletiva | A2–C1 |
| 17 | Inteligência Artificial & Dados | AID | 12 | Eletiva | B1–C1 |
| 18 | Ciência & Meio Ambiente | SCI | 13 | Eletiva | A2–C1 |
| 19 | História & Geografia | HIS | 11 | Eletiva | A2–C1 |
| 20 | Cultura, Arte & Literatura | ART | 12 | Eletiva | A2–C1 |
| 21 | Entretenimento & Mídia | ENT | 13 | Eletiva | A1–C1 |
| 22 | Esportes & Fitness | SPT | 11 | Eletiva | A1–B2 |
| 23 | Notícias, Política & Sociedade | NEW | 13 | Eletiva | B1–C1 |
| 24 | Serviços Públicos & Burocracia | GOV | 10 | Central | A2–B2 |
| 25 | Natureza, Clima & Animais | NAT | 10 | Eletiva | A1–B2 |
| 26 | Funções, Discurso & Pragmática | FUN | 21 | **Central** | A1–C1 |
| 27 | Inglês Acadêmico & Exames | ACA | 13 | Eletiva | B1–C1 |
| 28 | Pronúncia, Sotaques & Variedades | PRO | 15 | **Central** | A1–C1 |
| 29 | Cultura Anglófona & Pragmática Intercultural | CUL | 11 | Eletiva | A2–C1 |
| 30 | Falsos Cognatos & Interferência PT→EN | PTX | 13 | **Central** | A1–C1 |
| | **TOTAL** | | **386** | | |

*(Contagens conferidas automaticamente contra as tabelas detalhadas da §3.)*

**As três categorias em negrito (FUN, PRO, PTX) são a espinha dorsal invisível.** Elas não são "temas" no sentido comum — são as categorias que a maioria das plataformas ignora e que decidem se o aluno soará natural ou não. FUN ensina *funções comunicativas* (como discordar, como pedir favor, como hesitar), PRO ensina *fonologia*, PTX ataca *interferência do português*. São obrigatórias em todos os níveis.

---

## 2. Distribuição por nível (verificação de equilíbrio)

Contagem real das tabelas da §3, conferida automaticamente:

| Nível | Módulos listados | Faixa-alvo do Documento 2 | Status |
|---|---|---|---|
| Pre-A1 | 1 | 6–10 | ❌ **Faltam 5–9** |
| A1 | 40 | 55–70 | ❌ **Faltam ~20** |
| A2 | 71 | 60–80 | ✅ |
| B1 | 108 | 70–95 | ⚠️ **Excesso de ~15** |
| B2 | 111 | 70–100 | ⚠️ **Excesso de ~15** |
| C1 | 55 | 55–90 | ✅ |
| **Total** | **386** | 316–445 | ✅ |

### ⚠️ Desequilíbrio identificado — e o que ele revela

O catálogo detalhado é **top-heavy**: sobram módulos em B1–B2 e faltam em Pre-A1 e A1.

**Causa.** As categorias eletivas (BIZ, AID, NEW, ACA, FIN…) só começam em B1 ou B2, porque seus temas exigem vocabulário abstrato. Já as categorias Centrais, que carregam o peso de A1, foram especificadas com granularidade grossa: `DAY-A1-03 · My Daily Routine` é, na prática, material para 3 módulos de 15 minutos, não 1.

**Este é um viés previsível de planejamento e vale registrá-lo:** ao desenhar um currículo de cima para baixo, subestima-se sistematicamente quanto tempo o iniciante precisa em cada passo. O aluno A1 avança devagar e precisa de muita repetição em contextos ligeiramente diferentes — exatamente o oposto do que a intuição do designer (que já sabe inglês) sugere.

**Correção proposta para a próxima iteração:**

| Ação | Efeito |
|---|---|
| Desdobrar 12–15 módulos A1 Centrais em 2–3 módulos menores cada | +20 a +25 em A1 |
| Criar os 7 módulos de onboarding Pre-A1 que faltam | +7 em Pre-A1 |
| Fundir pares de eletivas B2 muito próximas (ex.: SHO-B2-02 + BOD-B2-01; NEW-B2-05 + FIN-C1-02) | −10 a −15 em B2 |
| Mover 5–8 módulos B1 eletivos para B2, onde o léxico de fato pertence | rebalanceia B1 |

**Total após correção: ~400 módulos**, ainda dentro da faixa 250–500, com distribuição alinhada ao Documento 2.

**Decisão:** manter a versão atual como mapa aprovado e tratar o rebalanceamento como primeira tarefa da próxima etapa. O desequilíbrio não invalida a arquitetura — afeta a granularidade, não a cobertura. Nenhum descritor CEFR fica descoberto (ver §4).

---

## 3. As 30 categorias em detalhe

> **Legenda das colunas:** `Nv` = nível · `Pré-req` = pré-requisito linguístico ou de módulo · `C/E` = Central ou Eletivo

---

### 1. DAY — Cotidiano & Vida Pessoal (16 módulos)

**Descrição.** O núcleo autobiográfico: quem o aluno é, como vive, o que faz todos os dias.
**Justificativa pedagógica.** É o campo semântico de maior utilidade imediata e maior densidade de vocabulário de altíssima frequência (primeiro milhar da NGSL). Além disso, é o conteúdo sobre o qual o aluno tem mais a dizer — o que maximiza produção desde a primeira semana. Todo curso começa aqui não por convenção, mas porque o aluno já tem o *conteúdo* pronto e só falta a *forma*.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa específica |
|---|---|---|---|---|---|
| DAY-P0-01 | Survival English: Your First 20 Phrases | Pre-A1 | — | C | Quick win motivacional |
| DAY-A1-01 | Introducing Yourself | A1 | to be | C | Primeiro ato comunicativo real |
| DAY-A1-02 | Numbers, Time and Dates | A1 | — | C | Infraestrutura de todos os outros módulos |
| DAY-A1-03 | My Daily Routine | A1 | present simple | C | Veículo natural do Present Simple |
| DAY-A1-04 | My Family | A1 | possessivos | C | Alta densidade lexical, alta relevância |
| DAY-A1-05 | Days, Weeks and Making Plans | A1 | going to | C | Introduz futuro em contexto útil |
| DAY-A1-06 | Talking About Your Weekend | A1 | past simple | C | Veículo do passado; tema de small talk universal |
| DAY-A2-01 | Describing Your Week in Detail | A2 | DAY-A1-06 | C | Expansão narrativa |
| DAY-A2-02 | Chores and Responsibilities | A2 | have to | C | Verbos de obrigação em contexto concreto |
| DAY-A2-03 | Habits: Then and Now | A2 | used to | C | Contraste `used to` × present simple |
| DAY-A2-04 | Life Events and Milestones | A2 | present perfect | C | Veículo natural do Present Perfect de experiência |
| DAY-B1-01 | Work-Life Balance | B1 | modais | C | Tema de opinião com vocabulário abstrato acessível |
| DAY-B1-02 | Productivity and Procrastination | B1 | gerúndio/infinitivo | C | Gerúndio em contexto genuíno |
| DAY-B1-03 | Telling Anecdotes | B1 | past perfect | C | Narrativa com anterioridade — pedra de toque do B1 |
| DAY-B1-04 | Complaining About Everyday Annoyances | B1 | FUN-B1-02 | C | Função de alta frequência conversacional |
| DAY-B1-05 | Talking About the Future You Want | B1 | condicionais | C | Ponte para hipotético |

---

### 2. HOM — Casa & Moradia (11 módulos)

**Descrição.** Do vocabulário de cômodos até negociar contrato de aluguel no exterior.
**Justificativa.** Campo concreto, altamente visualizável (ideal para input com imagem), e com aplicação prática direta para quem viaja, faz intercâmbio ou trabalha remoto no exterior.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| HOM-A1-01 | Rooms and Furniture | A1 | there is/are | C | Vocabulário concreto + `there is/are` |
| HOM-A1-02 | Where I Live: City, Street, Neighborhood | A1 | preposições de lugar | C | Preposições em contexto |
| HOM-A2-01 | Household Problems | A2 | present continuous | C | Linguagem de problema/solução |
| HOM-A2-02 | Describing Your Ideal Home | A2 | comparativos | C | Descrição estendida |
| HOM-A2-03 | Moving House | A2 | past simple | C | Narrativa de processo |
| HOM-B1-01 | Renting an Apartment Abroad | B1 | modais, HOM-A2-01 | C | Situação real de alto risco prático |
| HOM-B1-02 | Dealing With Landlords and Neighbors | B1 | FUN-B1-03 | C | Negociação e reclamação educada |
| HOM-B1-03 | Home Repairs and Hiring Services | B1 | causativo have/get | C | Veículo natural do causativo |
| HOM-B2-01 | Housing Markets and Cost of Living | B2 | passiva | E | Vocabulário econômico aplicado |
| HOM-B2-02 | Interior Design and Aesthetics | B2 | adjetivos avançados | E | Léxico descritivo refinado |
| HOM-B2-03 | Urban Planning and Gentrification | B2 | NEW-B1-01 | E | Debate social com base concreta |

---

### 3. FOO — Comida & Restaurantes (13 módulos)

**Descrição.** Do pedido no balcão à crítica gastronômica irônica.
**Justificativa.** Um dos campos mais ricos em collocations idiossincráticas (`have breakfast`, `grab a bite`, `eat out`, `medium rare`, `on the side`) que a tradução literal do português destrói. Também é um dos poucos temas com aplicação garantida em qualquer viagem.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| FOO-A1-01 | Food and Drink Basics | A1 | countable/uncountable | C | Veículo perfeito para contáveis/incontáveis |
| FOO-A1-02 | Ordering at a Café | A1 | `I'd like` | C | Chunk transacional de máxima utilidade |
| FOO-A1-03 | Likes and Dislikes: Food | A1 | like + -ing | C | Opinião simples |
| FOO-A2-01 | At the Restaurant: Full Experience | A2 | FOO-A1-02 | C | Sequência transacional completa |
| FOO-A2-02 | Cooking: Following a Recipe | A2 | imperativo, sequenciadores | C | Instrução e sequência |
| FOO-A2-03 | Supermarket and Grocery Shopping | A2 | quantificadores | C | Quantificadores em contexto |
| FOO-A2-04 | Something's Wrong With My Order | A2 | FUN-A2-03 | C | Reclamação educada — função de alto risco |
| FOO-B1-01 | Dietary Restrictions and Allergies | B1 | modais de obrigação | C | Situação de segurança real |
| FOO-B1-02 | Describing Flavors and Textures | B1 | adjetivos de grau | E | Léxico sensorial (fraco em aprendizes) |
| FOO-B1-03 | Food Culture Around the World | B1 | passiva | E | Input cultural + passiva |
| FOO-B2-01 | Food Systems, Sustainability and Waste | B2 | SCI-B1-02 | E | Debate contemporâneo |
| FOO-B2-02 | Hosting and Being Hosted: Table Etiquette | B2 | CUL-B1-01 | E | Pragmática intercultural |
| FOO-C1-01 | Reading Restaurant Reviews: Praise, Irony and Damning With Faint Praise | C1 | ART-C1-01 | E | Implicatura e ironia — alvo C1 |

---

### 4. SHO — Compras & Consumo (11 módulos)

**Justificativa.** Transacional puro nos níveis baixos (utilidade imediata) e altamente argumentativo nos altos (consumismo, publicidade, direitos do consumidor).

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| SHO-A1-01 | Prices and Paying | A1 | números | C | Sobrevivência transacional |
| SHO-A1-02 | Clothes Shopping: Sizes and Fitting | A1 | BOD-A1-01 | C | Vocabulário concreto de alta utilidade |
| SHO-A2-01 | Returns, Exchanges and Refunds | A2 | FUN-A2-03 | C | Situação real frequente em viagem |
| SHO-A2-02 | Online Shopping and Delivery | A2 | TEC-A2-01 | C | Realidade cotidiana atual |
| SHO-A2-03 | Comparing Products | A2 | comparativos | C | Veículo do comparativo |
| SHO-B1-01 | Bargaining and Negotiating Price | B1 | modais educados | E | Alta utilidade em viagem |
| SHO-B1-02 | Reading Reviews and Making Decisions | B1 | orações relativas | E | Compreensão de texto autêntico |
| SHO-B1-03 | Consumer Rights and Warranties | B1 | GOV-A2-02 | E | Burocracia prática |
| SHO-B2-01 | Advertising and Persuasion Techniques | B2 | FUN-B2-02 | E | Análise crítica de discurso |
| SHO-B2-02 | Minimalism, Overconsumption and Fast Fashion | B2 | NEW-B1-01 | E | Debate ético |
| SHO-B2-03 | Brand Identity and Marketing Language | B2 | BIZ-B1-02 | E | Registro publicitário |

---

### 5. TRV — Viagens & Turismo (16 módulos)

**Justificativa.** A motivação declarada mais comum entre adultos brasileiros que estudam inglês. É também o campo com maior densidade de **linguagem transacional formulaica** — perfeito para o Lexical Approach. Módulos de viagem funcionam como "provas de fogo" motivacionais: o aluno vê aplicação imediata.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| TRV-A1-01 | At the Airport: Check-in and Security | A1 | imperativo | C | Sequência de alto estresse — chunks fixos salvam |
| TRV-A1-02 | On the Plane | A1 | `Can I have` | C | Transacional |
| TRV-A1-03 | Hotel Check-in | A1 | `I'd like` | C | Transacional |
| TRV-A1-04 | Asking for Directions | A1 | preposições, imperativo | C | Sobrevivência urbana |
| TRV-A2-01 | Immigration and Customs | A2 | past simple, going to | C | Situação de alto risco real |
| TRV-A2-02 | Booking Accommodation Online | A2 | TEC-A2-01 | C | Prática digital real |
| TRV-A2-03 | Renting a Car | A2 | modais | C | Transacional complexo |
| TRV-A2-04 | Sightseeing and Tours | A2 | present perfect | C | Veículo de experiência |
| TRV-A2-05 | Travel Problems: Delays, Lost Luggage | A2 | FUN-A2-03 | C | Reclamação sob estresse |
| TRV-B1-01 | Telling Travel Stories | B1 | past perfect | C | Narrativa complexa |
| TRV-B1-02 | Planning an Itinerary | B1 | futuros | C | Planejamento e negociação |
| TRV-B1-03 | Travel Insurance and Emergencies | B1 | HEA-A2-01 | C | Segurança real |
| TRV-B1-04 | Cultural Etiquette When Traveling | B1 | CUL-A2-01 | E | Pragmática intercultural |
| TRV-B2-01 | Overtourism and Its Impact | B2 | NEW-B1-01 | E | Debate contemporâneo |
| TRV-B2-02 | Travel Writing: Describing Places Vividly | B2 | ART-B1-02 | E | Escrita descritiva |
| TRV-B2-03 | Working and Living Abroad: Visas and Logistics | B2 | GOV-B1-01 | E | Alta relevância para o público-alvo |

---

### 6. TRA — Transporte & Mobilidade (10 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| TRA-A1-01 | Public Transport Basics | A1 | preposições de tempo | C | Vocabulário de sobrevivência |
| TRA-A1-02 | Taking a Taxi or Rideshare | A1 | `Could you` | C | Transacional |
| TRA-A2-01 | Buying Tickets and Reading Schedules | A2 | horas | C | Leitura funcional |
| TRA-A2-02 | Driving: Signs, Rules and Roads | A2 | modais de obrigação | C | Veículo de `must/have to/mustn't` |
| TRA-A2-03 | Traffic and Getting Around the City | A2 | present continuous | C | Descrição de situação |
| TRA-B1-01 | Accidents and Roadside Problems | B1 | past continuous | C | Narrativa de incidente |
| TRA-B1-02 | Commuting and Remote Work | B1 | WRK-A2-01 | E | Tema contemporâneo |
| TRA-B2-01 | Urban Mobility and Public Policy | B2 | NEW-B1-01 | E | Debate estruturado |
| TRA-B2-02 | Electric Vehicles and the Energy Transition | B2 | SCI-B1-02 | E | Vocabulário técnico-ambiental |
| TRA-B2-03 | Aviation, Logistics and Supply Chains | B2 | BIZ-B1-01 | E | Léxico profissional |

---

### 7. HEA — Saúde & Bem-estar (14 módulos)

**Justificativa.** Categoria de **segurança crítica**: um aluno que viaja precisa saber descrever sintomas mesmo em A1. É também um campo com muitos falsos cognatos perigosos (`constipation` ≠ constipação; `injury` ≠ injúria; `intoxicated` ≠ intoxicado) — motivo pelo qual é Central e não eletiva.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| HEA-A1-01 | Parts of the Body and Basic Symptoms | A1 | `I have a...` | C | Segurança crítica desde A1 |
| HEA-A1-02 | At the Pharmacy | A1 | `Can I have` | C | Transacional urgente |
| HEA-A2-01 | At the Doctor's: Describing Symptoms | A2 | present perfect, HEA-A1-01 | C | Precisão descritiva salva vidas |
| HEA-A2-02 | Medical Emergencies | A2 | imperativo | C | Segurança crítica |
| HEA-A2-03 | Healthy Habits | A2 | advérbios de frequência | C | Tema de opinião acessível |
| HEA-B1-01 | Mental Health and Talking About Feelings | B1 | EMO-A2-01 | C | Relevância contemporânea alta |
| HEA-B1-02 | Sleep, Stress and Burnout | B1 | HEA-B1-01 | E | Vocabulário abstrato aplicado |
| HEA-B1-03 | Health Systems: Insurance and Appointments | B1 | GOV-A2-01 | C | Burocracia prática no exterior |
| HEA-B1-04 | Nutrition and Diets | B1 | FOO-B1-01 | E | Léxico técnico acessível |
| HEA-B2-01 | Public Health and Epidemics | B2 | SCI-B1-01 | E | Vocabulário de dados e risco |
| HEA-B2-02 | Medical Ethics and Difficult Decisions | B2 | FUN-B2-03 | E | Argumentação com hedging |
| HEA-B2-03 | Aging and Longevity | B2 | SCI-B1-01 | E | Debate demográfico |
| HEA-C1-01 | Reading Medical Literature Critically | C1 | ACA-B2-02 | E | Leitura técnica autônoma |
| HEA-C1-02 | Health Misinformation and Scientific Skepticism | C1 | NEW-B2-02 | E | Análise crítica de discurso |

---

### 8. BOD — Corpo, Aparência & Roupas (9 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| BOD-A1-01 | Clothes and Colors | A1 | `wear/put on` | C | Vocabulário concreto de alta frequência |
| BOD-A1-02 | Describing People's Appearance | A1 | `have got`, adjetivos | C | Descrição — habilidade fundacional |
| BOD-A2-01 | Style, Fashion and Personal Taste | A2 | comparativos | E | Opinião pessoal |
| BOD-A2-02 | Getting a Haircut / At the Salon | A2 | causativo (intro) | E | Transacional específico |
| BOD-B1-01 | Talking About Body Image Respectfully | B1 | FUN-B1-04 | E | Pragmática sensível |
| BOD-B1-02 | Dress Codes: Work, Events, Cultures | B1 | CUL-A2-01 | E | Registro e cultura |
| BOD-B1-03 | Describing Someone You Can't Name | B1 | orações relativas | E | Circunlóquio — estratégia compensatória |
| BOD-B2-01 | The Fashion Industry and Labor | B2 | SHO-B2-02 | E | Debate ético |
| BOD-B2-02 | Beauty Standards Across Cultures | B2 | CUL-B1-02 | E | Análise cultural |

---

### 9. REL — Relacionamentos & Vida Social (13 módulos)

**Justificativa.** Small talk é a habilidade social mais subestimada e a que mais rapidamente marca alguém como "estrangeiro desconfortável". O inglês tem convenções rígidas de abertura, manutenção e encerramento de conversa que o português não tem — e que nenhum livro didático ensina bem.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| REL-A1-01 | Greetings and Goodbyes | A1 | — | C | Ritual de abertura |
| REL-A1-02 | Friends and People in My Life | A1 | possessivos | C | Vocabulário relacional |
| REL-A2-01 | Small Talk: Starting and Ending Conversations | A2 | FUN-A2-01 | C | **Habilidade social crítica** |
| REL-A2-02 | Making and Refusing Invitations | A2 | `Would you like` | C | Função de alta frequência |
| REL-A2-03 | Apologizing and Making Excuses | A2 | FUN-A2-02 | C | Função de alto risco social |
| REL-B1-01 | Dating and Romantic Relationships | B1 | present perfect cont. | E | Alta motivação; muito chunk idiomático |
| REL-B1-02 | Conflict and Making Up | B1 | reported speech | E | Narrativa + relato indireto |
| REL-B1-03 | Giving Advice to a Friend | B1 | should/would | C | Função frequente |
| REL-B1-04 | Family Dynamics Across Generations | B1 | used to | E | Contraste temporal |
| REL-B2-01 | Networking and Professional Relationships | B2 | WRK-B1-02 | E | Aplicação profissional |
| REL-B2-02 | Difficult Conversations | B2 | FUN-B2-03 | E | Mitigação e polidez negativa |
| REL-B2-03 | Friendship, Loneliness and Community | B2 | EMO-B1-02 | E | Léxico abstrato |
| REL-C1-01 | Reading the Room: Implicature and Indirectness | C1 | FUN-C1-01 | E | Pragmática avançada — alvo C1 |

---

### 10. EMO — Emoções & Personalidade (11 módulos)

**Justificativa.** O léxico emocional de aprendizes brasileiros costuma parar em `happy / sad / angry / nervous`. Ampliá-lo é uma das formas mais eficientes de subir a percepção de proficiência, porque emoção aparece em toda conversa.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| EMO-A2-01 | Basic Feelings and Moods | A2 | adjetivos -ed/-ing | C | **Ataca o erro `I'm boring`** |
| EMO-A2-02 | Personality Adjectives | A2 | `to be` + adj | C | Descrição de pessoas |
| EMO-B1-01 | Expressing Degrees of Emotion | B1 | advérbios de grau | C | `slightly annoyed` → `absolutely furious` |
| EMO-B1-02 | Empathy and Supporting Someone | B1 | REL-B1-03 | C | Função social de alto valor |
| EMO-B1-03 | Talking About Fear and Anxiety | B1 | HEA-B1-01 | E | Léxico sensível e útil |
| EMO-B1-04 | Motivation, Ambition and Regret | B1 | wish / should have | E | Veículo de estruturas hipotéticas |
| EMO-B2-01 | Nuanced Emotion: Beyond Happy and Sad | B2 | EMO-B1-01 | E | Precisão lexical |
| EMO-B2-02 | Humor, Sarcasm and Playfulness | B2 | ENT-B1-02 | E | Prosódia + pragmática |
| EMO-B2-03 | Describing Character Flaws Diplomatically | B2 | FUN-B2-01 | E | Mitigação |
| EMO-C1-01 | Emotional Register in Writing | C1 | ART-B2-01 | E | Estilo consciente |
| EMO-C1-02 | Untranslatable Feelings: PT ↔ EN | C1 | PTX-B2-01 | E | Consciência contrastiva (saudade, gambiarra, cringe, awkward) |

---

### 11. EDU — Educação & Universidade (13 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| EDU-A2-01 | School Subjects and Student Life | A2 | present simple | E | Vocabulário institucional |
| EDU-A2-02 | Talking About Your Studies | A2 | past simple | E | Autobiografia acadêmica |
| EDU-B1-01 | Applying to a University Abroad | B1 | GOV-A2-01 | E | Situação real de alta relevância |
| EDU-B1-02 | Campus Life and Student Services | B1 | EDU-B1-01 | E | Sobrevivência em intercâmbio |
| EDU-B1-03 | Taking Notes in English | B1 | ACA-B1-01 | E | Estratégia de estudo |
| EDU-B1-04 | Group Projects and Collaboration | B1 | FUN-B1-01 | E | Interação funcional |
| EDU-B2-01 | Academic Writing: Structure of an Essay | B2 | ACA-B1-02 | E | Habilidade transferível |
| EDU-B2-02 | Understanding Lectures | B2 | ACA-B1-01 | E | Listening acadêmico |
| EDU-B2-03 | Citing, Paraphrasing and Plagiarism | B2 | ACA-B2-01 | E | Competência acadêmica crítica |
| EDU-B2-04 | Education Systems Compared | B2 | NEW-B1-01 | E | Análise comparativa |
| EDU-C1-01 | Supervision, Feedback and Defending Your Work | C1 | ACA-B2-03 | E | Interação acadêmica de alto nível |
| EDU-C1-02 | Writing a Research Proposal | C1 | ACA-C1-01 | E | Gênero acadêmico |
| EDU-C1-03 | Debates in Education Policy | C1 | NEW-B2-01 | E | Argumentação especializada |

---

### 12. WRK — Trabalho & Mercado de Trabalho (17 módulos)

**Justificativa.** A segunda motivação mais citada (depois de viagem) e a que gera maior retorno financeiro direto. Categoria Central a partir de A2 porque a maioria dos alunos adultos tem objetivo profissional, mesmo quando declara "só quero conversar".

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| WRK-A2-01 | Jobs and Workplaces | A2 | present simple | C | Vocabulário fundacional |
| WRK-A2-02 | Describing What You Do | A2 | WRK-A2-01 | C | Autoapresentação profissional |
| WRK-A2-03 | Office Basics and Daily Tasks | A2 | present continuous | C | Rotina profissional |
| WRK-B1-01 | Writing Professional Emails | B1 | FUN-B1-05 | C | **Gênero escrito de maior utilidade** |
| WRK-B1-02 | Job Interviews: Answering Common Questions | B1 | present perfect | C | Alto valor prático |
| WRK-B1-03 | Writing a CV and LinkedIn Profile | B1 | WRK-B1-02 | C | Gênero escrito específico |
| WRK-B1-04 | Meetings: Participating and Interrupting | B1 | FUN-B1-01 | C | Interação profissional |
| WRK-B1-05 | Remote Work and Async Communication | B1 | TEC-A2-02 | C | Realidade do público-alvo |
| WRK-B1-06 | Giving and Receiving Feedback | B1 | FUN-B1-04 | C | Função de alto risco |
| WRK-B2-01 | Presenting to a Team | B2 | FUN-B2-02 | C | Produção monológica estruturada |
| WRK-B2-02 | Negotiating Salary and Conditions | B2 | BIZ-B1-03 | E | Alto valor financeiro |
| WRK-B2-03 | Managing Conflict at Work | B2 | REL-B2-02 | E | Mitigação e diplomacia |
| WRK-B2-04 | Performance Reviews and Career Growth | B2 | WRK-B1-06 | E | Registro corporativo |
| WRK-B2-05 | Corporate Jargon: What It Means and When to Avoid It | B2 | BIZ-B1-02 | E | Consciência de registro |
| WRK-C1-01 | Leading Meetings and Facilitating | C1 | WRK-B2-01 | E | Mediação (CEFR CV) |
| WRK-C1-02 | Crisis Communication | C1 | FUN-C1-02 | E | Registro de alta pressão |
| WRK-C1-03 | Cross-Cultural Teams | C1 | CUL-B2-01 | E | Competência pluricultural (CEFR CV) |

---

### 13. BIZ — Negócios & Empreendedorismo (13 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| BIZ-B1-01 | Companies, Roles and Structures | B1 | WRK-A2-01 | E | Base lexical (Business Service List) |
| BIZ-B1-02 | Products, Services and Value Propositions | B1 | BIZ-B1-01 | E | Léxico de mercado |
| BIZ-B1-03 | Basic Negotiation Language | B1 | FUN-B1-03 | E | Função de alto valor |
| BIZ-B1-04 | Customer Service and Support | B1 | FUN-A2-03 | E | Aplicação profissional direta |
| BIZ-B2-01 | Startups, Funding and Pitching | B2 | FIN-B1-02 | E | Alta relevância para tech |
| BIZ-B2-02 | Business Metrics and Reporting | B2 | AID-B1-01 | E | Léxico quantitativo |
| BIZ-B2-03 | Contracts and Agreements | B2 | GOV-B1-02 | E | Registro jurídico-comercial |
| BIZ-B2-04 | Marketing and Growth | B2 | SHO-B2-03 | E | Léxico especializado |
| BIZ-B2-05 | Supply Chain and Operations | B2 | TRA-B2-03 | E | Léxico industrial |
| BIZ-C1-01 | Strategic Discussions and Trade-offs | C1 | FUN-C1-01 | E | Argumentação com hedging |
| BIZ-C1-02 | Investor Relations and Earnings Calls | C1 | FIN-B2-02 | E | Gênero oral de alta densidade |
| BIZ-C1-03 | Business Ethics and Compliance | C1 | NEW-B2-03 | E | Registro formal |
| BIZ-C1-04 | Reading Annual Reports | C1 | ACA-B2-02 | E | Leitura técnica autônoma |

---

### 14. FIN — Finanças Pessoais & Economia (12 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| FIN-A2-01 | Money, Currency and Exchange | A2 | números | E | Utilidade em viagem |
| FIN-A2-02 | At the Bank | A2 | modais | E | Transacional |
| FIN-B1-01 | Budgeting and Saving | B1 | quantificadores | E | Vocabulário aplicado |
| FIN-B1-02 | Credit, Debt and Loans | B1 | FIN-A2-02 | E | Léxico técnico acessível |
| FIN-B1-03 | Taxes and Payslips | B1 | GOV-A2-02 | E | Burocracia prática |
| FIN-B2-01 | Investing: Stocks, Funds and Risk | B2 | FIN-B1-02 | E | Léxico especializado |
| FIN-B2-02 | Reading Financial News | B2 | NEW-B1-02 | E | Leitura autêntica |
| FIN-B2-03 | Inflation, Interest and Central Banks | B2 | FIN-B2-02 | E | Vocabulário macroeconômico |
| FIN-B2-04 | Cryptocurrency and Digital Assets | B2 | TEC-B1-03 | E | Léxico contemporâneo |
| FIN-C1-01 | Economic Argument and Data Interpretation | C1 | AID-B2-01 | E | Argumentação quantitativa |
| FIN-C1-02 | Inequality and Economic Policy | C1 | NEW-B2-01 | E | Debate estruturado |
| FIN-C1-03 | Financial Fraud and Risk Language | C1 | BIZ-C1-03 | E | Léxico de precisão |

---

### 15. TEC — Tecnologia & Internet (14 módulos)

**Justificativa.** Categoria Central (não eletiva) porque, em 2026, tecnologia é vocabulário de sobrevivência cotidiana, não especialização. Um aluno A1 já precisa de `log in`, `password`, `download`, `settings`.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| TEC-A1-01 | Devices and Basic Actions | A1 | imperativo | C | Vocabulário cotidiano atual |
| TEC-A2-01 | Apps, Accounts and Passwords | A2 | TEC-A1-01 | C | Sobrevivência digital |
| TEC-A2-02 | Messaging, Emojis and Netiquette | A2 | REL-A2-01 | C | **Interação online (CEFR CV)** |
| TEC-A2-03 | Social Media Basics | A2 | TEC-A2-02 | C | Realidade cotidiana |
| TEC-B1-01 | Troubleshooting: When Things Break | B1 | FUN-B1-02 | C | Função prática de alta frequência |
| TEC-B1-02 | Privacy, Data and Cookies | B1 | modais de obrigação | C | Alfabetização digital |
| TEC-B1-03 | The Internet: How It Works | B1 | passiva | E | Léxico técnico + passiva |
| TEC-B1-04 | Video Calls and Online Meetings | B1 | WRK-B1-04 | C | Realidade profissional |
| TEC-B2-01 | Cybersecurity and Scams | B2 | TEC-B1-02 | E | Segurança real |
| TEC-B2-02 | Social Media, Algorithms and Attention | B2 | NEW-B1-03 | E | Debate contemporâneo |
| TEC-B2-03 | Reading Technical Documentation | B2 | PRG-B1-02 | E | Habilidade profissional-chave |
| TEC-B2-04 | Tech Products: Reviews and Specs | B2 | SHO-B1-02 | E | Leitura autêntica |
| TEC-C1-01 | Tech Regulation and Digital Rights | C1 | NEW-B2-01 | E | Registro jurídico-técnico |
| TEC-C1-02 | Writing About Technology for Non-Experts | C1 | ACA-C1-02 | E | Mediação (CEFR CV) |

---

### 16. PRG — Computação & Programação (15 módulos)

**Justificativa.** Trilha eletiva de altíssimo valor para o público brasileiro em tech. O inglês de programação tem características próprias: imperativo constante, jargão específico, gêneros textuais rígidos (issue, PR, docstring, commit message) e uma pragmática de code review que é culturalmente carregada (o "nit:" e o "have you considered..." anglo-saxão vs. a franqueza brasileira).

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| PRG-A2-01 | Programming Vocabulary: The Absolute Basics | A2 | TEC-A1-01 | E | Base lexical (`variable, function, loop, array`) |
| PRG-A2-02 | Reading Error Messages | A2 | imperativo | E | Habilidade prática imediata |
| PRG-B1-01 | Describing What Your Code Does | B1 | present simple, passiva | E | Produção técnica |
| PRG-B1-02 | Reading Documentation and READMEs | B1 | PRG-A2-01 | E | Habilidade central |
| PRG-B1-03 | Version Control: Commits, Branches, Merges | B1 | PRG-B1-01 | E | Gênero escrito específico |
| PRG-B1-04 | Asking Good Technical Questions | B1 | FUN-B1-02 | E | Pragmática de comunidades técnicas |
| PRG-B1-05 | Daily Standups and Sprint Rituals | B1 | WRK-B1-04 | E | Fala profissional recorrente |
| PRG-B2-01 | Writing Issues and Bug Reports | B2 | PRG-A2-02 | E | Gênero escrito preciso |
| PRG-B2-02 | Code Review: Giving Feedback Diplomatically | B2 | WRK-B1-06 | E | **Pragmática culturalmente carregada** |
| PRG-B2-03 | Technical Interviews and Whiteboarding | B2 | WRK-B1-02 | E | Alto valor de carreira |
| PRG-B2-04 | Architecture and System Design Discussions | B2 | FUN-B2-01 | E | Argumentação técnica |
| PRG-B2-05 | Databases and Data Modeling | B2 | AID-B1-01 | E | Léxico especializado |
| PRG-C1-01 | Writing an RFC / Design Document | C1 | ACA-C1-01 | E | Gênero técnico formal |
| PRG-C1-02 | Open Source: Contributing and Community Norms | C1 | CUL-B2-01 | E | Pragmática comunitária |
| PRG-C1-03 | Explaining Technical Trade-offs to Stakeholders | C1 | TEC-C1-02 | E | Mediação técnica |

---

### 17. AID — Inteligência Artificial & Dados (12 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| AID-B1-01 | Data Basics: Numbers, Charts and Trends | B1 | comparativos | E | Léxico quantitativo fundacional |
| AID-B1-02 | AI in Everyday Life | B1 | TEC-B1-01 | E | Tema de alta relevância |
| AID-B1-03 | Talking to AI: Prompts and Instructions | B1 | imperativo | E | Habilidade prática atual |
| AID-B2-01 | Describing Data and Statistics Precisely | B2 | AID-B1-01 | E | Precisão quantitativa |
| AID-B2-02 | How Machine Learning Works | B2 | passiva, PRG-B1-01 | E | Léxico técnico |
| AID-B2-03 | AI Ethics: Bias, Fairness, Accountability | B2 | NEW-B1-03 | E | Debate estruturado |
| AID-B2-04 | AI and the Future of Work | B2 | WRK-B2-04 | E | Argumentação prospectiva |
| AID-B2-05 | Evaluating AI Claims Critically | B2 | SCI-B2-01 | E | Hedging e ceticismo |
| AID-C1-01 | Reading AI Research Papers | C1 | ACA-B2-02 | E | Leitura técnica de ponta |
| AID-C1-02 | AI Regulation and Policy Debate | C1 | TEC-C1-01 | E | Registro jurídico-técnico |
| AID-C1-03 | Explaining AI to Non-Technical Audiences | C1 | TEC-C1-02 | E | Mediação |
| AID-C1-04 | The Language of Uncertainty in Science and AI | C1 | SCI-C1-01 | E | Hedging avançado — alvo C1 |

---

### 18. SCI — Ciência & Meio Ambiente (13 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| SCI-A2-01 | The Natural World: Basic Science Words | A2 | NAT-A1-01 | E | Base lexical |
| SCI-A2-02 | Weather and Climate Basics | A2 | NAT-A1-02 | E | Vocabulário cotidiano |
| SCI-B1-01 | How Things Work: Explaining Processes | B1 | passiva, sequenciadores | E | **Veículo natural da passiva** |
| SCI-B1-02 | Climate Change: Causes and Effects | B1 | causa/efeito | E | Tema de alta relevância |
| SCI-B1-03 | Space and Exploration | B1 | SCI-A2-01 | E | Alta motivação; input abundante |
| SCI-B2-01 | The Scientific Method and Evidence | B2 | ACA-B1-02 | E | Alfabetização científica |
| SCI-B2-02 | Biology, Genetics and Health Science | B2 | HEA-B2-01 | E | Léxico especializado |
| SCI-B2-03 | Energy, Sustainability and Trade-offs | B2 | SCI-B1-02 | E | Argumentação com nuance |
| SCI-B2-04 | Physics and Big Ideas | B2 | SCI-B1-03 | E | Léxico abstrato |
| SCI-B2-05 | Conservation and Biodiversity | B2 | NAT-B1-01 | E | Debate ambiental |
| SCI-C1-01 | Hedging in Scientific Writing | C1 | ACA-B2-01 | E | **Competência C1 essencial** |
| SCI-C1-02 | Science Communication and Popularization | C1 | SCI-C1-01 | E | Mediação |
| SCI-C1-03 | Controversies in Science | C1 | NEW-B2-02 | E | Argumentação evenhanded |

---

### 19. HIS — História & Geografia (11 módulos)

**Justificativa.** Além do valor lexical (passiva, passados, datas, números grandes), esta categoria constrói o **repertório cultural** sem o qual o aluno C1 não entende referências, piadas e alusões. **Regra estrita:** nenhum conteúdo histórico ou cultural pode ser gerado sem fonte citável (ver Documento 1, §8).

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| HIS-A2-01 | Countries, Nationalities and Places | A2 | — | E | Base lexical e geográfica |
| HIS-A2-02 | Talking About the Past: Personal History | A2 | past simple | E | Ponte do pessoal ao histórico |
| HIS-B1-01 | Landmarks and Famous Places | B1 | passiva | E | Passiva em contexto natural |
| HIS-B1-02 | Timelines and Historical Narrative | B1 | past perfect | E | Anterioridade em narrativa |
| HIS-B1-03 | Geography: Maps, Regions and Borders | B1 | HIS-A2-01 | E | Léxico descritivo espacial |
| HIS-B2-01 | Major Historical Periods (Overview) | B2 | HIS-B1-02 | E | Repertório cultural |
| HIS-B2-02 | Migration and Diasporas | B2 | NEW-B1-01 | E | Tema com alta densidade lexical |
| HIS-B2-03 | Colonialism and Its Legacies | B2 | HIS-B2-01 | E | Repertório crítico; múltiplas perspectivas |
| HIS-C1-01 | Reading Historical Sources | C1 | ACA-B2-02 | E | Registro arcaico e formal |
| HIS-C1-02 | Historiography: How History Is Written | C1 | HIS-C1-01 | E | Metadiscurso acadêmico |
| HIS-C1-03 | Memory, Monuments and Public Debate | C1 | NEW-B2-01 | E | Debate contemporâneo com base histórica |

---

### 20. ART — Cultura, Arte & Literatura (12 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| ART-A2-01 | Music and Musical Taste | A2 | like + -ing | E | Alta motivação; input abundante |
| ART-A2-02 | Describing Images and Art | A2 | there is/are, preposições | E | Descrição espacial |
| ART-B1-01 | Talking About Books You've Read | B1 | present perfect | E | Veículo natural do Present Perfect |
| ART-B1-02 | Descriptive Writing: Places and Atmosphere | B1 | adjetivos, advérbios | E | Escrita criativa |
| ART-B1-03 | Museums, Galleries and Cultural Outings | B1 | TRV-A2-04 | E | Transacional cultural |
| ART-B2-01 | Literary Devices: Metaphor, Irony, Voice | B2 | ART-B1-02 | E | Ferramenta para leitura autêntica |
| ART-B2-02 | Reviewing and Critiquing | B2 | FUN-B2-01 | E | Gênero avaliativo |
| ART-B2-03 | Poetry and Song Lyrics as Language Input | B2 | PRO-B1-02 | E | Prosódia + linguagem figurada |
| ART-B2-04 | Photography, Design and Visual Language | B2 | ART-A2-02 | E | Léxico estético |
| ART-C1-01 | Reading Contemporary Fiction | C1 | ART-B2-01 | E | Leitura literária autônoma |
| ART-C1-02 | Writing Creatively in English | C1 | ART-B2-02 | E | Produção estilística |
| ART-C1-03 | Cultural Criticism and Essayistic Writing | C1 | ACA-C1-02 | E | Gênero de alta sofisticação |

---

### 21. ENT — Entretenimento & Mídia (13 módulos)

**Justificativa.** É a ponte entre a plataforma e o input extensivo autônomo. Um aluno que aprende a assistir séries em inglês com estratégia se torna independente da plataforma — o que é o objetivo final.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| ENT-A1-01 | Free Time and Hobbies | A1 | like + -ing | C | Small talk universal |
| ENT-A2-01 | Movies and TV: Genres and Opinions | A2 | adjetivos de opinião | E | Alta motivação |
| ENT-A2-02 | How to Watch Series in English (Strategy) | A2 | — | C | **Metacognição — habilita input autônomo** |
| ENT-B1-01 | Telling the Plot of a Film or Book | B1 | past simple, presente narrativo | E | Narrativa estruturada |
| ENT-B1-02 | Understanding Humor and Jokes | B1 | EMO-B1-01 | E | Pragmática + prosódia |
| ENT-B1-03 | Video Games and Gaming Culture | B1 | TEC-A2-01 | E | Alta motivação, jargão próprio |
| ENT-B1-04 | Podcasts: How to Use Them to Learn | B1 | ENT-A2-02 | C | Metacognição de listening |
| ENT-B2-01 | Streaming, Fandoms and Online Culture | B2 | TEC-B2-02 | E | Léxico contemporâneo |
| ENT-B2-02 | Analyzing a Film or Series Critically | B2 | ART-B2-02 | E | Análise estruturada |
| ENT-B2-03 | Stand-up Comedy: Timing and Cultural Reference | B2 | ENT-B1-02 | E | Alta dificuldade, alto valor |
| ENT-B2-04 | Sports Broadcasting and Commentary | B2 | SPT-B1-01 | E | Fala rápida e idiomática |
| ENT-C1-01 | Media Literacy: Framing and Bias | C1 | NEW-B2-02 | E | Análise crítica de discurso |
| ENT-C1-02 | Understanding Regional Humor (UK/US/AU) | C1 | CUL-B2-02 | E | **Teste final de C1** |

---

### 22. SPT — Esportes & Fitness (11 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| SPT-A1-01 | Sports and Activities | A1 | `play/do/go` + esporte | E | **Ensina a tríade `play/do/go`** — erro clássico |
| SPT-A2-01 | At the Gym | A2 | imperativo | E | Transacional e prático |
| SPT-A2-02 | Talking About a Match | A2 | past simple | E | Narrativa curta |
| SPT-B1-01 | Rules of the Game | B1 | modais de obrigação | E | Veículo de `must/can't/have to` |
| SPT-B1-02 | Fitness Goals and Training Plans | B1 | futuros | E | Planejamento |
| SPT-B1-03 | Injuries and Recovery | B1 | HEA-A2-01 | E | Cruzamento com saúde |
| SPT-B2-01 | Sports Idioms in Everyday English | B2 | FUN-B2-04 | E | `ballpark figure`, `drop the ball`, `out of left field` — invisíveis para brasileiros |
| SPT-B2-02 | The Business of Sports | B2 | BIZ-B1-01 | E | Cruzamento com negócios |
| SPT-B2-03 | Doping, Ethics and Fair Play | B2 | NEW-B1-03 | E | Debate ético |
| SPT-B2-04 | Sports, Identity and Nationalism | B2 | HIS-B2-02 | E | Análise sociocultural |
| SPT-B2-05 | Outdoor Activities and Adventure | B2 | NAT-B1-01 | E | Léxico específico |

---

### 23. NEW — Notícias, Política & Sociedade (13 módulos)

**Justificativa.** Fonte inesgotável de input autêntico graduado (VOA, BBC) e o campo onde o aluno pratica argumentação. **Regra de neutralidade:** todos os módulos apresentam múltiplas perspectivas sobre temas contestados e ensinam a *linguagem do debate*, não posições.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| NEW-B1-01 | Reading the News: Headlines and Structure | B1 | passiva | E | **Headlinese é um dialeto próprio** |
| NEW-B1-02 | Following a News Story Over Time | B1 | NEW-B1-01 | E | Input serializado |
| NEW-B1-03 | Society: Issues People Talk About | B1 | opinião, hedging | E | Base de debate |
| NEW-B2-01 | Structuring an Argument | B2 | FUN-B2-01 | E | **Competência transversal** |
| NEW-B2-02 | Fact, Opinion and Misinformation | B2 | NEW-B1-01 | E | Alfabetização midiática |
| NEW-B2-03 | Law, Rights and Justice | B2 | GOV-B1-02 | E | Registro jurídico |
| NEW-B2-04 | Politics: Systems and Vocabulary | B2 | GOV-A2-01 | E | Léxico institucional |
| NEW-B2-05 | Work, Inequality and Social Policy | B2 | FIN-C1-02 | E | Debate estruturado |
| NEW-B2-06 | Environment and Policy Trade-offs | B2 | SCI-B2-03 | E | Argumentação com nuance |
| NEW-C1-01 | Debating: Concession, Rebuttal, Steel-manning | C1 | NEW-B2-01 | E | Competência argumentativa máxima |
| NEW-C1-02 | Editorials and Opinion Columns | C1 | ART-C1-03 | E | Gênero persuasivo |
| NEW-C1-03 | Diplomatic and Institutional Language | C1 | FUN-C1-02 | E | Registro de precisão extrema |
| NEW-C1-04 | Reading Between the Lines: Framing | C1 | ENT-C1-01 | E | Análise crítica de discurso |

---

### 24. GOV — Serviços Públicos & Burocracia (10 módulos)

**Justificativa.** Categoria Central e frequentemente esquecida. Um aluno B2 fluente em conversa pode travar completamente diante de um formulário de imigração. É linguagem de baixa frequência conversacional mas **altíssimo custo de erro**.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| GOV-A2-01 | Filling In Forms and Applications | A2 | dados pessoais | C | Habilidade prática crítica |
| GOV-A2-02 | Understanding Official Instructions | A2 | imperativo, modais | C | Compreensão de alto risco |
| GOV-B1-01 | Visas, Residency and Immigration | B1 | GOV-A2-01 | C | Situação real de alto risco |
| GOV-B1-02 | Legal Basics: Contracts and Terms of Service | B1 | passiva, modais | C | Leitura crítica cotidiana |
| GOV-B1-03 | Police, Reporting and Emergencies | B1 | past simple, HEA-A2-02 | C | Segurança pessoal |
| GOV-B1-04 | Healthcare and Insurance Bureaucracy | B1 | HEA-B1-03 | C | Situação real recorrente |
| GOV-B2-01 | Writing Formal Letters and Appeals | B2 | FUN-B2-05 | C | Gênero escrito formal |
| GOV-B2-02 | Understanding Legalese | B2 | GOV-B1-02 | E | Registro extremo |
| GOV-B2-03 | Public Services and Utilities | B2 | HOM-B1-02 | E | Prática cotidiana no exterior |
| GOV-B2-04 | Complaints to Institutions | B2 | GOV-B2-01 | E | Escalonamento formal de reclamação |

---

### 25. NAT — Natureza, Clima & Animais (10 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| NAT-A1-01 | Animals and Pets | A1 | `have got` | E | Vocabulário concreto, alta memorabilidade |
| NAT-A1-02 | Weather and Seasons | A1 | `It's + adj` | C | **Small talk nº 1 em inglês** |
| NAT-A2-01 | Landscapes and Natural Places | A2 | there is/are | E | Descrição espacial |
| NAT-A2-02 | Plants, Gardens and Growing Things | A2 | present simple | E | Léxico concreto |
| NAT-B1-01 | Ecosystems and Wildlife | B1 | SCI-A2-01 | E | Base para debate ambiental |
| NAT-B1-02 | Extreme Weather and Natural Disasters | B1 | past simple, passiva | E | Léxico noticioso frequente |
| NAT-B1-03 | Outdoor Life: Camping, Hiking, Nature | B1 | NAT-A2-01 | E | Vocabulário prático de viagem |
| NAT-B2-01 | Animal Ethics and Human-Animal Relations | B2 | NEW-B1-03 | E | Debate ético |
| NAT-B2-02 | Climate Adaptation and Resilience | B2 | SCI-B1-02 | E | Léxico técnico-político |
| NAT-B2-03 | Nature Writing and Description | B2 | ART-B1-02 | E | Escrita descritiva refinada |

---

### 26. FUN — Funções, Discurso & Pragmática (18 módulos) ⭐ CENTRAL

**Descrição.** Não é sobre *assunto*, é sobre *o que você está fazendo com a língua*: discordar, hesitar, suavizar, interromper, mudar de assunto, encerrar.
**Justificativa pedagógica.** Esta é a categoria mais importante e a mais negligenciada. Um aluno pode ter vocabulário B2 e cometer erros pragmáticos de nível A1 — dizer `I want a coffee` para um garçom, ou `No, you're wrong` numa reunião. Erros gramaticais são perdoados; erros pragmáticos soam grosseiros. O inglês (especialmente britânico e corporativo) usa **mitigação obrigatória** onde o português usa forma direta.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| FUN-A1-01 | Asking for Help and Repetition | A1 | — | C | Estratégia de sobrevivência comunicativa |
| FUN-A1-02 | Please, Thanks, Sorry: Politeness Basics | A1 | — | C | Ritual básico |
| FUN-A1-03 | Yes / No / Maybe: Answering Naturally | A1 | — | C | Evita respostas robóticas |
| FUN-A2-01 | Starting, Keeping and Ending a Conversation | A2 | REL-A2-01 | C | Habilidade social crítica |
| FUN-A2-02 | Apologizing Properly | A2 | FUN-A1-02 | C | Grau de gravidade e forma |
| FUN-A2-03 | Making Requests and Complaints Politely | A2 | modais | C | **Mitigação — maior lacuna PT→EN** |
| FUN-A2-04 | Agreeing and Disagreeing Softly | A2 | FUN-A2-03 | C | `I see what you mean, but...` |
| FUN-B1-01 | Interrupting and Taking the Floor | B1 | FUN-A2-01 | C | Interação em grupo |
| FUN-B1-02 | Explaining a Problem Clearly | B1 | sequenciadores | C | Estrutura de exposição |
| FUN-B1-03 | Suggesting, Persuading and Negotiating | B1 | modais, condicionais | C | Função de alto valor |
| FUN-B1-04 | Giving Bad News and Softening It | B1 | FUN-A2-03 | C | Polidez negativa |
| FUN-B1-05 | Register: Formal vs Informal | B1 | — | C | **Consciência de registro** |
| FUN-B1-06 | Fillers and Buying Time (`well…`, `I mean…`) | B1 | — | C | Fluência aparente; evita silêncio |
| FUN-B1-07 | Checking Understanding and Clarifying | B1 | FUN-A1-01 | C | Negociação de sentido (Long) |
| FUN-B2-01 | Structuring an Opinion With Evidence | B2 | NEW-B2-01 | C | Argumentação |
| FUN-B2-02 | Presenting: Signposting and Transitions | B2 | FUN-B1-02 | C | Discurso monológico estruturado |
| FUN-B2-03 | Hedging: Saying Things Cautiously | B2 | FUN-B1-04 | C | **Competência definidora de B2/C1** |
| FUN-B2-04 | Idiomatic Fluency: When to Use Idioms | B2 | — | C | Evita idiom decorado e mal aplicado |
| FUN-B2-05 | Formal Written Register | B2 | FUN-B1-05 | C | Escrita institucional |
| FUN-C1-01 | Implicature: Saying Without Saying | C1 | FUN-B2-03 | C | Pragmática avançada |
| FUN-C1-02 | Diplomatic and High-Stakes Language | C1 | FUN-C1-01 | C | Precisão sob pressão |

> **Nota:** esta categoria lista 21 entradas contra 18 previstas na tabela-resumo. Ajustar na consolidação — recomenda-se manter as 21 e reduzir a contagem de outra categoria eletiva, dado o peso estratégico de FUN.

---

### 27. ACA — Inglês Acadêmico & Exames (13 módulos)

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| ACA-B1-01 | Academic Listening: Lectures and Note-taking | B1 | EDU-B1-03 | E | Habilidade de estudo |
| ACA-B1-02 | Academic Reading Strategies: Skim and Scan | B1 | — | E | Estratégia transferível |
| ACA-B2-01 | The Academic Word List in Use | B2 | ACA-B1-02 | E | Léxico NAWL contextualizado |
| ACA-B2-02 | Reading Research Papers: Structure (IMRaD) | B2 | ACA-B2-01 | E | Gênero rígido e previsível |
| ACA-B2-03 | Summarizing and Paraphrasing | B2 | EDU-B2-03 | E | **Mediação (CEFR CV)** |
| ACA-B2-04 | Describing Data, Charts and Trends | B2 | AID-B2-01 | E | Competência transversal |
| ACA-B2-05 | Exam Prep: IELTS/TOEFL Task Types | B2 | — | E | Objetivo concreto de muitos alunos |
| ACA-B2-06 | Exam Speaking: Structuring Answers Under Time | B2 | ACA-B2-05 | E | Estratégia de exame |
| ACA-B2-07 | Exam Writing: Task 1 and Task 2 | B2 | ACA-B2-05 | E | Gênero de exame |
| ACA-C1-01 | Writing an Academic Argument | C1 | ACA-B2-03 | E | Produção acadêmica plena |
| ACA-C1-02 | Academic Register and Nominalization | C1 | FUN-B2-05 | E | Estilo formal |
| ACA-C1-03 | Peer Review and Critique | C1 | ACA-C1-01 | E | Interação acadêmica |
| ACA-C1-04 | Presenting at a Conference | C1 | WRK-B2-01 | E | Fala acadêmica formal |

---

### 28. PRO — Pronúncia, Sotaques & Variedades (14 módulos) ⭐ CENTRAL

**Descrição.** Trilha paralela que acompanha todos os níveis. Cada módulo é curto (8–12 min) e focado em **um problema fonológico específico do falante de português**.
**Justificativa.** A pronúncia é a única área em que o aluno brasileiro **não melhora sozinho** com input — porque ele "ouve" os sons do inglês através do filtro fonológico do português (surdez fonêmica). Sem treino explícito de percepção, ele nunca distingue `ship / sheep`, e portanto nunca produz a distinção. Por isso PRO é Central, distribuída, e começa em A1.

| Código | Módulo | Nv | Foco | C/E | Justificativa |
|---|---|---|---|---|---|
| PRO-A1-01 | The Sounds English Has and Portuguese Doesn't | A1 | Panorama | C | Reduz frustração; explica o problema |
| PRO-A1-02 | /θ/ and /ð/: *think*, *this* | A1 | Fricativas dentais | C | Marcador social imediato |
| PRO-A1-03 | No Extra Vowels: *stop*, *speak*, *desk* | A1 | Epêntese | C | **Erro nº 1 de brasileiros** |
| PRO-A1-04 | Word Stress: Where the Beat Falls | A1 | Acento lexical | C | Compreensibilidade > sons individuais |
| PRO-A2-01 | /ɪ/ vs /iː/: *ship* / *sheep* | A2 | Vogais tensas/frouxas | C | Par mínimo de alto custo |
| PRO-A2-02 | /æ/ vs /ɛ/: *bad* / *bed* | A2 | Vogais | C | Par mínimo frequente |
| PRO-A2-03 | The `-ed` Ending: /t/ /d/ /ɪd/ | A2 | Morfofonologia | C | Erro sistemático |
| PRO-A2-04 | The `-s` Ending: /s/ /z/ /ɪz/ | A2 | Morfofonologia | C | Erro sistemático |
| PRO-B1-01 | The Schwa /ə/: English's Most Common Sound | B1 | Redução vocálica | C | **Chave do ritmo do inglês** |
| PRO-B1-02 | Stress-Timing: The Rhythm of English | B1 | Prosódia | C | Diferença estrutural PT × EN |
| PRO-B1-03 | Connected Speech: Linking and Elision | B1 | Fala conectada | C | Chave da compreensão auditiva |
| PRO-B2-01 | Weak Forms and Fast Speech | B2 | Redução | C | `gonna`, `wanna`, `didja` |
| PRO-B2-02 | Intonation: Questions, Lists, Attitude | B2 | Entonação | C | Pragmática sonora |
| PRO-C1-01 | Accents: US, UK, AU, IE, IN, ZA | C1 | Variedades | C | Compreensão em contexto real |
| PRO-C1-02 | Contrastive Stress and Implication | C1 | Prosódia semântica | C | `I didn't say he stole it` × 7 sentidos |

---

### 29. CUL — Cultura Anglófona & Pragmática Intercultural (11 módulos)

**Justificativa.** Sem repertório cultural, o aluno C1 entende cada palavra e perde o sentido. **Regra estrita:** nenhum fato cultural ou histórico sem fonte verificável.

| Código | Módulo | Nv | Pré-req | C/E | Justificativa |
|---|---|---|---|---|---|
| CUL-A2-01 | Holidays and Celebrations in English-Speaking Countries | A2 | HIS-A2-01 | E | Repertório básico + vocabulário |
| CUL-A2-02 | Everyday Customs: What Surprises Brazilians | A2 | — | E | Contraste explícito PT-BR × anglófono |
| CUL-B1-01 | Politeness Across Cultures | B1 | FUN-A2-03 | E | **Fonte de mal-entendidos reais** |
| CUL-B1-02 | Small Talk Topics: Safe and Unsafe | B1 | REL-A2-01 | E | Evita gafes (dinheiro, política, aparência) |
| CUL-B2-01 | Directness: US vs UK vs Brazil | B2 | CUL-B1-01 | E | Explica o "sanduíche de feedback" anglo |
| CUL-B2-02 | British vs American English | B2 | PRO-C1-01 | E | Léxico, ortografia, pragmática |
| CUL-B2-03 | Workplace Culture in English-Speaking Countries | B2 | WRK-B2-04 | E | Aplicação profissional |
| CUL-B2-04 | Cultural References: What Everyone Is Assumed to Know | B2 | ENT-B1-01 | E | Repertório compartilhado |
| CUL-C1-01 | Understanding Understatement and Irony (esp. UK) | C1 | FUN-C1-01 | E | `not bad` = muito bom |
| CUL-C1-02 | Taboo, Swearing and Register Limits | C1 | FUN-B1-05 | E | Compreensão passiva necessária |
| CUL-C1-03 | Being a Non-Native Speaker: Identity and Confidence | C1 | — | E | Metacognição e afeto |

---

### 30. PTX — Falsos Cognatos & Interferência PT→EN (13 módulos) ⭐ CENTRAL

**Descrição.** Trilha de contraste explícito português↔inglês. Cada módulo isola uma classe de interferência.
**Justificativa.** É o **maior diferencial competitivo** em relação a plataformas internacionais genéricas, que não sabem qual é a L1 do aluno. A interferência da L1 é a fonte mais previsível de erro — e portanto a mais barata de prevenir. Um módulo PTX evita centenas de correções futuras.

| Código | Módulo | Nv | Foco | C/E | Justificativa |
|---|---|---|---|---|---|
| PTX-A1-01 | *I have 25 years*: Age, Hunger, Cold | A1 | `to be` × `ter` | C | Erro nº 1 de iniciantes |
| PTX-A1-02 | The Missing Subject: *Is very good* | A1 | Sujeito obrigatório | C | Português é pro-drop, inglês não |
| PTX-A1-03 | False Friends Level 1: *pretend, push, actually* | A1 | Falsos cognatos | C | Erros de alto impacto |
| PTX-A2-01 | Do / Make / Take / Get: The Four Traps | A2 | Colocação | C | `fazer` mapeia em 4 verbos |
| PTX-A2-02 | *Bored* vs *Boring*: -ed / -ing Adjectives | A2 | Morfologia | C | Erro embaraçoso e universal |
| PTX-A2-03 | False Friends Level 2: *college, parents, library* | A2 | Falsos cognatos | C | Campo educacional/familiar |
| PTX-B1-01 | Present Perfect vs Past Simple: Why PT Confuses You | B1 | Aspecto | C | **O erro estrutural mais persistente** |
| PTX-B1-02 | Prepositions That Don't Match | B1 | Regência | C | `depend on`, `married to`, `arrive in` |
| PTX-B1-03 | Word Order: Adjectives, Adverbs, Questions | B1 | Sintaxe | C | Ordem rígida do inglês |
| PTX-B1-04 | Uncountable Nouns: *informations*, *advices* | B1 | Contabilidade | C | Erro sistemático |
| PTX-B2-01 | False Friends Level 3: *eventually, sensible, comprehensive* | B2 | Falsos cognatos | C | Erros que passam despercebidos |
| PTX-B2-02 | Translating Brazilian Concepts: *saudade, jeitinho, puxadinho* | B2 | Circunlóquio | C | Estratégia de mediação |
| PTX-C1-01 | Sounding Brazilian: Residual Traces at C1 | C1 | Diagnóstico | C | Últimos 5% de naturalidade |

---

## 4. Matriz de cruzamento: cobertura dos descritores CEFR

Verificação de que nenhuma competência do Companion Volume fica órfã:

| Competência CEFR | Categorias que a cobrem |
|---|---|
| Recepção oral | PRO (toda), ENT, NEW, TEC, todas com listening |
| Recepção escrita | NEW, ACA, ART, GOV, PRG |
| Produção oral | FUN, WRK, PRO, ACA |
| Produção escrita | WRK, ACA, ART, GOV, PRG |
| Interação oral | FUN, REL, WRK, BIZ |
| Interação escrita | WRK, TEC, PRG |
| **Interação online** | TEC-A2-02, TEC-A2-03, PRG-B1-04, ENT-B2-01 |
| **Mediação de textos** | ACA-B2-03, TEC-C1-02, SCI-C1-02, AID-C1-03 |
| **Mediação de conceitos** | WRK-C1-01, EDU-B1-04, PRG-C1-03 |
| **Mediação de comunicação** | CUL (toda), WRK-C1-03, PTX-B2-02 |
| **Competência plurilíngue/pluricultural** | PTX (toda), CUL (toda), EMO-C1-02 |
| **Competência fonológica** | PRO (toda) |

✅ Nenhum descritor órfão.

---

## 5. Resumo das decisões desta entrega

1. **386 módulos em 30 categorias**, dentro da faixa 250–500 pedida — com desequilíbrio de nível identificado e corrigível (§2), levando a ~400 após rebalanceamento.
2. **Duas camadas — Central (~186) e Eletiva (~186)** — equilibrando cobertura obrigatória e autonomia motivacional, com recomendação 2:1.
3. **Pré-requisitos são primariamente linguísticos, não de módulo** — mantém o grafo raso e a navegação livre.
4. **Três categorias estratégicas não-temáticas** (FUN, PRO, PTX) marcadas como Centrais e distribuídas por todos os níveis. São o diferencial competitivo do produto.
5. **PTX (interferência PT→EN)** é o ativo mais defensável do projeto: plataformas internacionais não conseguem replicá-lo sem saber a L1 do aluno.
6. **Nomenclatura padronizada** `CAT-NV-SEQ` com título em inglês e subtítulo em português.
7. **Cobertura verificada contra o CEFR Companion Volume**, incluindo mediação, interação online e competência pluricultural.
8. **Regra de fonte obrigatória** reafirmada para HIS, CUL e ART: nenhum fato histórico ou cultural sem referência verificável.

---

## 6. Pendências e recomendações para a próxima etapa

- ⚠️ **Executar o rebalanceamento por nível descrito na §2** — é a primeira tarefa da próxima etapa: desdobrar A1, completar Pre-A1, enxugar B1/B2.
- **Definir o "spine" de cada nível** — a sequência mínima recomendada de 12–15 módulos Centrais que dá a espinha dorsal, para quem quer o caminho mais curto.
- **Mapear os itens lexicais de cada módulo** contra NGSL/NAWL/BSL, garantindo que nenhum módulo A1 introduza palavras fora do primeiro milhar.
- **Construir a matriz de erros PT→EN** como artefato autônomo (planilha), alimentando tanto os módulos PTX quanto o motor de feedback corretivo.
- Seguir para o **Documento 4** (anatomia do módulo), que define o que cada uma dessas 386 entradas contém por dentro.
