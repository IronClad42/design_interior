function loadComponent(id, file) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
    })
    .catch(err => console.error(`Error loading ${file}:`, err));
}

window.addEventListener("DOMContentLoaded", () => {
loadComponent("navbar", ".//Navbar.html");
});
