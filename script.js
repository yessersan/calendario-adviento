
/*
  script.js
  Controla el calendario, sobres, cartas y música.
  EDITAR: nombre, bienvenida, fecha de prueba, frases y fotografías.
*/

// ==========================================
// 1. PERSONALIZACIÓN
// ==========================================

const CONFIG = {
    nombre: "Mi persona especial TREYCY ANDRES",

    bienvenida:
        "Hay cosas bonitas que merecen ser descubiertas poco a poco. Preparé 24 pequeñas cartas para ti."
};

// ==========================================
// 2. FECHA DE PRUEBA
// ==========================================

// Funcionamiento normal:
const FECHA_PRUEBA = null;

// Para probar el día 5 de diciembre:
// const FECHA_PRUEBA = "2026-12-05";

// IMPORTANTE:
// El calendario utiliza la fecha local del dispositivo.

// ==========================================
// 3. FRASES Y FOTOGRAFÍAS
// ==========================================

const SORPRESAS = {
  1: {
        frase: "Hoy empieza una pequeña aventura. Quiero que cada día de diciembre te recuerde cuánto significas para mí.",
        foto: "images/dia-01.jpg"
    },

    2: {
        frase: "Entre tantas personas en el mundo, la vida me llevó a ti. Todavía me sorprende que haya sido así.",
        foto: "images/dia-02.jpg"
    },

    3: {
        frase: "Contigo aprendí que los días normales pueden sentirse extraordinarios, solo por compartirlos.",
        foto: "images/dia-03.jpg"
    },

    4: {
        frase: "Si pudiera guardar momentos en una cajita, elegiría cada vez que sonríes sin pensarlo.",
        foto: "images/dia-04.jpg"
    },

    5: {
        frase: "No necesito una fecha especial para decirte que te admiro por cómo eres: fuerte, dulce y auténtica.",
        foto: "images/dia-05.jpg"
    },

    6: {
        frase: "Tu forma de ver la vida me enseña a ser mejor. Gracias por inspirarme sin proponértelo.",
        foto: "images/dia-06.jpg"
    },

    7: {
        frase: "Ojalá siempre tengas motivos para sonreír y personas que te recuerden lo increíble que eres.",
        foto: "images/dia-07.jpg"
    },

    8: {
        frase: "Hay recuerdos que no se olvidan. Cada conversación contigo se ha vuelto uno de mis favoritos.",
        foto: "images/dia-08.jpg"
    },

    9: {
        frase: "Qué bonito es encontrar a alguien con quien hasta el silencio se siente cómodo.",
        foto: "images/dia-09.jpg"
    },

    10: {
        frase: "Mereces un amor tranquilo, sincero y constante. Eso es exactamente lo que quiero darte.",
        foto: "images/dia-10.jpg"
    },

    11: {
        frase: "No todos los días serán perfectos, pero quiero estar a tu lado en los buenos y en los difíciles.",
        foto: "images/dia-11.jpg"
    },

    12: {
        frase: "Si los momentos bonitos fueran estrellas, nuestro cielo ya tendría miles de luces.",
        foto: "images/dia-12.jpg"
    },

    13: {
        frase: "Los detalles pequeños dicen mucho. Te escucho, te pienso y te elijo cada día.",
        foto: "images/dia-13.jpg"
    },

    14: {
        frase: "Hay días en que dudas de ti misma. Recuerda que yo veo en ti algo muy valioso.",
        foto: "images/dia-14.jpg"
    },

    15: {
        frase: "Me gusta imaginar todo lo que todavía nos espera: viajes, risas y planes que aún no conocemos.",
        foto: "images/dia-15.jpg"
    },

    16: {
        frase: "La felicidad está en los instantes sencillos: un café, una canción, una mirada compartida.",
        foto: "images/dia-16.jpg"
    },

    17: {
        frase: "Que la vida te sorprenda con motivos para reír, soñar y seguir brillando como lo haces.",
        foto: "images/dia-17.jpg"
    },

    18: {
        frase: "Hay personas que dejan huellas bonitas sin darse cuenta. Tú eres una de ellas para mí.",
        foto: "images/dia-18.jpg"
    },

    19: {
        frase: "Si pudiera regalarte algo hoy, sería paz para tu corazón y todo el cariño que mereces.",
        foto: "images/dia-19.jpg"
    },

    20: {
        frase: "Cada recuerdo contigo tiene algo único. Gracias por ser parte de los míos.",
        foto: "images/dia-20.jpg"
    },

    21: {
        frase: "Nunca pierdas esa luz tan tuya. El mundo es un lugar mejor porque tú estás en él.",
        foto: "images/dia-21.jpg"
    },

    22: {
        frase: "Se acerca la Navidad, pero el mejor regalo que tengo es haberte encontrado.",
        foto: "images/dia-22.jpg"
    },

    23: {
        frase: "Mañana es un día muy especial, pero hoy quiero recordarte que eres valiosa todos los días.",
        foto: "images/dia-23.jpg"
    },


    24: {
        frase: "Llegamos al último día. Mi deseo es que sonrías mucho, que seas feliz y que nunca te falten razones para creer en las cosas bonitas. Feliz Navidad, con amor de YEZER SANTIAGO PARA TREYCY ANDRES aun guardo tu primera fotografía que me mandaste. ❤️",
        foto: "images/dia-24.jpg"
    }

};

// ==========================================
// 4. ELEMENTOS HTML
// ==========================================

const calendario = document.getElementById("calendar-grid");

const mensajeFecha = document.getElementById("date-message");

const seccionCarta = document.getElementById("letter-section");

const tarjetaCarta = document.getElementById("letter-card");

const tituloCarta = document.getElementById("letter-title");

const imagenCarta = document.getElementById("letter-image");

const mensajeCarta = document.getElementById("letter-message");

const reproductor = document.getElementById("background-music");

const botonMusica = document.getElementById("music-button");

const iconoMusica = document.getElementById("music-icon");

const textoMusica = document.getElementById("music-label");

// ==========================================
// 5. FECHA ACTUAL
// ==========================================

function obtenerFechaActual() {

    if (FECHA_PRUEBA === null) {
        return new Date();
    }

    const coincidencia =
        /^(\d{4})-(\d{2})-(\d{2})$/.exec(FECHA_PRUEBA);

    if (!coincidencia) {
        throw new Error(
            "La fecha de prueba debe tener el formato AAAA-MM-DD."
        );
    }

    const anio = Number(coincidencia[1]);
    const mes = Number(coincidencia[2]);
    const dia = Number(coincidencia[3]);

    const fecha = new Date(anio, mes - 1, dia);

    if (
        fecha.getFullYear() !== anio ||
        fecha.getMonth() !== mes - 1 ||
        fecha.getDate() !== dia
    ) {
        throw new Error("La fecha de prueba no es válida.");
    }

    return fecha;
}

// ==========================================
// 6. COMPROBAR DISPONIBILIDAD
// ==========================================

function puertaDisponible(dia) {

    const fecha = obtenerFechaActual();

    const mes = fecha.getMonth() + 1;

    const diaActual = fecha.getDate();

    // Solo diciembre.
    if (mes !== 12) {
        return false;
    }

    // Solo se permite abrir días que ya llegaron.
    return diaActual >= dia;
}

// ==========================================
// 7. CREAR LOS SOBRES
// ==========================================

function crearCalendario() {

    calendario.innerHTML = "";

    for (let dia = 1; dia <= 24; dia++) {

        const disponible = puertaDisponible(dia);

        const sobre = document.createElement("button");

        sobre.type = "button";

        sobre.className = "envelope";

        sobre.dataset.day = dia;

        const numero = String(dia).padStart(2, "0");

        if (!disponible) {

            sobre.classList.add("locked");

            sobre.disabled = true;

            sobre.setAttribute(
                "aria-label",
                `Sobre del día ${dia}, bloqueado`
            );

            sobre.title =
                "Esta carta todavía no está disponible.";

        } else {

            sobre.setAttribute(
                "aria-label",
                `Abrir carta del día ${dia}`
            );

        }

        sobre.innerHTML = `
            <div class="envelope-body">

                <div class="envelope-flap"></div>

                <span class="envelope-heart">
                    ${disponible ? "♥" : "🔒"}
                </span>

                <span class="envelope-number">
                    ${numero}
                </span>

                <span class="envelope-caption">
                    ${disponible ? "ABRIR CARTA" : "BLOQUEADO"}
                </span>

            </div>
        `;

        if (disponible) {

            sobre.addEventListener("click", () => {

                abrirSobre(dia, sobre);

            });

        }

        calendario.appendChild(sobre);

    }

    actualizarMensajeFecha();

}

// ==========================================
// 8. MENSAJE DE FECHA
// ==========================================

function actualizarMensajeFecha() {

    const fecha = obtenerFechaActual();

    if (fecha.getMonth() !== 11) {

        mensajeFecha.textContent =
            "🔒 Tus cartas estarán disponibles durante diciembre. ¡Vuelve pronto!";

        return;
    }

    const dia = fecha.getDate();

    if (dia < 24) {

        mensajeFecha.textContent =
            `❤️ Hoy es ${dia} de diciembre. Puedes abrir las cartas del 1 al ${dia}.`;

    } else {

        mensajeFecha.textContent =
            "❤️ ¡Las 24 cartas están disponibles! Disfruta cada sorpresa.";

    }

}

// ==========================================
// 9. REPRODUCTOR DE MÚSICA
// ==========================================

function actualizarBotonMusica(reproduciendo) {

    if (reproduciendo) {

        iconoMusica.textContent = "Ⅱ";

        textoMusica.textContent = "Pausar canción";

        botonMusica.setAttribute(
            "aria-label",
            "Pausar música"
        );

    } else {

        iconoMusica.textContent = "▶";

        textoMusica.textContent = "Escuchar canción";

        botonMusica.setAttribute(
            "aria-label",
            "Reproducir música"
        );

    }

}

async function reproducirMusica() {

    try {

        await reproductor.play();

        actualizarBotonMusica(true);

    } catch (error) {

        actualizarBotonMusica(false);

        mensajeFecha.textContent =
            "No se pudo reproducir la canción. Comprueba que music/MORE.mp3 exista y vuelve a intentarlo.";

        console.error("Error al reproducir la música:", error);

    }
}

function pausarMusica() {

    reproductor.pause();

    actualizarBotonMusica(false);

}

botonMusica.addEventListener("click", () => {

    if (reproductor.paused) {

        reproducirMusica();

    } else {

        pausarMusica();

    }

});

// Sincronizar el botón con el reproductor.
reproductor.addEventListener("play", () => {
    actualizarBotonMusica(true);
});

reproductor.addEventListener("pause", () => {
    actualizarBotonMusica(false);
});

reproductor.addEventListener("ended", () => {
    actualizarBotonMusica(false);
});

reproductor.addEventListener("error", () => {

    actualizarBotonMusica(false);

    console.error(
        "No se pudo cargar music/MORE.mp3"
    );

});

// ==========================================
// 10. ABRIR UN SOBRE
// ==========================================

function abrirSobre(dia, sobre) {

    // Volver a verificar la fecha antes de abrir.
    if (!puertaDisponible(dia)) {

        mensajeFecha.textContent =
            "🔒 Todavía no puedes abrir esta carta. Espera hasta su día.";

        return;
    }

    const sorpresa = SORPRESAS[dia];

    if (!sorpresa) {

        mensajeFecha.textContent =
            "No se encontró el contenido de esta carta.";

        return;
    }

    // Evitar múltiples clics durante la animación.
    if (
        sobre.classList.contains("opening") ||
        sobre.classList.contains("opened")
    ) {
        return;
    }

    // La música comienza al abrir el primer sobre
    // si el navegador permite su reproducción.
    if (reproductor.paused) {
        reproducirMusica();
    }

    sobre.disabled = true;

    sobre.classList.add("opening");

    // Esperar a que la solapa se abra.
    setTimeout(() => {

        sobre.classList.remove("opening");

        sobre.classList.add("opened");

        const corazon = sobre.querySelector(".envelope-heart");

        const texto = sobre.querySelector(".envelope-caption");

        corazon.textContent = "♥";

        texto.textContent = "ABIERTA";

        sobre.setAttribute(
            "aria-label",
            `Carta del día ${dia}, abierta`
        );

        mostrarCarta(dia, sorpresa);

    }, 750);

}

// ==========================================
// 11. MOSTRAR LA CARTA
// ==========================================
function mostrarCarta(dia, sorpresa) {

    tituloCarta.textContent =
        `Carta del ${dia} de diciembre`;

    // Se escribe letra por letra
    escribirTexto(mensajeCarta, sorpresa.frase, 35);

    imagenCarta.onerror = function () {

        this.onerror = null;

        this.removeAttribute("src");

        this.alt =
            "No se encontró la fotografía. Revisa el archivo correspondiente en images.";

    };

    imagenCarta.src = sorpresa.foto;

    imagenCarta.alt =
        `Fotografía especial del día ${dia}`;

    seccionCarta.hidden = false;

    tarjetaCarta.classList.remove("show");

    void tarjetaCarta.offsetWidth;

    tarjetaCarta.classList.add("show");

    lanzarCorazones();

    setTimeout(() => {

        seccionCarta.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 150);

}

// ==========================================
// 12. PERSONALIZAR LA PÁGINA
// ==========================================

function personalizarPagina() {

    document.getElementById("person-name").textContent =
        CONFIG.nombre;

    document.getElementById("welcome-message").textContent =
        CONFIG.bienvenida;

}

// ==========================================
// 13. INICIAR EL CALENDARIO
// ==========================================

function iniciarCalendario() {

    try {

        personalizarPagina();

        crearCalendario();

    } catch (error) {

        console.error(error);

        mensajeFecha.textContent =
            "Hay un error en la configuración de la fecha. Revisa FECHA_PRUEBA en script.js.";

    }

}
// ==========================================
// 14. EFECTOS VISUALES
// ==========================================

// Entrada escalonada de los sobres
document.querySelectorAll(".envelope").forEach((sobre, i) => {
    sobre.style.setProperty("--i", i);
});

// Disco de música girando mientras suena
const contenedorMusica = document.querySelector(".music-player");

reproductor.addEventListener("play", () => {
    contenedorMusica.classList.add("sonando");
});

reproductor.addEventListener("pause", () => {
    contenedorMusica.classList.remove("sonando");
});

reproductor.addEventListener("ended", () => {
    contenedorMusica.classList.remove("sonando");
});

// Máquina de escribir
let escritura = null;

function escribirTexto(elemento, texto, velocidad) {

    if (escritura) {
        clearInterval(escritura);
    }

    elemento.textContent = "";
    elemento.classList.add("typing");

    let i = 0;

    escritura = setInterval(() => {

        i++;

        elemento.textContent = texto.slice(0, i);

        if (i >= texto.length) {

            clearInterval(escritura);
            escritura = null;
            elemento.classList.remove("typing");

        }

    }, velocidad);

}

// Lluvia de corazones
function lanzarCorazones(cantidad = 28) {

    const simbolos = ["♥", "♡", "✦", "❤"];

    for (let i = 0; i < cantidad; i++) {

        const corazon = document.createElement("span");

        corazon.className = "corazon-caido";

        corazon.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        corazon.style.left = Math.random() * 100 + "vw";
        corazon.style.fontSize = 14 + Math.random() * 16 + "px";
        corazon.style.animationDuration = 2.5 + Math.random() * 2 + "s";
        corazon.style.animationDelay = Math.random() * 0.5 + "s";

        document.body.appendChild(corazon);

        setTimeout(() => corazon.remove(), 5000);

    }

}

iniciarCalendario();
