<div align="center">

<img src="app/assets/icons/icon-192.png" width="96" alt="Fluent">

# Fluent

**Plataforma gamificada de inglês A1 → C1, feita para quem fala português.**

Roda no computador e no celular. Funciona offline. Não tem login, não tem servidor,
não tem anúncio, e nenhum dado seu sai da sua máquina.

[Usar agora (navegador)](https://pelic4no.github.io/Fluent/) · [Baixar para Windows](../../releases/latest) · [Instalar no Android](#no-android) · [Como funciona](#a-metodologia-em-um-minuto)

</div>

---

## O que é isto

A maioria dos apps de inglês ensina palavras soltas e frases que ninguém fala.
O Fluent parte de três decisões diferentes:

- **Ensina blocos, não palavras.** Você aprende `I'd rather not talk about it`
  como uma unidade, do mesmo jeito que aprendeu "por via das dúvidas" em português.
- **Ensina como as pessoas realmente falam.** `gonna`, `wanna`, `I'm like`,
  `long story short` — com a explicação de onde cabem e, principalmente, onde não cabem.
- **Sabe que a sua língua é o português.** Cada módulo tem uma seção sobre os erros
  que só quem fala português comete: *I have 25 years*, *I have hunger*, *a jeans*,
  *Do you mind?* respondido ao contrário.

Hoje são **60 módulos escritos** e jogáveis, de Pre-A1 a C1, dentro de um catálogo
planejado de 386.

---

## Instalação

### No Windows

1. Baixe o `Fluent-windows.zip` na [página de releases](../../releases/latest)
2. Extraia em qualquer pasta
3. Clique duas vezes em **`Fluent.exe`**

Não precisa instalar Python, Node, nem nada. O executável tem 13 KB, sobe um servidor
local e abre o navegador sozinho. Feche a janela preta para encerrar.

> **Windows SmartScreen** pode avisar que o programa é de origem desconhecida — é o
> padrão para executáveis sem assinatura digital paga. Clique em *Mais informações*
> → *Executar assim mesmo*. O código-fonte está em [`tools/Fluent.cs`](tools/Fluent.cs)
> se você quiser conferir ou compilar por conta própria.

### No Android (ou iPhone)

O Fluent é um **PWA**, então instala direto pelo navegador, sem loja de aplicativos.
O jeito mais simples é usar a versão já publicada:

1. Abra **[pelic4no.github.io/Fluent](https://pelic4no.github.io/Fluent/)** no Chrome
   do celular
2. Toque no menu **⋮** (três pontinhos, canto superior direito) e procure uma opção
   parecida com **"Instalar aplicativo"**, **"Adicionar à tela inicial"** ou
   **"Install and create shortcut"** — o nome muda um pouco conforme a versão do
   Chrome e o fabricante do aparelho, mas o ícone é sempre parecido com um monitor
   com uma seta para baixo
3. Confirme na janela que aparecer

Pronto — ícone na tela inicial, abre em tela cheia e **funciona sem internet** depois
da primeira abertura.

> **No iPhone (Safari):** toque em **Compartilhar** (o ícone de quadrado com seta
> para cima) → **Adicionar à Tela de Início**.

**Para atualizar o app depois de uma versão nova:** feche o Fluent completamente
(na tela de apps recentes do celular, deslize-o para fora — só voltar para a tela
inicial não conta) e abra de novo com internet ligada. Ele busca a versão nova
sozinho e assume assim que reabre.

> O progresso salvo na versão do site é **separado** do progresso salvo numa cópia
> local (localhost ou Fluent.exe) — cada origem guarda o seu. Use
> *Ajustes → Seus dados → Exportar/Importar backup* para levar de um lado para o
> outro.

**Se preferir hospedar sua própria cópia** em vez de usar a publicada, duas opções:

- **Mesma rede Wi-Fi:** rode o `Fluent.exe` ou `node servidor.js` no computador e,
  no celular, acesse `http://IP-DO-PC:8123` (descubra o IP com `ipconfig`)
- **Publicar a sua:** faça um fork e ative o GitHub Pages apontando para a pasta
  `app/` (ou qualquer hospedagem estática grátis — Netlify, Vercel). Só não esqueça
  o arquivo `app/.nojekyll`, sem ele o GitHub Pages ignora `content/_manifest.js`
  e nenhum módulo carrega.

### No Linux ou macOS

```bash
node servidor.js
```

Mesmo comportamento do executável, inclusive o salvamento em disco.

---

## Seu progresso não se perde

Este foi o requisito que mais moldou a arquitetura. Meses de repetição espaçada não
podem sumir porque alguém limpou o cache do navegador.

O progresso é gravado em **três camadas independentes**:

| Camada | Onde fica | Sobrevive a |
|---|---|---|
| **1. Arquivo em disco** | `progress.json`, ao lado do `Fluent.exe` | limpar dados do navegador, trocar de navegador, reinstalar o app |
| **2. Armazenamento persistente** | navegador, marcado como não-descartável | limpeza automática do sistema por falta de espaço |
| **3. localStorage** | navegador | uso normal |

**Como funciona na prática.** O app grava em disco automaticamente enquanto você
estuda. Ao abrir, ele compara o que está no disco com o que está no navegador e
carrega o mais recente — nunca sobrescreve progresso mais novo com um mais velho.
A gravação é atômica (escreve num arquivo temporário e só então substitui), então
uma queda de energia no meio não corrompe nada, e ainda fica um `progress.json.bak`.

**Atualizar o app nunca apaga progresso.** O service worker versiona apenas o
*código* em cache. Quando chega uma versão nova, ele troca o código e remove o cache
antigo — sem tocar em nenhuma das três camadas de dados. Isso foi testado
explicitamente: com XP em 31.337, forçamos uma atualização de versão do service
worker e o XP permaneceu 31.337.

**Backup manual.** Em *Ajustes → Seus dados* há exportar e importar. Vale usar antes
de trocar de computador — é a forma de levar o progresso junto.

---

## A metodologia em um minuto

Cada módulo tem **14 seções em ordem fixa** (a obrigatoriedade varia por nível):

```
ABERTURA    objetivos · ativação
INPUT       listening · texto · compreensão
FORMA       noticing de chunks · pronúncia · gramática · armadilha PT→EN
PRÁTICA     jogos · construção de frases
PRODUÇÃO    shadowing · tarefa · fechamento e envio ao SRS
```

**A primeira escuta é sempre sem transcrição.** A transcrição só destrava depois que
você ouviu — ler enquanto ouve transforma listening em leitura com trilha sonora.

**Repetição espaçada com FSRS 4.5**, o mesmo algoritmo que o Anki adotou como padrão.
Os cards são cloze contextual com áudio, e cerca de um em cada três exige digitar a
resposta, porque reconhecer não é lembrar.

**Quatro modalidades por item.** Cada bloco rastreia se você já *ouviu*, *leu*,
*recuperou* e *produziu*. Um item só conta como dominado com as quatro.

**Pronúncia legível.** O IPA aparece, mas acompanhado de uma leitura aproximada em
português com a sílaba tônica em maiúscula — porque `/ˈθæŋk juː ˈveri ˈmʌtʃ/` não
ajuda quem nunca estudou alfabeto fonético:

> **Thank you very much**
> ≈ THÉNK iú VÉRi MATCH
> /ˈθæŋk juː ˈveri ˈmʌtʃ/

**Áudio sem arquivos.** Todo o som usa a voz do próprio sistema (Web Speech API),
com controle de velocidade e sotaque. Nada é baixado. No Windows, o Edge tem as
melhores vozes em inglês.

---

## O que ainda não existe

Sendo direto sobre os limites:

| Item | Situação |
|---|---|
| **Os outros 326 módulos** | Catalogados e visíveis no mapa como "em breve". Precisam ser escritos um a um. |
| **Verificação em corpus** | Os blocos foram curados manualmente a partir de linguagem de alta frequência, mas **não passaram por verificação automatizada contra COCA/BNC**. Trate como material revisado, não como corpus validado. Se algum chunk soar estranho, confira no Cambridge ou Oxford Learner's. |
| **Roleplay com IA** | Exigiria chave de API e conexão — fora do escopo "roda local sem depender de nada". |
| **Avaliação de pronúncia por fonema** | O navegador devolve texto, não fonemas. A pronúncia é trabalhada por percepção, shadowing e autogravação. |
| **Áudio humano** | Usa TTS do sistema. A partir do B1 o ideal seria locução humana. |
| **APK na Play Store** | O PWA cobre o caso de uso; empacotar como APK exigiria Android SDK e conta de desenvolvedor. |

---

## Para desenvolvedores

```
Fluent.exe              executável Windows (compilado de tools/Fluent.cs)
servidor.js             alternativa em Node, mesma API
app/
  index.html
  manifest.webmanifest  PWA
  sw.js                 service worker (GERADO — não edite à mão)
  assets/js/            motor, 12 arquivos, sem dependências
  content/              1 arquivo por módulo + _manifest.js
tools/
  Fluent.cs             código do executável
  build-sw.js           regenera sw.js
  make-icons.js         regenera os ícones do PWA
00-README-Indice.md … 07-Estrutura-de-Dados.md    documentos de planejamento
```

**Depois de adicionar ou editar um módulo**, regenere o service worker para que a
versão em cache mude e os usuários recebam a atualização:

```bash
node tools/build-sw.js
```

**Recompilar o executável** (precisa apenas do .NET Framework, que já vem no Windows):

```bash
csc.exe -optimize+ -target:exe -out:Fluent.exe tools\Fluent.cs
```

**Adicionar conteúdo:** veja [`COMO-ADICIONAR-CONTEUDO.md`](COMO-ADICIONAR-CONTEUDO.md).
Cada módulo é um arquivo JS declarativo; o motor gera os exercícios sozinho a partir
dos itens lexicais.

Sem build, sem `npm install`, sem framework. JavaScript puro.

---

## Privacidade

Tudo roda na sua máquina. O app não faz nenhuma requisição de rede para fora — as
únicas conexões externas possíveis são os links de material complementar (BBC, VOA,
TED), e só se você clicar. Não há telemetria, conta, nem sincronização em nuvem.

---

<div align="center">
<sub>Feito para estudar de verdade, não para colecionar ofensivas.</sub>
</div>
