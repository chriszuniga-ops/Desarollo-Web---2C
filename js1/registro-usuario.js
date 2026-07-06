const inputcorreo = document.getElementById("correo");

const btnCrearCuenta = document.getElementById("btnCrearCuenta");

const inputRequeridos = document.querySelectorAll("input[required]");

function validarCorreo(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo); // Uno o más caracteres que no sean espacios ni arrobas, seguido de una arroba, otro bloque similar, un punto y otro bloque final sin espacios ni arrobas.
}

function resaltarCampoVacio(){
    let error = false; // asumir que no hay errores

    //Correo
    const correo = inputcorreo.value.trim();
    if (!validarCorreo(correo)) {
        inputcorreo.classList.add("input-error");
        error = true; // hay un error
    } else {
        inputcorreo.classList.remove("input-error");
    }
    return error;
}
function validarCamposVacios() {
    console.log("Hola mundo");
    const error = resaltarCampoVacio();
    if (error) {
        Swal.fire({
            title: "No se puede registrar el egresado",
            text: "Complete los campos resaltados.",
            icon: "warning",
            confirmButtonText: "Aceptar"
        });
    } else {
        Swal.fire({
            title: "Egresado registrado correctamente",
            text: "Los datos han sido guardados correctamente.",
            icon: "success",
            confirmButtonText: "Aceptar"
        });
    }
}

btnCrearCuenta.addEventListener("click", validarCamposVacios);
