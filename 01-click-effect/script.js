const lienzo = document.getElementById("lienzo");

lienzo.addEventListener("click", function (evento) {
  const circulo = document.createElement("div");
  circulo.classList.add("circulo");

  // Al pulsar Enter o Espacio, la onda aparece en el centro.
  if (evento.detail === 0) {
    circulo.style.left = "50%";
    circulo.style.top = "50%";
  } else {
    circulo.style.left = evento.clientX + "px";
    circulo.style.top = evento.clientY + "px";
  }

  circulo.addEventListener("animationend", function () {
    circulo.remove();
  });

  document.body.appendChild(circulo);
});
