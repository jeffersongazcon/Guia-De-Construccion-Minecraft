    document.addEventListener("DOMContentLoaded", () => {
      const container = document.getElementById("favoritos-container");
      let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

      if (favoritos.length === 0) {
        container.innerHTML = `<p class="text-muted">No tienes construcciones en favoritos.</p>`;
        return;
      }

      favoritos.forEach(f => {
        const div = document.createElement("div");
        div.className = "col-md-4";
        div.innerHTML = `
          <fieldset>
            <a href="detalle.html?id=${f.id}" style="text-decoration:none; color:inherit;">
              <legend>${f.titulo}</legend>
              <figure class="figure">
                <img src="${f.imagen}" class="figure-img img-fluid rounded" alt="${f.titulo}">
                <figcaption class="figure-caption text-end">
                  Dificultad: ${f.dificultad}<br>
                  Bloques: ${f.bloques}
                </figcaption>
              </figure>
            </a>
          </fieldset>
        `;
        container.appendChild(div);
      });
    });