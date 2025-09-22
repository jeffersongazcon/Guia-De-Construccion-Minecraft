// =====================
// Guardar construcción en localStorage
// =====================
function saveConstruction(construction) {
  let construcciones = JSON.parse(localStorage.getItem("construcciones")) || [];
  construcciones.push(construction);
  localStorage.setItem("construcciones", JSON.stringify(construcciones));
}

// =====================
// Renderizar construcciones (index.html)
// =====================
function renderConstrucciones() {
  const container = document.getElementById("construcciones-container");
  if (!container) return;

  let construcciones = JSON.parse(localStorage.getItem("construcciones")) || [];
  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

  container.innerHTML = "";

  if (construcciones.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center text-muted">
        <p>⚠️ Aún no has agregado construcciones. Usa el botón <b>+ Construcción</b> en el menú para empezar.</p>
      </div>
    `;
    return;
  }

  const cols = [
    document.createElement("div"),
    document.createElement("div"),
    document.createElement("div"),
  ];
  cols.forEach((col) => {
    col.className = "col-md-4 construccion";
    container.appendChild(col);
  });

  construcciones.forEach((c, i) => {
    const esFavorito = favoritos.some((f) => f.id == c.id);

    const fieldset = document.createElement("fieldset");
    fieldset.className = "p-2 shadow-sm rounded";

    fieldset.innerHTML = `
      <a href="detalle.html?id=${c.id}" style="text-decoration:none; color:inherit;">
        <legend class="fw-bold d-flex justify-content-between align-items-center">
          ${c.titulo}
          <button class="btn btn-link p-0 ms-2 favorito-btn" data-id="${c.id}" title="Favorito">
            <i class="bi ${esFavorito ? "bi-heart-fill text-danger" : "bi-heart"} fs-5"></i>
          </button>
        </legend>
        <figure class="figure">
          <img src="${c.imagen}" class="figure-img img-fluid rounded" alt="${c.titulo}" />
          <figcaption class="figure-caption text-end">
            <i class="bi bi-lightning-charge-fill text-warning"></i> Dificultad: ${c.dificultad}<br />
            <i class="bi bi-boxes text-success"></i> Bloques: ${c.bloques}
          </figcaption>
        </figure>
      </a>
    `;

    cols[i % 3].appendChild(fieldset);
  });

  // ❤️ Eventos de favoritos
  document.querySelectorAll(".favorito-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const id = btn.getAttribute("data-id");
      let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
      const index = favoritos.findIndex((f) => f.id == id);

      if (index === -1) {
        const construccion = construcciones.find((c) => c.id == id);
        favoritos.push(construccion);
        btn.querySelector("i").className = "bi bi-heart-fill text-danger fs-5";
      } else {
        favoritos.splice(index, 1);
        btn.querySelector("i").className = "bi bi-heart fs-5";
      }

      localStorage.setItem("favoritos", JSON.stringify(favoritos));
    });
  });
}

// =====================
// Manejo del formulario en agregar.html
// =====================
function setupForm() {
  const form = document.getElementById("form-construccion");
  if (!form) return; // No estamos en agregar.html

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fileInput = document.getElementById("imagen");
    const file = fileInput.files[0];
    const videoUrl = document.getElementById("videoUrl").value.trim();

    if (!file) {
      alert("⚠️ Por favor selecciona una imagen.");
      return;
    }

    const bloques = parseInt(document.getElementById("bloques").value);

    if (bloques < 1 || isNaN(bloques)) {
      alert("⚠️ La cantidad de bloques debe ser un número mayor a 0.");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      const nuevaConstruccion = {
        id: Date.now(),
        titulo: document.getElementById("titulo").value,
        dificultad: document.getElementById("dificultad").value,
        bloques: bloques,
        imagen: event.target.result,
        video: videoUrl || null, // 👈 Guardamos la URL de YouTube si existe
      };

      saveConstruction(nuevaConstruccion);
      alert("✅ La construcción ha sido guardada.");
      window.location.href = "/HTML/index.html";
    };

    reader.readAsDataURL(file); // Convierte imagen a Base64
  });
}

// =====================
// Renderizar solo favoritos (construccionesFavoritas.html)
// =====================
function renderFavoritos() {
  const container = document.getElementById("favoritos-container");
  if (!container) return;

  let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];
  container.innerHTML = "";

  if (favoritos.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center text-muted">
        <p>⚠️ No tienes construcciones en favoritos todavía.</p>
      </div>
    `;
    return;
  }

  favoritos.forEach((c) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "p-2 shadow-sm rounded";
    fieldset.innerHTML = `
      <a href="detalle.html?id=${c.id}" style="text-decoration:none; color:inherit;">
        <legend class="fw-bold">${c.titulo}</legend>
        <figure class="figure">
          <img src="${c.imagen}" class="figure-img img-fluid rounded" alt="${c.titulo}" />
          <figcaption class="figure-caption text-end">
            <i class="bi bi-lightning-charge-fill text-warning"></i> Dificultad: ${c.dificultad}<br />
            <i class="bi bi-boxes text-success"></i> Bloques: ${c.bloques}
          </figcaption>
        </figure>
      </a>
    `;
    container.appendChild(fieldset);
  });
}

// =====================
// Eliminar construcción (si necesitas en index)
// =====================
function eliminarConstruccion(id) {
  let construcciones = JSON.parse(localStorage.getItem("construcciones")) || [];
  construcciones = construcciones.filter((c) => c.id != id);
  localStorage.setItem("construcciones", JSON.stringify(construcciones));
  renderConstrucciones(); // refresca la vista
}

// =====================
// DOM Ready
// =====================
document.addEventListener("DOMContentLoaded", () => {
  renderConstrucciones();
  setupForm();
  renderFavoritos();

  // 🗑 Botón para limpiar todo el localStorage
  const clearBtn = document.getElementById("btnClearStorage");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (confirm("⚠️ ¿Seguro que deseas borrar todas las construcciones y favoritos?")) {
        localStorage.clear();
        alert("✅ LocalStorage limpiado.");
        renderConstrucciones();
        renderFavoritos();
      }
    });
  }
});
