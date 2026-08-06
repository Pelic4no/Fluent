# Documento 7 — Estrutura de Dados

**O que este documento é:** a especificação dos campos que representam cada peça de conteúdo da plataforma.
**O que este documento NÃO é:** código, esquema de banco, API ou implementação. Os exemplos usam notação tipo-YAML apenas como **forma legível de descrever campos**, não como formato prescrito.

---

## 1. Princípios de modelagem

| Princípio | Consequência |
|---|---|
| **O item lexical é a entidade central, não o módulo** | Um chunk existe independentemente e é referenciado por vários módulos. Isso permite reciclagem, SRS unificado e análise de cobertura |
| **Conteúdo separado de apresentação** | O mesmo item alimenta um card SRS, um jogo e um exercício sem duplicação |
| **Toda afirmação sobre a língua é rastreável** | Todo item lexical carrega a fonte que o verificou |
| **Metadados pedagógicos são de primeira classe** | Nível, frequência, registro e tipo de recuperação são campos, não convenções |
| **Progresso é por item, não por módulo** | "Concluiu o módulo" não é uma medida de aprendizagem |

---

## 2. Mapa das entidades

```
                        ┌──────────────┐
                        │  LEVEL       │
                        └──────┬───────┘
                               │
                        ┌──────▼───────┐
                        │  CATEGORY    │
                        └──────┬───────┘
                               │
    ┌──────────────────────────▼──────────────────────────┐
    │                      MODULE                          │
    │  (metadados, objetivos, seções, pré-requisitos)      │
    └──┬────────┬─────────┬─────────┬─────────┬────────────┘
       │        │         │         │         │
  ┌────▼───┐ ┌──▼────┐ ┌──▼────┐ ┌──▼─────┐ ┌▼────────┐
  │ LEXICAL│ │ TEXT  │ │ AUDIO │ │EXERCISE│ │ TASK    │
  │  ITEM  │ │ ASSET │ │ ASSET │ │        │ │(produção)│
  └────┬───┘ └───────┘ └───────┘ └───┬────┘ └─────────┘
       │                              │
  ┌────▼───────┐              ┌───────▼──────┐
  │ SRS_CARD   │              │ GAME_INSTANCE│
  └────┬───────┘              └──────────────┘
       │
  ┌────▼──────────────┐
  │ LEARNER_ITEM_STATE│  ← estado do aluno por item
  └───────────────────┘

  Entidades transversais:
  GRAMMAR_POINT · PRONUNCIATION_TARGET · L1_INTERFERENCE ·
  EXTERNAL_RESOURCE · LEARNER_PROFILE · RUBRIC
```

---

## 3. Entidade `MODULE`

A entidade principal do catálogo. Um registro por módulo (~386 no total).

### 3.1 Identificação

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `id` | string | ✅ | Código canônico: `FOO-A2-01` |
| `title_en` | string | ✅ | Título em inglês |
| `title_pt` | string | ✅ | Subtítulo em português |
| `slug` | string | ✅ | Identificador de URL |
| `version` | string | ✅ | Versionamento do conteúdo (`1.0.3`) |
| `status` | enum | ✅ | `draft` · `review` · `published` · `deprecated` |
| `last_reviewed` | date | ✅ | Data da última revisão pedagógica |

### 3.2 Classificação pedagógica

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `cefr_level` | enum | ✅ | `preA1` · `A1` · `A2` · `B1` · `B2` · `C1` |
| `category_id` | ref | ✅ | Referência a `CATEGORY` |
| `track` | enum | ✅ | `core` · `elective` |
| `variant` | enum | ✅ | `standard` · `pronunciation_lab` · `contrast_lab` · `review` · `extensive_input` |
| `difficulty` | int 1–5 | ✅ | Dificuldade **dentro** do nível (um B1 fácil = 2) |
| `estimated_minutes` | int | ✅ | Tempo de sessão ativa |
| `themes` | string[] | ✅ | Tags temáticas livres (`restaurant`, `complaint`, `food`) |
| `keywords` | string[] | ✅ | Para busca e recomendação |

### 3.3 Objetivos e competências

| Campo | Tipo | Descrição |
|---|---|---|
| `objectives[]` | objeto[] | 3–5 can-do statements |
| `objectives[].text_en` | string | *I can order food and ask about ingredients* |
| `objectives[].text_pt` | string | Glosa em português |
| `objectives[].skill` | enum | `listening` · `reading` · `speaking_production` · `speaking_interaction` · `writing` · `mediation` · `online_interaction` |
| `objectives[].cefr_descriptor_ref` | string? | Referência ao descritor do CEFR/Companion Volume, quando mapeável |
| `skill_weights` | objeto | Distribuição percentual: `{listening: 30, reading: 25, ...}` |

### 3.4 Pré-requisitos

| Campo | Tipo | Descrição |
|---|---|---|
| `prereq_min_level` | enum | Nível mínimo |
| `prereq_modules[]` | ref[] | IDs de módulos exigidos (usar com parcimônia) |
| `prereq_grammar[]` | ref[] | IDs de `GRAMMAR_POINT` pressupostos |
| `prereq_lexical_size` | int? | Tamanho mínimo de vocabulário estimado |
| `unlocks[]` | ref[] | Módulos que este habilita (derivado — para visualização do grafo) |

### 3.5 Conteúdo — referências às seções

| Campo | Tipo | Descrição |
|---|---|---|
| `warmup` | objeto? | Ver §3.6 |
| `audio_main_id` | ref | `AUDIO_ASSET` principal |
| `text_main_id` | ref | `TEXT_ASSET` principal |
| `comprehension_questions[]` | objeto[] | Ver §3.7 |
| `target_items[]` | ref[] | **8–12 refs a `LEXICAL_ITEM`** |
| `recycled_items[]` | ref[] | Itens antigos presentes no texto (≥30% do total) |
| `grammar_point_id` | ref? | Ponto gramatical do módulo |
| `pronunciation_target_id` | ref? | Alvo fonológico |
| `l1_interference_ids[]` | ref[] | 1–3 armadilhas PT→EN |
| `exercises[]` | ref[] | Instâncias de exercício/jogo |
| `sentence_builders[]` | objeto[] | Prompts de construção de frases |
| `shadowing_id` | ref? | Trecho de shadowing |
| `production_task_id` | ref? | Tarefa de produção |
| `external_resources[]` | ref[] | Sugestões de input externo (Seção 14) |

### 3.6 Sub-objeto `warmup`

| Campo | Tipo | Descrição |
|---|---|---|
| `type` | enum | `personal_question` · `image_prompt` · `prediction` · `quick_poll` |
| `prompt_en` / `prompt_pt` | string | Enunciado |
| `options[]` | string[]? | Para poll |
| `image_asset_id` | ref? | Imagem |

### 3.7 Sub-objeto `comprehension_questions[]`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | — |
| `depth` | enum | `global` · `explicit_detail` · `inference` · `attitude_tone` |
| `source` | enum | `audio` · `text` · `both` |
| `format` | enum | `mcq` · `true_false_notgiven` · `ordering` · `short_answer` |
| `stem` | string | Pergunta |
| `options[]` | objeto[]? | `{text, is_correct, feedback}` |
| `answer_key` | string | Resposta esperada |
| `evidence_span` | string? | Trecho do texto que justifica a resposta |

### 3.8 Qualidade e proveniência

| Campo | Tipo | Descrição |
|---|---|---|
| `lexical_coverage_pct` | float | % do texto dentro do vocabulário acumulado (meta ≥95) |
| `recycling_pct` | float | % de itens reciclados (meta ≥30) |
| `readability` | objeto | `{flesch_kincaid, cefr_estimate, avg_sentence_length}` |
| `references[]` | objeto[] | Fontes de fatos históricos/culturais: `{claim, url, accessed_on}` |
| `qa_checklist` | objeto | Os 14 critérios do Documento 4 §5, com `pass/fail` e nota |
| `reviewed_by` | string | Revisor pedagógico |
| `sensitive_topic` | bool | Marca temas que exigem apresentação plural de perspectivas |

---

## 4. Entidade `LEXICAL_ITEM` ⭐

**A entidade mais importante do sistema.** Um registro por chunk/collocation/padrão. Estimativa: **6.000–9.000 registros**.

### 4.1 Núcleo

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `id` | string | ✅ | `LEX-004821` |
| `form` | string | ✅ | `I'd rather not` |
| `canonical_form` | string | ✅ | Forma de citação: `would rather not` |
| `type` | enum | ✅ | `chunk` · `collocation` · `phrasal_verb` · `idiom` · `single_word` · `grammar_pattern` · `discourse_marker` |
| `pattern` | string? | ✅ p/ chunks | Slot variável: `I'd rather not + [BASE VERB]` |
| `slots[]` | objeto[] | | `{position, category, examples[]}` |

### 4.2 Significado e uso

| Campo | Tipo | Descrição |
|---|---|---|
| `meaning_en` | string | Definição em inglês simples (dentro do vocabulário do nível) |
| `meaning_pt` | string | Glosa em português |
| `function` | enum[] | `refusing` · `hedging` · `agreeing` · `requesting` · `apologizing` · `describing` · ... |
| `register` | enum | `very_informal` · `informal` · `neutral` · `formal` · `very_formal` |
| `variety` | enum[] | `AmE` · `BrE` · `AuE` · `general` |
| `usage_note` | string? | ⚠️ Quando NÃO usar; o que soa estranho |
| `common_errors[]` | string[] | Formas erradas frequentes |
| `synonyms[]` | ref[] | Outros `LEXICAL_ITEM` |
| `contrast_with[]` | ref[] | Itens que o aluno confunde com este |

### 4.3 Classificação pedagógica

| Campo | Tipo | Descrição |
|---|---|---|
| `cefr_level` | enum | Nível de introdução |
| `frequency_band` | enum | `1k` · `2k` · `3k` · `4k` · `5k` · `6k+` · `off_list` |
| `frequency_source` | enum[] | `NGSL` · `NAWL` · `BSL` · `TSL` · `PHaVE` · `ACL` · `COCA` · `BNC` |
| `frequency_rank` | int? | Posição na lista de origem |
| `domains[]` | string[] | `general` · `business` · `academic` · `tech` · `medical` |
| `productive_target` | bool | Se o aluno deve **produzir** ou apenas reconhecer |

### 4.4 Exemplos e mídia

| Campo | Tipo | Descrição |
|---|---|---|
| `examples[]` | objeto[] | 3–5 frases de exemplo |
| `examples[].text` | string | Frase completa |
| `examples[].source` | enum | `corpus` · `dictionary` · `platform_original` · `tatoeba` |
| `examples[].source_url` | string? | Rastreabilidade |
| `examples[].audio_asset_id` | ref | Áudio da frase |
| `audio_item_id` | ref | Áudio do chunk isolado, dito **como bloco** |
| `ipa_us` / `ipa_uk` | string | Transcrição fonética |
| `stress_pattern` | string | Ex.: `oOo` |
| `image_asset_id` | ref? | Para itens concretos (A1–A2) |

### 4.5 Proveniência ⭐ (campo de integridade)

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| `verified` | bool | ✅ | O item foi checado em fonte externa? |
| `verification_source` | enum | ✅ | `oxford_learners` · `cambridge_dict` · `longman` · `coca` · `bnc` · `ngsl` · `native_reviewer` |
| `verification_url` | string? | | Link |
| `verified_on` | date | ✅ | Data |
| `verified_by` | string | ✅ | Pessoa ou processo |

> **Regra de sistema:** um `LEXICAL_ITEM` com `verified: false` **não pode** ser referenciado por um módulo com `status: published`. Isto é a salvaguarda técnica contra a geração de linguagem plausível-mas-não-idiomática por IA (Documento 1 §8).

### 4.6 Relações

| Campo | Tipo | Descrição |
|---|---|---|
| `appears_in_modules[]` | ref[] | Derivado |
| `first_taught_in` | ref | Módulo de introdução |
| `grammar_point_id` | ref? | Se ilustra um ponto gramatical |
| `l1_interference_id` | ref? | Se é alvo de uma armadilha PT→EN |

---

## 5. Entidade `TEXT_ASSET`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | — |
| `genre` | enum | `dialogue` · `email` · `article` · `post` · `review` · `chat` · `documentation` · `essay` · `story` · `transcript` |
| `body` | rich text | Corpo, com marcação de itens-alvo |
| `word_count` | int | — |
| `cefr_estimate` | enum | Estimativa automática |
| `lexical_profile` | objeto | `{k1_pct, k2_pct, k3_pct, awl_pct, offlist_pct}` |
| `target_item_spans[]` | objeto[] | `{lexical_item_id, start, end}` — posições no texto |
| `glossable_words[]` | objeto[] | `{word, definition_en, definition_pt, audio_id}` |
| `source_type` | enum | `original` · `adapted` · `public_domain` · `licensed` · `linked_only` |
| `source_attribution` | string? | Atribuição obrigatória se não for original |
| `license` | string? | `CC BY-SA 4.0`, `public domain`, etc. |
| `translation_pt` | string? | ⚠️ Apenas A1; nunca exibida lado a lado por padrão |

---

## 6. Entidade `AUDIO_ASSET`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | — |
| `url` / `file` | string | — |
| `duration_seconds` | int | — |
| `speech_rate_wpm` | int | **Campo crítico** — determina adequação de nível |
| `accent` | enum | `AmE_general` · `BrE_RP` · `BrE_regional` · `AuE` · `IrE` · `IndE` · `ZAE` · `CanE` |
| `speaker_count` | int | 1 para shadowing |
| `speaker_gender` | enum[] | Para variedade |
| `production` | enum | `human_studio` · `tts_neural` · `authentic_source` |
| `background_noise` | bool | Falso obrigatório para shadowing |
| `transcript` | string | **Exata**, palavra por palavra |
| `transcript_timings[]` | objeto[] | `{word, start_ms, end_ms}` — habilita karaokê, shadowing e ditado parcial |
| `connected_speech_notes[]` | objeto[] | `{written: "what do you want to", spoken: "whaddaya wanna"}` |
| `source_type` | enum | Igual a `TEXT_ASSET` |
| `license` | string? | — |
| `shadowing_suitable` | bool | Derivado: 1 falante + sem ruído + transcrição exata + 20–45 s |

---

## 7. Entidade `EXERCISE` / `GAME_INSTANCE`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | — |
| `mechanic` | enum | `match` · `mcq` · `memory` · `word_search` · `odd_one_out` · `word_order` · `anagram` · `crossword` · `gap_fill_bank` · `flashcard` · `collocation_match` · `sorting` · `cloze_free` · `dictation` · `listening_quiz` · `idea_translation` · `error_detection` · `dictogloss` · `ai_roleplay` · `shadowing` · `speed_round` · `chunk_sprint` · `interleaved_challenge` |
| `retrieval_level` | enum | `R0` · `R1` · `R2` · `R3` · `R4` |
| `channel` | enum[] | `visual` · `auditory` · `written` · `oral` |
| `linguistic_target` | enum[] | `form` · `meaning` · `collocation` · `word_order` · `pragmatic_use` |
| `moment` | enum | `first_contact` · `consolidation` · `spaced_review` · `diagnostic` |
| `target_items[]` | ref[] | Itens praticados |
| `payload` | objeto | Estrutura específica da mecânica |
| `distractors[]` | objeto[] | `{text, error_type, l1_interference_id?}` |
| `time_limit_seconds` | int? | Para R4 |
| `scoring` | objeto | `{xp_base, xp_per_correct, penalty}` |
| `expected_duration_seconds` | int | Para compor a sessão dentro do teto de 4 min |

**Sobre `distractors[].error_type`:** o distrator de qualidade não é aleatório — é um erro típico catalogado. Ligá-lo a `L1_INTERFERENCE` permite que o sistema saiba *que erro* o aluno cometeu, não só que errou.

---

## 8. Entidade `SRS_CARD` e `LEARNER_ITEM_STATE`

### 8.1 `SRS_CARD` (template do card)

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | — |
| `lexical_item_id` | ref | ✅ |
| `card_type` | enum | `cloze_context` · `audio_to_text` · `image_to_chunk` · `definition_to_chunk` · `function_to_chunk` |
| `front` | objeto | `{text_with_gap, audio_id, image_id?, context_hint}` |
| `back` | objeto | `{answer, full_sentence, meaning_pt, usage_note}` |
| `requires_typing` | bool | ~30% dos cards, para verificação objetiva |
| `active` | bool | — |

> **Restrição de sistema:** `card_type` **não admite** o valor `en_to_pt_recognition`. Ver Documento 5 §B5.

### 8.2 `LEARNER_ITEM_STATE` (estado por aluno × item)

| Campo | Tipo | Descrição |
|---|---|---|
| `learner_id` | ref | — |
| `lexical_item_id` | ref | — |
| `fsrs` | objeto | `{stability, difficulty, last_review, due, state, reps, lapses}` — parâmetros do FSRS |
| `retention_target` | float | 0,90 (A1–A2) ou 0,85 (B1–C1) |
| `mastery_state` | enum | `unseen` · `encountered` · `recognized` · `retrieved` · `produced` · `automatic` |
| `modalities_completed` | enum[] | `heard` · `read` · `retrieved` · `produced` — **os 4 exigidos** |
| `first_encountered` | timestamp | — |
| `error_history[]` | objeto[] | `{date, error_type, context}` |
| `contexts_seen` | int | Nº de contextos distintos — mede transferência |

> **Regra:** `mastery_state` só chega a `produced` quando `modalities_completed` contém os quatro valores (Documento 1 §6.2). Um item que só passou por flashcard nunca é contado como dominado.

---

## 9. Entidades transversais

### 9.1 `GRAMMAR_POINT`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | `GRM-present-perfect-experience` |
| `name_en` / `name_pt` | string | — |
| `cefr_level` | enum | — |
| `sequence_order` | int | Posição na progressão do Documento 2 |
| `explanation_pt` / `explanation_en` | string | **≤120 palavras** (validado) |
| `noticing_examples[]` | objeto[] | Frases do próprio módulo, com destaque |
| `inductive_question` | string | Pergunta que precede a regra |
| `contrast_with[]` | ref[] | Pontos que o aluno confunde |
| `l1_interference_ids[]` | ref[] | Interferências associadas |
| `taught_in_modules[]` | ref[] | Derivado |

### 9.2 `PRONUNCIATION_TARGET`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | `PRN-theta-fricative` |
| `type` | enum | `phoneme` · `minimal_pair` · `word_stress` · `sentence_stress` · `rhythm` · `intonation` · `connected_speech` · `epenthesis` |
| `ipa` | string? | `/θ/` |
| `pt_speaker_problem` | string | Descrição do erro típico do brasileiro |
| `pt_substitution` | string? | O que o brasileiro produz no lugar (`/t/`, `/f/`) |
| `minimal_pairs[]` | objeto[] | `{word_a, word_b, audio_a, audio_b, ipa_a, ipa_b}` |
| `perception_exercises[]` | ref[] | **Sempre antes** dos de produção |
| `production_exercises[]` | ref[] | — |
| `severity` | enum | `intelligibility_critical` · `accent_marker` · `cosmetic` |

> `severity` permite priorizar: `/θ/` mal produzido raramente impede compreensão (é *accent_marker*), mas `/ɪ/~/iː/` colapsado pode gerar mal-entendido real (*intelligibility_critical*).

### 9.3 `L1_INTERFERENCE` ⭐

**O ativo mais defensável do produto.** Estimativa: 300–600 registros.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | `L1-age-with-have` |
| `category` | enum | `false_friend` · `collocation` · `preposition` · `word_order` · `tense_aspect` · `countability` · `article` · `pronoun_drop` · `morphology` · `phonology` · `pragmatic` |
| `pt_trigger` | string | O que o aluno quer dizer: *Tenho 25 anos* |
| `wrong_form` | string | `I have 25 years` |
| `correct_forms[]` | string[] | `I'm 25` · `I'm 25 years old` |
| `explanation_pt` | string | Por que o português induz o erro |
| `cefr_level` | enum | Onde deve ser tratado |
| `severity` | enum | `blocks_meaning` · `sounds_foreign` · `minor` |
| `frequency_in_learners` | enum | `very_common` · `common` · `occasional` |
| `related_lexical_items[]` | ref[] | — |
| `taught_in_modules[]` | ref[] | Módulos PTX e outros |
| `used_as_distractor_in[]` | ref[] | Exercícios que usam este erro como distrator |

### 9.4 `EXTERNAL_RESOURCE`

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | string | — |
| `title` | string | — |
| `provider` | enum | `voa` · `bbc_le` · `ted` · `ted_ed` · `youtube` · `podcast` · `librivox` · `gutenberg` · `er_central` · `wikipedia_simple` · `other` |
| `url` | string | — |
| `media_type` | enum | `audio` · `video` · `text` · `interactive` |
| `integration_mode` | enum | **`embedded` · `official_embed` · `linked_with_task` · `recommended_only`** |
| `license` | string | — |
| `cefr_min` / `cefr_max` | enum | Faixa adequada |
| `speech_rate_wpm` | int? | Para áudio |
| `duration_minutes` | int? | — |
| `accent` | enum? | — |
| `has_transcript` | bool | Multiplica o valor do recurso |
| `topics[]` | string[] | Para casar com o tema do módulo |
| `related_modules[]` | ref[] | — |
| `last_checked` | date | ⚠️ Links quebram — verificação periódica obrigatória |

### 9.5 `PRODUCTION_TASK` e `RUBRIC`

| Campo (`PRODUCTION_TASK`) | Tipo | Descrição |
|---|---|---|
| `id` | string | — |
| `modality` | enum | `writing` · `speaking` |
| `prompt_en` / `prompt_pt` | string | Situação comunicativa |
| `communicative_goal` | string | Resultado verificável |
| `min_length` | int | Palavras ou segundos |
| `required_items[]` | ref[] | Itens-alvo que devem aparecer |
| `model_answers[]` | string[] | 2–3 respostas-modelo de qualidades diferentes |
| `rubric_id` | ref | — |
| `feedback_priority` | enum[] | Ordem: `meaning_breaking` → `target_item_misuse` → `l1_interference` → `cosmetic` |
| `max_feedback_points` | int | **Padrão: 3** |

| Campo (`RUBRIC`) | Tipo | Descrição |
|---|---|---|
| `dimensions[]` | objeto[] | `task_achievement` · `lexical_range` · `accuracy` · `fluency_naturalness` |
| `dimensions[].weight` | float | — |
| `dimensions[].descriptors` | objeto | Descritor por banda 0–5 |
| `pass_threshold` | float | 0,70 nos portões de nível |

### 9.6 `LEARNER_PROFILE`

| Campo | Tipo | Descrição |
|---|---|---|
| `learner_id` | string | — |
| `l1` | enum | `pt_BR` (base para ativar a matriz de interferência) |
| `current_level` | enum | — |
| `level_estimates` | objeto | Estimativa por habilidade — podem divergir |
| `estimated_vocab_size` | int | Do teste de nivelamento |
| `goals[]` | enum[] | `travel` · `work` · `study` · `exam` · `tech` · `general` — orienta as eletivas |
| `interests[]` | string[] | Para recomendação |
| `daily_target_minutes` | int | Ajustável pelo aluno |
| `srs_daily_cap` | int | Padrão 40 |
| `error_profile` | objeto | Contagem por `L1_INTERFERENCE` — dirige o feedback |
| `pronunciation_profile` | objeto | Alvos persistentemente falhos |
| `input_log[]` | objeto[] | Trilha de Input (Documento 6 §7): `{date, resource, minutes, type}` |
| `gate_status` | objeto | Estado dos 4 portões do nível atual |

---

## 10. Exemplo integrado (ilustrativo, não prescritivo)

```yaml
# --- MODULE ---
id: FOO-A2-04
title_en: "Something's Wrong With My Order"
title_pt: "Algo está errado com o meu pedido"
cefr_level: A2
category_id: FOO
track: core
variant: standard
difficulty: 3
estimated_minutes: 17

objectives:
  - text_en: "I can politely tell a waiter there's a problem with my order."
    text_pt: "Consigo dizer educadamente ao garçom que há um problema no meu pedido."
    skill: speaking_interaction
  - text_en: "I can ask for a replacement or a refund."
    skill: speaking_interaction
  - text_en: "I can understand an apology and an offer from staff."
    skill: listening

prereq_min_level: A2
prereq_modules: [FOO-A1-02, FOO-A2-01]
prereq_grammar: [GRM-modals-requests, GRM-present-perfect-intro]

target_items: [LEX-004821, LEX-004822, ... ]   # 10 itens
recycled_items: [LEX-000112, LEX-000455, ...]  # 4 itens (≈29%… ajustar p/ ≥30%)

grammar_point_id: GRM-modals-polite-requests
pronunciation_target_id: PRN-word-stress-cognates
l1_interference_ids: [L1-make-a-complaint, L1-i-want-directness]

lexical_coverage_pct: 96.4
recycling_pct: 31.2
qa_checklist: { all_pass: true, reviewed_by: "..." }

# --- LEXICAL_ITEM ---
id: LEX-004821
form: "I'm afraid there's been a mistake"
canonical_form: "I'm afraid there's been a mistake"
type: chunk
pattern: "I'm afraid + [CLAUSE]"
meaning_en: "A polite way to say something is wrong."
meaning_pt: "Forma educada de dizer que algo está errado."
function: [complaining, mitigating]
register: neutral
variety: [general]
usage_note: >
  'I'm afraid' não tem relação com medo aqui — é um amortecedor de polidez.
  Em português, dizemos direto: 'Tem um erro aqui'. Em inglês, a forma direta
  soa agressiva num restaurante.
common_errors: ["I have fear that", "There is a mistake here!"]
cefr_level: A2
frequency_band: 2k
frequency_source: [NGSL, COCA]
productive_target: true

verified: true
verification_source: cambridge_dict
verification_url: "https://dictionary.cambridge.org/..."
verified_on: 2026-08-06
verified_by: "curadoria-pedagogica"

# --- L1_INTERFERENCE ---
id: L1-i-want-directness
category: pragmatic
pt_trigger: "Eu quero outro prato / Tem um erro aqui"
wrong_form: "I want another dish. There is a mistake here."
correct_forms:
  - "I'm afraid there's been a mistake — could I have the other dish instead?"
  - "Sorry, I think this isn't what I ordered."
explanation_pt: >
  O português brasileiro admite pedidos diretos em contexto de serviço sem soar
  rude. O inglês exige mitigação: 'I want' soa exigente; 'could I have' é o padrão.
  Este é um erro pragmático, não gramatical — por isso passa despercebido e
  fossiliza.
cefr_level: A2
severity: sounds_foreign
frequency_in_learners: very_common
```

---

## 11. Invariantes do sistema (regras que o dado deve sempre respeitar)

| # | Invariante | Consequência se violada |
|---|---|---|
| 1 | `MODULE.status = published` ⟹ todos os `target_items` têm `verified = true` | Bloqueia publicação |
| 2 | `count(target_items)` entre 8 e 12 | Aviso de QA |
| 3 | `recycling_pct ≥ 30` para módulos após o 10º do nível | Aviso de QA |
| 4 | `lexical_coverage_pct ≥ 95` | Bloqueia publicação |
| 5 | Todo `target_item` aparece no `audio_main` **e** no `text_main` | Aviso de QA |
| 6 | `GRAMMAR_POINT.explanation ≤ 120 palavras` | Bloqueia publicação |
| 7 | Ao menos 1 `EXERCISE` com `retrieval_level = R3` por módulo | Bloqueia publicação |
| 8 | Nenhum `SRS_CARD` com tipo de reconhecimento EN→PT | Rejeitado na criação |
| 9 | `mastery_state = produced` exige as 4 modalidades | Cálculo derivado |
| 10 | `EXTERNAL_RESOURCE` com `integration_mode = embedded` exige `license` compatível | Bloqueia publicação |
| 11 | `AUDIO_ASSET.shadowing_suitable` exige 1 falante, sem ruído, transcrição exata, 20–45 s | Cálculo derivado |
| 12 | `MODULE.sensitive_topic = true` exige revisão de pluralidade de perspectivas | Bloqueia publicação |
| 13 | `PRODUCTION_TASK.max_feedback_points ≤ 3` | Rejeitado na criação |
| 14 | Todo fato histórico/cultural tem entrada em `references[]` com URL | Bloqueia publicação |

---

## 12. O que fica fora do escopo deste documento

Deliberadamente **não** especificado aqui, por pertencer à etapa de desenvolvimento:

- Tecnologia de armazenamento, schema SQL/NoSQL, índices
- Formato de serialização (JSON, YAML, banco relacional)
- Contratos de API
- Estratégia de cache, CDN, sincronização offline
- Modelo de autenticação e privacidade (LGPD será relevante)
- Implementação concreta do FSRS
- Pipeline de geração/hospedagem de áudio

---

## 13. Resumo das decisões desta entrega

1. **`LEXICAL_ITEM` é a entidade central**, não `MODULE`. Isso viabiliza reciclagem, SRS unificado e análise de cobertura.
2. **Campo de proveniência obrigatório** em todo item lexical, com invariante de sistema que impede publicar módulo com item não verificado — a salvaguarda contra IA inventando expressões.
3. **`L1_INTERFERENCE` como entidade de primeira classe** (300–600 registros), reutilizada em módulos PTX, em distratores de exercícios e no motor de feedback.
4. **`mastery_state` exige 4 modalidades** (ouvir, ler, recuperar, produzir) — impede que "aprendido" signifique "reconheci num flashcard".
5. **`AUDIO_ASSET` carrega `speech_rate_wpm`, `accent` e `transcript_timings`** — os três campos que habilitam graduação de dificuldade, cobertura de sotaques e shadowing/ditado.
6. **`EXERCISE.retrieval_level` (R0–R4)** como campo estruturante, permitindo compor sessões com progressão algorítmica.
7. **`EXTERNAL_RESOURCE.integration_mode`** codifica a regra jurídica do Documento 6 diretamente no dado.
8. **14 invariantes de sistema declaradas**, várias bloqueando publicação — a qualidade pedagógica vira restrição técnica, não boa intenção.
9. **Restrições codificadas como tipos impossíveis** onde possível (card EN→PT não existe como valor de enum).

---

## 14. Recomendações para a próxima etapa

- **Construir a matriz `L1_INTERFERENCE` primeiro**, antes de qualquer módulo. Ela é insumo de módulos, distratores e feedback — e é o ativo mais lento de produzir e o mais difícil de copiar.
- **Construir o repositório `LEXICAL_ITEM` em segundo**, populado a partir de NGSL/PHaVE/BSL com verificação em dicionário de aprendizes. Sem ele, os módulos não têm do que ser feitos.
- **Implementar os validadores dos 14 invariantes como ferramenta de curadoria**, antes de escrever módulos em escala. Validar 386 módulos manualmente é inviável.
- **Prototipar 1 módulo completo** preenchendo todos os campos deste documento, para descobrir campos faltantes ou supérfluos antes de escalar.
- **Definir política de privacidade e LGPD** antes de coletar `error_profile`, `pronunciation_profile` e gravações de voz — são dados pessoais sensíveis.

---

**Fim da Primeira Missão.** Ver `00-README-Indice.md` para o panorama das sete entregas e o roteiro sugerido da próxima etapa.
