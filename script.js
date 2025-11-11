// -------------------- FONDO DE PANTALLA --------------------
document.body.style.backgroundImage = "url('fondo.jpg')";
document.body.style.backgroundSize = "cover";
document.body.style.backgroundRepeat = "no-repeat";
document.body.style.backgroundPosition = "center";

// -------------------- REFERENCIAS AL HTML --------------------
const btnAhorcado = document.getElementById("btnAhorcado");
const btnMemotec = document.getElementById("btnMemotec");
const btnMenu = document.getElementById("btnMenu");
const contenedor = document.getElementById("juego");

// Oculta el botón "Volver al Menú" al inicio
btnMenu.style.display = "none";

// -------------------- MENÚ PRINCIPAL --------------------
function mostrarMenu() {
  contenedor.innerHTML = "";
  btnMenu.style.display = "none";
  document.getElementById("img_juego").src = "";
}

// -------------------- JUEGO DEL AHORCADO --------------------
function iniciarAhorcado() {
  document.getElementById("img_juego").src = "ahorcado.jpg";
  btnMenu.style.display = "inline-block";
  contenedor.innerHTML = `
    <h2>🪓 Juego del Ahorcado</h2>
    <p id="palabraOculta"></p>
    <p>Intentos restantes: <span id="intentos"></span></p>
    <input type="text" id="letra" maxlength="1" placeholder="Letra">
    <button id="probar">Probar</button>
    <p id="mensaje"></p>
  `;

  // Array de palabras y selección aleatoria
  const palabras = ["JUEGO", "DIVERSION", "COMPUTADORA", "CODIGO", "APRENDER", "AHORCADO", "MEMOTEC", "TECLADO"];
  const palabra = palabras[Math.floor(Math.random() * palabras.length)];

  let palabraOculta = "_".repeat(palabra.length);
  let intentos = 6;

  // Mostrar palabra oculta e intentos
  document.getElementById("palabraOculta").textContent = palabraOculta;
  document.getElementById("intentos").textContent = intentos;

  // Evento del botón "Probar"
  document.getElementById("probar").addEventListener("click", () => {
    const letra = document.getElementById("letra").value.toUpperCase();
    document.getElementById("letra").value = "";

    if (letra === "" || letra.length !== 1) {
      alert("Ingresá una sola letra");
      return;
    }

    let nuevaPalabra = "";
    let acierto = false;

    for (let i = 0; i < palabra.length; i++) {
      if (palabra[i] === letra) {
        nuevaPalabra += letra;
        acierto = true;
      } else {
        nuevaPalabra += palabraOculta[i];
      }
    }

    palabraOculta = nuevaPalabra;
    document.getElementById("palabraOculta").textContent = palabraOculta;

    if (!acierto) intentos--;
    document.getElementById("intentos").textContent = intentos;

    // 🎉 Si gana
    if (palabraOculta === palabra) {
      document.getElementById("mensaje").innerHTML = "🎉 ¡Ganaste!<br><button id='reiniciar'>🔁 Jugar de nuevo</button>";
      document.getElementById("probar").disabled = true;
      document.getElementById("letra").disabled = true;
      document.getElementById("reiniciar").addEventListener("click", iniciarAhorcado);
    }
    // 💀 Si pierde
    else if (intentos === 0) {
      document.getElementById("mensaje").innerHTML = "💀 ¡Perdiste! La palabra era: " + palabra +
        "<br><button id='reiniciar'>🔁 Jugar de nuevo</button>";
      document.getElementById("probar").disabled = true;
      document.getElementById("letra").disabled = true;
      document.getElementById("reiniciar").addEventListener("click", iniciarAhorcado);
    }
  });
}

// -------------------- JUEGO DEL MEMOTEC --------------------
function iniciarMemotec() {
  document.getElementById("img_juego").src = "memotex.jpg";
  btnMenu.style.display = "inline-block";
  contenedor.innerHTML = `
    <h2>🧠 Juego de Memotec</h2>
    <div id="tablero"></div>
  `;

  const emojis = ['🍎', '🍎', '🍌', '🍌', '🍇', '🍇', '🍒', '🍒'];
  let seleccionadas = [];
  let bloqueadas = [];

  const tablero = document.getElementById("tablero");
  const mezcladas = emojis.sort(() => Math.random() - 0.5);

  mezcladas.forEach((emoji, i) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.valor = emoji;
    carta.dataset.index = i;
    carta.textContent = "?";

    carta.addEventListener("click", () => seleccionarCarta(carta));
    tablero.appendChild(carta);
  });

  function seleccionarCarta(carta) {
    if (bloqueadas.includes(carta.dataset.index) || seleccionadas.length === 2) return;

    carta.textContent = carta.dataset.valor;
    seleccionadas.push(carta);

    if (seleccionadas.length === 2) {
      const [c1, c2] = seleccionadas;
      if (c1.dataset.valor === c2.dataset.valor) {
        bloqueadas.push(c1.dataset.index, c2.dataset.index);
        seleccionadas = [];
      } else {
        setTimeout(() => {
          c1.textContent = "?";
          c2.textContent = "?";
          seleccionadas = [];
        }, 800);
      }
    }
  }
}

// -------------------- EVENTOS --------------------
btnAhorcado.addEventListener("click", iniciarAhorcado);
btnMemotec.addEventListener("click", iniciarMemotec);
btnMenu.addEventListener("click", mostrarMenu);