const tabla = document.getElementById("tabla");

function crearTablero() {
  tabla.innerHTML = "";
  const personajesMezclados = mezclar([...personajes]);

  personajesMezclados.forEach(personaje => {
    const seccion = document.createElement("div");
    seccion.classList.add("seccion");

    const img = document.createElement("img");
    img.src = personaje.img;
    img.dataset.original = personaje.img;

    img.addEventListener("click", () => {
      if (img.src.includes("miyazaki.jpeg")) {
        img.src = img.dataset.original;
      } else {
        img.src = "imagenes/miyazaki.jpeg";
      }
    });

    const texto = document.createElement("p");
    texto.textContent = `${personaje.nombre} - ${personaje.pelicula}`;

    seccion.appendChild(img);
    seccion.appendChild(texto);
    tabla.appendChild(seccion);
  });
}

function mezclar(array) {
  return array.sort(() => Math.random() - 0.5);
}

window.addEventListener("DOMContentLoaded", () => {
  crearTablero();
  seleccionarPersonaje();
});
