
// ==========================================
// 1. ABRIR Y CERRAR LAS REFLEXIONES
// ==========================================

const tarjetas = document.querySelectorAll(".tema-card");

function cerrarTarjeta(tarjeta, devolverFoco = false) {

    tarjeta.classList.remove("activa");

    const flecha = tarjeta.querySelector(".tema-flecha");
    const contenido = tarjeta.querySelector(".tema-contenido");

    flecha.setAttribute("aria-expanded", "false");

    if (devolverFoco) {
        flecha.focus();
    }

    contenido.inert = true;

    tarjeta.querySelector(".tema-imagenes").inert = false;
    tarjeta.querySelector(".tema-titulo").inert = false;
}

tarjetas.forEach(tarjeta => {

    const abrir = tarjeta.querySelector(".tema-flecha");
    const cerrar = tarjeta.querySelector(".cerrar-tema");
    const contenido = tarjeta.querySelector(".tema-contenido");

    abrir.addEventListener("click", () => {

        // Cerrar las otras tarjetas

        tarjetas.forEach(otraTarjeta => {
            cerrarTarjeta(otraTarjeta);
        });

        // Abrir la tarjeta seleccionada

        tarjeta.classList.add("activa");

        abrir.setAttribute("aria-expanded", "true");

        contenido.inert = false;

        cerrar.focus();

        tarjeta.querySelector(".tema-imagenes").inert = true;
        tarjeta.querySelector(".tema-titulo").inert = true;

    });

    cerrar.addEventListener("click", () => {
        cerrarTarjeta(tarjeta, true);
    });

});


// ==========================================
// 2. AMPLIAR LAS IMÁGENES
// ==========================================

const evidencias = document.querySelectorAll(".evidencia-btn");

const visor = document.querySelector("#visor-imagen");

const imagenAmpliada = document.querySelector("#imagen-ampliada");

const descripcion = document.querySelector("#descripcion-imagen");

const cerrarVisor = document.querySelector(".cerrar-visor");

evidencias.forEach(evidencia => {

    evidencia.addEventListener("click", () => {

        const imagen = evidencia.querySelector("img");

        imagenAmpliada.src = imagen.src;

        imagenAmpliada.alt = imagen.alt;

        descripcion.textContent = imagen.alt;

        visor.showModal();

    });

});


// ==========================================
// 3. CERRAR EL VISOR
// ==========================================

cerrarVisor.addEventListener("click", () => {

    visor.close();

});


// Cerrar al hacer clic fuera de la ventana

visor.addEventListener("click", evento => {

    if (evento.target === visor) {

        const limites = visor.getBoundingClientRect();

        const fuera =
            evento.clientX < limites.left ||
            evento.clientX > limites.right ||
            evento.clientY < limites.top ||
            evento.clientY > limites.bottom;

        if (fuera) {
            visor.close();
        }

    }

});


// ==========================================
// 4. CERRAR REFLEXIONES CON ESCAPE
// ==========================================

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape" && !visor.open) {

        tarjetas.forEach(tarjeta => {

            if (tarjeta.classList.contains("activa")) {
                cerrarTarjeta(tarjeta, true);
            }

        });

    }

});


// ==========================================
// 5. RESTABLECER AL CAMBIAR DE SECCIÓN
// ==========================================

window.addEventListener("hashchange", () => {

    tarjetas.forEach(tarjeta => {
        cerrarTarjeta(tarjeta);
    });

    if (visor.open) {
        visor.close();
    }

});


// ==========================================
// 6. ACTIVIDADES
// ==========================================

const actividades = [

    {
        titulo: "Code Review",
        tema: "Gestión de las emociones",
        imagen: "./Evidencias/Modulo1/Actividad1/CodeRev.png",
        pdf: "./Evidencias/Modulo1/Actividad1/ACTIVIDAD MUSICA.pdf",
        descripcion: "Pendiente por completar.",
        trabajo: "Pendiente por completar."
    },

    {
        titulo: "Factores de estrés",
        tema: "Gestión del estrés",
        imagen: "./Evidencias/Modulo1/Actividad2/Factores de estres.png",
        pdf: "./Evidencias/Modulo1/Actividad2/Actividad estres.pdf",
        descripcion: "Pendiente por completar.",
        trabajo: "Pendiente por completar."
    },

    {
        titulo: "Mi semana posible",
        tema: "Gestión del tiempo",
        imagen: "./Evidencias/Modulo1/Actividad3/Mi semana posible.png",
        pdf: "./Evidencias/Modulo1/Actividad3/Mi semana posibleE.pdf",
        descripcion: "Pendiente por completar.",
        trabajo: "Pendiente por completar."
    },

    {
        titulo: "Quizlet",
        tema: "Técnicas de estudio",
        imagen: "./Evidencias/Modulo1/Actividad4/Quizlet.png",
        pdf: "./Evidencias/Modulo1/Actividad4/Quizlet.pdf",
        descripcion: "Pendiente por completar.",
        trabajo: "Pendiente por completar."
    },

    {
        titulo: "Firma de correo",
        tema: "Correo institucional",
        imagen: "./Evidencias/Modulo1/Actividad5 firma/Firma correo.png",
        pdf: "./Evidencias/Modulo1/Actividad5 firma/Firma correo.pdf",
        descripcion: "Pendiente por completar.",
        trabajo: "Pendiente por completar."
    }

];


// Elementos del apartado de actividades

const botonesActividades = document.querySelectorAll(".actividad-item");
const panelActividad = document.querySelector("#actividad-panel");


// Mostrar la actividad seleccionada

function mostrarActividad(indice) {

    const actividad = actividades[indice];

    document.querySelector("#actividad-numero").textContent =
        "ACTIVIDAD 0" + (indice + 1);

    document.querySelector("#actividad-titulo").textContent =
        actividad.titulo;

    document.querySelector("#actividad-tema").textContent =
        actividad.tema;

    document.querySelector("#actividad-imagen").src =
        actividad.imagen;

    document.querySelector("#actividad-imagen").alt =
        "Instrucciones de " + actividad.titulo;

    document.querySelector("#actividad-pdf").href =
        actividad.pdf;


    // Cambiar el botón seleccionado

    botonesActividades.forEach(boton => {

        const seleccionada = Number(boton.dataset.actividad) === indice;

        boton.classList.toggle("seleccionada", seleccionada);
        boton.setAttribute("aria-pressed", String(seleccionada));

    });


    // Reiniciar la animación

    panelActividad.classList.remove("cambio");

    void panelActividad.offsetWidth;

    panelActividad.classList.add("cambio");

}


// Detectar los clics

botonesActividades.forEach(boton => {

    boton.addEventListener("click", () => {

        const indice = Number(boton.dataset.actividad);

        mostrarActividad(indice);

    });

});


// Mostrar la primera actividad

mostrarActividad(0);


// ==========================================
// 7. EFECTO MÁQUINA DE ESCRIBIR
// ==========================================

const palabrasSobreMi = [
    "aprender.",
    "programar.",
    "la filosofía.",
    "resolver problemas.",
    "descubrir nuevas ideas."
];

const textoAnimado = document.querySelector("#texto-animado");

let indicePalabra = 0;
let indiceLetra = 0;
let borrandoTexto = false;
let tiempoEscritura;


// Función para escribir y borrar

function maquinaEscribir() {

    const palabraActual = palabrasSobreMi[indicePalabra];

    if (borrandoTexto) {

        indiceLetra--;

    } else {

        indiceLetra++;

    }

    textoAnimado.textContent =
        palabraActual.substring(0, indiceLetra);


    let velocidad = borrandoTexto ? 55 : 100;


    // Cuando termina de escribir la palabra

    if (indiceLetra === palabraActual.length && !borrandoTexto) {

        borrandoTexto = true;
        velocidad = 2000;

    }


    // Cuando termina de borrar la palabra

    else if (indiceLetra === 0 && borrandoTexto) {

        borrandoTexto = false;

        indicePalabra =
            (indicePalabra + 1) % palabrasSobreMi.length;

        velocidad = 300;

    }

    tiempoEscritura = setTimeout(maquinaEscribir, velocidad);

}


// Iniciar y detener la animación

function controlarEscritura() {

    clearTimeout(tiempoEscritura);

    if (window.location.hash === "#sobre-mi") {

        indicePalabra = 0;
        indiceLetra = 0;
        borrandoTexto = false;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            textoAnimado.textContent = palabrasSobreMi[0];
            return;
        }

        textoAnimado.textContent = "";

        maquinaEscribir();

    }

}


// Detectar el cambio de sección

window.addEventListener("hashchange", controlarEscritura);


// Comprobar la sección inicial

controlarEscritura();
