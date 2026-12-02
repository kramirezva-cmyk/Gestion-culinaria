    document.addEventListener("DOMContentLoaded", () => {

    const contenedorRecetas = document.getElementById("contenedor-recetas");
    const inputFiltro       = document.getElementById("filtro-letra");
    const contadorResult    = document.getElementById("contador-resultados");
    const mensajeVacio      = document.getElementById("mensaje-vacio");

    // 2. Función contador
    function actualizarContador(total) {
    contadorResult.textContent = total + " receta" + (total !== 1 ? "s" : "");
        }

    // 3. Función filtro
    function aplicarFiltro() {
    const letra    = inputFiltro.value.trim().toLowerCase();
    const tarjetas = contenedorRecetas.querySelectorAll(".receta");
    let visibles   = 0;

    tarjetas.forEach(tarjeta => {
        const titulo = tarjeta.querySelector("h3").textContent.toLowerCase();
        if (letra === "" || titulo.includes(letra)) {
        tarjeta.classList.remove("inactivo");
        tarjeta.classList.add("activo");
        visibles++;
        } else {
        tarjeta.classList.remove("activo");
        tarjeta.classList.add("inactivo");
        }
    });

    if (visibles === 0) {
        mensajeVacio.classList.replace("inactivo", "activo");
    } else {
        mensajeVacio.classList.replace("activo", "inactivo");
    }

    actualizarContador(visibles);
    }

    // 4. Evento
    inputFiltro.addEventListener("input", aplicarFiltro);

    // 5. Inicialización
    const totalInicial = contenedorRecetas.querySelectorAll(".receta").length;
    actualizarContador(totalInicial);
});