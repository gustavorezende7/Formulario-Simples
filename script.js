// script.js

const page = location.pathname.split("/").pop();

// --- FORMULÁRIO ---
if (page === "form.html") {
    const form = document.getElementById("formulario");

    // Pré-carrega o último envio (se existir)
    const ultimoEnvio = JSON.parse(localStorage.getItem("ultimoEnvio"));
    if (ultimoEnvio) {
        document.getElementById("nome").value = ultimoEnvio.nome || "";
        document.getElementById("sobrenome").value = ultimoEnvio.sobrenome || "";
        document.getElementById("email").value = ultimoEnvio.email || "";
        document.getElementById("idade").value = ultimoEnvio.idade || "";
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const sobrenome = document.getElementById("sobrenome").value.trim();
        const email = document.getElementById("email").value.trim();
        const idade = document.getElementById("idade").value.trim();

        if (!nome || !sobrenome || !email || !idade) {
            alert("Por favor, preencha todos os campos!");
            return;
        }

        // Salva localmente
        const dados = { nome, sobrenome, email, idade };
        localStorage.setItem("ultimoEnvio", JSON.stringify(dados));

        // Redireciona para confirmação
        const params = new URLSearchParams(dados);
        location.href = "confirmation.html?" + params.toString();
    });
}

// --- CONFIRMAÇÃO ---
if (page === "confirmation.html") {
    const params = new URLSearchParams(location.search);

    const nome = params.get("nome");
    const sobrenome = params.get("sobrenome");
    const email = params.get("email");
    const idade = params.get("idade");

    document.querySelector(".card").innerHTML = `
        <h1>Confirme os dados</h1>
        <p><strong>Nome:</strong> ${nome}</p>
        <p><strong>Sobrenome:</strong> ${sobrenome}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Idade:</strong> ${idade}</p>
        <a class="btn" href="index.html">Confirmar</a>
    `;

    // Atualiza o último envio
    localStorage.setItem("ultimoEnvio", JSON.stringify({ nome, sobrenome, email, idade }));
}
