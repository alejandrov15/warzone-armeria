# Warzone Armería
Warzone meta for 2024


Sitio web estático e interactivo desarrollado con **HTML5, CSS3, Tailwind CSS y JavaScript**, enfocado en recopilar el Top 10 de armas populares de Warzone, sus configuraciones recomendadas (*builds*) y una sección de comentarios de usuarios.

## Características principales
* **Página principal (`index.html`):**
  * Menú de navegación responsivo con botón hamburguesa para dispositivos móviles.
  * Carrusel de imágenes interactivo con controles anterior/siguiente, indicadores y rotación automática.
  * Tarjetas del Top 10 de armas con **efecto de volteo 3D (*flip card*)** al hacer clic para consultar estadísticas de daño y cadencia.
* **Sección de configuraciones (`builds.html`):**
  * Listado detallado de accesorios recomendados (bocacha, cañón, mira, acople, munición, culata y ventajas) junto con el estilo de juego de cada arma.
* **Sección de comentarios (`comments.html`):**
  * Formulario interactivo con validación de campos, selector de valoración (1 a 5 estrellas) y renderizado dinámico de nuevos comentarios en el DOM.

## Tecnologías utilizadas
* **HTML5**
* **CSS3** (animaciones, transiciones 3D y *media queries*)
* **Tailwind CSS** (vía CDN)
* **JavaScript** (manipulación del DOM, eventos, carrusel y manejo de formularios)

## Estructura del proyecto
* `index.html` — Página de inicio, carrusel y Top 10 de armas con tarjetas interactivas.
* `builds.html` — Guía de configuraciones recomendadas para cada arma.
* `comments.html` — Formulario y listado de comentarios dinámicos.
* `styles.css` — Estilos personalizados para el carrusel, tarjetas 3D y diseño responsivo.
* `script.js` — Lógica del menú móvil, carrusel automático y volteo de tarjetas.

