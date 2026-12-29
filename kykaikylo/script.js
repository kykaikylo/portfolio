const nav = document.querySelector('nav'),
  L = [...nav.children],
  S = [...document.querySelectorAll('section')];
let t, cur = 'about';

function mark() {
  let id = 'about';
  S.forEach(s => {
    if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id;
  });
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) id = 'contact';
  cur = id;
  paint();
}

function paint() {
  const idle = nav.classList.contains('idle');
  L.forEach(a => {
    const x = a.dataset.s === 'experience';
    if (x) a.hidden = !(idle && cur === 'experience');
    a.classList.toggle('on', a.dataset.s === (cur === 'experience' && !idle ? 'about' : cur));
  });
}

function wake() {
  nav.classList.remove('idle');
  paint();
  clearTimeout(t);
  t = setTimeout(() => {
    if (nav.matches(':hover') || nav.querySelector(':focus-visible')) return wake();
    nav.classList.add('idle');
    paint();
  }, 2500);
}

['mousemove', 'touchstart', 'keydown', 'focusin'].forEach(e => addEventListener(e, wake, { passive: true }));
addEventListener('scroll', () => { mark(); wake(); }, { passive: true });
mark();
wake();

document.querySelector('form.box').onsubmit = e => {
  e.preventDefault();
  const v = i => document.getElementById(i).value;
  location.href = 'mailto:kykaikylo11@gmail.com?subject=' + encodeURIComponent('Project idea from ' + v('n')) + '&body=' + encodeURIComponent(v('m') + '\n\n' + v('n') + ' (' + v('g') + ')');
  document.getElementById('st').textContent = 'Opening your email app. If nothing opens, email kykaikylo11@gmail.com.';
};

const projects = {
  "Ecotures": {
    title: "ECOtures",
    desc: "ECOtures is a 2D Pixel Art game developed by the Team Quantum Pixels in Godot Game Engine. This game features player-versus-AI gameplay and intelligent computer-controlled opponents. This is developed for the DOST-RSTW that took place in Valenzuela City Amphitheater last August 2026.",
    note: "Ranked 5th out of 10 finalist"
  },
  "Kalye": {
    title: "Kalye: Traditional Filipino Street Games",
    desc: "Kalye: Traditional Filipino Street Games is a 3D multiplayer game developed in Unity, featuring interactive environments and real-time multiplayer gameplay featuring traditional Filipino Street Games. It is developed as an entry for the DOST National Science, Technology, and Innovation Week.",
    note: ""
  },
  "PLV Online Archive": {
    title: "PLV ONLINE ARCHIVE",
    desc: "PLV Online Archive is a Python-based system developed for the Pamantasan ng Lungsod ng Valenzuela CEIT Library.",
    note: ""
  }
};

const d = document.querySelector('dialog');
const dImg = document.getElementById('d-img');
const dTitle = document.getElementById('d-title');
const dDesc = document.getElementById('d-desc');
const dNote = document.getElementById('d-note');

document.querySelectorAll('.card').forEach(b => {
  b.onclick = () => {
    const key = b.dataset.t;
    const info = projects[key] || { title: key, desc: "", note: "" };

    dImg.src = b.querySelector('img').src;
    dImg.alt = info.title;
    dTitle.textContent = info.title;
    dDesc.textContent = info.desc;
    dNote.textContent = info.note;
    dNote.style.display = info.note ? 'block' : 'none';

    d.showModal();
  };
});

// Close when clicking the dark backdrop outside the dialog
d.addEventListener('click', e => {
  if (e.target === d) d.close();
});