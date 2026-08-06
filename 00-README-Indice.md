# Plataforma Gamificada de Inglês A1→C1
## Primeira Missão — Pesquisa, Arquitetura Pedagógica e Planejamento

**Data:** 06/08/2026
**Etapa:** planejamento. Nenhum código, nenhuma interface, nenhum módulo individual escrito.
**Público-alvo do produto:** adultos brasileiros — uso cotidiano, viagem, trabalho, estudo e tecnologia.

---

## As sete entregas

| # | Documento | O que responde |
|---|---|---|
| 1 | [Arquitetura Pedagógica](01-Arquitetura-Pedagogica.md) | Qual metodologia, em que sequência, como revisar, como progredir, como integrar as habilidades |
| 2 | [Progressão A1→C1](02-Progressao-A1-C1.md) | O que o aluno faz em cada nível, quanto vocabulário, quais estruturas, quais situações, quais erros típicos |
| 3 | [Mapa de Temas e Módulos](03-Mapa-de-Temas-e-Modulos.md) | 30 categorias, 386 módulos especificados com nível, pré-requisito e justificativa |
| 4 | [Anatomia do Módulo](04-Anatomia-do-Modulo.md) | As 14 seções de cada módulo, sua finalidade e as regras de qualidade |
| 5 | [Catálogo de Jogos](05-Catalogo-de-Jogos.md) | 23 mecânicas admitidas, 7 rejeitadas, e quando usar cada uma |
| 6 | [Fontes Externas](06-Fontes-Externas.md) | De onde vem o input, o que pode ser embutido e o que só pode ser linkado |
| 7 | [Estrutura de Dados](07-Estrutura-de-Dados.md) | Os campos de cada entidade de conteúdo — especificação, não implementação |

**Ordem de leitura recomendada:** 1 → 2 → 3 → 4 → 5 → 6 → 7. Os documentos 4–7 pressupõem os três primeiros.

---

## As dez decisões que definem o produto

1. **Fluência é recuperação rápida de linguagem pré-fabricada, não aplicação rápida de regras.** Tudo decorre disso.

2. **A unidade de conteúdo é o chunk**, com slot variável explícito — nunca a palavra isolada, nunca a regra isolada.

3. **Síntese metodológica com pesos declarados:** Comprehensible Input (30%) + Lexical Approach (30%) + Task-Based (15%) + Focus on Form/Output (15%) + ciência da memória (10%). Input é necessário mas não suficiente — Swain e Long fecham a lacuna.

4. **Gramática indutiva, posterior ao input, com teto de 120 palavras** e em bloco colapsável.

5. **Progressão por evidência, não por conclusão.** Quatro portões: cobertura, retenção durável (SRS ≥21 dias), compreensão de material inédito, produção avaliada por rubrica.

6. **FSRS, não SM-2** — 20–30% menos revisões para a mesma retenção, validado sobre 500M+ revisões reais.

7. **Revisão em três camadas:** SRS diário + 30% de reciclagem em cada módulo novo + módulo de revisão intercalado a cada 8–10.

8. **Toda mecânica de jogo é um episódio de recuperação disfarçado.** Sem vidas, sem ranking global, sem tradução frase a frase.

9. **Três categorias não-temáticas são a espinha dorsal invisível:** funções e pragmática (FUN), fonologia para brasileiros (PRO) e interferência PT→EN (PTX). É o que plataformas internacionais não conseguem replicar.

10. **A plataforma cobre 3–4% do input necessário.** O produto é andaime, não fonte — e seu sucesso se mede pela capacidade de empurrar o aluno para input autônomo.

---

## Números do plano

| Item | Valor |
|---|---|
| Níveis cobertos | Pre-A1 (onboarding) → C1 |
| Categorias temáticas | 30 |
| Módulos especificados | 386 (≈400 após rebalanceamento) |
| Duração-alvo por módulo | 12–20 min |
| Itens-alvo por módulo | 8–12 |
| Horas de estudo ativo A1→C1 | 1.430–1.930 h |
| Vocabulário receptivo em C1 | 7.000–8.000 famílias de palavras |
| Chunks acumulados em C1 | ~2.000 |
| Registros `LEXICAL_ITEM` estimados | 6.000–9.000 |
| Registros `L1_INTERFERENCE` estimados | 300–600 |
| Mecânicas de jogo | 23 admitidas, 7 rejeitadas |
| Invariantes de dados declarados | 14 |

---

## Pendências conhecidas

Registradas honestamente, para não serem descobertas tarde:

| # | Pendência | Onde | Gravidade |
|---|---|---|---|
| 1 | **Desequilíbrio de nível no catálogo** — faltam ~20 módulos A1 e 7 de Pre-A1; sobram ~15 em B1 e ~15 em B2 | Doc 3 §2 | Média — afeta granularidade, não cobertura |
| 2 | **Licença da VOA precisa de auditoria item a item** antes de embutir qualquer conteúdo | Doc 6 §9 | **Alta — risco jurídico** |
| 3 | **Metas de vocabulário produtivo** (~60% do receptivo) são estimativa de trabalho, não dado calibrado | Doc 2 | Baixa |
| 4 | **Lista de fonemas-alvo** precisa de validação por fonólogo de EFL | Doc 1 §6.3 | Média |
| 5 | **Corpus de verificação de chunks** ainda não definido operacionalmente | Doc 1 §10 | **Alta — bloqueia produção** |
| 6 | **Ferramenta de análise de cobertura lexical** não existe; sem ela o checklist do Doc 4 é inaplicável | Doc 4 §7 | **Alta — bloqueia produção** |
| 7 | **Política de privacidade/LGPD** antes de coletar gravações de voz e perfis de erro | Doc 7 §14 | Alta |

---

## Roteiro sugerido para a próxima etapa

Em ordem de dependência — os três primeiros itens são pré-requisitos de todo o resto:

**Fase A — Infraestrutura de conteúdo (antes de escrever qualquer módulo)**

1. Definir o corpus de verificação (proposta: COCA/BNC + dicionários de aprendizes Oxford/Cambridge/Longman) e o processo de verificação de chunks.
2. Construir a ferramenta de análise de cobertura lexical (Lextutor ou equivalente próprio).
3. Construir a **matriz `L1_INTERFERENCE`** (300–600 registros). É o ativo mais lento de produzir, o mais difícil de copiar, e alimenta módulos, distratores e feedback simultaneamente.
4. Popular o repositório `LEXICAL_ITEM` a partir de NGSL / PHaVE / BSL, com verificação.
5. Implementar os validadores dos 14 invariantes do Doc 7 como ferramenta de curadoria.

**Fase B — Validação por protótipo**

6. Executar o rebalanceamento de nível do catálogo (Doc 3 §2).
7. Escrever **um módulo completo** — sugestão: `FOO-A2-04 · Something's Wrong With My Order` — preenchendo todos os campos do Doc 7.
8. Testá-lo com 5–10 alunos brasileiros reais antes de escalar.
9. Definir o pipeline de áudio: TTS neural para A1–A2, áudio humano/autêntico a partir de B1.

**Fase C — Escala**

10. Produzir os módulos Centrais de A1 e A2 (o "spine" mínimo).
11. Instrumentar desde o dia 1 a **métrica de retenção por mecânica de origem** (Doc 5 §7) — é o que permite podar o catálogo de jogos com base em dados reais, em vez de opinião.

---

## Como usar estes documentos com a IA de desenvolvimento

Sugestão de divisão para a próxima etapa:

| Para a IA de desenvolvimento | Para a curadoria pedagógica (humana ou assistida) |
|---|---|
| Documento 7 (estrutura de dados) | Documentos 1, 2, 4 (o que cada campo deve conter) |
| Documento 5 (mecânicas de jogo) | Documento 3 (o que escrever em cada módulo) |
| Documento 4 §5 (checklist como validador automático) | Documento 6 (curadoria de fontes) |

> **Advertência a repassar à IA de desenvolvimento:** ela **não deve gerar itens lexicais, chunks, collocations, "expressões que nativos usam" nem fatos históricos/culturais.** O invariante nº 1 do Documento 7 existe para tornar isso tecnicamente impossível: um módulo não pode ser publicado com itens não verificados. Linguagem plausível-mas-não-idiomática gerada em escala é o risco mais sério do projeto, porque é invisível para quem ainda está aprendendo.
