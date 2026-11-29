const menu = document.querySelector('#mobile-menu');
const openButton = document.querySelector('.mobile-menu-btn');
const closeButton = document.querySelector('.menu-close-btn');
const menuLinks = menu?.querySelectorAll('a[href^="#"]');

if (menu && openButton && closeButton) {
  const openMenu = () => {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    openButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    menu.querySelector('.mobile-nav-link')?.focus();
  };

  const closeMenu = (returnFocus = true) => {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    openButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    if (returnFocus) openButton.focus();
  };

  openButton.addEventListener('click', openMenu);
  closeButton.addEventListener('click', () => closeMenu());
  menuLinks?.forEach(link => {
    link.addEventListener('click', () => {
      menuLinks.forEach(menuLink => menuLink.classList.remove('active'));
      link.classList.add('active');
      closeMenu(false);
    });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      closeMenu();
    }

    if (event.key === 'Tab' && menu.classList.contains('is-open')) {
      const focusableElements = menu.querySelectorAll(
        'a[href], button:not([disabled])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', event => {
    if (event.matches && menu.classList.contains('is-open')) {
      closeMenu(false);
    }
  });
}
