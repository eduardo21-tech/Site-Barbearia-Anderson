const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
    navigation.classList.toggle('is-open', !expanded);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menu');
      navigation.classList.remove('is-open');
    });
  });
}

const footer = document.querySelector('.site-footer');
const floatingWhatsApp = document.querySelector('.whatsapp-float');

if (footer && floatingWhatsApp) {
  const setFooterOverlapState = (isFooterVisible) => {
    floatingWhatsApp.classList.toggle('is-footer-visible', isFooterVisible);
  };

  if ('IntersectionObserver' in window) {
    const footerObserver = new IntersectionObserver(([entry]) => {
      setFooterOverlapState(entry.isIntersecting);
    });
    footerObserver.observe(footer);
  } else {
    const updateFooterOverlap = () => {
      const footerBounds = footer.getBoundingClientRect();
      setFooterOverlapState(footerBounds.top < window.innerHeight && footerBounds.bottom > 0);
    };
    window.addEventListener('scroll', updateFooterOverlap, { passive: true });
    window.addEventListener('resize', updateFooterOverlap);
    updateFooterOverlap();
  }
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const galleryCarousel = document.querySelector('[data-gallery-carousel]');

if (galleryCarousel) {
  const slides = Array.from(galleryCarousel.querySelectorAll('[data-gallery-slide]'));
  const dots = Array.from(galleryCarousel.querySelectorAll('[data-gallery-dot]'));
  const previousButton = galleryCarousel.querySelector('[data-gallery-prev]');
  const nextButton = galleryCarousel.querySelector('[data-gallery-next]');
  const toggleButton = galleryCarousel.querySelector('[data-gallery-toggle]');
  const currentCounter = galleryCarousel.querySelector('[data-gallery-current]');
  const liveStatus = galleryCarousel.querySelector('[data-gallery-live]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (slides.length > 1 && previousButton && nextButton && toggleButton) {
    let activeIndex = 0;
    let timer = null;
    let manuallyPaused = reducedMotion.matches;
    let isHovered = false;
    let hasFocus = false;
    let isVisible = false;

    const updateAutoplay = () => {
      window.clearInterval(timer);
      timer = null;

      const isPaused = manuallyPaused;
      toggleButton.setAttribute('aria-pressed', String(isPaused));
      toggleButton.setAttribute('aria-label', isPaused ? 'Retomar reprodução automática' : 'Pausar reprodução automática');
      toggleButton.querySelector('span').textContent = isPaused ? '▶' : 'Ⅱ';

      if (!manuallyPaused && !isHovered && !hasFocus && isVisible && !document.hidden) {
        timer = window.setInterval(() => showSlide(activeIndex + 1, false, false), 5000);
      }
    };

    const showSlide = (requestedIndex, announce = false, resetTimer = true) => {
      activeIndex = (requestedIndex + slides.length) % slides.length;

      slides.forEach((slide, index) => {
        const isActive = index === activeIndex;
        const title = slide.querySelector('figcaption strong')?.textContent.trim() || `Foto ${index + 1}`;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
        slide.setAttribute('aria-label', `${index + 1} de ${slides.length}: ${title}`);
      });

      dots.forEach((dot, index) => {
        if (index === activeIndex) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });

      if (currentCounter) currentCounter.textContent = String(activeIndex + 1).padStart(2, '0');

      if (announce && liveStatus) {
        const title = slides[activeIndex].querySelector('figcaption strong')?.textContent.trim() || `Foto ${activeIndex + 1}`;
        liveStatus.textContent = `Foto ${activeIndex + 1} de ${slides.length}: ${title}`;
      }

      if (resetTimer) updateAutoplay();
    };

    previousButton.addEventListener('click', () => showSlide(activeIndex - 1, true));
    nextButton.addEventListener('click', () => showSlide(activeIndex + 1, true));

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => showSlide(index, true));
    });

    toggleButton.addEventListener('click', () => {
      manuallyPaused = !manuallyPaused;
      updateAutoplay();
    });

    galleryCarousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(activeIndex - 1, true);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(activeIndex + 1, true);
      }
    });

    galleryCarousel.addEventListener('mouseenter', () => {
      isHovered = true;
      updateAutoplay();
    });
    galleryCarousel.addEventListener('mouseleave', () => {
      isHovered = false;
      updateAutoplay();
    });
    galleryCarousel.addEventListener('focusin', () => {
      hasFocus = true;
      updateAutoplay();
    });
    galleryCarousel.addEventListener('focusout', () => {
      window.setTimeout(() => {
        hasFocus = galleryCarousel.contains(document.activeElement);
        updateAutoplay();
      }, 0);
    });

    document.addEventListener('visibilitychange', updateAutoplay);
    reducedMotion.addEventListener?.('change', (event) => {
      if (event.matches) manuallyPaused = true;
      updateAutoplay();
    });

    if ('IntersectionObserver' in window) {
      const galleryObserver = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        updateAutoplay();
      }, { threshold: 0.15 });
      galleryObserver.observe(galleryCarousel);
    } else {
      isVisible = true;
    }

    showSlide(0, false, false);
    updateAutoplay();
  }
}
