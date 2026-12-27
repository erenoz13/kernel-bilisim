{
const WA = "905377931386"; // başında 90, boşluksuz
const $ = id => document.getElementById(id);
$('yil').textContent = new Date().getFullYear();

const nav = $('nav'), menu = $('menu');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Kapat' : 'Menü'; };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = () => setMenu(false);
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const calm = matchMedia('(prefers-reduced-motion:reduce)'), clamp = n => Math.max(0, Math.min(1, n));

// 81 il, plaka sırasıyla
const ILLER = 'Adana,Adıyaman,Afyonkarahisar,Ağrı,Amasya,Ankara,Antalya,Artvin,Aydın,Balıkesir,Bilecik,Bingöl,Bitlis,Bolu,Burdur,Bursa,Çanakkale,Çankırı,Çorum,Denizli,Diyarbakır,Edirne,Elazığ,Erzincan,Erzurum,Eskişehir,Gaziantep,Giresun,Gümüşhane,Hakkâri,Hatay,Isparta,Mersin,İstanbul,İzmir,Kars,Kastamonu,Kayseri,Kırklareli,Kırşehir,Kocaeli,Konya,Kütahya,Malatya,Manisa,Kahramanmaraş,Mardin,Muğla,Muş,Nevşehir,Niğde,Ordu,Rize,Sakarya,Samsun,Siirt,Sinop,Sivas,Tekirdağ,Tokat,Trabzon,Tunceli,Şanlıurfa,Uşak,Van,Yozgat,Zonguldak,Aksaray,Bayburt,Karaman,Kırıkkale,Batman,Şırnak,Bartın,Ardahan,Iğdır,Yalova,Karabük,Kilis,Osmaniye,Düzce'.split(',');
console.assert(ILLER.length === 81, 'il sayısı 81 olmalı');
const secenek = [...ILLER].sort((a, b) => a.localeCompare(b, 'tr')).map(n => `<option>${n}</option>`).join('');
$('il').insertAdjacentHTML('beforeend', secenek); $('ilsec').insertAdjacentHTML('beforeend', secenek);

// Nokta harita: satırlar "/", her parça "il x tekrar", 0 = boş. Sınırlar: turkey-map-react, MIT, (c) 2020 Erdi Gökçe
const DOTS = '0x9 39x3 0x108/0x6 22x3 39x3 0 39x2 0x105/0x5 22x4 39x6 0x105/0x6 22x2 39x7 0x32 37 0x8 57 0x63/0x7 22x2 39x7 0x29 37x8 57x5 0x62/0x6 22x2 39x6 0x27 74x3 37x9 57x5 0x62/0x6 22x2 39x5 59x3 34 0x24 74x3 37x11 57x4 0x4 55 0x39 75x2 0x15/0x4 22x4 59x2 0 39 59x3 34x3 0x20 67x2 74x3 0 78 37x9 57x6 55x4 0x32 8x2 0 8x3 0 75x3 0x14/0x5 22x3 59x7 34x5 0x17 67x4 74x2 78x3 37x8 57x6 55x4 0x32 8x7 0 75x3 0x13/0x4 22x2 0 59x7 34x9 0x12 67x5 0 78x3 0 37x9 57x3 55 57 0 55x4 0x30 53 8x7 0 75x5 0x12/0x4 22x3 59x5 0x2 59 0x3 34x2 0 34x5 41x3 54 0x5 67x5 78x5 37x8 19x3 57 55x2 0 55x6 0 55x3 0x23 53x3 0 8x5 0 75x5 36 0x11/0x3 22x3 59x5 0x10 34x2 41 0 41x3 54x4 0 81x2 67x4 78x6 37x7 19x4 55x14 0x21 53x4 0 8x6 75x5 36x3 0x10/0x3 22x4 17 59x2 0x11 34x2 41x6 54x3 0 81x5 14x3 78x4 18x2 37 18x2 37x2 0 19x5 0 55x10 0 52x4 0x7 28x2 61x3 0x4 53x5 8x4 0 25x2 75x4 36x5 0x9/0x7 59 0x17 41x3 54x3 0 81x4 0 14x4 78x2 18x6 37x3 19x5 5x3 0 55x3 5 55x3 52x8 28 0x2 28x3 61x8 53x4 0 8x4 25x4 75x2 36x5 0x10/0x5 17x2 0x14 77x3 41x4 54x4 81x3 14x7 0 18x8 19x6 5x9 60x2 52x8 28x7 61x8 53x3 25x2 8x3 25x5 36x7 0x9/0x3 17x2 0 17 0 17x2 0x2 10x2 0x5 77 16 0x3 16 0 54x6 14 0x2 14x6 0x2 18x8 19x6 5x9 60x3 0 52x5 28x6 29x3 61x2 0 61x3 53x2 0 25x3 0 25x6 36x6 0x11/17x2 0x3 17x6 0x2 10x2 16x2 0x5 16x4 0 54x4 0 14x9 6x4 18x7 19x8 5x5 0 60x5 52x5 0 28x4 29x8 61x2 0 25x12 36x6 0x10/0x4 17x6 10x4 16x11 11x2 0x2 54 14x9 0 6x5 18x6 0 19x8 5x2 0 5 0 60x8 52x2 58 28x4 0 29x6 69x4 25x11 36x8 0x10/0x4 17x6 0 10x4 16x10 11x5 14x3 6 0x2 14x2 0 6x7 18 6 18x4 19x8 5x2 60x11 0 58 0 58 28x5 0 29x4 69x4 25x10 0 36x9 0x9/0x2 17x8 10x5 16x9 11x6 14x2 6x16 0 71 0 19x8 5 60x12 0 58x4 28x4 29x6 69x5 25x10 0 36x5 0 76x3 0 76x2 0x5/0x3 17x8 10x4 16x10 11x4 26x3 6x16 0 71x2 19x7 66x2 60x8 58x3 0x2 58x5 0 28x2 29x5 69x6 25x12 36x2 0 4x2 76x7 0x4/0x2 17x4 0x2 17x2 10x5 0 16x6 0 16 11x4 26x8 6x12 71x3 19x7 66x5 60x4 58x13 24 0 29x4 69 24x3 25x13 4x6 76x7 0x4/0x2 17x3 10x12 0 16x4 0 43x2 11x2 0 26x9 0 6x9 71x5 19 66x10 0x4 58x11 24x6 29x3 24x4 0 25x11 4x13 0x4/0x7 10x11 16x3 43x3 0 11 26x11 0 6x8 71x5 66x12 58x15 24x13 25x12 4x12 0x5/0x6 10x14 43x7 0 26x10 6x9 71x4 40 66x12 58x14 24x14 0 25x11 4x12 0x4/0x5 10 0 35x2 45 0 10x8 43x9 26x10 6x8 71x4 40x3 66x11 58x14 24x11 62 24x2 0 25x10 4x10 0x7/0x6 35x4 45x3 10x5 0 43x9 26x11 6x8 71x2 0 40x4 66x10 58x14 24x7 62x5 0 12 25x2 0 25x7 0 49 4x4 65x3 4 65x2 0x6/0x6 35x4 45x3 10x4 43x11 26x10 6x9 0 40x6 0 66x8 58x15 24x4 62x7 0 12x5 49x2 0 25x4 49x2 0 4x3 65x6 0x6/0x6 35x4 45x4 0 45x3 43x10 0 26x3 0 3 26x5 6x9 40x7 50 66x7 58x15 24x3 62x7 12x8 49x3 25 0 49x4 4x3 65x7 0x5/0x7 35 45x10 0 43x8 3x7 0 26x2 6x6 42x2 6x3 40x7 50 66x5 38x2 58x15 24x2 0 62x7 12 23 12x6 49x9 4x2 65x2 0x2 65x3 0x6/0x6 35x2 45x11 43x8 3x9 42x2 6x5 42x3 0 6x2 0 40x4 0 50x2 66x3 0 38x3 0x3 38 0 58x7 0 44x3 24 62x7 23x2 12x6 0 49x8 0 13x2 0x3 65x5 0x4/0x2 35 0x2 35x3 45x11 43x2 64x4 43 3x10 42x10 0 6x2 68 0 40x3 50x3 0 66 38x10 58x3 0 44x6 0x2 62x4 0 62 0 23x2 12x5 0 49x6 13x5 0x2 65x6 0x5/0x3 35 0x2 35x2 45x10 0 64x6 0 3x10 42x9 0x2 6x3 68x2 0 50x4 38x12 58x4 44x7 23 0x3 62x2 0 23x4 12x5 49x5 0 13x2 0x5 65x7 0x4/0x3 35 0x3 35x2 0 45x8 64x6 3x11 42x10 0x3 6 68x3 50x4 0 38x11 58x5 44x6 0 23x10 12x5 21 0 49x4 13x2 0x6 65x6 0x5/0x2 35x9 45 0 45x5 64x6 3x12 42x10 0x3 68x3 0 50x4 38x11 58x4 0 44x6 23x6 0 23 0 23x2 12x2 0 12 21x3 49 0 13x4 0x7 65x6 0x4/0x3 35 0 35x9 45x3 64x6 20 0 3x6 0 3x2 42x12 0x3 68x4 50x4 38x11 58 0 46 0 44x6 23x12 12 21x6 72x2 13x7 65 0 65x8 0x4/0x5 35x11 45x2 0 64x2 20 64 20x2 3x6 32x2 0 42x12 68x2 0 68x4 0 50x3 38x11 46x4 44x8 23 0 23x6 21x8 0 72x2 0 13x6 65x11 0x3/0x7 35x7 0 45x2 20x8 3x4 32 0 32x2 0 42x11 68x8 0 50x2 38x8 1 38 0 46x6 0 44x9 0 21 23 21x10 72x3 0 13x6 65x10 0x4/0x8 35 9x2 0x2 9x4 20x8 3x3 32x2 0 32x4 42x11 68x7 51x4 38x7 1x2 38 46x7 0 44x8 21x14 72x2 56x5 13x3 65x9 0x4/0x7 9x10 20x6 3x3 0 32x3 0 32x4 42x11 68x5 0 51x6 38x5 1x2 0 46x8 44x2 0 2x2 0 44x2 2 0 21x12 72x2 56x7 13 65x10 0x4/0x7 9x10 20x6 3x3 32x8 0 42x12 68x4 51x8 38x3 1x4 46x8 44x3 2x6 63 0 21x11 72x2 0 56x9 65x6 30 65 0 30 0x2/0x7 9x10 20x7 0x2 15 32x6 0x2 42x16 0 51x6 0 38 0 1x4 46x8 0 44 2x7 63x3 0 21x9 72x4 56x8 73x4 30x7 0x2/0x7 9 0 48 9x6 0 20x5 0 15x5 0 32x5 0x2 42x17 51x6 38x2 1x5 46x7 2x7 0 2 0 63x5 21x5 0 21x2 72x5 56x3 73x7 30x7 0x2/0x7 9 48x7 0 20x5 0 15x7 32x4 42 0 42x18 51x4 0 1x6 0 46x7 2x6 0 2 0x3 63x4 0 21x5 47x3 72x3 47 0 73x9 30x9 0/0x9 48x7 0 20x5 0 15x7 32x4 42x13 70x2 42x4 51x3 1x8 80 46x8 2x5 0x3 63x7 21x2 0 47x10 73x9 0 30x4 0 30x4/0x9 48x7 20x5 0 15x8 32x2 0 42x11 70x5 42x3 51x4 1x7 80x2 46x8 27x2 0 2x2 0x2 63x8 47x11 73x7 0x6 30 0x3 30x2 0x2/0x7 48x11 20x3 0 15x3 7x2 0 15x2 7x6 0 42x6 0 70x6 42x3 51 0x2 1x7 80x2 46x8 27x3 63x13 47x10 73x4 0 73x2 0x10 30x2 0x2/0x14 48x4 20x2 0 15x2 7x13 0 42x5 70x8 42x3 33x3 1x6 80x5 46 0 46x2 27x4 63x14 47x10 0x21/0x12 48x7 20 0 15x2 0 7x13 0 42x4 70x9 0 33x5 1x7 80x3 0 27x7 63x15 47x3 0x27/0x9 48x4 0 48x5 0 15 48x2 7x15 42x4 70x7 0 33x7 1x6 0 80x2 27x9 63x15 47 0x29/0x12 48 0x3 48x7 7x6 0x3 7x8 42x3 70x3 33x12 1x5 0 31 0x2 27x2 79 27x6 0 63x13 0x30/0x18 48x4 7x6 0x6 7x6 42 70x2 33 0 33x12 0 1x4 0x2 31x3 0 79x3 27x5 0x4 63x8 0x32/0x19 48x2 0 7x6 0x8 7x5 70x3 33x10 0x3 1x4 0x4 31x2 0x3 79x3 0x11 63 0x35/0x18 48x2 7x7 0x10 7x3 70x4 0 33x7 0x6 1x3 0x3 31x3 0x53/0x20 7x8 0x10 7x3 70x3 0 33x7 0x12 31x3 0x53/0x20 7x5 0x13 7x2 0 33x10 0x11 31x5 0x53/0x39 7x2 33x8 0 33 0x11 31x6 0x52/0x40 7 33x6 0x15 31x4 0x54/0x42 33 0x20 31x3 0x54/0x63 31x2 0x55/0x64 31 0x55'.split('/').flatMap((r, y) => { let x = 0; return r.split(' ').flatMap(t => { const [il, n = 1] = t.split('x').map(Number), a = []; for (let i = 0; i < n; i++, x++) if (il) a.push({ il, x: x + (y % 2 ? .5 : 0) + .5, y: (y + .5) * .866 }); return a; }); });
const orta = {}; DOTS.forEach(d => { const o = orta[d.il] ??= [0, 0, 0]; o[0] += d.x; o[1] += d.y; o[2]++; });
for (const k in orta) orta[k] = [orta[k][0] / orta[k][2], orta[k][1] / orta[k][2]];
const hc = $('harita'), hx = hc.getContext('2d'); let hs = 1, ustte = 0, secIl = 0, dalga = null, yollar = [], sonYol = 0, hOn = false;
const taban = document.createElement('canvas'), tx = taban.getContext('2d'); let anahtar = '';
const nokta = (c, renk, liste) => { c.fillStyle = renk; c.beginPath(); liste.forEach(([d, z]) => { c.moveTo((d.x + z) * hs, d.y * hs); c.arc(d.x * hs, d.y * hs, z * hs, 0, 7); }); c.fill(); };
const boya = now => {
  const yeni = [hc.width, secIl, ustte].join();
  if (yeni !== anahtar) { // sabit noktalar yalnızca seçim ya da boyut değişince çizilir
    anahtar = yeni; taban.width = hc.width; taban.height = hc.height;
    const sec = f => DOTS.filter(f).map(d => [d, d.il === secIl ? .44 : .34]);
    nokta(tx, '#3f58c4', sec(d => d.il % 2 && d.il !== secIl && d.il !== ustte)); nokta(tx, '#5570e0', sec(d => !(d.il % 2) && d.il !== secIl && d.il !== ustte));
    nokta(tx, '#a9dcff', sec(d => d.il === ustte && d.il !== secIl)); nokta(tx, '#ff5a1f', sec(d => d.il === secIl));
  }
  hx.clearRect(0, 0, hc.width, hc.height); hx.drawImage(taban, 0, 0);
  if (dalga) {
    const [ox, oy] = orta[dalga.il], r = Math.max(0, now - dalga.t) / 1000 * 62, l = [];
    DOTS.forEach(d => { const f = Math.abs(Math.hypot(d.x - ox, d.y - oy) - r); if (f < 5 && d.il !== secIl) l.push([d, .34 + (5 - f) * .045]); });
    nokta(hx, '#a9dcff', l); if (r > 130) dalga = null;
  }
  yollar = yollar.filter(y => now - y.t < 2200);
  yollar.forEach(y => { // Mersin ve İstanbul'dan illere giden yaylar
    const [a, b] = [orta[y.a], orta[y.b]], p = (now - y.t) / 2200, bas = Math.min(1, p * 1.6), kuy = Math.max(0, p * 1.6 - .6), h = Math.hypot(b[0] - a[0], b[1] - a[1]) * .35;
    const nok = t => [(a[0] + (b[0] - a[0]) * t) * hs, (a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * h) * hs];
    hx.strokeStyle = '#ffffff'; hx.lineWidth = hs * .22; hx.beginPath(); for (let i = 0; i <= 24; i++) hx.lineTo(...nok(kuy + (bas - kuy) * i / 24)); hx.stroke();
    hx.fillStyle = '#ff5a1f'; hx.beginPath(); hx.arc(...nok(bas), hs * .75, 0, 7); hx.fill();
  });
};
const hBoy = () => { const w = hc.clientWidth, k = Math.min(devicePixelRatio, 2); hc.width = w * k; hc.height = w * k * 61 * .866 / 120.5; hs = hc.width / 120.5; boya(0); };
const hRO = new ResizeObserver(hBoy); hRO.observe(hc);
const hKare = now => {
  if (hOn) { if (now - sonYol > 620) { sonYol = now; const a = Math.random() < .5 ? 33 : 34, b = 1 + Math.floor(Math.random() * 81); if (a !== b) yollar.push({ a, b, t: now }); } boya(now); requestAnimationFrame(hKare); }
};
const hIO = new IntersectionObserver(e => { const v = e[0].isIntersecting && !calm.matches; if (v && !hOn) { hOn = true; dalga = { il: secIl || 33, t: performance.now() }; requestAnimationFrame(hKare); } hOn = v; }, { threshold: .2 }); hIO.observe(hc);
const bul = e => { const q = hc.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * 120.5, y = (e.clientY - q.top) / q.width * 120.5; let en = 9, il = 0; DOTS.forEach(d => { const m = (d.x - x) ** 2 + (d.y - y) ** 2; if (m < en) { en = m; il = d.il; } }); return il; };
const yaz = () => { const n = ustte || secIl; $('secili').textContent = n ? `${String(n).padStart(2, '0')} ${ILLER[n - 1]}` : 'Siz neredesiniz?'; };
const setIl = n => { secIl = ILLER.indexOf(n) + 1; $('il').value = $('ilsec').value = n; ustte = 0; yaz(); if (secIl && hOn) dalga = { il: secIl, t: performance.now() }; if (!hOn) boya(0); };
hc.onpointermove = e => { if (e.pointerType !== 'mouse') return; const n = bul(e); if (n !== ustte) { ustte = n; yaz(); if (!hOn) boya(0); } };
hc.onpointerleave = () => { ustte = 0; yaz(); if (!hOn) boya(0); };
hc.onclick = e => { const n = bul(e); if (n) setIl(ILLER[n - 1]); };
$('il').onchange = $('ilsec').onchange = e => setIl(e.target.value);

// Hizmet satırları: biri açılınca diğerleri kapanır
const ops = [...$('ops').children], ac = n => ops.forEach((o, i) => { const a = i === n && !(o.classList.contains('ac') && n === i && o.dataset.t); o.classList.toggle('ac', a); o.querySelector('button').setAttribute('aria-expanded', a); o.dataset.t = '1'; });
if (document.documentElement.classList.contains('js')) ac(0);
else ops.forEach(o => o.classList.add('ac'));
ops.forEach((o, i) => {
  o.querySelector('button').onclick = () => { if (document.documentElement.classList.contains('js')) { ac(i); setTimeout(() => { const y = o.getBoundingClientRect().top; if (y < 68 || y > innerHeight * .8) scrollTo({ top: scrollY + y - 68, behavior: 'smooth' }); }, 580); } else { const a = o.classList.toggle('ac'); o.querySelector('.kat').hidden = !a; o.querySelector('button').setAttribute('aria-expanded', a); } };
  o.querySelector('a').onclick = e => { $('hizmet').value = e.currentTarget.dataset.h; };
});

// Başlıklar ve kaydırma sahneleri
document.querySelectorAll('.split').forEach(h => {
  h.innerHTML = h.textContent.split(' ').map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`).join(' ');
});
if (document.documentElement.classList.contains('js')) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('go'); } }), { threshold: .25 });
  document.querySelectorAll('.split').forEach(e => io.observe(e));

  const gun = $('gun'), kart = [...$('kart').children], fiil = [...$('fiil').children], sahne = gun.firstElementChild;
  const DAK = kart.map(k => { const [s, d] = k.firstElementChild.textContent.split('.').map(Number); return s * 60 + d; });
  const GOK = [[255, 178, 130], [169, 220, 255], [120, 196, 255], [169, 220, 255], [255, 122, 69], [10, 18, 71]];
  let t = 0, son = performance.now(), en = 0, sabit = false;
  // karar yalnızca genişlik değişince verilir: telefonda adres çubuğu açılıp kapanınca düzen zıplamasın
  const duzen = () => {
    if (innerWidth === en) return;
    en = innerWidth; sabit = innerHeight >= (en <= 760 ? 620 : 540);
    document.documentElement.classList.toggle('gunlu', sabit);
    if (!sabit) { gun.style.removeProperty('--g'); sahne.style.color = ''; kart.forEach(k => k.removeAttribute('style')); }
  };
  addEventListener('resize', duzen); duzen();
  const kare = now => {
    const dt = Math.min(.05, (now - son) / 1000); son = now;
    const q = gun.getBoundingClientRect();
    if (sabit && q.top < innerHeight && q.bottom > 0) {
      const ham = clamp((68 - q.top) / (q.height - sahne.offsetHeight)) * 5.6 - .15, tam = Math.max(0, Math.min(4, Math.floor(ham))), kes = clamp((ham - tam - .3) / .6);
      const hedef = tam + kes * kes * (3 - 2 * kes);
      t += (hedef - t) * (1 - Math.exp(-dt * 10)); if (Math.abs(hedef - t) < .004) t = hedef;
      const i = Math.min(4, Math.floor(t)), f = t - i, dk = Math.round(DAK[i] + (DAK[i + 1] - DAK[i]) * f);
      $('saat').textContent = String(Math.floor(dk / 60)).padStart(2, '0') + '.' + String(dk % 60).padStart(2, '0');
      gun.style.setProperty('--g', `rgb(${GOK[i].map((c, n) => Math.round(c + (GOK[i + 1][n] - c) * f)).join()})`);
      sahne.style.color = t > 4.42 ? '#fff' : '';
      const p = t / 5, W = sahne.offsetWidth, H = sahne.offsetHeight, S = $('gok').offsetWidth;
      $('gok').style.transform = `translate(${(p * (W * .8 - S) + W * .1).toFixed(1)}px,${(H * .62 - Math.sin(Math.PI * (.12 + p * .76)) * H * .56).toFixed(1)}px)`;
      $('gok').style.opacity = .55;
      kart.forEach((k, n) => {
        const d = t - n;
        k.style.transform = d < 0 ? `translateY(${(Math.min(1, -d) * 130).toFixed(1)}%) rotate(${(Math.min(1, -d) * 5).toFixed(2)}deg)` : `translateY(${(-Math.min(d, 3) * 17).toFixed(1)}px) scale(${(1 - Math.min(d, 3) * .05).toFixed(3)})`;
        k.style.opacity = d < -.98 || d > 2.9 ? 0 : 1;
      });
    }
    fiil.forEach(l => { const r = l.getBoundingClientRect(); if (r.top < innerHeight + 200 && r.bottom > -200) l.style.setProperty('--q', clamp((innerHeight * .9 - r.top) / (innerHeight * .42)).toFixed(3)); });
    requestAnimationFrame(kare);
  };
  requestAnimationFrame(kare);
}

// Dağınıktan düzene: kartların asıl yeri düzenli ekran, kaydırma onları oraya taşır
if (document.documentElement.classList.contains('js')) {
  const desk = $('desk'), logo = $('logo'), slot = $('slot'), stage = $('stage'), li = [...$('cards').children];
  const TEL = [[.24, .03, -7], [.77, .04, 6], [.22, .26, 5], [.79, .27, -6], [.24, .8, 6], [.77, .81, -7]]; // dar ekran: logo ortada açık kalır
  const SPOT = [[.17, .13, -11], [.84, .15, 9], [.08, .5, 7], [.93, .52, -8], [.2, .88, 8], [.82, .87, -10]]; // x, y, açı
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
  let g, cur = 0, enter = 0, mx = 0, my = 0, on = true, last = performance.now();
  const measure = () => {
    const W = desk.offsetWidth, H = desk.offsetHeight, L = Math.min(330, W * (W < 560 ? .44 : .52), H * (innerWidth < 900 ? .34 : .56)), pos = e => { let x = 0, y = 0; for (let n = e; n !== desk; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return [x + e.offsetWidth / 2, y + e.offsetHeight / 2]; };
    desk.style.setProperty('--L', L + 'px');
    g = { W, H, L, home: li.map(pos), slot: pos(slot), k: slot.offsetWidth / L };
  };
  const target = () => {
    if (innerWidth >= 900 && innerHeight >= 640) return clamp((scrollY - stage.offsetTop) / ((stage.offsetHeight - innerHeight) * .8));
    const t = desk.getBoundingClientRect(); const bas = Math.min(innerHeight * .5, t.top + scrollY - 24); return clamp((bas - t.top) / Math.min(innerHeight * .36, bas - 90));
  };
  const frame = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (on) {
      enter = Math.min(1, enter + dt / 1.1); cur += (target() - cur) * (1 - Math.exp(-dt * 9));
      const out = 1 - (1 - enter) ** 4, m = ease(clamp(cur * 1.25)), cx = g.W / 2, cy = g.H / 2;
      desk.style.setProperty('--f', clamp(cur * 2.4 - 1.3).toFixed(3));
      li.forEach((e, i) => {
        const q = ease(clamp(cur * 1.45 - i * .08)), f = 1 - q, [sx, sy, a] = (g.W < 500 ? TEL : SPOT)[i], [hx, hy] = g.home[i], w = now / 1000 + i * 1.7;
        const x = cx + ((innerWidth < 900 && g.W >= 500 ? (sx < .5 ? .2 : .8) : sx) * g.W - cx) * out + mx * (14 + i * 5) + Math.sin(w * .8) * 6, y = cy + (sy * g.H - cy) * out + my * (14 + i * 5) + Math.cos(w) * 7;
        e.style.transform = `translate(${((x - hx) * f).toFixed(1)}px,${((y - hy) * f).toFixed(1)}px) rotate(${((a + Math.sin(w * .6) * 2) * f).toFixed(2)}deg) scale(${(1 - .16 * f - (1 - out) * .5).toFixed(3)})`;
        e.classList.toggle('ok', q > .93);
      });
      // logo yalnızca orantılı küçülür ve yerine gider; dönmez, renk değiştirmez
      logo.style.transform = `translate(${(cx + (g.slot[0] - cx) * m - g.L / 2).toFixed(1)}px,${(cy + (g.slot[1] - cy) * m - g.L / 2).toFixed(1)}px) scale(${(1 + (g.k - 1) * m).toFixed(4)})`;
    }
    requestAnimationFrame(frame);
  };
  const deskRO = new ResizeObserver(measure); deskRO.observe(desk); measure();
  const heroIO = new IntersectionObserver(e => on = e[0].isIntersecting); heroIO.observe(stage);
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  $('topla').onclick = () => scrollTo({ top: stage.offsetTop + (stage.offsetHeight - innerHeight) * .85, behavior: 'smooth' });
  requestAnimationFrame(frame);
}

// Form -> WhatsApp mesajı
$('form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  for (const id of ['ad', 'mesaj']) if (!$(id).value.trim()) { $(id).value = ''; $(id).reportValidity(); return; }
  const msg = `Merhaba Kernel Bilişim,\n\nAd: ${f.get('ad')}\nFirma: ${f.get('firma') || '-'}\nİl: ${f.get('il') || '-'}\nİhtiyaç: ${f.get('hizmet')}\n\n${f.get('mesaj')}`;
  const a = Object.assign(document.createElement('a'), { href: `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, target: '_blank', rel: 'noopener' });
  document.body.append(a); a.click(); a.remove();
};
}
