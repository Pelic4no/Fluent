# Documento 1 — Arquitetura Pedagógica

**Projeto:** Plataforma gamificada de inglês A1→C1
**Público-alvo:** adultos brasileiros (uso cotidiano, viagem, trabalho, estudo e tecnologia)
**Etapa:** Planejamento — nenhum código, nenhuma interface
**Versão:** 1.0 — 06/08/2026

---

## 0. Princípio orientador

> **Fluência é recuperação rápida de linguagem pré-fabricada, não aplicação rápida de regras.**

Toda decisão neste documento serve a uma única meta mensurável: **maximizar a quantidade de linguagem que o aluno consegue recuperar da memória de longo prazo, sob pressão de tempo, em contexto real.**

Isso implica três compromissos:

1. **Volume de input compreensível** > volume de explicação.
2. **Recuperação ativa espaçada** > releitura e reconhecimento passivo.
3. **Unidade de aprendizagem = chunk**, não palavra isolada nem regra isolada.

---

## 1. Metodologia de ensino

### 1.1 A síntese adotada: *Lexical-Communicative Blend com Focus on Form*

Nenhuma metodologia isolada é suficiente. A plataforma adota uma **síntese explícita** de cinco correntes, com pesos definidos:

| Corrente | Peso no design | O que contribui | O que rejeitamos dela |
|---|---|---|---|
| **Comprehensible Input** (Krashen) | 30% | Exposição massiva a input levemente acima do nível (i+1); leitura e escuta extensivas | A tese de que input é *suficiente* — não é |
| **Lexical Approach** (Lewis) | 30% | Chunks, collocations, expressões formulaicas como unidade central | O antigramaticalismo radical |
| **Task-Based / Communicative** (Willis, Nunan) | 15% | Tarefas com resultado comunicativo real; linguagem a serviço de um objetivo | Tarefas longas demais para formato digital assíncrono |
| **Focus on Form** (Long) + **Output Hypothesis** (Swain) | 15% | Atenção pontual à forma *dentro* de contexto significativo; produção forçada que expõe lacunas | Ensino de regras descontextualizado (Focus on FormS) |
| **Ciência cognitiva da memória** (Ebbinghaus, Roediger & Karpicke, Cepeda) | 10% | Repetição espaçada, testing effect, interleaving, prática de recuperação | — |

**Justificativa da síntese.** A crítica clássica ao input puro é empírica e sólida: Swain (1985) observou alunos de imersão canadense com milhares de horas de input compreensível cuja compreensão era quase nativa, mas cuja **gramática produtiva permanecia persistentemente imprecisa**. Ellis resume o consenso atual: input compreensível é *necessário, mas não suficiente*. Long acrescenta que a **negociação de sentido e o feedback corretivo** dentro da interação são o que faz o aluno *notar* a lacuna entre o que quer dizer e o que consegue dizer.

Portanto: **input massivo cria a base intuitiva; output forçado revela lacunas; focus on form pontual as fecha; repetição espaçada as consolida.**

### 1.2 Por que chunks e não palavras isoladas

Lewis (1993) formulou a tese de que "a língua consiste em léxico gramaticalizado, não em gramática lexicalizada". A evidência de estudos de leitura em voz alta indica que **chunks são processados holisticamente**, como uma única unidade, e não como sequência de palavras individuais.

Consequência prática para o design:

- A unidade mínima de conteúdo da plataforma **nunca é uma palavra solta**. É sempre:
  - um **chunk** (`by the way`, `I'm on my way`, `as far as I know`), ou
  - uma **collocation** (`make a decision`, `heavy rain`, `strongly recommend`), ou
  - uma **palavra dentro de um padrão** (`depend **on**`, `interested **in**`).
- Isso **elimina de saída** o erro típico do aluno brasileiro: traduzir palavra a palavra e produzir `*make a question`, `*have 25 years`, `*I have doubt`.

**Vantagem:** produção mais rápida, mais natural, menor carga cognitiva na hora de falar.
**Desvantagem:** menor flexibilidade combinatória se o aluno *só* memorizar chunks.
**Mitigação:** cada chunk é ensinado com um **slot variável** explícito — `I'm thinking of + [-ing]` — para que o aluno perceba o padrão gerativo, não apenas a frase congelada.

### 1.3 Por que gramática contextualizada e não gramática sistemática

A gramática **não desaparece** — ela muda de posição na sequência.

- **Ordem tradicional:** regra → exemplo → exercício → (talvez) uso.
- **Ordem adotada:** input → percepção do padrão → generalização explícita curta → uso → recuperação espaçada.

Isso é **indução guiada** (guided discovery). O aluno vê `She's been working here for three years` seis vezes em contexto antes de ver a etiqueta "present perfect continuous".

**Vantagem:** a regra ancora em memória episódica já existente; retenção maior.
**Desvantagem:** adultos brasileiros escolarizados frequentemente *pedem* a regra logo — há resistência afetiva.
**Mitigação:** cada módulo tem um bloco **"Por que isso funciona assim"** — explicação curta (máx. 120 palavras), em português, sempre *depois* do input, sempre opcional-visível (colapsável). Atende à demanda por explicitação sem inverter a sequência.

### 1.4 Papel do português

O português é **ferramenta, não muleta**. Uso permitido e recomendado:

| Uso do PT | Permitido? | Justificativa |
|---|---|---|
| Instruções de navegação e explicações metodológicas | ✅ Sempre | Reduz carga extrínseca; o objetivo não é entender a instrução |
| Explicação gramatical curta (A1–B1) | ✅ | Adultos processam regra abstrata melhor na L1 |
| Explicação gramatical (B2–C1) | ⚠️ Migrar para inglês | Prepara para materiais monolíngues |
| Tradução de chunk na 1ª exposição | ✅ | L1 gloss acelera aquisição inicial de forma comprovada |
| Tradução como *resposta* em exercício de recuperação | ⚠️ Limitado a A1–A2 | Recuperação EN→significado é mais transferível que EN→PT |
| Tradução literal frase a frase de textos | ❌ Nunca | Cria dependência e reforça sintaxe do português |
| Alerta de falso cognato / interferência | ✅ Sempre | Ver categoria dedicada no Documento 3 |

---

## 2. Sequência ideal de aprendizagem

### 2.1 Macro-sequência: a espiral de cinco fases

O currículo **não é linear**. É uma **espiral**: cada tema retorna em nível superior com carga lexical maior e demanda produtiva maior.

```
A1 ── A2 ── B1 ── B2 ── C1
 │     │     │     │     │
 └─ mesmo tema "Restaurantes" reaparece:
    A1: pedir comida (chunks fixos)
    A2: reclamar de um pedido errado
    B1: descrever uma experiência gastronômica
    B2: discutir cultura alimentar e sustentabilidade
    C1: analisar uma crítica gastronômica com ironia e hedging
```

**Justificativa:** a espiral resolve o conflito entre *cobertura temática ampla* (motivação, relevância) e *aprofundamento linguístico* (progressão). Um currículo puramente temático estagna linguisticamente; um currículo puramente gramatical desmotiva.

### 2.2 Micro-sequência: o ciclo interno de cada módulo

A ordem dentro do módulo é fixa e justificada por carga cognitiva:

```
1. ATIVAÇÃO          → ativa conhecimento prévio, reduz carga na fase seguinte
2. INPUT RICO        → texto/áudio contextualizado (compreensão global primeiro)
3. NOTICING          → destaque dos chunks-alvo dentro do input já compreendido
4. DESEMPACOTAMENTO  → significado, pronúncia, padrão gramatical, nuance de uso
5. PRÁTICA CONTROLADA→ jogos e exercícios de reconhecimento → recuperação
6. PRODUÇÃO GUIADA   → construção de frases com os chunks, com andaime
7. PRODUÇÃO LIVRE    → tarefa comunicativa curta (escrita ou fala)
8. CONSOLIDAÇÃO      → shadowing + envio dos itens ao sistema de repetição espaçada
```

**Por que compreensão global antes de detalhe:** se o aluno tenta decodificar palavra a palavra sem ter o esquema geral do texto, a memória de trabalho satura e nada é retido. Primeiro *sobre o que é*, depois *como é dito*.

**Por que noticing depois do input e não antes:** apresentar a lista de vocabulário antes do texto transforma leitura em caça-palavras. O chunk precisa ser *encontrado* em contexto para ganhar traço episódico.

**Por que produção guiada antes de livre:** produção livre prematura gera fossilização — o aluno resolve o problema comunicativo com sua interlíngua defeituosa e a reforça.

### 2.3 Sequenciamento lexical: critério de frequência

A ordem de introdução do vocabulário segue **frequência de corpus**, não intuição do designer.

**Referência primária:** a *New General Service List* (NGSL) — 2.809 palavras que dão **~92% de cobertura** de textos gerais em inglês, 93% de *Harry Potter*, 94% de provas TOEIC e ~95% de séries como *Friends*. Sua distribuição por CEFR: 36% Basic User (A1–A2), 52,2% Independent User (B1–B2), 9% Proficient User (C1–C2).

**Listas complementares por trilha:**

| Lista | Uso na plataforma |
|---|---|
| NGSL (2.809 palavras) | Espinha dorsal A1→B1 |
| NAWL (New Academic Word List) | Trilha acadêmica B2→C1 |
| BSL (Business Service List) | Trilha negócios/trabalho B1→C1 |
| TSL (TOEIC Service List) | Trilha exames |
| PHaVE List (phrasal verbs) | Distribuída A2→C1 — sentidos mais frequentes primeiro |
| Academic Collocation List | Trilha acadêmica B2→C1 |

**Metas de tamanho de vocabulário receptivo por nível** (baseadas em Nation, 2006, e van Zeeland & Schmitt, 2012):

| Nível | Famílias de palavras (receptivo) | Cobertura esperada |
|---|---|---|
| A1 | 500–800 | ~75% de texto geral |
| A2 | 1.500 | ~85% |
| B1 | 2.500–3.000 | ~92% (limiar de escuta confortável, 95%) |
| B2 | 4.000–5.000 | ~96% |
| C1 | 7.000–8.000 | ~98% (limiar de leitura autônoma) |

**Nota metodológica importante:** o consenso de pesquisa é que 98% de cobertura é necessário para compreensão *autônoma* de texto escrito, o que exige 8.000–9.000 famílias de palavras; para fala, 6.000–7.000. Porém, van Zeeland & Schmitt (2012) mostram que **95% de cobertura basta para compreensão auditiva satisfatória**, alcançável com 2.000–3.000 famílias. **Consequência de design:** priorizamos listening cedo e agressivamente, porque o retorno por palavra aprendida é muito maior na escuta que na leitura nos níveis iniciais.

---

## 3. Organização de cada módulo (visão macro)

Detalhamento completo no **Documento 4**. Resumo estrutural:

- **Duração-alvo:** 12–20 minutos de sessão ativa.
- **Carga lexical:** 8–12 itens-alvo novos por módulo (chunks + collocations + palavras).
- **Justificativa do número:** a literatura sobre carga cognitiva e sobre aquisição incidental converge em 8–12 itens como teto para retenção com uma única sessão de estudo somada a revisões espaçadas. Acima de 15, a taxa de retenção por item cai bruscamente e o aluno percebe o módulo como "pesado".
- **Regra de reciclagem:** todo módulo contém **no mínimo 30% de itens já vistos** em módulos anteriores, embutidos no texto principal. Isso garante que o SRS não seja o único mecanismo de reencontro.

---

## 4. Critérios de progressão entre níveis

### 4.1 Filosofia: progressão por evidência, não por conclusão

Concluir os módulos **não** libera o próximo nível. O aluno progride quando demonstra **retenção durável e uso produtivo**. Isso protege contra o problema central das plataformas gamificadas: avanço rápido com retenção nula.

### 4.2 Os quatro portões (gates)

Para passar de um nível ao seguinte, todos os quatro devem estar satisfeitos:

| Portão | Métrica | Limiar | Justificativa |
|---|---|---|---|
| **1. Cobertura** | % de módulos obrigatórios do nível concluídos | ≥ 90% | Garante exposição ao escopo funcional do nível |
| **2. Retenção durável** | % de itens-alvo do nível com intervalo SRS ≥ 21 dias e acerto na última revisão | ≥ 80% | 21 dias é o ponto em que se pode falar em memória de longo prazo, não em memória de sessão |
| **3. Compreensão** | Teste de compreensão (leitura + escuta) com material *não visto*, calibrado no nível | ≥ 75% | Testa transferência, não memorização do material do curso |
| **4. Produção** | Tarefa produtiva (escrita curta + fala gravada) avaliada por rubrica | ≥ 70% na rubrica | Impede o aluno "receptivo-only" de avançar |

### 4.3 Rubrica de produção (aplicada nos portões)

Quatro dimensões, 0–5 cada:

1. **Realização da tarefa** — cumpriu o objetivo comunicativo?
2. **Riqueza lexical** — usou chunks/collocations do nível, ou parafraseou tudo com vocabulário A1?
3. **Precisão** — erros que comprometem o sentido pesam; erros cosméticos não.
4. **Fluência / naturalidade** — soa como inglês ou como português traduzido?

**Justificativa do peso baixo em "precisão":** exigir precisão alta cedo produz ansiedade e produção reduzida (o aluno escreve pouco para errar pouco). Priorizamos volume e naturalidade; a precisão emerge do feedback e da reciclagem.

### 4.4 Testes de nivelamento e diagnóstico

- **Entrada:** teste adaptativo curto (~15 min) — 3 seções: reconhecimento de vocabulário por frequência (estilo Vocabulary Size Test), compreensão auditiva graduada, e uma amostra de produção escrita. Resultado → nível de entrada + mapa de lacunas.
- **Recalibração:** a cada 4 semanas, um mini-diagnóstico ajusta a estimativa de nível e realoca a proporção de conteúdo de reforço.

### 4.5 Progressão interna dentro do nível (micro)

Dentro de um nível, os módulos têm **pré-requisitos declarados** (ver Documento 3 e 7). O aluno tem liberdade de escolher entre módulos desbloqueados — autonomia aumenta motivação — mas não pode pular pré-requisitos linguísticos.

---

## 5. Sistema de revisão e repetição espaçada

### 5.1 Escolha do algoritmo: FSRS

**Decisão: adotar FSRS (Free Spaced Repetition Scheduler), não SM-2.**

**Justificativa empírica:** avaliado sobre mais de 500 milhões de revisões reais do Anki, o FSRS exige aproximadamente **20–30% menos revisões que o SM-2 para o mesmo nível de retenção**, e prevê a recordação com mais precisão que o SM-2 em ~99,6% das coleções. O Anki o adotou como padrão a partir da versão 23.10 (nov/2023). Um benchmark independente de 2025 (LECTOR) posicionou o FSRS como segundo melhor entre sete algoritmos testados, atrás apenas de um método que exige inferência de LLM a cada revisão — inviável em custo.

| Critério | SM-2 | FSRS | Decisão |
|---|---|---|---|
| Precisão de previsão de recall | Baixa (curvas fixas) | Alta (modelo ajustado ao aluno) | FSRS |
| Volume de revisões p/ mesma retenção | Baseline | −20 a −30% | FSRS |
| Complexidade de implementação | Baixa | Média (existem implementações abertas) | Aceitável |
| Necessidade de dados históricos | Nenhuma | Melhora com o uso; funciona com parâmetros padrão desde o dia 1 | Aceitável |

**Parâmetro de retenção-alvo:** 0,90 nos níveis A1–A2 (o aluno iniciante precisa de sensação de domínio; esquecer desmotiva) e 0,85 em B1–C1 (mais eficiente; o aluno maduro tolera esforço de recuperação, que aliás fortalece a memória — *desirable difficulty*).

### 5.2 O que entra no SRS

**Não é tudo.** Sobrecarregar o SRS é o modo mais rápido de matar o hábito.

| Tipo de item | Entra no SRS? | Formato do card |
|---|---|---|
| Chunk-alvo | ✅ Sempre | Frase com lacuna (cloze) em contexto + áudio |
| Collocation-alvo | ✅ Sempre | Cloze do colocado (`make/do a decision`) |
| Palavra de alta frequência nova | ✅ | Cloze contextual, nunca palavra↔tradução isolada |
| Padrão gramatical | ✅ Como cloze de forma | `She ___ (work) here since 2019` |
| Pronúncia problemática | ⚠️ Só se for erro persistente do aluno | Áudio → repetir → autoavaliação |
| Fato cultural / explicação | ❌ | Fica no módulo, não no SRS |
| Texto inteiro | ❌ | Reciclado por reencontro, não por card |

**Princípio:** o card é sempre **contextual e produtivo** (cloze), nunca **reconhecimento passivo** (múltipla escolha PT↔EN). O testing effect é robusto — meta-análises reportam tamanhos de efeito de g = 0,50 a 0,61 para prática de recuperação — mas seu benefício depende do esforço de recuperação. Múltipla escolha fácil quase não produz efeito.

### 5.3 Arquitetura de revisão em três camadas

| Camada | Mecanismo | Frequência | Função |
|---|---|---|---|
| **1. Micro** | SRS (FSRS) — cards individuais | Diária, 5–10 min | Retenção de itens |
| **2. Meso** | Reencontro contextual — 30% de itens antigos embutidos em cada novo módulo | A cada módulo | Recontextualização; combate a "conhecimento de card" que não transfere |
| **3. Macro** | Módulo de revisão temática a cada 8–10 módulos; revisão de nível ao fim de cada nível | Semanal / mensal | Integração, interleaving, produção livre com material acumulado |

**Justificativa da camada 2:** o problema conhecido do SRS puro é o *context dependence* — o aluno reconhece o item no card mas não o reconhece em texto corrido nem o produz espontaneamente. A pesquisa sobre flashcards digitais mostra que o efeito de recuperação cresce com o número de rodadas, mas a transferência exige variação de contexto. Por isso o reencontro em texto novo é obrigatório, não opcional.

**Justificativa da camada 3 (interleaving):** revisar temas misturados (restaurante + viagem + trabalho) é menos confortável e mais eficaz que revisar em blocos. Kim & Webb (2022), em meta-análise de 48 experimentos com 3.411 aprendizes de L2, confirmam que prática espaçada supera prática massificada tanto para vocabulário quanto para gramática.

### 5.4 Regra anti-abandono

- Teto diário de revisões configurável (padrão: 40 cards).
- Se o aluno some por >7 dias, o backlog **não** é despejado de uma vez: entra em modo "recuperação suave", com no máximo 150% do teto diário até zerar.
- **Justificativa:** o backlog de 400 cards após duas semanas de férias é a causa nº 1 de abandono definitivo em sistemas SRS.

---

## 6. Integração das habilidades

### 6.1 Distribuição de tempo por nível

| Habilidade | A1 | A2 | B1 | B2 | C1 |
|---|---|---|---|---|---|
| Listening | 30% | 30% | 30% | 25% | 25% |
| Reading | 20% | 20% | 25% | 30% | 30% |
| Speaking (incl. shadowing) | 25% | 25% | 20% | 20% | 20% |
| Writing | 10% | 10% | 15% | 15% | 15% |
| Vocabulário/chunks (SRS + jogos) | 15% | 15% | 10% | 10% | 10% |

**Justificativa da fatia alta de listening desde A1:** é a habilidade mais frágil do aluno brasileiro típico, que costuma chegar com leitura razoável (cognatos ajudam) e escuta muito abaixo. Além disso, como visto em §2.3, o limiar de cobertura para escuta (95%) é atingível com 2.000–3.000 famílias — o retorno por palavra estudada é maior aqui.

### 6.2 O princípio da recirculação

**Todo item-alvo passa por, no mínimo, quatro modalidades antes de ser considerado "aprendido":**

```
OUVIR o chunk em contexto
   ↓
LER o chunk em outro contexto
   ↓
RECUPERAR o chunk (SRS / jogo)
   ↓
PRODUZIR o chunk (escrita ou fala)
```

Um item que só foi reconhecido nunca é marcado como dominado. Isso é rastreado no dado do item (ver Documento 7, campo `mastery_state`).

### 6.3 Speaking sem professor: a solução em três frentes

Este é o ponto mais difícil de uma plataforma assíncrona. Três mecanismos combinados:

1. **Shadowing** — repetição simultânea/imediata de áudio nativo. Trabalha prosódia, ritmo e automatização articulatória. É a única técnica de fala que funciona bem sem interlocutor. Detalhamento no Documento 4.
2. **Fala guiada com avaliação automática** — o aluno responde a prompts de áudio; reconhecimento de fala compara com alvo esperado e devolve feedback sobre pronúncia de fonemas críticos.
3. **Roleplay conversacional com IA** — cenários fechados (`check-in no hotel`, `daily standup`), com o interlocutor artificial restrito ao vocabulário do nível e instruído a fazer negociação de sentido (pedir esclarecimento, reformular) — implementando o mecanismo de interação de Long.

**Fonemas prioritários para o falante de português** (base para os alvos de pronúncia dos módulos):

| Alvo | Problema típico | Exemplo mínimo |
|---|---|---|
| /θ/ e /ð/ | Realizados como /t/, /f/, /d/ | *think / sink*, *they / day* |
| /ɪ/ vs /iː/ | Colapsados em /i/ | *ship / sheep*, *live / leave* |
| /æ/ vs /ɛ/ | Colapsados | *bad / bed*, *man / men* |
| /ʌ/ vs /ɔː/ | Confundidos | *cut / caught* |
| Epêntese de vogal | `hot-i-dog`, `Facebook-i` | *stop*, *speak*, *desk* |
| Nasalização de vogal final | *don't* → *dõt* | *don't, can't, won't* |
| -ed final /t/ /d/ /ɪd/ | Sempre /ɪd/ | *worked, played, wanted* |
| Sílaba tônica de cognatos | *cómfortable* → *comfórtable* | *comfortable, hotel, adult* |
| Ritmo acentual (stress-timing) | Ritmo silábico do PT | Frases inteiras — trabalhado em shadowing |

---

## 7. Gamificação: o que adotar e o que evitar

### 7.1 Evidência

Meta-análise recente sobre jogos móveis em aprendizagem de línguas indica efeito positivo e grande sobre aquisição de vocabulário (g = 1,251, p < 0,001). O efeito, porém, **depende do desenho**: jogos que exigem recuperação ativa funcionam; jogos que exigem apenas reconhecimento e clique produzem engajamento sem aprendizagem.

### 7.2 Regra de ouro

> **Toda mecânica de jogo deve ser um episódio de recuperação disfarçado.** Se a mecânica pode ser vencida sem recuperar linguagem da memória, ela não entra.

### 7.3 O que adotar

| Mecânica | Função | Justificativa |
|---|---|---|
| **Streak (dias consecutivos)** | Hábito | Consistência importa mais que duração da sessão para SRS |
| **XP com peso por dificuldade** | Direcionar esforço | Produção livre vale mais XP que múltipla escolha — orienta o aluno ao que é difícil e eficaz |
| **Barras de domínio por chunk/tema** | Feedback de progresso real | Substitui a métrica falsa de "lições concluídas" |
| **Desafios semanais** | Interleaving forçado | Mistura temas — combate a aprendizagem dependente de contexto |
| **Trilhas / mapa de temas** | Autonomia | Escolha aumenta motivação intrínseca (Self-Determination Theory) |
| **Metas ajustáveis pelo aluno** | Autonomia + realismo | Meta imposta gera abandono |

### 7.4 O que evitar (e por quê)

| Anti-padrão | Problema |
|---|---|
| **Vidas / corações que bloqueiam o estudo** | Pune o erro. O erro seguido de correção é o momento de maior aprendizagem |
| **Streak como punição catastrófica** | Perder 300 dias por uma viagem faz o aluno abandonar de vez. Usar "congelamento" e streak semanal |
| **Ranking global competitivo** | Motiva o top 5%, desmotiva o resto; incentiva farming de exercícios fáceis |
| **XP proporcional só ao volume** | Incentiva repetir o fácil |
| **Exercícios de tradução PT→EN frase a frase** | Ensina a traduzir, não a falar. Reforça sintaxe do português |
| **Múltipla escolha com distratores absurdos** | Recuperação de esforço zero → efeito de teste próximo de zero |

---

## 8. Papel da IA na plataforma (delimitação para a próxima etapa)

A IA deve ser **geradora de prática e avaliadora**, não fonte de verdade sobre a língua.

| Uso | Permitido | Observação |
|---|---|---|
| Gerar variações de exercício sobre chunks já curados | ✅ | Curadoria humana define o alvo |
| Atuar como interlocutor em roleplay de nível controlado | ✅ | Com restrição explícita de vocabulário |
| Avaliar produção escrita com rubrica | ✅ | Com rubrica fornecida, não julgamento livre |
| Gerar feedback corretivo focado em forma | ✅ | Limitar a 2–3 correções por produção |
| **Inventar chunks, collocations ou "expressões usadas por nativos"** | ❌ | Risco alto de gerar linguagem plausível mas não idiomática. Todo item lexical deve ser verificado contra corpus/dicionário de aprendizes |
| **Gerar fatos históricos/culturais** | ❌ | Deve vir de fonte citável |

---

## 9. Resumo das decisões desta entrega

1. **Metodologia:** síntese Lexical + Comprehensible Input + Task-Based + Focus on Form + ciência da memória, com pesos definidos (30/30/15/15/10).
2. **Unidade de conteúdo:** chunk/collocation com slot variável — nunca palavra isolada.
3. **Gramática:** contextualizada e indutiva, com explicação curta *posterior* e colapsável em português.
4. **Sequenciamento lexical:** por frequência de corpus (NGSL como espinha dorsal; NAWL/BSL/PHaVE nas trilhas).
5. **Currículo em espiral:** temas retornam em níveis superiores com carga maior.
6. **Progressão:** quatro portões — cobertura, retenção durável (SRS ≥21 dias), compreensão de material inédito, produção avaliada por rubrica.
7. **SRS:** FSRS, retenção-alvo 0,90 (A1–A2) e 0,85 (B1–C1); cards sempre cloze contextual com áudio; teto diário e recuperação suave de backlog.
8. **Revisão em 3 camadas:** SRS diário + 30% de reciclagem em cada módulo novo + módulo de revisão a cada 8–10.
9. **Habilidades:** listening com a maior fatia desde A1; todo item passa por ouvir → ler → recuperar → produzir antes de contar como dominado.
10. **Speaking:** shadowing + fala guiada com avaliação automática + roleplay com IA restrita ao nível.
11. **Gamificação:** toda mecânica é recuperação disfarçada; sem vidas, sem ranking global, sem tradução frase a frase.

---

## 10. Recomendações para a próxima etapa

- **Validar a lista de fonemas-alvo** com um fonoaudiólogo ou fonólogo de EFL antes de codificar os exercícios de pronúncia.
- **Licenciar ou construir** a base lexical: NGSL e derivadas são de uso livre para fins educacionais, mas a *English Vocabulary Profile* e a *Academic Collocation List* têm condições próprias — verificar antes de depender delas.
- **Definir o corpus de verificação** que será usado para validar todo chunk antes de entrar num módulo (proposta: COCA/BNC via interface pública + dicionários de aprendizes Oxford/Cambridge/Longman).
- Ir para o **Documento 2** (progressão A1→C1) e o **Documento 3** (mapa de temas), que operacionalizam esta arquitetura.

---

## Fontes consultadas

- [The New General Service List (NGSL) — coverage](https://www.newgeneralservicelist.com/coverage) e [New General Service List Project](https://www.newgeneralservicelist.com/)
- [Cambridge English — New General Service List: core vocabulary for EFL students & teachers](https://www.cambridge.org/elt/blog/2018/05/29/general-service-list/)
- [Nation, I.S.P. (2006) — How Large a Vocabulary is Needed For Reading and Listening?](https://www.lextutor.ca/cover/papers/nation_2006.pdf)
- [How much vocabulary is needed to use English? Replication of van Zeeland & Schmitt (2012), Nation (2006), Cobb (2007) — Language Teaching, Cambridge](https://www.cambridge.org/core/journals/language-teaching/article/how-much-vocabulary-is-needed-to-use-english-replication-of-van-zeeland-schmitt-2012-nation-2006-and-cobb-2007/1D217A56A2E0056E67802A6A8360FDDE)
- [Lexical Approach to Second Language Teaching — ERIC Digest ED455698](https://files.eric.ed.gov/fulltext/ED455698.pdf)
- [Cambridge — Learning language in chunks](https://www.cambridge.org/elt/blog/wp-content/uploads/2019/10/Learning-Language-in-Chunks.pdf)
- [A Critical Review of Krashen's Input Hypothesis](http://jehd.thebrpi.org/journals/jehd/Vol_4_No_4_December_2015/16.pdf)
- [Krashen — Comprehensible Output (System 26)](https://www.sdkrashen.com/content/articles/comprehensible_output.pdf)
- [What spaced repetition algorithm does Anki use? — Anki FAQs](https://faqs.ankiweb.net/what-spaced-repetition-algorithm)
- [Retrieval Practice for Language Learning: Meta-Analysis](https://blog.techtranslab.com/en/retrieval-practice-language-learning)
- [The Moderating Role of Learning Rounds: Retrieval Practice and Context Dependence in Digital Flashcard Vocabulary Learning (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12649105/)
- [Do mobile games improve language learning? A meta-analysis (CALL, 2025)](https://www.tandfonline.com/doi/full/10.1080/09588221.2025.2528786)
- [CEFR Companion Volume — Council of Europe](https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4)
