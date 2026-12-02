const formulario = document.querySelector("#form-inicio, #form-receta");
const campos = formulario.querySelectorAll("[aria-describedby]");
const mensajeFormulario = formulario.querySelector(".mensaje-formulario");
const continuarInicio = document.getElementById("continuar-inicio");

const mensajesRequeridos = {
    correo: "Ingresa tu correo electrónico.",
    clave: "Ingresa una contraseña de prueba.",
    nombre: "Ingresa el nombre de la receta.",
    ingredientes: "Ingresa al menos un ingrediente.",
    pasos: "Ingresa las instrucciones de preparación."
};

function obtenerError(campo) {
    const valor = campo.value.trim();

    // Un número incompleto también puede llegar como valor vacío.
    if (campo.validity.badInput) {
        return "Ingresa un monto válido.";
    }

    if (campo.required && valor === "") {
        return mensajesRequeridos[campo.id];
    }

    if (campo.validity.typeMismatch) {
        return "Ingresa un correo válido, por ejemplo chef@ejemplo.com.";
    }

    if (campo.id === "clave" && valor.length < campo.minLength) {
        return "La contraseña debe tener al menos " + campo.minLength + " caracteres.";
    }

    if (campo.id === "ingredientes" &&
        valor.split(",").some(function (ingrediente) {
            return ingrediente.trim() === "";
        })) {
        return "Separa los ingredientes con comas y evita dejar espacios vacíos entre ellas.";
    }

    if (campo.validity.rangeUnderflow) {
        return "El monto debe ser mayor o igual a cero.";
    }

    if (campo.validity.stepMismatch) {
        return "Ingresa un monto con hasta dos decimales.";
    }

    return "";
}

function validarCampo(campo) {
    const mensaje = obtenerError(campo);
    const error = document.getElementById(campo.getAttribute("aria-describedby"));
    error.textContent = mensaje;
    error.hidden = mensaje === "";

    if (mensaje === "") {
        campo.removeAttribute("aria-invalid");
    } else {
        campo.setAttribute("aria-invalid", "true");
    }

    return mensaje === "";
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let primerError = null;

    // Se revisan todos los campos para mostrar los errores en un solo envío.
    for (const campo of campos) {
        if (!validarCampo(campo) && primerError === null) {
            primerError = campo;
        }
    }

    if (primerError !== null) {
        mensajeFormulario.dataset.estado = "error";
        mensajeFormulario.textContent = "Revisa los campos marcados.";
        primerError.focus();
        return;
    }

    mensajeFormulario.dataset.estado = "exito";

    if (continuarInicio !== null) {
        formulario.elements.clave.value = "";
        mensajeFormulario.textContent = "Inicio de sesión simulado correctamente.";
        continuarInicio.hidden = false;
    } else {
        formulario.reset();
        mensajeFormulario.textContent = "Receta validada. Guardado simulado correctamente.";
    }
});

function revisarCorreccion(evento) {
    const campo = evento.target;

    if (campo.getAttribute("aria-invalid") === "true") {
        validarCampo(campo);
    }

    if (formulario.querySelector('[aria-invalid="true"]') === null) {
        mensajeFormulario.textContent = "";
    }

    if (continuarInicio !== null) {
        continuarInicio.hidden = true;
    }
}

formulario.addEventListener("input", revisarCorreccion);
formulario.addEventListener("change", revisarCorreccion);

// Los mensajes propios sustituyen a los avisos nativos con JavaScript activo.
formulario.noValidate = true;
formulario.querySelector('button[type="submit"]').disabled = false;
