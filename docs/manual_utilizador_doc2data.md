# Manual do Utilizador - Módulo Plataforma Doc2Data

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
| Módulo | Plataforma / Entrada Doc2Data |
| Código funcional | `doc2data` |
| Versão | v2.0.0 |
| Data | 26/05/2026 |
| Empresa | iDataClinic |
| Logotipo | [Reservado para logotipo da iDataClinic/cliente] |

**Print sugerido:** `docs/screenshots/home/Home.png`

## 2. Introdução do Módulo

O módulo Plataforma Doc2Data corresponde à entrada principal da aplicação. É responsável por apresentar o produto, aplicar branding, disponibilizar módulos ativos, encaminhar utilizadores para fluxos operacionais e servir como ponto de partida para documentação e suporte.

Este módulo não trata diretamente documentos de negócio. A sua função é orientar o utilizador para o módulo correto e garantir que a aplicação inicia com configuração coerente.

## 3. Objetivo Funcional

Objetivos:

- abrir a aplicação em ambiente controlado;

- apresentar módulos disponíveis;

- aplicar nome do produto, submarca e logotipos;

- disponibilizar navegação para Prescrições, Concursos e Relatórios;

- bloquear ou informar quando um módulo não está disponível;

- manter uma experiência uniforme para todos os tipos documentais;

- apoiar onboarding e suporte inicial.

## 4. Fluxo Operacional

```text
Executar Doc2Data.exe
  -> Carregar recursos/branding
  -> Mostrar ecrã inicial
  -> Utilizador escolhe módulo
  -> Controller do módulo é criado
  -> Janela do módulo abre
  -> Voltar ao início quando necessário

```

## 5. Funcionalidades

| Funcionalidade | Descrição |
| --- | --- |
| Ecrã inicial | Mostra a plataforma e módulos disponíveis. |
| Navegação por módulos | Encaminha para `presc`, `conc` ou `relat`. |
| Branding | Aplica nome, submarca, ícones e logotipo. |
| Tratamento de módulo desconhecido | Mostra aviso quando o código do módulo não existe. |
| Mensagens de disponibilidade | Informa quando um módulo está previsto mas ainda indisponível. |
| Retorno à plataforma | Permite voltar ao ecrã inicial a partir dos módulos. |
| Ligação a suporte/documentação | Centraliza orientação inicial para utilizador. |

## 6. Campos e Formulários

O módulo Plataforma não tem formulário transacional. Os elementos visuais mais relevantes são:

| Elemento | Função |
| --- | --- |
| Nome do produto | Identifica a aplicação ativa. |
| Submarca | Identifica fornecedor ou variante do cliente. |
| Cartões/botões de módulo | Permitem entrar em cada fluxo documental. |
| Área de suporte | Encaminha para ajuda ou contacto. |
| Indicadores visuais | Representam etapas PDF, OCR, estrutura, dados e integração. |

## 7. Regras de Validação

| Regra | Comportamento |
| --- | --- |
| Módulo deve existir | Se o código não existir, a aplicação mostra aviso. |
| Módulo deve estar implementado | Se estiver registado mas indisponível, mostra mensagem informativa. |
| Controller deve iniciar sem erro | Erros de configuração do módulo são apresentados ao utilizador. |
| Branding opcional | Se o logotipo não existir, a interface continua funcional. |

## 8. Regras de Negócio

- O utilizador deve escolher o módulo de acordo com o documento.

- Prescrições, Concursos e Relatórios não devem ser usados de forma cruzada.

- A plataforma não guarda documentos nem credenciais.

- A disponibilidade dos módulos depende da configuração do cliente.

- Erros no arranque do módulo devem ser comunicados sem expor credenciais.

## 9. Processos Automáticos

### 9.1 Carregamento de recursos

No arranque são resolvidos caminhos para assets, ícones e logotipo. Quando um recurso não está disponível, a aplicação usa fallback visual.

### 9.2 Criação do controller

Ao clicar num módulo, a plataforma cria o controller correspondente. Se ocorrer erro, a janela principal apresenta mensagem crítica com a descrição sanitizada.

### 9.3 Gestão de navegação

Quando o utilizador volta ao início, o controller ativo é limpo e a plataforma volta a ser apresentada.

## 10. Erros e Validações

| Situação | Mensagem esperada | Ação |
| --- | --- | --- |
| Módulo desconhecido | `Módulo desconhecido` | Confirmar configuração ou versão. |
| Módulo indisponível | Informação de disponibilidade futura | Usar outro módulo ou contactar suporte. |
| Erro ao abrir módulo | Mensagem crítica Doc2Data | Validar configuração/runtime. |
| Ícone/logotipo em falta | Sem bloqueio | Confirmar assets se necessário. |

## 11. Notificações

Tipos:

- informação: módulo indisponível ou ação não crítica;

- aviso: módulo desconhecido;

- erro crítico: falha ao criar controller ou configuração inválida.

## 12. Exemplos Práticos

### 12.1 Abrir Prescrições

1. Abrir `Doc2Data.exe`.

1. Selecionar `Prescrições`.

1. Confirmar abertura do módulo.

1. Seguir o manual `docs/Manuals/manual_utilizador_presc.md`.

### 12.2 Abrir Concursos Públicos

1. Abrir aplicação.

1. Selecionar `Concursos Públicos`.

1. Usar a lupa para abrir/analisar o PDF.

1. Seguir `docs/Manuals/manual_utilizador_conc.md`.

### 12.3 Abrir Relatórios

1. Abrir aplicação.

1. Selecionar `Relatórios de Avaliação`.

1. Importar relatório e abrir OrderForm.

1. Seguir `docs/Manuals/manual_utilizador_relat.md`.

## 13. Passo a Passo Detalhado

### 13.1 Iniciar aplicação

1. Confirmar que a pasta de instalação existe:

```text
C:\Apps\iDataClinic\Doc2Data

```

1. Executar:

```text
C:\Apps\iDataClinic\Doc2Data\Doc2Data.exe

```

1. Aguardar abertura do ecrã inicial.

### 13.2 Escolher módulo

1. Identificar o tipo de documento.

1. Clicar no módulo adequado.

1. Confirmar que o ecrã do módulo abre.

Tabela de escolha:

| Documento | Módulo correto |
| --- | --- |
| Prescrição | Prescrições |
| Caderno/mapa/concurso | Concursos Públicos |
| Relatório + OrderForm | Relatórios de Avaliação |

### 13.3 Voltar ao início

Quando disponível, usar o botão de retorno/início do módulo. A plataforma volta a apresentar os módulos.

## 14. Boas Práticas

- Confirmar o tipo de documento antes de escolher módulo.

- Não tentar processar concurso no módulo de prescrição.

- Manter o atalho do Ambiente de Trabalho apontado para `Doc2Data.exe`.

- Executar diagnóstico se o ecrã inicial abre mas os módulos falham.

- Contactar suporte quando aparecer erro crítico no arranque.

## 15. Cenários de Utilização

| Cenário | Procedimento |
| --- | --- |
| Utilizador novo | Abrir plataforma e consultar manual geral. |
| Cliente com vários módulos | Selecionar módulo conforme documento. |
| Módulo não aparece | Validar `modulos_ativos` em `cliente.json`. |
| Erro ao abrir módulo | Confirmar configuração, runtime e logs. |
| Atualização concluída | Abrir plataforma e testar cada módulo ativo. |

## 16. FAQ

### O módulo Doc2Data processa PDFs?

Não diretamente. Ele encaminha para os módulos que processam documentos.

### Porque aparece um módulo indisponível?

Pode estar registado para ativação futura ou existir na configuração sem controller operacional.

### Posso alterar os módulos visíveis?

Sim, através da configuração do cliente, por administrador autorizado.

### O ecrã inicial precisa de internet?

Não para abrir. Internet só é necessária para serviços externos como OCR cloud ou suporte.

## 17. Troubleshooting

| Problema | Causa provável | Solução |
| --- | --- | --- |
| O atalho não abre | Caminho errado ou instalação incompleta. | Apontar para `C:\Apps\iDataClinic\Doc2Data\Doc2Data.exe`. |
| Módulo dá erro ao abrir | Configuração inválida. | Validar `cliente.json`, `manifest.json`, `mappings.json` e `regras.yaml`. |
| Módulo não aparece | Não está ativo no perfil do cliente. | Rever `modulos_ativos`. |
| Logotipo não aparece | Asset ausente. | Validar pasta `assets`. |
| Plataforma abre mas ERP falha | Problema não é da plataforma, é do módulo/integração. | Executar diagnóstico Primavera. |
