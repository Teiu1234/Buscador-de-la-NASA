const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const contenedorResultados = document.getElementById("contenedor");

btnBuscar.addEventListener("click", () => {
    const query = inputBuscar.value.trim();

    if (query === "") {
        contenedorResultados.innerHTML = "<p class='text-danger'>Ingresa un término de búsqueda.</p>";
        return;
    }

    buscarImagenes(query);
});

async function buscarImagenes(query) {
    try {
        const respuesta = await fetch(`https://images-api.nasa.gov/search?q=${query}`);
        const data = await respuesta.json();

        const items = data.collection.items;

        mostrarResultados(items);

    } catch (error) {
        console.error("Error al buscar imágenes:", error);
        contenedorResultados.innerHTML = "<p class='text-danger'>Hubo un problema con la búsqueda.</p>";
    }
}

function mostrarResultados(items) {
    contenedorResultados.innerHTML = ""; // limpio resultados anteriores

    if (items.length === 0) {
        contenedorResultados.innerHTML = "<p class='text-warning'>No se encontraron resultados.</p>";
        return;
    }

    items.forEach(item => {
        if (!item.links || !item.data) return;

        const img = item.links[0].href;
        const { title, description, date_created } = item.data[0];

        const card = document.createElement("div");
        card.classList.add("card", "mb-4");

        card.innerHTML = `
            <img src="${img}" class="card-img-top" alt="${title}">
            <div class="card-body">
                <h5 class="card-title">${title}</h5>
                <p class="card-text">${description || "Sin descripción disponible"}</p>
                <p><small class="text-muted">Fecha: ${date_created}</small></p>
            </div>
        `;

        contenedorResultados.appendChild(card);
    });
}
