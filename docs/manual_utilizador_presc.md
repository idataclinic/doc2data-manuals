# Manual do Utilizador - Módulo Prescrições

## Índice

1. Capa

1. Introdução do Módulo

1. Objetivo Funcional

1. Fluxo Operacional

1. Funcionalidades

1. Campos e Formulários

1. Regras de Validação

1. Regras de Negócio

1. Processos Automáticos

1. Erros e Validações

1. Notificações

1. Exemplos Práticos

1. Passo a Passo Detalhado

1. Boas Práticas

1. Cenários de Utilização

1. FAQ

1. Troubleshooting

## 1. Capa

| Campo | Informação |
| --- | --- |
| Aplicação | Doc2Data |
| Módulo | Prescrições |
| Código | `presc` |
| Versão | v2.0.0 |
| Data | 26/05/2026 |
| Empresa | iDataClinic |
| Logotipo | [Reservado para logotipo da iDataClinic/cliente] |

## 2. Introdução do Módulo

O módulo Prescrições processa PDFs de prescrições, extrai produtos e descrições técnicas, permite revisão manual, pesquisa correspondências no Primavera e prepara o documento final.

## 3. Objetivo Funcional

- Abrir prescrições em PDF.

- Extrair códigos, designações e descrições.

- Corrigir dados OCR/manual.

- Consultar sugestões Primavera.

- Guardar grupos de artigos.

- Preparar Documento Primavera.

- Gerar documento final quando autorizado.

## 4. Fluxo Operacional

```text
Importar documento
  -> Rever itens
  -> Corrigir campos
  -> Ver correspondência histórica Primavera
  -> Guardar grupos
  -> Documento Primavera
  -> Gerar

```

**Figura 1 - Estado inicial do módulo Prescrições**

![Estado inicial do módulo Prescrições](screenshots/presc/presc-home-empty-state.png)

## 5. Funcionalidades

| Funcionalidade | Descrição |
| --- | --- |
| Importar documento | Carrega a prescrição, mostra o preview e executa a extração/parsing/OCR no mesmo fluxo. |
| Preview com seleção | Permite recolher texto de área selecionada, copiar para a área de transferência ou preencher Código/Descrição/Descrição específica. |
| Grelha editável | Corrige códigos, designações e descrições. |
| Correspondência Primavera | Procura correspondência automática apenas no histórico de documentos Primavera já feitos. |
| Agrupamento | Guarda grupos de artigos no documento final. |
| Exportação | CSV/XLSX. |
| Documento Primavera | Grelha final para geração. |

**Figura 2 - Estados e mensagens operacionais**

![Estados e mensagens operacionais](screenshots/presc/presc-status-states.png)

## 6. Campos e Formulários

| Campo | Obrigatório | Uso |
| --- | --- | --- |
| Nº | Automático | Ordem da linha. |
| Código ISO/Código | Sim na configuração padrão | Informação complementar na correspondência. |
| Designação Produto | Sim | Identificação principal. |
| Descrição Específica | Recomendado | Texto técnico complementar. |
| Página | Recomendado | Origem no PDF. |

**Figura 3 - Documento com itens extraídos**

![Documento com itens extraídos](screenshots/presc/presc-document-extracted-items.png)

**Figura 4 - Grelha de itens extraídos**

![Grelha de itens extraídos](screenshots/presc/presc-extracted-items.png)

Documento Primavera:

| Campo | Regra |
| --- | --- |
| Artigo | Obrigatório em linhas de artigo. |
| Descrição | Obrigatória quando não há artigo. |
| Qtd | Obrigatória quando há artigo. |
| Preço | Não pode ser negativo. |

**Figura 5 - Pré-visualização do Documento Primavera**

![Pré-visualização do Documento Primavera](screenshots/presc/presc-erp-document-preview.png)

## 7. Regras de Validação

- Documento de entrada deve ser PDF.

- `codigo` e `designacao_produto` são obrigatórios na configuração padrão.

- Alteração manual de linha invalida correspondência anterior.

- Linha final deve ter artigo ou descrição.

- Linha com artigo exige quantidade.

- Quantidade deve ser maior que zero.

- Preço unitário deve ser maior ou igual a zero.

- Valores monetários com ponto de milhar, vírgula decimal, símbolo de euro ou espaços devem ser normalizados pela regra central de preços antes de validar ou gravar.

- Documento final vazio bloqueia geração.

## 8. Regras de Negócio

| Regra | Descrição |
| --- | --- |
| R1 | A extração deve ser sempre revista. |
| R2 | Texto OCR duvidoso deve ser corrigido antes da correspondência. |
| R3 | Correspondência automática Primavera depende da comparação entre a Descrição Específica atual e descrições específicas históricas de documentos Primavera já feitos. |
| R4 | Grupos só devem ser guardados depois de validar artigo e preço. |
| R5 | Descrições longas podem ser divididas em blocos. |
| R6 | Geração depende de Primavera configurado e validações sem erros. |

### 8.1 Confiança do histórico Primavera

A percentagem apresentada no histórico Primavera representa o grau de confiança da correspondência entre a descrição extraída da prescrição atual e uma descrição encontrada em documentos anteriores no Primavera.

Esta percentagem não significa que essa percentagem exata de palavras seja igual. Também não representa uma garantia absoluta de que o artigo é o mesmo. Trata-se de uma pontuação calculada pelo sistema com base em vários sinais técnicos.

Nas Prescrições, a correspondência automática depende principalmente de:

- descrição específica;

- palavras técnicas;

- cobertura da descrição;

- frases técnicas semelhantes;

- prefixo técnico.

O Código ISO pode ajudar como informação complementar quando existe no histórico, mas não substitui a comparação da Descrição Específica. A sugestão automática não usa o catálogo Primavera como fallback principal.

Palavras fracas como `de`, `da`, `do`, `com`, `para`, `em`, `e` e `ou` são ignoradas na comparação principal para que a confiança seja guiada por termos técnicos.

A fórmula de referência é `Score = 100 x (M + S + P) / (M + S + P + 1.2F + 0.5E) x O`. Nas Prescrições, a descrição específica é o sinal principal. Tokens em falta penalizam mais do que tokens extra, e o prefixo técnico apenas soma bónus.

Nesta fase, marca e modelo normalmente ainda não foram atribuídos. Por isso, a ausência de marca/modelo não penaliza a confiança. Esses campos simplesmente não entram no cálculo.

O início da descrição continua a ser valorizado, porque normalmente é uma indicação forte de correspondência. No entanto, deixou de ser uma condição obrigatória. Duas descrições podem ser consideradas semelhantes mesmo que não comecem exatamente pelas mesmas palavras.

A sugestão só deve ser rejeitada automaticamente quando não existir nenhuma palavra técnica relevante em comum. Se existir apenas uma palavra técnica comum e não houver outro sinal forte, como ISO coincidente, a confiança deve permanecer muito baixa.

Para evitar falsos positivos, o sistema aplica também uma regra de cobertura global. Se a descrição original for longa e o histórico encontrado cobrir apenas uma pequena parte do texto, a percentagem fica limitada.

Exemplo:

```text
Descrição extraída:
Cama hospitalar articulada elétrica com guardas laterais, rodas com travão, comando manual e colchão incluído.

Histórico encontrado:
Cama hospitalar articulada elétrica.

```

O sistema reconhece que existe semelhança, porque o início e alguns termos técnicos coincidem. No entanto, o histórico não cobre toda a descrição original. Por isso, a sugestão pode aparecer como aproximação, mas a confiança deve ficar limitada pela cobertura real da descrição.

Se não existir uma correspondência histórica suficientemente segura, o módulo mostra a indicação `Sem correspondência histórica Primavera suficientemente segura.` e não sugere automaticamente artigos do catálogo. O catálogo continua disponível como apoio manual para pesquisar/adicionar artigos quando o utilizador decide fazê-lo.

No detalhe da correspondência, a tabela apresenta os artigos usados no documento histórico. O campo **Características** mostra, abaixo da tabela, as características técnicas dos artigos quando estas existem no Primavera. As características são comparadas visualmente com a Descrição Específica atual: termos coincidentes aparecem a verde e termos não encontrados aparecem a vermelho. Quando há vários artigos com características, os blocos ficam separados por uma linha para distinguir o fim de cada artigo.

**Figura 6 - Correspondência Primavera**

![Correspondência Primavera](screenshots/presc/presc-matching.png)

**Figura 7 - Lista de correspondências Primavera**

![Lista de correspondências Primavera](screenshots/presc/presc-matching-list-overview.png)

**Figura 8 - Detalhe expandido da correspondência**

![Detalhe expandido da correspondência](screenshots/presc/presc-matching-detail-expanded.png)

## 9. Processos Automáticos

- Renderização de PDF para preview.

- OCR fallback quando texto normal é insuficiente.

- Numeração automática de linhas.

- Limpeza de campos Primavera quando a linha é editada.

- Pesquisa de sugestões históricas no Primavera.

- Agrupamento por marca/modelo quando configurado.

- Consulta do próximo número documental.

- Redação de mensagens sensíveis.

**Figura 9 - Agrupamento de itens**

![Agrupamento de itens](screenshots/presc/presc-grouping.png)

**Figura 10 - Item guardado no documento**

![Item guardado no documento](screenshots/presc/presc-item-saved-state.png)

## 10. Erros e Validações

| Problema | Causa provável | Solução |
| --- | --- | --- |
| Extração vazia | PDF sem texto ou OCR indisponível. | Validar OCR/qualidade. |
| Código em falta | OCR falhou ou documento incompleto. | Preencher manualmente. |
| Sem correspondência histórica | Histórico sem confiança suficiente. | Pesquisar catálogo manualmente ou inserir artigo manualmente. |
| Linha final sem quantidade | Campo obrigatório em falta. | Preencher quantidade. |
| Documento já existe | Número repetido no Primavera. | Confirmar substituição ou alterar. |

**Figura 11 - Confirmação de substituição de documento**

![Confirmação de substituição de documento](screenshots/presc/presc-popup-confirm-replace.png)

## 11. Notificações

| Tipo | Exemplo | Ação |
| --- | --- | --- |
| Informação | Linha gravada em Documento Primavera. | Prosseguir. |
| Aviso | Seleciona primeiro um item extraído. | Escolher linha. |
| Erro | Falha ao estruturar dados. | Rever PDF/OCR. |
| Confirmação | Documento já existe. | Confirmar só se aplicável. |

**Figura 12 - Mensagem de sucesso após geração**

![Mensagem de sucesso após geração](screenshots/presc/presc-popup-success-generated.png)

## 12. Exemplos Práticos

### 12.1 Prescrição normal

1. Importar documento.

1. Rever designação/descrição.

1. Ver correspondência histórica.

1. Guardar grupo.

1. Gerar Documento Primavera.

### 12.2 Item não extraído

1. Clicar em `Adicionar linha`.

1. Preencher código/designação/descrição.

1. Executar correspondência.

1. Guardar grupo.

**Figura 13 - Documento Primavera gerado**

![Documento Primavera gerado](screenshots/presc/presc-erp-document-generated.png)

## 13. Passo a Passo Detalhado

1. Abrir `Doc2Data`.

1. Selecionar `Prescrições`.

1. Clicar em `Importar documento`.

1. Escolher prescrição.

1. Confirmar preview.

1. Rever grelha.

1. Corrigir campos.

1. Clicar em `Ver correspondência`.

1. Rever sugestões históricas.

1. Guardar grupos.

1. Rever Documento Primavera.

1. Validar ligação.

1. Gerar.

## 14. Boas Práticas

- Confirmar o PDF antes de importar/processar.

- Rever designação e descrição linha a linha.

- Usar seleção no preview para corrigir texto.

- Não gerar com linhas incompletas.

- Validar Primavera antes do passo final.

## 15. Cenários de Utilização

| Cenário | Procedimento |
| --- | --- |
| Prescrição legível | Extrair e rever. |
| PDF digitalizado | Confirmar OCR. |
| Produto sem correspondência histórica | Pesquisar catálogo manualmente. |
| Item extra em PDF | Adicionar linha manual. |

## 16. FAQ

### Posso corrigir manualmente?

Sim. Depois deve atualizar correspondência.

### Posso gerar sem Primavera?

A geração automática exige Primavera. Sem ligação, pode rever/exportar conforme configuração.

### O que acontece às descrições longas?

Podem ser divididas em blocos para respeitar o limite configurado.

## 17. Troubleshooting

| Problema | Solução |
| --- | --- |
| PDF não abre | Confirmar formato e permissões. |
| OCR falha | Validar credenciais e rede. |
| Correspondência fraca | Melhorar a descrição específica e voltar a comparar com o histórico. |
| Geração bloqueada | Corrigir linhas finais. |

**Prints associados neste manual:** `../screenshots/presc/`.
