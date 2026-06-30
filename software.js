fetch("apps_softwares.json")
    .then(response => response.json())
    .then(data => {

        const listaApps = document.getElementById("lista-apps");
        const listaSoftwares = document.getElementById("lista-softwares");

       data.apps_softwares.forEach(item => {
    const card = document.createElement("div");
    card.className = "site-card";

    card.innerHTML = `
    <a href="${item.link}" target="_blank">
        <img src="${item.logo}" alt="${item.nome}" />
        <span>${item.nome}</span>
        ${item.subcategoria ? `<small>${item.subcategoria}</small>` : ""}
    </a>
`;

    if (item.categoria === "Aplicativo") {
        listaApps.appendChild(card);
    } else {
        listaSoftwares.appendChild(card);
    }
});
    })
    .catch(error => console.error("Erro ao carregar os aplicativos e softwares:", error));