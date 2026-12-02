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
  
  2: {
    frase: "Entre tantas personas en este mundo, la vida decidió cruzar nuestros caminos. A veces me pregunto qué habría pasado si nunca te hubiera conocido, y entonces agradezco todavía más que nuestros caminos se hayan encontrado.",
    foto: "images/dia-02.jpg"
  },

  3: {
    frase: "Contigo aprendí que los días normales pueden convertirse en recuerdos extraordinarios. No siempre necesitamos hacer algo especial; a veces, simplemente compartir un momento contigo es suficiente para alegrarme el corazón.",
    foto: "images/dia-03.jpg"
  },

  4: {
    frase: "Si pudiera guardar los momentos más bonitos de mi vida en una cajita, elegiría cada una de tus sonrisas, tus ocurrencias, tus miradas y esos pequeños instantes en los que, sin darte cuenta, haces que todo se sienta mejor.",
    foto: "images/dia-04.jpg"
  },

  5: {
    frase: "Hoy quiero recordarte algo que quizá no te digo lo suficiente: te admiro muchísimo. Admiro tu forma de ser, tu fortaleza, tu dulzura y esa manera tan tuya de seguir adelante incluso cuando las cosas no son fáciles.",
    foto: "images/dia-05.jpg"
  },

  6: {
    frase: "Hay personas que llegan a nuestra vida y nos enseñan cosas sin siquiera intentarlo. Tú me has enseñado a valorar los pequeños detalles, a sonreír más y a encontrar belleza en momentos que antes parecían comunes.",
    foto: "images/dia-06.jpg"
  },

  7: {
    frase: "Deseo que nunca te falten motivos para sonreír, sueños por cumplir y personas que te abracen cuando lo necesites. Y si algún día sientes que el mundo pesa demasiado, espero poder recordarte lo maravillosa que eres.",
    foto: "images/dia-07.jpg"
  },

  8: {
    frase: "Hay conversaciones que terminan, pero se quedan dando vueltas en la mente con una sonrisa. Muchas de las nuestras se han convertido en mis recuerdos favoritos, porque tienen algo que ninguna otra conversación podría tener: tienen un poquito de ti.",
    foto: "images/dia-08.jpg"
  },

  9: {
    frase: "Qué bonito es encontrar a alguien con quien no necesitas fingir, explicar demasiado ni llenar todos los silencios. Contigo, hasta los momentos más tranquilos tienen algo especial, porque tu compañía hace que todo se sienta diferente.",
    foto: "images/dia-09.jpg"
  },

  10: {
    frase: "No quiero ofrecerte un amor perfecto de esos que solo existen en las películas. Quiero ofrecerte uno real: sincero, tranquilo, paciente y constante. Un cariño que se demuestre con hechos, con respeto y con pequeños detalles cada día.",
    foto: "images/dia-10.jpg"
  },

  11: {
    frase: "Sé que no todos los días serán fáciles y que a veces tendremos diferencias. Pero quiero aprender a escucharte, comprenderte y encontrar soluciones contigo. Porque querer a alguien también significa cuidar lo que se construye juntos.",
    foto: "images/dia-11.jpg"
  },

  12: {
    frase: "Si cada momento bonito contigo fuera una estrella, nuestro cielo tendría tantas luces que sería imposible contarlas. Y si alguna vez se apagara una, siempre podríamos crear otra con una nueva sonrisa, una nueva historia o un nuevo recuerdo.",
    foto: "images/dia-12.jpg"
  },

  13: {
    frase: "Tal vez no siempre encuentre las palabras más bonitas, pero quiero que mis acciones hablen por mí. Quiero escucharte cuando tengas mucho que contar, acompañarte cuando estés cansada y demostrarte que tus sentimientos también importan.",
    foto: "images/dia-13.jpg"
  },

  14: {
    frase: "Si algún día dudas de ti, recuerda que eres mucho más que tus errores, tus inseguridades o tus días difíciles. Yo veo en ti una persona valiosa, capaz, hermosa y llena de cualidades que merecen ser reconocidas.",
    foto: "images/dia-14.jpg"
  },

  15: {
    frase: "Me gusta imaginar todo lo que todavía nos espera: lugares que conocer, canciones que compartir, fotografías que guardar y sueños que quizá algún día podamos cumplir. No sé cómo será el futuro, pero me encanta imaginar momentos bonitos contigo.",
    foto: "images/dia-15.jpg"
  },

  16: {
    frase: "A veces la felicidad no necesita grandes regalos ni planes extraordinarios. Puede ser un café compartido, una canción que nos recuerde a nosotros, una conversación inesperada o simplemente verte sonreír después de un día complicado.",
    foto: "images/dia-16.jpg"
  },

  17: {
    frase: "Deseo que la vida te regale tantas cosas bonitas como las que tú mereces. Que nunca dejes de soñar, que tengas valentía para comenzar de nuevo y que siempre encuentres una razón para seguir brillando con esa luz tan tuya.",
    foto: "images/dia-17.jpg"
  },

  18: {
    frase: "Hay personas que pasan por nuestra vida y otras que dejan una huella que permanece. Tú has dejado una de esas huellas bonitas en mi corazón. Y aunque quizá no siempre te lo diga, hay muchas cosas que me recuerdan a ti.",
    foto: "images/dia-18.jpg"
  },

  19: {
    frase: "Si hoy pudiera regalarte algo que no se pueda envolver, te regalaría tranquilidad para tu corazón, confianza en ti misma y la certeza de que mereces recibir todo el cariño, la comprensión y la felicidad que tantas veces das a los demás.",
    foto: "images/dia-19.jpg"
  },

  20: {
    frase: "Cada fotografía guarda un instante, pero también guarda lo que sentimos cuando ese instante ocurrió. Por eso me gusta conservar nuestros recuerdos: porque algún día podremos mirarlos y sonreír al recordar todo lo bonito que vivimos.",
    foto: "images/dia-20.jpg"
  },

  21: {
    frase: "Nunca dejes que nadie apague esa luz tan especial que tienes. Sigue siendo tú, con tus sueños, tus ocurrencias, tus sonrisas y tu manera única de ver la vida. El mundo necesita personas auténticas como tú.",
    foto: "images/dia-21.jpg"
  },

  22: {
    frase: "La Navidad siempre ha sido una época de regalos, luces y deseos. Pero este año hay algo que considero un regalo muy bonito: haber coincidido contigo y tener la oportunidad de guardar recuerdos que siempre llevaré conmigo.",
    foto: "images/dia-22.jpg"
  },

  23: {
    frase: "Mañana será Navidad, pero hoy quiero recordarte que no necesitas esperar una fecha especial para saber cuánto vales. Eres importante en los días festivos, en los días comunes y también en esos días en los que no tienes ganas de sonreír.",
    foto: "images/dia-23.jpg"
  },

  24: {
    frase: "Llegamos al último día de este pequeño calendario, pero no al final de los recuerdos bonitos que todavía podemos crear. Mi deseo para ti es que nunca te falten salud, paz, amor y motivos para sonreír. Feliz Navidad, Tre ycy Andrés. Gracias por formar parte de una historia que siempre guardaré con cariño. Y hay algo que nunca he olvidado: todavía conservo aquella primera fotografía que me mandaste. Para muchos quizá sea solo una foto, pero para mí guarda el recuerdo de un momento que significó mucho. Con todo mi cariño, YEZER SANTIAGO PARA TREYCY ANDRES. ❤️",
    foto: "images/dia-24.jpg"
  }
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
