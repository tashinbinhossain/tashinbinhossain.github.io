(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuButton && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    };

    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      navLinks.classList.toggle('open', open);
    });

    navLinks.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const lightbox = document.querySelector('#lb');
  const lightboxImage = document.querySelector('#lbi');
  const lightboxCaption = document.querySelector('#lbc');
  const closeButton = lightbox?.querySelector('.lb-close');
  let lastTrigger = null;

  const openLightbox = (image, trigger) => {
    if (!lightbox || !lightboxImage || !image?.src) return;
    lastTrigger = trigger;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || '';
    const caption = trigger.closest('figure')?.querySelector('figcaption')?.innerText;
    lightboxCaption.textContent = caption || image.alt || '';
    lightbox.classList.add('on');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeButton?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox?.classList.contains('on')) return;
    lightbox.classList.remove('on');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImage?.removeAttribute('src');
    lastTrigger?.focus();
  };

  document.querySelectorAll('.plate button').forEach((button) => {
    button.addEventListener('click', () => openLightbox(button.querySelector('img'), button));
  });

  document.querySelectorAll('.project-visual').forEach((visual) => {
    const image = visual.querySelector('img');
    if (!image) return;
    const enableZoom = () => {
      if (!image.naturalWidth) return;
      visual.setAttribute('role', 'button');
      visual.setAttribute('tabindex', '0');
      visual.setAttribute('aria-label', `Enlarge image: ${image.alt}`);
      visual.addEventListener('click', () => openLightbox(image, visual));
      visual.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(image, visual);
        }
      });
    };
    if (image.complete) enableZoom();
    else image.addEventListener('load', enableZoom, { once: true });
  });

  closeButton?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  const sections = [...document.querySelectorAll('main section[id]')];
  const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  if ('IntersectionObserver' in window && sections.length && sectionLinks.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((section) => observer.observe(section));
  }
})();
