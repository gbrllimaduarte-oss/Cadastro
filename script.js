/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

// Função que carrega a tabela ao abrir a página
carregarTabela();

// Evento de envio do formulário
document.getElementById("formFerias").addEventListener("submit", function(event) {
    event.preventDefault(); // Evita recarregar página

    // Coletando valores
    let nome = document.getElementById("nome").value;
    let inicio = document.getElementById("inicio").value;
    let fim = document.getElementById("fim").value;
    let saldo = document.getElementById("saldo").value;
    let aprovacao = document.getElementById("aprovacao").value;

    // Validação simples para datas
    if (inicio > fim) {
        alert("A data de início não pode ser maior que a data de término.");
        return;
    }

    // Cria objeto para salvar
    let novoRegistro = {
        nome: nome,
        inicio: inicio,
        fim: fim,
        saldo: saldo,
        aprovacao: aprovacao
    };

    // Recupera lista do localStorage
    let lista = JSON.parse(localStorage.getItem("ferias")) || [];

    // Adiciona o novo registro
    lista.push(novoRegistro);

    // Salva novamente
    localStorage.setItem("ferias", JSON.stringify(lista));

    // Atualiza tabela
    carregarTabela();

    // Limpa formulário
    document.getElementById("formFerias").reset();

    alert("Férias cadastradas com sucesso!");
});

// Função que carrega registros na tabela
function carregarTabela() {
    let tabela = document.getElementById("tabelaDados");
    tabela.innerHTML = "";

    let lista = JSON.parse(localStorage.getItem("ferias")) || [];

    lista.forEach(item => {
        tabela.innerHTML += `
            <tr>
              <td>${item.nome}</td>
              <td>${item.inicio}</td>
              <td>${item.fim}</td>
              <td>${item.saldo}</td>
              <td>${item.aprovacao}</td>
            </tr>
        `;
    });
}

