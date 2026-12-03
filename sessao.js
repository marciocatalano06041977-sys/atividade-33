document.addEventListener("DOMContentLoaded", () => {
    const sessaoSalva = localStorage.getItem("usuarioLogado");
    const spanBoasVindas = document.getElementById("boas-vindas-usuario");
    const btnSair = document.getElementById("btn-sair");
    const linkLogin = document.getElementById("link-login");
    const linkCadastro = document.getElementById("link-cadastro");

    if (!sessaoSalva) return;

    try {
        const usuario = JSON.parse(sessaoSalva);

        if (usuario && usuario.nome) {
            if (spanBoasVindas) {
                spanBoasVindas.textContent = `Olá, ${usuario.nome}!`;
                spanBoasVindas.style.display = "inline-block";
            }

            if (btnSair) {
                btnSair.style.display = "inline-block";
                btnSair.addEventListener("click", () => {
                    localStorage.removeItem("usuarioLogado");
                    window.location.reload();
                });
            }

            if (linkLogin) linkLogin.style.display = "none";
            if (linkCadastro) linkCadastro.style.display = "none";
        }
    } catch (erro) {
        console.error("Erro ao ler a sessão do usuário:", erro);
        localStorage.removeItem("usuarioLogado");
    }
});