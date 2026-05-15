# Mapa Operacional Interativo | O Rei do Sabor

Ferramenta digital responsiva para apresentação de encerramento da Unidade Curricular de Armazenagem.

## Objetivo educacional

Apresentar, de forma visual e interativa, como uma operação alimentícia organiza processos de negócio, suprimentos, recebimento, armazenagem, controle documental, movimentação de matériais, embalagens e segurança operacional.

## Empresa simulada

**O Rei do Sabor** é uma empresa fictícia do ramo alimentício especializada em frango assado, cortes assados e produtos prontos para consumo. A operação atende clientes finais, delivery, eventos e parceiros B2B em Guarulhos/SP.

Todos os dados usados no site sao simulados e possuem finalidade didatica.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- Bootstrap 5 via CDN
- Bootstrap Icons via CDN
- Chart.js via CDN
- Mermaid.js via CDN

## Estrutura de arquivos

```text
/index.html
/css/style.css
/js/app.js
/js/dados.js
/assets/logo.png
/README.md
```

O site tenta carregar `assets/logo-rei-do-sabor.png`. Caso esse arquivo não exista, usa automaticamente `assets/logo.png`.

## Como executar localmente

Abra o arquivo `index.html` diretamente no navegador.

Não há backend, banco de dados ou API externa. Os dados simulados ficam em `js/dados.js`.

## Como usar em apresentação

1. Inicie pela pagina inicial e explique o contexto da empresa.
2. Use os cards para navegar entre os 6 módulos.
3. Abra os modais dos cards para detalhar exemplos aplicados.
4. Demonstre os simuladores de divergência, etiqueta, saldo, unitização e EPIs.
5. Finalize no Painel Síntese da Operação e no mini quiz.

## Módulos

1. **Negócio e posicionamento**: ideia de negócio, objetivo, missão, visão, valores e SWOT.
2. **Estrutura organizacional**: organograma, funções, responsabilidades e simulação de decisão.
3. **Cadeia de suprimentos**: fornecedores, SLA, lead time, riscos e mapa da cadeia.
4. **Documentos e sistema de controle**: fluxo documental, tabela de documentos, padroes e geradores.
5. **Recebimento, controle e armazenagem**: conferência quantitativa, qualitativa, divergências, etiquetas e controle de entrada/saída.
6. **Movimentação, embalagem e segurança**: embalagens, equipamentos, unitização/desunitização e checklist de EPIs.

## Uso didático recomendado

Indicado para curso técnico de Logística, Armazenagem, Operações Alimentícias, Controle de Estoque, Recebimento de Mercadorias e Segurança Operacional.

O material apoia discussões sobre rastreabilidade, padronização documental, FEFO, controle de temperatura, responsabilidade por setor, riscos logísticos e tomada de decisão operacional.
