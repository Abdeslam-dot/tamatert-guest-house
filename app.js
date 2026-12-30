(() => {
const WA = '212662091240';
const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const NB = '\u00a0';
let L = 'en';

/* Rooms: names, sizes and prices as published by the guesthouse, December 2026 */
const R = [
 {id:'imran', n:'Imran', c:'#EF9142', p:45, m:18, en:'Blue tablecloth, orange walls and the whole valley from the balcony.', fr:'Nappe bleue, murs orange et toute la vallée depuis le balcon.', f:['balcony','bath']},
 {id:'tamatert', n:'Tamatert', c:'#D98A9C', p:45, m:20, cap:3, en:'Pink walls, an arched window and room for three.', fr:'Murs roses, fenêtre en arc et place pour trois.', f:['b3']},
 {id:'toubkal', n:'Toubkal', c:'#CFA691', p:45, m:12, cap:4, en:'Four blue beds, and a window that looks towards the mountain it is named after.', fr:'Quatre lits bleus et une fenêtre tournée vers la montagne dont elle porte le nom.', f:['b4']},
 {id:'imane', n:'Imane', c:'#F0A65C', p:42, m:16, cap:2, en:'A balcony for two, with morning light on the rug.', fr:'Un balcon pour deux et la lumière du matin sur le tapis.', f:['balcony','bath']},
 {id:'outos', n:'Outos', c:'#E5B58A', p:42, m:20, cap:3, en:'For three, or a couple with children, with a glass door to the balcony.', fr:'Pour trois, ou un couple avec enfants, avec une porte vitrée sur le balcon.', f:['balcony','bath']},
 {id:'taferkka', n:'Taferkka', c:'#A3BCC0', p:30, one:25, m:8, cap:2, en:'Small and quiet, with pale blue walls and a red bed.', fr:'Petite et calme, murs bleu pâle et lit rouge.', f:['bd']},
 {id:'assawal', n:'Assawal', c:'#9DBB9B', p:30, one:25, m:8, cap:2, nopic:1, en:'A small room for one or two, facing Assawal.', fr:'Une petite chambre pour une ou deux personnes, face à Assawal.', f:[]},
 {id:'ilyas', n:'Ilyas', c:'#E3AFA4', p:30, cap:2, en:'Two single beds, a carved lantern and a red kilim.', fr:'Deux lits simples, une lanterne ciselée et un kilim rouge.', f:['b2']},
 {id:'targa', n:'Targa', c:'#F3C08E', p:15, whole:45, m:15, cap:3, en:'A small dorm with striped blankets and its own bathroom.', fr:'Un petit dortoir aux couvertures rayées, avec sa salle de bain.', f:['b3k','bath']},
 {id:'aitsouka', n:'Aït Souka', c:'#E58A9B', p:15, whole:75, m:25, cap:5, en:'The big dorm for a group of walkers, with its own shower room.', fr:'Le grand dortoir pour un groupe de marcheurs, avec sa salle d’eau.', f:['b5','bath']}
];
const T = {
 en:{balcony:'Balcony',bath:'Private bathroom',b2:'Two single beds',b3:'Three beds',b3k:'Three beds, one of them a bunk',b4:'Four beds',b5:'Five single beds',bd:'Double bed',
  night:'a night, breakfast included',one:p=>`a night, or ${p}${NB}€ for one person`,pp:w=>`per person, or ${w}${NB}€ for the whole room`,
  any:'Not sure yet',room:n=>n+' room',photo:'Photo of this room to come',
  pick:'Choose your dates to see the total.',bad:'The leaving date must be after the arrival date.',cap:(n,c)=>`${n} sleeps ${c}. Choose another room, or ask Mohamed for two.`,
  sum:(n,t)=>`${n} night${n>1?'s':''}, about ${t}${NB}€ with breakfast. Local tax may be added.`,sumx:n=>`${n} night${n>1?'s':''}. Mohamed will suggest a room and a price.`,need:'Add both dates first, then open WhatsApp.',
  msg:(a,b,g,r,x)=>`Hello Mohamed, I would like to stay at Tamatert Guest House.\nArrive: ${a}\nLeave: ${b}\nGuests: ${g}\nRoom: ${r}${x}`,w:'I would also like to plan a walk with a guide.',t:'I need a transfer from Marrakech.',loc:'en-GB'},
 fr:{balcony:'Balcon',bath:'Salle de bain privée',b2:'Deux lits simples',b3:'Trois lits',b3k:'Trois lits, dont un superposé',b4:'Quatre lits',b5:'Cinq lits simples',bd:'Lit double',
  night:'la nuit, petit-déjeuner compris',one:p=>`la nuit, ou ${p}${NB}€ pour une personne`,pp:w=>`par personne, ou ${w}${NB}€ le dortoir entier`,
  any:'Je ne sais pas encore',room:n=>'Chambre '+n,photo:'Photo de cette chambre à venir',
  pick:'Choisissez vos dates pour voir le total.',bad:'La date de départ doit être après la date d’arrivée.',cap:(n,c)=>`${n} accueille ${c} personnes. Choisissez une autre chambre ou demandez-en deux à Mohamed.`,
  sum:(n,t)=>`${n} nuit${n>1?'s':''}, environ ${t}${NB}€ avec petit-déjeuner. Taxe locale éventuelle en plus.`,sumx:n=>`${n} nuit${n>1?'s':''}. Mohamed vous proposera une chambre et un prix.`,need:'Indiquez d’abord vos deux dates, puis ouvrez WhatsApp.',
  msg:(a,b,g,r,x)=>`Bonjour Mohamed, je voudrais séjourner à Tamatert Guest House.\nArrivée : ${a}\nDépart : ${b}\nPersonnes : ${g}\nChambre : ${r}${x}`,w:'Je voudrais aussi organiser une randonnée avec un guide.',t:'J’ai besoin d’un transfert depuis Marrakech.',loc:'fr-FR'}
};

/* ---------- Hero: the wall, the window, the shutters ---------- */
const hero = $('hero'), room = $('room'), win = $('win'), view = $('view'), title = $('title');
let G = {}, W = 0, H = 0;
function build() {
  W = hero.clientWidth; H = hero.firstElementChild.clientHeight;
  const phone = W <= 820;
  let w, cx, top, h;
  if (phone) {
    const under = title.offsetTop + title.offsetHeight + 22;
    h = Math.max(190, Math.min(H - under - 26, W * .62 * 1.65)); w = h / 1.65; cx = W / 2; top = H - h - 26;
  } else { w = Math.min(W * .235, H * .46); h = w * 1.65; cx = W * .71; top = (H - h) / 2 + 16; }
  const x = cx - w / 2, r = w / 2, e = 2;
  Object.assign(win.style, {left: x + 'px', top: top + 'px', width: w + 'px', height: h + 'px'});
  $('wall').setAttribute('viewBox', `0 0 ${W} ${H}`);
  $('wallpath').setAttribute('d', `M-4-4H${W+4}V${H+4}H-4zM${x+e} ${top+h-e}V${top+r}A${r-e} ${r-e} 0 0 1 ${x+w-e} ${top+r}V${top+h-e}z`);
  const cy = top + h * .62;
  room.style.transformOrigin = `${cx}px ${cy}px`;
  const k = Math.max(w / W, h / H) * (phone ? 1.4 : 1.5);
  // the glass panes sit either side of the mullion, so zoom until the frame has left the screen
  const need = 1.1 * Math.max(cx, W - cx) / (w * .40), needV = 1.1 * Math.max(cy, H - cy) / (h * .26);
  G = {cx, cy: top + h * (phone ? .66 : .7), k, S: Math.max(need, needV)};
  frame();
}
function frame() {
  const p = calm ? 0 : clamp(-hero.getBoundingClientRect().top / (hero.offsetHeight - H));
  const z = clamp(p / .72), e = z * z * (3 - 2 * z);
  const S = Math.exp(e * Math.log(G.S));
  room.style.transform = `scale(${S})`;
  room.style.opacity = 1 - clamp((z - .62) / .3);
  room.style.visibility = z >= .95 ? 'hidden' : '';
  // the view grows a little faster than the window, so its edges never show
  const s = Math.min(1, G.k * S ** 1.7), f = (1 - s) / (1 - G.k);
  view.style.transform = `translate(${f * (G.cx - W * G.k / 2)}px,${f * (G.cy - H * G.k / 2)}px) scale(${s})`;
  title.style.opacity = 1 - clamp(z / .3);
  title.style.visibility = z > .3 ? 'hidden' : '';
  hero.style.setProperty('--late', clamp((z - .85) / .15));

  $('bar').classList.toggle('on', p > .2 || scrollY > H);
  $('wa').classList.toggle('on', (p > .9 || calm && scrollY > H) && $('book').getBoundingClientRect().top > innerHeight * .7);

  if (!calm) {
    const walks = $('walks'), track = $('track'), b = walks.getBoundingClientRect();
    const q = clamp(-b.top / (b.height - innerHeight));
    track.style.transform = `translate3d(${-q * (track.offsetWidth - W)}px,0,0)`;
    const rb = $('road').getBoundingClientRect();
    $('road').style.setProperty('--left', 1 - clamp((innerHeight * .92 - rb.top) / (innerHeight * .62)));
  } else $('road').style.setProperty('--left', 0);
}
let tick = 0;
addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; frame(); }); }, {passive: true});
let lastW = 0;
addEventListener('resize', () => { if (innerWidth !== lastW || innerWidth > 820) { lastW = innerWidth; build(); } });
lastW = innerWidth;

/* ---------- Rooms ---------- */
const names = $('names'), paint = $('paint'), sec = $('rooms');
let cur = 0;
R.forEach((r, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.role = 'tab'; b.id = 'tab-' + r.id; b.textContent = r.n;
  b.setAttribute('aria-controls', 'card');
  b.onclick = () => pick(i);
  names.append(b);
});
names.onkeydown = e => {
  const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!d) return;
  e.preventDefault(); pick((cur + d + R.length) % R.length); names.children[cur].focus();
};
function pick(i, first) {
  cur = i; const r = R[i], t = T[L];
  [...names.children].forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
  const b = names.children[i];
  if (!first) names.scrollTo({left: b.offsetLeft - names.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth'});
  $('pic').innerHTML = r.nopic ? `<div class="shut">${t.photo}</div>` : `<img src="img/${r.id}.jpg" alt="${t.room(r.n)}">`;
  $('card').setAttribute('aria-labelledby', 'tab-' + r.id);
  $('rname').textContent = r.n; $('rdesc').textContent = r[L];
  $('rfacts').innerHTML = [r.m && `${r.m} m²`, ...r.f.map(k => t[k])].filter(Boolean).map(x => `<li>${x}</li>`).join('');
  $('rprice').textContent = r.p + NB + '€';
  $('rper').textContent = r.whole ? t.pp(r.whole) : r.one ? t.one(r.one) : t.night;
  if (first) { sec.style.setProperty('--wall', r.c); return; }
  sec.style.setProperty('--wall', getComputedStyle(paint).backgroundColor === 'rgba(0, 0, 0, 0)' ? r.c : (paint.dataset.c || R[0].c));
  paint.classList.remove('go'); paint.style.setProperty('--next', r.c); paint.dataset.c = r.c;
  void paint.offsetWidth; paint.classList.add('go');
}
$('rbook').onclick = () => { $('rsel').value = R[cur].id; total(); $('book').scrollIntoView(); };

/* ---------- Booking ---------- */
const din = $('din'), dout = $('dout'), pax = $('pax'), rsel = $('rsel'), sum = $('sum');
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
din.min = dout.min = iso(new Date());
din.onchange = () => { if (din.value) { const d = new Date(din.value + 'T12:00'); d.setDate(d.getDate() + 1); dout.min = iso(d); if (!dout.value || dout.value <= din.value) dout.value = iso(d); } total(); };
[dout, pax, rsel].forEach(e => e.oninput = total);
const nights = () => Math.round((Date.parse(dout.value) - Date.parse(din.value)) / 864e5);
function total() {
  const t = T[L], n = nights(), g = clamp(parseInt(pax.value) || 1, 1, 25), r = R.find(x => x.id === rsel.value);
  let s, bad = false;
  if (!din.value || !dout.value) s = t.pick;
  else if (n < 1) { s = t.bad; bad = true; }
  else if (r && r.cap && g > r.cap) { s = t.cap(r.n, r.cap); bad = true; }
  else if (!r || r.id === 'imran' && g > 2) s = t.sumx(n);
  else s = t.sum(n, n * (r.whole ? Math.min(r.p * g, r.whole) : r.one && g === 1 ? r.one : r.p));
  sum.textContent = s; sum.classList.toggle('bad', bad);
  return !bad && !!din.value && !!dout.value;
}
$('form').onsubmit = e => {
  e.preventDefault(); const t = T[L];
  if (!din.value || !dout.value) { sum.textContent = t.need; sum.classList.add('bad'); (din.value ? dout : din).focus(); return; }
  if (!total()) return;
  const d = v => new Date(v + 'T12:00').toLocaleDateString(t.loc, {day: 'numeric', month: 'long', year: 'numeric'});
  const x = ($('xw').checked ? '\n' + t.w : '') + ($('xt').checked ? '\n' + t.t : '');
  const r = R.find(q => q.id === rsel.value);
  open(`https://wa.me/${WA}?text=` + encodeURIComponent(t.msg(d(din.value), d(dout.value), clamp(parseInt(pax.value) || 1, 1, 25), r ? r.n : t.any, x)), '_blank', 'noopener');
};

/* ---------- Language ---------- */
all('[data-fr]').forEach(e => e.dataset.en = e.textContent);
function speak(l) {
  L = l; document.documentElement.lang = l;
  all('[data-fr]').forEach(e => e.textContent = e.dataset[l]);
  $('lang').textContent = l === 'en' ? 'FR' : 'EN';
  $('lang').setAttribute('aria-label', l === 'en' ? 'Lire en français' : 'Read in English');
  const keep = rsel.value;
  rsel.innerHTML = `<option value="">${T[l].any}</option>` + R.map(r => `<option value="${r.id}">${r.n}, ${r.p} €${r.whole ? (l === 'fr' ? ' / pers.' : ' each') : ''}</option>`).join('');
  rsel.value = keep;
  $('wa').href = `https://wa.me/${WA}?text=` + encodeURIComponent(l === 'fr' ? 'Bonjour Mohamed, ' : 'Hello Mohamed, ');
  pick(cur, true); total(); build();
  try { localStorage.setItem('tgh-lang', l); } catch {}
}
$('lang').onclick = () => speak(L === 'en' ? 'fr' : 'en');
let saved; try { saved = localStorage.getItem('tgh-lang'); } catch {}
speak(saved || ((navigator.language || '').startsWith('fr') ? 'fr' : 'en'));
document.fonts && document.fonts.ready.then(build);
const openUp = () => requestAnimationFrame(() => win.classList.add('open'));
view.complete ? openUp() : (view.onload = openUp, setTimeout(openUp, 2500));
})();
