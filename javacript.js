function atualizarMesAno() {
  const hoje = new Date();
  const mes = hoje.toLocaleDateString("pt-BR", { month: "2-digit" });
  const ano = hoje.getFullYear();
  document.getElementById("mesAno").value = mes + "/" + ano;
}
atualizarMesAno();
let aulas = [];

function adicionar() {
  const dia = document.getElementById("dia").value;
  const hora = document.getElementById("hora").value;
  const aula = document.getElementById("aula").value;
  const nAlunos = document.getElementById("nAlunos").value;
  const nAulas = parseInt(document.getElementById("nAulas").value) || 0;
  const obs = document.getElementById("obs").value;

  aulas.push({dia,hora,aula,nAlunos,nAulas,obs});
  render();
}

function render() {
  const tbody = document.querySelector("#tabela tbody");
  tbody.innerHTML = "";
  let total = 0;
  aulas.forEach(l => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${l.dia}</td><td>${l.hora}</td><td>${l.aula}</td><td>${l.nAlunos}</td><td>${l.nAulas}</td><td>${l.obs}</td>`;
    tbody.appendChild(tr);
    total += l.nAulas;
  });
  document.getElementById("total").textContent = "TOTAL DE AULAS NO MÊS: " + total;
}

// Data automática
function atualizarData() {
  const hoje = new Date();
  const dataFormatada = hoje.toLocaleDateString("pt-BR", { day:"2-digit", month:"long", year:"numeric" });
  document.getElementById("dataCriacao").textContent = "Data de criação: " + dataFormatada;
}

// Mês/Ano automático
function atualizarMesAno() {
  const hoje = new Date();
  const mes = hoje.toLocaleDateString("pt-BR", { month: "2-digit" });
  const ano = hoje.getFullYear();
  document.getElementById("mesAno").value = mes + "/" + ano;
}

// Inicialização
atualizarData();
atualizarMesAno();

// Exportar para PDF
function exportarPDF() {
  window.print();
}