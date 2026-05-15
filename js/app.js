const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => [...document.querySelectorAll(seletor)];

const estado = {
  fornecedorCategoria: "Todos",
  setor: "Todos",
  equipamentoArea: "Todos",
  movimentos: [
    { data: "14/05/2026", tipo: "Entrada", produto: "FRG-001", qtd: 60, responsável: "Marcelo" },
    { data: "14/05/2026", tipo: "Saída", produto: "FRG-001", qtd: 18, responsável: "Marcelo" },
    { data: "14/05/2026", tipo: "Entrada", produto: "EMB-201", qtd: 200, responsável: "Elisabete" }
  ],
  saldo: { "FRG-001": 42, "CTE-102": 18, "EMB-201": 200 },
  segurançaPercentual: 0,
  qualidadePercentual: 0
};

document.addEventListener("DOMContentLoaded", () => {
  if (window.mermaid) {
    mermaid.initialize({ startOnLoad: false, theme: "base", securityLevel: "loose" });
  }
  inicializarInterface();
});

function inicializarInterface() {
  renderizarInicio();
  renderizarMódulos();
  renderizarNegócio();
  renderizarEstrutura();
  renderizarSuprimentos();
  renderizarDocumentos();
  renderizarRecebimento();
  renderizarMovimentação();
  renderizarDashboard();
  ativarEventosGerais();
  criarGráficos();
  if (window.mermaid) mermaid.run({ querySelector: ".mermaid" });
  animarEntrada();
}

function abrirModal(titulo, html) {
  $("#modalTitulo").textContent = titulo;
  $("#modalCorpo").innerHTML = html;
  bootstrap.Modal.getOrCreateInstance($("#modalInfo")).show();
}

function renderizarInicio() {
  $("#publicosAtendidos").innerHTML = dadosReiDoSabor.institucionais.publicosAtendidos.map((item) => `<span>${item}</span>`).join("");
  $("#indicadoresInicio").innerHTML = dadosReiDoSabor.indicadoresRapidos.map((item) => `
    <div class="col-6 col-lg">
      <div class="metric-card">
        <div class="metric-number" data-contador="${item.valor}">0</div>
        <div>${item.rótulo}</div>
      </div>
    </div>
  `).join("");
}

function renderizarMódulos() {
  $("#cardsMódulos").innerHTML = dadosReiDoSabor.módulos.map((modulo, indice) => `
    <div class="col-md-6 col-xl-4">
      <article class="module-card fade-in">
        <span class="badge-soft">Módulo ${indice + 1}</span>
        <h3 class="mt-3">${modulo.titulo}</h3>
        <p>${modulo.resumo}</p>
        <p class="small text-muted">${modulo.alerta}</p>
        <a href="#${modulo.id}" class="btn btn-fire w-100"><i class="bi bi-compass"></i> Explorar</a>
      </article>
    </div>
  `).join("");
}

function renderizarNegócio() {
  const inst = dadosReiDoSabor.institucionais;
  $("#missãoVisãoValores").innerHTML = `
    <div class="info-card"><h3>Missão</h3><p>${inst.missão}</p></div>
    <div class="info-card"><h3>Visão</h3><p>${inst.visão}</p></div>
    <div class="info-card"><h3>Valores</h3><div class="tag-cloud">${inst.valores.map((v) => `<span>${v}</span>`).join("")}</div></div>
  `;

  const swot = {
    Forças: ["Qualidade e sabor dos produtos", "Equipe treinada", "Equipamentos adequados", "Produtos selecionados", "Atendimento humanizado"],
    Fraquezas: ["Dependência de fornecedores específicos", "Custos elevados com ingredientes", "Limitação de capacidade", "Controle rigoroso de validade"],
    Oportunidades: ["Crescimento do delivery", "Eventos e encomendas", "Parcerias com mercados", "Fidelização de clientes", "Expansão B2B"],
    Ameaças: ["Concorrência local", "Variação de preços", "Mudanças sanitárias", "Falhas de fornecimento", "Mudança de preferências"]
  };

  $("#swotGrid").innerHTML = Object.entries(swot).map(([titulo, itens]) => `
    <button class="swot-card text-start" type="button" data-swot="${titulo}">
      <strong>${titulo}</strong>
      <ul class="mb-0 ps-3">${itens.slice(0, 3).map((i) => `<li>${i}</li>`).join("")}</ul>
    </button>
  `).join("");

  $$(".swot-card").forEach((card) => {
    card.addEventListener("click", () => {
      const titulo = card.dataset.swot;
      abrirModal(`SWOT | ${titulo}`, `
        <p><strong>Aplicação no O Rei do Sabor:</strong> ${textoSwot(titulo)}</p>
        <ul>${swot[titulo].map((i) => `<li>${i}</li>`).join("")}</ul>
        <p class="mb-0"><strong>Microatividade:</strong> escolha um item e proponha uma ação operacional de prevenção ou melhoria.</p>
      `);
    });
  });
}

function textoSwot(titulo) {
  const textos = {
    Forças: "a qualidade e a equipe treinada ajudam a empresa a manter padrão mesmo em dias de maior demanda.",
    Fraquezas: "a dependência de insumos exige estoque mínimo, fornecedores alternativos e controle de validade.",
    Oportunidades: "delivery, eventos e B2B ampliam vendas quando a logística garante embalagem e entrega.",
    Ameaças: "preços, regulação e concorrência pedem previsão de compra e padrão documental."
  };
  return textos[titulo];
}

function renderizarEstrutura() {
  const setores = ["Todos", ...new Set(dadosReiDoSabor.organograma.map((p) => p.setor))];
  $("#filtrosSetor").innerHTML = setores.map((setor) => `<button class="btn btn-sm ${setor === "Todos" ? "btn-fire" : "btn-soft"}" data-setor="${setor}">${setor}</button>`).join("");
  $$("#filtrosSetor button").forEach((botao) => {
    botao.addEventListener("click", () => {
      estado.setor = botao.dataset.setor;
      renderizarPessoas();
      atualizarBotoes("#filtrosSetor", estado.setor, "setor");
    });
  });
  renderizarPessoas();
  $("#btnDecisão").addEventListener("click", simularDecisão);
}

function renderizarPessoas() {
  const pessoas = dadosReiDoSabor.organograma.filter((p) => estado.setor === "Todos" || p.setor === estado.setor);
  $("#cardsOrganograma").innerHTML = pessoas.map((pessoa) => `
    <div class="col-md-6">
      <article class="person-card">
        <span class="badge-soft">${pessoa.setor}</span>
        <h3 class="mt-2">${pessoa.nome} - ${pessoa.cargo}</h3>
        <p>${pessoa.função}</p>
        <button class="btn btn-soft w-100" data-pessoa="${pessoa.nome}">Explorar função</button>
      </article>
    </div>
  `).join("");
  $$("#cardsOrganograma button").forEach((botao) => {
    botao.addEventListener("click", () => {
      const pessoa = dadosReiDoSabor.organograma.find((p) => p.nome === botao.dataset.pessoa);
      abrirModal(`${pessoa.nome} | ${pessoa.cargo}`, `
        <p><strong>Papel:</strong> ${pessoa.função}</p>
        <p><strong>Responsabilidades:</strong> ${pessoa.responsabilidades.join(", ")}.</p>
        <p><strong>Decisões:</strong> ${pessoa.decisões.join(", ")}.</p>
        <p><strong>Documentos:</strong> ${pessoa.documentos.join(", ")}.</p>
        <p><strong>Indicadores:</strong> ${pessoa.indicadores.join(", ")}.</p>
        <p><strong>Risco:</strong> ${pessoa.riscos}</p>
        <p class="mb-0"><strong>Exemplo:</strong> ${pessoa.exemplo}</p>
      `);
    });
  });
}

function simularDecisão() {
  const cenario = $("#cenarioDecisão").value;
  const respostas = {
    "Falta de embalagem": "Logística confere saldo, Administração aciona fornecedor e Marketing ajusta promessa de entrega se necessário.",
    "Atraso de fornecedor": "Marcelo consulta fornecedor alternativo, registra risco e prioriza itens de maior giro.",
    "Divergência na nota fiscal": "Elisabete bloqueia o documento, Marcelo separa a carga e o fornecedor emite correção.",
    "Aumento de demanda para evento": "CEO aprova plano, Marketing informa previsão e Logística reforça frango, embalagens e equipe."
  };
  $("#resultadoDecisão").innerHTML = `<strong>Cenario:</strong> ${cenario}<br><strong>Ação:</strong> ${respostas[cenario]}`;
}

function renderizarSuprimentos() {
  $("#cadeiaVisual").innerHTML = dadosReiDoSabor.cadeia.etapas.map((etapa, i, arr) => `<span>${etapa}</span>${i < arr.length - 1 ? '<i class="bi bi-arrow-right"></i>' : ""}`).join("");
  const categorias = ["Todos", ...new Set(dadosReiDoSabor.fornecedores.map((f) => f.categoria))];
  $("#filtrosFornecedores").innerHTML = categorias.map((cat) => `<button class="btn btn-sm ${cat === "Todos" ? "btn-fire" : "btn-soft"}" data-categoria="${cat}">${cat}</button>`).join("");
  $$("#filtrosFornecedores button").forEach((botao) => {
    botao.addEventListener("click", () => {
      estado.fornecedorCategoria = botao.dataset.categoria;
      renderizarFornecedores();
      atualizarBotoes("#filtrosFornecedores", estado.fornecedorCategoria, "categoria");
    });
  });
  renderizarFornecedores();
}

function renderizarFornecedores() {
  const lista = dadosReiDoSabor.fornecedores.filter((f) => estado.fornecedorCategoria === "Todos" || f.categoria === estado.fornecedorCategoria);
  $("#cardsFornecedores").innerHTML = lista.map((f) => `
    <div class="col-md-6">
      <article class="supplier-card">
        <span class="badge-soft">${f.categoria}</span>
        <h3 class="mt-2">${f.nome}</h3>
        <p><strong>Lead time:</strong> ${f.leadTime} dia(s) | <strong>SLA:</strong> ${f.sla}%</p>
        <p><strong>Pedido mínimo:</strong> ${f.pedidoMínimo} | <strong>Preço:</strong> ${f.preço}</p>
        <button class="btn btn-soft w-100" data-fornecedor="${f.nome}">Ver risco logístico</button>
      </article>
    </div>
  `).join("");
  $$("#cardsFornecedores button").forEach((botao) => {
    botao.addEventListener("click", () => {
      const f = dadosReiDoSabor.fornecedores.find((item) => item.nome === botao.dataset.fornecedor);
      abrirModal(`Risco logístico | ${f.nome}`, `
        <p><strong>Risco de atraso:</strong> ${f.risco}%.</p>
        <p><strong>Impacto:</strong> atraso pode comprometer assamento, embalagem e promessa ao cliente.</p>
        <p><strong>Observação:</strong> ${f.observação}</p>
        <p class="mb-0"><strong>Microatividade:</strong> defina um estoque mínimo ou fornecedor reserva para essa categoria.</p>
      `);
    });
  });
}

function renderizarDocumentos() {
  $("#tabelaDocumentos tbody").innerHTML = dadosReiDoSabor.documentos.map((d) => `<tr><td><button class="btn btn-link p-0 doc-link" data-doc="${d[0]}">${d[0]}</button></td><td>${d[1]}</td><td>${d[2]}</td><td>${d[4]}</td><td>${d[5]}</td></tr>`).join("");
  $$(".doc-link").forEach((botao) => botao.addEventListener("click", () => {
    const d = dadosReiDoSabor.documentos.find((item) => item[0] === botao.dataset.doc);
    abrirModal(d[0], `<p><strong>O que é:</strong> documento usado em ${d[2].toLowerCase()}.</p><p><strong>Informação obrigatória:</strong> ${d[3]}.</p><p><strong>Risco se falhar:</strong> ${d[4]}.</p><p class="mb-0"><strong>Arquivamento:</strong> ${d[5]}.</p>`);
  }));

  const docsChecklist = ["Pedido de compra", "Nota fiscal", "Romaneio", "Checklist de recebimento", "Registro de temperatura", "Etiqueta de lote"];
  $("#checklistDocumental").innerHTML = docsChecklist.map((doc, i) => `
    <div class="form-check"><input class="form-check-input doc-check" type="checkbox" id="doc${i}"><label class="form-check-label" for="doc${i}">${doc}</label></div>
  `).join("");
  $$(".doc-check").forEach((item) => item.addEventListener("change", atualizarChecklistDocumental));
  $("#gerarLote").addEventListener("click", () => $("#códigoLote").textContent = `LOT-2026-${numeroAleatorio()}`);
  $("#gerarCódigoEtiqueta").addEventListener("click", () => $("#códigoEtiqueta").textContent = `ETQ-FRG-${numeroAleatorio()}`);
}

function atualizarChecklistDocumental() {
  const checks = $$(".doc-check");
  const marcados = checks.filter((c) => c.checked).length;
  const pct = Math.round((marcados / checks.length) * 100);
  $("#statusDocumental").textContent = `${pct}% completo`;
}

function renderizarRecebimento() {
  const itensQualidade = ["Embalagem íntegra", "Produto dentro da validade", "Temperatura adequada", "Sem avarias", "Sem sinais de contaminação", "NF compatível", "Lote identificado", "Fornecedor homologado"];
  $("#checklistQualidade").innerHTML = itensQualidade.map((item, i) => `
    <div class="form-check"><input class="form-check-input qualidade-check" type="checkbox" id="qual${i}"><label class="form-check-label" for="qual${i}">${item}</label></div>
  `).join("");
  $$(".qualidade-check").forEach((check) => check.addEventListener("change", atualizarQualidade));
  $("#verificarDivergência").addEventListener("click", verificarDivergência);
  $("#gerarEtiqueta").addEventListener("click", gerarEtiqueta);
  $("#adicionarMov").addEventListener("click", adicionarMovimento);
  $("#cardsDivergências").innerHTML = dadosReiDoSabor.divergências.map((d) => `
    <div class="col-md-3">
      <article class="small-card">
        <h4>${d.tipo}</h4>
        <p>${d.ação}</p>
        <button class="btn btn-sm btn-soft w-100" data-div="${d.tipo}">Detalhar</button>
      </article>
    </div>
  `).join("");
  $$("#cardsDivergências button").forEach((botao) => botao.addEventListener("click", () => {
    const d = dadosReiDoSabor.divergências.find((item) => item.tipo === botao.dataset.div);
    abrirModal(d.tipo, `<p><strong>Ação imediata:</strong> ${d.ação}</p><p><strong>Responsável:</strong> ${d.responsável}</p><p><strong>Documento gerado:</strong> ${d.documento}</p><p><strong>Impacto:</strong> ${d.impacto}</p><p class="mb-0"><strong>Prevenção futura:</strong> ${d.prevenção}</p>`);
  }));
  gerarEtiqueta();
  renderizarMovimentos();
}

function verificarDivergência() {
  const pedida = Number($("#qtdPedida").value);
  const entregue = Number($("#qtdEntregue").value);
  const tolerancia = Number($("#tolerancia").value);
  const diferenca = entregue - pedida;
  const pct = Math.abs(diferenca / pedida) * 100;
  let status = "Conforme";
  let ação = "Liberar recebimento e registrar entrada.";
  if (pct > 0 && pct <= tolerancia) {
    status = "Divergência leve";
    ação = "Registrar observação e validar aceite com Logística.";
  }
  if (pct > tolerancia) {
    status = "Divergência crítica";
    ação = "Bloquear entrada parcial, abrir não conformidade e acionar fornecedor.";
  }
  $("#resultadoDivergência").innerHTML = `<strong>${status}</strong><br>Diferenca: ${diferenca} unidade(s), ${pct.toFixed(1)}%.<br><strong>Ação recomendada:</strong> ${ação}`;
}

function atualizarQualidade() {
  const checks = $$(".qualidade-check");
  const marcados = checks.filter((c) => c.checked).length;
  const pct = Math.round((marcados / checks.length) * 100);
  estado.qualidadePercentual = pct;
  const status = pct === 100 ? "Aprovado" : pct >= 75 ? "Aprovado com observação" : "Reprovado";
  $("#statusQualidade").textContent = `${status} | ${pct}%`;
}

function gerarEtiqueta() {
  $("#etiquetaVisual").innerHTML = `
    <div class="d-flex justify-content-between gap-3">
      <div>
        <strong>O REI DO SABOR</strong><br>
        Produto: ${$("#etqProduto").value}<br>
        SKU: FRG-001<br>
        Lote: ${$("#etqLote").value}<br>
        Entrada: 14/05/2026<br>
        Validade: ${$("#etqValidade").value}<br>
        Fornecedor: ${$("#etqFornecedor").value}<br>
        Temp.: ${$("#etqTemp").value}<br>
        Local: ${$("#etqLocal").value}<br>
        Responsável: Marcelo
      </div>
      <div class="qr-fake" title="QR Code ficticio"></div>
    </div>
  `;
}

function adicionarMovimento() {
  const tipo = $("#movTipo").value;
  const produto = $("#movProduto").value;
  const qtd = Number($("#movQtd").value);
  const responsável = $("#movResp").value || "Equipe";
  estado.movimentos.unshift({ data: "14/05/2026", tipo, produto, qtd, responsável });
  estado.saldo[produto] = (estado.saldo[produto] || 0) + (tipo === "Entrada" ? qtd : -qtd);
  renderizarMovimentos();
}

function renderizarMovimentos() {
  $("#tabelaMovimentos tbody").innerHTML = estado.movimentos.map((m) => `<tr><td>${m.data}</td><td>${m.tipo}</td><td>${m.produto}</td><td>${m.qtd}</td><td>${m.responsável}</td></tr>`).join("");
  const menorSaldo = Math.min(...Object.values(estado.saldo));
  const status = menorSaldo < 10 ? "Risco de ruptura" : menorSaldo < 25 ? "Aténcao" : "Estoque normal";
  $("#statusEstoque").textContent = `${status} | menor saldo: ${menorSaldo}`;
}

function renderizarMovimentação() {
  $("#cardsEmbalagens").innerHTML = dadosReiDoSabor.embalagens.map((e) => `
    <div class="col-md-6">
      <article class="small-card">
        <h4>${e.nome}</h4>
        <p>${e.uso} | ${e.produto}</p>
        <button class="btn btn-sm btn-soft w-100" data-emb="${e.nome}">Explorar</button>
      </article>
    </div>
  `).join("");
  $$("#cardsEmbalagens button").forEach((botao) => botao.addEventListener("click", () => {
    const e = dadosReiDoSabor.embalagens.find((item) => item.nome === botao.dataset.emb);
    abrirModal(e.nome, `<p><strong>Uso:</strong> ${e.uso}</p><p><strong>Produto indicado:</strong> ${e.produto}</p><p><strong>Benefício logístico:</strong> ${e.beneficio}</p><p class="mb-0"><strong>Risco se inadequada:</strong> ${e.risco}</p>`);
  }));

  const areas = ["Todos", ...new Set(dadosReiDoSabor.equipamentos.map((e) => e.area))];
  $("#filtrosEquipamentos").innerHTML = areas.map((area) => `<button class="btn btn-sm ${area === "Todos" ? "btn-fire" : "btn-soft"}" data-area="${area}">${area}</button>`).join("");
  $$("#filtrosEquipamentos button").forEach((botao) => {
    botao.addEventListener("click", () => {
      estado.equipamentoArea = botao.dataset.area;
      renderizarEquipamentos();
      atualizarBotoes("#filtrosEquipamentos", estado.equipamentoArea, "area");
    });
  });
  renderizarEquipamentos();
  $("#calcularUnitização").addEventListener("click", calcularUnitização);
  renderizarChecklistEpi();
}

function renderizarEquipamentos() {
  const lista = dadosReiDoSabor.equipamentos.filter((e) => estado.equipamentoArea === "Todos" || e.area === estado.equipamentoArea);
  $("#cardsEquipamentos").innerHTML = lista.map((e) => `
    <div class="col-md-6">
      <article class="small-card">
        <span class="badge-soft">${e.area}</span>
        <h4 class="mt-2">${e.nome}</h4>
        <p>${e.finalidade}</p>
        <button class="btn btn-sm btn-soft w-100" data-eq="${e.nome}">Detalhar</button>
      </article>
    </div>
  `).join("");
  $$("#cardsEquipamentos button").forEach((botao) => botao.addEventListener("click", () => {
    const e = dadosReiDoSabor.equipamentos.find((item) => item.nome === botao.dataset.eq);
    abrirModal(e.nome, `<p><strong>Finalidade:</strong> ${e.finalidade}</p><p><strong>Onde é usado:</strong> ${e.area}</p><p><strong>Risco prevenido:</strong> ${e.risco}</p><p class="mb-0"><strong>Exemplo:</strong> ${e.exemplo}</p>`);
  }));
}

function calcularUnitização() {
  const caixas = Number($("#caixasUnit").value);
  const caixasPallet = Number($("#caixasPallet").value);
  const pesoCaixa = Number($("#pesoCaixa").value);
  const pallets = Math.ceil(caixas / caixasPallet);
  const peso = caixas * pesoCaixa;
  const alerta = peso > 1000 ? "Carga pesada: usar paleteira elétrica e conferir limite do pallet." : "Carga controlada: carrinho plataforma ou paleteira manual pode atender.";
  $("#resultadoUnitização").innerHTML = `<strong>${pallets} pallet(s)</strong><br>Peso total: ${peso} kg.<br>${alerta}`;
}

function renderizarChecklistEpi() {
  $("#checklistEpi").innerHTML = dadosReiDoSabor.epis.map((epi, i) => `
    <div class="form-check" title="${epi.finalidade}">
      <input class="form-check-input epi-check" type="checkbox" id="epi${i}">
      <label class="form-check-label" for="epi${i}">${epi.nome}<br><small>${epi.função}</small></label>
    </div>
  `).join("");
  $$(".epi-check").forEach((check) => check.addEventListener("change", atualizarSegurança));
}

function atualizarSegurança() {
  const checks = $$(".epi-check");
  const marcados = checks.filter((c) => c.checked).length;
  const pct = Math.round((marcados / checks.length) * 100);
  estado.segurançaPercentual = pct;
  $("#barraSegurança").style.width = `${pct}%`;
  $("#barraSegurança").textContent = `${pct}%`;
  const status = pct >= 90 ? "Operação segura" : pct >= 70 ? "Aténcao" : "Risco operacional";
  const essenciais = ["epi0", "epi1", "epi2", "epi3"].some((id) => !$("#" + id).checked);
  $("#statusSegurança").textContent = `${status}${essenciais ? " | EPI essencial pendente" : ""}`;
}

function renderizarDashboard() {
  const itens = [
    ["Módulos explorados", dadosReiDoSabor.módulos.length],
    ["Documentos mapeados", dadosReiDoSabor.documentos.length],
    ["Fornecedores simulados", dadosReiDoSabor.fornecedores.length],
    ["Equipamentos listados", dadosReiDoSabor.equipamentos.length],
    ["EPIs avaliados", dadosReiDoSabor.epis.length],
    ["Riscos logísticos", dadosReiDoSabor.riscos.length]
  ];
  $("#cardsDashboard").innerHTML = itens.map(([rótulo, valor]) => `<div class="col-6 col-lg-2"><div class="metric-card"><div class="metric-number">${valor}</div><div>${rótulo}</div></div></div>`).join("");
  $("#tabelaRiscos tbody").innerHTML = dadosReiDoSabor.riscos.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
  renderizarQuiz();
}

function renderizarQuiz() {
  $("#quizArea").innerHTML = dadosReiDoSabor.quiz.map((q, i) => `
    <div class="small-card mb-3">
      <h4>${i + 1}. ${q.pergunta}</h4>
      <div class="d-flex flex-wrap gap-2">${q.opcoes.map((op, j) => `<button class="btn btn-soft quiz-opcao" data-q="${i}" data-op="${j}">${op}</button>`).join("")}</div>
      <div class="result-box mt-2 d-none" id="quizFeedback${i}"></div>
    </div>
  `).join("");
  $$(".quiz-opcao").forEach((botao) => botao.addEventListener("click", () => {
    const q = dadosReiDoSabor.quiz[Number(botao.dataset.q)];
    const correto = Number(botao.dataset.op) === q.correta;
    const box = $(`#quizFeedback${botao.dataset.q}`);
    box.classList.remove("d-none");
    box.innerHTML = `<strong>${correto ? "Correto." : "Revise este ponto."}</strong> ${q.feedback}`;
  }));
}

function criarGráficos() {
  const vermelho = "#8f1d14";
  const laranja = "#e85d1a";
  const dourado = "#f4b63f";
  const marrom = "#2c1a12";
  criarGrafico("graficoSwot", "bar", ["Forças", "Fraquezas", "Oportunidades", "Ameaças"], [85, 58, 78, 64], "Peso de impacto", [vermelho, laranja, dourado, marrom]);
  criarGrafico("graficoLeadTime", "bar", dadosReiDoSabor.fornecedores.map((f) => f.nome), dadosReiDoSabor.fornecedores.map((f) => f.leadTime), "Lead time em dias", laranja);
  criarGrafico("graficoRiscoFornecedor", "line", dadosReiDoSabor.fornecedores.map((f) => f.nome), dadosReiDoSabor.fornecedores.map((f) => f.risco), "Risco de atraso %", vermelho);
  criarGrafico("graficoInsumos", "doughnut", ["Frangos", "Temperos", "Embalagens", "Carvao"], [52, 18, 22, 8], "Participação dos insumos", [vermelho, laranja, dourado, marrom]);
  criarGrafico("graficoCategoriaFornecedor", "doughnut", ["Frangos", "Embalagens", "Temperos/carvão"], [3, 1, 1], "Fornecedores por categoria", [vermelho, dourado, laranja]);
  criarGrafico("graficoDocumentosSetor", "bar", ["Logística", "Administração", "Expedição"], [7, 5, 1], "Documentos por setor", [laranja, vermelho, dourado]);
  criarGrafico("graficoConformidade", "bar", ["NF", "Quantidade", "Qualidade", "Temperatura", "Validade"], [96, 92, 94, 90, 88], "Conformidade no recebimento %", dourado);
  criarGrafico("graficoSegurançaFunção", "bar", ["Manipulador", "Cortador", "Forno", "Limpeza", "Todos"], [88, 82, 90, 84, 76], "Segurança por função %", [vermelho, laranja, dourado, marrom, "#6c5548"]);
  criarGrafico("graficoRiscos", "radar", ["Fornecedor", "Temperatura", "Embalagem", "Fiscal", "Estoque", "EPI"], [65, 78, 55, 48, 70, 62], "Riscos logísticos", vermelho);
}

function criarGrafico(id, tipo, labels, dados, rótulo, cor) {
  const canvas = $("#" + id);
  if (!canvas || typeof Chart === "undefined") return;
  new Chart(canvas, {
    type: tipo,
    data: {
      labels,
      datasets: [{
        label: rótulo,
        data: dados,
        backgroundColor: Array.isArray(cor) ? cor : cor + "99",
        borderColor: Array.isArray(cor) ? cor : cor,
        borderWidth: 2,
        tension: 0.35
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: tipo !== "bar" }, title: { display: true, text: rótulo } },
      scales: tipo === "doughnut" || tipo === "radar" ? {} : { y: { beginAtZero: true } }
    }
  });
}

function ativarEventosGerais() {
  $$("[data-procedimento]").forEach((botao) => botao.addEventListener("click", () => {
    abrirModal("Procedimento didático", "<ol><li>Identificar o processo.</li><li>Relacionar documentos e responsáveis.</li><li>Apontar riscos.</li><li>Definir indicador de controle.</li><li>Registrar melhoria operacional.</li></ol>");
  }));
  $("#voltarTopo").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => $("#voltarTopo").classList.toggle("is-visible", window.scrollY > 500));
  iniciarContadores();
}

function iniciarContadores() {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      const el = entrada.target;
      const alvo = Number(el.dataset.contador);
      let atual = 0;
      const passo = Math.max(1, Math.ceil(alvo / 28));
      const timer = setInterval(() => {
        atual += passo;
        if (atual >= alvo) {
          atual = alvo;
          clearInterval(timer);
        }
        el.textContent = atual;
      }, 28);
      observador.unobserve(el);
    });
  }, { threshold: 0.4 });
  $$("[data-contador]").forEach((el) => observador.observe(el));
}

function animarEntrada() {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) entrada.target.classList.add("is-visible");
    });
  }, { threshold: 0.14 });
  $$(".fade-in, .panel, .info-card, .alert-card").forEach((el) => {
    el.classList.add("fade-in");
    observador.observe(el);
  });
}

function atualizarBotoes(container, valor, atributo) {
  $$(`${container} button`).forEach((botao) => {
    const ativo = botao.dataset[atributo] === valor;
    botao.classList.toggle("btn-fire", ativo);
    botao.classList.toggle("btn-soft", !ativo);
  });
}

function numeroAleatorio() {
  return String(Math.floor(Math.random() * 900 + 100)).padStart(3, "0");
}

