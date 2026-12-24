const boton = document.getElementById("generar");
const textoColor = document.getElementById("color");

boton.addEventListener("click", function () {
  const numero = Math.random();
  const rojo = Math.floor(Math.random() * 256);
  const verde = Math.floor(Math.random() * 256);
  const azul = Math.floor(Math.random() * 256);
  const color = `rgb(${rojo}, ${verde}, ${azul})`;
  document.body.style.backgroundColor = color;
  textoColor.textContent = color;

  console.log("rojo:", rojo, "verde:", verde, "azul:", azul, "numero:", numero);
});
