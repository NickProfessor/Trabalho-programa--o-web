const menuBtn = document.querySelector(".menu-btn");
const header = document.querySelector("header");
const form = document.querySelector("form");


// MENU HAMBURGUER NECESSÁRIO PARA TRANSFORMAR O HEADER OCULTO EM VISIVÉL E VICE-VERSA

menuBtn.addEventListener("click", () => {
    if (header.style.display === "flex") {
        header.style.display = "none";
    } else {
        header.style.display = "flex";
    }
});


// VERIFICAÇÃO DO FORMULÁRIO ABAIXO

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.querySelector("#nome-contato").value.trim();
    const email = document.querySelector("#email-contato").value.trim();
    const mensagem = document.querySelector("#mensagem-contato").value.trim();

    if (nome === "") {
        alert("Por favor, insira seu nome.");
        return;
    }

    if (email === "") {
        alert("Por favor, insira seu email.");
        return;
    }

    if (mensagem === "") {
        alert("Por favor, escreva uma mensagem.");
        return;
    }

    alert("Mensagem enviada com sucesso! Obrigado pelo carinho!");

    form.reset();
});