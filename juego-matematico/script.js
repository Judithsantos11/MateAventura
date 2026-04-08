let contextoAudio = new (window.AudioContext || window.webkitAudioContext)();

let nivel = "";
let tema = "";
let modo = "";
let num1, num2, respuestaCorrecta;
let puntos = 0;
let preguntaActual = 1;
let vidas = 3;
let estrellas = 0;
let nombre = "";
const totalPreguntas = 10;
let tiempo = 10;
let temporizador;

let medallas = {
  bronce: 0,
  plata: 0,
  oro: 0
};

// ==============================
// MINI JUEGOS - VARIABLES
// ==============================

// SERPIENTES Y ESCALERAS
let posicionJugador = 1;
let casillasEscalera = { 3: 8, 6: 12, 11: 17, 15: 22 };
let casillasSerpiente = { 9: 4, 14: 7, 19: 13, 24: 16 };
let dadoPendiente = 0;
let respuestaMiniJuego = 0;
let recompensaMiniJuegoDada = false;

// UNO
let unoObjetivo = null;
let unoOpciones = [];
let unoRonda = 1;
let unoPuntos = 0;

// DOMINÓ
let dominoIndiceActual = 0;
let dominoPuntos = 0;
let dominoPares = [];

// ==============================
// VARIABLES AJEDREZ
// ==============================
let ajedrezTablero = [];
let ajedrezTurno = "blanco";
let ajedrezSeleccion = null;
let ajedrezMovimientos = [];
let ajedrezMovimientoPendiente = null;
let ajedrezJuegoTerminado = false;
let ajedrezRespuesta = 0;

let reyBlancoMovido = false;
let reyNegroMovido = false;
let torreBlancaIzqMovida = false;
let torreBlancaDerMovida = false;
let torreNegraIzqMovida = false;
let torreNegraDerMovida = false;

// PROBLEMAS
let preguntasUsadasProblemas = [];

// ==============================
// BASE DE PROBLEMAS
// ==============================
const problemas = {
  primaria: {
    suma: [
      { texto: "Ana tiene 5 manzanas y le regalan 3 más. ¿Cuántas tiene ahora?", respuesta: 8, explicacion: "5 + 3 = 8." },
      { texto: "Luis juntó 7 canicas y encontró 2 más. ¿Cuántas tiene en total?", respuesta: 9, explicacion: "7 + 2 = 9." },
      { texto: "Sofía tenía 4 flores y recogió 6 más. ¿Cuántas tiene?", respuesta: 10, explicacion: "4 + 6 = 10." },
      { texto: "Pedro tenía 9 lápices y compró 1 más. ¿Cuántos tiene?", respuesta: 10, explicacion: "9 + 1 = 10." },
      { texto: "Hay 3 perros y llegan 5 más. ¿Cuántos hay?", respuesta: 8, explicacion: "3 + 5 = 8." }
    ],
    resta: [
      { texto: "Carlos tenía 10 dulces y se comió 4. ¿Cuántos le quedan?", respuesta: 6, explicacion: "10 - 4 = 6." },
      { texto: "Había 12 globos y se rompieron 5. ¿Cuántos quedan?", respuesta: 7, explicacion: "12 - 5 = 7." },
      { texto: "María tenía 9 galletas y regaló 3. ¿Cuántas le quedaron?", respuesta: 6, explicacion: "9 - 3 = 6." },
      { texto: "Había 15 peces y 4 se escondieron. ¿Cuántos ves?", respuesta: 11, explicacion: "15 - 4 = 11." },
      { texto: "Tomás tenía 8 juguetes y perdió 2. ¿Cuántos tiene?", respuesta: 6, explicacion: "8 - 2 = 6." }
    ],
    multiplicacion: [
      { texto: "Hay 3 cajas con 4 lápices cada una. ¿Cuántos lápices hay en total?", respuesta: 12, explicacion: "3 × 4 = 12." },
      { texto: "Un salón tiene 5 filas con 2 sillas cada una. ¿Cuántas sillas hay?", respuesta: 10, explicacion: "5 × 2 = 10." },
      { texto: "Hay 4 bolsas con 3 naranjas cada una. ¿Cuántas naranjas hay?", respuesta: 12, explicacion: "4 × 3 = 12." },
      { texto: "Si tienes 2 cajas con 6 crayones cada una, ¿cuántos crayones hay?", respuesta: 12, explicacion: "2 × 6 = 12." },
      { texto: "Hay 7 mesas con 2 libros en cada una. ¿Cuántos libros hay?", respuesta: 14, explicacion: "7 × 2 = 14." }
    ],
    division: [
      { texto: "Si tienes 12 dulces y los repartes entre 3 niños, ¿cuántos recibe cada uno?", respuesta: 4, explicacion: "12 ÷ 3 = 4." },
      { texto: "Si 8 galletas se reparten entre 2 niños, ¿cuántas recibe cada uno?", respuesta: 4, explicacion: "8 ÷ 2 = 4." },
      { texto: "Hay 15 pelotas para 5 cajas. ¿Cuántas van en cada caja?", respuesta: 3, explicacion: "15 ÷ 5 = 3." },
      { texto: "Repartes 20 lápices entre 4 amigos. ¿Cuántos recibe cada uno?", respuesta: 5, explicacion: "20 ÷ 4 = 5." },
      { texto: "Si 18 caramelos son para 6 niños, ¿cuántos recibe cada uno?", respuesta: 3, explicacion: "18 ÷ 6 = 3." }
    ],
    fracciones: [
      { texto: "Si una pizza se divide en 4 partes y te comes 1, ¿qué fracción comiste? (solo numerador)", respuesta: 1, explicacion: "Comiste 1/4." },
      { texto: "Si un pastel se divide en 2 partes y comes 1, ¿qué numerador tiene la fracción?", respuesta: 1, explicacion: "Comiste 1/2." },
      { texto: "Si una barra se divide en 3 partes y tomas 2, ¿cuál es el numerador?", respuesta: 2, explicacion: "Tomaste 2/3." },
      { texto: "Si una naranja se parte en 4 y comes 2, ¿qué numerador tiene la fracción?", respuesta: 2, explicacion: "Comiste 2/4." },
      { texto: "Si una torta se divide en 5 partes y tomas 3, ¿qué numerador tiene la fracción?", respuesta: 3, explicacion: "Tomaste 3/5." }
    ],
    algebra: [
      { texto: "Si x = 5, ¿cuánto vale x + 2?", respuesta: 7, explicacion: "5 + 2 = 7." },
      { texto: "Si x = 4, ¿cuánto vale x + 3?", respuesta: 7, explicacion: "4 + 3 = 7." },
      { texto: "Si x = 6, ¿cuánto vale x + 1?", respuesta: 7, explicacion: "6 + 1 = 7." },
      { texto: "Si x = 3, ¿cuánto vale x + 5?", respuesta: 8, explicacion: "3 + 5 = 8." },
      { texto: "Si x = 2, ¿cuánto vale x + 4?", respuesta: 6, explicacion: "2 + 4 = 6." }
    ]
  },

  secundaria: {
    suma: [
      { texto: "Una temperatura sube 15 grados y luego 8 más. ¿Cuál es el aumento total?", respuesta: 23, explicacion: "15 + 8 = 23." },
      { texto: "Un autobús lleva 20 pasajeros y suben 14 más. ¿Cuántos hay?", respuesta: 34, explicacion: "20 + 14 = 34." },
      { texto: "Una tienda vendió 32 cuadernos y luego 11 más. ¿Cuántos vendió?", respuesta: 43, explicacion: "32 + 11 = 43." },
      { texto: "Un jugador tenía 18 puntos y ganó 9 más. ¿Cuántos tiene?", respuesta: 27, explicacion: "18 + 9 = 27." },
      { texto: "Había 40 alumnos y llegaron 6 más. ¿Cuántos hay?", respuesta: 46, explicacion: "40 + 6 = 46." }
    ],
    resta: [
      { texto: "Un jugador tenía 45 puntos y perdió 18. ¿Con cuántos quedó?", respuesta: 27, explicacion: "45 - 18 = 27." },
      { texto: "Una caja tenía 50 hojas y usaron 13. ¿Cuántas quedan?", respuesta: 37, explicacion: "50 - 13 = 37." },
      { texto: "Un salón tenía 38 alumnos y faltaron 7. ¿Cuántos asistieron?", respuesta: 31, explicacion: "38 - 7 = 31." },
      { texto: "Una tienda tenía 70 dulces y vendió 25. ¿Cuántos quedaron?", respuesta: 45, explicacion: "70 - 25 = 45." },
      { texto: "Había 90 monedas y se gastaron 40. ¿Cuántas quedan?", respuesta: 50, explicacion: "90 - 40 = 50." }
    ],
    multiplicacion: [
      { texto: "Hay 12 filas con 8 sillas en cada una. ¿Cuántas sillas hay?", respuesta: 96, explicacion: "12 × 8 = 96." },
      { texto: "Una fábrica hace 9 cajas con 7 productos cada una. ¿Cuántos productos hay?", respuesta: 63, explicacion: "9 × 7 = 63." },
      { texto: "Hay 11 mesas con 6 libros cada una. ¿Cuántos libros hay?", respuesta: 66, explicacion: "11 × 6 = 66." },
      { texto: "Si compras 13 paquetes de 4 galletas, ¿cuántas galletas tienes?", respuesta: 52, explicacion: "13 × 4 = 52." },
      { texto: "Hay 15 filas con 3 alumnos cada una. ¿Cuántos alumnos hay?", respuesta: 45, explicacion: "15 × 3 = 45." }
    ],
    division: [
      { texto: "Si 84 alumnos se reparten en 7 grupos, ¿cuántos alumnos hay por grupo?", respuesta: 12, explicacion: "84 ÷ 7 = 12." },
      { texto: "Si 96 dulces se reparten entre 8 niños, ¿cuántos recibe cada uno?", respuesta: 12, explicacion: "96 ÷ 8 = 12." },
      { texto: "Si 72 hojas se dividen entre 9 alumnos, ¿cuántas recibe cada uno?", respuesta: 8, explicacion: "72 ÷ 9 = 8." },
      { texto: "Si 60 lápices se reparten entre 5 salones, ¿cuántos tocan por salón?", respuesta: 12, explicacion: "60 ÷ 5 = 12." },
      { texto: "Si 45 canicas se reparten entre 9 niños, ¿cuántas recibe cada uno?", respuesta: 5, explicacion: "45 ÷ 9 = 5." }
    ],
    fracciones: [
      { texto: "Si tienes 2/4 de una barra de chocolate, ¿cuántas partes tienes? (solo numerador)", respuesta: 2, explicacion: "2/4 significa 2 partes." },
      { texto: "Si tienes 3/5 de una pizza, ¿cuántas partes tienes? (solo numerador)", respuesta: 3, explicacion: "3/5 significa 3 partes." },
      { texto: "Si tienes 1/3 de un pastel, ¿cuántas partes tienes? (solo numerador)", respuesta: 1, explicacion: "1/3 significa 1 parte." },
      { texto: "Si tienes 4/6 de una barra, ¿cuántas partes tienes? (solo numerador)", respuesta: 4, explicacion: "4/6 significa 4 partes." },
      { texto: "Si tienes 5/8 de una figura, ¿cuántas partes tienes? (solo numerador)", respuesta: 5, explicacion: "5/8 significa 5 partes." }
    ],
    algebra: [
      { texto: "Si x = 8, ¿cuánto vale 2x?", respuesta: 16, explicacion: "2 × 8 = 16." },
      { texto: "Si x = 6, ¿cuánto vale 2x?", respuesta: 12, explicacion: "2 × 6 = 12." },
      { texto: "Si x = 9, ¿cuánto vale 2x?", respuesta: 18, explicacion: "2 × 9 = 18." },
      { texto: "Si x = 7, ¿cuánto vale 2x?", respuesta: 14, explicacion: "2 × 7 = 14." },
      { texto: "Si x = 10, ¿cuánto vale 2x?", respuesta: 20, explicacion: "2 × 10 = 20." }
    ]
  },

  bachillerato: {
    suma: [
      { texto: "Una empresa ganó 250 pesos en la mañana y 340 en la tarde. ¿Cuánto ganó en total?", respuesta: 590, explicacion: "250 + 340 = 590." }
    ],
    resta: [
      { texto: "Una tienda tenía 800 productos y vendió 275. ¿Cuántos quedan?", respuesta: 525, explicacion: "800 - 275 = 525." }
    ],
    multiplicacion: [
      { texto: "Un paquete contiene 24 cajas con 15 cuadernos cada una. ¿Cuántos cuadernos hay?", respuesta: 360, explicacion: "24 × 15 = 360." }
    ],
    division: [
      { texto: "Si una empresa ganó 960 pesos en 12 días por igual, ¿cuánto ganó por día?", respuesta: 80, explicacion: "960 ÷ 12 = 80." }
    ],
    fracciones: [
      { texto: "¿Cuánto es 1/2 de 20?", respuesta: 10, explicacion: "La mitad de 20 es 10." }
    ],
    algebra: [
      { texto: "Si x = 6, ¿cuánto vale 3x + 2?", respuesta: 20, explicacion: "3(6) + 2 = 20." }
    ]
  },

  universidad: {
    suma: [
      { texto: "Un laboratorio registró 1250 datos el lunes y 980 el martes. ¿Cuántos datos registró en total?", respuesta: 2230, explicacion: "1250 + 980 = 2230." }
    ],
    resta: [
      { texto: "Una biblioteca tenía 5000 archivos y eliminó 1275 duplicados. ¿Cuántos quedaron?", respuesta: 3725, explicacion: "5000 - 1275 = 3725." }
    ],
    multiplicacion: [
      { texto: "Una encuesta fue aplicada a 48 grupos con 32 estudiantes cada uno. ¿A cuántos estudiantes se aplicó?", respuesta: 1536, explicacion: "48 × 32 = 1536." }
    ],
    division: [
      { texto: "Si 1440 datos se organizan en 24 bloques iguales, ¿cuántos datos hay por bloque?", respuesta: 60, explicacion: "1440 ÷ 24 = 60." }
    ],
    fracciones: [
      { texto: "¿Cuánto es 3/4 de 100?", respuesta: 75, explicacion: "75." }
    ],
    algebra: [
      { texto: "Si x = 10, ¿cuánto vale 4x - 6?", respuesta: 34, explicacion: "4(10) - 6 = 34." }
    ]
  }
};

// ==============================
// UTILIDADES DE USUARIO
// ==============================
function obtenerClaveJugador() {
  return nombre.trim().toLowerCase().replace(/\s+/g, "_");
}

function obtenerClaveRecord() {
  return `recordMate_${obtenerClaveJugador()}`;
}

function obtenerClaveUsuario(tipo) {
  return `${tipo}_${obtenerClaveJugador()}`;
}

function guardarMedallasPorUsuario() {
  if (!nombre) return;
  localStorage.setItem(obtenerClaveUsuario("medallasBronce"), medallas.bronce);
  localStorage.setItem(obtenerClaveUsuario("medallasPlata"), medallas.plata);
  localStorage.setItem(obtenerClaveUsuario("medallasOro"), medallas.oro);
}

function cargarMedallasPorUsuario() {
  if (!nombre) return;
  medallas.bronce = parseInt(localStorage.getItem(obtenerClaveUsuario("medallasBronce"))) || 0;
  medallas.plata = parseInt(localStorage.getItem(obtenerClaveUsuario("medallasPlata"))) || 0;
  medallas.oro = parseInt(localStorage.getItem(obtenerClaveUsuario("medallasOro"))) || 0;
  actualizarTextoMedallasMenu();
}

function actualizarTextoMedallasMenu() {
  let bronceTexto = document.getElementById("medallasBronceTexto");
  let plataTexto = document.getElementById("medallasPlataTexto");
  let oroTexto = document.getElementById("medallasOroTexto");

  if (bronceTexto) bronceTexto.textContent = medallas.bronce;
  if (plataTexto) plataTexto.textContent = medallas.plata;
  if (oroTexto) oroTexto.textContent = medallas.oro;
}

function cargarDatosJugador() {
  if (!nombre) return;

  let recordActual = parseInt(localStorage.getItem(obtenerClaveRecord())) || 0;

  cargarMedallasPorUsuario();

  let record = document.getElementById("record");
  let recordMenu = document.getElementById("recordMenu");
  let nombreMenu = document.getElementById("nombreMenu");

  if (record) record.textContent = recordActual;
  if (recordMenu) recordMenu.textContent = recordActual;
  if (nombreMenu) nombreMenu.textContent = nombre;
}

function guardarRecord() {
  let recordActual = parseInt(localStorage.getItem(obtenerClaveRecord())) || 0;
  if (puntos > recordActual) {
    localStorage.setItem(obtenerClaveRecord(), puntos);
  }
}

// ==============================
// NAVEGACIÓN
// ==============================
function ocultarTodasLasPantallas() {
  const pantallas = [
    "pantalla-inicio", "pantalla-menu", "pantalla-aprender", "pantalla-record",
    "pantalla-creditos", "pantalla-niveles", "pantalla-modo", "pantalla-temas",
    "pantalla-juego", "pantalla-final", "pantalla-diversion"
  ];

  pantallas.forEach(id => {
    let el = document.getElementById(id);
    if (el) el.classList.add("oculto");
  });
}

function entrarMenu() {
  nombre = document.getElementById("nombreJugador").value.trim();

  if (nombre === "") {
    alert("Por favor escribe tu nombre");
    return;
  }

  cargarDatosJugador();
  ocultarTodasLasPantallas();
  document.getElementById("pantalla-menu").classList.remove("oculto");
}

function volverMenu() {
  clearInterval(temporizador);
  cargarDatosJugador();
  ocultarTodasLasPantallas();
  document.getElementById("pantalla-menu").classList.remove("oculto");
}

function irAJugar() {
  ocultarTodasLasPantallas();
  document.getElementById("pantalla-niveles").classList.remove("oculto");
}

function mostrarAprender() {
  ocultarTodasLasPantallas();
  document.getElementById("pantalla-aprender").classList.remove("oculto");
}

function mostrarRecord() {
  cargarDatosJugador();
  ocultarTodasLasPantallas();
  document.getElementById("pantalla-record").classList.remove("oculto");
}

function mostrarCreditos() {
  ocultarTodasLasPantallas();
  document.getElementById("pantalla-creditos").classList.remove("oculto");
}

// ==============================
// FLUJO DEL JUEGO
// ==============================
function seleccionarNivel(n) {
  nivel = n;
  document.getElementById("pantalla-niveles").classList.add("oculto");
  document.getElementById("pantalla-modo").classList.remove("oculto");
}

function seleccionarModo(m) {
  modo = m;
  document.getElementById("pantalla-modo").classList.add("oculto");
  document.getElementById("pantalla-temas").classList.remove("oculto");
}

function seleccionarTema(t) {
  tema = t;
  puntos = 0;
  preguntaActual = 1;
  vidas = 3;
  estrellas = 0;
  preguntasUsadasProblemas = [];

  document.getElementById("pantalla-temas").classList.add("oculto");
  document.getElementById("pantalla-juego").classList.remove("oculto");

  document.getElementById("saludoJugador").textContent = `¡Hola, ${nombre}! 👋`;
  document.getElementById("puntos").textContent = puntos;
  document.getElementById("contador").textContent = preguntaActual;
  document.getElementById("vidas").textContent = vidas;
  document.getElementById("estrellas").textContent = estrellas;
  document.getElementById("medalla").textContent = "Ninguna";

  actualizarBarra();
  generarPregunta();
}

function generarPregunta() {
  clearInterval(temporizador);
  tiempo = 10;

  document.getElementById("tiempo").textContent = tiempo;
  document.getElementById("explicacion").textContent = "";
  document.getElementById("respuesta").value = "";
  document.getElementById("mensaje").textContent = "";
  document.getElementById("efectoVisual").textContent = "";
  document.getElementById("efectoVisual").className = "";

  if (modo === "problemas") {
    generarProblema();
  } else {
    generarOperacion();
  }

  iniciarTemporizador();
}

function generarOperacion() {
  let simbolo = "";

  if (tema === "suma") {
    num1 = Math.floor(Math.random() * 20) + 1;
    num2 = Math.floor(Math.random() * 20) + 1;
    simbolo = "+";
    respuestaCorrecta = num1 + num2;
  } else if (tema === "resta") {
    num1 = Math.floor(Math.random() * 20) + 10;
    num2 = Math.floor(Math.random() * 10) + 1;
    simbolo = "-";
    respuestaCorrecta = num1 - num2;
  } else if (tema === "multiplicacion") {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    simbolo = "×";
    respuestaCorrecta = num1 * num2;
  } else if (tema === "division") {
    num2 = Math.floor(Math.random() * 9) + 1;
    respuestaCorrecta = Math.floor(Math.random() * 10) + 1;
    num1 = num2 * respuestaCorrecta;
    simbolo = "÷";
  } else if (tema === "fracciones") {
    respuestaCorrecta = 2;
    document.getElementById("pregunta").textContent = "¿Cuánto es 1/2 de 4?";
    return;
  } else if (tema === "algebra") {
    num1 = Math.floor(Math.random() * 10) + 1;
    respuestaCorrecta = num1 + 3;
    document.getElementById("pregunta").textContent = `Si x = ${num1}, ¿cuánto vale x + 3?`;
    return;
  }

  document.getElementById("pregunta").textContent = `¿Cuánto es ${num1} ${simbolo} ${num2}?`;
}

function generarProblema() {
  let lista = problemas[nivel]?.[tema];

  if (!lista || lista.length === 0) {
    document.getElementById("pregunta").textContent = "No hay problemas cargados en este tema.";
    respuestaCorrecta = 0;
    document.getElementById("explicacion").dataset.texto = "Agrega más ejercicios en el script.";
    return;
  }

  if (preguntasUsadasProblemas.length >= lista.length) {
    preguntasUsadasProblemas = [];
  }

  let indicesDisponibles = [];
  for (let i = 0; i < lista.length; i++) {
    if (!preguntasUsadasProblemas.includes(i)) {
      indicesDisponibles.push(i);
    }
  }

  let indiceElegido = indicesDisponibles[Math.floor(Math.random() * indicesDisponibles.length)];
  preguntasUsadasProblemas.push(indiceElegido);

  let problema = lista[indiceElegido];

  document.getElementById("pregunta").textContent = problema.texto;
  respuestaCorrecta = problema.respuesta;
  document.getElementById("explicacion").dataset.texto = problema.explicacion;
}

function iniciarTemporizador() {
  temporizador = setInterval(() => {
    tiempo--;
    document.getElementById("tiempo").textContent = tiempo;

    if (tiempo <= 0) {
      clearInterval(temporizador);
      perderVida("⏰ Se acabó el tiempo");
      mostrarExplicacion();
    }
  }, 1000);
}

function verificarRespuesta() {
  clearInterval(temporizador);

  let respuestaUsuario = parseInt(document.getElementById("respuesta").value);
  let mensaje = document.getElementById("mensaje");
  let efecto = document.getElementById("efectoVisual");

  if (respuestaUsuario === respuestaCorrecta) {
    puntos += 10;
    estrellas++;
    mensaje.textContent = "¡Correcto!";
    efecto.textContent = "✨ ¡Bien hecho!";
    efecto.className = "acierto";
    sonidoAcierto();
    document.getElementById("explicacion").textContent = "";
  } else {
    vidas--;
    mensaje.textContent = "Incorrecto";
    efecto.textContent = "❌ Inténtalo otra vez";
    efecto.className = "error";
    sonidoError();
    mostrarExplicacion();
  }

  document.getElementById("puntos").textContent = puntos;
  document.getElementById("vidas").textContent = vidas;
  document.getElementById("estrellas").textContent = estrellas;

  actualizarMedalla();

  if (vidas <= 0) {
    setTimeout(() => finalizarJuego(), 1200);
  } else {
    siguientePaso();
  }
}

function mostrarExplicacion() {
  let texto = "";

  if (modo === "problemas") {
    texto = document.getElementById("explicacion").dataset.texto || "";
  } else {
    texto = `La respuesta correcta es ${respuestaCorrecta}.`;
  }

  document.getElementById("explicacion").textContent = texto;
}

function perderVida(mensaje) {
  vidas--;
  document.getElementById("vidas").textContent = vidas;
  document.getElementById("mensaje").textContent = mensaje;

  if (vidas <= 0) {
    setTimeout(() => finalizarJuego(), 1800);
  } else {
    setTimeout(() => siguientePaso(), 1800);
  }
}

function siguientePaso() {
  if (preguntaActual < totalPreguntas) {
    preguntaActual++;
    document.getElementById("contador").textContent = preguntaActual;
    actualizarBarra();

    setTimeout(() => generarPregunta(), 1000);
  } else {
    setTimeout(() => finalizarJuego(), 1000);
  }
}

function actualizarBarra() {
  let porcentaje = (preguntaActual / totalPreguntas) * 100;
  document.getElementById("progreso").style.width = porcentaje + "%";
}

function actualizarMedalla() {
  let medallaTexto = "Ninguna";

  if (puntos >= 80) {
    medallaTexto = "🥇 Oro";
  } else if (puntos >= 50) {
    medallaTexto = "🥈 Plata";
  } else if (puntos >= 20) {
    medallaTexto = "🥉 Bronce";
  }

  document.getElementById("medalla").textContent = medallaTexto;
}

function finalizarJuego() {
  clearInterval(temporizador);
  guardarRecord();

  document.getElementById("pantalla-juego").classList.add("oculto");
  document.getElementById("pantalla-final").classList.remove("oculto");

  let medallaGanada = "Ninguna";
  let mensajeFinal = document.getElementById("mensaje-final");

  if (puntos >= 80) {
    medallaGanada = "🥇 Oro";
    medallas.oro++;
    mensajeFinal.textContent = "🏆 ¡Excelente trabajo!";
    mensajeFinal.className = "mensaje-final ganaste";
  } else if (puntos >= 50) {
    medallaGanada = "🥈 Plata";
    medallas.plata++;
    mensajeFinal.textContent = "👏 ¡Muy bien! Sigue practicando.";
    mensajeFinal.className = "mensaje-final normal";
  } else if (puntos >= 20) {
    medallaGanada = "🥉 Bronce";
    medallas.bronce++;
    mensajeFinal.textContent = "🙂 ¡Bien hecho! Ya vas avanzando.";
    mensajeFinal.className = "mensaje-final normal";
  } else {
    mensajeFinal.textContent = "📚 No te rindas, puedes mejorar.";
    mensajeFinal.className = "mensaje-final perdiste";
  }

  guardarMedallasPorUsuario();
  actualizarTextoMedallasMenu();

  document.getElementById("resultado-final").textContent =
    `${nombre}, obtuviste ${puntos} puntos, ${estrellas} estrellas y la medalla ${medallaGanada}.`;
}

// ==============================
// SONIDOS
// ==============================
function sonidoAcierto() {
  let osc = contextoAudio.createOscillator();
  let gain = contextoAudio.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(600, contextoAudio.currentTime);
  gain.gain.setValueAtTime(0.1, contextoAudio.currentTime);

  osc.connect(gain);
  gain.connect(contextoAudio.destination);

  osc.start();
  osc.stop(contextoAudio.currentTime + 0.15);
}

function sonidoError() {
  let osc = contextoAudio.createOscillator();
  let gain = contextoAudio.createGain();

  osc.type = "square";
  osc.frequency.setValueAtTime(220, contextoAudio.currentTime);
  gain.gain.setValueAtTime(0.1, contextoAudio.currentTime);

  osc.connect(gain);
  gain.connect(contextoAudio.destination);

  osc.start();
  osc.stop(contextoAudio.currentTime + 0.2);
}

// ==============================
// ZONA DE DIVERSIÓN
// ==============================
function entrarZonaDiversion() {
  cargarMedallasPorUsuario();
  ocultarTodasLasPantallas();
  document.getElementById("pantalla-diversion").classList.remove("oculto");
}

function abrirMiniJuego(juego) {
  let contenedor = document.getElementById("miniJuegoContenido");
  cargarMedallasPorUsuario();

  // UNO: 3 bronce
  if (juego === "uno" && medallas.bronce < 3) {
    contenedor.innerHTML = `<p class="bloqueado">🔒 Necesitas 3 medallas de bronce para desbloquear UNO.<br>Actualmente tienes ${medallas.bronce}/3.</p>`;
    return;
  }

  // SERPIENTES: 3 plata
  if (juego === "serpientes" && medallas.plata < 3) {
    contenedor.innerHTML = `<p class="bloqueado">🔒 Necesitas 3 medallas de plata para desbloquear Serpientes y Escaleras.<br>Actualmente tienes ${medallas.plata}/3.</p>`;
    return;
  }

  // DOMINO: 3 oro
  if (juego === "domino" && medallas.oro < 3) {
    contenedor.innerHTML = `<p class="bloqueado">🔒 Necesitas 3 medallas de oro para desbloquear Dominó.<br>Actualmente tienes ${medallas.oro}/3.</p>`;
    return;
  }

  // AJEDREZ: 5 oro
  if (juego === "ajedrez" && medallas.oro < 5) {
    contenedor.innerHTML = `<p class="bloqueado">🔒 Necesitas 5 medallas de oro para desbloquear Ajedrez.<br>Actualmente tienes ${medallas.oro}/5.</p>`;
    return;
  }

  if (juego === "uno") iniciarUno(contenedor);
  else if (juego === "serpientes") iniciarSerpientes(contenedor);
  else if (juego === "domino") iniciarDomino(contenedor);
  else if (juego === "ajedrez") iniciarAjedrez(contenedor);
}
// ==============================
// 🟥 UNO MÁGICO PRO
// ==============================

let unoMazo = [];
let unoJugador = [];
let unoBot = [];
let unoCartaCentro = null;
let unoColorActual = "";
let unoTurnoJugador = true;
let unoSentido = 1;
let unoBloqueado = false;

// Modal matemático
let unoCartaPendiente = null;
let unoIndicePendiente = null;

// ------------------------------
// Iniciar UNO
// ------------------------------
function iniciarUno() {
  unoMazo = crearMazoUno();
  barajar(unoMazo);

  unoJugador = [];
  unoBot = [];
  unoTurnoJugador = true;
  unoSentido = 1;
  unoBloqueado = false;
  unoCartaPendiente = null;
  unoIndicePendiente = null;

  for (let i = 0; i < 7; i++) {
    unoJugador.push(unoMazo.pop());
    unoBot.push(unoMazo.pop());
  }

  do {
    unoCartaCentro = unoMazo.pop();
  } while (unoCartaCentro.tipo !== "numero");

  unoColorActual = unoCartaCentro.color;

  renderUno();
}

// ------------------------------
// Crear mazo UNO
// ------------------------------
function crearMazoUno() {
  const colores = ["rojo", "azul", "verde", "amarillo"];
  const mazo = [];

  colores.forEach(color => {
    for (let n = 0; n <= 9; n++) {
      mazo.push({ color, tipo: "numero", valor: n });
      if (n !== 0) mazo.push({ color, tipo: "numero", valor: n });
    }

    mazo.push({ color, tipo: "especial", valor: "+2" });
    mazo.push({ color, tipo: "especial", valor: "+2" });

    mazo.push({ color, tipo: "especial", valor: "⛔" });
    mazo.push({ color, tipo: "especial", valor: "⛔" });

    mazo.push({ color, tipo: "especial", valor: "🔄" });
    mazo.push({ color, tipo: "especial", valor: "🔄" });
  });

  // Comodines
  for (let i = 0; i < 4; i++) {
    mazo.push({ color: "negro", tipo: "comodin", valor: "🃏" });
    mazo.push({ color: "negro", tipo: "comodin4", valor: "+4" });
  }

  return mazo;
}

// ------------------------------
// Barajar
// ------------------------------
function barajar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// ------------------------------
// Render principal UNO
// ------------------------------
function renderUno() {
  const contenedor = document.getElementById("miniJuegoContenido");

  contenedor.innerHTML = `
    <div class="uno-pro-container">
      <h3 class="uno-titulo">🟥 UNO Mágico</h3>

      <div class="uno-info-top">
        <div class="uno-info-card">🤖 Bot: ${unoBot.length} cartas</div>
        <div class="uno-info-card">
          🎨 Color actual:
          <span class="color-texto ${unoColorActual}">
            ${unoColorActual.toUpperCase()}
          </span>
        </div>
      </div>

      <div class="uno-bot-area">
        ${unoBot.map(() => `<div class="carta-uno-bot"></div>`).join("")}
      </div>

      <div class="uno-centro-area">
        <div class="mazo-uno" onclick="robarCartaUno()">
          🂠<br><small>Robar</small>
        </div>

        <div class="carta-centro-wrapper">
          ${renderCartaUno(unoCartaCentro, true)}
        </div>
      </div>

      <h4 class="uno-subtitulo">Tus cartas</h4>

      <div class="uno-mano-area">
        ${unoJugador.map((carta, i) => `
          <div onclick="intentarJugarCartaUno(${i})">
            ${renderCartaUno(carta, false)}
          </div>
        `).join("")}
      </div>

      <div class="uno-acciones">
        <button onclick="robarCartaUno()">🂠 Robar carta</button>
      </div>

      <p id="unoMensaje" class="uno-mensaje">Tu turno. Elige una carta.</p>

      <!-- MODAL MATEMÁTICO -->
      <div id="unoModalMatematico" class="uno-modal oculto">
        <div class="uno-modal-contenido">
          <h3>🧠 Resuelve para usar la carta</h3>
          <p id="unoPreguntaMatematica">¿Cuánto es 2 + 2?</p>

          <input type="number" id="unoRespuestaMatematica" placeholder="Tu respuesta">

          <div class="uno-modal-botones">
            <button onclick="confirmarRespuestaUno()">✅ Confirmar</button>
            <button onclick="cerrarModalUno()">❌ Cancelar</button>
          </div>
        </div>
      </div>

      <!-- MODAL ELEGIR COLOR -->
      <div id="unoModalColor" class="uno-modal oculto">
        <div class="uno-modal-contenido">
          <h3>🎨 Elige un color</h3>
          <div class="uno-colores-opciones">
            <button class="btn-color rojo" onclick="elegirColorUno('rojo')">Rojo</button>
            <button class="btn-color azul" onclick="elegirColorUno('azul')">Azul</button>
            <button class="btn-color verde" onclick="elegirColorUno('verde')">Verde</button>
            <button class="btn-color amarillo" onclick="elegirColorUno('amarillo')">Amarillo</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ------------------------------
// Render visual de carta
// ------------------------------
function renderCartaUno(carta, centro = false) {
  let contenido = carta.valor;

  return `
    <div class="carta-uno ${carta.color} ${centro ? 'centro' : ''}">
      <div class="carta-esquina arriba">${contenido}</div>
      <div class="ovalo-blanco">
        <span>${contenido}</span>
      </div>
      <div class="carta-esquina abajo">${contenido}</div>
    </div>
  `;
}

// ------------------------------
// Validar si una carta se puede jugar
// ------------------------------
function cartaValida(carta) {
  return (
    carta.color === unoColorActual ||
    carta.valor === unoCartaCentro.valor ||
    carta.color === "negro"
  );
}

// ------------------------------
// Intentar jugar carta del jugador
// ------------------------------
function intentarJugarCartaUno(indice) {
  if (!unoTurnoJugador) return;

  const carta = unoJugador[indice];

  if (!cartaValida(carta)) {
    mostrarMensajeUno("❌ Esa carta no se puede jugar.");
    return;
  }

  // TODAS las cartas requieren ejercicio
  unoCartaPendiente = carta;
  unoIndicePendiente = indice;
  abrirModalMatematicoUno();
}

// ------------------------------
// Generar ejercicio aleatorio
// ------------------------------
let unoRespuestaCorrecta = 0;

function abrirModalMatematicoUno() {
  const modal = document.getElementById("unoModalMatematico");
  const pregunta = document.getElementById("unoPreguntaMatematica");
  const input = document.getElementById("unoRespuestaMatematica");

  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const tipo = Math.floor(Math.random() * 3);

  let texto = "";

  if (tipo === 0) {
    texto = `¿Cuánto es ${a} + ${b}?`;
    unoRespuestaCorrecta = a + b;
  } else if (tipo === 1) {
    let mayor = Math.max(a, b);
    let menor = Math.min(a, b);
    texto = `¿Cuánto es ${mayor} - ${menor}?`;
    unoRespuestaCorrecta = mayor - menor;
  } else {
    texto = `¿Cuánto es ${a} × ${b}?`;
    unoRespuestaCorrecta = a * b;
  }

  pregunta.textContent = texto;
  input.value = "";
  modal.classList.remove("oculto");
}

// ------------------------------
// Cerrar modal ejercicio
// ------------------------------
function cerrarModalUno() {
  document.getElementById("unoModalMatematico").classList.add("oculto");
  unoCartaPendiente = null;
  unoIndicePendiente = null;
}

// ------------------------------
// Confirmar respuesta ejercicio
// ------------------------------
function confirmarRespuestaUno() {
  const input = document.getElementById("unoRespuestaMatematica");
  const respuesta = parseInt(input.value);

  if (respuesta === unoRespuestaCorrecta) {
    document.getElementById("unoModalMatematico").classList.add("oculto");
    mostrarMensajeUno("✅ Correcto. Puedes usar la carta.");

    const carta = unoCartaPendiente;

    if (carta.color === "negro") {
      document.getElementById("unoModalColor").classList.remove("oculto");
    } else {
      jugarCartaJugador(unoIndicePendiente);
      unoCartaPendiente = null;
      unoIndicePendiente = null;
    }

  } else {
    mostrarMensajeUno("❌ Incorrecto. No pudiste usar la carta.");
    document.getElementById("unoModalMatematico").classList.add("oculto");
    unoCartaPendiente = null;
    unoIndicePendiente = null;
  }
}

// ------------------------------
// Elegir color para comodín
// ------------------------------
function elegirColorUno(color) {
  document.getElementById("unoModalColor").classList.add("oculto");
  unoColorActual = color;

  jugarCartaJugador(unoIndicePendiente, true);

  unoCartaPendiente = null;
  unoIndicePendiente = null;
}

// ------------------------------
// Jugar carta del jugador
// ------------------------------
function jugarCartaJugador(indice, yaEligioColor = false) {
  const carta = unoJugador.splice(indice, 1)[0];
  unoCartaCentro = carta;

  if (carta.color !== "negro") {
    unoColorActual = carta.color;
  } else if (!yaEligioColor) {
    unoColorActual = "rojo";
  }

  aplicarEfectoCarta(carta, "bot");

  if (unoJugador.length === 0) {
    renderUno();
    mostrarMensajeUno("🎉 ¡Ganaste el UNO Mágico!");
    return;
  }

  renderUno();

  setTimeout(() => {
    if (!unoBloqueado) {
      unoTurnoJugador = false;
      turnoBotUno();
    } else {
      unoBloqueado = false;
      unoTurnoJugador = true;
      renderUno();
    }
  }, 800);
}

// ------------------------------
// Robar carta jugador
// ------------------------------
function robarCartaUno() {
  if (!unoTurnoJugador) return;

  if (unoMazo.length === 0) {
    mostrarMensajeUno("⚠️ Ya no hay cartas en el mazo.");
    return;
  }

  unoJugador.push(unoMazo.pop());
  mostrarMensajeUno("🂠 Robaste una carta.");
  renderUno();

  unoTurnoJugador = false;
  setTimeout(turnoBotUno, 1000);
}

// ------------------------------
// Turno del bot
// ------------------------------
function turnoBotUno() {
  let jugada = unoBot.findIndex(c => cartaValida(c));

  if (jugada === -1) {
    if (unoMazo.length > 0) {
      unoBot.push(unoMazo.pop());
      renderUno();
      mostrarMensajeUno("🤖 El bot robó una carta.");
    }
    unoTurnoJugador = true;
    return;
  }

  const carta = unoBot.splice(jugada, 1)[0];
  unoCartaCentro = carta;

  if (carta.color !== "negro") {
    unoColorActual = carta.color;
  } else {
    const colores = ["rojo", "azul", "verde", "amarillo"];
    unoColorActual = colores[Math.floor(Math.random() * colores.length)];
  }

  aplicarEfectoCarta(carta, "jugador");

  renderUno();
  mostrarMensajeUno(`🤖 El bot jugó ${carta.valor}`);

  if (unoBot.length === 0) {
    mostrarMensajeUno("😢 El bot ganó.");
    return;
  }

  setTimeout(() => {
    if (!unoBloqueado) {
      unoTurnoJugador = true;
      renderUno();
    } else {
      unoBloqueado = false;
      turnoBotUno();
    }
  }, 900);
}

// ------------------------------
// Aplicar efectos de cartas especiales
// ------------------------------
function aplicarEfectoCarta(carta, objetivo) {
  if (carta.valor === "+2") {
    for (let i = 0; i < 2; i++) {
      if (unoMazo.length > 0) {
        if (objetivo === "jugador") unoJugador.push(unoMazo.pop());
        else unoBot.push(unoMazo.pop());
      }
    }
    unoBloqueado = true;
  }

  if (carta.valor === "+4") {
    for (let i = 0; i < 4; i++) {
      if (unoMazo.length > 0) {
        if (objetivo === "jugador") unoJugador.push(unoMazo.pop());
        else unoBot.push(unoMazo.pop());
      }
    }
    unoBloqueado = true;
  }

  if (carta.valor === "⛔") {
    unoBloqueado = true;
  }

  if (carta.valor === "🔄") {
    unoBloqueado = true;
  }
}

// ------------------------------
// Mensajes UNO
// ------------------------------
function mostrarMensajeUno(texto) {
  setTimeout(() => {
    const msg = document.getElementById("unoMensaje");
    if (msg) msg.textContent = texto;
  }, 50);
}
// ==============================
// 🐍 SERPIENTES Y ESCALERAS PRO REALISTA FINAL
// ==============================

let serpPos = 1;
let serpMeta = 100;

let serpientes = {
  98: 78,
  95: 75,
  92: 73,
  83: 63,
  69: 49,
  64: 60,
  59: 39,
  48: 29
};

let escaleras = {
  3: 22,
  8: 27,
  20: 41,
  28: 47,
  36: 58,
  51: 71,
  71: 91,
  80: 99
};

let serpBloqueado = false;
let dadoActual = 1;
let preguntaSerpActual = null;

// ------------------------------
// Iniciar juego
// ------------------------------
function iniciarSerpientes() {
  serpPos = 1;
  serpBloqueado = false;
  dadoActual = 1;

  renderSerpientesBase();

  setTimeout(() => {
    dibujarSerpientesYEscaleras();
    colocarFichaEnCasilla(serpPos, false);
    mostrarCaraDado(1);
  }, 120);
}

// ------------------------------
// Render base SOLO UNA VEZ
// ------------------------------
function renderSerpientesBase() {
  const contenedor = document.getElementById("miniJuegoContenido");

  let casillasHTML = "";

  for (let fila = 9; fila >= 0; fila--) {
    let inicio = fila * 10 + 1;
    let fin = inicio + 9;
    let numeros = [];

    if ((9 - fila) % 2 === 0) {
      for (let i = fin; i >= inicio; i--) numeros.push(i);
    } else {
      for (let i = inicio; i <= fin; i++) numeros.push(i);
    }

    numeros.forEach(num => {
      casillasHTML += `
        <div class="casilla-serp" id="casilla-${num}">
          <span class="numero-casilla">${num}</span>
        </div>
      `;
    });
  }

  contenedor.innerHTML = `
    <div class="serpientes-pro-container">
      <h3 class="serp-titulo">🐍 Serpientes y Escaleras Matemático</h3>

      <div class="serp-info-top">
        <div class="serp-info-card">📍 Posición: <span id="serpPosTexto">${serpPos}</span></div>
        <div class="serp-info-card">🎯 Meta: ${serpMeta}</div>
      </div>

      <div class="tablero-serp-wrapper">
        <div id="tableroSerp" class="tablero-serp">
          ${casillasHTML}
        </div>

        <svg id="lineasTablero" class="lineas-tablero"></svg>

        <!-- FICHA REAL -->
        <div id="fichaJugadorSerp" class="ficha-jugador-real">🟣</div>
      </div>

      <!-- PANEL DE PREGUNTA DENTRO DEL JUEGO -->
      <div id="serpPanelPregunta" class="serp-panel-pregunta oculto">
        <h4>🧠 Resuelve para lanzar el dado</h4>
        <p id="serpPreguntaTexto">¿Cuánto es 5 + 5?</p>
        <input type="number" id="serpRespuestaInput" placeholder="Tu respuesta">
        <div class="serp-botones-pregunta">
          <button onclick="verificarPreguntaSerp()">✅ Responder</button>
          <button onclick="cerrarPreguntaSerp()">❌ Cancelar</button>
        </div>
      </div>

      <!-- DADO 3D REAL -->
      <div class="zona-dado-real">
        <div class="escena-dado">
          <div id="dado3d" class="dado-3d">
            <div class="cara frente">${crearPuntosDado(1)}</div>
            <div class="cara atras">${crearPuntosDado(2)}</div>
            <div class="cara derecha">${crearPuntosDado(3)}</div>
            <div class="cara izquierda">${crearPuntosDado(4)}</div>
            <div class="cara arriba">${crearPuntosDado(5)}</div>
            <div class="cara abajo">${crearPuntosDado(6)}</div>
          </div>
        </div>

        <p class="resultado-dado">🎲 Último número: <span id="numeroDadoTexto">${dadoActual}</span></p>
      </div>

      <div class="serp-acciones">
        <button id="btnLanzarDado" onclick="abrirPreguntaSerp()">🎲 Lanzar dado</button>
      </div>

      <p id="serpMensaje" class="serp-mensaje">Resuelve una operación para poder lanzar el dado.</p>
    </div>
  `;
}

// ------------------------------
// Crear puntos del dado
// ------------------------------
function crearPuntosDado(num) {
  const mapas = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9]
  };

  let html = `<div class="cara-grid">`;

  for (let i = 1; i <= 9; i++) {
    html += `<span class="punto-dado ${mapas[num].includes(i) ? "activo" : ""}"></span>`;
  }

  html += `</div>`;
  return html;
}

// ------------------------------
// Dibujar serpientes y escaleras REALISTAS
// ------------------------------
function dibujarSerpientesYEscaleras() {
  const svg = document.getElementById("lineasTablero");
  const tablero = document.getElementById("tableroSerp");
  if (!svg || !tablero) return;

  svg.innerHTML = "";

  const tableroRect = tablero.getBoundingClientRect();
  svg.setAttribute("width", tablero.clientWidth);
  svg.setAttribute("height", tablero.clientHeight);

  function centroCasilla(num) {
    const casilla = document.getElementById(`casilla-${num}`);
    if (!casilla) return null;

    const rect = casilla.getBoundingClientRect();

    return {
      x: rect.left - tableroRect.left + rect.width / 2,
      y: rect.top - tableroRect.top + rect.height / 2
    };
  }

  // ESCALERAS
  Object.entries(escaleras).forEach(([inicio, fin]) => {
    const p1 = centroCasilla(Number(inicio));
    const p2 = centroCasilla(Number(fin));
    if (!p1 || !p2) return;

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.sqrt(dx * dx + dy * dy);

    const nx = -dy / len;
    const ny = dx / len;

    const sep = 14;

    const x1a = p1.x + nx * sep;
    const y1a = p1.y + ny * sep;
    const x2a = p2.x + nx * sep;
    const y2a = p2.y + ny * sep;

    const x1b = p1.x - nx * sep;
    const y1b = p1.y - ny * sep;
    const x2b = p2.x - nx * sep;
    const y2b = p2.y - ny * sep;

    svg.innerHTML += `
      <line x1="${x1a}" y1="${y1a}" x2="${x2a}" y2="${y2a}" class="linea-escalera"/>
      <line x1="${x1b}" y1="${y1b}" x2="${x2b}" y2="${y2b}" class="linea-escalera"/>
    `;

    const steps = 7;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;

      const cx1 = x1a + (x2a - x1a) * t;
      const cy1 = y1a + (y2a - y1a) * t;
      const cx2 = x1b + (x2b - x1b) * t;
      const cy2 = y1b + (y2b - y1b) * t;

      svg.innerHTML += `
        <line x1="${cx1}" y1="${cy1}" x2="${cx2}" y2="${cy2}" class="peldaño-escalera"/>
      `;
    }
  });

  // SERPIENTES MÁS REALISTAS
  Object.entries(serpientes).forEach(([inicio, fin], index) => {
    const p1 = centroCasilla(Number(inicio));
    const p2 = centroCasilla(Number(fin));
    if (!p1 || !p2) return;

    const offset = index % 2 === 0 ? 60 : -60;
    const midX = (p1.x + p2.x) / 2 + offset;
    const midY = (p1.y + p2.y) / 2;

    const id = `serpientePath${inicio}`;

    svg.innerHTML += `
      <defs>
        <filter id="sombraSerp${inicio}" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="2" dy="3" stdDeviation="3" flood-color="#00000055"/>
        </filter>
      </defs>

      <path id="${id}" d="M ${p1.x} ${p1.y}
        Q ${midX} ${midY},
          ${p2.x} ${p2.y}"
        class="linea-serpiente"
        filter="url(#sombraSerp${inicio})"
      />

      <!-- manchas -->
      <circle cx="${(p1.x + midX) / 2}" cy="${(p1.y + midY) / 2}" r="5" class="mancha-serpiente"/>
      <circle cx="${(midX + p2.x) / 2}" cy="${(midY + p2.y) / 2}" r="5" class="mancha-serpiente"/>

      <!-- cabeza -->
      <ellipse cx="${p1.x}" cy="${p1.y}" rx="16" ry="12" class="cabeza-serpiente"/>
      <circle cx="${p1.x - 5}" cy="${p1.y - 3}" r="2" fill="white"/>
      <circle cx="${p1.x + 5}" cy="${p1.y - 3}" r="2" fill="white"/>
      <circle cx="${p1.x - 5}" cy="${p1.y - 3}" r="1" fill="black"/>
      <circle cx="${p1.x + 5}" cy="${p1.y - 3}" r="1" fill="black"/>
      <path d="M ${p1.x} ${p1.y + 6} Q ${p1.x} ${p1.y + 14}, ${p1.x + 6} ${p1.y + 18}" class="lengua-serpiente"/>
    `;
  });
}

// ------------------------------
// Colocar ficha exactamente en casilla
// ------------------------------
function colocarFichaEnCasilla(num, animar = true) {
  const ficha = document.getElementById("fichaJugadorSerp");
  const casilla = document.getElementById(`casilla-${num}`);
  const tablero = document.getElementById("tableroSerp");

  if (!ficha || !casilla || !tablero) return;

  const tableroRect = tablero.getBoundingClientRect();
  const casillaRect = casilla.getBoundingClientRect();

  const x = casillaRect.left - tableroRect.left + casillaRect.width / 2 - 18;
  const y = casillaRect.top - tableroRect.top + casillaRect.height / 2 - 18;

  if (!animar) ficha.style.transition = "none";
  else ficha.style.transition = "left 0.28s ease, top 0.28s ease, transform 0.28s ease";

  ficha.style.left = `${x}px`;
  ficha.style.top = `${y}px`;

  setTimeout(() => {
    ficha.style.transition = "left 0.28s ease, top 0.28s ease, transform 0.28s ease";
  }, 50);

  actualizarTextoPosicion();
}

// ------------------------------
// Actualizar posición en texto
// ------------------------------
function actualizarTextoPosicion() {
  const posTexto = document.getElementById("serpPosTexto");
  if (posTexto) posTexto.textContent = serpPos;
}

// ------------------------------
// Abrir pregunta dentro del juego
// ------------------------------
function abrirPreguntaSerp() {
  if (serpBloqueado) return;

  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;

  preguntaSerpActual = {
    texto: `¿Cuánto es ${a} + ${b}?`,
    respuesta: a + b
  };

  document.getElementById("serpPreguntaTexto").textContent = preguntaSerpActual.texto;
  document.getElementById("serpRespuestaInput").value = "";
  document.getElementById("serpPanelPregunta").classList.remove("oculto");
}

function cerrarPreguntaSerp() {
  document.getElementById("serpPanelPregunta").classList.add("oculto");
}

function verificarPreguntaSerp() {
  const valor = parseInt(document.getElementById("serpRespuestaInput").value);

  if (valor === preguntaSerpActual.respuesta) {
    cerrarPreguntaSerp();
    lanzarDadoSerp();
  } else {
    mostrarMensajeSerp("❌ Incorrecto. Intenta otra vez.");
  }
}

// ------------------------------
// Lanzar dado animado real
// ------------------------------
function lanzarDadoSerp() {
  serpBloqueado = true;

  const dado = document.getElementById("dado3d");
  const btn = document.getElementById("btnLanzarDado");
  if (btn) btn.disabled = true;

  dado.classList.add("girando");

  setTimeout(() => {
    dado.classList.remove("girando");

    dadoActual = Math.floor(Math.random() * 6) + 1;
    document.getElementById("numeroDadoTexto").textContent = dadoActual;

    mostrarCaraDado(dadoActual);
    moverFichaPasoAPaso(dadoActual);
  }, 1500);
}

function mostrarCaraDado(num) {
  const dado = document.getElementById("dado3d");
  if (!dado) return;

  const rotaciones = {
    1: "rotateX(0deg) rotateY(0deg)",
    2: "rotateX(0deg) rotateY(180deg)",
    3: "rotateX(0deg) rotateY(-90deg)",
    4: "rotateX(0deg) rotateY(90deg)",
    5: "rotateX(-90deg) rotateY(0deg)",
    6: "rotateX(90deg) rotateY(0deg)"
  };

  dado.style.transform = rotaciones[num];
}

// ------------------------------
// Mover ficha paso a paso (SOLO LA FICHA)
// ------------------------------
function moverFichaPasoAPaso(pasos) {
  let movimientos = 0;

  const intervalo = setInterval(() => {
    if (movimientos < pasos && serpPos < serpMeta) {
      serpPos++;
      movimientos++;
      colocarFichaEnCasilla(serpPos, true);
    } else {
      clearInterval(intervalo);

      setTimeout(() => {
        revisarCasillaEspecial();
      }, 450);
    }
  }, 420);
}

// ------------------------------
// Revisar serpiente o escalera
// ------------------------------
function revisarCasillaEspecial() {
  if (escaleras[serpPos]) {
    let destino = escaleras[serpPos];
    mostrarMensajeSerp(`🪜 ¡Subiste por una escalera hasta ${destino}!`);
    animarMovimientoEspecial(destino, "sube");
    return;
  }

  if (serpientes[serpPos]) {
    let destino = serpientes[serpPos];
    mostrarMensajeSerp(`🐍 ¡Caíste en una serpiente! Bajas a ${destino}`);
    animarMovimientoEspecial(destino, "baja");
    return;
  }

  finalizarTurnoSerp();
}

// ------------------------------
// Animar subir/bajar sobre escalera o serpiente
// ------------------------------
function animarMovimientoEspecial(destino, tipo) {
  const ficha = document.getElementById("fichaJugadorSerp");
  if (!ficha) return;

  ficha.classList.add(tipo === "sube" ? "subiendo" : "bajando");

  const subirOBajar = destino > serpPos ? 1 : -1;

  const intervalo = setInterval(() => {
    if (serpPos !== destino) {
      serpPos += subirOBajar;
      colocarFichaEnCasilla(serpPos, true);
    } else {
      clearInterval(intervalo);

      setTimeout(() => {
        ficha.classList.remove("subiendo", "bajando");
        finalizarTurnoSerp();
      }, 250);
    }
  }, 260);
}

// ------------------------------
// Finalizar turno
// ------------------------------
function finalizarTurnoSerp() {
  colocarFichaEnCasilla(serpPos, true);
  mostrarCaraDado(dadoActual);

  if (serpPos >= serpMeta) {
    mostrarMensajeSerp("🎉 ¡Ganaste Serpientes y Escaleras!");
    serpBloqueado = false;
    const btn = document.getElementById("btnLanzarDado");
    if (btn) btn.disabled = false;
    return;
  }

  serpBloqueado = false;
  const btn = document.getElementById("btnLanzarDado");
  if (btn) btn.disabled = false;

  mostrarMensajeSerp("🎲 Resuelve otra operación para seguir avanzando.");
}

// ------------------------------
// Mensaje
// ------------------------------
function mostrarMensajeSerp(texto) {
  setTimeout(() => {
    const msg = document.getElementById("serpMensaje");
    if (msg) msg.textContent = texto;
  }, 50);
}



// ==============================
// ⚫ DOMINÓ PRO REALISTA
// ==============================

let dominoMazo = [];
let dominoJugador = [];
let dominoBot = [];
let dominoMesa = [];
let dominoTurnoJugador = true;
let dominoLadoPendiente = null;
let dominoPreguntaActual = null;

// ------------------------------
// Iniciar Dominó
// ------------------------------
function iniciarDomino() {
  dominoMazo = crearFichasDomino();
  barajar(dominoMazo);

  dominoJugador = [];
  dominoBot = [];
  dominoMesa = [];
  dominoTurnoJugador = true;
  dominoLadoPendiente = null;
  dominoPreguntaActual = null;

  for (let i = 0; i < 7; i++) {
    dominoJugador.push(dominoMazo.pop());
    dominoBot.push(dominoMazo.pop());
  }

  // Primera ficha en mesa
  dominoMesa.push(dominoMazo.pop());

  renderDomino();
}

// ------------------------------
// Crear fichas 0-6
// ------------------------------
function crearFichasDomino() {
  let fichas = [];
  for (let i = 0; i <= 6; i++) {
    for (let j = i; j <= 6; j++) {
      fichas.push({
        a: i,
        b: j,
        id: `${i}-${j}-${Math.random().toString(36).slice(2, 8)}`
      });
    }
  }
  return fichas;
}

// ------------------------------
// Barajar
// ------------------------------
function barajar(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// ------------------------------
// Render principal
// ------------------------------
function renderDomino() {
  const contenedor = document.getElementById("miniJuegoContenido");
  if (!contenedor) return;

  const extremoIzq = dominoMesa[0].a;
  const extremoDer = dominoMesa[dominoMesa.length - 1].b;

  contenedor.innerHTML = `
    <div class="domino-pro-container">
      <h3 class="domino-titulo">⚫ Dominó Matemático Pro</h3>

      <div class="domino-info-top">
        <div class="domino-info-card">🤖 Bot: ${dominoBot.length} fichas</div>
        <div class="domino-info-card">👤 Tú: ${dominoJugador.length} fichas</div>
        <div class="domino-info-card">🎯 Extremos: ${extremoIzq} | ${extremoDer}</div>
      </div>

      <div class="domino-bot-area">
        ${dominoBot.map(() => `<div class="ficha-domino-bot"></div>`).join("")}
      </div>

      <div class="domino-mesa-wrapper">
        <div class="mesa-etiqueta izquierda">Izq: ${extremoIzq}</div>

        <div class="domino-mesa-scroll">
          <div class="domino-mesa" id="dominoMesa">
            ${dominoMesa.map((f, i) => renderFichaDomino(f, "mesa", i)).join("")}
          </div>
        </div>

        <div class="mesa-etiqueta derecha">Der: ${extremoDer}</div>
      </div>

      <div id="dominoPanelPregunta" class="domino-panel-pregunta oculto">
        <h4>🧠 Resuelve para colocar la ficha</h4>
        <p id="dominoPreguntaTexto">¿Cuánto es 6 + 4?</p>
        <input type="number" id="dominoRespuestaInput" placeholder="Tu respuesta">
        <div class="domino-botones-pregunta">
          <button onclick="verificarPreguntaDomino()">✅ Responder</button>
          <button onclick="cerrarPreguntaDomino()">❌ Cancelar</button>
        </div>
      </div>

      <h4 class="domino-subtitulo">Tus fichas</h4>
      <div class="domino-mano-area">
        ${dominoJugador.map((ficha, i) => {
          const puedeIzq = fichaPuedeIrIzquierda(ficha);
          const puedeDer = fichaPuedeIrDerecha(ficha);

          return `
            <div class="domino-carta-jugador ${(!puedeIzq && !puedeDer) ? 'inactiva' : ''}">
              ${renderFichaDomino(ficha, "jugador", i)}
              <div class="domino-acciones-ficha">
                <button ${puedeIzq ? "" : "disabled"} onclick="intentarJugarFichaDomino(${i}, 'izquierda')">⬅️ Izq</button>
                <button ${puedeDer ? "" : "disabled"} onclick="intentarJugarFichaDomino(${i}, 'derecha')">Der ➡️</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="domino-acciones">
        <button onclick="robarFichaDomino()">🎴 Robar ficha</button>
      </div>

      <p id="dominoMensaje" class="domino-mensaje">Tu turno. Elige una ficha y el lado donde colocarla.</p>
    </div>
  `;
}

// ------------------------------
// Render ficha visual
// ------------------------------
function renderFichaDomino(ficha, tipo = "jugador", index = 0) {
  return `
    <div class="ficha-domino ${tipo === "mesa" ? "mesa" : ""}" data-index="${index}">
      <div class="mitad-domino">
        ${renderPuntosDomino(ficha.a)}
      </div>
      <div class="linea-central-domino"></div>
      <div class="mitad-domino">
        ${renderPuntosDomino(ficha.b)}
      </div>
    </div>
  `;
}

// ------------------------------
// Render puntos reales de dominó
// ------------------------------
function renderPuntosDomino(numero) {
  const posiciones = {
    0: [],
    1: ["c"],
    2: ["tl", "br"],
    3: ["tl", "c", "br"],
    4: ["tl", "tr", "bl", "br"],
    5: ["tl", "tr", "c", "bl", "br"],
    6: ["tl", "tr", "ml", "mr", "bl", "br"]
  };

  return `
    <div class="puntos-domino">
      ${posiciones[numero].map(pos => `<span class="punto-domino ${pos}"></span>`).join("")}
    </div>
  `;
}

// ------------------------------
// Validaciones
// ------------------------------
function fichaPuedeIrIzquierda(ficha) {
  const extremoIzq = dominoMesa[0].a;
  return ficha.a === extremoIzq || ficha.b === extremoIzq;
}

function fichaPuedeIrDerecha(ficha) {
  const extremoDer = dominoMesa[dominoMesa.length - 1].b;
  return ficha.a === extremoDer || ficha.b === extremoDer;
}

// ------------------------------
// Intentar jugar ficha
// ------------------------------
function intentarJugarFichaDomino(indice, lado) {
  if (!dominoTurnoJugador) return;

  const ficha = dominoJugador[indice];
  const puede = lado === "izquierda" ? fichaPuedeIrIzquierda(ficha) : fichaPuedeIrDerecha(ficha);

  if (!puede) {
    mostrarMensajeDomino("❌ Esa ficha no puede ir en ese lado.");
    return;
  }

  dominoLadoPendiente = { indice, lado };

  generarPreguntaDomino();
  abrirPreguntaDomino();
}

// ------------------------------
// Pregunta matemática
// ------------------------------
function generarPreguntaDomino() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;

  dominoPreguntaActual = {
    texto: `¿Cuánto es ${a} + ${b}?`,
    respuesta: a + b
  };
}

function abrirPreguntaDomino() {
  const panel = document.getElementById("dominoPanelPregunta");
  const texto = document.getElementById("dominoPreguntaTexto");
  const input = document.getElementById("dominoRespuestaInput");

  if (texto) texto.textContent = dominoPreguntaActual.texto;
  if (input) input.value = "";
  if (panel) panel.classList.remove("oculto");
}

function cerrarPreguntaDomino() {
  const panel = document.getElementById("dominoPanelPregunta");
  if (panel) panel.classList.add("oculto");
}

function verificarPreguntaDomino() {
  const input = document.getElementById("dominoRespuestaInput");
  const valor = parseInt(input.value);

  if (valor === dominoPreguntaActual.respuesta) {
    cerrarPreguntaDomino();
    jugarFichaDomino(dominoLadoPendiente.indice, dominoLadoPendiente.lado);
  } else {
    mostrarMensajeDomino("❌ Respuesta incorrecta. No pudiste colocar la ficha.");
  }
}

// ------------------------------
// Colocar ficha automáticamente
// ------------------------------
function jugarFichaDomino(indice, lado) {
  let ficha = dominoJugador.splice(indice, 1)[0];

  if (lado === "izquierda") {
    const extremoIzq = dominoMesa[0].a;

    if (ficha.b === extremoIzq) {
      dominoMesa.unshift(ficha);
    } else if (ficha.a === extremoIzq) {
      ficha = { ...ficha, a: ficha.b, b: ficha.a };
      dominoMesa.unshift(ficha);
    }
  } else {
    const extremoDer = dominoMesa[dominoMesa.length - 1].b;

    if (ficha.a === extremoDer) {
      dominoMesa.push(ficha);
    } else if (ficha.b === extremoDer) {
      ficha = { ...ficha, a: ficha.b, b: ficha.a };
      dominoMesa.push(ficha);
    }
  }

  renderDomino();
  mostrarMensajeDomino("✅ Ficha colocada correctamente.");

  if (dominoJugador.length === 0) {
    mostrarMensajeDomino("🎉 ¡Ganaste en Dominó!");
    return;
  }

  dominoTurnoJugador = false;
  setTimeout(turnoBotDomino, 1000);
}

// ------------------------------
// Robar ficha
// ------------------------------
function robarFichaDomino() {
  if (!dominoTurnoJugador) return;

  if (dominoMazo.length === 0) {
    mostrarMensajeDomino("⚠️ Ya no hay más fichas para robar.");
    dominoTurnoJugador = false;
    setTimeout(turnoBotDomino, 1000);
    return;
  }

  dominoJugador.push(dominoMazo.pop());
  renderDomino();
  mostrarMensajeDomino("🎴 Robaste una ficha.");

  dominoTurnoJugador = false;
  setTimeout(turnoBotDomino, 1000);
}

// ------------------------------
// Turno del bot
// ------------------------------
function turnoBotDomino() {
  let jugada = -1;
  let lado = null;

  for (let i = 0; i < dominoBot.length; i++) {
    if (fichaPuedeIrIzquierda(dominoBot[i])) {
      jugada = i;
      lado = "izquierda";
      break;
    }
    if (fichaPuedeIrDerecha(dominoBot[i])) {
      jugada = i;
      lado = "derecha";
      break;
    }
  }

  if (jugada === -1) {
    if (dominoMazo.length > 0) {
      dominoBot.push(dominoMazo.pop());
      renderDomino();
      mostrarMensajeDomino("🤖 El bot robó una ficha.");
    } else {
      mostrarMensajeDomino("🤖 El bot pasa turno.");
    }

    dominoTurnoJugador = true;
    return;
  }

  let ficha = dominoBot.splice(jugada, 1)[0];

  if (lado === "izquierda") {
    const extremoIzq = dominoMesa[0].a;

    if (ficha.b === extremoIzq) {
      dominoMesa.unshift(ficha);
    } else if (ficha.a === extremoIzq) {
      ficha = { ...ficha, a: ficha.b, b: ficha.a };
      dominoMesa.unshift(ficha);
    }
  } else {
    const extremoDer = dominoMesa[dominoMesa.length - 1].b;

    if (ficha.a === extremoDer) {
      dominoMesa.push(ficha);
    } else if (ficha.b === extremoDer) {
      ficha = { ...ficha, a: ficha.b, b: ficha.a };
      dominoMesa.push(ficha);
    }
  }

  renderDomino();
  mostrarMensajeDomino(`🤖 El bot colocó una ficha en ${lado}.`);

  if (dominoBot.length === 0) {
    mostrarMensajeDomino("😢 El bot ganó en Dominó.");
    return;
  }

  dominoTurnoJugador = true;
}

// ------------------------------
// Mensajes
// ------------------------------
function mostrarMensajeDomino(texto) {
  setTimeout(() => {
    const msg = document.getElementById("dominoMensaje");
    if (msg) msg.textContent = texto;
  }, 50);
}


// ==============================
// 4) AJEDREZ REAL MATEMÁTICO PRO
// ==============================
function iniciarAjedrez(contenedor) {
  ajedrezJuegoTerminado = false;
  ajedrezTurno = "blanco";
  ajedrezSeleccion = null;
  ajedrezMovimientos = [];
  ajedrezMovimientoPendiente = null;

  reyBlancoMovido = false;
  reyNegroMovido = false;
  torreBlancaIzqMovida = false;
  torreBlancaDerMovida = false;
  torreNegraIzqMovida = false;
  torreNegraDerMovida = false;

  ajedrezTablero = [
    ["♜","♞","♝","♛","♚","♝","♞","♜"],
    ["♟","♟","♟","♟","♟","♟","♟","♟"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["♙","♙","♙","♙","♙","♙","♙","♙"],
    ["♖","♘","♗","♕","♔","♗","♘","♖"]
  ];

  contenedor.innerHTML = `
    <div class="ajedrez-real-container">
      <h3 class="ajedrez-titulo">♟️ Ajedrez Matemático PRO</h3>
      <p class="ajedrez-subtexto">Resuelve una operación para mover tus piezas blancas.</p>

      <div class="ajedrez-info-top">
        <div class="ajedrez-info-card">⚪ Tú: Blancas</div>
        <div class="ajedrez-info-card">⚫ Rival: Negras</div>
        <div class="ajedrez-info-card">🎯 Turno: <span id="ajedrezTurnoTexto">Blancas</span></div>
      </div>

      <div id="ajedrezTableroReal" class="ajedrez-tablero-real"></div>

      <div id="ajedrezPanelPregunta" class="ajedrez-panel-pregunta oculto">
        <div id="ajedrezPregunta" class="ajedrez-pregunta">¿Cuánto es 5 + 5?</div>
        <input type="number" id="ajedrezRespuestaInput" class="ajedrez-input" placeholder="Tu respuesta">
        <br><br>
        <button class="ajedrez-btn" onclick="verificarMovimientoAjedrez()">✅ Responder</button>
        <button class="ajedrez-btn cancelar" onclick="cancelarMovimientoAjedrez()">❌ Cancelar</button>
      </div>

      <p id="ajedrezMensaje" class="ajedrez-mensaje">Selecciona una pieza blanca para comenzar.</p>
    </div>
  `;

  renderAjedrezReal();
}

// ------------------------------
// Render tablero
// ------------------------------
function renderAjedrezReal() {
  const tablero = document.getElementById("ajedrezTableroReal");
  if (!tablero) return;

  tablero.innerHTML = "";

  for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
      const celda = document.createElement("div");
      celda.className = "ajedrez-celda-real " + (((fila + col) % 2 === 0) ? "blanca" : "negra");

      const pieza = ajedrezTablero[fila][col] || "";

      if (ajedrezSeleccion && ajedrezSeleccion.fila === fila && ajedrezSeleccion.col === col) {
        celda.classList.add("seleccionada");
      }

      const mov = ajedrezMovimientos.find(m => m.fila === fila && m.col === col);

      if (mov) {
        const piezaDestino = ajedrezTablero[fila][col];
        if (piezaDestino === "") {
          celda.classList.add("movimiento-posible");
        } else {
          celda.classList.add("movimiento-captura");
        }
      }

      celda.innerHTML = `
        <span class="numero-ajedrez">${String.fromCharCode(65 + col)}${8 - fila}</span>
        <div class="pieza-ajedrez-real">${pieza}</div>
      `;

      celda.onclick = function () {
        clickCeldaAjedrez(fila, col);
      };

      tablero.appendChild(celda);
    }
  }

  const turnoTexto = document.getElementById("ajedrezTurnoTexto");
  if (turnoTexto) {
    turnoTexto.textContent = ajedrezTurno === "blanco" ? "Blancas" : "Negras";
  }
}

// ------------------------------
// Click casilla
// ------------------------------
function clickCeldaAjedrez(fila, col) {
  if (ajedrezJuegoTerminado) return;
  if (ajedrezTurno !== "blanco") return;

  const pieza = ajedrezTablero[fila][col];

  const movValido = ajedrezMovimientos.find(m => m.fila === fila && m.col === col);
  if (ajedrezSeleccion && movValido) {
    ajedrezMovimientoPendiente = {
      desde: { fila: ajedrezSeleccion.fila, col: ajedrezSeleccion.col },
      hacia: { fila: fila, col: col }
    };
    abrirPreguntaAjedrez();
    return;
  }

  if (esPiezaBlanca(pieza)) {
    ajedrezSeleccion = { fila: fila, col: col };
    ajedrezMovimientos = obtenerMovimientosLegales(fila, col, "blanco");
    renderAjedrezReal();
    mostrarMensajeAjedrez("♟️ Elige una casilla para mover.");
  }
}

// ------------------------------
// Pregunta matemática
// ------------------------------
function abrirPreguntaAjedrez() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  ajedrezRespuesta = a + b;

  const pregunta = document.getElementById("ajedrezPregunta");
  const input = document.getElementById("ajedrezRespuestaInput");
  const panel = document.getElementById("ajedrezPanelPregunta");

  if (pregunta) pregunta.textContent = `🧠 ¿Cuánto es ${a} + ${b}?`;
  if (input) input.value = "";
  if (panel) panel.classList.remove("oculto");
}

function cancelarMovimientoAjedrez() {
  const panel = document.getElementById("ajedrezPanelPregunta");
  if (panel) panel.classList.add("oculto");
  ajedrezMovimientoPendiente = null;
}

function verificarMovimientoAjedrez() {
  const input = document.getElementById("ajedrezRespuestaInput");
  if (!input) return;

  const valor = parseInt(input.value);
  const panel = document.getElementById("ajedrezPanelPregunta");
  if (panel) panel.classList.add("oculto");

  if (valor === ajedrezRespuesta && ajedrezMovimientoPendiente) {
    ejecutarMovimientoAjedrez(
      ajedrezMovimientoPendiente.desde,
      ajedrezMovimientoPendiente.hacia
    );
  } else {
    mostrarMensajeAjedrez("❌ Respuesta incorrecta. Pierdes tu turno.");
    ajedrezSeleccion = null;
    ajedrezMovimientos = [];
    ajedrezMovimientoPendiente = null;
    ajedrezTurno = "negro";
    renderAjedrezReal();
    setTimeout(turnoBotAjedrez, 900);
  }
}

// ------------------------------
// Ejecutar movimiento
// ------------------------------
function ejecutarMovimientoAjedrez(desde, hacia) {
  const pieza = ajedrezTablero[desde.fila][desde.col];
  const destino = ajedrezTablero[hacia.fila][hacia.col];

  // Enroque blanco
  if (pieza === "♔" && desde.fila === 7 && desde.col === 4) {
    if (hacia.fila === 7 && hacia.col === 6) {
      ajedrezTablero[7][6] = "♔";
      ajedrezTablero[7][5] = "♖";
      ajedrezTablero[7][4] = "";
      ajedrezTablero[7][7] = "";
      reyBlancoMovido = true;
      torreBlancaDerMovida = true;
      finalizarMovimientoJugador("🏰 ¡Enroque corto realizado!");
      return;
    }

    if (hacia.fila === 7 && hacia.col === 2) {
      ajedrezTablero[7][2] = "♔";
      ajedrezTablero[7][3] = "♖";
      ajedrezTablero[7][4] = "";
      ajedrezTablero[7][0] = "";
      reyBlancoMovido = true;
      torreBlancaIzqMovida = true;
      finalizarMovimientoJugador("🏰 ¡Enroque largo realizado!");
      return;
    }
  }

  // Enroque negro
  if (pieza === "♚" && desde.fila === 0 && desde.col === 4) {
    if (hacia.fila === 0 && hacia.col === 6) {
      ajedrezTablero[0][6] = "♚";
      ajedrezTablero[0][5] = "♜";
      ajedrezTablero[0][4] = "";
      ajedrezTablero[0][7] = "";
      reyNegroMovido = true;
      torreNegraDerMovida = true;
      return;
    }

    if (hacia.fila === 0 && hacia.col === 2) {
      ajedrezTablero[0][2] = "♚";
      ajedrezTablero[0][3] = "♜";
      ajedrezTablero[0][4] = "";
      ajedrezTablero[0][0] = "";
      reyNegroMovido = true;
      torreNegraIzqMovida = true;
      return;
    }
  }

  // Captura del rey
  if (destino === "♚") {
    ajedrezTablero[hacia.fila][hacia.col] = pieza;
    ajedrezTablero[desde.fila][desde.col] = "";
    ajedrezJuegoTerminado = true;
    renderAjedrezReal();
    mostrarMensajeAjedrez("🏆 ¡Ganaste! Capturaste al rey negro.");
    return;
  }

  // Marcar piezas movidas
  registrarMovimientoEspecial(pieza, desde);

  ajedrezTablero[hacia.fila][hacia.col] = pieza;
  ajedrezTablero[desde.fila][desde.col] = "";

  // Promoción simple de peón
  if (pieza === "♙" && hacia.fila === 0) ajedrezTablero[hacia.fila][hacia.col] = "♕";
  if (pieza === "♟" && hacia.fila === 7) ajedrezTablero[hacia.fila][hacia.col] = "♛";

  finalizarMovimientoJugador(destino ? "⚔️ Capturaste una pieza." : "✅ Movimiento realizado.");
}

function finalizarMovimientoJugador(mensajeBase) {
  ajedrezSeleccion = null;
  ajedrezMovimientos = [];
  ajedrezMovimientoPendiente = null;
  ajedrezTurno = "negro";

  renderAjedrezReal();

  if (esJaque("negro")) {
    if (esJaqueMate("negro")) {
      ajedrezJuegoTerminado = true;
      renderAjedrezReal();
      mostrarMensajeAjedrez("♚💥 ¡JAQUE MATE! Ganaste la partida.");
      return;
    } else {
      mostrarMensajeAjedrez(`${mensajeBase} ♚ ¡JAQUE al rey negro!`);
    }
  } else {
    mostrarMensajeAjedrez(mensajeBase);
  }

  setTimeout(turnoBotAjedrez, 1000);
}

// ------------------------------
// Turno del bot
// ------------------------------
function turnoBotAjedrez() {
  if (ajedrezJuegoTerminado) return;

  let movimientosBot = [];
  let capturas = [];

  for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
      const pieza = ajedrezTablero[fila][col];
      if (esPiezaNegra(pieza)) {
        const movs = obtenerMovimientosLegales(fila, col, "negro");

        for (let i = 0; i < movs.length; i++) {
          const movimiento = {
            desde: { fila: fila, col: col },
            hacia: { fila: movs[i].fila, col: movs[i].col }
          };

          const destino = ajedrezTablero[movs[i].fila][movs[i].col];

          if (esPiezaBlanca(destino)) {
            capturas.push(movimiento);
          } else {
            movimientosBot.push(movimiento);
          }
        }
      }
    }
  }

  let listaFinal = capturas.length > 0 ? capturas : movimientosBot;

  if (listaFinal.length === 0) {
    if (esJaque("negro")) {
      ajedrezJuegoTerminado = true;
      mostrarMensajeAjedrez("♚💥 ¡JAQUE MATE! Ganaste la partida.");
    } else {
      ajedrezJuegoTerminado = true;
      mostrarMensajeAjedrez("🤝 Tablas: el rival no puede mover.");
    }
    return;
  }

  const movimiento = listaFinal[Math.floor(Math.random() * listaFinal.length)];
  const pieza = ajedrezTablero[movimiento.desde.fila][movimiento.desde.col];
  const destino = ajedrezTablero[movimiento.hacia.fila][movimiento.hacia.col];

  registrarMovimientoEspecial(pieza, movimiento.desde);

  // Enroque bot
  if (pieza === "♚" && movimiento.desde.fila === 0 && movimiento.desde.col === 4) {
    if (movimiento.hacia.fila === 0 && movimiento.hacia.col === 6) {
      ajedrezTablero[0][6] = "♚";
      ajedrezTablero[0][5] = "♜";
      ajedrezTablero[0][4] = "";
      ajedrezTablero[0][7] = "";
      reyNegroMovido = true;
      torreNegraDerMovida = true;
      ajedrezTurno = "blanco";
      renderAjedrezReal();
      mostrarMensajeAjedrez("⚫ El rival hizo enroque.");
      return;
    }

    if (movimiento.hacia.fila === 0 && movimiento.hacia.col === 2) {
      ajedrezTablero[0][2] = "♚";
      ajedrezTablero[0][3] = "♜";
      ajedrezTablero[0][4] = "";
      ajedrezTablero[0][0] = "";
      reyNegroMovido = true;
      torreNegraIzqMovida = true;
      ajedrezTurno = "blanco";
      renderAjedrezReal();
      mostrarMensajeAjedrez("⚫ El rival hizo enroque.");
      return;
    }
  }

  if (destino === "♔") {
    ajedrezTablero[movimiento.hacia.fila][movimiento.hacia.col] = pieza;
    ajedrezTablero[movimiento.desde.fila][movimiento.desde.col] = "";
    renderAjedrezReal();
    ajedrezJuegoTerminado = true;
    mostrarMensajeAjedrez("😢 El rival capturó tu rey.");
    return;
  }

  ajedrezTablero[movimiento.hacia.fila][movimiento.hacia.col] = pieza;
  ajedrezTablero[movimiento.desde.fila][movimiento.desde.col] = "";

  if (pieza === "♟" && movimiento.hacia.fila === 7) ajedrezTablero[movimiento.hacia.fila][movimiento.hacia.col] = "♛";

  ajedrezTurno = "blanco";
  renderAjedrezReal();

  if (esJaque("blanco")) {
    if (esJaqueMate("blanco")) {
      ajedrezJuegoTerminado = true;
      renderAjedrezReal();
      mostrarMensajeAjedrez("♔💥 ¡JAQUE MATE! El rival ganó.");
      return;
    } else {
      mostrarMensajeAjedrez("⚠️ ¡JAQUE! Tu rey está en peligro.");
      return;
    }
  }

  if (esPiezaBlanca(destino)) {
    mostrarMensajeAjedrez("⚫ El rival capturó una de tus piezas.");
  } else {
    mostrarMensajeAjedrez("⚫ El rival hizo su movimiento.");
  }
}

// ------------------------------
// Funciones de reglas
// ------------------------------
function esPiezaBlanca(p) {
  return ["♙","♖","♘","♗","♕","♔"].includes(p);
}

function esPiezaNegra(p) {
  return ["♟","♜","♞","♝","♛","♚"].includes(p);
}

function esAliado(p1, p2) {
  if (!p1 || !p2) return false;
  return (esPiezaBlanca(p1) && esPiezaBlanca(p2)) || (esPiezaNegra(p1) && esPiezaNegra(p2));
}

function registrarMovimientoEspecial(pieza, desde) {
  if (pieza === "♔") reyBlancoMovido = true;
  if (pieza === "♚") reyNegroMovido = true;

  if (pieza === "♖" && desde.fila === 7 && desde.col === 0) torreBlancaIzqMovida = true;
  if (pieza === "♖" && desde.fila === 7 && desde.col === 7) torreBlancaDerMovida = true;
  if (pieza === "♜" && desde.fila === 0 && desde.col === 0) torreNegraIzqMovida = true;
  if (pieza === "♜" && desde.fila === 0 && desde.col === 7) torreNegraDerMovida = true;
}

// ------------------------------
// Movimientos pseudo válidos
// ------------------------------
function obtenerMovimientosValidos(fila, col) {
  const pieza = ajedrezTablero[fila][col];
  if (!pieza) return [];

  let movimientos = [];

  function dentro(f, c) {
    return f >= 0 && f < 8 && c >= 0 && c < 8;
  }

  function agregarLinea(df, dc) {
    let f = fila + df;
    let c = col + dc;

    while (dentro(f, c)) {
      const destino = ajedrezTablero[f][c];

      if (destino === "") {
        movimientos.push({ fila: f, col: c });
      } else {
        if (!esAliado(pieza, destino)) {
          movimientos.push({ fila: f, col: c });
        }
        break;
      }

      f += df;
      c += dc;
    }
  }

  // Peón blanco
  if (pieza === "♙") {
    if (dentro(fila - 1, col) && ajedrezTablero[fila - 1][col] === "") {
      movimientos.push({ fila: fila - 1, col: col });

      if (fila === 6 && ajedrezTablero[fila - 2][col] === "") {
        movimientos.push({ fila: fila - 2, col: col });
      }
    }

    if (dentro(fila - 1, col - 1) && esPiezaNegra(ajedrezTablero[fila - 1][col - 1])) {
      movimientos.push({ fila: fila - 1, col: col - 1 });
    }

    if (dentro(fila - 1, col + 1) && esPiezaNegra(ajedrezTablero[fila - 1][col + 1])) {
      movimientos.push({ fila: fila - 1, col: col + 1 });
    }
  }

  // Peón negro
  else if (pieza === "♟") {
    if (dentro(fila + 1, col) && ajedrezTablero[fila + 1][col] === "") {
      movimientos.push({ fila: fila + 1, col: col });

      if (fila === 1 && ajedrezTablero[fila + 2][col] === "") {
        movimientos.push({ fila: fila + 2, col: col });
      }
    }

    if (dentro(fila + 1, col - 1) && esPiezaBlanca(ajedrezTablero[fila + 1][col - 1])) {
      movimientos.push({ fila: fila + 1, col: col - 1 });
    }

    if (dentro(fila + 1, col + 1) && esPiezaBlanca(ajedrezTablero[fila + 1][col + 1])) {
      movimientos.push({ fila: fila + 1, col: col + 1 });
    }
  }

  // Torre
  else if (pieza === "♖" || pieza === "♜") {
    agregarLinea(-1, 0);
    agregarLinea(1, 0);
    agregarLinea(0, -1);
    agregarLinea(0, 1);
  }

  // Alfil
  else if (pieza === "♗" || pieza === "♝") {
    agregarLinea(-1, -1);
    agregarLinea(-1, 1);
    agregarLinea(1, -1);
    agregarLinea(1, 1);
  }

  // Reina
  else if (pieza === "♕" || pieza === "♛") {
    agregarLinea(-1, 0);
    agregarLinea(1, 0);
    agregarLinea(0, -1);
    agregarLinea(0, 1);
    agregarLinea(-1, -1);
    agregarLinea(-1, 1);
    agregarLinea(1, -1);
    agregarLinea(1, 1);
  }

  // Caballo
  else if (pieza === "♘" || pieza === "♞") {
    const saltos = [
      [-2,-1],[-2,1],[-1,-2],[-1,2],
      [1,-2],[1,2],[2,-1],[2,1]
    ];

    for (let i = 0; i < saltos.length; i++) {
      const f = fila + saltos[i][0];
      const c = col + saltos[i][1];

      if (dentro(f, c) && !esAliado(pieza, ajedrezTablero[f][c])) {
        movimientos.push({ fila: f, col: c });
      }
    }
  }

  // Rey
  else if (pieza === "♔" || pieza === "♚") {
    for (let df = -1; df <= 1; df++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (df === 0 && dc === 0) continue;

        const f = fila + df;
        const c = col + dc;

        if (dentro(f, c) && !esAliado(pieza, ajedrezTablero[f][c])) {
          movimientos.push({ fila: f, col: c });
        }
      }
    }

    // Enroques
    if (pieza === "♔" && !reyBlancoMovido && fila === 7 && col === 4) {
      if (!torreBlancaDerMovida && ajedrezTablero[7][5] === "" && ajedrezTablero[7][6] === "" && ajedrezTablero[7][7] === "♖") {
        movimientos.push({ fila: 7, col: 6 });
      }
      if (!torreBlancaIzqMovida && ajedrezTablero[7][1] === "" && ajedrezTablero[7][2] === "" && ajedrezTablero[7][3] === "" && ajedrezTablero[7][0] === "♖") {
        movimientos.push({ fila: 7, col: 2 });
      }
    }

    if (pieza === "♚" && !reyNegroMovido && fila === 0 && col === 4) {
      if (!torreNegraDerMovida && ajedrezTablero[0][5] === "" && ajedrezTablero[0][6] === "" && ajedrezTablero[0][7] === "♜") {
        movimientos.push({ fila: 0, col: 6 });
      }
      if (!torreNegraIzqMovida && ajedrezTablero[0][1] === "" && ajedrezTablero[0][2] === "" && ajedrezTablero[0][3] === "" && ajedrezTablero[0][0] === "♜") {
        movimientos.push({ fila: 0, col: 2 });
      }
    }
  }

  return movimientos;
}

// ------------------------------
// Solo movimientos legales
// ------------------------------
function obtenerMovimientosLegales(fila, col, color) {
  const posibles = obtenerMovimientosValidos(fila, col);
  const legales = [];

  for (let i = 0; i < posibles.length; i++) {
    const mov = posibles[i];

    const copia = copiarTablero(ajedrezTablero);
    const pieza = copia[fila][col];

    copia[mov.fila][mov.col] = pieza;
    copia[fila][col] = "";

    if (!reyEnJaqueEnTablero(copia, color)) {
      legales.push(mov);
    }
  }

  return legales;
}

// ------------------------------
// JAQUE
// ------------------------------
function esJaque(color) {
  return reyEnJaqueEnTablero(ajedrezTablero, color);
}

function reyEnJaqueEnTablero(tablero, color) {
  let rey = color === "blanco" ? "♔" : "♚";
  let reyPos = null;

  for (let f = 0; f < 8; f++) {
    for (let c = 0; c < 8; c++) {
      if (tablero[f][c] === rey) {
        reyPos = { fila: f, col: c };
      }
    }
  }

  if (!reyPos) return true;

  for (let f = 0; f < 8; f++) {
    for (let c = 0; c < 8; c++) {
      const pieza = tablero[f][c];
      if (!pieza) continue;

      if (color === "blanco" && esPiezaNegra(pieza)) {
        const ataques = obtenerAtaquesDesde(tablero, f, c);
        if (ataques.some(m => m.fila === reyPos.fila && m.col === reyPos.col)) return true;
      }

      if (color === "negro" && esPiezaBlanca(pieza)) {
        const ataques = obtenerAtaquesDesde(tablero, f, c);
        if (ataques.some(m => m.fila === reyPos.fila && m.col === reyPos.col)) return true;
      }
    }
  }

  return false;
}

// ------------------------------
// JAQUE MATE
// ------------------------------
function esJaqueMate(color) {
  if (!esJaque(color)) return false;

  for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
      const pieza = ajedrezTablero[fila][col];

      if ((color === "blanco" && esPiezaBlanca(pieza)) || (color === "negro" && esPiezaNegra(pieza))) {
        const movs = obtenerMovimientosLegales(fila, col, color);
        if (movs.length > 0) return false;
      }
    }
  }

  return true;
}

// ------------------------------
// Ataques para detectar jaque
// ------------------------------
function obtenerAtaquesDesde(tablero, fila, col) {
  const pieza = tablero[fila][col];
  let ataques = [];

  function dentro(f, c) {
    return f >= 0 && f < 8 && c >= 0 && c < 8;
  }

  function agregarLinea(df, dc) {
    let f = fila + df;
    let c = col + dc;

    while (dentro(f, c)) {
      ataques.push({ fila: f, col: c });
      if (tablero[f][c] !== "") break;
      f += df;
      c += dc;
    }
  }

  if (pieza === "♙") {
    if (dentro(fila - 1, col - 1)) ataques.push({ fila: fila - 1, col: col - 1 });
    if (dentro(fila - 1, col + 1)) ataques.push({ fila: fila - 1, col: col + 1 });
  }

  else if (pieza === "♟") {
    if (dentro(fila + 1, col - 1)) ataques.push({ fila: fila + 1, col: col - 1 });
    if (dentro(fila + 1, col + 1)) ataques.push({ fila: fila + 1, col: col + 1 });
  }

  else if (pieza === "♖" || pieza === "♜") {
    agregarLinea(-1, 0);
    agregarLinea(1, 0);
    agregarLinea(0, -1);
    agregarLinea(0, 1);
  }

  else if (pieza === "♗" || pieza === "♝") {
    agregarLinea(-1, -1);
    agregarLinea(-1, 1);
    agregarLinea(1, -1);
    agregarLinea(1, 1);
  }

  else if (pieza === "♕" || pieza === "♛") {
    agregarLinea(-1, 0);
    agregarLinea(1, 0);
    agregarLinea(0, -1);
    agregarLinea(0, 1);
    agregarLinea(-1, -1);
    agregarLinea(-1, 1);
    agregarLinea(1, -1);
    agregarLinea(1, 1);
  }

  else if (pieza === "♘" || pieza === "♞") {
    const saltos = [
      [-2,-1],[-2,1],[-1,-2],[-1,2],
      [1,-2],[1,2],[2,-1],[2,1]
    ];

    for (let i = 0; i < saltos.length; i++) {
      const f = fila + saltos[i][0];
      const c = col + saltos[i][1];
      if (dentro(f, c)) ataques.push({ fila: f, col: c });
    }
  }

  else if (pieza === "♔" || pieza === "♚") {
    for (let df = -1; df <= 1; df++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (df === 0 && dc === 0) continue;
        const f = fila + df;
        const c = col + dc;
        if (dentro(f, c)) ataques.push({ fila: f, col: c });
      }
    }
  }

  return ataques;
}

// ------------------------------
// Copiar tablero
// ------------------------------
function copiarTablero(tab) {
  return tab.map(fila => [...fila]);
}

// ------------------------------
// Mensaje
// ------------------------------
function mostrarMensajeAjedrez(texto) {
  const msg = document.getElementById("ajedrezMensaje");
  if (msg) msg.textContent = texto;
}
// ==============================
// PANTALLA DE CARGA INICIAL
// ==============================
window.addEventListener("load", function () {
  let progreso = 0;
  const barra = document.getElementById("progresoCarga");
  const pantallaCarga = document.getElementById("pantalla-carga");

  const intervalo = setInterval(() => {
    progreso += 10;
    if (barra) barra.style.width = progreso + "%";

    if (progreso >= 100) {
      clearInterval(intervalo);

      setTimeout(() => {
        if (pantallaCarga) {
          pantallaCarga.classList.add("oculto-carga");
        }
      }, 400);
    }
  }, 120);
});
function mostrarRecordActualizado() {
  document.getElementById("recordNombreJugador").textContent = nombre || "Jugador";
  document.getElementById("recordEstrellas").textContent = estrellas || 0;
  document.getElementById("recordBronce").textContent = medallas.bronce || 0;
  document.getElementById("recordPlata").textContent = medallas.plata || 0;
  document.getElementById("recordOro").textContent = medallas.oro || 0;

  let minijuegos = [];

  if ((medallas.bronce || 0) >= 3) minijuegos.push("🟥 UNO Mágico");
  if ((medallas.plata || 0) >= 3) minijuegos.push("🐍 Serpientes y Escaleras");
  if ((medallas.oro || 0) >= 3) minijuegos.push("⚫ Dominó");
  if ((medallas.oro || 0) >= 5) minijuegos.push("♟️ Ajedrez Matemático");

  document.getElementById("recordMiniJuegos").textContent =
    minijuegos.length > 0
      ? minijuegos.join(" | ")
      : "Aún no has desbloqueado minijuegos.";
}