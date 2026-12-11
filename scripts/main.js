const boton = document.querySelector("#boton");
const mensaje = document.querySelector("#mensaje");

boton.addEventListener("click", () =>
{
  mensaje.textContent = "Hello world!";
});
