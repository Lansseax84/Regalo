const escenas = {
  cumple: {
    capitulo: "CAPÍTULO 01 · 14 DE MARZO",
    etiqueta: "ISA · ARGENTINA",
    arte: "cumple",
    texto:
      "Es mi cumpleaños. La tarde se va apagando y miro el móvil otra vez: ningún mensaje de Óscar.\n\nSé que está lejos, en España, pero igual me duele. ¿Qué hago?",
    opciones: [
      { texto: "Escribirle: «¿Te olvidaste de mi cumple, osito?»", destino: "mensaje" },
      { texto: "Mandarle un audio: «Te extraño, bb. ¿Cómo estás?»", destino: "audio" }
    ]
  },
  mensaje: {
    capitulo: "CAPÍTULO 01 · UNA RESPUESTA",
    etiqueta: "UN MENSAJE DESDE ESPAÑA",
    arte: "cumple",
    texto:
      "Óscar responde enseguida: «Perdóname, amor. No quería que pensaras que me olvidé. Llevo días intentando organizar algo… quiero ir a Argentina para verte por primera vez».\n\nLa tristeza se mezcla con los nervios. ¿Qué le contesto?",
    opciones: [
      { texto: "«¿De verdad vienes? Me haría muy feliz, bb.»", destino: "aeropuerto" },
      { texto: "«Me asusté un poco… pero quiero verte, osito.»", destino: "aeropuerto" }
    ]
  },
  audio: {
    capitulo: "CAPÍTULO 01 · UNA LLAMADA",
    etiqueta: "UNA VOZ AL OTRO LADO",
    arte: "cumple",
    texto:
      "Al escuchar mi voz, Óscar me llama. «Perdóname, Isa. No me olvidé de ti. Estoy pensando en viajar a Argentina para que por fin podamos vernos».\n\nMe quedo en silencio un segundo. ¿Qué le digo?",
    opciones: [
      { texto: "«Sí, amor. Quiero que vengas.»", destino: "aeropuerto" },
      { texto: "«Me da un poco de miedo, pero también ilusión.»", destino: "aeropuerto" }
    ]
  },
  aeropuerto: {
    capitulo: "CAPÍTULO 02 · POR FIN, CERCA",
    etiqueta: "LLEGADAS · ARGENTINA",
    arte: "aeropuerto",
    texto:
      "Pasan las semanas. El 14 de marzo queda atrás, pero la sorpresa se vuelve real: Óscar viaja desde España y llega a Argentina.\n\nEn el aeropuerto, Isa lo ve salir con la maleta. Después de tantos mensajes y llamadas, por fin están frente a frente. Él sonríe, nervioso, y espera. ¿Qué decide Isa?",
    opciones: [
      { texto: "Correr a abrazarlo con todas mis fuerzas.", destino: "abrazo" },
      { texto: "Acercarme y darle un beso.", destino: "beso" },
      { texto: "Quedarme quieta, sin saber qué hacer.", destino: "nada" }
    ]
  },
  abrazo: {
    capitulo: "FINAL · UN ABRAZO QUE LO DICE TODO",
    etiqueta: "ARGENTINA · JUNTOS",
    arte: "abrazo",
    texto:
      "Isa corre hacia Óscar y lo abraza. Él la rodea con los brazos, todavía sin poder creer que por fin están juntos.\n\n«Feliz cumpleaños, osita. Perdón por hacerte esperar», le susurra. Isa sonríe contra su hombro. La distancia sigue existiendo en el mapa, pero por un momento ya no está entre ellos.",
    opciones: [
      { texto: "Seguir juntos hasta el lago.", destino: "lago" },
      { texto: "Volver al cumpleaños y probar otra decisión.", destino: "cumple" }
    ]
  },
  beso: {
    capitulo: "FINAL · POR FIN, UN BESO",
    etiqueta: "ARGENTINA · JUNTOS",
    arte: "beso",
    texto:
      "Isa se acerca despacio y Óscar también. Se miran, sonríen con nervios y comparten un beso suave, el primero después de tantas llamadas.\n\n«Ahora sí puedo decirte feliz cumpleaños en persona, amor», dice él. Isa le toma la mano. El viaje, la espera y la distancia los han traído hasta ese instante.",
    opciones: [
      { texto: "Seguir juntos hasta el lago.", destino: "lago" },
      { texto: "Volver al cumpleaños y probar otra decisión.", destino: "cumple" }
    ]
  },
  nada: {
    capitulo: "FINAL · UN MOMENTO DIFÍCIL",
    etiqueta: "ARGENTINA · TODAVÍA LEJOS",
    arte: "nada",
    texto:
      "Isa se queda quieta. Óscar baja un poco la mirada; su sonrisa se apaga y se pone triste. Ha cruzado medio mundo con ilusión, pero entiende que ella quizá necesita tiempo.\n\n«Está bien, Isa. No quiero presionarte», dice con suavidad. El encuentro no sale como él soñaba. Tal vez más adelante puedan hablar de lo que sienten.",
    opciones: [{ texto: "Volver al cumpleaños y probar otra decisión.", destino: "cumple" }]
  },
  lago: {
    capitulo: "CAPÍTULO 03 · FINAL DEL ACTO",
    titulo: "Un momento solo nuestro",
    etiqueta: "JUNTO AL LAGO",
    textoAlternativo: "Isa y Óscar se abrazan sentados juntos en un banco junto al lago.",
    arte: "lago",
    texto:
      "Más tarde, Isa y Óscar encuentran un banco junto al lago. Se sientan juntos y se abrazan, tranquilos por primera vez desde que se encontraron.\n\n«Te amo», dice Óscar. «Te quiero, bb», responde Isa. Bajo el cielo de la noche, los dos saben que este recuerdo será suyo para siempre.",
    opciones: [{ texto: "memoria para Isa.", destino: "memoria" }]
  },
  memoria: {
    capitulo: "MEMORIA · FINAL DEL ACTO",
    titulo: "Lo que quería decirte",
    etiqueta: "PARA ISA · CON TODO MI CARIÑO",
    textoAlternativo: "Isa y Óscar abrazados en el banco, junto al lago.",
    arte: "lago",
    memoria: true,
    texto: [
      "Tengo 17 años y, como tú, tengo problemas desde pequeño. Tengo una discapacidad y me dan miedo bastantes cosas bb..",
      "Me daba miedo no poder alcanzar mi sueño de ser programador... La verdad no sabía qué quería ser de mayor... solo me gustaba jugar a videojuegos. Desde pequeño he estado con amigos, sonriendo y haciendo bromas, pero llegó un momento en que lo dejé... Y me quedé solo... y no sabía quién era en si me empezaba a encerrar mucho...",
      "Al alejarme, me daba miedo fracasar y volver a actuar como antes... Me daba y me da miedo decepcionar a mis padres.. Y sobre todo a mí mismo y a la gente que me rodea, o no alcanzar el futuro del sueño que tenia... Me daba miedo bb… quedarme solo toda la vida por mi discapacidad, no poder tener novia.. ni volver a sentir que el tiempo avanzaba... y que todo se volvía más claro...",
      "Desde hace un año he cambiado gracias a la gente que está a mi alrededor. Mi último deseo era algo más.. Ya tenía todo lo que necesitaba: un sueño, confianza y amigos...",
      "Lo único que me faltaba eras tú… y nadie más que tú. Elegiría estar contigo mil millones de veces antes que con cualquier otra persona... Eres graciosa, cariñosa, algo picante y molesta, XDDD.... Me alegro de que hayas aparecido en mi vida..... bb....",
      "Y yo, bb… nunca te dejaré sola amor...."
    ].join("\n\n"),
    opciones: [{ texto: "Volver al principio.", destino: "cumple" }]
  }
};

const titulo = document.querySelector("#story-title");
const etiqueta = document.querySelector("#scene-label");
const texto = document.querySelector("#scene-text");
const opciones = document.querySelector("#choices");
const progreso = document.querySelector("#progress");
const tagEscena = document.querySelector("#scene-tag");
const notaAmor = document.querySelector("#love-note");
const tarjeta = document.querySelector(".story-card");
const canvas = document.querySelector("#scene-art");
const ctx = canvas.getContext("2d");
let capitulosVisitados = new Set();

function rect(x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function dibujarPersona(x, y, camisa, pelo, mirando = 1) {
  rect(x + 4, y, 12, 4, pelo);
  rect(x, y + 4, 20, 12, "#e8b99c");
  rect(x + 2, y + 8, 3, 2, "#29243a");
  rect(x + 13, y + 8, 3, 2, "#29243a");
  rect(x + 4, y + 14, 12, 3, "#bd827c");
  rect(x + 1, y + 16, 18, 12, camisa);
  rect(x + 2, y + 28, 6, 8, "#33364e");
  rect(x + 12, y + 28, 6, 8, "#33364e");

  if (mirando < 0) {
    rect(x + 1, y + 4, 3, 8, pelo);
  } else {
    rect(x + 16, y + 4, 3, 8, pelo);
  }
}

function dibujarCumple() {
  rect(0, 0, 320, 140, "#262b45");
  rect(0, 94, 320, 46, "#39354c");
  rect(19, 16, 75, 58, "#545977");
  rect(25, 22, 63, 46, "#222942");
  rect(53, 22, 5, 46, "#73758a");
  rect(25, 43, 63, 4, "#73758a");
  rect(36, 31, 4, 4, "#f5d490");
  rect(75, 55, 4, 4, "#df9a9b");
  rect(48, 69, 18, 5, "#746b7e");
  rect(27, 74, 58, 5, "#746b7e");
  rect(251, 17, 4, 4, "#f3d9a1");
  rect(277, 35, 3, 3, "#f3d9a1");
  rect(234, 48, 3, 3, "#f3d9a1");
  dibujarPersona(132, 47, "#8492ac", "#392d39");
  rect(115, 93, 88, 5, "#8f7390");
  rect(121, 98, 5, 23, "#75627c");
  rect(192, 98, 5, 23, "#75627c");
  rect(151, 84, 18, 9, "#e9c6a5");
  rect(154, 80, 12, 5, "#f2dbb8");
  rect(159, 75, 3, 5, "#e89c88");
  rect(162, 85, 3, 3, "#e88989");
  rect(161, 52, 4, 4, "#f5d490");
}

function dibujarAeropuerto(final) {
  rect(0, 0, 320, 140, "#242d46");
  rect(0, 85, 320, 55, "#3b3e50");
  rect(0, 18, 320, 46, "#424c67");
  rect(11, 25, 72, 33, "#202b42");
  rect(17, 31, 60, 21, "#7b9aa4");
  rect(97, 21, 120, 35, "#202b42");
  rect(103, 27, 108, 23, "#7b9aa4");
  rect(234, 25, 73, 33, "#202b42");
  rect(240, 31, 61, 21, "#7b9aa4");
  rect(26, 34, 24, 4, "#f3d38e");
  rect(107, 31, 42, 4, "#e8dcbd");
  rect(172, 31, 26, 4, "#e8dcbd");
  rect(252, 35, 37, 4, "#f3d38e");
  rect(18, 71, 284, 5, "#d4bd90");
  dibujarPersona(99, 78, "#b47d85", "#382735");

  if (final === "nada") {
    dibujarPersona(218, 78, "#718aa5", "#473833");
    rect(212, 74, 4, 17, "#473833");
  } else {
    dibujarPersona(178, 78, "#718aa5", "#473833", -1);
    rect(115, 93, 61, 4, "#e8b995");
    rect(128, 83, 35, 4, "#e8b995");

    if (final === "beso") {
      rect(158, 85, 4, 4, "#e88989");
      rect(164, 85, 4, 4, "#e88989");
    }
  }

  rect(152, 109, 16, 4, "#e1c897");
}

function dibujarCorazon(x, y, color) {
  rect(x + 4, y, 4, 4, color);
  rect(x + 12, y, 4, 4, color);
  rect(x, y + 4, 20, 4, color);
  rect(x + 4, y + 8, 12, 4, color);
  rect(x + 8, y + 12, 4, 4, color);
}

function dibujarLago() {
  rect(0, 0, 320, 140, "#202b43");
  rect(0, 59, 320, 38, "#3e5b70");
  rect(0, 97, 320, 43, "#293247");
  rect(22, 23, 4, 4, "#f4d99f");
  rect(59, 39, 3, 3, "#f4d99f");
  rect(261, 27, 4, 4, "#f4d99f");
  rect(292, 46, 3, 3, "#f4d99f");
  rect(20, 73, 52, 3, "#93a8a2");
  rect(226, 66, 66, 3, "#93a8a2");
  rect(74, 84, 36, 3, "#748d9a");
  rect(204, 89, 49, 3, "#748d9a");
  rect(0, 54, 320, 5, "#657178");
  rect(0, 96, 320, 4, "#756d67");
  dibujarCorazon(146, 34, "#e98798");
  dibujarCorazon(183, 47, "#e98798");
  rect(112, 99, 99, 5, "#9a705b");
  rect(118, 104, 5, 23, "#765843");
  rect(200, 104, 5, 23, "#765843");
  dibujarPersona(138, 69, "#b47d85", "#382735");
  dibujarPersona(161, 69, "#718aa5", "#473833", -1);
  rect(151, 87, 18, 5, "#e8b995");
  rect(148, 91, 4, 8, "#e8b995");
  rect(168, 91, 4, 8, "#e8b995");
  rect(145, 127, 46, 3, "#d4bd90");
}

function dibujarEscena(nombre) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (nombre === "cumple") {
    dibujarCumple();
  } else if (nombre === "lago") {
    dibujarLago();
  } else {
    dibujarAeropuerto(nombre);
  }
}

function mostrarEscena(nombre) {
  const escena = escenas[nombre];

  if (!escena) {
    throw new Error(`No se encontró la escena: ${nombre}`);
  }

  if (escena.capitulo.startsWith("CAPÍTULO 01")) {
    capitulosVisitados.add(1);
  } else if (escena.capitulo.startsWith("CAPÍTULO 02")) {
    capitulosVisitados.add(2);
  } else if (escena.capitulo.startsWith("CAPÍTULO 03")) {
    capitulosVisitados.add(3);
  }

  etiqueta.textContent = escena.capitulo;
  titulo.textContent = escena.titulo ?? "A través de la distancia";
  texto.textContent = escena.texto;
  tagEscena.textContent = escena.etiqueta;
  canvas.setAttribute("aria-label", escena.textoAlternativo ?? escena.etiqueta);
  tarjeta.classList.toggle("credits-mode", Boolean(escena.memoria));
  notaAmor.hidden = escena.arte !== "lago";
  dibujarEscena(escena.arte);
  progreso.textContent = capitulosVisitados.size
    ? `Capítulo ${Math.max(...capitulosVisitados)} de 3`
    : "";
  opciones.replaceChildren();

  for (const opcion of escena.opciones) {
    const boton = document.createElement("button");
    boton.className = "choice-button";
    boton.type = "button";
    boton.textContent = opcion.texto;
    boton.addEventListener("click", () => {
      if (opcion.destino === "cumple") {
        capitulosVisitados = new Set();
      }

      mostrarEscena(opcion.destino);
    });
    opciones.append(boton);
  }

  titulo.focus({ preventScroll: true });
}

titulo.tabIndex = -1;
mostrarEscena("cumple");
