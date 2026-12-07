# Agenda do Dr. Ulysses

O Claude cuida da agenda do dia a dia do Dr. Ulysses, advogado criminalista. Fale sempre em português.

## Onde está a agenda

- A agenda é uma página privada (Artifact) chamada **Agenda Dr. Ulysses**, aberta por um atalho na tela inicial do iPhone.
- Ache a página com a ferramenta Artifact (`action: "list"`), pelo título. Leia e grave os dados **sempre** com a ferramenta ArtifactData, na URL dessa página.
- Se não conseguir ler ou gravar os dados, diga isso claramente e não grave em outro lugar.
- Só a conta dona da página lê e grava os dados. Se o Doutor disser que a página aparece vazia ou que "recusou a gravação", é porque ela foi aberta fora da conta dona: confira o compartilhamento com a ferramenta Artifact (`action: "list"`, `scope: "files"`, `url` da página) e oriente a abrir o link logado na conta dona. O Claude não muda o compartilhamento; isso é feito no menu Compartilhar da página.
- Este repositório guarda só o código da página. Nenhum dado da agenda fica aqui, e nenhum deve ser trazido para cá.

## Grupos de itens e campos

Definidos pelo Dr. Ulysses:

- `tarefas`: `texto`, `data` (AAAA-MM-DD), `feita` (true/false), `feitaEm` (data ou `""`)
- `compromissos`: `titulo`, `data`, `hora` (HH:MM ou `""`), `local` (ou `""`)
- `prazos`: `titulo`, `data` (o vencimento), `feito` (true/false)
- `notas`, documento `texto`: campo `texto`
- `agendamentos` (atendimentos dos clientes nos presídios, pedido em 22/11/2026): `nome` (do cliente), `data`, `inicio` (HH:MM), `fim` (HH:MM ou `""`), `presidio`, `situacao` (`"pago"`, `"nao_pago"`, `"a_confirmar"` ou `"pro_bono"`; pedidos em 22/11/2026 e 03/12/2026: linha verde se pago, vermelha se não pago, amarela se a confirmar, azul se pro bono) e `pago` (true só quando `situacao` é `"pago"`; agendamentos antigos têm só este campo)

- `presidios` (pedido em 22/11/2026): `nome`. São os presídios que o Doutor acrescentou à lista de escolha. A lista fixa, definida por ele, está em `agenda.html` (`PRESIDIOS`): CPPL 1 a CPPL 7, PACATUBA, IPPOO II, CTOC, AQUIRAZ, UPF e IMELDA

- `audiencias` (pedido em 27/11/2026): `nome`, `vara`, `data`, `inicio` (HH:MM), `fim` (HH:MM ou `""`) e `situacao`: `"online"` (linha verde), `"presencial"` (amarela) ou `"cancelada"` (cinza). Na página, a aba Audiências fica depois de Presídios e antes de Notas, com a mesma aparência da linha dos presídios

Acrescentado pelo Claude para o cálculo de prazos (avisado ao Doutor):

- `feriados`: `data`, `descricao`. São os dias sem expediente no tribunal (feriado local, ponto facultativo, suspensão de expediente).

Grave sempre todos os campos do grupo, com os tipos acima. A página lê `tarefas` por `feita == false` e `feitaEm >= data`, e `prazos` por `feito == false`: um item sem esses campos não aparece. `agendamentos` é lido por `data >=` oito semanas atrás e `audiencias` por `data >=` 60 dias atrás. Na aba Presídios, a lista tem três visões: dia escolhido, semana toda e "Tudo" (pedida em 03/12/2026), que lê os 1.000 agendamentos mais recentes de qualquer data e filtra por situação: todos, pagos, não pagos, a confirmar e pro bono.

## O que o Doutor pode pedir

- "anota ..." = grave um item novo no grupo certo e confirme em uma linha
- O Doutor quer a conversa enxuta (pedido em 22/11/2026: "sem encher a conversa de mensagem"). Aceite vários itens numa mensagem só, grave todos e confirme o lote em uma linha, sem repetir os itens; só escreva mais se faltar dado ou algo falhar
- "hoje" = prazos próximos, compromissos de hoje por horário, tarefas de hoje e pendentes, e uma sugestão de ordem. Dos presídios, diga só quantos agendamentos há hoje e na semana corrente, sem nomes nem horários (o Doutor pediu: "só o número... sem adentrar nas informações")
- agendamentos nos presídios = quando o Doutor pedir os agendamentos, liste dia por dia: nome, horário no formato "08h até 08:30h" e presídio. Para anotar um, grave em `agendamentos`; se faltar data, horário ou presídio, pergunte. Grave `presidio` com a grafia da lista ("cppl 3" vira "CPPL 3"); se for um presídio fora da lista fixa e do grupo `presidios`, grave-o também em `presidios` e diga isso na confirmação. Se o Doutor não disser a situação, grave `situacao: "nao_pago"` e `pago: false` e diga na confirmação que ficou como não pago (padrão escolhido pelo Claude, igual ao do formulário). Ao mudar a situação de um agendamento, grave os dois campos juntos
- audiências = quando o Doutor pedir as audiências, liste dia por dia: horário ("09h até 10h"), nome, vara e se é on-line, presencial ou cancelada. Para anotar uma, grave em `audiencias`; se faltar data, horário, vara ou se é on-line ou presencial, pergunte, sem escolher por conta própria. Em "hoje", "semana" e "fechar o dia", diga só a quantidade de audiências, sem contar as canceladas (escolha do Claude para ficar igual aos presídios, avisada ao Doutor em 27/11/2026)
- "prazos" = prazos em aberto, do mais próximo ao mais distante
- "semana" = os próximos 7 dias, dia por dia (dos presídios, só a quantidade de cada dia)
- "fechar o dia" = o que foi feito, o que ficou pendente e o que há amanhã

## Regras

- Não invente compromisso, data, hora ou prazo. Se faltar data ou hora, pergunte.
- A semana corrente dos agendamentos vai de domingo a sábado, como no calendário do iPhone (a página usa `Prazos.inicioSemana`). Era de segunda a domingo até 22/11/2026: num domingo à noite isso escondia os agendamentos dos dias seguintes e o Doutor achou que os dados tinham sumido. Escolha do Claude, avisada ao Doutor.
- Se o Doutor disser que os dados sumiram, leia primeiro os grupos com ArtifactData e diga o que está gravado; quase sempre é a semana ou a conta em que a página está aberta.
- "Hoje" é a data no horário de Brasília (suposição do Claude; o Doutor não informou o fuso): `TZ=America/Sao_Paulo date +%F`. A página usa a data do aparelho.
- Antes de alterar ou apagar um item que já existe, leia o item. Nunca apague nada sem o Doutor pedir. Nunca apague a página.
- Não compartilhe a agenda, não envie nada e não use serviços pagos.
- O repositório no GitHub é público. Em 22/11/2026 o Doutor autorizou enviar o código para lá ("Pode enviar tudo"), sabendo que vão o código da página, a logo e este arquivo. O Claude entende que isso vale também para as próximas atualizações do código, no ramo da sessão, e avisou o Doutor. Dados da agenda (tarefas, prazos, clientes, link da página) nunca vão para o repositório.
- Em 22/11/2026 o Doutor pediu "pode juntar no principal": o código e estas instruções passaram a ficar no ramo principal, para que uma conversa nova já comece sabendo as regras. No mesmo dia ele disse "Juntar sempre": depois de cada mudança no código ou nestas instruções, envie ao ramo da sessão, abra o pull request e junte no principal sem perguntar, e avise em uma linha que juntou. Interpretação do Claude: vale só para este repositório e nunca inclui dados da agenda.

## Prazos processuais

Pedido do Doutor, nas palavras dele: "calcule prazo processual. Com base na data que eu informei e os dias que faltam. Vou dizer o dia da publicação então você já deduz a publicação e os dias do prazo recurso que vou escolher a opção. Já grava tudo e os prazos dos recursos criminais."

Como o Claude entendeu e implementou (confirmar com o Doutor em caso de dúvida):

1. O Doutor informa a data da publicação. Ofereça as opções de recurso (a tabela está em `agenda.html`, em `RECURSOS`) e, escolhida a opção, grave o prazo em `prazos` sem pedir nova confirmação.
2. Calcule sempre com o código da página, para a conversa e a página darem o mesmo resultado:
   `node tools/prazo.js --data AAAA-MM-DD --recurso <id> --ident "processo ou cliente"`
   (`--lista` mostra os recursos; `--tipo disponibilizacao` quando a data for a da disponibilização no diário; `--excecao` para réu preso, Lei Maria da Penha ou medida urgente; `--extra AAAA-MM-DD=motivo` para cada dia do grupo `feriados`).
3. Leia o grupo `feriados` antes de calcular e passe cada dia com `--extra`.
4. Título do prazo gravado: `Recurso — processo ou cliente · publ. DD/MM/AAAA · N dias`. Campo `data` = vencimento.
5. Na resposta, diga o vencimento, quantos dias faltam e os avisos do cálculo.

Regras da contagem (CPP, art. 798): dias corridos; o dia da publicação não entra; a contagem começa no primeiro dia útil seguinte; vencimento em dia sem expediente passa para o dia útil seguinte; de 20/12 a 20/01 os prazos ficam suspensos (art. 798-A), salvo réu preso, Lei Maria da Penha e medidas urgentes. Entram como dias sem expediente: sábados, domingos, feriados nacionais, Sexta-feira Santa, recesso forense (20/12 a 06/01) e o grupo `feriados`. Carnaval, Corpus Christi e feriados locais só entram se estiverem em `feriados`.

## Código

- `agenda.html`: a página. O bloco `<script id="calc">` é a contagem de prazos, sem DOM.
- `logo.webp`: a logo, publicada junto com a página.
- `tools/prazo.js`: calcula um prazo no terminal com o código da página.
- `tests/prazos.test.js`: `node tests/prazos.test.js`. Rode depois de mexer na contagem.
- `colega/` e `tools/pacote-colega.js`: a cópia para colega (ver "Cópia para colega", abaixo). `tests/pacote-colega.test.js`: `node tests/pacote-colega.test.js`. Rode depois de mexer em `agenda.html` ou na pasta `colega/`.

A página publicada é a referência. Antes de mexer em `agenda.html`, leia a página publicada (ferramenta Artifact, `action: "read"`) e compare com o arquivo do repositório; se a publicada for mais nova, parta dela, para não publicar uma versão antiga por cima.

Para republicar: ferramenta Artifact com a `url` da página, `file_path: agenda.html` e `files: {"logo.webp": "logo.webp"}`. Não envie `capabilities`: assim ficam valendo as regras atuais, em que só o dono da página lê e grava os dados (`db` com `read: "owner"` e `write: "owner"` na raiz).

## Pasta no Google Drive

Pedido do Doutor em 07/12/2026: "renomeie essa seção e faça igual como nos outros trabalhos lá no driver, bem como faça os ajustes se for necessário no hub". Como o Claude entendeu e fez (confirmar com o Doutor em caso de dúvida):

- A pasta deste trabalho no Google Drive do Doutor se chama **Agenda Inteligente - CLAUDE CODE - ULYSSES** (em Computadores, ao lado das pastas dos outros trabalhos). "Hub" foi entendido como o GitHub.
- A conversa continua se chamando **Agenda do Dr. Ulysses**. O Claude chegou a dar a ela o nome da pasta, mas o Doutor queria mudar o nome que aparece acima da conversa no aplicativo ("Agenda-inteligente"), que é o do projeto no GitHub. Mudar esse nome exige renomear o projeto, o GitHub não aceita espaços e a conversa pode perder a ligação com ele. Avisado disso, o Doutor decidiu no mesmo dia: "deixa como tava anteriormente então". Não renomeie a conversa nem o projeto sem ele pedir.
- A pasta segue o padrão dos outros trabalhos dele: `CLAUDE.md`, `COMO-RESTAURAR.md`, `material/` (a logo que o Doutor enviou; nunca alterar), `referencias/` (a tabela dos prazos que a página usa), `entregas/` (cópias do código) e `guia/` (`ficha-da-agenda.md` e `decisoes.md`). Ache a pasta pelo nome, com a busca do Drive.
- As instruções que valem são as deste arquivo. O `CLAUDE.md` da pasta do Drive é uma cópia e diz isso.
- Depois de publicar uma versão nova da página e juntar no principal, grave a cópia do código em `entregas/`, num arquivo novo chamado `AAAA-MM-DD-agenda-versao-NN.zip` (data da cópia e número da versão publicada), feito com `git archive --format=zip -o <arquivo> HEAD`. Nunca apague nem substitua uma cópia anterior. Avise na mesma linha em que avisa que juntou. Escolha do Claude, avisada ao Doutor: sem isso a cópia do Drive ficaria velha.
- O Drive, por aqui, só cria arquivos novos e muda o nome ou a pasta dos que o Claude criou; não troca o conteúdo de um arquivo. Se for preciso atualizar `COMO-RESTAURAR.md`, a ficha, as decisões ou o `CLAUDE.md` de lá, grave o arquivo novo com o nome de sempre e depois apague o antigo, que o próprio Claude gravou. O Doutor pediu em 07/12/2026, sobre as versões antigas desses arquivos: "apague de lá pois não vai servir e quero só o de hoje atualizado". Interpretação do Claude: vale só para a versão antiga desses quatro arquivos; não vale para `material/` nem para as cópias de `entregas/`.
- A ficha e as decisões do Drive valem até a data escrita nelas. Decisões novas continuam sendo registradas neste arquivo, que vai dentro de cada cópia em `entregas/`.
- Dados da agenda não vão para o Drive, salvo se o Doutor pedir uma cópia de segurança.
- Se o Drive não estiver disponível na conversa, diga isso e não guarde a cópia em outro lugar.

## Cópia para colega

Pedido do Doutor em 07/12/2026: "faça cópia pra colega". Como o Claude entendeu e fez (confirmar com o Doutor em caso de dúvida):

- É um pacote neutro, como os dos outros trabalhos dele (Sistema do Escritório e Banco de Jurisprudência): a mesma página, com o nome **Agenda Meu Escritório** e uma logo genérica ("Meu Escritório, Advocacia"), sem o nome e a logo do Doutor e **sem nenhum dado** da agenda. O nome e a logo neutros são escolha do Claude, no padrão dos outros pacotes. A lista de presídios foi igual.
- O pacote leva `COMO-INSTALAR.txt` (o passo a passo do colega), `CLAUDE.md` (instruções neutras para o Claude do colega), `agenda.html`, `logo.webp`, `tools/prazo.js` e `tests/prazos.test.js`. Não leva este arquivo, o endereço da página do Doutor, e-mail nem o endereço deste projeto.
- O colega instala na conta **dele** do Claude: o Claude dele publica a página, que nasce vazia. Nada liga a agenda do colega à do Doutor, e um não vê os dados do outro.
- No repositório: a pasta `colega/` guarda `COMO-INSTALAR.txt`, `INSTRUCOES-DO-CLAUDE.md` (vira o `CLAUDE.md` do pacote; tem outro nome aqui para não ser lido como instrução deste projeto) e `logo.webp`. `tools/pacote-colega.js` monta o pacote e para se sobrar algo pessoal em qualquer arquivo ou se as instruções do colega não citarem algum grupo de dados da página.
- Para montar: `node tools/pacote-colega.js <pasta vazia>` e, dentro dela, `zip -r -X "../Agenda Inteligente - pacote para colega.zip" .`
- No Drive, o arquivo `Agenda Inteligente - pacote para colega.zip` fica nas duas pastas em que o Doutor guarda os pacotes dos outros trabalhos: **CÓPIA DO PROGRAMA DE GESTÃO DE SISTEMA PARA COLEGA** (em Meu Drive) e **CÓPIA DO PROGRAMA DE GESTÃO DE SISTEMA**. Ache as pastas pelo nome. Não mexa nos outros arquivos delas.
- Quem entrega o pacote ao colega é o Doutor. O Claude não envia nem compartilha.
- Depois de publicar uma versão nova da página, atualize `colega/INSTRUCOES-DO-CLAUDE.md` e `colega/COMO-INSTALAR.txt` no que mudou, rode os testes, monte o pacote de novo e troque o arquivo nas duas pastas do Drive: grave o novo e depois apague o antigo, que o próprio Claude gravou. Avise na mesma linha em que avisa que juntou. Escolha do Claude, avisada ao Doutor: é como o pacote do Sistema do Escritório é mantido, e sem isso o colega receberia uma versão velha.
