# Manual Geral do Utilizador - Doc2Data

## Índice

1. Capa

1. Introdução

1. Arquitetura Geral

1. Requisitos do Sistema

1. Acesso e Segurança

1. Estrutura da Interface

1. Visão Geral dos Módulos

1. Regras de Negócio Globais

1. Processos Operacionais

1. Segurança e Auditoria

1. FAQ

1. Resolução de Problemas

1. Glossário

1. Anexos

## 1. Capa

| Campo | Informação |
| --- | --- |
| Aplicação | Doc2Data |
| Versão | v2.0.0 |
| Data | 26/05/2026 |
| Empresa | iDataClinic |
| Logotipo | [Reservado para logotipo da iDataClinic/cliente] |

**Classificação:** documentação operacional e técnica para utilização, administração, suporte e onboarding.

**Documentos relacionados:**

- `docs/Manuals/manual_utilizador_doc2data.md`

- `docs/Manuals/manual_utilizador_conc.md`

- `docs/Manuals/manual_utilizador_relat.md`

- `docs/Manuals/manual_utilizador_presc.md`

## 2. Introdução

### 2.1 Objetivo da aplicação

O Doc2Data é uma plataforma desktop para captura documental, extração assistida por OCR, validação humana, estruturação de dados e preparação/geração de documentos no Primavera ERP. O sistema foi desenhado para reduzir transcrição manual, aumentar consistência operacional e criar uma camada controlada entre documentos recebidos e dados empresariais.

### 2.2 Finalidade do sistema

A finalidade do sistema é transformar documentos pouco estruturados em informação operacional validada. O Doc2Data não pretende substituir a decisão humana: cada módulo inclui grelhas editáveis, preview documental, validações e pontos de confirmação antes da integração.

### 2.3 Público-alvo

| Perfil | Responsabilidade |
| --- | --- |
| Utilizador final | Abrir documentos, executar extração, rever dados, corrigir linhas e preparar documentos. |
| Equipa operacional | Validar lotes, artigos, preços, descrições e documentos finais. |
| Administrador | Instalar, atualizar, configurar perfis, credenciais, OCR, runtime e ERP. |
| Suporte técnico | Diagnosticar falhas, analisar logs, validar conetividade e apoiar utilizadores. |
| Onboarding interno | Aprender os fluxos corretos e regras de negócio por módulo. |

### 2.4 Visão global da plataforma

```text
Documento de origem
  -> Preview
  -> Extração/OCR
  -> Grelha editável
  -> Validação
  -> Correspondência Primavera
  -> Documento final
  -> Exportação ou gravação ERP

```

O Doc2Data funciona por módulos especializados, mas partilha uma base comum de configuração, segurança, exportação, integração e validação.

## 3. Arquitetura Geral

### 3.1 Estrutura do sistema

| Camada | Função |
| --- | --- |
| Aplicação desktop | Interface Windows em PySide6. |
| Módulos funcionais | `presc`, `conc`, `relat` e plataforma `doc2data`. |
| Core | Configuração, exportação, preview, segurança e integração. |
| OCR/parsing | Leitura de PDF, texto embutido, OCR cloud/local quando configurado. |
| Integração ERP | Conector Primavera ou fallback sem ERP. |
| Runtime cliente | Configuração real, logs, temporários e outputs. |

### 3.2 Organização dos módulos

| Módulo | Código | Função |
| --- | --- | --- |
| Plataforma Doc2Data | `doc2data` | Entrada, dashboard, navegação, branding, suporte e acesso aos módulos. |
| Prescrições | `presc` | Extração e validação de prescrições. |
| Concursos Públicos | `conc` | Extração de lotes, subitens, quantidades e preços. |
| Relatórios de Avaliação | `relat` | Relatório + OrderForm + integração Primavera. |

### 3.3 Dependências internas

- `AppConfig` resolve runtime, cliente, ambiente, regras, mappings e ligação ERP.

- `ExportService` exporta grelhas para CSV/XLSX.

- `PrimaveraService` consulta catálogo, histórico, números documentais e cria documentos.

- `NullIntegrationService` é usado quando não existe ERP configurado.

- `redact_sensitive_text` remove credenciais de mensagens/logs sensíveis.

- Cada controller coordena a view, extratores, validações e integração.

### 3.4 Fluxos principais

| Fluxo | Descrição |
| --- | --- |
| Captura | Abertura de PDF/imagem e renderização no preview. |
| Extração | Parsing de texto, OCR e normalização para grelha. |
| Validação | Campos obrigatórios, quantidades, preços e consistência. |
| Correspondência | Pesquisa de artigos, histórico, marcas, modelos e PVP2 no Primavera. |
| Geração | Criação ou preparação de documento Primavera. |
| Suporte | Diagnóstico, logs e validação de ambiente. |

## 4. Requisitos do Sistema

### 4.1 Requisitos mínimos

| Componente | Requisito |
| --- | --- |
| Sistema operativo | Windows 10 ou Windows 11 |
| CPU | Dual-core ou superior |
| Memória | 8 GB RAM recomendados |
| Disco | 1 GB livre mínimo |
| Rede | Acesso ao SQL Server/Primavera e Google APIs quando OCR cloud ativo |
| Permissões | Execução da aplicação e escrita no runtime |

### 4.2 Compatibilidade

O pacote atual é distribuído como `Doc2Data.exe` para Windows. Não existe versão web nem versão nativa para macOS/Linux nesta release.

### 4.3 Navegadores suportados

A aplicação não depende de navegador para operar. Navegadores podem ser usados apenas para documentação, suporte remoto, OneDrive/SharePoint ou serviços cloud.

### 4.4 Permissões necessárias

| Local | Uso |
| --- | --- |
| `C:\Apps\iDataClinic\Doc2Data` | Aplicação, `_internal`, assets, docs e instaladores. |
| `C:\ProgramData\iDataClinic\Doc2Data` | Runtime instalado, config, logs, output e temporários. |
| Credential Manager | Credenciais Primavera, quando configuradas. |
| SQL Server/ODBC | Consultas e criação de documentos Primavera. |
| Google Cloud Vision | OCR cloud, quando aplicável. |

## 5. Acesso e Segurança

### 5.1 Login

A versão atual não implementa login interno de utilizador dentro da aplicação. O acesso é controlado por:

- conta Windows;

- permissões de pasta;

- credenciais do ERP;

- configuração de módulos ativos;

- permissões do Primavera/SQL Server.

### 5.2 Recuperação de senha

Não existe recuperação de senha aplicacional. Palavras-passe e credenciais externas devem ser geridas por administrador autorizado.

### 5.3 Perfis de utilizador

| Perfil | Nível de acesso |
| --- | --- |
| Operador | Utilização diária, extração e revisão. |
| Validador | Confirmação de dados e documentos finais. |
| Administrador | Configuração, instalação, atualização e credenciais. |
| Suporte | Diagnóstico, logs e resolução de incidentes. |

### 5.4 Níveis de acesso e permissões

| Área | Operador | Validador | Administrador | Suporte |
| --- | --- | --- | --- | --- |
| Abrir documentos | Sim | Sim | Sim | Sim |
| Editar grelhas | Sim | Sim | Sim | Sim |
| Gerar Primavera | Conforme permissões ERP | Sim | Sim | Conforme suporte |
| Alterar config | Não | Não | Sim | Sim, se autorizado |
| Gerir credenciais | Não | Não | Sim | Sim, se autorizado |
| Atualizar aplicação | Não | Não | Sim | Sim |

### 5.5 Regras de autenticação e segurança

- Credenciais reais nunca devem ser incluídas no ZIP de distribuição.

- `.env`, `credentials.json`, `license.key`, `.key` e `.lic` são dados sensíveis.

- Mensagens técnicas devem ser redigidas para não expor utilizador/password.

- O atualizador especial preserva credenciais, licença, `data/` e `logs/`.

## 6. Estrutura da Interface

### 6.1 Menus e dashboard

O dashboard inicial apresenta a plataforma e os módulos disponíveis. A navegação é orientada por cartões/botões de módulo.

**Print sugerido:** `docs/screenshots/home/Home.png`

### 6.2 Componentes principais

| Componente | Descrição |
| --- | --- |
| Preview | Mostra o documento e permite validação visual. |
| Grelha de itens | Tabela editável com dados extraídos. |
| Painel de detalhe | Campos auxiliares para edição da linha. |
| Correspondência | Sugestões Primavera por histórico, com catálogo apenas como apoio manual quando aplicável. |
| Documento Primavera | Grelha final antes da geração. |
| Estado/log | Mensagens, avisos e resultado de operações. |

### 6.3 Fluxo geral da interface

```text
Dashboard
  -> Módulo
  -> Documento
  -> Extração
  -> Revisão
  -> Integração
  -> Documento final

```

## 7. Visão Geral dos Módulos

### 7.1 Plataforma `doc2data`

Centraliza abertura, navegação, branding, acesso aos módulos, documentação e suporte. Manual dedicado: `docs/Manuals/manual_utilizador_doc2data.md`.

### 7.2 Módulo `conc`

Trata concursos públicos, lotes, subitens, quantidades, preços e preparação de documentos Primavera. Manual dedicado: `docs/Manuals/manual_utilizador_conc.md`.

### 7.3 Módulo `relat`

Trata relatórios de avaliação e OrderForms, extraindo artigos, PVP2, marca e modelo. Manual dedicado: `docs/Manuals/manual_utilizador_relat.md`.

### 7.4 Módulo `presc`

Trata prescrições, extração de produtos, correspondência histórica Primavera e geração de documentos. No módulo Prescrições, a sugestão automática compara a Descrição Específica atual com descrições específicas de documentos Primavera já feitos. O código ISO é complementar e o catálogo não é fallback automático. Manual dedicado: `docs/Manuals/manual_utilizador_presc.md`.

## 8. Regras de Negócio Globais

### 8.1 Validações globais

- `cliente.json` é obrigatório e deve ser válido.

- O tipo documental ativo deve existir em `mappings.json`.

- Série e tipo documental por defeito devem estar configurados.

- `id_cliente` deve ser coerente entre `manifest.json` e `cliente.json`.

- `modulos_ativos` deve ser lista válida.

- Quando o ERP é Primavera, devem existir connection string e queries documentais.

### 8.2 Regras automáticas

| Automatismo | Descrição |
| --- | --- |
| Resolução de runtime | Em executável, usa `C:\ProgramData\iDataClinic\Doc2Data`. |
| Bootstrap de config | Copia configuração base quando runtime ainda não tem config. |
| Próximo número | Consulta Primavera para preencher número documental. |
| Redação de segredos | Remove `pwd`, `password`, `uid`, `user id` de mensagens sensíveis. |
| Fallback ERP | Usa conector nulo quando Primavera não está configurado. |
| Exportação | CSV/XLSX a partir das grelhas de dados. |

#### Normalização uniforme de preços

Os valores monetários são normalizados por uma regra central antes de serem usados em totais, validações ou gravação no Primavera. Esta regra evita interpretações erradas quando o valor vem com símbolo de euro, espaços, ponto de milhar ou vírgula decimal.

Exemplos tratados como o mesmo valor numérico:

```text
€ 5.297,98 -> 5297.98
5.297,98  -> 5297.98
5297,98   -> 5297.98
5297.98   -> 5297.98
5,297.98  -> 5297.98

```

Quando existem ponto e vírgula no mesmo valor, o último separador é tratado como decimal e o outro como separador de milhar. Quando existe apenas vírgula, a vírgula é tratada como decimal. Quando existe apenas ponto, o sistema distingue entre ponto decimal e padrão de milhares.

Todos os módulos devem usar esta mesma regra para campos de preço, PVP2, totais, validação `Qtd. x Preço Un. = Total` e gravação Primavera. Os valores apresentados e gravados devem ficar com duas casas decimais.

#### Confiança do histórico Primavera

A percentagem apresentada no histórico Primavera representa o grau de confiança da correspondência entre a descrição extraída do documento atual e uma descrição encontrada em documentos anteriores no Primavera.

Esta percentagem não significa que essa percentagem exata de palavras seja igual. Também não representa uma garantia absoluta de que o artigo é o mesmo. Trata-se de uma pontuação calculada pelo sistema com base em vários sinais técnicos.

O sistema analisa, entre outros aspetos:

- tokens técnicos iguais;

- tokens técnicos em falta na descrição encontrada;

- tokens técnicos extra na descrição encontrada;

- sequência técnica igual fora do início;

- prefixo técnico igual, quando a descrição começa pelos mesmos termos;

- ordem geral dos termos;

- palavras técnicas relevantes, ignorando palavras fracas como `de`, `da`, `do`, `com`, `para`, `em`, `e` e `ou`;

- código ISO, apenas como informação complementar quando aplicável;

- marca e modelo, apenas quando estes campos existem no contexto analisado.

O início da descrição continua a ser valorizado, porque normalmente é uma indicação forte de correspondência. No entanto, deixou de ser uma condição obrigatória. Isto significa que duas descrições podem ser consideradas semelhantes mesmo que não comecem exatamente pelas mesmas palavras.

A fórmula de referência é:

```text
Score = 100 x (M + S + P) / (M + S + P + 1.2F + 0.5E) x O

```

`M` é o peso dos tokens iguais, `S` é o bónus por sequência igual fora do início, `P` é o bónus por prefixo igual, `F` representa tokens técnicos em falta, `E` representa tokens extra e `O` ajusta a ordem geral entre 0.85 e 1.00.

O prefixo técnico tem bónus progressivo: uma palavra inicial igual ajuda pouco, duas ajudam mais, e três ou mais palavras iniciais iguais dão o bónus máximo. A sequência técnica igual fora do início também ajuda, mas não deve contar duas vezes se já foi premiada como prefixo.

Para evitar falsos positivos, os tokens em falta penalizam mais do que os tokens extra. Se a descrição original for longa e o histórico encontrado cobrir apenas uma pequena parte do texto, a percentagem fica limitada pela própria fórmula. Assim, uma frase curta não recebe uma confiança elevada apenas por coincidir com uma parte da descrição.

Em termos simples:

- o prefixo igual ajuda, mas não exclui alternativas;

- a cobertura da descrição limita a percentagem final;

- em Prescrições, a Descrição Específica é o sinal principal e o código ISO é complementar;

- marca/modelo só contam quando existem;

- em Relatórios, a lógica própria de marca, modelo e artigos continua a ser respeitada.

##### Diferenças por módulo

A lógica de confiança adapta-se aos campos disponíveis em cada módulo.

| Módulo | Sinais principais |
| --- | --- |
| Prescrições | Descrição específica, palavras técnicas, cobertura, frases técnicas semelhantes e prefixo técnico. O código ISO é apenas complementar; o catálogo é apoio manual e não fallback automático. |
| Concursos Públicos | Descrição técnica, marca/modelo quando extraídos ou definidos, lote/artigos/características quando aplicável, cobertura e prefixo técnico. O ISO não entra no cálculo deste módulo. |
| Relatórios de Avaliação | Marca, modelo e artigos são os sinais principais. A regra própria usa 30% para marca, 35% para modelo e 35% para artigos, adaptando os pesos quando marca/modelo estiverem ausentes. |

Nos Relatórios, marca e modelo não são bloqueios absolutos, mas têm muito peso quando existem. Marca diferente reduz bastante a confiança; modelo parecido pode manter algum score; artigos iguais, em falta e extra são contados por sugestão histórica, sem herdar contagens de outra sugestão. A marca/modelo selecionados no topo do módulo são os valores usados para trabalhar a integração e a procura histórica.

Quando os artigos não têm características no Primavera, o campo de características fica sem texto técnico automático e o sistema pode mostrar a indicação `Artigos sem características no Primavera`. A descrição completa vinda do histórico continua disponível para consulta e só deve ser usada quando o utilizador escolher explicitamente usar a descrição do histórico.

Exemplo:

```text
Descrição extraída:
Cama hospitalar articulada elétrica com guardas laterais, rodas com travão, comando manual e colchão incluído.

Histórico encontrado:
Cama hospitalar articulada elétrica.

```

Neste caso, o sistema reconhece semelhança, porque o início e alguns termos técnicos coincidem. No entanto, o histórico não cobre toda a descrição original. Por isso, a confiança não deve subir artificialmente para valores muito altos; o sistema pode sugerir esse histórico como aproximação, mas a percentagem fica limitada pela cobertura real da descrição.

Frase curta para apoio ao utilizador: a percentagem não mede apenas palavras iguais. Ela mede a confiança da correspondência histórica, considerando se a descrição encontrada é tecnicamente parecida e se cobre informação suficiente da descrição original.

### 8.3 Restrições

- Não avançar para geração com grelha final vazia.

- Linhas com artigo exigem quantidade.

- Quantidade inválida bloqueia geração.

- Preço negativo bloqueia geração.

- Documento existente exige confirmação quando a regra está ativa.

- OCR pode falhar quando não há credenciais ou qualidade documental suficiente.

### 8.4 Fluxos obrigatórios

| Módulo | Sequência correta |
| --- | --- |
| Prescrições | Importar documento -> Rever -> Correspondência histórica -> Documento Primavera -> Gerar |
| Concursos | Lupa -> Assistente/Itens -> Validar preço -> Gestão de Lotes -> Gerar |
| Relatórios | Importar relatório -> Abrir OrderForm -> Extrair -> Integrar -> Gerar |

## 9. Processos Operacionais

### 9.1 Processo completo de utilização

1. Abrir Doc2Data.

1. Escolher módulo.

1. Abrir/importar documento.

1. Confirmar preview.

1. Extrair/analisar.

1. Corrigir grelha.

1. Validar campos obrigatórios.

1. Consultar Primavera, quando aplicável.

1. Preparar documento final.

1. Validar série, tipo e número.

1. Gerar ou exportar.

1. Guardar evidência de erro, se ocorrer.

### 9.2 Cenários operacionais

| Cenário | Procedimento recomendado |
| --- | --- |
| PDF digitalizado | Confirmar OCR e qualidade do scan. |
| Dados incompletos | Corrigir manualmente antes de integrar. |
| Sem Primavera | Exportar ou preparar sem gravação automática. |
| Atualização cliente | Usar `atualizar_cliente_especial.ps1`. |
| Erro técnico | Executar diagnóstico e enviar log/print ao suporte. |

## 10. Segurança e Auditoria

### 10.1 Logs

Logs e relatórios de diagnóstico servem para suporte e auditoria operacional. Devem ser tratados como informação interna.

### 10.2 Proteção de dados

- Evitar partilhar documentos clínicos/técnicos fora dos canais autorizados.

- Não expor credenciais em prints.

- Remover dados pessoais quando enviar exemplos para suporte.

### 10.3 Rastreabilidade

O sistema preserva mensagens de estado, logs de atualização e relatórios de diagnóstico. A correspondência Primavera pode registar auditoria de tokens/candidatos para explicar sugestões.

## 11. FAQ

### O Doc2Data substitui a revisão humana?

Não. O sistema automatiza extração e sugestões, mas a validação humana é obrigatória.

### É possível trabalhar sem OCR?

Sim, se o PDF tiver texto pesquisável. PDFs digitalizados podem exigir OCR.

### O sistema grava sempre no Primavera?

Não. Só grava quando o conector Primavera está configurado, a criação automática está ativa e as validações passam.

### Onde ficam as configurações reais?

Na instalação/runtime do cliente, normalmente em `C:\ProgramData\iDataClinic\Doc2Data` ou `C:\Apps\iDataClinic\Doc2Data`, conforme instalação.

## 12. Resolução de Problemas

| Problema | Causa provável | Solução |
| --- | --- | --- |
| Aplicação não abre | `_internal` ou `Doc2Data.exe` em falta. | Reinstalar/atualizar pacote. |
| Configuração inválida | `cliente.json` ausente ou incoerente. | Validar config com administrador. |
| Sem ligação Primavera | ODBC/SQL/credenciais. | Executar diagnóstico funcional. |
| OCR indisponível | Credenciais/API/rede. | Validar Google Vision e credenciais. |
| Documento não gera | Validação bloqueou linhas. | Corrigir campos indicados. |

Contactos:

```text
iDataClinic - Suporte Doc2Data
[Inserir contacto oficial]

```

## 13. Glossário

| Termo | Definição |
| --- | --- |
| OCR | Reconhecimento ótico de caracteres. |
| Runtime | Pasta operacional com config/logs/output do cliente. |
| Primavera | ERP integrado para catálogo, histórico e documentos. |
| AVR | Tipo documental configurado para geração. |
| Série | Série documental do ERP. |
| Mapping | Tradução entre campos internos e labels do cliente. |
| Grelha | Tabela editável de dados extraídos/finais. |
| Conector nulo | Fallback quando ERP não está disponível. |

## 14. Anexos

### 14.1 Fluxograma geral

```text
Início
  -> Dashboard
  -> Seleção de módulo
  -> Documento de origem
  -> Extração/OCR
  -> Validação humana
  -> Integração Primavera
  -> Documento final
  -> Fim

```

### 14.2 Tabela auxiliar de prints

| Área | Ficheiro |
| --- | --- |
| Dashboard | `docs/screenshots/home/Home.png` |
| Prescrições | `docs/screenshots/presc/presc-extraction.png` |
| Concursos | `docs/screenshots/conc/conc-lots.png` |
| Relatórios | `docs/screenshots/relat/relat-extraction.png` |

### 14.3 Diagramas disponíveis

Consultar `docs/diagrams/` para arquitetura, fluxo de configuração, processamento documental, integração Primavera e pipeline de distribuição.
