// Cleaned and working script (consolidated from script-fixed.js)
const baseRoles10 = [
  "God Father",
  "Joker",
  "Doctor",
  "Detective",
  "Body Guard",
  "Navy Seal",
  "Undercover",
  "Mozak",
  "Civilian",
  "Civilian"
];

const orangeRoles = ["god father", "khabarchin", "mozak", "joker"];

let roles = [...baseRoles10];
let shuffledRoles = [];
let currentPlayer = 0;

function shuffleRoles(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getRoles(count) {
  return Number(count) === 12 ? [...baseRoles10, 'Mason', 'Khabarchin'] : [...baseRoles10];
}

function applyRoleColorClass(card, role) {
  if (!card) return;
  card.classList.remove('role-orange', 'role-purple');
  if (!role) return;
  if (orangeRoles.includes(role.toLowerCase())) card.classList.add('role-orange');
  else card.classList.add('role-purple');
}

function drawRole() {
  const card = document.getElementById('card');
  const roleEl = document.getElementById('role');
  const drawBtn = document.getElementById('drawBtn');
  if (!card || !roleEl || !drawBtn) return;

  if (currentPlayer >= shuffledRoles.length) {
    roleEl.innerText = 'All roles assigned!';
    drawBtn.disabled = true;
    card.classList.remove('role-orange', 'role-purple');
    if (!card.classList.contains('is-flipped')) card.classList.add('is-flipped');
    return;
  }

  const nextRole = shuffledRoles[currentPlayer++];
  if (card.classList.contains('is-flipped')) {
    card.classList.remove('is-flipped');
    setTimeout(() => {
      roleEl.innerText = nextRole;
      applyRoleColorClass(card, nextRole);
      card.classList.add('is-flipped');
    }, 300);
  } else {
    roleEl.innerText = nextRole;
    applyRoleColorClass(card, nextRole);
    card.classList.add('is-flipped');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const playerCountEl = document.getElementById('playerCount');
  const initial = playerCountEl ? Number(playerCountEl.value) : 10;
  roles = getRoles(initial);
  shuffledRoles = shuffleRoles(roles);
  currentPlayer = 0;

  if (playerCountEl) {
    playerCountEl.addEventListener('change', (e) => {
      roles = getRoles(Number(e.target.value));
      shuffledRoles = shuffleRoles(roles);
      currentPlayer = 0;
      const roleEl = document.getElementById('role');
      const card = document.getElementById('card');
      if (roleEl) roleEl.innerText = 'Hidden';
      if (card) card.classList.remove('is-flipped', 'role-orange', 'role-purple');
      const drawBtn = document.getElementById('drawBtn');
      if (drawBtn) drawBtn.disabled = false;
    });
  }

  const drawBtn = document.getElementById('drawBtn');
  if (drawBtn) drawBtn.addEventListener('click', drawRole);

  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) resetBtn.addEventListener('click', () => {
    shuffledRoles = shuffleRoles(roles);
    currentPlayer = 0;
    const roleEl = document.getElementById('role');
    const card = document.getElementById('card');
    if (roleEl) roleEl.innerText = 'Hidden';
    if (card) card.classList.remove('is-flipped', 'role-orange', 'role-purple');
    if (drawBtn) drawBtn.disabled = false;
  });

  const card = document.getElementById('card');
  if (card) card.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    card.classList.toggle('is-flipped');
  });
});

