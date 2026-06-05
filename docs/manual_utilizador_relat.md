# Manual do Utilizador - Módulo Relatórios de Avaliação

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
| Módulo | Relatórios de Avaliação |
| Código | `relat` |
| Versão | v2.0.0 |
| Data | 26/05/2026 |
| Empresa | iDataClinic |
| Logotipo | [Reservado para logotipo da iDataClinic/cliente] |

## 2. Introdução do Módulo

O módulo Relatórios de Avaliação trata relatórios e OrderForms associadas. Extrai contexto do relatório, lê artigos da OrderForm, permite revisão operacional e prepara a geração de Documento Primavera.

## 3. Objetivo Funcional

- Importar relatório de avaliação.

- Extrair `Equipamento` e `Justificação`.

- Abrir OrderForm relacionada.

- Extrair artigos, descrições, PVP2, marcas e modelos.

- Selecionar linhas válidas.

- Integrar/preparar Documento Primavera.

- Gerar documento quando a ligação ERP está válida.

## 4. Fluxo Operacional

```text
Importar Relatório
  -> Confirmar contexto
  -> Abrir OrderForm
  -> Extrair artigos
  -> Rever grelha
  -> Selecionar/Integrar
  -> Documento Primavera
  -> Gerar

```

## 5. Funcionalidades

| Funcionalidade | Descrição |
| --- | --- |
| Importar Relatório | Abre o PDF principal e extrai contexto. |
| Preview | Permite validar relatório e OrderForm. |
| Abrir PDF | Seleciona OrderForm associada. |
| Extrair | Lê artigos da OrderForm. |
| Grelha editável | Permite corrigir artigo, descrição, PVP2, marca e modelo. |
| Seleção | Permite marcar linhas a considerar. |
| Integrar | Prepara dados para Documento Primavera. |
| Exportação | CSV/XLSX. |
| Geração Primavera | Cria documento final quando configurado. |

## 6. Campos e Formulários

| Campo | Obrigatório | Uso |
| --- | --- | --- |
| Equipamento | Recomendado | Contexto do relatório. |
| Justificação | Recomendado | Texto justificativo. |
| Artigo | Sim na OrderForm | Código base da linha. |
| Descrição | Recomendado | Descritivo do artigo. |
| PVP2 | Recomendado | Preço de referência. |
| Marca | Recomendado | Agrupamento/correspondência. |
| Modelo | Recomendado | Agrupamento/correspondência. |
| Página | Recomendado | Origem da linha. |

Documento Primavera:

| Campo | Regra |
| --- | --- |
| Artigo | Obrigatório em linhas de artigo. |
| Descrição | Obrigatória se não houver artigo. |
| Quantidade | Obrigatória quando há artigo. |
| Preço | Não pode ser negativo. |
| Série/Tipo | Valores de configuração, normalmente `2026` e `AVR`. |

## 7. Regras de Validação

- A OrderForm deve ser aberta antes de extrair.

- O campo `codigo/artigo` é obrigatório para linhas extraídas.

- Só linhas válidas devem ser integradas.

- Linha final deve ter artigo ou descrição.

- Linha com artigo exige quantidade válida.

- Quantidade deve ser maior que zero.

- Preço não pode ser negativo.

- PVP2 e preços vindos da OrderForm ou do Primavera devem usar a regra central de normalização monetária, aceitando ponto de milhar, vírgula decimal, símbolo de euro e espaços.

- Valores apresentados ou gravados devem manter duas casas decimais.

- Documento final vazio bloqueia geração.

## 8. Regras de Negócio

| Regra | Descrição |
| --- | --- |
| R1 | Relatório e OrderForm devem pertencer ao mesmo processo. |
| R2 | O relatório deve ser importado antes da preparação final. |
| R3 | A extração da OrderForm exige revisão humana. |
| R4 | Linhas incompletas não devem ser integradas. |
| R5 | Geração Primavera depende de validação e ligação ERP. |
| R6 | Documento existente exige confirmação quando configurado. |

### 8.1 Confiança e correspondência histórica

A percentagem apresentada no histórico Primavera representa o grau de confiança da correspondência entre a informação extraída do relatório/OrderForm atual e dados encontrados em documentos anteriores no Primavera.

Esta percentagem não significa que essa percentagem exata de palavras seja igual. Também não representa uma garantia absoluta de que o artigo é o mesmo. Trata-se de uma pontuação calculada pelo sistema com base em vários sinais técnicos.

Nos Relatórios de Avaliação, a correspondência histórica tem regra própria. A confiança considera três blocos principais:

- marca;

- modelo;

- artigos.

A fórmula funcional é:

```text
Score = 30 x marca_score + 35 x modelo_score + 35 x artigos_score

```

Marca e modelo não são filtros obrigatórios. Se estiverem ausentes no item atual ou no histórico, não bloqueiam e não penalizam diretamente. Se existirem nos dois lados e forem diferentes, reduzem bastante a confiança.

Regras principais:

- marca igual normalizada conta como `1.00`;

- marca diferente conta como `0.00`;

- modelo igual conta como `1.00`;

- modelo contido ou da mesma família pode contar parcialmente;

- modelo claramente diferente conta como `0.00`;

- artigos são calculados por `iguais / (iguais + 2 x faltam + extra)`;

- artigos em falta penalizam mais do que artigos extra.

Cada sugestão histórica deve ter a sua própria contagem de artigos iguais, em falta e extra. Uma sugestão não deve herdar números de outra sugestão, mesmo que venha do mesmo documento histórico.

O resumo apresentado em correspondência deve privilegiar diagnóstico curto, por exemplo: `Score 77%`, `Marca=1.00`, `Modelo=0.85`, `Artigos=6 iguais, 0 faltam, 1 extra`. A descrição encontrada deve resumir documento, score, marca encontrada, modelo encontrado e artigos, sem repetir todo o detalhe técnico da correspondência.

A marca e o modelo selecionados no topo do módulo são os valores usados para trabalhar a integração e a pesquisa histórica. Se o utilizador escolher outro modelo disponível, esse modelo passa a ser a referência para a integração.

Quando os artigos não têm características registadas no Primavera, o campo de características deve ficar vazio e pode indicar `Artigos sem características no Primavera`. A descrição completa vinda do histórico pode ser consultada separadamente e só deve ser usada nas características quando o utilizador escolher explicitamente `Usar descrição do histórico`.

Quando existe uma característica Primavera real para comparar, a comparação visual pode destacar diferenças. Quando não existe característica e o sistema apenas apresenta a descrição completa do histórico, essa área deve ser tratada como texto informativo, sem vermelho/verde de comparação.

Quando o módulo recorre ao histórico Primavera central como fallback textual, pode beneficiar também da comparação por tokens técnicos iguais, tokens em falta, tokens extra, sequência técnica, ordem geral e prefixo técnico. A fórmula textual de referência é `Score = 100 x (M + S + P) / (M + S + P + 1.2F + 0.5E) x O`, mas esta regra não substitui a regra própria dos Relatórios.

## 9. Processos Automáticos

- Extração de contexto do relatório.

- Leitura de PDF/imagem da OrderForm.

- OCR fallback quando texto normal não é suficiente.

- Normalização de colunas da grelha.

- Atualização de listas de marca/modelo.

- Aplicação da marca/modelo selecionados como referência da integração.

- Sugestões Primavera por artigo e descrição.

- Contagem independente de artigos por sugestão histórica.

- Separação entre características Primavera e descrição completa do histórico.

- Consulta de próximo número documental.

- Redação de mensagens sensíveis.

## 10. Erros e Validações

| Mensagem/problema | Causa provável | Solução |
| --- | --- | --- |
| Falha ao importar relatório | PDF inválido/protegido. | Confirmar ficheiro. |
| Abre primeiro uma OrderForm | Extração sem OrderForm. | Abrir OrderForm. |
| Extração sem itens | OCR/estrutura insuficiente. | Validar OCR ou corrigir manualmente. |
| Linha sem artigo | Código não reconhecido. | Preencher ou remover linha. |
| Não há linhas válidas | Seleção/grelha incompleta. | Rever e selecionar linhas. |
| Erro Primavera | SQL/ODBC/credenciais. | Executar diagnóstico. |

## 11. Notificações

| Tipo | Exemplo | Ação |
| --- | --- | --- |
| Informação | Imagem/PDF aberto. | Prosseguir. |
| Aviso | Seleciona primeiro linhas válidas. | Corrigir seleção. |
| Erro | Falha ao criar documento. | Validar log e suporte. |
| Confirmação | Documento já existe. | Confirmar apenas se aplicável. |

## 12. Exemplos Práticos

### 12.1 Relatório com OrderForm normal

1. Importar relatório.

1. Confirmar equipamento/justificação.

1. Abrir OrderForm.

1. Extrair artigos.

1. Rever PVP2, marca e modelo.

1. Integrar e gerar.

### 12.2 OrderForm com artigo em falta

1. Extrair.

1. Identificar linha sem artigo.

1. Preencher manualmente ou remover.

1. Integrar novamente.

## 13. Passo a Passo Detalhado

1. Abrir `Doc2Data`.

1. Selecionar `Relatórios de Avaliação`.

1. Clicar em `Importar Relatório`.

1. Selecionar PDF.

1. Confirmar contexto extraído.

1. Clicar em `Abrir PDF`.

1. Selecionar OrderForm.

1. Clicar em `Extrair`.

1. Rever grelha.

1. Selecionar linhas.

1. Clicar em `Integrar`.

1. Rever Documento Primavera.

1. Validar ligação.

1. Gerar documento.

## 14. Boas Práticas

- Nunca misturar relatório e OrderForm de processos diferentes.

- Confirmar visualmente o preview.

- Rever artigo e PVP2 antes de integrar.

- Selecionar só linhas que devem seguir.

- Guardar prints de erros.

## 15. Cenários de Utilização

| Cenário | Procedimento |
| --- | --- |
| OrderForm bem estruturada | Extrair e rever grelha. |
| PDF digitalizado | Confirmar OCR. |
| Artigos incompletos | Corrigir manualmente. |
| Geração bloqueada | Corrigir linhas finais. |

## 16. FAQ

### Posso extrair sem relatório?

Não é recomendado, porque o relatório dá contexto ao processo.

### O que é PVP2?

É o valor/preço associado ao artigo conforme fonte ou Primavera.

### O que acontece se os artigos não tiverem características no Primavera?

O campo de características fica vazio e pode mostrar a indicação `Artigos sem características no Primavera`. A descrição completa do histórico não é aplicada automaticamente; só é usada se o utilizador escolher essa opção.

### Posso remover linhas?

Sim, quando não pertencem ao processo ou são ruído de extração.

## 17. Troubleshooting

| Problema | Solução |
| --- | --- |
| Contexto não foi extraído | Preencher manualmente ou validar PDF. |
| OrderForm não gera itens | Validar OCR e qualidade. |
| Integração bloqueada | Confirmar seleção e artigo. |
| Primavera indisponível | Validar ODBC, SQL e credenciais. |

**Prints sugeridos:** `docs/screenshots/relat/relat-upload.png`, `docs/screenshots/relat/relat-extraction.png`, `docs/screenshots/relat/relat-erp-document.png`.
