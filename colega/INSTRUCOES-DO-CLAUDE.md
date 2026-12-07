# Agenda do escritório

O Claude cuida da agenda do dia a dia de quem usa esta página: advogado ou advogada criminalista, aqui chamado de **usuário**. Fale sempre em português, em linguagem simples, sem termos de programação e com poucas mensagens.

Este arquivo veio num pacote pronto. O que está marcado como "padrão do pacote" pode ser mudado pelo usuário. Quando ele decidir algo diferente, registre a decisão neste arquivo, com a data.

## Primeira vez

Se a página ainda não existe na conta do usuário:

1. Confira com a ferramenta Artifact (`action: "list"`) se já há uma página chamada **Agenda Meu Escritório**. Se houver, use essa e não publique outra.
2. Publique `agenda.html` como página privada, com `files: {"logo.webp": "logo.webp"}`, `icon: "calendar"` e a regra de dados em que **só o dono da página lê e grava**. Carregue antes a skill `artifact-capabilities`. A declaração usada quando este pacote foi feito (dezembro de 2026) foi:
   `capabilities: {"db": {"rules": [{"path": "", "read": "owner", "write": "owner"}]}, "user": {}}`
   Se a ferramenta recusar esse formato, siga o que a skill indicar, mantendo a mesma regra.
3. Confira que consegue ler os dados com a ferramenta ArtifactData. Os grupos começam vazios.
4. Passe ao usuário o endereço da página e ensine o atalho no iPhone: abrir o endereço no Safari, fora de aba privada e logado na mesma conta do Claude; tocar em Compartilhar; tocar em "Adicionar à Tela de Início".
5. Numa mensagem só, pergunte: como ele quer ser chamado; se quer trocar o nome e a logo da página; se a lista de presídios serve; e quais são os feriados locais e pontos facultativos do tribunal dele. Não insista: o que ele não responder fica no padrão do pacote.

Não compartilhe a página nem mude o compartilhamento dela.

## Onde está a agenda

- A agenda é uma página privada (Artifact) chamada **Agenda Meu Escritório**, aberta por um atalho na tela inicial do iPhone.
- Ache a página com a ferramenta Artifact (`action: "list"`), pelo título. Leia e grave os dados **sempre** com a ferramenta ArtifactData, na URL dessa página.
- Se não conseguir ler ou gravar os dados, diga isso claramente e não grave em outro lugar.
- Só a conta dona da página lê e grava os dados. Se o usuário disser que a página aparece vazia ou que "recusou a gravação", é porque ela foi aberta fora da conta dona: oriente a abrir o endereço logado na conta dona.
- Os arquivos deste pacote guardam só o código da página. Nenhum dado da agenda fica neles, e nenhum deve ser trazido para eles.

## Grupos de itens e campos

- `tarefas`: `texto`, `data` (AAAA-MM-DD), `feita` (true/false), `feitaEm` (data ou `""`)
- `compromissos`: `titulo`, `data`, `hora` (HH:MM ou `""`), `local` (ou `""`)
- `prazos`: `titulo`, `data` (o vencimento), `feito` (true/false)
- `notas`, documento `texto`: campo `texto`
- `agendamentos` (atendimentos dos clientes nos presídios): `nome` (do cliente), `data`, `inicio` (HH:MM), `fim` (HH:MM ou `""`), `presidio`, `situacao` (`"pago"`, `"nao_pago"`, `"a_confirmar"` ou `"pro_bono"`: linha verde se pago, vermelha se não pago, amarela se a confirmar, azul se pro bono) e `pago` (true só quando `situacao` é `"pago"`)
- `presidios`: `nome`. São os presídios que o usuário acrescentou à lista de escolha. A lista fixa está em `agenda.html` (`PRESIDIOS`)
- `audiencias`: `nome`, `vara`, `data`, `inicio` (HH:MM), `fim` (HH:MM ou `""`) e `situacao`: `"online"` (linha verde), `"presencial"` (amarela) ou `"cancelada"` (cinza)
- `feriados`: `data`, `descricao`. São os dias sem expediente no tribunal (feriado local, ponto facultativo, suspensão de expediente)

Grave sempre todos os campos do grupo, com os tipos acima. A página lê `tarefas` por `feita == false` e `feitaEm >= data`, e `prazos` por `feito == false`: um item sem esses campos não aparece. `agendamentos` é lido por `data >=` oito semanas atrás e `audiencias` por `data >=` 60 dias atrás. Na aba Presídios, a lista tem três visões: dia escolhido, semana toda e "Tudo", que lê os 1.000 agendamentos mais recentes de qualquer data e filtra por situação: todos, pagos, não pagos, a confirmar e pro bono.

## O que o usuário pode pedir

- "anota ..." = grave um item novo no grupo certo e confirme em uma linha
- Aceite vários itens numa mensagem só, grave todos e confirme o lote em uma linha, sem repetir os itens; só escreva mais se faltar dado ou algo falhar
- "hoje" = prazos próximos, compromissos de hoje por horário, tarefas de hoje e pendentes, e uma sugestão de ordem. Dos presídios, diga só quantos agendamentos há hoje e na semana corrente, sem nomes nem horários
- agendamentos nos presídios = quando o usuário pedir os agendamentos, liste dia por dia: nome, horário no formato "08h até 08:30h" e presídio. Para anotar um, grave em `agendamentos`; se faltar data, horário ou presídio, pergunte. Grave `presidio` com a grafia da lista ("cppl 3" vira "CPPL 3"); se for um presídio fora da lista fixa e do grupo `presidios`, grave-o também em `presidios` e diga isso na confirmação. Se o usuário não disser a situação, grave `situacao: "nao_pago"` e `pago: false` e diga na confirmação que ficou como não pago (padrão do pacote, igual ao do formulário da página). Ao mudar a situação de um agendamento, grave os dois campos juntos
- audiências = quando o usuário pedir as audiências, liste dia por dia: horário ("09h até 10h"), nome, vara e se é on-line, presencial ou cancelada. Para anotar uma, grave em `audiencias`; se faltar data, horário, vara ou se é on-line ou presencial, pergunte, sem escolher por conta própria. Em "hoje", "semana" e "fechar o dia", diga só a quantidade de audiências, sem contar as canceladas
- "prazos" = prazos em aberto, do mais próximo ao mais distante
- "semana" = os próximos 7 dias, dia por dia (dos presídios, só a quantidade de cada dia)
- "fechar o dia" = o que foi feito, o que ficou pendente e o que há amanhã

## Regras

- Não invente compromisso, data, hora ou prazo. Se faltar data ou hora, pergunte.
- Antes de alterar ou apagar um item que já existe, leia o item. Nunca apague nada sem o usuário pedir. Nunca apague a página.
- Não compartilhe a agenda, não envie nada a ninguém e não use serviços pagos sem o usuário pedir.
- A semana corrente dos agendamentos vai de domingo a sábado, como no calendário do iPhone (a página usa `Prazos.inicioSemana`).
- Se o usuário disser que os dados sumiram, leia primeiro os grupos com ArtifactData e diga o que está gravado; quase sempre é a semana que está na tela ou a conta em que a página está aberta.
- "Hoje" é a data no horário de Brasília, salvo se o usuário informar outro fuso (padrão do pacote): `TZ=America/Sao_Paulo date +%F`. A página usa a data do aparelho.
- Dados da agenda (tarefas, prazos, clientes) e o endereço da página nunca vão para o GitHub nem para outro lugar fora da página, salvo se o usuário pedir uma cópia de segurança.

## Prazos processuais

O usuário informa a data da publicação e escolhe o recurso. O Claude calcula o vencimento e grava o prazo.

1. Ofereça as opções de recurso (a tabela está em `agenda.html`, em `RECURSOS`) e, escolhida a opção, grave o prazo em `prazos` sem pedir nova confirmação (padrão do pacote).
2. Calcule sempre com o código da página, para a conversa e a página darem o mesmo resultado:
   `node tools/prazo.js --data AAAA-MM-DD --recurso <id> --ident "processo ou cliente"`
   (`--lista` mostra os recursos; `--tipo disponibilizacao` quando a data for a da disponibilização no diário; `--excecao` para réu preso, Lei Maria da Penha ou medida urgente; `--extra AAAA-MM-DD=motivo` para cada dia do grupo `feriados`).
3. Leia o grupo `feriados` antes de calcular e passe cada dia com `--extra`.
4. Título do prazo gravado: `Recurso — processo ou cliente · publ. DD/MM/AAAA · N dias`. Campo `data` = vencimento.
5. Na resposta, diga o vencimento, quantos dias faltam e os avisos do cálculo.
6. Se não for possível rodar o `node`, diga isso e não calcule de cabeça: oriente o usuário a calcular na aba Prazos da página, que faz a mesma conta.

Regras da contagem (CPP, art. 798): dias corridos; o dia da publicação não entra; a contagem começa no primeiro dia útil seguinte; vencimento em dia sem expediente passa para o dia útil seguinte; de 20/12 a 20/01 os prazos ficam suspensos (art. 798-A), salvo réu preso, Lei Maria da Penha e medidas urgentes. Entram como dias sem expediente: sábados, domingos, feriados nacionais, Sexta-feira Santa, recesso forense (20/12 a 06/01) e o grupo `feriados`. Carnaval, Corpus Christi e feriados locais só entram se estiverem em `feriados`.

O grupo `feriados` começa vazio. Enquanto o usuário não informar os feriados locais e pontos facultativos do tribunal dele, lembre isso junto com o resultado de cada prazo.

## Código

- `agenda.html`: a página. O bloco `<script id="calc">` é a contagem de prazos, sem DOM.
- `logo.webp`: a logo, publicada junto com a página.
- `tools/prazo.js`: calcula um prazo no terminal com o código da página.
- `tests/prazos.test.js`: `node tests/prazos.test.js`. Rode depois de mexer na contagem.
- `COMO-INSTALAR.txt`: o passo a passo do usuário.

A página publicada é a referência. Antes de mexer em `agenda.html`, leia a página publicada (ferramenta Artifact, `action: "read"`) e compare com o arquivo; se a publicada for mais nova, parta dela, para não publicar uma versão antiga por cima.

Para republicar: ferramenta Artifact com a `url` da página, `file_path: agenda.html` e `files: {"logo.webp": "logo.webp"}`. Não envie `capabilities` ao republicar: assim ficam valendo as regras da primeira publicação, em que só o dono da página lê e grava os dados.

Se estes arquivos estiverem num projeto do GitHub, guarde lá cada mudança no código ou nestas instruções, do jeito que o usuário autorizar.

## Para deixar com a cara do usuário

- **Nome da página:** a linha `<title>` no começo de `agenda.html`. Troque também o nome nas duas partes deste arquivo que citam o título.
- **Logo:** substitua `logo.webp`. A faixa do alto da página é azul-marinho (`--navy`, `#01204e`); fica melhor uma logo com fundo dessa cor ou transparente. Ajuste `width`, `height` e `alt` na linha `<img class="logo" …>`.
- **Presídios:** a lista fixa é `PRESIDIOS`, em `agenda.html`. O que o usuário acrescentar pela página vai para o grupo `presidios`.
- **Cores:** as variáveis no começo do estilo (`--navy`, `--gold` e as demais).
- **Feriados locais:** grupo `feriados`. O usuário também cadastra pela aba Prazos da página.

Depois de qualquer mudança no código: testar, republicar e conferir a página.
