// --- NAV BAR (liquid-glass + active section focus + mobile drawer) ---
const navGlass = document.querySelector('.nav-glass');
const navCenter = document.querySelector('.nav-center');
const navTrigger = document.querySelector('.nav-trigger');
const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = [...document.querySelectorAll('section')];
const mobileMq = window.matchMedia('(max-width: 700px)');

let cur = 'about';

const labels = {
  about: 'about me',
  works: 'my works',
  experience: 'my experience',
  contact: 'contact me'
};

function syncNavTrigger() {
  if (!navTrigger) return;
  if (mobileMq.matches) {
    navTrigger.textContent = navGlass?.classList.contains('menu-open') ? '✕' : '☰';
  } else {
    navTrigger.textContent = labels[cur] || 'profile';
  }
}

function mark() {
  let id = 'about';
  const threshold = window.innerHeight * 0.4;

  for (const s of sections) {
    if (s.getBoundingClientRect().top < threshold) {
      id = s.id || id;
    }
  }

  const docHeight = document.documentElement.scrollHeight;
  if (window.innerHeight + window.scrollY >= docHeight - 4) {
    id = 'contact';
  }

  cur = id;
  navLinks.forEach(a => a.classList.toggle('on', a.dataset.s === cur));
  syncNavTrigger();
}

if (navTrigger) {
  navTrigger.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();

    if (mobileMq.matches && navGlass) {
      const open = navGlass.classList.toggle('menu-open');
      navTrigger.setAttribute('aria-expanded', String(open));
      syncNavTrigger();
      return;
    }

    if (navCenter) {
      const isOpen = navCenter.classList.toggle('open');
      navTrigger.setAttribute('aria-expanded', String(isOpen));
    }
  });
}

navGlass?.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navGlass.classList.remove('menu-open');
    navCenter?.classList.remove('open');
    navTrigger?.setAttribute('aria-expanded', 'false');
    syncNavTrigger();
  });
});

document.addEventListener('click', e => {
  if (navGlass && !navGlass.contains(e.target)) {
    navGlass.classList.remove('menu-open');
    navCenter?.classList.remove('open');
    navTrigger?.setAttribute('aria-expanded', 'false');
    syncNavTrigger();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    navGlass?.classList.remove('menu-open');
    navCenter?.classList.remove('open');
    navTrigger?.setAttribute('aria-expanded', 'false');
    syncNavTrigger();
  }
});

mobileMq.addEventListener('change', () => {
  navGlass?.classList.remove('menu-open');
  navCenter?.classList.remove('open');
  navTrigger?.setAttribute('aria-expanded', 'false');
  syncNavTrigger();
});

window.addEventListener('scroll', mark, { passive: true });
mark();

// --- CONTACT FORM ---
const form = document.querySelector('form.box');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id)?.value ?? '';
    const st = document.getElementById('st');
    window.location.href =
      'mailto:kykaikylo11@gmail.com?subject=' +
      encodeURIComponent('Project idea from ' + v('n')) +
      '&body=' +
      encodeURIComponent(v('m') + '\n\n' + v('n') + ' (' + v('g') + ')');

    if (st) {
      st.textContent = 'Opening your email app. If nothing opens, email kykaikylo11@gmail.com.';
    }
  });
}

// --- PROJECT MODAL ---
const projects = {
  Ecotures: {
    title: 'ECOtures',
    desc: 'ECOtures is a 2D Pixel Art game developed by the Team Quantum Pixels in Godot Game Engine. This game features player-versus-AI gameplay and intelligent computer-controlled opponents. This is developed for the DOST-RSTW that took place in Valenzuela City Amphitheater last August 2026.',
    note: 'Ranked 5th out of 10 finalist',
    tags: ['Pixel Art', 'Godot', 'Game Dev']
  },
  Kalye: {
    title: 'Kalye: Traditional Filipino Street Games',
    desc: 'Kalye: Traditional Filipino Street Games is a 3D multiplayer game developed in Unity, featuring interactive environments and real-time multiplayer gameplay featuring traditional Filipino Street Games. It is developed as an entry for the DOST National Science, Technology, and Innovation Week.',
    note: '',
    tags: ['3D', 'Game Dev', '3D Props']
  },
  'PLV Online Archive': {
    title: 'PLV ONLINE ARCHIVE',
    desc: 'PLV Online Archive is a Python-based system developed for the Pamantasan ng Lungsod ng Valenzuela CEIT Library.',
    note: '',
    tags: ['Python', 'UI/UX', 'System Design']
  }
};

const d = document.querySelector('dialog');
const dImg = document.getElementById('d-img');
const dTitle = document.getElementById('d-title');
const dDesc = document.getElementById('d-desc');
const dNote = document.getElementById('d-note');
const dTags = document.getElementById('d-tags');

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.dataset.t;
    const info = projects[key] || { title: key, desc: '', note: '', tags: [] };
    const img = card.querySelector('img');

    if (dImg && img) {
      dImg.src = img.currentSrc || img.src;
      dImg.alt = info.title;
    }
    if (dTitle) dTitle.textContent = info.title;
    if (dDesc) dDesc.textContent = info.desc;
    if (dNote) {
      dNote.textContent = info.note;
      dNote.style.display = info.note ? 'block' : 'none';
    }
    if (dTags) {
      dTags.replaceChildren(
        ...(info.tags || []).map(tag => {
          const span = document.createElement('span');
          span.textContent = tag;
          return span;
        })
      );
    }

    if (!d) return;
    if (typeof d.showModal === 'function') {
      d.showModal();
    } else {
      d.setAttribute('open', '');
    }
  });
});

if (d) {
  d.addEventListener('click', e => {
    if (e.target !== d) return;
    if (typeof d.close === 'function') {
      d.close();
    } else {
      d.removeAttribute('open');
    }
  });
}

// --- SCROLL REVEAL ---
const revealTargets = document.querySelectorAll(
  '#works > *, #experience > *, #contact > *'
);

revealTargets.forEach((el, index) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(index % 5) * 0.07}s`;
});

const revealVisible = () => {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  revealTargets.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.95 && rect.bottom > 0) {
      el.classList.add('show');
    }
  });
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -20px 0px', threshold: 0 }
  );

  revealTargets.forEach(el => observer.observe(el));
}

window.addEventListener('scroll', revealVisible, { passive: true });
window.addEventListener('resize', revealVisible, { passive: true });
requestAnimationFrame(revealVisible);