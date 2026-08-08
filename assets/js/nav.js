document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-mobile a');

  if (!navToggle || !navMobile) {
    return;
  }

  function setActiveLink(activeLink) {
    navLinks.forEach(function (link) {
      link.classList.remove('active');
    });

    if (activeLink && !activeLink.classList.contains('nav-cta') && !activeLink.classList.contains('nav-mobile-cta')) {
      activeLink.classList.add('active');
    }
  }

  function setActiveLinkByUrl() {
    const currentPath = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#')) {
        return;
      }

      const targetPath = href.split('/').pop().toLowerCase();
      if (targetPath === currentPath) {
        setActiveLink(link);
      }
    });
  }

  navToggle.addEventListener('click', function () {
    const isOpen = navMobile.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setActiveLink(link);

      if (navMobile.classList.contains('open')) {
        navMobile.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  setActiveLinkByUrl();
});
