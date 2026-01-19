const form = document.getElementById("form");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // impede envio automático

  if (email.value === "" || senha.value === "") {
    mensagem.innerText = "Preencha todos os campos";
    mensagem.style.color = "red";
  } else {
    mensagem.innerText = "Login enviado com sucesso!";
    mensagem.style.color = "green";
  }
});