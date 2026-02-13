const personajeAdivinar = document.getElementById("persoAdi");

function seleccionarPersonaje() {
  const adivinar = personajes[Math.floor(Math.random() * personajes.length)];

  personajeAdivinar.innerHTML = `
    <img src="${adivinar.img}" width="150">
    <p>${adivinar.nombre}</p>
  `;
}
