/* Seleccionar los elementos del DOM */
const inputCedula = document.getElementById("identificacion");
const inputNombre = document.getElementById("nombre-completo");
const inputCorreo = document.getElementById("correo-electronico");
const inputTelefono = document.getElementById("telefono");
const inputFechaNacimiento = document.getElementById("fecha-nacimiento");

const btnRegistrar = document.getElementById("guardar-egresado");

// Todos los campos son obligatorios
const inputsRequeridos = document.querySelectorAll("input[required]");

function validarCedula(numeroCedula) {
    return /^[0-9]{9}$/.test(numeroCedula);

}

function validarNombreCompleto(nombre) {
    return nombre.length >= 2;
}

function validarCorreo(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo); // Uno o más caracteres que no sean espacios ni arrobas, seguido de una arroba, otro bloque similar, un punto y otro bloque final sin espacios ni arrobas.
}

function validarTelefono(telefono) {
    return /^[0-9]{8,12}$/.test(telefono); // Dígitos numéricos, con una longitud total de entre 8 y 12 caracteres, desde el inicio hasta el final
}

function resaltarCampoVacio(){
    let error = false; // asumir que no hay errores

    // Identificacion
    const cedula = inputCedula.value.trim();
    if (!validarCedula(cedula)) {
        inputCedula.classList.add("input-error");
        error = true; // hay un error
    } else {
        inputCedula.classList.remove("input-error");
    }

    // Nombre completo
    const nombre = inputNombre.value.trim();
    if (!validarNombreCompleto(nombre)) {
        inputNombre.classList.add("input-error");
        error = true; // hay un error
    } else {
        inputNombre.classList.remove("input-error");
    }
    //Correo
    const correo = inputCorreo.value.trim();
    if (!validarCorreo(correo)) {
        inputCorreo.classList.add("input-error");
        error = true; // hay un error
    } else {
        inputCorreo.classList.remove("input-error");
    }
    // Telefono
    const telefono = inputTelefono.value.trim();
    if (!validarTelefono(telefono)) {
        inputTelefono.classList.add("input-error");
        error = true; // hay un error
    } else {
        inputTelefono.classList.remove("input-error");
    }
     // Fecha de registro
     /* 
    1 == "1" : True
    1 === "1" : False
    */
    if(inputFechaRegistro.value === ""){
        inputFechaRegistro.classList.add("input-error");
        error = true;
    }else {
        inputFechaRegistro.classList.remove("input-error");
    }

    return error;
}

function validarCamposVacios() {
    const error = resaltarCamposVacios();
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

btnRegistrar.addEventListener("click", validarCamposVacios);