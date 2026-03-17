/* =============================================================================
   D'CLOT — main.js
   ============================================================================= */

// =============================================================================
// TRANSLATIONS
// =============================================================================
const translations = {
  es: {
    nav: {
      home: 'Inicio', about: 'Nosotros', menu: 'Carta',
      gallery: 'Galería', reservations: 'Reservas',
      contact: 'Contacto', book: 'Reservar Mesa',
    },
    hero: {
      tagline: 'El sabor del barrio,<br>en cada bocado.',
      cta1: 'Ver la Carta',
    },
    about: {
      label: 'Nuestra Historia',
      heading: 'Un rincón auténtico<br><em>en el corazón del Clot</em>',
      p1: 'D\'CLOT nació del amor por el ritual del vermut, esa tradición mediterránea que reúne a las personas alrededor de una buena mesa. En el corazón del barrio del Clot, hemos creado un espacio donde la cocina de mercado se encuentra con la hospitalidad de siempre.',
      p2: 'Cada tapa refleja nuestra filosofía: producto de temporada, recetas honestas y presentaciones que respetan la tradición sin temerle a la modernidad. Bienvenido a tu bar de siempre.',
      stat1: 'Fundados', stat2: 'Producto local', stat3: 'Vermuts y vinos',
    },
    menu: {
      label: 'La Carta',
      heading: 'Nuestras <em>Especialidades</em>',
      subtitle: 'Producto de calidad, sabores auténticos y el mejor vermut del Clot. Bienvenido a D\'CLOT.',
      tapes: 'Tapes',
      combos: 'Nuestros Combos',
      comboDesc: 'Cada combo incluye 2 bebidas. Elige tu vermut y disfruta.',
      begudes: 'Bebidas',
      note: '* Alérgenos a disposición del cliente. Precios con IVA incluido.',
    },
    vermut: {
      label: 'La Hora del Vermut',
      heading: 'El ritual<br><em>de cada semana</em>',
      body: 'Cada fin de semana, de sábado a domingo, de 12:00 a 15:00, D\'CLOT se convierte en el lugar favorito del barrio. Vermut artesano, olives, anxoves i la millor companyia. Porque los fines de semana están hechos para disfrutarlos.',
      cta: 'Llama para Reservar',
    },
    gallery: {
      label: 'El Espacio',
      heading: 'Un lugar <em>para quedarse</em>',
    },
    res: {
      label: 'Reservas',
      heading: 'Reserva<br><em>tu mesa</em>',
      body: 'Para reservar tu mesa, llámanos directamente. Estaremos encantados de atenderte.',
      sub: 'También puedes encontrarnos en TheFork.',
      thefork: 'Reservar en TheFork',
    },
    loc: {
      label: 'Encuéntranos',
      heading: 'Dónde <em>estamos</em>',
      addr: 'Dirección', hours: 'Horario',
      phone: 'Teléfono',
    },
    days: {
      mon: 'Lunes',
      tueFri: 'Mar — Vie',
      satSun: 'Sáb — Dom',
    },
    footer: {
      copyright: '&copy; 2026 D\'CLOT. Todos los derechos reservados.',
      made: 'Hecho con <span aria-label="amor">♥</span> en Barcelona',
    },
  },

  cat: {
    nav: {
      home: 'Inici', about: 'Nosaltres', menu: 'Carta',
      gallery: 'Galeria', reservations: 'Reserves',
      contact: 'Contacte', book: 'Reservar Taula',
    },
    hero: {
      tagline: 'El sabor del barri,<br>a cada mos.',
      cta1: 'Veure la Carta',
    },
    about: {
      label: 'La Nostra Història',
      heading: 'Un racó autèntic<br><em>al cor del Clot</em>',
      p1: 'D\'CLOT va néixer de l\'amor pel ritual del vermut, aquella tradició mediterrània que reuneix les persones al voltant d\'una bona taula. Al cor del barri del Clot, hem creat un espai on la cuina de mercat es troba amb l\'hospitalitat de sempre.',
      p2: 'Cada tapa reflecteix la nostra filosofia: producte de temporada, receptes honestes i presentacions que respecten la tradició sense por a la modernitat. Benvingut al teu bar de sempre.',
      stat1: 'Fundats', stat2: 'Producte local', stat3: 'Vermuts i vins',
    },
    menu: {
      label: 'La Carta',
      heading: 'Les Nostres <em>Especialitats</em>',
      subtitle: 'Producte de qualitat, sabors autèntics i el millor vermut del Clot. Benvingut a D\'CLOT.',
      tapes: 'Tapes',
      combos: 'Els Nostres Combos',
      comboDesc: 'Cada combo inclou 2 begudes. Tria el teu vermut i gaudeix.',
      begudes: 'Begudes',
      note: '* Al·lèrgens a disposició del client. Preus amb IVA inclòs.',
    },
    vermut: {
      label: 'L\'Hora del Vermut',
      heading: 'El ritual<br><em>de cada setmana</em>',
      body: 'Cada cap de setmana, de dissabte a diumenge, de 12:00 a 15:00, D\'CLOT es converteix en el lloc preferit del barri. Vermut artesà, olives, anxoves i la millor companyia. Perquè els caps de setmana estan fets per gaudir-los.',
      cta: 'Truca per Reservar',
    },
    gallery: {
      label: 'L\'Espai',
      heading: 'Un lloc <em>per quedar-se</em>',
    },
    res: {
      label: 'Reserves',
      heading: 'Reserva<br><em>la teva taula</em>',
      body: 'Per reservar la teva taula, truca\'ns directament. Estarem encantats d\'atendre\'t.',
      sub: 'També pots trobar-nos a TheFork.',
      thefork: 'Reservar a TheFork',
    },
    loc: {
      label: 'Troba\'ns',
      heading: 'On <em>som</em>',
      addr: 'Adreça', hours: 'Horari',
      phone: 'Telèfon',
    },
    days: {
      mon: 'Dilluns',
      tueFri: 'Dim — Div',
      satSun: 'Dis — Diu',
    },
    footer: {
      copyright: '&copy; 2026 D\'CLOT. Tots els drets reservats.',
      made: 'Fet amb <span aria-label="amor">♥</span> a Barcelona',
    },
  },

  en: {
    nav: {
      home: 'Home', about: 'About', menu: 'Menu',
      gallery: 'Gallery', reservations: 'Reservations',
      contact: 'Contact', book: 'Book a Table',
    },
    hero: {
      tagline: 'The flavour of the neighbourhood,<br>in every bite.',
      cta1: 'View the Menu',
    },
    about: {
      label: 'Our Story',
      heading: 'An authentic corner<br><em>in the heart of Clot</em>',
      p1: 'D\'CLOT was born from a love of the vermut ritual — that Mediterranean tradition that brings people together around a good table. In the heart of the Clot neighbourhood, we\'ve created a space where market cuisine meets timeless hospitality.',
      p2: 'Every tapa reflects our philosophy: seasonal produce, honest recipes and presentations that respect tradition without fearing modernity. Welcome to your local, always.',
      stat1: 'Founded', stat2: 'Local produce', stat3: 'Vermuts & wines',
    },
    menu: {
      label: 'The Menu',
      heading: 'Our <em>Specialities</em>',
      subtitle: 'Quality produce, authentic flavours and the finest vermut in Clot. Welcome to D\'CLOT.',
      tapes: 'Tapas',
      combos: 'Our Combos',
      comboDesc: 'Every combo includes 2 drinks. Pick your vermut and enjoy.',
      begudes: 'Drinks',
      note: '* Allergens available on request. Prices include VAT.',
    },
    vermut: {
      label: 'Vermut Hour',
      heading: 'The weekly<br><em>ritual</em>',
      body: 'Every weekend, from Saturday to Sunday, 12:00 to 15:00, D\'CLOT becomes the neighbourhood\'s favourite spot. Artisan vermut, olives, anchovies and the best company. Because weekends are made to be savoured.',
      cta: 'Call to Reserve',
    },
    gallery: {
      label: 'The Space',
      heading: 'A place <em>to linger</em>',
    },
    res: {
      label: 'Reservations',
      heading: 'Book<br><em>your table</em>',
      body: 'To book your table, call us directly. We\'ll be happy to help.',
      sub: 'You can also find us on TheFork.',
      thefork: 'Book on TheFork',
    },
    loc: {
      label: 'Find Us',
      heading: 'Where <em>we are</em>',
      addr: 'Address', hours: 'Hours',
      phone: 'Phone',
    },
    days: {
      mon: 'Monday',
      tueFri: 'Tue — Fri',
      satSun: 'Sat — Sun',
    },
    footer: {
      copyright: '&copy; 2026 D\'CLOT. All rights reserved.',
      made: 'Made with <span aria-label="love">♥</span> in Barcelona',
    },
  },
};

// Resolve a dot-notation key like "nav.home" into the translation value
function t(lang, key) {
  return key.split('.').reduce((o, k) => o?.[k], translations[lang]);
}

// Apply a language to the entire page
function applyLang(lang) {
  if (!translations[lang]) return;

  // Update html[lang]
  document.documentElement.lang = lang === 'cat' ? 'ca' : lang;

  // textContent updates
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t(lang, el.dataset.i18n);
    if (val !== undefined) el.textContent = val;
  });

  // innerHTML updates (headings with <em>, taglines with <br>, footer HTML)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const val = t(lang, el.dataset.i18nHtml);
    if (val !== undefined) el.innerHTML = val;
  });

  // placeholder updates
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const val = t(lang, el.dataset.i18nPh);
    if (val !== undefined) el.placeholder = val;
  });

  // Update lang switcher active state
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  // Persist choice
  localStorage.setItem('dclot-lang', lang);
}


// =============================================================================
// NAV — scroll border (bg is always solid now, just add subtle shadow on scroll)
// =============================================================================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 10
    ? '0 1px 20px rgba(0,0,0,0.5)'
    : 'none';
}, { passive: true });


// =============================================================================
// HERO — slow zoom on load
// =============================================================================
window.addEventListener('load', () => {
  document.querySelector('.hero')?.classList.add('loaded');
});


// =============================================================================
// MOBILE NAV TOGGLE
// =============================================================================
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});


// =============================================================================
// SCROLL-TRIGGERED FADE-IN
// =============================================================================
const fadeEls = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const parent = entry.target.closest('.menu-grid, .gallery-grid');
      const delay  = parent
        ? Array.from(parent.children).indexOf(entry.target) * 80
        : 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => io.observe(el));
} else {
  fadeEls.forEach(el => el.classList.add('visible'));
}


// =============================================================================
// ACTIVE NAV LINK ON SCROLL
// =============================================================================
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navAnchors.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`)
      );
    }
  });
}, { threshold: 0.35 }).observe;
sections.forEach(s => {
  new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a =>
          a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`)
        );
      }
    });
  }, { threshold: 0.35 }).observe(s);
});


// =============================================================================
// LANGUAGE SWITCHER
// =============================================================================
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

// Apply saved or default language on load
const savedLang = localStorage.getItem('dclot-lang') || 'es';
applyLang(savedLang);
