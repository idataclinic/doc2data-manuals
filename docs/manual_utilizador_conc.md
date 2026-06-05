# Concursos

  ![Capa do Manual do Utilizador - Módulo Concursos Públicos](assets/conc/doc2data-conc-cover-v0.1.0-alpha.png)

## Índice

1. Introdução do Módulo

1. Objetivo Funcional

1. Fluxo Operacional

1. Funcionalidades

1. Exemplos Práticos

1. Visão Geral

1. Passo a Passo Detalhado

1. Campos e Formulários

1. Regras de Validação

1. Regras de Negócio

1. Processos Automáticos

1. Erros e Validações

1. Notificações

1. Boas Práticas

1. Cenários de Utilização

1. FAQ

1. Troubleshooting

## Índice de Figuras

| Figura | Descrição | Secção |
| --- | --- | --- |
| Figura 1 | Visão geral do fluxo operacional | 3 |
| Figura 2 | Visão geral do separador Documento | 6.1 |
| Figura 3 | Visão geral do separador Assistente de Extração | 6.2 |
| Figura 4 | Visão geral do separador Lotes | 6.3 |
| Figura 5 | Visão geral do separador Documento Primavera | 6.4 |
| Figura 6 | Início do processo de análise do concurso público | 7.1 |
| Figura 7 | Pré-visualização do documento analisado | 7.2 |
| Figura 8 | Tabela principal de itens extraídos | 7.3 |
| Figura 9 | Visão geral do Assistente de Extração | 7.4 |
| Figura 10 | Configuração avançada do Assistente de Extração | 7.4.1 |
| Figura 11 | Fontes documentais identificadas e opções disponíveis | 7.4.2 |
| Figura 12 | Estados dos campos e confirmação da extração | 7.4.3 |
| Figura 13 | Alternativas por campo no Assistente de Extração | 7.4.4 |
| Figura 14 | Consolidação da tabela final extraída | 7.4.5 |
| Figura 15 | Área principal de preparação dos lotes | 7.5 |
| Figura 16 | Cabeçalho e resumo do lote | 7.6.1 |
| Figura 17 | Editor da descrição completa | 7.6.3 |
| Figura 18 | Linhas da prescrição e validação das características | 7.6.4 |
| Figura 19 | Pesquisa e associação de artigos ERP | 7.6.5 |
| Figura 20 | Gravar lote e validação final | 7.6.7 |
| Figura 21 | Visão geral consolidada da Gestão do Lote | 7.6.8 |

## 1. Introdução do Módulo

O módulo **Concursos Públicos** do **Doc2Data** foi desenvolvido para transformar documentos de concurso em dados estruturados, revistos e preparados para utilização no sistema.

A partir de PDFs pesquisáveis ou documentos digitalizados, o módulo permite identificar automaticamente informação relevante, como lotes, subitens, designações, descrições, quantidades, preços unitários e valores totais.

Depois da extração, os dados são apresentados numa grelha de revisão, onde podem ser validados, corrigidos e completados antes de avançarem para a **Gestão de Lotes** e para a preparação do **Documento Primavera**.

O módulo combina extração automática, OCR, Assistente de Extração, revisão manual, validações de preços e integração com catálogo/histórico Primavera, garantindo maior controlo sobre a passagem do documento original para dados estruturados e utilizáveis.

## 2. Objetivo Funcional

O objetivo funcional do módulo é apoiar o utilizador em todo o processo de tratamento documental de concursos públicos, desde a análise inicial do PDF até à preparação dos dados para integração no Primavera.

O módulo permite:

- abrir e pré-visualizar documentos de concurso;

- analisar texto pesquisável e aplicar OCR quando necessário;

- identificar fontes, tabelas e blocos de informação relevantes;

- construir uma tabela final com os itens extraídos;

- validar campos obrigatórios e coerência entre quantidades, preços unitários e totais;

- rever e completar lotes com artigos, marcas, modelos e descrições;

- associar informação extraída a dados do catálogo/histórico Primavera;

- preparar os dados finais para geração do Documento Primavera.

## 3. Fluxo Operacional

O fluxo operacional do módulo **Concursos Públicos** apresenta, de forma resumida, o percurso dos dados desde o documento original até à geração do documento final no **Primavera**.

Nesta visão geral, o utilizador consegue perceber as principais fases do processo: análise do documento, extração dos dados, validação, gestão dos lotes e preparação final para integração no ERP.

  ![Fluxo Operacional do módulo Concursos Públicos](assets/conc/conc-flow-operational.png)

*Figura 1 — Visão geral do fluxo operacional do módulo Concursos Públicos.*

### Resumo do processo

```text
Documento
  → Lupa / análise
  → Assistente de Extração
  → Itens extraídos
  → Validação de campos e preços
  → Gestão de Lotes
  → Seleção de lotes completos
  → Documento Primavera
  → Gerar Primavera

```

## 4. Funcionalidades

O módulo reúne funcionalidades para analisar documentos, extrair informação estruturada, validar dados e preparar a integração final com o Primavera.

As principais capacidades estão organizadas por fase funcional do processo:

| Grupo funcional | Funcionalidades |
| --- | --- |
| Entrada documental | Lupa de análise, pré-visualização do PDF, OCR quando necessário. |
| Extração | Assistente de Extração, identificação de fontes, tabela-base, alternativas por campo e tabela final. |
| Revisão | Grelha editável, validação de campos obrigatórios, validação de quantidades, preços unitários e totais. |
| Preparação | Gestão de Lotes, associação de artigos, validação de características e seleção de lotes completos. |
| Integração | Preparação do Documento Primavera, geração, exportação para CSV/XLSX e apoio à revisão externa. |

## 5. Exemplos Práticos

### 5.1 Concurso com tabela simples

1. Abrir PDF pela lupa.

1. Confirmar grelha preenchida.

1. Rever lote, quantidade, preço unitário e total.

1. Clicar em `Ver correspondência`.

1. Completar lote.

1. Gerar Documento Primavera.

### 5.2 Concurso com preços inconsistentes

1. Abrir e analisar PDF.

1. Ao validar, o sistema deteta divergência.

1. Escolher manter preço unitário para recalcular total ou manter total para recalcular unitário.

1. Rever grelha final antes de gerar.

## 6. Visão Geral

Antes de entrar no passo a passo detalhado, este capítulo apresenta uma visão geral das principais áreas do módulo **Concursos Públicos**.

O objetivo é ajudar o utilizador a compreender a organização visual do sistema e a função de cada separador, facilitando a navegação e a interpretação do processo documental.

As secções seguintes mostram, de forma resumida, os ecrãs principais do módulo, começando pelo separador **Documento**, onde a informação extraída é visualizada e revista antes de avançar para a gestão dos lotes.

### 6.1 Separador Documento

O separador **Documento** é a área principal de trabalho após a análise inicial do ficheiro.

Neste espaço, o utilizador consegue visualizar o documento carregado, acompanhar o estado do processamento, consultar os itens extraídos e rever os campos principais antes de avançar para a **Gestão de Lotes**.

A organização do ecrã permite relacionar diretamente o conteúdo do PDF com a tabela estruturada resultante da extração, facilitando a validação da informação identificada.

  ![Visão geral do separador Documento](screenshots/conc/geral/conc-geral-01-separador-documento.png)

*Figura 2 — Visão geral do separador Documento após aplicação da tabela sugerida.*

Neste separador destacam-se:

- **Cabeçalho do documento**, com o nome do ficheiro e o estado atual do processamento;

- **Pré-visualização do PDF**, para consultar o conteúdo original;

- **Tabela de itens extraídos**, com os registos identificados pelo sistema;

- **Área de detalhe do item**, para rever lote, subitem, quantidades, preços, designação e descrição;

- **Ações rápidas**, como exportação e acesso à gestão de lotes.

**Nota:** Esta secção apresenta apenas a visão geral do separador. A utilização detalhada de cada área será explicada no capítulo seguinte.

### 6.2 Separador Assistente de Extração

O separador **Assistente de Extração** é uma área opcional de revisão avançada da extração automática.

Quando a extração inteligente identifica corretamente os dados do documento, o utilizador pode avançar diretamente para o separador **Lotes**, sem necessidade de intervir neste separador.

Este separador deve ser utilizado quando o utilizador pretende rever, corrigir ou ajustar a informação extraída automaticamente, por exemplo quando a tabela sugerida não corresponde totalmente ao documento original ou quando existem alternativas de origem para determinados campos.

  ![Visão geral do separador Assistente de Extração](screenshots/conc/geral/conc-geral-02-separador-assistente-extracao.png)

*Figura 3 — Visão geral do separador Assistente de Extração.*

Neste separador destacam-se:

- **Fontes encontradas**, com as possíveis origens de dados identificadas no documento;

- **Tabela-base sugerida**, onde o sistema apresenta os campos extraídos para validação;

- **Alternativas por campo**, usadas quando o utilizador pretende escolher outra origem para determinada informação;

- **Tabela final construída**, que consolida os dados revistos antes de os aplicar ao processo.

**Nota:** O Assistente de Extração não precisa de ser usado em todos os processos. Ele serve como apoio quando é necessário rever ou ajustar a extração automática antes de avançar para os lotes.

### 6.3 Separador Lotes

O separador **Lotes** é a área onde o utilizador revê os lotes extraídos do documento e prepara a informação antes da geração final no **Primavera**.

Neste espaço, é possível consultar a lista de lotes identificados, analisar o estado de cada lote, verificar preços e desvios, e abrir a janela de **Gestão do Lote** para completar a informação em detalhe.

A partir da gestão individual de cada lote, o utilizador pode rever designação, descrição, quantidade, preços, artigos associados, características reconhecidas e correspondências com o ERP.

  ![Visão geral do separador Lotes](screenshots/conc/geral/conc-geral-03-separador-lotes.png)

*Figura 4 — Visão geral do separador Lotes e da janela de Gestão do Lote.*

Neste separador destacam-se:

- **Lista principal de lotes extraídos**, com identificação, preço e desvio;

- **Estado do lote**, que ajuda a perceber se o lote está pronto, pendente ou incompleto;

- **Acesso à Gestão do Lote**, para revisão detalhada;

- **Janela de detalhe do lote**, com designação, descrição, artigos associados e características;

- **Preparação do documento**, através da seleção dos lotes válidos para a fase seguinte.

**Nota:** Esta secção apresenta apenas a visão geral do separador. A validação e edição detalhada dos lotes será explicada no capítulo de passo a passo.

### 6.4 Separador Documento Primavera

O separador **Documento Primavera** é a área final de preparação antes da geração do documento no ERP.

Neste separador, o utilizador pode rever as linhas consolidadas que serão enviadas para o **Primavera**, confirmar os dados documentais, validar a estrutura final e executar a geração do documento.

A informação apresentada nesta fase resulta dos lotes previamente revistos e selecionados. Por isso, apenas os dados preparados e validados devem chegar a este separador.

  ![Visão geral do separador Documento Primavera](screenshots/conc/geral/conc-geral-04-separador-documento-primavera.png)

*Figura 5 — Visão geral do separador Documento Primavera antes da geração no ERP.*

Neste separador destacam-se:

- **Dados do documento**, como série, tipo de documento e número;

- **Linhas gravadas**, com artigos, descrições, quantidades e preços;

- **Resumo/Log**, para acompanhar mensagens e resultado do processo;

- **Ações manuais**, como adicionar ou remover linhas finais quando necessário;

- **Botão Gerar Primavera**, usado para criar o documento final no ERP.

**Nota:** Esta área deve ser usada apenas depois da revisão dos lotes. A geração no Primavera depende de linhas válidas e de configuração documental correta.

## 7. Passo a Passo Detalhado

### 7.1 Iniciar análise do concurso

O processo começa com a seleção do ficheiro PDF através do botão de pesquisa/lupa.

Após o carregamento, o sistema apresenta o nome do documento e inicia automaticamente a análise inteligente, sugerindo a melhor fonte para extração estruturada.

  ![Início da análise do concurso](screenshots/conc/step/conc-step-01-start-analysis.png)

*Figura 6 — Início do processo de análise do concurso público através do Assistente de Extração.*

**Nota:** A qualidade da extração depende da estrutura do PDF. Documentos com tabelas bem definidas tendem a produzir resultados mais precisos.

### 7.2 Pré-visualização e interpretação do documento

Após o carregamento do PDF, o sistema apresenta a pré-visualização do documento analisado.

Esta área permite confirmar visualmente a estrutura original do concurso, consultar páginas do PDF e verificar se os lotes, tabelas, descrições e preços estão a ser interpretados de forma coerente.

  ![Pré-visualização do documento analisado](screenshots/conc/step/conc-step-02-document-preview.png)

*Figura 7 — Pré-visualização do documento analisado com deteção de estrutura, lotes, descrições e preços.*

**Nota:** A pré-visualização serve como referência visual para validar a origem dos dados antes de avançar para a revisão da tabela extraída.

### 7.3 Revisão da tabela de itens extraídos

Após a análise automática, o sistema apresenta a tabela principal com os itens identificados no documento.

Esta grelha permite rever a informação extraída, confirmar os campos principais e corrigir eventuais valores antes de avançar para a **Gestão de Lotes**.

Ao selecionar uma linha, o utilizador pode consultar e ajustar os detalhes do item, incluindo lote, subitem, designação, descrição, quantidade, preço unitário e total.

  ![Tabela principal de itens extraídos](screenshots/conc/step/conc-step-03-extracted-items-grid.png)

*Figura 8 — Tabela principal de itens extraídos e área de revisão do item selecionado.*

**Nota:** A revisão nesta etapa ajuda a garantir que os dados extraídos estão coerentes antes da preparação dos lotes.

### 7.4 Assistente de Extração

O **Assistente de Extração** é uma área opcional de revisão avançada, utilizada quando o utilizador precisa de verificar, corrigir ou reconstruir a extração automática.

Quando a tabela extraída está correta, o processo pode avançar diretamente para os **Lotes**. Quando existem dúvidas sobre a origem dos dados, campos incompletos, múltiplas fontes ou necessidade de confirmação manual, o Assistente permite controlar melhor a construção da tabela final.

Neste separador, o utilizador pode rever fontes documentais, confirmar campos, consultar alternativas e consolidar a informação antes de a aplicar ao processo principal.

  ![Visão geral do Assistente de Extração](screenshots/conc/step/conc-step-13-4-extraction-assistant-overview.png)

*Figura 9 — Visão geral do Assistente de Extração para revisão avançada da extração.*

**Nota:** As próximas secções apresentam os principais componentes do Assistente de Extração de forma visual e resumida.

#### 7.4.1 Configuração inicial da extração

Após a análise automática, o utilizador pode aceder ao **Assistente de Extração** para rever ou refinar a estrutura documental sugerida pelo sistema.

Esta etapa é opcional: quando a extração automática já está correta, o utilizador pode avançar diretamente para os lotes. Quando for necessário ajustar a origem dos dados, reconstruir a tabela ou aplicar um perfil específico, o Assistente permite controlar melhor a extração.

  ![Configuração inicial da extração no Assistente](screenshots/conc/step/conc-step-13-4-1-extraction-profile-workflow.png)

*Figura 10 — Configuração inicial da extração no Assistente.*

**Nota:** Os perfis de extração ajudam a reutilizar configurações em documentos com estruturas semelhantes.

#### 7.4.2 Fontes encontradas

O painel **Fontes encontradas e disponíveis** apresenta as origens de dados identificadas automaticamente no documento.

Cada fonte pode corresponder a uma tabela, anexo, bloco textual ou resultado de OCR. O utilizador pode comparar as opções disponíveis e escolher a origem mais adequada para construir ou rever a tabela-base.

  ![Fontes documentais identificadas no Assistente de Extração](screenshots/conc/step/conc-step-13-4-2-detected-sources.png)

*Figura 11 — Fontes documentais identificadas e opções disponíveis para extração.*

**Nota:** A percentagem de confiança ajuda a orientar a escolha, mas a decisão final deve considerar também a correspondência visual com o documento original.

#### 7.4.3 Estados dos campos e confirmação da extração

Nesta etapa, o Assistente de Extração apresenta os campos da tabela-base com o respetivo estado de validação.

Por defeito, os campos sugeridos pelo sistema surgem com o estado **Sugerido**. Quando o utilizador utiliza a opção de **confirmação em massa**, os campos passam automaticamente para o estado **Confirmado**, ficando prontos para integração na tabela final.

A qualquer momento, o utilizador pode também alterar individualmente o estado de cada campo, conforme a necessidade da revisão.

  ![Estados dos campos e confirmação em massa](screenshots/conc/step/conc-step-13-4-3-field-status-and-bulk-confirmation.png)

*Figura 12 — Estados dos campos e confirmação em massa no Assistente de Extração.*

**Nota:** Os estados ajudam a identificar a origem, o nível de validação e a qualidade da informação antes da construção da tabela final.

#### 7.4.4 Alternativas por campo

O painel **Alternativas por campo** apresenta diferentes origens documentais que podem ser utilizadas para preencher o campo atualmente selecionado.

Quando o sistema identifica várias possibilidades para a mesma informação, o utilizador pode comparar as alternativas sugeridas e escolher a mais adequada para a tabela-base.

  ![Alternativas por campo no Assistente de Extração](screenshots/conc/step/conc-step-13-4-4-field-alternatives.png)

*Figura 13 — Alternativas disponíveis para preenchimento de um campo específico.*

**Nota:** Esta funcionalidade é útil quando existem várias fontes com informação semelhante ou complementar e é necessário escolher a opção mais fiável.

#### 7.4.5 Consolidação da tabela final extraída

Após a validação das fontes documentais, confirmação dos campos e revisão manual da extração, o sistema consolida automaticamente os dados na tabela final estruturada.

Esta tabela representa o resultado final do processo de interpretação documental realizado pelo Assistente de Extração.

Todas as alterações efetuadas nas etapas anteriores passam a ser refletidas automaticamente na tabela consolidada, incluindo:
- substituições de campos;
- alterações manuais;
- confirmações de valores;
- validações OCR;
- seleção de fontes alternativas;
- correções documentais.

Cada linha da tabela final mantém:
- a origem da informação;
- o estado de validação;
- a referência da fonte utilizada;
- os valores finais aprovados para integração.

O sistema apresenta também o estado individual de cada registo, permitindo identificar rapidamente:
- linhas totalmente válidas;
- campos pendentes;
- inconsistências documentais;
- substituições por fontes alternativas;
- dados incompletos;
- alterações manuais realizadas pelo utilizador.

Após consolidação, a informação é automaticamente aplicada novamente à grelha principal de itens extraídos do processo documental.

A tabela principal passa então a refletir todas as alterações efetuadas no Assistente de Extração, mantendo os dados organizados e preparados para:
- gestão de lotes;
- revisão financeira;
- correspondência ERP;
- preparação documental final;
- geração do documento Primavera.

Esta etapa garante que toda a validação manual realizada no Assistente de Extração fica integrada no fluxo principal do processo documental.

  ![Consolidação da tabela final extraída](screenshots/conc/step/conc-step-13-4-5-final-consolidated-table.png)

**Figura 14 — Consolidação da tabela final após revisão e validação no Assistente de Extração.**

### 7.5 Preparação dos lotes

Após a extração dos dados, o sistema apresenta a lista principal de lotes identificados para revisão e preparação documental.

Esta área permite acompanhar o estado dos lotes, verificar preços e desvios, guardar o progresso do trabalho e avançar para a preparação do documento final quando os lotes estiverem completos.

  ![Preparação dos lotes e continuidade do trabalho](screenshots/conc/step/conc-step-04-lot-preparation-overview.png)

*Figura 15 — Área principal de preparação dos lotes antes da geração do documento final.*

**Nota:** Esta etapa funciona como ponto de transição entre a extração dos dados e a preparação final para o Primavera.

### 7.6 Gestão do lote e validação documental

A Gestão do Lote é o fluxo operacional onde o utilizador transforma os dados extraídos do concurso em informação validada, associada a artigos ERP e pronta para Documento Primavera.

O processo começa quando o utilizador abre um lote a partir da grelha principal, através do pico/ícone de edição do lote. A partir desse momento, o sistema apresenta o formulário de gestão com o resumo do lote, a descrição OCR, as linhas da prescrição, a pesquisa de artigos ERP, os artigos já associados e os controlos de gravação.

O fluxo real de trabalho é:

1. Abrir o lote a partir da grelha principal.

1. Confirmar o cabeçalho e o resumo financeiro.

1. Rever a descrição OCR extraída.

1. Executar AutoMatch, quando aplicável.

1. Ajustar a descrição completa, se necessário.

1. Validar as linhas da prescrição e as características.

1. Pesquisar e associar artigos ERP.

1. Confirmar os artigos associados ao lote.

1. Gravar o progresso.

1. Validar se todas as características obrigatórias estão OK.

1. Confirmar se o lote recebe o pico verde.

1. Avançar apenas lotes validados para Documento Primavera.

O lote pode ser gravado em qualquer estado, mas apenas fica validado quando todas as características obrigatórias estiverem corretamente associadas e validadas. Esta distinção é essencial: gravar preserva o trabalho; validar confirma que o lote está completo para integração.

#### 7.6.1 Cabeçalho e resumo do lote

Ao abrir o lote, o sistema apresenta o cabeçalho com as principais informações documentais, financeiras e operacionais do item em revisão.

Esta área permite confirmar rapidamente:
- lote e subitem;
- designação documental;
- quantidade extraída;
- preço unitário;
- valor total;
- número de características identificadas;
- correspondências associadas;
- pendências;
- desvio financeiro.

O cabeçalho funciona como ponto de controlo permanente durante a revisão. Sempre que o utilizador altera descrições, características, artigos associados ou valores relevantes e grava o lote, o resumo principal é atualizado automaticamente para refletir o estado atual do trabalho.

O desvio financeiro indica a diferença entre o valor extraído do concurso e o valor interno calculado a partir dos artigos associados. Este indicador ajuda a perceber se a correspondência técnica também é financeiramente coerente.

  ![Cabeçalho do lote](screenshots/conc/step/conc-step-13-6-1-lot-header.png)

**Figura 16 — Cabeçalho e resumo do lote com identificação documental, controlo financeiro e estado de correspondência.**

#### 7.6.2 Descrição extraída e AutoMatch

Depois de confirmar o cabeçalho, o utilizador deve rever a descrição OCR extraída do documento original.

Esta descrição é a base textual usada pelo sistema para reconhecer características técnicas e tentar encontrar correspondências com artigos ERP. Por isso, a qualidade do texto influencia diretamente a precisão do AutoMatch e da validação semântica.

O utilizador pode executar o AutoMatch para o sistema tentar:
- interpretar a descrição documental;
- segmentar características relevantes;
- procurar correspondências nos artigos internos;
- sugerir associações prováveis;
- identificar linhas que continuam pendentes.

O AutoMatch não substitui a validação humana. Ele acelera o processo inicial, mas o utilizador deve confirmar se as correspondências propostas estão corretas antes de considerar o lote validado.

#### 7.6.3 Editor da descrição completa

O editor da descrição completa deve ser utilizado logo após a revisão da descrição extraída e antes da validação detalhada das características.

Esta área permite corrigir o texto integral associado ao lote, incluindo erros de OCR, quebras de linha, abreviaturas, símbolos técnicos, descrições incompletas ou terminologia inconsistente.

O utilizador pode:
- corrigir erros de OCR;
- completar informação técnica em falta;
- normalizar terminologia;
- remover texto redundante;
- melhorar a clareza da descrição;
- alinhar o conteúdo com a nomenclatura interna do ERP.

As alterações feitas na descrição completa não são apenas visuais. Quando o lote é gravado, essas alterações atualizam automaticamente o resumo principal do lote e passam a influenciar as etapas seguintes de validação e correspondência.

Esta revisão textual deve acontecer antes da validação final das características, porque a descrição corrigida melhora a geração das linhas da prescrição e a qualidade da associação semântica.

  ![Editor da descrição completa](screenshots/conc/step/conc-step-13-6-5-full-description-editor.png)

**Figura 17 — Editor da descrição completa do lote para correção de OCR, normalização técnica e validação documental.**

#### 7.6.4 Linhas da prescrição e validação das características

Após a revisão textual, o sistema gera ou atualiza as linhas da prescrição, segmentando a descrição documental em características técnicas independentes.

Cada linha representa uma característica extraída e deve ser validada antes de o lote ficar pronto para integração.

A tabela permite controlar:
- característica identificada;
- estado de validação;
- correspondência encontrada;
- artigo associado;
- pendências de revisão.

Uma linha validada apresenta estado OK. Linhas sem correspondência válida, com baixa confiança ou com informação incompleta permanecem pendentes e bloqueiam a validação final do lote.

O utilizador pode editar linhas, corrigir texto, adicionar características em falta ou remover entradas incorretas. Esta etapa é o núcleo da validação semântica, porque transforma o conteúdo documental em informação técnica estruturada.

  ![Linhas da prescrição e validação das características](screenshots/conc/step/conc-step-13-6-4-characteristics-validation.png)

**Figura 18 — Linhas da prescrição com validação das características extraídas e correspondência com artigos do ERP.**

#### 7.6.5 Pesquisa e associação de artigos ERP

Depois de validar ou corrigir as características, o utilizador deve pesquisar e associar os artigos ERP correspondentes.

A área “Artigos Atuais” permite consultar informação do ERP Primavera e comparar as características documentais com os artigos internos disponíveis.

O sistema pode apresentar:
- fornecedor;
- marca;
- modelo;
- artigo ERP atual;
- características técnicas disponíveis;
- resultados de pesquisa ou correspondência.

O utilizador pode alternar entre a descrição completa e os artigos atuais para comparar o texto documental com a informação registada no ERP. Quando encontra uma correspondência adequada, associa o artigo ao lote ou à característica relevante.

Esta associação influencia diretamente o estado técnico do lote, o cálculo do desvio financeiro e a preparação do documento final.

  ![Pesquisa e associação de artigos ERP](screenshots/conc/step/conc-step-13-6-6-erp-characteristics-association.png)

**Figura 19 — Pesquisa e associação entre características documentais e artigos do ERP Primavera.**

#### 7.6.6 Artigos associados ao lote

Quando um artigo ERP é associado corretamente, passa a constar na tabela “Artigos do Lote”.

Esta tabela representa o conjunto de artigos que irão suportar a validação técnica e financeira do lote. Cada artigo associado contribui para:
- cálculo do valor interno;
- apuramento do desvio financeiro;
- validação das características;
- estado final de correspondência;
- preparação do Documento Primavera.

O utilizador deve confirmar se todos os artigos necessários estão presentes, se as quantidades fazem sentido e se a associação corresponde efetivamente à descrição do concurso.

Artigos associados incorretamente devem ser removidos ou substituídos antes da validação final. Um lote com artigo errado pode parecer completo, mas gerar inconsistência técnica ou financeira no documento final.

#### 7.6.7 Gravar lote, persistência e validação final

“Gravar” NÃO significa “Validar”.

O botão “Gravar” guarda o estado atual do lote, mas não significa que o lote ficou validado.

Ao clicar em “Gravar”, o sistema preserva:
- descrições revistas;
- características extraídas;
- correções manuais;
- correspondências efetuadas;
- artigos associados;
- estado financeiro;
- progresso da revisão.

Isto permite interromper o trabalho e continuar posteriormente sem perder o que já foi preparado.

Contudo, se existir qualquer característica pendente, linha sem correspondência, validação incompleta ou artigo obrigatório não associado, o lote não fica validado.

Nessa situação:
- o pico verde não aparece;
- o lote continua pendente;
- o lote não segue para Documento Primavera.

O lote pode ser gravado em qualquer estado, mas apenas fica validado quando todas as características obrigatórias estiverem corretamente associadas e validadas.

Só os lotes totalmente validados recebem o pico verde na grelha principal. Apenas esses lotes ficam disponíveis para preparação e geração do Documento Primavera.

  ![Gravar lote, persistência e validação final](screenshots/conc/step/conc-step-13-6-complete-lot-management.png)

**Figura 20 — Fluxo de gravação do lote, persistência do progresso, regra do pico verde e disponibilidade para Documento Primavera.**

#### 7.6.8 Visão geral consolidada da Gestão do Lote

A visão geral consolidada mostra a interface completa de Gestão do Lote, reunindo cabeçalho, descrição, linhas da prescrição, artigos ERP, artigos associados e ações de gravação.

Esta imagem deve ser interpretada como uma visão de conjunto do formulário, não como o primeiro passo operacional. O utilizador utiliza esta área ao longo de todo o fluxo, mas a validação acontece pela sequência funcional descrita nas subsecções anteriores.

A interface mantém sincronização entre:
- descrição documental;
- linhas da prescrição;
- artigos associados;
- estado financeiro;
- gravação do progresso;
- validação final do lote.

Todas as alterações feitas no formulário são refletidas no estado do lote depois de gravadas. Ainda assim, apenas a validação completa das características e associações permite que o lote fique marcado com pico verde e avance para Documento Primavera.

  ![Gestão completa do lote](screenshots/conc/step/conc-step-13-6-complete-lot-management.png)

**Figura 21 — Interface completa de gestão do lote com validação documental, associação ERP e controlo operacional.**

## 8. Campos e Formulários

Esta secção apresenta os principais campos utilizados no módulo **Concursos Públicos**.
Os campos estão organizados conforme a fase em que são utilizados: extração inicial, gestão de lotes e preparação do documento final.

### 8.1 Campos da grelha de extração

| Campo | Obrigatório | Função |
| --- | --- | --- |
| Lote | Sim | Identifica o grupo principal extraído do documento. |
| Subitem | Condicional | Identifica divisões internas de um lote, quando existirem. |
| Designação | Recomendado | Resume o item ou produto identificado. |
| Descrição | Sim | Contém a informação técnica principal extraída do documento. |
| Qtd. | Sim | Indica a quantidade identificada. |
| Preço Un. | Sim | Indica o preço unitário extraído ou calculado. |
| Total | Sim | Representa o valor total da linha. |
| Página | Recomendado | Indica a página de origem da informação no documento. |

### 8.2 Campos da Gestão de Lotes

| Campo | Função |
| --- | --- |
| Lote | Identifica o lote em revisão. |
| Designação | Apresenta o nome ou referência documental do lote. |
| Descrição completa | Permite rever e corrigir o texto extraído por OCR. |
| Características | Lista os elementos técnicos identificados na descrição. |
| Correspondência no artigo | Mostra a relação entre a característica extraída e o artigo ERP. |
| Artigo | Indica o código interno do artigo associado. |
| Estado | Indica se a característica está validada, pendente ou incompleta. |

### 8.3 Campos do Documento Primavera

| Campo | Função |
| --- | --- |
| Série | Define a série documental configurada para geração. |
| Tipo documento | Define o tipo de documento a gerar no Primavera. |
| Nº documento | Número atribuído ou preparado para o documento final. |
| Artigo | Código do artigo ERP associado à linha. |
| Descrição | Texto final preparado para integração. |
| Qtd. | Quantidade final a gerar. |
| Preço | Preço unitário validado. |

## 9. Regras de Validação

As regras de validação garantem que os dados extraídos do documento estão completos, coerentes e preparados para seguir para a fase seguinte do processo.

### 9.1 Validação da tabela extraída

- A tabela de itens não pode estar vazia antes da correspondência.

- Os campos `Lote`, `Descrição`, `Qtd.`, `Preço Un.` e `Total` são obrigatórios.

- Quantidade, preço unitário e total devem ser interpretáveis como valores numéricos.

- O valor total deve ser coerente com a quantidade e o preço unitário.

- Quando existir divergência entre `Qtd. x Preço Un.` e `Total`, o sistema deve pedir correção ou revisão manual.

- Valores como `€ 5.297,98`, `5.297,98`, `5297,98`, `5297.98` e `5,297.98` devem ser interpretados de forma uniforme antes de calcular totais ou gerar documento.

- Os valores enviados para integração devem manter duas casas decimais.

### 9.2 Validação dos lotes

- Um lote pode ser gravado em qualquer estado, mas só fica validado quando estiver completo.

- Um lote completo deve ter características reconhecidas, sem pendências de validação.

- As características obrigatórias devem estar associadas a artigos válidos.

- Se existirem características pendentes, o lote não fica disponível para geração.

- A seleção do lote para Documento Primavera só deve ficar ativa quando o lote estiver completo e validado.

### 9.3 Validação do Documento Primavera

- O Documento Primavera não pode ser gerado sem linhas válidas.

- Linhas com artigo exigem quantidade válida.

- Quantidades devem ser superiores a zero.

- Preços não podem ser negativos.

- Linhas sem artigo devem ter descrição suficiente para identificação.

- Apenas lotes completos e selecionados avançam para geração.

## 10. Regras de Negócio

| Regra | Descrição |
| --- | --- |
| R1 | O tratamento de concursos públicos deve ser realizado no módulo `conc`. |
| R2 | A melhor fonte sugerida pelo Assistente de Extração é uma proposta automática e deve ser validada pelo utilizador. |
| R3 | A extração automática não substitui a revisão humana dos dados. |
| R4 | A correção de preços deve preservar a coerência entre quantidade, preço unitário e total. |
| R5 | A Gestão de Lotes é o ponto central de validação antes da preparação do Documento Primavera. |
| R6 | Gravar um lote não significa validar o lote. A gravação apenas preserva o progresso. |
| R7 | Um lote só é considerado completo quando não existem características pendentes e as correspondências/artigos obrigatórios estão associados. |
| R8 | Apenas lotes completos e selecionados podem avançar para o Documento Primavera. |
| R9 | A geração no ERP depende de configuração Primavera válida, linhas finais corretas e ausência de erros bloqueantes. |
| R10 | A substituição de documento existente exige confirmação quando essa regra estiver configurada. |
| R11 | Uma linha editada sem artigo não deve parecer já correspondida. Se não houver artigo associado, o campo de artigo/correspondência não deve ser preenchido por fallback automático da característica. |

### 10.1 Confiança do histórico Primavera

A percentagem apresentada no histórico Primavera representa o grau de confiança da correspondência entre a descrição extraída do concurso atual e uma descrição encontrada em documentos anteriores no Primavera.

Esta percentagem não significa que essa percentagem exata de palavras seja igual. Também não representa uma garantia absoluta de que o artigo é o mesmo. Trata-se de uma pontuação calculada pelo sistema com base em vários sinais técnicos.

Nos Concursos Públicos, a correspondência pode considerar:

- descrição técnica;

- marca/modelo, quando extraídos ou definidos;

- lote, artigos ou características técnicas, quando aplicável;

- cobertura do texto;

- prefixo técnico.

Neste módulo, a fórmula de referência é `Score = 100 x (M + S + P) / (M + S + P + 1.2F + 0.5E) x O`, usando tokens iguais, tokens em falta, tokens extra, sequência, prefixo e ordem geral. O ISO não entra no cálculo dos Concursos Públicos.

As regras principais são:

- o prefixo técnico igual ajuda na ordenação, mas não exclui candidatos que comecem de forma diferente;

- palavras fracas como `de`, `da`, `do`, `com`, `para`, `em`, `e` e `ou` são ignoradas na comparação principal;

- marca/modelo só contam quando existem ou foram confirmados;

- a ausência de marca/modelo não reduz a confiança;

- a cobertura global da descrição limita a percentagem final;

- uma frase curta não deve receber confiança alta se cobrir apenas uma pequena parte de uma descrição longa;

- descrições com tokens técnicos fortes em comum podem manter confiança elevada mesmo com ordem diferente.

Como as descrições de concursos podem ser longas, a cobertura global é especialmente importante para evitar correspondências demasiado altas com base em apenas uma parte do texto.

O utilizador deve continuar a validar as sugestões, sobretudo quando existirem descrições extensas, características parciais ou artigos alternativos no mesmo lote. A percentagem orienta a revisão, mas a decisão final deve considerar também o texto documental e a adequação do artigo ao lote.

## 11. Processos Automáticos

Durante o tratamento documental, o módulo executa vários processos automáticos para reduzir trabalho manual e manter a informação sincronizada entre as diferentes áreas da aplicação.

| Processo | Descrição |
| --- | --- |
| Deteção do tipo de documento | Identifica se o PDF possui texto pesquisável ou se deve recorrer a OCR. |
| Extração de texto/OCR | Extrai conteúdo do documento e interpreta informação relevante. |
| Normalização de texto | Corrige artefactos de OCR, caracteres especiais, quebras e marcadores. |
| Deteção de fontes documentais | Identifica tabelas, blocos de texto e fontes candidatas no Assistente de Extração. |
| Sugestão da melhor fonte | Apresenta uma fonte inicial com base em confiança e cobertura de campos. |
| Construção da tabela-base | Organiza os dados extraídos em campos como lote, descrição, quantidade e preços. |
| Sincronização Assistente/Documento | Aplica a tabela construída no Assistente à área principal do Documento. |
| Validação de coerência | Verifica campos obrigatórios, quantidades, preços e totais antes de avançar. |
| Gestão de lotes | Atualiza estados, características, correspondências e artigos associados. |
| Preparação do Documento Primavera | Consolida apenas as linhas válidas e preparadas para integração. |
| Consulta de número documental | Obtém ou atualiza o próximo número do documento quando configurado. |
| Registo de operação | Guarda mensagens e resultados relevantes no log do processo. |

## 12. Erros e Validações

As mensagens de erro e validação ajudam o utilizador a corrigir problemas antes de avançar para a etapa seguinte. Sempre que um erro bloqueante é detetado, o sistema impede a continuação até que a situação seja resolvida.

| Mensagem/problema | Causa provável | Resolução |
| --- | --- | --- |
| Documento não selecionado | Ainda não foi aberto nenhum PDF para análise. | Selecionar um documento através da lupa/análise. |
| Assistente indisponível | O Assistente de Extração não foi carregado corretamente. | Reabrir o módulo ou contactar suporte técnico. |
| Falha ao gerar preview | O PDF não conseguiu ser renderizado para visualização. | Verificar se o ficheiro está acessível e não corrompido. |
| Tabela vazia | O documento não possui estrutura reconhecida ou a extração não encontrou linhas válidas. | Usar Assistente/OCR, confirmar a fonte ou validar o ficheiro. |
| Campo obrigatório em falta | Uma ou mais linhas têm informação incompleta. | Preencher ou corrigir os campos indicados. |
| Inconsistência de preços | O total não coincide com `Qtd. x Preço Un.`. | Rever manualmente ou aplicar a regra de correção sugerida. |
| Lote incompleto | Existem características pendentes ou artigos obrigatórios não associados. | Abrir a Gestão de Lotes e completar as correspondências. |
| Nenhum lote completo selecionado | O utilizador tentou preparar o documento sem lotes válidos selecionados. | Selecionar apenas lotes completos e validados. |
| Sem linhas válidas para gerar | O Documento Primavera ainda não possui linhas finais utilizáveis. | Preparar novamente o documento ou rever os lotes selecionados. |
| Número do documento não determinado | Série, tipo de documento ou numeração não foram obtidos corretamente. | Validar configuração documental e ligação ao Primavera. |
| Documento já existente | O número documental já existe no Primavera. | Confirmar substituição apenas se for intencional. |
| Geração bloqueada por validação | Foram encontrados erros antes da gravação final. | Corrigir os erros listados e voltar a gerar. |
| Sem ligação Primavera | Problema de ligação, ODBC, SQL ou credenciais. | Executar diagnóstico e contactar suporte. |
| Falha ao criar documento no Primavera | O ERP rejeitou a criação ou ocorreu erro de integração. | Consultar o log e corrigir a causa indicada. |

## 13. Notificações

O módulo apresenta notificações para orientar o utilizador durante o processo. Estas mensagens podem aparecer como estado do processamento, avisos, erros, confirmações ou registos no log.

| Tipo | Exemplo | Ação recomendada |
| --- | --- | --- |
| Estado em curso | A analisar o PDF e a sugerir a melhor fonte. | Aguardar a conclusão do processamento. |
| Informação | Lotes carregados para revisão. | Prosseguir para validação ou Gestão de Lotes. |
| Sucesso | Documento Primavera criado com sucesso. | Confirmar o número gerado e consultar o documento no ERP. |
| Aviso | Seleciona pelo menos um lote completo. | Completar e selecionar os lotes válidos. |
| Validação | Existem campos obrigatórios em falta. | Corrigir os campos indicados antes de avançar. |
| Confirmação | O documento já existe. Queres substituir? | Confirmar apenas se pretende substituir o documento existente. |
| Erro | Falha ao criar documento no Primavera. | Ver o log, corrigir a causa e repetir a operação. |
| Log | Registo técnico da geração ou falha de integração. | Usar para diagnóstico ou suporte técnico. |

## 14. Boas Práticas

- Usar sempre a lupa para iniciar.

- Confirmar a página de origem das linhas críticas.

- Não gerar lotes com características pendentes.

- Validar preços antes da Gestão de Lotes.

- Guardar prints de erros com nome do PDF.

- Usar exportação para revisão externa quando necessário.

## 15. Cenários de Utilização

| Cenário | Procedimento |
| --- | --- |
| PDF com tabela clara | Usar melhor fonte e rever grelha. |
| PDF com várias tabelas | Comparar fontes no Assistente. |
| OCR imperfeito | Corrigir manualmente descrições e preços. |
| Lote com vários artigos | Completar no editor de lote. |
| Geração parcial | Selecionar apenas lotes completos. |

## 16. FAQ

### A melhor fonte é sempre correta?

Não. Deve ser validada contra o PDF.

### Posso gerar apenas alguns lotes?

Sim, desde que estejam completos e selecionados.

### O que fazer se faltar preço?

Corrigir manualmente antes de avançar.

### A aplicação recalcula preços?

Sim, quando deteta inconsistência e o utilizador escolhe a regra de correção.

## 17. Troubleshooting

| Problema | Solução |
| --- | --- |
| Lupa não devolve itens | Validar PDF, OCR e Assistente. |
| Botão de geração bloqueado | Confirmar lotes selecionados e completos. |
| Primavera não responde | Validar ligação, ODBC e credenciais. |
| Tabela final não reflete alterações | Reconstruir/aplicar tabela final e rever seleção. |
| Documento duplicado | Confirmar substituição ou alterar número. |

**Prints sugeridos:** `docs/screenshots/conc/step/conc-step-13-4-extraction-assistant-overview.png`, `docs/screenshots/conc/step/conc-step-04-lot-preparation-overview.png`, `docs/screenshots/conc/geral/conc-geral-04-separador-documento-primavera.png`.
