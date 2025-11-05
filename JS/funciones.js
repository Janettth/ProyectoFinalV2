contener_info_platillo = document.querySelector(".contenedor_info_platillo");
seccion_comentar = document.querySelector(".seccion_comentar");
contenedor_platillos = document.querySelector(".contenedor_platillos");
btn_cerrar_sesion = document.querySelector("#btn_cerrar_sesion");

let platilloSeleccionado = null; // Guarda el ID del platillo actual

function cerrarInfo(){
    contener_info_platillo.style.display = "none";
    contenedor_platillos.style.display = "flex";
}

function ocultarBoton(){
    btn_cerrar_sesion.style.display = "none";
    btn_iniciar_sesion.style.display = "block";
}

function MostrarInfo(idPlatillo) {

    contener_info_platillo.style.display = "grid";
    contenedor_platillos.style.display = "none";
  platilloSeleccionado = idPlatillo; // Guardamos el ID
  fetch("PHP/obtenerPlatillo.php?id=" + idPlatillo)
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        alert(data.error);
        return;
      }

      document.getElementById("nombre_platillo").textContent = data.Nombre;
      document.getElementById("info_platillo").innerHTML = `
        <p><strong>Origen:</strong> ${data.Origen}</p>
        <p><strong>Ingredientes:</strong> ${data.Ingredientes}</p>
        <p><strong>Preparación:</strong> ${data.Preparacion}</p>
      `;
      document.getElementById("imagen_platillo").src = "../assets/platillo_default.jpg";

      // (opcional) Cargar comentarios existentes
      cargarComentarios(idPlatillo);
    })
    .catch(error => console.error("Error:", error));
}

function HacerComentario(estaLogueado) {
  const seccion = document.querySelector(".seccion_comentar");
  if (!estaLogueado) {
    alert("Debes iniciar sesión para comentar.");
    window.location.href = "InicioSesion.html";
  } else {
    btn_cerrar_sesion.style.display = "block";
    btn_iniciar_sesion.style.display = "none";
    seccion.style.display = (seccion.style.display === "block") ? "none" : "block";
  }
}

function EnviarComentario() {
  const texto = document.getElementById("comentario_texto").value.trim();

  if (!texto) {
    alert("Por favor escribe un comentario.");
    return;
  }

  fetch("PHP/guardarComentario.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `texto=${encodeURIComponent(texto)}&platillo_id=${platilloSeleccionado}`
  })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        alert(data.success);
        document.getElementById("comentario_texto").value = "";
        cargarComentarios(platilloSeleccionado); // Recarga los comentarios
      } else {
        alert(data.error);
      }
    })
    .catch(error => console.error("Error:", error));
}


function cargarComentarios(idPlatillo) {
  fetch(`PHP/obtenerComentarios.php?id=${idPlatillo}`)
    .then(response => response.text())
    .then(html => {
      document.getElementById("comentarios").innerHTML = html;
    });
}


