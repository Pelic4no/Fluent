# Fluent — Plataforma Gamificada de Inglês A1→C1

Implementação dos sete documentos de planejamento desta pasta. Roda **100% local**, sem instalação, sem login, sem internet, sem conta em lugar nenhum. Seu progresso fica salvo no seu navegador.

---

## Como rodar

**Jeito recomendado — clique duas vezes em `INICIAR.bat`.**

Ele sobe um servidor local (usa o Python ou o Node que você já tem instalados), abre o navegador em `http://localhost:8123` e pronto. Uma janela preta fica aberta em segundo plano: é o servidor. Feche-a quando terminar de estudar.

**Jeito alternativo** — abra `app/index.html` direto no navegador (ou clique em `ABRIR-PLATAFORMA.html`). Funciona, mas alguns navegadores restringem o armazenamento local em arquivos abertos por `file://`, e aí o progresso pode não ser salvo. Se a plataforma reclamar disso em **Ajustes**, use o `INICIAR.bat`.

**Navegador:** Chrome ou Edge. O áudio e o reconhecimento de fala usam a Web Speech API, que funciona melhor neles. Firefox roda tudo menos o reconhecimento de fala.

---

## O áudio

Não há nenhum arquivo de áudio no projeto e nada é baixado. Todo o som — chunks, frases de exemplo, diálogos, ditados, shadowing — é gerado pela **voz nativa do seu sistema operacional**, com controle de velocidade (0,75× / 1× / 1,25×) e de sotaque.

Se não sair som nenhum, vá em **Ajustes → Áudio e voz**. Se a lista de vozes estiver vazia, instale vozes em inglês no Windows: *Configurações → Hora e Idioma → Voz → Adicionar vozes → English (United States)* e *English (United Kingdom)*. Depois recarregue a página.

A plataforma sempre tenta usar uma voz americana e uma britânica, porque o Documento 4 exige no mínimo duas variedades ao longo do curso.

---

## O que está implementado

### Estrutura
- **386 módulos catalogados** em 30 categorias, exatamente como no Documento 3, com nível, trilha (central/eletiva) e pré-requisito.
- **80 módulos escritos por extenso e jogáveis**, cobrindo Pre-A1 → C1 (lista no fim deste arquivo).
- **798 itens lexicais** e mais de 235 registros de interferência PT→EN no repositório.

### As 14 seções de cada módulo (Documento 4)
Cabeçalho e objetivos · Ativação · Listening principal · Texto principal · Compreensão · Noticing de chunks · Pronúncia · Gramática contextualizada · Armadilha PT→EN · Jogos · Construção de frases · Shadowing · Tarefa de produção · Fechamento e envio ao SRS.

A obrigatoriedade varia por nível conforme a tabela do Documento 4 §2. A primeira escuta é sempre sem transcrição — a transcrição só destrava depois que você ouviu.

### As mecânicas de jogo (Documento 5)
19 mecânicas implementadas e **geradas automaticamente a partir dos itens lexicais** do módulo, mais flashcards FSRS, shadowing, desafio intercalado e rodada relâmpago em telas próprias.

Associação · Colocações · Quiz · Jogo da memória (áudio↔texto) · Caça-palavras · Qual não pertence · Ordenar a frase · Palavra embaralhada · Completar com banco · Categorizar · Palavras cruzadas · Completar sem banco · Ditado · Listening quiz · Tradução de ideia · Caça ao erro · Dictogloss · Rodada relâmpago · Chunk sprint.

O motor monta 3–5 atividades por módulo obedecendo às 8 regras de composição do Documento 5 §6: progressão R1→R2→R3, pelo menos uma de recuperação livre, pelo menos uma auditiva, pelo menos uma produtiva, sem repetir mecânica no mesmo módulo e sem repetir a sequência entre módulos consecutivos.

**As sete mecânicas rejeitadas continuam rejeitadas.** Não há vidas, não há ranking global, não há tradução frase a frase, e o tipo de flashcard EN→PT de reconhecimento simplesmente não existe como opção no código.

### Repetição espaçada
**FSRS 4.5** implementado (o mesmo algoritmo que o Anki adotou como padrão), com retenção-alvo 0,90 em A1–A2 e 0,85 de B1 em diante, teto diário configurável e **modo de recuperação suave**: se você sumir e acumular backlog, o sistema libera no máximo 150% do teto por dia em vez de despejar tudo.

Os cards são sempre **cloze contextual com áudio**, e cerca de 1 em cada 3 exige digitar a resposta — a verificação objetiva que corrige o problema do "achei que sabia".

### As quatro modalidades
Cada item lexical rastreia se você já **ouviu**, **leu**, **recuperou** e **produziu** aquele chunk. Um item só conta como dominado com as quatro. Você vê isso item a item no fechamento de cada módulo e agregado em **Progresso**.

### Os quatro portões
A tela **Progresso** mede os quatro portões do Documento 1 §4.2 — cobertura, retenção durável (intervalo SRS ≥ 21 dias), compreensão e produção — e diz quando o nível pode ser considerado vencido.

### Gamificação
XP com peso por nível de recuperação (produção livre vale mais que múltipla escolha), níveis de aluno, streak com congelamento automático, missões diárias sorteadas, desafio semanal intercalado, 17 conquistas, calendário de estudos, previsão de carga de revisão para 14 dias, e uma tabela de **eficácia por mecânica** — que é o que permite, com o tempo, descobrir com dados quais jogos realmente ensinam.

### Trilha de Input
Tela dedicada a registrar o que você consome **fora** da plataforma, com XP por minuto e bônus para material acima do seu nível, mais a curadoria de fontes do Documento 6 (VOA, BBC, TED-Ed, News in Levels, ER Central, LibriVox, Youglish e outras). Isso existe porque a plataforma cobre 3–4% do input necessário até o C1 — medir só o que acontece dentro dela seria medir a coisa errada.

### Fechamento: "Quer mais?" e Shadowing
Todo módulo termina com duas listas de recomendação (Documento 4 §Seção 14 / Documento 6 §6): uma de **escuta** (VOA, BBC, TED, ou uma série específica ligada ao tema do módulo) e uma de **shadowing** (fonte de falante único, áudio limpo, transcrição exata — nunca séries, por causa de múltiplos falantes e ruído). Marcar "já consumi" registra o tempo direto na Trilha de Input.

---

## O que NÃO está implementado, e por quê

Sendo direto sobre os limites:

| Item | Situação |
|---|---|
| **Os outros 306 módulos** | Estão catalogados e visíveis no mapa, marcados como "em breve". O conteúdo precisa ser escrito um a um. |
| **Roleplay com IA (Doc 5 §C7)** | Exigiria uma chave de API e conexão. Fora do escopo "roda local sem depender de nada". |
| **Avaliação automática de pronúncia por fonema** | O reconhecimento de fala do navegador devolve texto, não fonemas. A pronúncia é trabalhada por percepção (pares mínimos), shadowing e autogravação. |
| **Áudio humano autêntico** | Usa TTS neural do sistema. O Documento 4 §7 recomenda TTS para A1–A2 e áudio humano a partir do B1 — a segunda metade fica pendente. |
| **Verificação em corpus item a item** | Os itens lexicais foram curados manualmente a partir de linguagem de alta frequência bem estabelecida, mas **não passaram por verificação automatizada contra COCA/BNC**, que o Documento 7 §4.5 exige para publicação. Trate-os como material de trabalho revisado, não como corpus validado. |

Esta última linha é a mais importante, e a advertência do Documento 0 continua valendo: linguagem plausível-mas-não-idiomática gerada em escala é invisível para quem está aprendendo. Se algum chunk te parecer estranho, confira no Cambridge ou no Oxford Learner's antes de incorporar.

---

## Seus dados

Tudo vive no `localStorage` do seu navegador. Nada trafega pela rede.

- **Exportar backup** e **Importar backup** em Ajustes → Seus dados. Faça isso de vez em quando: limpar os dados do navegador apaga o progresso.
- **Apagar tudo** também está lá, se você quiser recomeçar.

---

## Módulos escritos

| Nível | Código | Título | Categoria |
|---|---|---|---|
| Pre-A1 | DAY-P0-01 | Survival English: Your First 20 Phrases | Cotidiano |
| A1 | DAY-A1-01 | Introducing Yourself | Cotidiano |
| A1 | FOO-A1-02 | Ordering at a Café | Comida |
| A1 | TRV-A1-01 | At the Airport: Check-in and Security | Viagens |
| A1 | REL-A1-01 | Greetings and Goodbyes | Relacionamentos |
| A1 | FUN-A1-01 | Asking for Help and Repetition | ⭐ Funções |
| A1 | PTX-A1-01 | *I have 25 years*: Age, Hunger, Cold | ⭐ Interferência PT→EN |
| A1 | PRO-A1-03 | No Extra Vowels: *stop, speak, desk* | ⭐ Pronúncia |
| A1 | DAY-A1-05 | Days, Weeks and Making Plans | Cotidiano |
| A1 | TRV-A1-04 | Asking for Directions | Viagens |
| A2 | FUN-A2-03 | Making Requests and Complaints Politely | ⭐ Funções |
| A2 | FOO-A2-04 | Something's Wrong With My Order | Comida |
| A2 | EMO-A2-01 | Basic Feelings and Moods | Emoções |
| A2 | WRK-A2-01 | Jobs and Workplaces | Trabalho |
| A2 | REL-A2-01 | Small Talk: Starting and Ending Conversations | Relacionamentos |
| A2 | REL-A2-02 | Making and Refusing Invitations | Relacionamentos |
| A2 | REL-A2-03 | Apologizing and Making Excuses | Relacionamentos |
| A2 | FOO-A2-01 | At the Restaurant: Full Experience | Comida |
| A2 | HOM-A2-01 | Household Problems | Casa |
| A2 | TEC-A2-01 | Apps, Accounts and Passwords | Tecnologia |
| A2 | HEA-A2-01 | At the Doctor's: Describing Symptoms | Saúde |
| A1 | DAY-A1-02 | Numbers, Time and Dates | Cotidiano |
| A1 | DAY-A1-03 | My Daily Routine | Cotidiano |
| A1 | FOO-A1-01 | Food and Drink Basics | Comida |
| A1 | SHO-A1-01 | Prices and Paying | Compras |
| A1 | TRA-A1-02 | Taking a Taxi or Rideshare | Transporte |
| A1 | HEA-A1-01 | Parts of the Body and Basic Symptoms | Saúde |
| A1 | TRV-A1-03 | Hotel Check-in | Viagens |
| A1 | FUN-A1-03 | Yes / No / Maybe: Answering Naturally | ⭐ Funções |
| A1 | BOD-A1-01 | Clothes and Colors | Corpo e roupas |
| A2 | SHO-A2-01 | Returns, Exchanges and Refunds | Compras |
| A2 | SHO-A2-02 | Online Shopping and Delivery | Compras |
| A2 | TRV-A2-05 | Travel Problems: Delays, Lost Luggage | Viagens |
| A2 | TEC-A2-02 | Messaging, Emojis and Netiquette | Tecnologia |
| A2 | FUN-A2-04 | Agreeing and Disagreeing Softly | ⭐ Funções |
| A1 | FUN-A1-02 | Please, Thanks, Sorry: Politeness Basics | ⭐ Funções |
| A1 | PTX-A1-02 | The Missing Subject: *Is very good* | ⭐ Interferência PT→EN |
| A1 | PRO-A1-02 | /θ/ and /ð/: *think, this* | ⭐ Pronúncia |
| A1 | DAY-A1-04 | My Family | Cotidiano |
| A1 | FOO-A1-03 | Likes and Dislikes: Food | Comida |
| A1 | NAT-A1-02 | Weather and Seasons | Natureza e clima |
| A1 | PRO-A1-01 | The Sounds English Has and Portuguese Doesn't | ⭐ Pronúncia |
| A1 | PRO-A1-04 | Word Stress: Where the Beat Falls | ⭐ Pronúncia |
| A1 | PTX-A1-03 | False Friends Level 1: *pretend, push, actually* | ⭐ Interferência PT→EN |
| A1 | DAY-A1-06 | Talking About Your Weekend | Cotidiano |
| A1 | HOM-A1-01 | Rooms and Furniture | Casa |
| A1 | HOM-A1-02 | Where I Live: City, Street, Neighborhood | Casa |
| A1 | TRA-A1-01 | Public Transport Basics | Transporte |
| A1 | TRV-A1-02 | On the Plane | Viagens |
| A1 | REL-A1-02 | Friends and People in My Life | Relacionamentos |
| A1 | TEC-A1-01 | Devices and Basic Actions | Tecnologia |
| A2 | FUN-A2-01 | Starting, Keeping and Ending a Conversation | ⭐ Funções |
| A2 | FUN-A2-02 | Apologizing Properly | ⭐ Funções |
| A2 | PRO-A2-01 | /ɪ/ vs /iː/: *ship / sheep* | ⭐ Pronúncia |
| A2 | PRO-A2-02 | /æ/ vs /ɛ/: *bad / bed* | ⭐ Pronúncia |
| A2 | PRO-A2-03 | The -ed Ending: /t/ /d/ /ɪd/ | ⭐ Pronúncia |
| A2 | PRO-A2-04 | The -s Ending: /s/ /z/ /ɪz/ | ⭐ Pronúncia |
| A2 | PTX-A2-01 | Do / Make / Take / Get: The Four Traps | ⭐ Interferência PT→EN |
| A2 | PTX-A2-02 | Bored vs Boring: -ed / -ing Adjectives | ⭐ Interferência PT→EN |
| A2 | PTX-A2-03 | False Friends Level 2: *college, parents, library* | ⭐ Interferência PT→EN |
| A2 | DAY-A2-01 | Describing Your Week in Detail | Cotidiano |
| B1 | WRK-B1-02 | Job Interviews: Answering Common Questions | Trabalho |
| B1 | PTX-B1-01 | Present Perfect vs Past Simple | ⭐ Interferência PT→EN |
| B1 | WRK-B1-01 | Writing Professional Emails | Trabalho |
| B1 | PRO-B1-03 | Connected Speech: *gonna, wanna, gotta* | ⭐ Pronúncia |
| B1 | DAY-B1-04 | Complaining About Everyday Annoyances | Cotidiano |
| B1 | DAY-B1-03 | Telling Anecdotes | Cotidiano |
| B1 | REL-B1-03 | Giving Advice to a Friend | Relacionamentos |
| B2 | FUN-B2-03 | Hedging: Saying Things Cautiously | ⭐ Funções |
| C1 | FUN-C1-01 | Implicature: Saying Without Saying | ⭐ Funções |

As categorias marcadas com ⭐ são a espinha dorsal invisível do Documento 3: funções e pragmática (FUN), fonologia para brasileiros (PRO) e interferência do português (PTX). Foram priorizadas de propósito — são o que plataformas internacionais não conseguem fazer, porque não sabem qual é a sua língua materna.

---

## Sugestão de uso

1. Faça o teste de nível na primeira abertura (é só uma declaração; dá para mudar em Ajustes).
2. Um módulo por dia, no máximo dois. Cada um leva 12–20 minutos.
3. **A revisão diária vale mais que o módulo novo.** Se só houver tempo para uma coisa, faça a revisão.
4. Registre o input externo na Trilha de Input. É lá que está a maior parte do que vai te levar ao C1.
5. Quando chegar ao B1, procure um interlocutor humano — tutor, intercâmbio, comunidade. Nenhum app substitui isso, e a plataforma foi desenhada para te deixar preparado, não para te reter.

---

## Estrutura de arquivos

```
INICIAR.bat                    ← clique aqui
ABRIR-PLATAFORMA.html          ← atalho alternativo
servidor.js                    ← servidor de fallback (Node)
COMO-ADICIONAR-CONTEUDO.md     ← guia para escrever novos módulos
app/
  index.html
  assets/css/app.css
  assets/js/                   ← motor (11 arquivos, sem dependências)
  content/                     ← 1 arquivo por módulo + _manifest.js
00-README-Indice.md … 07-Estrutura-de-Dados.md   ← os documentos de planejamento
```

Nenhuma biblioteca externa, nenhum build, nenhum `npm install`. O motor inteiro é JavaScript puro.
