const appShell = document.querySelector('.app-shell');
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarToggleMobile = document.getElementById('sidebarToggleMobile');
const topbar = document.querySelector('.topbar');
const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
const sections = document.querySelectorAll('main section');
const backToTop = document.getElementById('backToTop');
const pageLoader = document.getElementById('pageLoader');

const copyPrompt = async (button) => {
  const promptText = button.dataset.prompt;
  try {
    await navigator.clipboard.writeText(promptText);
    const originalText = button.textContent;
    button.textContent = 'Copiado ✓';
    button.classList.add('btn-success');
    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('btn-success');
    }, 1300);
  } catch (error) {
    console.error('Error al copiar prompt:', error);
  }
};

const updateActiveLink = () => {
  const scrollPosition = window.scrollY + window.innerHeight / 3;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
};

const revealCards = () => {
  const revealElements = document.querySelectorAll('.glass-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible-card');
      }
    });
  }, { threshold: 0.18 });

  revealElements.forEach((element) => observer.observe(element));
};

const handleScrollEffects = () => {
  if (window.scrollY > 20) {
    topbar.classList.add('topbar-shadow');
  } else {
    topbar.classList.remove('topbar-shadow');
  }

  if (window.scrollY > 360) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
};

const init = () => {
  if (pageLoader) {
    setTimeout(() => {
      pageLoader.classList.add('loaded');
    }, 650);
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      appShell.classList.toggle('sidebar-collapsed');
      const icon = sidebarToggle.querySelector('i');
      icon.classList.toggle('bi-chevron-left');
      icon.classList.toggle('bi-chevron-right');
    });
  }

  if (sidebarToggleMobile) {
    sidebarToggleMobile.addEventListener('click', () => {
      appShell.classList.toggle('menu-open');
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      if (link.hash) {
        event.preventDefault();
        document.querySelector(link.hash)?.scrollIntoView({ behavior: 'smooth' });
        if (appShell.classList.contains('menu-open')) {
          appShell.classList.remove('menu-open');
        }
      }
    });
  });

  const copyButtons = document.querySelectorAll('.prompt-copy-btn');
  copyButtons.forEach((button) => {
    button.addEventListener('click', () => copyPrompt(button));
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', () => {
    handleScrollEffects();
    updateActiveLink();
  });

  handleScrollEffects();
  updateActiveLink();
  revealCards();

  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }
};

window.addEventListener('DOMContentLoaded', init);
