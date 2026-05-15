const dadosReiDoSabor = {
  institucionais: {
    nomeEmpresa: "O Rei do Sabor",
    slogan: "Assados com controle, sabor e padrão profissional.",
    missão: "Oferecer alimentos de qualidade, preparados com dedicação e sabor autêntico, valorizando o atendimento humanizado e a eficiência em cada etapa, da produção a entrega.",
    visão: "Ser reconhecida como referência na cidade em experiências gastronômicas que unem sabor autêntico, atendimento humanizado e excelência em cada detalhe, tornando-se a primeira escolha dos clientes.",
    valores: ["Qualidade nos alimentos", "Atendimento eficiente", "Sustentabilidade", "Trabalho em equipe", "Comprometimento", "Segurança alimentar", "Padronização", "Organização", "Responsabilidade operacional"],
    propostaDeValor: "Frango assado e cortes prontos para consumo com rastreabilidade, atendimento ágil e padrão técnico de armazenagem.",
    publicosAtendidos: ["Famílias", "Trabalhadores da região", "Clientes de fim de semana", "Restaurantes", "Mercados", "Lanchonetes", "Buffets", "Eventos corporativos"]
  },
  indicadoresRapidos: [
    { rótulo: "Tópicos logísticos", valor: 22 },
    { rótulo: "Módulos interativos", valor: 6 },
    { rótulo: "Setores organizacionais", valor: 4 },
    { rótulo: "Fornecedores estratégicos", valor: 3 },
    { rótulo: "Fluxos operacionais", valor: 5 },
    { rótulo: "Checklist de segurança", valor: 1 },
    { rótulo: "Painel operacional", valor: 1 }
  ],
  módulos: [
    { id: "negócio", titulo: "Negócio e posicionamento", resumo: "Da ideia empresarial a análise de mercado.", alerta: "Sem posicionamento claro, a logística vira apenas reação a problemas." },
    { id: "estrutura", titulo: "Estrutura organizacional", resumo: "Funções, responsabilidades e decisões por setor.", alerta: "Falha de responsabilidade gera retrabalho, atraso e erro documental." },
    { id: "suprimentos", titulo: "Cadeia de suprimentos", resumo: "Fornecedores, SLA, abastecimento e riscos.", alerta: "O menor preço pode custar caro se causar ruptura ou perda de qualidade." },
    { id: "documentos", titulo: "Documentos e controle", resumo: "Fluxo documental, sistema interno e padronização.", alerta: "Documento incompleto quebra a rastreabilidade do lote." },
    { id: "recebimento", titulo: "Recebimento e armazenagem", resumo: "Conferência, divergências, etiquetas e saldo.", alerta: "Produto recebido sem conferência pode contaminar estoque, custo e cliente." },
    { id: "movimentação", titulo: "Movimentação e segurança", resumo: "Embalagens, equipamentos, unitização e EPIs.", alerta: "Segurança operacional é parte do controle de qualidade." }
  ],
  organograma: [
    {
      nome: "Gabriela",
      cargo: "CEO",
      setor: "Direção",
      função: "Define estratégia, aprova melhorias e acompanha resultados.",
      responsabilidades: ["Aprovar fornecedores críticos", "Acompanhar indicadores", "Priorizar investimentos", "Garantir padrão da marca"],
      decisões: ["Expandir atendimento B2B", "Contratar equipamento", "Revisar políticas de compra"],
      documentos: ["Relatório gerencial", "Contratos", "Indicadores", "Plano de ação"],
      indicadores: ["Margem", "Satisfação", "Ruptura", "Não conformidades"],
      riscos: "Decisões tardias podem manter gargalos e elevar perdas.",
      exemplo: "Aprova compra de câmara fria quando a demanda de eventos aumenta."
    },
    {
      nome: "Marcelo",
      cargo: "Logística",
      setor: "Operações",
      função: "Controla recebimento, armazenagem, estoque, fornecedores, movimentação e segurança.",
      responsabilidades: ["Receber mercadorias", "Conferir quantidade e qualidade", "Atualizar estoque", "Liberar armazenagem"],
      decisões: ["Recusar carga", "Registrar não conformidade", "Acionar fornecedor"],
      documentos: ["Checklist", "Romaneio", "Registro de entrada", "Etiqueta de lote"],
      indicadores: ["Pontualidade", "Temperatura", "Acuracidade", "Ruptura"],
      riscos: "Falha no recebimento pode gerar perda sanitária e erro de estoque.",
      exemplo: "Identifica temperatura inadequada e bloqueia o lote antes da armazenagem."
    },
    {
      nome: "Adryel",
      cargo: "Marketing e Administração",
      setor: "Comercial e Administrativo",
      função: "Divulga produtos, acompanha demanda e também apoia a administração de documentos, registros e controles.",
      responsabilidades: ["Campanhas", "Pesquisa de demanda", "Comunicação com clientes", "Apoio a eventos", "Organização administrativa", "Conferência de registros"],
      decisões: ["Promoção de fim de semana", "Previsão de demanda", "Divulgação B2B", "Apoio na regularização documental"],
      documentos: ["Calendário promocional", "Pedidos de evento", "Relatório de demanda", "Nota fiscal", "Registros administrativos"],
      indicadores: ["Pedidos", "Conversão", "Retorno de campanha", "Picos de demanda", "Documentos pendentes"],
      riscos: "Campanha ou registro administrativo sem alinhamento pode gerar demanda acima da capacidade e falhas de controle.",
      exemplo: "Informa a Logística sobre encomendas grandes e apoia a Administração na organização dos documentos da operação."
    },
    {
      nome: "Elisabete",
      cargo: "Administração",
      setor: "Administrativo",
      função: "Controla notas fiscais, pagamentos, contratos, registros e arquivos.",
      responsabilidades: ["Validar documentos", "Arquivar registros", "Controlar pagamentos", "Apoiar regularização"],
      decisões: ["Solicitar correção de NF", "Liberar pagamento", "Organizar arquivo digital"],
      documentos: ["Nota fiscal", "Pedido de compra", "Contrato", "Ficha de não conformidade"],
      indicadores: ["Documentos pendentes", "Erros fiscais", "Prazo de arquivo", "Custos"],
      riscos: "Erro fiscal pode impedir pagamento, rastreio e auditoria.",
      exemplo: "Solicita carta de correção quando a NF chega com quantidade incorreta."
    }
  ],
  fornecedores: [
    { nome: "Aurora", categoria: "Frangos", leadTime: 1, pedidoMínimo: "80 kg", preço: "R$ 11,90/kg", frequência: "Diária até 9h", sla: 96, risco: 18, pesoCaixa: "20 kg", observação: "Fornecedor principal para frangos frescos e cortes." },
    { nome: "Vita Frangos", categoria: "Frangos", leadTime: 2, pedidoMínimo: "60 kg", preço: "R$ 12,40/kg", frequência: "3x por semana", sla: 92, risco: 26, pesoCaixa: "18 kg", observação: "Alternativa para cortes especiais e congelados." },
    { nome: "Montanhês Alimentos", categoria: "Frangos", leadTime: 3, pedidoMínimo: "120 kg", preço: "R$ 10,95/kg", frequência: "Semanal", sla: 88, risco: 34, pesoCaixa: "20 kg", observação: "Bom custo para reposição planejada." },
    { nome: "Distribuidor de embalagens", categoria: "Embalagens", leadTime: 7, pedidoMínimo: "500 unidades", preço: "R$ 0,42/un", frequência: "Quinzenal", sla: 90, risco: 30, pesoCaixa: "8 kg", observação: "Atende bandejas, sacolas, lacres e térmicas." },
    { nome: "Atacado local", categoria: "Temperos e carvão", leadTime: 2, pedidoMínimo: "R$ 300", preço: "Variável", frequência: "Semanal", sla: 86, risco: 22, pesoCaixa: "Diverso", observação: "Tempero, condimentos, sal grosso e carvão." }
  ],
  cadeia: {
    etapas: ["Fornecedores", "Recebimento", "Conferência", "Armazenagem", "Preparação", "Assamento", "Embalagem", "Expedição", "Cliente final / B2B / Eventos"],
    insumos: [
      { item: "Frangos frescos", origem: "Fornecedor parceiro/aviário", reposição: "Entrega diária até 9h", indicador: "Temperatura e pontualidade" },
      { item: "Temperos e condimentos", origem: "Atacado local", reposição: "Reposição semanal", indicador: "Disponibilidade" },
      { item: "Embalagens e carvão", origem: "Distribuidor especializado", reposição: "Entrega quinzenal", indicador: "Ausência de ruptura" }
    ],
    indicadores: ["Pontualidade", "Ruptura", "Conformidade", "Temperatura", "Documentação"]
  },
  documentos: [
    ["Pedido de compra", "Administração", "Antes da compra", "Fornecedor, produto, quantidade, prazo", "Compra incorreta", "Digital"],
    ["Nota fiscal", "Administração", "No recebimento", "CNPJ, itens, valores, impostos", "Erro fiscal", "Físico e digital"],
    ["Romaneio", "Logística", "Na entrega", "Volumes, caixas e lotes", "Conferência incompleta", "Digital"],
    ["Checklist de recebimento", "Logística", "Na conferência", "Temperatura, validade, integridade", "Entrada sem critério", "Digital"],
    ["Laudo/certificado sanitário", "Administração", "Homologação/recebimento", "Validade e emissor", "Risco sanitário", "Digital"],
    ["Registro de temperatura", "Logística", "Recebimento e armazenagem", "Valor, unidade e horário", "Perda de qualidade", "Digital"],
    ["Ficha de não conformidade", "Logística", "Quando há divergência", "Ocorrência, causa, ação", "Problema sem tratativa", "Digital"],
    ["Etiqueta de lote", "Logística", "Após liberar entrada", "SKU, lote, validade, local", "Sem rastreabilidade", "Físico"],
    ["Registro de entrada", "Logística", "Após recebimento", "Data, lote, saldo", "Estoque errado", "Sistema"],
    ["Registro de saída", "Logística", "Na separação/expedição", "Pedido, lote, quantidade", "Baixa incorreta", "Sistema"],
    ["Inventário", "Logística", "Contagem periodica", "Saldo físico e sistêmico", "Divergência oculta", "Sistema"],
    ["Ordem de separação", "Logística", "Antes da expedição", "Produto, lote, quantidade", "Pedido errado", "Digital"],
    ["Comprovante de entrega", "Expedição", "Após entrega", "Cliente, data, assinatura", "Entrega não comprovada", "Digital"]
  ],
  fluxos: {
    documental: ["Recebimento de documentos", "Registro no protocolo", "Classificação", "Tramitação interna", "Controle de acesso", "Arquivamento físico", "Arquivamento digital", "Backup", "Preservação e guarda", "Descarte/Eliminação"],
    operacional: ["Recebimento", "Armazenagem", "Separação", "Expedição", "Fluxo documental"],
    recebimento: ["Entrega chega", "Recepção da NF", "Verificação documental", "Conferência da mercadoria", "Conferência quantitativa", "Conferência qualitativa", "Temperatura", "Validade", "Registro de entrada", "Etiquetagem", "Armazenagem", "Atualização do sistema"]
  },
  divergências: [
    { tipo: "Quantidade menor", ação: "Registrar diferença e acionar fornecedor", responsável: "Logística", documento: "Ficha de não conformidade", impacto: "Risco de ruptura", prevenção: "Conferência por pedido e romaneio" },
    { tipo: "Quantidade maior", ação: "Bloquear excedente até regularização", responsável: "Logística/Admin", documento: "Registro de ocorrência", impacto: "Custo e estoque incorreto", prevenção: "Confirmação previa de entrega" },
    { tipo: "Produto errado", ação: "Recusar ou segregar item", responsável: "Logística", documento: "Não conformidade", impacto: "Atraso na produção", prevenção: "Códigos padronizados no pedido" },
    { tipo: "NF incorreta", ação: "Solicitar correção fiscal", responsável: "Administração", documento: "Carta de correção", impacto: "Pagamento e arquivo bloqueados", prevenção: "Conferência antes da descarga" },
    { tipo: "Produto avariado", ação: "Fotografar, segregar e comunicar", responsável: "Logística", documento: "Relatório de avaria", impacto: "Perda e risco sanitário", prevenção: "Inspeção visual na doca" },
    { tipo: "Temperatura inadequada", ação: "Bloquear lote e avaliar devolução", responsável: "Logística", documento: "Registro de temperatura", impacto: "Risco a segurança alimentar", prevenção: "Termômetro calibrado e SLA claro" },
    { tipo: "Validade curta", ação: "Negociar troca ou aceitar com plano FEFO", responsável: "Logística/CEO", documento: "Aceite com ressalva", impacto: "Perda por vencimento", prevenção: "Prazo mínimo no pedido" },
    { tipo: "Falta de documentação", ação: "Receber com bloqueio ou recusar", responsável: "Administração", documento: "Protocolo pendente", impacto: "Sem rastreabilidade", prevenção: "Checklist documental por fornecedor" }
  ],
  códigos: [
    ["FRG-001", "Frango inteiro assado"],
    ["CTE-102", "Coxa e sobrecoxa"],
    ["ASA-103", "Asa temperada"],
    ["EMB-201", "Embalagem térmica"],
    ["TMP-301", "Tempero especial"],
    ["CAR-401", "Carvão"]
  ],
  embalagens: [
    { nome: "Saco personalizado", uso: "Venda balcão", produto: "Frango inteiro", beneficio: "Identidade visual", risco: "Vazamento e apresentação ruim" },
    { nome: "Embalagem térmica", uso: "Delivery", produto: "Assados quentes", beneficio: "Mantém temperatura", risco: "Perda sensorial" },
    { nome: "Bandeja com tampa", uso: "Porções e cortes", produto: "Cortes assados", beneficio: "Proteção e empilhamento", risco: "Contaminação cruzada" },
    { nome: "Caixa para transporte", uso: "B2B/eventos", produto: "Pedidos grandes", beneficio: "Unitização", risco: "Avaria no transporte" },
    { nome: "Filme plástico", uso: "Proteção temporária", produto: "Itens resfriados", beneficio: "Barreira física", risco: "Vedação insuficiente" },
    { nome: "Lacre de segurança", uso: "Expedição", produto: "Delivery e B2B", beneficio: "Integridade percebida", risco: "Violação sem evidência" },
    { nome: "Etiqueta adesiva", uso: "Identificação", produto: "Todos os lotes", beneficio: "Rastreabilidade", risco: "Perda de controle de lote" }
  ],
  equipamentos: [
    { nome: "Carrinho plataforma", area: "Recebimento", finalidade: "Transportar caixas", risco: "Esforço excessivo", exemplo: "Levar caixas da doca para conferência." },
    { nome: "Paleteira manual", area: "Armazenagem", finalidade: "Mover pallets", risco: "Queda de carga", exemplo: "Posicionar pallet na câmara fria." },
    { nome: "Paleteira elétrica", area: "Armazenagem", finalidade: "Mover cargas maiores", risco: "Acidente de circulação", exemplo: "Reposição em alto volume." },
    { nome: "Pratéleiras", area: "Armazenagem", finalidade: "Organizar itens", risco: "Mistura de lotes", exemplo: "Separar embalagens por tipo." },
    { nome: "Pallets", area: "Armazenagem", finalidade: "Unitizar carga", risco: "Contato com piso", exemplo: "Agrupar caixas de frango." },
    { nome: "Balança", area: "Recebimento", finalidade: "Conferir peso", risco: "Diferença quantitativa", exemplo: "Validar kg recebidos." },
    { nome: "Scanner", area: "Separação", finalidade: "Ler códigos", risco: "Erro de SKU", exemplo: "Baixar lote no sistema." },
    { nome: "Termômetro", area: "Segurança", finalidade: "Medir temperatura", risco: "Risco sanitário", exemplo: "Medir frango recebido." },
    { nome: "Impressora de etiquetas", area: "Recebimento", finalidade: "Identificar lote", risco: "Sem rastreabilidade", exemplo: "Imprimir etiqueta LOT-2026." },
    { nome: "Câmara fria", area: "Armazenagem", finalidade: "Conservar pereciveis", risco: "Perda de qualidade", exemplo: "Guardar cortes resfriados." },
    { nome: "Caixa térmica", area: "Expedição", finalidade: "Manter temperatura", risco: "Queda de padrão", exemplo: "Entregar pedido corporativo." },
    { nome: "Veiculo refrigerado/isotermico", area: "Expedição", finalidade: "Transportar com controle", risco: "Perda na entrega", exemplo: "Rota B2B com grandes volumes." }
  ],
  epis: [
    { nome: "Touca", função: "Manipulador de alimentos", finalidade: "Conter cabelos", risco: "Contaminação física", situação: "Preparo e embalagem" },
    { nome: "Mascara", função: "Manipulador de alimentos", finalidade: "Reduzir contaminação", risco: "Contaminação respiratória", situação: "Manipulação direta" },
    { nome: "Avental impermeavel", função: "Manipulador de alimentos", finalidade: "Proteger uniforme", risco: "Sujidade e umidade", situação: "Preparo" },
    { nome: "Luvas nitrílicas", função: "Manipulador de alimentos", finalidade: "Barreira higienica", risco: "Contaminação cruzada", situação: "Embalagem" },
    { nome: "Luva de malha de aco", função: "Cortador/preparador", finalidade: "Proteger a mao", risco: "Corte", situação: "Corte de produto" },
    { nome: "Luvas térmicas", função: "Operador de forno/grelha", finalidade: "Proteger do calor", risco: "Queimadura", situação: "Retirada do forno" },
    { nome: "Botas antiderrapantes", função: "Limpeza/higienização", finalidade: "Evitar quedas", risco: "Escorregamento", situação: "Piso úmido" },
    { nome: "Óculos de proteção", função: "Todos os colaboradores", finalidade: "Proteger olhos", risco: "Respingo", situação: "Higienização e corte" },
    { nome: "Protetor auricular", função: "Todos os colaboradores", finalidade: "Reduzir ruído", risco: "Dano auditivo", situação: "Equipamentos ruidosos" },
    { nome: "Mangotes", função: "Cortador/preparador", finalidade: "Proteger antebraço", risco: "Corte e contato", situação: "Preparação" },
    { nome: "Luvas de borracha", função: "Limpeza/higienização", finalidade: "Proteger contra químicos", risco: "Irritação e queimadura química", situação: "Limpeza" }
  ],
  riscos: [
    ["Atraso de fornecedor", "Rota ou planejamento falho", "Ruptura e atraso de produção", "Fornecedor alternativo e SLA", "Logística", "Pontualidade"],
    ["Produto fora da temperatura", "Transporte inadequado", "Risco sanitário", "Medicao no recebimento", "Logística", "Temperatura"],
    ["Falta de embalagem", "Reposição tardia", "Pedido parado", "Estoque mínimo", "Logística/Admin", "Dias de cobertura"],
    ["Erro na nota fiscal", "Cadastro incorreto", "Bloqueio fiscal", "Conferência documental", "Administração", "NF corrigidas"],
    ["Ruptura de estoque", "Baixa sem registro", "Perda de venda", "Inventário cíclico", "Logística", "Acuracidade"],
    ["Falha na identificação do lote", "Etiqueta ausente", "Sem rastreabilidade", "Padrão de codificação", "Logística", "Lotes etiquetados"],
    ["Uso incorreto de EPI", "Treinamento insuficiente", "Acidente/contaminação", "Checklist por função", "Liderança", "Conformidade EPI"],
    ["Armazenagem inadequada", "Layout ou temperatura errada", "Perda e avaria", "Endereçamento e FEFO", "Logística", "Não conformidades"]
  ],
  quiz: [
    { pergunta: "Qual documento comprova fiscalmente a mercadoria recebida?", opcoes: ["Nota fiscal", "Etiqueta de lote", "Ordem de separação"], correta: 0, feedback: "A nota fiscal valida origem, itens, valores e dados fiscais." },
    { pergunta: "Qual critério prioriza a saída do produto com menor validade?", opcoes: ["FIFO", "FEFO", "SLA"], correta: 1, feedback: "FEFO significa primeiro que vence, primeiro que sai." },
    { pergunta: "O que fazer diante de temperatura inadequada no recebimento?", opcoes: ["Armazenar rapido", "Bloquear lote e registrar ocorrência", "Ignorar se a NF estiver correta"], correta: 1, feedback: "Temperatura fora do padrão exige bloqueio e registro." },
    { pergunta: "Por que a etiqueta de lote é essencial?", opcoes: ["Para decorar a embalagem", "Para rastrear produto, fornecedor e validade", "Para substituir a nota fiscal"], correta: 1, feedback: "A etiqueta conecta produto, lote, validade, entrada e local." },
    { pergunta: "Fornecedor mais barato sempre é o melhor?", opcoes: ["Sim", "Não, depende de SLA, qualidade e risco", "Sim, se entregar muito volume"], correta: 1, feedback: "Preço precisa ser analisado junto com confiabilidade e qualidade." }
  ]
};
