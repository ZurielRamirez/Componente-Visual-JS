# UIKit.js

Librería JavaScript reutilizable de **componentes visuales interactivos**, hecha con HTML, CSS y JavaScript puro (sin frameworks como React o Vue).

Incluye tres componentes visuales listos para usar en cualquier página, cada uno reutilizable con distintos parámetros y contenido:

-  **Modal** — ventana emergente
-  **Tooltip** — burbuja de ayuda contextual
-  **Carrusel** — carrusel de imágenes con flechas, puntos y autoplay

## Demo

Abre `index.html` en tu navegador (no necesita servidor ni instalación) para ver los tres componentes en acción.

## Estructura del proyecto

```
├── index.html          # Página de demostración
├── css/
│   └── componente.css  # Estilos de todos los componentes
├── js/
│   └── componente.js   # Lógica de la librería (UIKit)
├── img/
│   └── slide1.svg, slide2.svg, slide3.svg   # Imágenes de ejemplo para el carrusel
└── README.md
```

## Instalación / Uso

1. Copia las carpetas `css/` y `js/` a tu proyecto.
2. En tu HTML, incluye la hoja de estilos y el script:

```html
<link rel="stylesheet" href="css/componente.css">
<script src="js/componente.js"></script>
```

3. Usa cualquiera de los tres componentes desde tu propio JavaScript.

---

## 1. Modal

Crea una ventana emergente con título y contenido personalizados.

```js
const miModal = UIKit.Modal.crear({
  titulo: 'Título del modal',
  contenido: '<p>Puedes poner cualquier HTML aquí.</p>',
  cerrarConOverlay: true,   // opcional, por defecto true
  onAbrir: () => console.log('se abrió'),
  onCerrar: () => console.log('se cerró')
});

// Para mostrarlo, por ejemplo al hacer clic en un botón:
document.getElementById('miBoton').addEventListener('click', miModal.abrir);

// También puedes cerrarlo por código:
miModal.cerrar();

// O eliminarlo del DOM por completo:
miModal.destruir();
```

**Reutilización:** puedes llamar `UIKit.Modal.crear()` tantas veces como quieras, con distinto título/contenido cada vez, para crear modales independientes (ej. uno de bienvenida, otro de contacto, otro de confirmación).

## 2. Tooltip

Agrega una burbuja de ayuda a cualquier elemento existente.

```js
UIKit.Tooltip.aplicar(document.getElementById('miBoton'), 'Texto de ayuda');

// También acepta un selector CSS para aplicar a varios elementos:
UIKit.Tooltip.aplicar('.icono-info', 'Más información aquí');
```

El tooltip aparece al pasar el mouse por encima y también al navegar con teclado (Tab), para mantener accesibilidad básica.

## 3. Carrusel

Crea un carrusel de imágenes dentro de cualquier contenedor.

```js
UIKit.Carousel.crear('#miContenedor', [
  { src: 'img/foto1.jpg', alt: 'Descripción 1', caption: 'Pie de foto 1' },
  { src: 'img/foto2.jpg', alt: 'Descripción 2', caption: 'Pie de foto 2' },
  { src: 'img/foto3.jpg', alt: 'Descripción 3' } // caption es opcional
], {
  autoplay: true,       // opcional, por defecto false
  intervalo: 4000,      // ms entre transiciones automáticas
  mostrarFlechas: true, // opcional, por defecto true
  mostrarPuntos: true   // opcional, por defecto true
});
```

`UIKit.Carousel.crear()` devuelve un objeto con métodos útiles:

```js
const carrusel = UIKit.Carousel.crear('#miContenedor', imagenes);

carrusel.siguiente();       // avanza una imagen
carrusel.anterior();        // retrocede una imagen
carrusel.irA(2);            // salta a la imagen con índice 2
carrusel.detenerAutoplay(); // pausa el autoplay
```

**Reutilización:** puedes crear varios carruseles distintos en la misma página, cada uno con su propio contenedor y su propio arreglo de imágenes.

---

## Por qué son "componentes visuales"

Cada componente:

- Genera su propia estructura visual en el DOM (HTML/CSS), no solo ejecuta lógica en segundo plano.
- Reacciona a interacciones del usuario: clic (modal), hover/foco (tooltip), clic/tiempo (carrusel).
- Se puede insertar en cualquier página, cualquier cantidad de veces, con contenido distinto cada vez, sin tocar el código fuente de la librería.

## Tecnologías

- HTML5
- CSS3 
- JavaScript 

## Autor
Amisadai Zuriel Bautista Ramirez