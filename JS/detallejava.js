document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  let construcciones = JSON.parse(localStorage.getItem("construcciones")) || [];
  let construccion = construcciones.find((c) => c.id == id);

  const tituloEl = document.getElementById("titulo");
  const imagenEl = document.getElementById("imagen");
  const dificultadEl = document.getElementById("dificultad");
  const bloquesEl = document.getElementById("bloques");

  if (construccion) {
    mostrarConstruccion();
  } /*else {
    document.body.innerHTML =
      "<p class='text-danger'>❌ Construcción no encontrada.</p>";
  }*/

  // ❤️ Botón de favorito en detalle
  const btnFavorito = document.getElementById("btnFavorito");
  if (btnFavorito) {
    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
    const esFavorito = favoritos.some((f) => f.id == id);

    const icon = btnFavorito.querySelector("i");
    if (esFavorito) {
      icon.className = "bi bi-heart-fill text-danger";
    } else {
      icon.className = "bi bi-heart";
    }

    btnFavorito.addEventListener("click", () => {
      let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
      const index = favoritos.findIndex((f) => f.id == id);

      if (index === -1) {
        favoritos.push(construccion);
        icon.className = "bi bi-heart-fill text-danger";
        alert("✅ Añadido a favoritos");
      } else {
        favoritos.splice(index, 1);
        icon.className = "bi bi-heart";
        alert("❌ Eliminado de favoritos");
      }

      localStorage.setItem("favoritos", JSON.stringify(favoritos));
    });
  }

  function mostrarConstruccion() {
    tituloEl.textContent = construccion.titulo;
    imagenEl.src = construccion.imagen;
    dificultadEl.textContent = construccion.dificultad;
    bloquesEl.textContent = construccion.bloques;

    // 🎥 Si hay un video de YouTube, mostrarlo
    const videoContainer = document.getElementById("videoContainer");
    if (construccion.video) {
      // Sacamos el ID del video de la URL
      const videoId = construccion.video.split("v=")[1]?.split("&")[0];
      if (videoId) {
        videoContainer.innerHTML = `
        <iframe width="100%" height="315" 
          src="https://www.youtube.com/embed/${videoId}" 
          frameborder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen>
        </iframe>`;
      }
    } else {
      videoContainer.innerHTML = `<p class="text-muted">🎥 No hay video disponible.</p>`;
    }
  }

  /**ELIMINAR */
  document.getElementById("btnEliminar").addEventListener("click", () => {
    if (confirm("¿Seguro que deseas eliminar esta construcción?")) {
      construcciones = construcciones.filter((c) => c.id != id);
      localStorage.setItem("construcciones", JSON.stringify(construcciones));
      alert("Construcción eliminada ✅");
      window.location.href = "/HTML/index.html";
    }
  });

  /*EDITAR */
  document.getElementById("btnEditar").addEventListener("click", () => {
    document.getElementById("editTitulo").value = construccion.titulo;
    document.getElementById("editDificultad").value = construccion.dificultad;
    document.getElementById("editBloques").value = construccion.bloques;
    new bootstrap.Modal(document.getElementById("modalEditar")).show();
  });

  document
    .getElementById("formEditar")
    .addEventListener("submit", function (e) {
      e.preventDefault();

      construccion.titulo = document.getElementById("editTitulo").value;
      construccion.dificultad = document.getElementById("editDificultad").value;
      construccion.bloques = document.getElementById("editBloques").value;

      const nuevaImagen = document.getElementById("editImagen").files[0];
      if (nuevaImagen) {
        const reader = new FileReader();
        reader.onloadend = function () {
          construccion.imagen = reader.result;
          guardarCambios();
        };
        reader.readAsDataURL(nuevaImagen);
      } else {
        guardarCambios();
      }
    });

  function guardarCambios() {
    const index = construcciones.findIndex((c) => c.id == id);
    if (index !== -1) {
      construcciones[index] = construccion;
      localStorage.setItem("construcciones", JSON.stringify(construcciones));
      alert("Construcción actualizada ✅");
      mostrarConstruccion();
      bootstrap.Modal.getInstance(
        document.getElementById("modalEditar")
      ).hide();
    }
  }
});
