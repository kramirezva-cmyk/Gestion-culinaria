document.addEventListener("DOMContentLoaded", () => {
  //Dashboard chef
  const formRecetaRapida = document.getElementById("form-receta-rapida");
  const inputNombreReceta = document.getElementById("input-nombre-receta");
  const previewReceta = document.getElementById("preview-receta");
  const listaRecetas = document.getElementById("lista-recetas-recientes");
  const contadorPublicadas = document.getElementById("contador-publicadas");

  if (formRecetaRapida && listaRecetas) {
    // Evento INPUT: actualiza vista previa en vivo mientras se escribe
    inputNombreReceta.addEventListener("input", () => {
      const texto = inputNombreReceta.value.trim();
      previewReceta.textContent = texto ? `Vista previa: ${texto}` : "Vista previa: —";
    });

    // Crea una nueva tarjeta en el DOM
    formRecetaRapida.addEventListener("submit", (e) => {
      e.preventDefault(); // Evita que la página se recargue
      const nombre = inputNombreReceta.value.trim();
      if (!nombre) return;

      // Crea elementos
      const tarjeta = document.createElement("div");
      tarjeta.classList.add("tarjeta");

      const titulo = document.createElement("h3");
      titulo.textContent = nombre;

      const estado = document.createElement("p");
      estado.textContent = "Estado: recientemente publicado";

      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.classList.add("btn-eliminar");
      btnEliminar.textContent = "Eliminar";

      // Arma la tarjeta y la inserta al inicio
      tarjeta.append(titulo, estado, btnEliminar);
      listaRecetas.prepend(tarjeta);

      // Actualizar contador
      if (contadorPublicadas) {
        contadorPublicadas.textContent = Number(contadorPublicadas.textContent) + 1;
      }

      // Limpia el formulario
      formRecetaRapida.reset();
      previewReceta.textContent = "Vista previa: —";
    });

    // Elimina cualquier tarjeta reciente
    listaRecetas.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-eliminar")) {
        const tarjeta = e.target.closest(".tarjeta");
        tarjeta.remove();
      }
    });
  }

  //Planificador semanal
  const selectDia = document.getElementById("select-dia");
  const almuerzoLunes = document.getElementById("almuerzo-lunes");
  const inputPorciones = document.getElementById("input-porciones");
  const textoPresupuesto = document.getElementById("texto-presupuesto");
  const formCompras = document.getElementById("form-compras");
  const inputIngrediente = document.getElementById("input-ingrediente");
  const listaCompras = document.getElementById("lista-compras");

  if (selectDia && almuerzoLunes) {
    // Edita el texto de la celda en la tabla
    selectDia.addEventListener("change", () => {
      almuerzoLunes.textContent = selectDia.value;
    });
  }

  if (inputPorciones && textoPresupuesto) {
    const presupuestoBase = 45000;
    // Recalcula y edita el presupuesto 
    inputPorciones.addEventListener("input", () => {
      const factor = Number(inputPorciones.value) || 1;
      const total = (presupuestoBase * factor).toLocaleString("es-CR");
      textoPresupuesto.textContent = `Presupuesto total: ₡${total}`;
    });
  }

  if (formCompras && listaCompras) {
    // Crea un nuevo <li> en la lista de compras
    formCompras.addEventListener("submit", (e) => {
      e.preventDefault();
      const itemTexto = inputIngrediente.value.trim();
      if (!itemTexto) return;

      const li = document.createElement("li");
      li.textContent = `${itemTexto} `;

      const btnQuitar = document.createElement("button");
      btnQuitar.type = "button";
      btnQuitar.classList.add("btn-quitar");
      btnQuitar.textContent = "X";

      li.appendChild(btnQuitar);
      listaCompras.appendChild(li);
      formCompras.reset();
    });

    // Elimina el <li> que se le indica
    listaCompras.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-quitar")) {
        e.target.closest("li").remove();
      }
    });
  }

  
  //Validar recetas
  const contenedorValidacion = document.getElementById("contenedor-validacion");
  const filtroEstado = document.getElementById("filtro-estado");

  if (contenedorValidacion) {
    // Evento CLICK: edita el estado de la tarjeta o la elimina
    contenedorValidacion.addEventListener("click", (e) => {
      const tarjeta = e.target.closest(".tarjeta");
      if (!tarjeta) return;

      const estadoTexto = tarjeta.querySelector(".estado-texto");

      if (e.target.classList.contains("btn-aprobar")) {
        tarjeta.dataset.estado = "aprobada";
        estadoTexto.textContent = "Estado: Aprobada ✅";
        tarjeta.style.borderLeft = "5px solid #2e7d32";
      } else if (e.target.classList.contains("btn-rechazar")) {
        tarjeta.dataset.estado = "rechazada";
        estadoTexto.textContent = "Estado: Rechazada ❌";
        tarjeta.style.borderLeft = "5px solid #c62828";
      } else if (e.target.classList.contains("btn-eliminar")) {
        tarjeta.remove();
      }
    });
  }

  if (filtroEstado && contenedorValidacion) {
    // Evento CHANGE: filtra las tarjetas visibles según el data-estado
    filtroEstado.addEventListener("change", () => {
      const seleccion = filtroEstado.value;
      const tarjetas = contenedorValidacion.querySelectorAll(".tarjeta");

      tarjetas.forEach((tarjeta) => {
        const coincide = seleccion === "todas" || tarjeta.dataset.estado === seleccion;
        tarjeta.style.display = coincide ? "" : "none";
      });
    });
  }

});