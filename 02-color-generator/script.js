const boton = document.getElementById("generar");
const textoColor = document.getElementById("color");

// Convertimos el canal RGB a luz lineal para medir el contraste del fondo.
function luz(canal) {
  const valor = canal / 255;
  if (valor <= 0.04045) return valor / 12.92;
  return ((valor + 0.055) / 1.055) ** 2.4;
}

boton.addEventListener("click", function () {
  const rojo = Math.floor(Math.random() * 256);
  const verde = Math.floor(Math.random() * 256);
  const azul = Math.floor(Math.random() * 256);
  const color = `rgb(${rojo}, ${verde}, ${azul})`;

  document.body.style.setProperty("--color", color);
  textoColor.textContent = color;

  // Sobre colores oscuros usamos texto claro.
  const brillo = 0.2126 * luz(rojo) + 0.7152 * luz(verde) + 0.0722 * luz(azul);
  document.body.classList.toggle("oscuro", brillo < 0.179);
});
