const operacionInput = document.getElementById("operacion");
const tipoSelect = document.getElementById("tipo");
const resultadoContainer = document.getElementById("resultadoContainer");
const desgloseContainer = document.getElementById("desgloseContainer");
const historialContainer = document.getElementById("historialContainer");
const resultadoText = document.getElementById("resultado");
const desgloseText = document.getElementById("desglose");
const historialList = document.getElementById("historial");

let historial = [];

document.getElementById("btnGenerar").addEventListener("click", () => {
  const operacion = operacionInput.value.trim();
  const tipo = tipoSelect.value;

  if (!operacion) {
    alert("Por favor, ingresa una operación válida.");
    return;
  }

  try {
    const res = eval(operacion);
    let desgloseTexto = "";
    let resultadoFinal = "";

    if (tipo === "triplo" || tipo === "ambos") {
      const triplo = res * 3;
      desgloseTexto += `Triplos:\nResultado base (${res}) * 3 = ${triplo}\n\n`;
      resultadoFinal += `Triplo: ${triplo} `;
    }

    if (tipo === "cuadruplo" || tipo === "ambos") {
      const cuadruplo = res * 4;
      desgloseTexto += `Cuádruplos:\nResultado base (${res}) * 4 = ${cuadruplo}\n\n`;
      resultadoFinal += `Cuádruplo: ${cuadruplo}`;
    }

    resultadoText.textContent = resultadoFinal.trim();
    desgloseText.textContent = desgloseTexto.trim();

    resultadoContainer.classList.remove("oculto");
    desgloseContainer.classList.remove("oculto");

    const nuevaOperacion = {
      expresion: operacion,
      tipo: tipo,
      resultado: resultadoFinal,
      desglose: desgloseTexto,
      fecha: new Date().toLocaleString(),
    };

    historial.unshift(nuevaOperacion);
    mostrarHistorial();

  } catch (e) {
    alert("Error en la operación. Asegúrate de usar una sintaxis válida.");
  }
});

document.getElementById("btnLimpiar").addEventListener("click", () => {
  operacionInput.value = "";
  resultadoText.textContent = "";
  desgloseText.textContent = "";
  resultadoContainer.classList.add("oculto");
  desgloseContainer.classList.add("oculto");
});

function mostrarHistorial() {
  historialList.innerHTML = "";
  historialContainer.classList.remove("oculto");

  historial.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <p class="fecha">📅 ${item.fecha}</p>
      <p><strong>Operación:</strong> ${item.expresion}</p>
      <p><strong>Tipo:</strong> ${item.tipo}</p>
      <p><strong>Resultado:</strong> ${item.resultado}</p>
    `;
    historialList.appendChild(li);
  });
}
