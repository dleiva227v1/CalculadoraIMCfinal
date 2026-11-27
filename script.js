const TIEMPO_CARGA = 5000; // milisegundos (5 segundos)

const inputPeso = document.getElementById("peso");
const inputAltura = document.getElementById("altura");
const error = document.getElementById("error");
const resultado = document.getElementById("resultado");
const cargando = document.getElementById("cargando");
const btnCalcular = document.getElementById("calcular");
const filas = document.querySelectorAll(".escala tr[data-fila]");

function interpretar(imc) {
  if (imc < 25) return { fila: 0, texto: "No obeso", detalle: "Peso por debajo de 25: sin obesidad." };
  if (imc < 30) return { fila: 1, texto: "No obeso", detalle: "Sobrepeso: entre 25.0 y 29.9." };
  if (imc < 35) return { fila: 2, texto: "Obeso grado 1", detalle: "IMC entre 30.0 y 34.9." };
  if (imc < 40) return { fila: 3, texto: "Obeso grado 2", detalle: "IMC entre 35.0 y 39.9." };
  return { fila: 4, texto: "Obeso grado 3", detalle: "IMC igual o mayor a 40." };
}

function mostrarResultado(peso, altura) {
  const imc = peso / (altura * altura);
  const r = interpretar(imc);

  document.getElementById("valor").textContent = imc.toFixed(1);
  document.getElementById("categoria").textContent = r.texto;
  document.getElementById("detalle").textContent = r.detalle;
  resultado.classList.remove("oculto");

  filas.forEach(f => f.classList.remove("activa"));
  filas[r.fila].classList.add("activa");
}

function calcular() {
  const peso = parseFloat(inputPeso.value);
  const altura = parseFloat(inputAltura.value);

  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    error.textContent = "Ingresa un peso y una altura válidos.";
    resultado.classList.add("oculto");
    return;
  }
  error.textContent = "";
  resultado.classList.add("oculto");
  filas.forEach(f => f.classList.remove("activa"));

  // Pantalla de carga durante 5 segundos
  cargando.classList.remove("oculto");
  btnCalcular.disabled = true;

  setTimeout(() => {
    cargando.classList.add("oculto");
    btnCalcular.disabled = false;
    mostrarResultado(peso, altura);
  }, TIEMPO_CARGA);
}

function limpiar() {
  inputPeso.value = "";
  inputAltura.value = "";
  error.textContent = "";
  resultado.classList.add("oculto");
  filas.forEach(f => f.classList.remove("activa"));
}

btnCalcular.addEventListener("click", calcular);
document.getElementById("limpiar").addEventListener("click", limpiar);

/* Fondo Matrix: llena la pantalla con caracteres japoneses */
const matriz = document.getElementById("matriz");
const CARACTERES = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789";

function llenarMatriz() {
  const total = (Math.ceil(window.innerWidth / 40) + 1) * (Math.ceil(window.innerHeight / 40) + 1);
  let html = "";
  for (let i = 0; i < total; i++) {
    html += "<span>" + CARACTERES[Math.floor(Math.random() * CARACTERES.length)] + "</span>";
  }
  matriz.innerHTML = html;
}

let temporizadorResize;
window.addEventListener("resize", () => {
  clearTimeout(temporizadorResize);
  temporizadorResize = setTimeout(llenarMatriz, 200);
});
llenarMatriz();