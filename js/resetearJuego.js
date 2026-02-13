document.getElementById("botonReset").addEventListener("click", () => {
  const confirmar = confirm("De verdad quieres resetear el juego?");
  
  if (confirmar) {
    crearTablero();
    seleccionarPersonaje();
  }
});
