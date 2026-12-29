const $ = s => document.querySelector(s);

// Sitaray aur phool ki pattiyan
function scatter(cls, count, setup) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = cls;
    el.style.left = Math.random() * 100 + '%';
    setup(el.style);
    $('#sky').appendChild(el);
  }
}
scatter('star', 70, s => { s.top = Math.random() * 100 + '%'; s.animationDelay = Math.random() * 3 + 's'; });
scatter('petal', 18, s => { s.animationDuration = 7 + Math.random() * 8 + 's'; s.animationDelay = Math.random() * 10 + 's'; });

// Har line ek ke baad ek zahir ho
document.querySelectorAll('.reveal').forEach((el, i) => el.style.setProperty('--i', i));

$('#cover').addEventListener('click', () => {
  $('#cover').classList.add('open');
  setTimeout(celebrate, 700);
  setTimeout(() => { $('#cover').hidden = true; $('#card').hidden = false; scrollTo(0, 0); }, 1400);
}, { once: true });

// Countdown (Pakistan time)
const start = new Date('2027-01-01T07:00:00+05:00');
const end = new Date('2027-01-01T15:00:00+05:00');
function tick() {
  const now = new Date(), box = $('#countdown');
  if (now >= end) { box.textContent = 'Shirkat ka shukriya. Allah qabool farmaye.'; return; }
  if (now >= start) { box.textContent = 'Niyaz jari hai, tashreef laiye!'; return; }
  const t = Math.floor((start - now) / 1000);
  const parts = [[Math.floor(t / 86400), 'Din'], [Math.floor(t / 3600) % 24, 'Ghante'],
                 [Math.floor(t / 60) % 60, 'Minute'], [t % 60, 'Second']];
  box.innerHTML = parts.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('');
}
tick();
setInterval(tick, 1000);

// Card khulte hi phool aur sitaron ki barsaat
function celebrate() {
  const icons = ['🌸', '🌹', '✨', '⭐', '🌺'];
  for (let i = 0; i < 60; i++) {
    const el = document.createElement('span');
    el.className = 'spark';
    el.textContent = icons[i % icons.length];
    const angle = Math.random() * Math.PI * 2, far = 100 + Math.random() * 350;
    el.style.setProperty('--x', Math.cos(angle) * far + 'px');
    el.style.setProperty('--y', Math.sin(angle) * far + 'px');
    el.style.fontSize = 12 + Math.random() * 18 + 'px';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1900);
  }
}
