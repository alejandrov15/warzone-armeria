document.addEventListener("DOMContentLoaded", function () {
  // Menú móvil
  const menuButton = document.querySelector(".menu-button");
  const navLinks = document.querySelector(".nav-links");

  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Carrusel
  const items = document.querySelectorAll(".carousel-item");
  const indicators = document.querySelectorAll(".indicator");
  const prevBtn = document.querySelector(".carousel-control.prev");
  const nextBtn = document.querySelector(".carousel-control.next");
  let currentIndex = 0;

  function showItem(index) {
    items.forEach((item) => item.classList.remove("active"));
    indicators.forEach((indicator) => indicator.classList.remove("active"));
    items[index].classList.add("active");
    indicators[index].classList.add("active");
    currentIndex = index;
  }

  function nextItem() {
    let next = currentIndex + 1;
    if (next >= items.length) next = 0;
    showItem(next);
  }

  function prevItem() {
    let prev = currentIndex - 1;
    if (prev < 0) prev = items.length - 1;
    showItem(prev);
  }

  // Configurar los botones de navegación
  prevBtn.addEventListener("click", prevItem);
  nextBtn.addEventListener("click", nextItem);

  // Configurar los indicadores
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => showItem(index));
  });

  // Rotación automática
  setInterval(nextItem, 2000);

  // Manejar el volteo de todas las tarjetas
  const flipContainers = document.querySelectorAll('.flip-container');
  flipContainers.forEach(container => {
    container.addEventListener('click', function() {
      console.log('Click en flip container'); // Para debug
      this.classList.toggle('flipped');
    });
  });
});