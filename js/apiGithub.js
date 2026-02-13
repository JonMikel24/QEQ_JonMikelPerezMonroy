async function cargarGithub() {
  const usuario = "JonMikel24"; 

  try {
    const respuesta = await fetch(`https://api.github.com/users/${usuario}`);
    const data = await respuesta.json();

    const profileDiv = document.getElementById("perfilGithub");

    profileDiv.innerHTML = `
      <a href="${data.html_url}" target="_blank">
        <img src="${data.avatar_url}" width="100">
      </a>
      <p>${data.login}</p>
      <p>Repositorios publicos: ${data.public_repos}</p>
    `;
  } catch (error) {
    console.error("Error al cargar GitHub", error);
  }
}

cargarGithub();
