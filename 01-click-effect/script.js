document.addEventListener("click", function (evento) {
  const circulo = document.createElement("div");
  circulo.classList.add("circulo");
  circulo.style.left = evento.clientX + "px";
  circulo.style.top = evento.clientY + "px";

  document.body.appendChild(circulo);
  console.log("X:", evento.clientX, "Y:", evento.clientY);
});
