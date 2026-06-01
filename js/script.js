const form = document.getElementById("formInscricao");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const idade = document.getElementById("idade").value.trim();
  const categoria = document.getElementById("categoria").value;
  const camisa = document.getElementById("camisa").value;
  const organizadorSelect = document.getElementById("organizador");
  const numeroWhatsApp = organizadorSelect.value;
  const nomeOrganizador = organizadorSelect.options[organizadorSelect.selectedIndex].text;
  const comprovante = document.getElementById("comprovante").value;

  const mensagem = `Olá! Quero fazer minha inscrição na XIX Corrida de São João Batista.

DADOS DO PARTICIPANTE:
Nome: ${nome}
Telefone: ${telefone}
Idade: ${idade}
Categoria/Percurso: ${categoria}
Tamanho da camisa: ${camisa}
Organizador escolhido: ${nomeOrganizador}
Situação do PIX: ${comprovante}

Chave PIX informada no site:
9198147-3594 - Nubank
Edilson da Silva Silveira

Aguardo confirmação da inscrição.`;

  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
});
