
document.addEventListener('DOMContentLoaded', () => {

    const mensaje_uno = document.getElementsByClassName("cc_invalido")
    const mensaje_dos = document.getElementsByClassName("CC_invalido")
    const correo = document.getElementById('correo');
    const clave = document.getElementById('clave');

    const contenedor = form.parentElement;

    // Validación en tiempo real
    function validarcorreo (campo){
    limpiarError(campo);
    const valor = campo.value.trim();
    }


    correo.addEventListener("input", () => validarCorreo(correo, false));
    clave.addEventListener("input", () => validarClave(clave, false));
    correo.addEventListener("blur", () => validarCorreo(correo, true));
    clave.addEventListener ("blur", () => validarClave(clave, true));

    form.addEventListener("submit", (e) => {
    e.preventDefault();
    limpiarTodosErrores(form);

    })

    function validarclave (campo){
    limpiarError(campo);
    const valor = campo.value();
}
    })
