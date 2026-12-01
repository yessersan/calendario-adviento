/*
  script.js
  Calendario de Adviento: sobres, cartas, fecha y música.
  Personaliza CONFIG, FECHA_PRUEBA, SORPRESAS y las rutas de fotos.
*/

const CONFIG = {
  nombre: "Mi persona especial TREYCY ANDRES",
  bienvenida: "Hay cosas bonitas que merecen ser descubiertas poco a poco. Preparé 24 pequeñas cartas para ti, una por cada día de diciembre hasta Navidad. ¡Disfrútalas!, Atte: de Yezer Santiago ❤️"
};

// Funcionamiento normal: null.
// Para probar: "2026-12-05"
const FECHA_PRUEBA = null;

const SORPRESAS = {
  1: { frase: "Hoy empieza una pequeña aventura. Quiero que cada día de diciembre te recuerde cuánto significas para mí.", foto: "images/dia-01.jpg" },
  2: { frase: "Entre tantas personas en el mundo, la vida me llevó a ti. Todavía me sorprende que haya sido así.", foto: "images/dia-02.jpg" },
  3: { frase: "Contigo aprendí que los días normales pueden sentirse extraordinarios, solo por compartirlos.", foto: "images/dia-03.jpg" },
  4: { frase: "Si pudiera guardar momentos en una cajita, elegiría cada vez que sonríes sin pensarlo.", foto: "images/dia-04.jpg" },
  5: { frase: "No necesito una fecha especial para decirte que te admiro por cómo eres: fuerte, dulce y auténtica.", foto: "images/dia-05.jpg" },
  6: { frase: "Tu forma de ver la vida me enseña a ser mejor. Gracias por inspirarme sin proponértelo.", foto: "images/dia-06.jpg" },
  7: { frase: "Ojalá siempre tengas motivos para sonreír y personas que te recuerden lo increíble que eres.", foto: "images/dia-07.jpg" },
  8: { frase: "Hay recuerdos que no se olvidan. Cada conversación contigo se ha vuelto uno de mis favoritos.", foto: "images/dia-08.jpg" },
  9: { frase: "Qué bonito es encontrar a alguien con quien hasta el silencio se siente cómodo.", foto: "images/dia-09.jpg" },
  10: { frase: "Mereces un amor tranquilo, sincero y constante. Eso es exactamente lo que quiero darte.", foto: "images/dia-10.jpg" },
  11: { frase: "No todos los días serán perfectos, pero quiero estar a tu lado en los buenos y en los difíciles.", foto: "images/dia-11.jpg" },
  12: { frase: "Si los momentos bonitos fueran estrellas, nuestro cielo ya tendría miles de luces.", foto: "images/dia-12.jpg" },
  13: { frase: "Los detalles pequeños dicen mucho. Te escucho, te pienso y te elijo cada día.", foto: "images/dia-13.jpg" },
  14: { frase: "Hay días en que dudas de ti misma. Recuerda que yo veo en ti algo muy valioso.", foto: "images/dia-14.jpg" },
  15: { frase: "Me gusta imaginar todo lo que todavía nos espera: viajes, risas y planes que aún no conocemos.", foto: "images/dia-15.jpg" },
  16: { frase: "La felicidad está en los instantes sencillos: un café, una canción, una mirada compartida.", foto: "images/dia-16.jpg" },
  17: { frase: "Que la vida te sorprenda con motivos para reír, soñar y seguir brillando como lo haces.", foto: "images/dia-17.jpg" },
  18: { frase: "Hay personas que dejan huellas bonitas sin darse cuenta. Tú eres una de ellas para mí.", foto: "images/dia-18.jpg" },
  19: { frase: "Si pudiera regalarte algo hoy, sería paz para tu corazón y todo el cariño que mereces.", foto: "images/dia-19.jpg" },
  20: { frase: "Cada recuerdo contigo tiene algo único. Gracias por ser parte de los míos.", foto: "images/dia-20.jpg" },
  21: { frase: "Nunca pierdas esa luz tan tuya. El mundo es un lugar mejor porque tú estás en él.", foto: "images/dia-21.jpg" },
  22: { frase: "Se acerca la Navidad, pero el mejor regalo que tengo es haberte encontrado.", foto: "images/dia-22.jpg" },
  23: { frase: "Mañana es un día muy especial, pero hoy quiero recordarte que eres valiosa todos los días.", foto: "images/dia-23.jpg" },
  24: { frase: "Llegamos al último día. Mi deseo es que sonrías mucho, que seas feliz y que nunca te falten razones para creer en las cosas bonitas. Feliz Navidad, con amor de YEZER SANTIAGO PARA TREYCY ANDRES aun guardo tu primera fotografía que me mandaste. ❤️", foto: "images/dia-24.jpg" }
};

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
const contenedorMusica = document.querySelector(".music-player");

function obtenerFechaActual() {
  if (FECHA_PRUEBA === null) return new Date();

  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(FECHA_PRUEBA);
  if (!coincidencia) throw new Error("La fecha de prueba debe tener el formato AAAA-MM-DD.");

  const anio = Number(coincidencia[1]);
  const mes = Number(coincidencia[2]);
  const dia = Number(coincidencia[3]);
  const fecha = new Date(anio, mes - 1, dia);

  if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== dia) {
    throw new Error("La fecha de prueba no es válida.");
  }
  return fecha;
}

function puertaDisponible(dia) {
  const fecha = obtenerFechaActual();
  return fecha.getMonth() === 11 && fecha.getDate() >= dia;
}

function crearCalendario() {
  calendario.innerHTML = "";

  for (let dia = 1; dia <= 24; dia++) {
    const disponible = puertaDisponible(dia);
    const sobre = document.createElement("button");

    sobre.type = "button";
    sobre.className = "envelope";
    sobre.dataset.day = dia;
    sobre.style.setProperty("--i", dia - 1);

    if (!disponible) {
      sobre.classList.add("locked");
      sobre.disabled = true;
      sobre.setAttribute("aria-label", `Sobre del día ${dia}, bloqueado`);
      sobre.title = "Esta carta todavía no está disponible.";
    } else {
      sobre.setAttribute("aria-label", `Abrir carta del día ${dia}`);
      sobre.addEventListener("click", () => abrirSobre(dia, sobre));
    }

    sobre.innerHTML = `
      <div class="envelope-body">
        <div class="envelope-flap"></div>
        <span class="envelope-heart">${disponible ? "♥" : "🔒"}</span>
        <span class="envelope-number">${String(dia).padStart(2, "0")}</span>
        <span class="envelope-caption">${disponible ? "ABRIR CARTA" : "BLOQUEADO"}</span>
      </div>`;

    calendario.appendChild(sobre);
  }
  actualizarMensajeFecha();
}

function actualizarMensajeFecha() {
  const fecha = obtenerFechaActual();

  if (fecha.getMonth() !== 11) {
    mensajeFecha.textContent = "🔒 Tus cartas estarán disponibles durante diciembre. ¡Vuelve pronto!";
    return;
  }

  const dia = fecha.getDate();
  mensajeFecha.textContent = dia < 24
    ? `❤️ Hoy es ${dia} de diciembre. Puedes abrir las cartas del 1 al ${dia}.`
    : "❤️ ¡Las 24 cartas están disponibles! Disfruta cada sorpresa.";
}

function actualizarBotonMusica(reproduciendo) {
  iconoMusica.textContent = reproduciendo ? "Ⅱ" : "▶";
  textoMusica.textContent = reproduciendo ? "Pausar canción" : "Escuchar canción";
  botonMusica.setAttribute("aria-label", reproduciendo ? "Pausar música" : "Reproducir música");
  contenedorMusica.classList.toggle("sonando", reproduciendo);
}

async function reproducirMusica() {
  try {
    await reproductor.play();
    actualizarBotonMusica(true);
  } catch (error) {
    actualizarBotonMusica(false);
    mensajeFecha.textContent = "No se pudo reproducir la canción. Comprueba que music/MORE.mp3 exista y vuelve a intentarlo.";
    console.error("Error al reproducir la música:", error);
  }
}

function pausarMusica() {
  reproductor.pause();
  actualizarBotonMusica(false);
}

botonMusica.addEventListener("click", () => {
  reproductor.paused ? reproducirMusica() : pausarMusica();
});

reproductor.addEventListener("play", () => actualizarBotonMusica(true));
reproductor.addEventListener("pause", () => actualizarBotonMusica(false));
reproductor.addEventListener("ended", () => actualizarBotonMusica(false));
reproductor.addEventListener("error", () => {
  actualizarBotonMusica(false);
  console.error("No se pudo cargar music/MORE.mp3");
});

function abrirSobre(dia, sobre) {
  if (!puertaDisponible(dia)) {
    mensajeFecha.textContent = "🔒 Todavía no puedes abrir esta carta. Espera hasta su día.";
    return;
  }

  const sorpresa = SORPRESAS[dia];
  if (!sorpresa) {
    mensajeFecha.textContent = "No se encontró el contenido de esta carta.";
    return;
  }

  if (sobre.classList.contains("opening") || sobre.classList.contains("opened")) return;

  if (reproductor.paused) reproducirMusica();

  sobre.disabled = true;
  sobre.classList.add("opening");

  setTimeout(() => {
    sobre.classList.remove("opening");
    sobre.classList.add("opened");

    const corazon = sobre.querySelector(".envelope-heart");
    const texto = sobre.querySelector(".envelope-caption");
    corazon.textContent = "♥";
    texto.textContent = "ABIERTA";
    sobre.setAttribute("aria-label", `Carta del día ${dia}, abierta`);

    mostrarCarta(dia, sorpresa);
  }, 750);
}

function mostrarCarta(dia, sorpresa) {
  tituloCarta.textContent = `Carta del ${dia} de diciembre`;
  escribirTexto(mensajeCarta, sorpresa.frase, 35);

  imagenCarta.onerror = function () {
    this.onerror = null;
    this.removeAttribute("src");
    this.alt = "No se encontró la fotografía. Revisa el archivo correspondiente en images.";
  };

  imagenCarta.src = sorpresa.foto;
  imagenCarta.alt = `Fotografía especial del día ${dia}`;

  seccionCarta.hidden = false;
  tarjetaCarta.classList.remove("show");
  void tarjetaCarta.offsetWidth;
  tarjetaCarta.classList.add("show");

  lanzarCorazones();

  setTimeout(() => {
    seccionCarta.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 150);
}

function personalizarPagina() {
  document.getElementById("person-name").textContent = CONFIG.nombre;
  document.getElementById("welcome-message").textContent = CONFIG.bienvenida;
}

function iniciarCalendario() {
  try {
    personalizarPagina();
    crearCalendario();
  } catch (error) {
    console.error(error);
    mensajeFecha.textContent = "Hay un error en la configuración de la fecha. Revisa FECHA_PRUEBA en script.js.";
  }
}

let escritura = null;

function escribirTexto(elemento, texto, velocidad) {
  if (escritura) clearInterval(escritura);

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

function lanzarCorazones(cantidad = 28) {
  const simbolos = ["♥", "♡", "✦", "❤"];

  for (let i = 0; i < cantidad; i++) {
    const corazon = document.createElement("span");
    corazon.className = "corazon-caido";
    corazon.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.fontSize = 14 + Math.random() * 16 + "px";
    corazon.style.animationDuration = 2.5 + Math.random() * 2 + "s";
    corazon.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(corazon);
    setTimeout(() => corazon.remove(), 5000);
  }
}

iniciarCalendario();
