const UIKit = (function () {

  function crearElemento(tag, clases, html) {
    const el = document.createElement(tag);
    if (clases) el.className = clases;
    if (html !== undefined) el.innerHTML = html;
    return el;
  }

  const Modal = {
    crear(opciones = {}) {
      const config = {
        titulo: opciones.titulo || 'Título',
        contenido: opciones.contenido || '',
        onAbrir: opciones.onAbrir || null,
        onCerrar: opciones.onCerrar || null,
        cerrarConOverlay: opciones.cerrarConOverlay !== false
      };

      const overlay = crearElemento('div', 'uik-modal-overlay');
      const modal = crearElemento('div', 'uik-modal');

      const header = crearElemento('div', 'uik-modal-header');
      const titulo = crearElemento('h3', 'uik-modal-title', config.titulo);
      const btnCerrar = crearElemento('button', 'uik-modal-close', '&times;');
      btnCerrar.setAttribute('aria-label', 'Cerrar');

      const body = crearElemento('div', 'uik-modal-body', config.contenido);

      header.appendChild(titulo);
      header.appendChild(btnCerrar);
      modal.appendChild(header);
      modal.appendChild(body);
      overlay.appendChild(modal);
      document.body.appendChild(overlay);

      function abrir() {
        overlay.classList.add('uik-open');
        document.addEventListener('keydown', escuchaEscape);
        if (typeof config.onAbrir === 'function') config.onAbrir();
      }

      function cerrar() {
        overlay.classList.remove('uik-open');
        document.removeEventListener('keydown', escuchaEscape);
        if (typeof config.onCerrar === 'function') config.onCerrar();
      }

      function escuchaEscape(e) {
        if (e.key === 'Escape') cerrar();
      }

      btnCerrar.addEventListener('click', cerrar);
      if (config.cerrarConOverlay) {
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) cerrar();
        });
      }

      return {
        abrir,
        cerrar,
        destruir() {
          overlay.remove();
        },
        elemento: overlay
      };
    }
  };

  const Tooltip = {
    aplicar(objetivo, texto) {
      const elementos = typeof objetivo === 'string'
        ? document.querySelectorAll(objetivo)
        : [objetivo];

      elementos.forEach((el) => {
        if (!el) return;

        const wrapper = crearElemento('span', 'uik-tooltip-wrapper');
        el.parentNode.insertBefore(wrapper, el);
        wrapper.appendChild(el);

        const bubble = crearElemento('span', 'uik-tooltip-bubble', texto);
        bubble.setAttribute('role', 'tooltip');
        wrapper.appendChild(bubble);

        // Accesibilidad que también funcione con foco de teclado
        if (!el.hasAttribute('tabindex') && el.tagName !== 'BUTTON' && el.tagName !== 'A') {
          el.setAttribute('tabindex', '0');
        }
      });
    }
  };


  const Carousel = {
    crear(contenedorSelector, imagenes = [], opciones = {}) {
      const contenedor = typeof contenedorSelector === 'string'
        ? document.querySelector(contenedorSelector)
        : contenedorSelector;

      if (!contenedor) {
        console.error('UIKit.Carousel: contenedor no encontrado');
        return null;
      }
      if (!imagenes.length) {
        console.error('UIKit.Carousel: se necesita al menos una imagen');
        return null;
      }

      const config = {
        autoplay: opciones.autoplay || false,
        intervalo: opciones.intervalo || 4000,
        mostrarFlechas: opciones.mostrarFlechas !== false,
        mostrarPuntos: opciones.mostrarPuntos !== false
      };

      let indiceActual = 0;
      let temporizador = null;

      const carousel = crearElemento('div', 'uik-carousel');
      const track = crearElemento('div', 'uik-carousel-track');

      imagenes.forEach((img) => {
        const slide = crearElemento('div', 'uik-carousel-slide');
        const imagen = crearElemento('img');
        imagen.src = img.src;
        imagen.alt = img.alt || '';
        slide.appendChild(imagen);

        if (img.caption) {
          const caption = crearElemento('div', 'uik-carousel-caption', img.caption);
          slide.appendChild(caption);
        }
        track.appendChild(slide);
      });

      carousel.appendChild(track);

      let dots = [];
      if (config.mostrarPuntos && imagenes.length > 1) {
        const dotsWrap = crearElemento('div', 'uik-carousel-dots');
        imagenes.forEach((_, i) => {
          const dot = crearElemento('button', 'uik-carousel-dot');
          dot.setAttribute('aria-label', `Ir a la imagen ${i + 1}`);
          dot.addEventListener('click', () => irA(i));
          dotsWrap.appendChild(dot);
          dots.push(dot);
        });
        carousel.appendChild(dotsWrap);
      }

      if (config.mostrarFlechas && imagenes.length > 1) {
        const prev = crearElemento('button', 'uik-carousel-arrow uik-prev', '&#10094;');
        const next = crearElemento('button', 'uik-carousel-arrow uik-next', '&#10095;');
        prev.setAttribute('aria-label', 'Anterior');
        next.setAttribute('aria-label', 'Siguiente');
        prev.addEventListener('click', () => irA(indiceActual - 1));
        next.addEventListener('click', () => irA(indiceActual + 1));
        carousel.appendChild(prev);
        carousel.appendChild(next);
      }

      contenedor.appendChild(carousel);

      function render() {
        track.style.transform = `translateX(-${indiceActual * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('uik-active', i === indiceActual));
      }

      function irA(indice) {
        indiceActual = (indice + imagenes.length) % imagenes.length;
        render();
        if (config.autoplay) reiniciarAutoplay();
      }

      function reiniciarAutoplay() {
        clearInterval(temporizador);
        temporizador = setInterval(() => irA(indiceActual + 1), config.intervalo);
      }

      render();
      if (config.autoplay) reiniciarAutoplay();

      return {
        irA,
        siguiente: () => irA(indiceActual + 1),
        anterior: () => irA(indiceActual - 1),
        detenerAutoplay: () => clearInterval(temporizador),
        elemento: carousel
      };
    }
  };

  return { Modal, Tooltip, Carousel };

})();