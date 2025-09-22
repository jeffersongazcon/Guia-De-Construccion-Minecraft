document.addEventListener("DOMContentLoaded", () => {
  // Cargar header
  fetch("/HTML/header.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("header").innerHTML = data;
    });

  // Cargar footer
  fetch("/HTML/footer.html")
    .then(res => res.text())
    .then(data => {
      document.getElementById("footer").innerHTML = data;
    });
});
