async function mostrarRepositorio(fonte) {

    try {

        const resposta = await fetch("artigos.json");
        const dados = await resposta.json();

        const artigos = dados.filter(
            artigo => artigo.fonte === fonte
        );

        const lista = document.getElementById("lista-artigos");

        lista.innerHTML = "";

        if (artigos.length === 0) {
            lista.innerHTML =
                "<p>Nenhum artigo encontrado.</p>";
            return;
        }

        artigos.forEach(artigo => {

            lista.innerHTML += `
                <div class="card">

                    <h3>${artigo.titulo}</h3>

                    <p><strong>Tipo:</strong> ${artigo.tipo}</p>

                    <a href="${artigo.link}"
                       target="_blank">

                        Acessar publicação

                    </a>

                </div>
            `;

        });

    } catch (erro) {

        console.error(erro);

        document.getElementById("lista-artigos")
            .innerHTML =
            "<p>Erro ao carregar os artigos.</p>";
    }

}

async function mostrarSites() {

    try {

        const resposta = await fetch("sites.json");
        const dados = await resposta.json();

        const container = document.getElementById("lista-sites");

        container.innerHTML = "";

        dados.repositorios.forEach(site => {

            container.innerHTML += `
                <div class="site-card">

                    <a href="${site.link}" target="_blank">

                        <img src="${site.imagem}" alt="${site.nome}">

                        <span>${site.nome}</span>

                    </a>

                </div>
            `;
        });

    } catch (erro) {

        console.error(erro);

        document.getElementById("lista-sites")
            .innerHTML =
            "<p>Erro ao carregar os sites.</p>";
    }
}
mostrarSites();