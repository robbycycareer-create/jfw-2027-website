/* JFW 2027 — logika halaman. Tanpa framework, tanpa build. */
(() => {
  const D = window.JFW;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const film = (slug) => D.films.find((f) => f.slug === slug);
  const prog = (slug) => D.programs.find((p) => p.slug === slug);
  const inProg = (slug) => D.films.filter((f) => (f.progs || [f.program]).includes(slug));
  const venue = (id) => D.venues.find((v) => v.id === id);
  const S = D.sessions.map(([id, f, date, time, v, studio, dur, seat]) => ({ id, f, date, time, v, studio, dur, seat }));
  const sess = (id) => S.find((s) => s.id === id);
  const sessOf = (slug) => S.filter((s) => s.f === slug).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const DAYS = ['2027-10-21', '2027-10-22', '2027-10-23', '2027-10-24', '2027-10-25'];
  const dayName = (d, long) => {
    const dt = new Date(d + 'T12:00:00+07:00');
    return dt.toLocaleDateString('id-ID', long ? { weekday: 'long', day: 'numeric', month: 'long' } : { weekday: 'short', day: 'numeric' }).replace('.', '');
  };
  const page = document.body.dataset.page;
  window.JFWAPP = { D, S, film, prog, venue, sess, sessOf, DAYS, dayName, esc };

  /* ---------- Jadwalku store (localStorage, tanpa login) ---------- */
  const KEY = 'jfw2027-jadwalku';
  /* Buang film atau sesi yang sudah tidak ada di data (mis. setelah data diperbarui). */
  const clean = (o) => { const r = {}; Object.entries(o || {}).forEach(([f, s]) => { if (film(f)) r[f] = s && sess(s) && sess(s).f === f ? s : null; }); return r; };
  const load = () => { try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} updateCounts(); };
  const J = {
    all: load,
    has: (slug) => slug in load(),
    hasSess: (id) => Object.values(load()).includes(id),
    toggleFilm(slug) { const o = load(); if (slug in o) delete o[slug]; else { const ss = sessOf(slug); o[slug] = ss.length === 1 ? ss[0].id : null; } save(o); return slug in o; },
    toggleSess(id) { const s = sess(id); const o = load(); if (o[s.f] === id) delete o[s.f]; else o[s.f] = id; save(o); return o[s.f] === id; },
    set(slug, id) { const o = load(); o[slug] = id; save(o); },
    remove(slug) { const o = load(); delete o[slug]; save(o); },
    count: () => Object.keys(load()).length,
  };
  window.JFWAPP.J = J;

  /* ---------- helpers UI ---------- */
  const balang = (fg, bg, h = 24) => `<div aria-hidden="true" style="height:${h}px;background:${bg} url(&quot;data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${h}' height='${h}'><path d='M0 ${h} L${h / 2} 0 L${h} ${h}Z' fill='${fg}'/></svg>`)}&quot;) repeat-x left bottom/${h}px ${h}px"></div>`;
  const addBtn = (slug, extra = '') => { const on = J.has(slug); return `<button class="add ${on ? 'on' : ''} ${extra}" data-add="${slug}" aria-pressed="${on}" aria-label="${on ? 'Hapus dari' : 'Tambah ke'} Jadwalku">${on ? '✓' : '+'}</button>`; };
  const addSessBtn = (id) => { const on = J.hasSess(id); return `<button class="add ${on ? 'on' : ''}" data-addsess="${id}" aria-pressed="${on}" aria-label="${on ? 'Hapus dari' : 'Tambah ke'} Jadwalku">${on ? '✓' : '+'}</button>`; };
  const ticket = (s, cls = 'btn-orange') => s.seat === 'habis' ? `<span class="soldout">Habis</span>` : `<a class="btn btn-sm ${cls}" href="${D.ticketUrl}" target="_blank" rel="noopener">Tiket ↗</a>`;
  const filmCard = (f) => `<div class="card"><a href="/film/${f.slug}" class="ph"><img src="${D.img(f.img)}" alt="" loading="lazy">${f.j500 ? '<span class="badge">Jakarta 500</span>' : ''}</a>${addBtn(f.slug)}<a href="/film/${f.slug}" style="text-decoration:none"><h3>${esc(f.title)}</h3></a><span class="small mut">${[f.country, f.year, f.duration && f.duration + ' mnt', f.rating].filter(Boolean).join(' · ')}</span><a class="chip prog" href="/program/${f.program}" style="width:max-content;min-height:30px;font-size:13px">${esc(prog(f.program)?.name)}</a></div>`;
  /* Mood dipetakan dari Genre dan Keywords film (lihat gen_data.py); tim program bisa mengoreksi per film. */
  const MOODS = [['ketawa', 'Mau ketawa'], ['galau', 'Galau'], ['tegang', 'Tegang'], ['keluarga', 'Ajak keluarga'], ['sejarah', 'Penasaran sejarah']];
  const moodName = (k) => (MOODS.find((m) => m[0] === k) || [0, k])[1];
  /* Pencarian program: input + datalist, nama program ↔ slug */
  const progInput = (id, cur) => `<input id="${id}" class="search fsel" list="${id}-list" placeholder="Semua program" aria-label="Cari program" value="${esc(cur ? (prog(cur) || {}).name || '' : '')}" autocomplete="off"><datalist id="${id}-list">${D.programs.map((p) => `<option value="${esc(p.name)}">`).join('')}</datalist>`;
  const progFromName = (v) => { const p = D.programs.find((x) => x.name.toLowerCase() === v.trim().toLowerCase()); return p ? p.slug : ''; };
  const toast = (m) => { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.append(t); } t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600); };
  window.JFWAPP.toast = toast; window.JFWAPP.balang = balang;

  /* ---------- layout ---------- */
  const activeMenu = { films: 'PROGRAM', film: 'PROGRAM', program: 'PROGRAM', 'program-detail': 'PROGRAM', jadwal: 'PANDUAN', peta: 'PANDUAN', tentang: 'TENTANG', 'jfw-net': 'JFW NET—INDUSTRY PROGRAM', juri: 'TAMU UNDANGAN', artikel: 'MEDIA & PUBLIKASI' }[page] ||
    (page === 'halaman' ? ({ 'Media & Publikasi': 'MEDIA & PUBLIKASI', Program: 'PROGRAM', Panduan: 'PANDUAN', 'JFW NET—INDUSTRY PROGRAM': 'JFW NET—INDUSTRY PROGRAM' }[((D.pages || {})[location.pathname.replace(/\/$/, '')] || { sec: location.pathname.startsWith('/galleries') ? 'Media & Publikasi' : '' }).sec]) : undefined);
  const dark = ['film'].includes(page);
  const header = `<header class="hdr ${dark ? 'dark' : ''}"><div class="wrap">
    <a class="logo" href="/" aria-label="Jakarta Film Week, beranda"><img src="${D.logo}" alt="Jakarta Film Week"></a>
    <ul class="nav">${D.menu.map(([m, subs]) => `<li class="${m === activeMenu ? 'on' : ''}"><button aria-haspopup="true">${m} ▾</button><ul>${subs.map(([n, u]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul></li>`).join('')}</ul>
    <div class="hdr-right"><span class="lang">ID / <a href="#" onclick="return false" title="Versi Inggris menyusul">EN</a></span><a class="btn btn-sm ${dark ? 'btn-orange' : 'btn-black'}" href="/films/jadwalku">Jadwalku <span class="count" data-count>0</span></a><button class="menu-btn" aria-label="Buka menu" data-open>☰</button></div>
  </div></header>
  <nav class="drawer" aria-label="Menu"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><img src="${D.logo}" alt="Jakarta Film Week" style="height:40px"><button class="menu-btn" style="display:block" aria-label="Tutup menu" data-close>✕</button></div>
    ${D.menu.map(([m, subs]) => `<details ${m === activeMenu ? 'open' : ''}><summary>${m}</summary>${subs.map(([n, u]) => `<a href="${u}">${n}</a>`).join('')}</details>`).join('')}
    <a class="btn btn-orange" href="/films/jadwalku" style="margin-top:24px;display:flex">Jadwalku <span class="count" data-count>0</span></a></nav>`;
  const footer = `<footer class="ftr">${balang('#FD780F', '#000', 28)}<div class="wrap"><div><img src="${D.logo}" alt="Jakarta Film Week" style="height:56px"><p class="small" style="margin-top:16px;color:#C0C0C8">program@jakartafilmweek.com<br>industry@jakartafilmweek.com</p><p class="note" style="color:#8A8A95;margin-top:16px">Prototipe redesign. Jadwal dan beberapa data film masih contoh.</p></div>
    <div class="cols">${D.menu.map(([m, subs]) => `<div><h4>${m}</h4>${subs.slice(0, 4).map(([n, u]) => `<a href="${u}">${n}</a>`).join('')}</div>`).join('')}</div></div></footer>
  <nav class="tabbar" aria-label="Navigasi cepat">${[['Beranda', '⌂', '/', 'home'], ['Film', '▣', '/films', 'films'], ['Jadwal', '☷', '/jadwal', 'jadwal'], ['Jadwalku', '✓', '/films/jadwalku', 'jadwalku']].map(([n, i, u, p]) => `<a href="${u}" class="${page === p || (p === 'jadwalku' && page === 'bagikan') ? 'on' : ''}"><span>${i}</span>${n}</a>`).join('')}</nav>
  <div class="jbar" role="status"><span class="n" data-count>0</span><span><b>film di Jadwalku</b><br><span class="small" style="color:#A6A6B0">Tap + di poster untuk menambah</span></span><a class="btn btn-orange" href="/films/jadwalku">Lihat Jadwalku →</a></div>`;
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  function updateCounts() {
    const n = J.count();
    document.querySelectorAll('[data-count]').forEach((e) => (e.textContent = n));
    const bar = $('.jbar'); if (bar) bar.classList.toggle('show', n > 0 && ['films', 'program-detail', 'home', 'film', 'jadwal'].includes(page));
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); const on = J.toggleFilm(a.dataset.add); document.querySelectorAll(`[data-add="${a.dataset.add}"]`).forEach((b) => { b.classList.toggle('on', on); b.textContent = b.dataset.lbl ? (on ? '✓ Di Jadwalku' : '+ Jadwalku') : (on ? '✓' : '+'); b.setAttribute('aria-pressed', on); }); toast(on ? 'Ditambahkan ke Jadwalku' : 'Dihapus dari Jadwalku'); if (page === 'jadwalku' || page === 'film') render(); return; }
    const s = e.target.closest('[data-addsess]');
    if (s) { e.preventDefault(); J.toggleSess(s.dataset.addsess); toast(J.hasSess(s.dataset.addsess) ? 'Ditambahkan ke Jadwalku' : 'Dihapus dari Jadwalku'); render(); return; }
    if (e.target.closest('[data-open]')) $('.drawer').classList.add('open');
    if (e.target.closest('[data-close]')) $('.drawer').classList.remove('open');
  });

  /* ---------- halaman ---------- */
  const app = $('#app');
  const views = {};

  /* ---------- Beranda: pola Sundance + TIFF (mock-up Figma E6/E7) ---------- */
  views.home = () => {
    const P = D.pages || {}; const N = D.info ? D.info.net : { events: [] };
    const first = (f) => sessOf(f.slug)[0];
    const when = (f) => { const s = first(f); return s ? `${dayName(s.date)} Okt · ${s.time.replace(':', '.')} · ${venue(s.v).short}` : 'Tayang daring · JFW360'; };
    const lead = (t, n = 120) => { const s = (t || '').split(/(?<=\.)\s/)[0]; return s.length > n ? s.slice(0, n).replace(/\s\S*$/, '') + '…' : s; };
    const lblBtn = (slug, cls = '') => { const on = J.has(slug); return `<button class="btn btn-sm hbtn ${on ? 'on' : ''} ${cls}" data-add="${slug}" data-lbl="1" aria-pressed="${on}">${on ? '✓ Di Jadwalku' : '+ Jadwalku'}</button>`; };
    const arrows = (id, light) => `<div class="harrows ${light ? 'light' : ''}"><button data-scroll="${id}" data-dir="-1" aria-label="Sebelumnya">‹</button><button data-scroll="${id}" data-dir="1" aria-label="Berikutnya">›</button></div>`;
    /* 1. hero carousel: film unggulan + Jakarta 500 */
    const slides = ['rose', 'teenage-sex-and-death-at-camp-miasma', 'chronicles-from-siege', 'papaya'].map(film).filter(Boolean).map((f) => {
      const s = first(f);
      return { img: D.img(f.img), kick: `${(prog(f.program) || {}).name || ''}${s ? ' · ' + dayName(s.date) + ' Okt' : ''}`, title: f.title, text: lead(f.synopsis), actions: `${lblBtn(f.slug, 'big')}<a class="btn btn-ghostw" href="/film/${f.slug}">Lihat jadwal film</a>` };
    });
    slides.push({ img: D.kv, kick: 'Jakarta 500 · 1527–2027', title: 'Lima abad Jakarta di layar lebar', text: 'Film-film tentang Jakarta dari 1900 sampai sekarang, dalam satu lini masa.', actions: `<a class="btn btn-yellow" href="/jakarta-500">Buka lini masa</a><a class="btn btn-ghostw" href="/jakarta-500/arsip">Arsip film Jakarta</a>` });
    /* 4. tayang di festival: film dengan poster, yang punya jadwal dulu */
    const posters = D.films.filter((f) => f.poster).sort((a, b) => (first(b) ? 1 : 0) - (first(a) ? 1 : 0)).slice(0, 12);
    /* 7. info baru nih */
    const cards = (p) => ((P[p] || { blocks: [] }).blocks.find((b) => b[0] === 'cards') || [0, []])[1];
    const excerpt = (u) => { const pg = P[u]; const b = pg && pg.blocks.find((x) => x[0] === 'p' && x[1].length > 60); return b ? lead(b[1].replace(/^Jakarta,\s+\d+\s+\w+\s+\d{4}\s+[—–-]\s+/, ''), 140) : ''; };
    const news = [cards('/press-release')[0], cards('/article')[0], cards('/feature')[0]].filter(Boolean);
    const sponsors = D.info ? D.info.about.partners.filter(([l]) => /Dipersembahkan|Didukung|Pendukung|venue/i.test(l)).flatMap(([, ls]) => ls) : [];
    const ev = N.events[0] || {};

    setTimeout(() => {
      /* hero: ganti slide otomatis tiap 7 detik, berhenti saat disorot atau difokus */
      const hero = $('.hcar'); if (!hero) return;
      const items = $$('.hslide', hero), dots = $$('[data-slide]', hero); let i = 0, timer = null;
      const go = (n) => { i = (n + items.length) % items.length; items.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k !== i); }); dots.forEach((d, k) => d.setAttribute('aria-current', k === i)); };
      const auto = () => { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => go(i + 1), 7000); };
      hero.addEventListener('click', (e) => { const d = e.target.closest('[data-slide]'); if (d) { go(+d.dataset.slide); auto(); } const a = e.target.closest('[data-hdir]'); if (a) { go(i + +a.dataset.hdir); auto(); } });
      hero.addEventListener('mouseenter', () => clearInterval(timer)); hero.addEventListener('mouseleave', auto);
      hero.addEventListener('focusin', () => clearInterval(timer));
      go(0); auto();
      /* panah carousel */
      $('#app').addEventListener('click', (e) => { const b = e.target.closest('[data-scroll]'); if (!b) return; const r = $('#' + b.dataset.scroll); r.scrollBy({ left: +b.dataset.dir * r.clientWidth * 0.8, behavior: 'smooth' }); });
    });

    return `<section class="hcar" aria-roledescription="carousel" aria-label="Sorotan festival">
      ${slides.map((s, k) => `<div class="hslide ${k ? '' : 'on'}" role="group" aria-roledescription="slide" aria-label="${k + 1} dari ${slides.length}"><img src="${esc(s.img)}" alt="" ${k ? 'loading="lazy"' : ''}><div class="wrap"><span class="hkick">${esc(s.kick)}</span><h1>${esc(s.title)}</h1><p>${esc(s.text)}</p><div class="cta">${s.actions}</div></div></div>`).join('')}
      <div class="wrap hctl"><div class="hdots">${slides.map((_, k) => `<button data-slide="${k}" aria-label="Slide ${k + 1}"></button>`).join('')}</div><div class="harrows light"><button data-hdir="-1" aria-label="Slide sebelumnya">‹</button><button data-hdir="1" aria-label="Slide berikutnya">›</button></div></div>
    </section>${balang('#FD780F', '#000', 24)}
    <section class="band hquick"><div class="wrap">
      <a class="qt" href="/jadwal" style="background:var(--orange)"><b>Jadwal & Tiket</b><span>${D.festival.dates}, 5 venue</span><i>→</i></a>
      <a class="qt" href="/mood-match" style="background:var(--cobalt);color:#fff"><b>Mood Match</b><span>Bingung mau nonton apa?</span><i>→</i></a>
      <a class="qt" href="/venue-location-map" style="background:var(--yellow)"><b>Peta & Lokasi</b><span>Rute ke tiap venue</span><i>→</i></a>
      <a class="qt" href="/films/jadwalku" style="background:#000;color:#fff"><b>Jadwalku</b><span><span data-count>0</span> film tersimpan</span><i>→</i></a>
    </div></section>
    <section class="hpromo"><div class="wrap">
      <a class="pb" href="/jakarta-500"><img src="${D.kv}" alt="" loading="lazy"><div><span class="hkick">Jakarta 500</span><b>Lima abad Jakarta di layar lebar</b><span class="btn btn-yellow btn-sm">Buka lini masa</span></div></a>
      <a class="pb" href="/jfw-net"><img src="${esc(ev.img || D.gallery[1])}" alt="" loading="lazy"><div><span class="hkick">JFW Net</span><b>Masterclass dan talks bareng pembuat film dunia</b><span class="btn btn-white btn-sm">Lihat program</span></div></a>
    </div></section>
    <section class="band"><div class="wrap"><div class="sec-h"><div><h2>Tayang di festival</h2><p class="mut" style="margin-top:8px">${D.films.length} film, ${D.festival.dates} · <a href="/films">Lihat semua film →</a></p></div>${arrows('hposters')}</div></div>
      <div class="hrow" id="hposters">${posters.map((f) => `<article class="pc"><a href="/film/${f.slug}"><img src="${esc(f.poster)}" alt="Poster ${esc(f.title)}" loading="lazy"><b>${esc(f.title)}</b></a><span class="small mut">${esc(when(f))}</span>${lblBtn(f.slug)}</article>`).join('')}</div></section>
    <section class="hmood"><div class="wrap"><div><h2>Bingung mau nonton apa?</h2><p>Pilih mood, geser kartu film, simpan ke Jadwalku.</p><div class="chips">${MOODS.map(([k, n]) => `<a class="chip moodchip" href="/mood-match?mood=${k}">${esc(n)}</a>`).join('')}</div></div><a class="btn btn-black" href="/mood-match">Mulai Mood Match</a></div></section>
    ${N.events.length ? `<section class="band"><div class="wrap"><div class="sec-h"><h2>Talks & JFW Net</h2>${arrows('htalks')}</div></div>
      <div class="hrow" id="htalks">${N.events.map((e) => `<article class="tc"><a href="/jfw-net/${e.slug}"><img src="${esc(e.img)}" alt="" loading="lazy"></a><span class="small mut"><b>${dayName(e.date)} Okt · ${e.kind === 'master-class' ? 'Masterclass' : 'Industry Talks'}</b></span><a href="/jfw-net/${e.slug}" class="tct">${esc(e.title)}</a><a class="btn btn-black btn-sm" href="/jfw-net/${e.slug}">Lihat detail</a></article>`).join('')}</div></section>` : ''}
    ${news.length ? `<section class="band" style="padding-top:0"><div class="wrap"><div class="sec-h"><h2>Info baru nih</h2><a class="btn btn-black btn-sm" href="/press-release">Lihat semua</a></div>
      <div class="hnews">${news.map((c) => `<article><a href="${esc(c.url)}"><img src="${esc(c.img)}" alt="" loading="lazy"></a><span class="hk2">${esc(c.k || 'Kabar')}</span><a href="${esc(c.url)}" class="hnt">${esc(c.t)}</a><p class="mut small">${esc(excerpt(c.url))}</p><a href="${esc(c.url)}" class="more2">BACA SELENGKAPNYA →</a></article>`).join('')}</div></div></section>` : ''}
    ${sponsors.length ? `<section class="sponsor" aria-label="Rekanan festival"><div class="sponsor-in"><span class="vlabel">DIDUKUNG OLEH</span><div class="marquee"><div class="track">${[0, 1].map((k) => `<div class="set" ${k ? 'aria-hidden="true"' : ''}>${sponsors.map((u) => `<img src="${esc(u)}" alt="${k ? '' : esc(decodeURIComponent(u.split('/').pop()).replace(/\.\w+$/, '').replace(/[-_]+/g, ' '))}" loading="lazy">`).join('')}</div>`).join('')}</div></div></div><div class="wrap" style="text-align:right"><a class="small" href="/about/partners" style="font-weight:700">Semua rekanan →</a></div></section>` : ''}`;
  };

  /* Kelompok usia untuk filter: nilai rating asli → kelompok */
  const AGE = [['anak', 'SU–11+', ['SU', '7+', '11+']], ['13', '13+', ['13+']], ['17', '17+', ['17+', '18+']], ['21', '21+', ['21+']]];
  const WAKTU = [['siang', 'Siang (sebelum 17.00)', (t) => t < '17:00'], ['malam', 'Malam (17.00 ke atas)', (t) => t >= '17:00']];

  views.films = () => {
    const q = new URLSearchParams(location.search);
    const st = { q: q.get('q') || '', hari: q.get('hari') || '', venue: q.get('venue') || '', filter: q.get('filter') || '', waktu: q.get('waktu') || '', usia: q.get('usia') || '', mood: q.get('mood') || '' };
    const match = (f) => {
      const ss = sessOf(f.slug).filter((s) => (!st.hari || s.date === st.hari) && (!st.venue || s.v === st.venue) && (!st.waktu || WAKTU.find((w) => w[0] === st.waktu)[1](s.time)));
      if ((st.hari || st.venue || st.waktu) && !ss.length) return false;
      if (st.filter && !(f.progs || [f.program]).includes(st.filter)) return false;
      if (st.usia && !(AGE.find((a) => a[0] === st.usia)[2]).includes(f.rating)) return false;
      if (st.mood && !(f.moods || []).includes(st.mood)) return false;
      if (st.q && !(f.title + ' ' + (f.director || '') + ' ' + (f.country || '') + ' ' + (f.genre || '') + ' ' + (f.kw || []).join(' ')).toLowerCase().includes(st.q.toLowerCase())) return false;
      return true;
    };
    const draw = () => {
      const list = D.films.filter(match);
      const active = Object.entries(st).filter(([, v]) => v).length;
      $('#days').innerHTML = [['', 'Semua', '5 hari'], ...DAYS.map((d) => { const [w, n] = dayName(d).split(' '); return [d, w.replace(',', ''), n + ' Okt']; })].map(([d, a, b]) => `<button class="day ${d === st.hari ? 'on' : ''}" data-day="${d}" aria-pressed="${d === st.hari}"><small>${a}</small><b>${b}</b></button>`).join('');
      $$('[data-age]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.age === st.usia));
      $('#count').innerHTML = `<b>${list.length} film</b>${active ? ` · <button class="linkbtn" data-reset>Hapus filter</button>` : ''}`;
      $('#list').innerHTML = list.length ? `<div class="grid">${list.map(filmCard).join('')}</div>` : `<div class="panel" style="text-align:center;display:grid;gap:12px;justify-items:center"><b>Tidak ada film yang cocok dengan filter ini.</b><button class="btn btn-black btn-sm" data-reset>Hapus semua filter</button></div>`;
      const u = new URL(location); Object.entries(st).forEach(([k, v]) => (v ? u.searchParams.set(k, v) : u.searchParams.delete(k))); history.replaceState(null, '', u);
    };
    setTimeout(() => {
      const root = $('#app');
      root.addEventListener('input', (e) => {
        if (e.target.id === 'q') { st.q = e.target.value.trim(); draw(); }
        if (e.target.id === 'fprog') { const s = progFromName(e.target.value); if (s || !e.target.value) { st.filter = s; draw(); } }
      });
      root.addEventListener('change', (e) => { const k = e.target.dataset.f; if (k) { st[k] = e.target.value; draw(); } if (e.target.id === 'fprog') { st.filter = progFromName(e.target.value); if (!st.filter) e.target.value = ''; draw(); } });
      root.addEventListener('click', (e) => {
        const d = e.target.closest('[data-day]'); if (d) { st.hari = d.dataset.day; draw(); return; }
        const a = e.target.closest('[data-age]'); if (a) { st.usia = st.usia === a.dataset.age ? '' : a.dataset.age; draw(); return; }
        if (e.target.closest('[data-reset]')) { Object.keys(st).forEach((k) => (st[k] = '')); $('#q').value = ''; $('#fprog').value = ''; $$('[data-f]').forEach((s) => (s.value = '')); draw(); }
      });
      draw();
    });
    const sel = (k, label, opts) => `<select class="search fsel" data-f="${k}" aria-label="${label}"><option value="">${label}</option>${opts.map(([v, n]) => `<option value="${v}" ${v === st[k] ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
    return `<section class="phead"><div class="wrap"><span class="crumb">Langkah 1 dari 3 · Pilih film</span><h1>Film</h1><p style="color:#A6A6B0">${D.festival.dates} · tap + untuk menambah ke Jadwalku</p></div></section>
      <section class="fbar"><div class="wrap">
        <div class="days" id="days" role="group" aria-label="Pilih hari"></div>
        <div class="frow"><input id="q" class="search" type="search" placeholder="Cari judul, sutradara, negara, genre, keyword" aria-label="Cari film" value="${esc(st.q)}">
          ${sel('venue', 'Semua venue', D.venues.filter((v) => S.some((s) => s.v === v.id)).map((v) => [v.id, v.name]))}
          ${progInput('fprog', st.filter)}
          ${sel('mood', 'Semua mood', MOODS)}
          ${sel('waktu', 'Semua waktu', WAKTU.map(([v, n]) => [v, n]))}
          <div class="chips" role="group" aria-label="Klasifikasi usia">${AGE.map(([k, n]) => `<button class="chip" data-age="${k}" aria-pressed="false">${n}</button>`).join('')}</div></div>
        <p class="small mut" id="count" style="margin-top:14px"></p>
      </div></section>
      <section class="band" style="padding-top:28px"><div class="wrap" id="list"></div></section>`;
  };

  views.film = () => {
    const slug = location.pathname.split('/').filter(Boolean).pop(); const f = film(slug);
    if (!f) return `<section class="band"><div class="wrap"><h1>Film tidak ditemukan</h1><p><a href="/films">Kembali ke daftar film</a></p></div></section>`;
    document.title = f.title + ' · Jakarta Film Week 2027';
    const p = prog(f.program); const ss = sessOf(slug); const ps = (f.progs || [f.program]).map(prog).filter(Boolean);
    const age = AGE.find((a) => a[2].includes(f.rating));
    const meta = [[f.country, `/films?q=${encodeURIComponent((f.country || '').split(',')[0])}`], [f.year], [f.duration && f.duration + ' menit'], [f.genre], [f.rating, age && `/films?usia=${age[0]}`]].filter(([t]) => t);
    const related = D.films.filter((x) => x.slug !== slug && (x.progs || [x.program]).some((s) => (f.progs || [f.program]).includes(s))).slice(0, 4);
    const yt = (u) => { const m = (u || '').match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/); return m ? m[1] : ''; };
    const vid = yt(f.trailer);
    setTimeout(() => {
      const b = $('[data-trailer]'); if (!b) return;
      b.addEventListener('click', () => {
        const h = $('.fhero'); if ($('.trailer', h)) return;
        h.classList.add('playing');
        h.insertAdjacentHTML('afterbegin', `<div class="trailer"><iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0" title="Trailer ${esc(f.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`);
        b.outerHTML = `<a class="btn btn-ghostw" href="${esc(f.trailer)}" target="_blank" rel="noopener">Buka di YouTube ↗</a>`;
      });
    });
    return `<section class="fhero"><img class="bg" src="${D.img(f.img)}" alt=""><div class="wrap"><span class="crumb"><a href="/films">Film</a> / <a href="/program/${p.slug}">${esc(p.name)}</a></span><h1>${esc(f.title)}</h1>
      <div class="chips">${ps.map((x) => `<a class="chip dk" href="/program/${x.slug}" style="border-color:var(--orange);color:var(--orange)">${esc(x.name)}</a>`).join('')}${meta.map(([t, u]) => u ? `<a class="chip dk" href="${u}">${esc(t)}</a>` : `<span class="chip dk">${esc(t)}</span>`).join('')}</div>
      <div class="chips"><button class="btn ${J.has(slug) ? 'btn-orange' : 'btn-ghostw'}" data-add="${slug}">${J.has(slug) ? '✓ Di Jadwalku' : '+ Jadwalku'}</button>${vid ? `<button class="btn btn-ghostw" data-trailer>▶ Putar trailer</button>` : ''}${f.tmdb ? `<a class="btn lb" href="https://letterboxd.com/tmdb/${f.tmdb}/" target="_blank" rel="noopener"><i><b style="background:#FF8000"></b><b style="background:#00E054"></b><b style="background:#40BCF4"></b></i>Letterboxd ↗</a>` : ''}</div></div></section>
      <section class="band"><div class="wrap split"><div style="display:grid;gap:36px">
        <div class="fsyn"><div class="fposter">${f.poster ? `<img src="${esc(f.poster)}" alt="Poster ${esc(f.title)}" loading="lazy">` : '<span>Poster menyusul</span>'}</div><div><h2 style="font-size:26px;margin-bottom:12px">Sinopsis</h2><p style="max-width:68ch">${esc(f.synopsis || 'Sinopsis akan ditambahkan oleh tim program.')}</p>
          ${(f.moods || []).length ? `<div class="tagrow"><span class="small mut">Mood</span><div class="chips">${f.moods.map((m) => `<a class="chip moodchip sm" href="/films?mood=${m}">${esc(moodName(m))}</a>`).join('')}<a class="chip sm" href="/mood-match?mood=${f.moods[0]}">Mood Match →</a></div></div>` : ''}
          ${(f.kw || []).length ? `<div class="tagrow"><span class="small mut">Keywords</span><div class="chips">${f.kw.map((k) => `<a class="chip sm" href="/films?q=${encodeURIComponent(k)}">${esc(k)}</a>`).join('')}</div></div>` : ''}
          ${(f.cw || []).length ? `<p class="cw"><b>Peringatan konten:</b> ${esc(f.cw.join(', '))}</p>` : ''}</div></div>
        ${f.j500 ? `<a href="/jakarta-500#${encodeURIComponent(f.j500)}" class="panel" style="background:var(--cobalt);color:#fff;text-decoration:none;display:grid;gap:8px"><span class="badge" style="width:max-content">Jakarta 500</span><b style="font-size:20px">Ada di lini masa: era ${esc(f.j500)}</b><span style="color:var(--yellow);font-weight:700">Buka di lini masa →</span></a>` : ''}
        ${f.director ? `<div><h2 style="font-size:26px;margin-bottom:16px">Sutradara</h2><div class="dir">${f.dphoto ? `<img src="${esc(f.dphoto)}" alt="" loading="lazy">` : ''}<div><b style="font-size:19px">${esc(f.director)}</b>${f.dbio ? `<p class="mut" style="margin-top:8px;max-width:64ch">${esc(f.dbio)}</p>` : ''}</div></div></div>` : ''}
      </div><aside class="panel sticky"><h3 style="margin-bottom:16px">Jadwal pemutaran</h3>${ss.map((s) => { const v = venue(s.v); return `<div class="sess"><div><div class="when">${dayName(s.date)} · ${s.time.replace(':', '.')}</div><div class="small mut"><a href="/venue-location-map#venue-${v.n}">${v.name}</a> · ${esc(s.studio)}</div></div><div style="display:flex;gap:8px;align-items:center">${addSessBtn(s.id)}${ticket(s)}</div></div>`; }).join('') || `<p class="mut">${ps.some((x) => /jfw360|vidio/.test(x.slug)) ? 'Film ini tayang daring lewat JFW360 dan Vidio.' : 'Jadwal menyusul.'}</p>`}<p class="note" style="margin-top:8px">Tiket dijual di TIX.id, dibuka di tab baru.</p></aside></div></section>
      ${(f.stills || []).length ? `<section class="band" style="padding-top:0"><div class="stills" tabindex="0" aria-label="Foto still ${esc(f.title)}">${f.stills.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`).join('')}</div></section>` : ''}
      ${related.length ? `<section class="band" style="padding-top:0"><div class="wrap"><div class="sec-h"><h2>Film lain di program ini</h2><a href="/program/${p.slug}">Semua film ${esc(p.name)} →</a></div><div class="grid">${related.map(filmCard).join('')}</div></div></section>` : ''}`;
  };

  /* ---------- Mood Match: pilih mood, geser kartu film ---------- */
  views.mood = () => {
    document.title = 'Mood Match · Jakarta Film Week 2027';
    const q = new URLSearchParams(location.search);
    let mood = MOODS.some((m) => m[0] === q.get('mood')) ? q.get('mood') : '';
    let deck = [], i = 0, saved = 0;
    const build = () => { deck = D.films.filter((f) => (f.moods || []).includes(mood) && !J.has(f.slug)); i = 0; saved = 0; };
    if (mood) build();
    const card = (f) => {
      const ss = sessOf(f.slug);
      return `<article class="mmcard" data-slug="${f.slug}" tabindex="-1" aria-label="${esc(f.title)}"><img src="${D.img(f.img)}" alt="" draggable="false">
        <div class="mmbody"><span class="small" style="color:var(--orange);font-weight:700">${esc((prog(f.program) || {}).name || '')}</span><h2>${esc(f.title)}</h2>
        <p class="small mut">${esc([f.country, f.year, f.duration && f.duration + ' menit', f.rating].filter(Boolean).join(' · '))}</p>
        <p class="clamp3">${esc(f.synopsis || '')}</p>
        <p class="small"><b>${ss.length ? `${ss.length} jadwal · ${dayName(ss[0].date)} ${ss[0].time.replace(':', '.')}` : 'Tayang daring lewat JFW360'}</b> · <a href="/film/${f.slug}">Detail film</a></p></div>
        <span class="stamp yes" aria-hidden="true">SIMPAN</span><span class="stamp no" aria-hidden="true">LEWATI</span></article>`;
    };
    const draw = () => {
      $$('[data-mood]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mood === mood));
      const u = new URL(location); mood ? u.searchParams.set('mood', mood) : u.searchParams.delete('mood'); history.replaceState(null, '', u);
      const st = $('#mmstage');
      if (!mood) { st.innerHTML = `<div class="mmempty"><b>Pilih salah satu mood di atas.</b><p class="mut">Kartu film muncul satu per satu. Geser ke kanan untuk menyimpan ke Jadwalku, ke kiri untuk melewati.</p></div>`; return; }
      if (i >= deck.length) {
        st.innerHTML = `<div class="mmempty"><b>${deck.length ? `Semua film mood ${esc(moodName(mood))} udah kamu lihat.` : `Film mood ${esc(moodName(mood))} udah ada di Jadwalku semua.`}</b><p class="mut">${saved} film baru masuk Jadwalku.</p><div class="chips" style="justify-content:center"><a class="btn btn-orange" href="/films/jadwalku">Lihat Jadwalku</a><button class="btn btn-ghost" data-restart>Ulangi mood ini</button></div></div>`;
        return;
      }
      st.innerHTML = `<p class="small mut mmprog">Film ${i + 1} dari ${deck.length} · ${saved} disimpan</p><div class="mmdeck">${deck[i + 1] ? `<div class="mmnext" aria-hidden="true"><img src="${D.img(deck[i + 1].img)}" alt=""></div>` : ''}${card(deck[i])}</div>
        <div class="mmacts"><button class="mmbtn no" data-act="skip" aria-label="Lewati film ini">✕<span>Lewati</span></button><button class="mmbtn yes" data-act="save" aria-label="Simpan ke Jadwalku">+<span>Jadwalku</span></button></div>
        <p class="small mut" style="text-align:center">Bisa juga pakai tombol panah ← →</p>`;
      bindDrag();
    };
    const act = (kind) => {
      const c = $('.mmcard'); if (!c || c.dataset.busy) return; c.dataset.busy = 1;
      const f = deck[i];
      if (kind === 'save') { if (!J.has(f.slug)) J.toggleFilm(f.slug); saved++; toast(`${f.title} masuk Jadwalku`); }
      c.classList.add(kind === 'save' ? 'out-r' : 'out-l');
      setTimeout(() => { i++; draw(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220);
    };
    const bindDrag = () => {
      const c = $('.mmcard'); if (!c) return;
      let x0 = null, dx = 0;
      c.addEventListener('pointerdown', (e) => { if (e.target.closest('a')) return; x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.classList.add('drag'); });
      c.addEventListener('pointermove', (e) => { if (x0 === null) return; dx = e.clientX - x0; c.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; c.classList.toggle('lean-r', dx > 40); c.classList.toggle('lean-l', dx < -40); });
      const end = () => { if (x0 === null) return; x0 = null; c.classList.remove('drag'); if (dx > 110) act('save'); else if (dx < -110) act('skip'); else { c.style.transform = ''; c.classList.remove('lean-r', 'lean-l'); } };
      c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    };
    setTimeout(() => {
      const root = $('#app');
      root.addEventListener('click', (e) => {
        const m = e.target.closest('[data-mood]'); if (m) { mood = m.dataset.mood; build(); draw(); return; }
        const a = e.target.closest('[data-act]'); if (a) { act(a.dataset.act); return; }
        if (e.target.closest('[data-restart]')) { build(); draw(); }
      });
      document.addEventListener('keydown', (e) => { if (!$('.mmcard') || /input|select|textarea/i.test(document.activeElement.tagName)) return; if (e.key === 'ArrowRight') act('save'); if (e.key === 'ArrowLeft') act('skip'); });
      draw();
    });
    return `<section class="phead or"><div class="wrap"><span class="crumb"><a href="/films">Film</a> / Mood Match</span><h1>Bingung mau nonton apa?</h1><p style="max-width:56ch">Pilih mood, geser kartu film. Yang kamu simpan langsung masuk Jadwalku.</p>
      <div class="chips" role="group" aria-label="Pilih mood">${MOODS.map(([k, n]) => `<button class="chip moodchip" data-mood="${k}" aria-pressed="${k === mood}">${esc(n)} <span class="cnt">${D.films.filter((f) => (f.moods || []).includes(k)).length}</span></button>`).join('')}</div></div></section>${balang('#000', '#FD780F', 18)}
      <section class="band"><div class="wrap" id="mmstage"></div>
      <p class="note wrap" style="margin-top:24px">Mood dipetakan dari genre dan keywords tiap film. <a href="/films${mood ? '?mood=' + mood : ''}">Lihat sebagai daftar →</a></p></section>`;
  };

  views.jadwal = () => {
    const q = new URLSearchParams(location.search); let day = q.get('hari') || DAYS[3]; let ven = q.get('venue') || ''; let pf = prog(q.get('filter')) ? q.get('filter') : '';
    const draw = () => {
      const list = S.filter((s) => s.date === day && (!ven || s.v === ven) && (!pf || (film(s.f).progs || [film(s.f).program]).includes(pf))).sort((a, b) => a.time.localeCompare(b.time));
      $('#days').innerHTML = DAYS.map((d) => `<button class="chip ${d === day ? 'on' : ''}" data-day="${d}">${dayName(d)}</button>`).join('');
      $('#rows').innerHTML = `<h2 style="font-size:26px;margin-bottom:8px">${dayName(day, true)}</h2><p class="small mut">${list.length} pemutaran</p>` + list.map((s) => { const f = film(s.f), v = venue(s.v); return `<div class="row"><span class="t">${s.time.replace(':', '.')}</span><img src="${D.img(f.img)}" alt="" loading="lazy"><div><a href="/film/${f.slug}" style="text-decoration:none"><h3>${esc(f.title)}</h3></a><span class="small mut">${esc(prog(f.program).name)} · ${f.rating}</span></div><span class="v v-col">${v.name} · ${esc(s.studio)}</span><span class="acts">${addSessBtn(s.id)}${ticket(s)}</span></div>`; }).join('');
      const u = new URL(location); u.searchParams.set('hari', day); ven ? u.searchParams.set('venue', ven) : u.searchParams.delete('venue'); pf ? u.searchParams.set('filter', pf) : u.searchParams.delete('filter'); history.replaceState(null, '', u);
      if (!list.length) $('#rows').insertAdjacentHTML('beforeend', `<div class="panel" style="margin-top:16px">Belum ada pemutaran yang cocok di hari ini. Coba hari lain atau <button class="linkbtn" data-clear>hapus filter</button>.</div>`);
    };
    window.JFWAPP.rerender = draw;
    setTimeout(() => {
      $('#days').addEventListener('click', (e) => { const b = e.target.closest('[data-day]'); if (b) { day = b.dataset.day; draw(); } });
      $('#ven').addEventListener('change', (e) => { ven = e.target.value; draw(); });
      const jp = $('#jprog');
      jp.addEventListener('input', () => { const s = progFromName(jp.value); if (s || !jp.value) { pf = s; draw(); } });
      jp.addEventListener('change', () => { pf = progFromName(jp.value); if (!pf) jp.value = ''; draw(); });
      $('#rows').addEventListener('click', (e) => { if (e.target.closest('[data-clear]')) { ven = ''; pf = ''; $('#ven').value = ''; jp.value = ''; draw(); } });
      draw();
    });
    return `<section class="phead co"><div class="wrap"><span class="crumb">PANDUAN / Jadwal & Tiket</span><h1>Jadwal festival</h1><p style="color:#E6E8FF">${D.festival.dates} · 5 venue · <a href="/regulasi-tiket" style="color:var(--yellow);font-weight:700">Regulasi tiket</a></p>
      <div class="chips" id="days"></div><div class="filters"><select id="ven" class="search" aria-label="Venue"><option value="">Semua venue</option>${D.venues.map((v) => `<option value="${v.id}" ${v.id === ven ? 'selected' : ''}>${v.name}</option>`).join('')}</select>${progInput('jprog', pf)}</div></div></section>${balang('#FD780F', '#1F3BFF', 24)}
      <section class="band light"><div class="wrap" id="rows"></div></section>`;
  };

  views.program = () => `<section class="phead"><div class="wrap"><span class="crumb">PROGRAM</span><h1>Program</h1><p style="color:#A6A6B0">${D.programs.length} program dalam ${D.groups.length} grup</p></div></section>
    <section class="band"><div class="wrap">${D.groups.map(([g, n]) => { const ps = D.programs.filter((p) => p.group === g); return `<section style="margin-bottom:48px"><div class="sec-h"><h2>${n}</h2></div><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${ps.map((p) => `<a class="prog-card" href="/program/${p.slug}" style="background-image:url('${D.img(p.img)}')"><div>${p.j500 ? '<span class="badge">Jakarta 500</span>' : ''}<b>${esc(p.name)}</b><small>${inProg(p.slug).length} film</small></div></a>`).join('')}</div></section>`; }).join('')}</div></section>`;

  views['program-detail'] = () => {
    const slug = location.pathname.split('/').filter(Boolean).pop(); const p = prog(slug);
    if (!p) return `<section class="band"><div class="wrap"><h1>Program tidak ditemukan</h1><p><a href="/program">Kembali ke program</a></p></div></section>`;
    document.title = p.name + ' · Jakarta Film Week 2027';
    const fl = inProg(slug);
    return `<section class="fhero"><img class="bg" src="${D.img(p.img)}" alt=""><div class="wrap"><span class="crumb"><a href="/program">Program</a> / ${esc(D.groups.find((g) => g[0] === p.group)[1])}</span><h1 style="font-size:clamp(36px,5vw,60px)">${esc(p.name)}</h1><p style="max-width:60ch;color:#D0D0D8">${esc(p.desc)}</p></div></section>
      <section class="band"><div class="wrap"><div class="sec-h"><h2>${fl.length} film</h2></div><div class="grid">${fl.map(filmCard).join('') || '<p class="mut">Daftar film menyusul.</p>'}</div></div></section>`;
  };

  views['jakarta-500'] = () => {
    setTimeout(() => { if (location.pathname.endsWith('/arsip')) $('#arsip')?.scrollIntoView(); });
    const posterColors = ['#1FA35B', '#E4252B', '#FD780F', '#1F3BFF'];
    return `<section class="hero"><div class="art" style="background-image:url('${D.kv}')"></div><div class="wrap"><span class="badge">22 Juni 2027 · HUT ke-500 Jakarta</span><h1 style="font-size:clamp(80px,14vw,200px);color:var(--yellow);line-height:.9">500</h1><h2 style="max-width:16ch">Lima abad Jakarta, dan kota ini di layar lebar.</h2><p class="lead">Jakarta berumur 500 tahun. Sejak 1900, kota ini terekam di layar.</p><div class="cta"><a class="btn btn-orange" href="#1900">Mulai lini masa</a><a class="btn btn-ghostw" href="#arsip">Buka arsip film</a></div></div></section>
      <nav style="position:sticky;top:76px;z-index:20;background:#000;padding:12px 0"><div class="wrap chips">${D.eras.map(([y]) => `<a class="chip dk" href="#${encodeURIComponent(y)}">${y}</a>`).join('')}</div></nav>
      ${D.eras.map(([y, t, d, fl], i) => `<section id="${encodeURIComponent(y)}" class="band ${i % 2 ? 'dark-sec' : ''}"><div class="wrap era"><div><div class="yr">${y}</div><h3 style="font-size:28px;margin:12px 0">${esc(t)}</h3><p class="${i % 2 ? '' : 'mut'}" style="${i % 2 ? 'color:#D0D0D8' : ''}">${esc(d)}</p></div>
        <div class="posters">${fl.length ? fl.map((n, k) => { const a = D.arsip.find((x) => x[0] === n); const f = a && a[4] && film(a[4]); return f ? `<a href="/film/${f.slug}" class="card" style="color:inherit"><span class="ph"><img src="${D.img(f.img)}" alt=""><span class="badge">Diputar 2027</span></span><b>${esc(n)}</b></a>` : `<div><div class="arsip-poster" style="background:${posterColors[k % 4]}"><small>${a ? a[1] : ''}</small><span>${esc(n)}</span></div><b class="small">${esc(n)}</b></div>`; }).join('') : `<div class="panel" style="grid-column:1/-1;${i % 2 ? 'background:#111116;color:#A6A6B0' : ''}">Foto arsip dan ilustrasi era ${y} menyusul.</div>`}</div></div></section>`).join('')}
      ${balang('#FD780F', '#fff', 28)}<section id="arsip" class="band"><div class="wrap"><h2>Arsip film Jakarta</h2><p class="mut" style="margin:8px 0 20px">Film berlatar Jakarta atau ikonik bagi kota ini. Daftar awal, perlu dicek tim program.</p>
      <table class="tbl"><thead><tr><th>Film</th><th>Tahun</th><th class="hide-m">Sutradara</th><th class="hide-m">Kenapa penting</th></tr></thead><tbody>${D.arsip.map(([n, y, d, w, s]) => `<tr><td><b>${s ? `<a href="/film/${s}">${esc(n)}</a>` : esc(n)}</b>${s ? ' <span class="badge">Diputar 2027</span>' : ''}</td><td><b style="color:var(--cobalt)">${y}</b></td><td class="hide-m">${esc(d)}</td><td class="hide-m mut">${esc(w)}</td></tr>`).join('')}</tbody></table></div></section>`;
  };

  views.peta = () => {
    setTimeout(() => {
      if (!window.L) return;
      const map = L.map('map', { scrollWheelZoom: false }).setView([-6.205, 106.822], 14);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' }).addTo(map);
      const markers = {};
      D.venues.forEach((v) => {
        const icon = L.divIcon({ className: '', html: `<span class="pin">${v.n}</span>`, iconSize: [34, 34], iconAnchor: [17, 17] });
        markers[v.n] = L.marker([v.lat, v.lng], { icon }).addTo(map).bindPopup(`<b style="font-size:16px">${v.n} · ${v.name}</b><br><span>${v.addr}</span><br><span style="color:#1F3BFF;font-weight:700">${v.transit}</span><br><a class="btn btn-orange btn-sm" style="margin-top:10px" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}">Rute dari lokasimu ↗</a><br><a href="/jadwal?venue=${v.id}" style="display:inline-block;margin-top:8px;font-weight:700">Jadwal di venue ini →</a>`);
      });
      const h = location.hash.match(/venue-(\d)/); if (h && markers[h[1]]) markers[h[1]].openPopup();
      document.addEventListener('click', (e) => { const b = e.target.closest('[data-pin]'); if (b) { e.preventDefault(); markers[b.dataset.pin].openPopup(); map.panTo(markers[b.dataset.pin].getLatLng()); history.replaceState(null, '', '#venue-' + b.dataset.pin); document.getElementById('map').scrollIntoView({ behavior: 'smooth' }); } });
    });
    return `<section class="phead co"><div class="wrap"><span class="crumb">PANDUAN / Peta & Lokasi</span><h1>Peta & Lokasi</h1><p style="color:#E6E8FF">5 venue di Jakarta Pusat. Klik nomor untuk rute dari lokasimu.</p></div></section>${balang('#FD780F', '#1F3BFF', 24)}
      <section class="band"><div class="wrap"><div id="map" role="region" aria-label="Peta venue"></div>
      <div class="venues">${D.venues.map((v) => `<div class="venue"><span class="pin">${v.n}</span><h3>${v.name}</h3><span class="mut">${v.addr}</span><span style="color:var(--cobalt);font-weight:700">Terdekat: ${v.transit}</span><div class="chips"><a class="btn btn-black btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}">Rute ↗</a><a class="btn btn-ghost btn-sm" href="#venue-${v.n}" data-pin="${v.n}">Lihat di peta</a><a class="btn btn-soft btn-sm" href="/jadwal?venue=${v.id}">Jadwal</a></div></div>`).join('')}</div>
      <p class="note" style="margin-top:16px">Titik lokasi perkiraan, perlu dicek ulang tim.</p></div></section>`;
  };

  const simple = (crumb, title, sub, blocks) => `<section class="phead"><div class="wrap"><span class="crumb">${crumb}</span><h1>${title}</h1><p style="color:#A6A6B0;max-width:60ch">${sub}</p></div></section>
    <section class="band"><div class="wrap grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">${blocks.map(([id, h, p, img]) => `<article id="${id}" class="panel" style="display:grid;gap:10px">${img ? `<img src="${img}" alt="" style="border-radius:14px;aspect-ratio:16/9;object-fit:cover">` : ''}<h3>${h}</h3><p class="mut">${p}</p></article>`).join('')}</div></section>`;
  /* ---------- komponen bersama: orang, logo, subnav ---------- */
  const guestUrl = (name) => {
    const T = D.tamu; if (!T) return '';
    const n = name.toLowerCase().replace(/^dr\.?\s+/, '');
    for (const [k, path] of [['juri', 'judges'], ['pembicara', 'speakers'], ['mentor', 'mentors']]) { const p = T[k].find((x) => x.n.toLowerCase() === n); if (p) return `/festival-film-guest/${path}?tamu=${p.s}`; }
    return '';
  };
  const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const person = (p) => { const u = guestUrl(p.n); const inner = `${p.img ? `<img class="gph" src="${esc(p.img)}" alt="" loading="lazy">` : `<span class="gph noimg">${esc(initials(p.n))}</span>`}<b>${esc(p.n)}</b>${p.r ? `<span class="small mut">${esc(p.r)}</span>` : ''}${u ? '<span class="small more">Lihat profil →</span>' : ''}`; return u ? `<a class="guest" href="${u}">${inner}</a>` : `<div class="guest">${inner}</div>`; };
  const logos = (ls) => `<div class="logos">${ls.map((u) => `<span><img src="${esc(u)}" alt="${esc(decodeURIComponent(u.split('/').pop()).replace(/\.\w+$/, '').replace(/[-_]+/g, ' '))}" loading="lazy"></span>`).join('')}</div>`;
  const subnav = (items, cur, label) => `<nav class="subnav" aria-label="${label}"><div class="wrap">${items.map(([u, n]) => `<a href="${u}" ${u === cur ? 'aria-current="page"' : ''}>${esc(n)}</a>`).join('')}</div></nav>`;
  const paras = (ps) => ps.map((t) => `<p>${esc(t)}</p>`).join('');
  const notFound = (what, back, label) => `<section class="band"><div class="wrap"><h1>${what} tidak ditemukan</h1><p style="margin-top:12px"><a href="${back}">${label}</a></p></div></section>`;

  /* ---------- JFW Net ---------- */
  views['jfw-net'] = () => {
    const N = D.info.net; const path = location.pathname.replace(/\/$/, '');
    const slug = path.split('/')[2] || '';
    const NAV = [['/jfw-net', 'About'], ...N.sections.map((s) => ['/jfw-net/' + s.slug, s.name])];
    const evCard = (e) => `<a class="evcard" href="/jfw-net/${e.slug}"><img src="${esc(e.img)}" alt="" loading="lazy"><div><span class="small" style="color:var(--orange);font-weight:700">${e.kind === 'master-class' ? 'Masterclass' : 'Industry Talks'} · ${dayName(e.date)} · ${esc(e.time)}</span><b>${esc(e.title)}</b><span class="small mut">${esc(e.venue)} · ${esc(e.room)}</span></div></a>`;
    const head = (crumb, title, sub) => `<section class="phead"><div class="wrap"><span class="crumb"><a href="/jfw-net">JFW NET—INDUSTRY PROGRAM</a>${crumb ? ' / ' + esc(crumb) : ''}</span><h1>${esc(title)}</h1>${sub ? `<p style="color:#A6A6B0;max-width:62ch">${esc(sub)}</p>` : ''}</div></section>`;
    const note = '<p class="note" style="margin-top:32px">Isi dari JFWNET 2026 di jakartafilmweek.com, dipakai sebagai contoh sampai program 2027 diumumkan.</p>';

    if (!slug) {
      document.title = 'JFW Net · Jakarta Film Week 2027';
      return head('', 'JFW Net', 'Program industri Jakarta Film Week: lab, pitching, masterclass, talks, dan jejaring.') + subnav(NAV, '/jfw-net', 'JFW Net') +
        `<section class="band"><div class="wrap prose">${paras(N.about)}</div></section>
        <section class="band" style="padding-top:0"><div class="wrap"><div class="sec-h"><h2>Program</h2></div><div class="ngrid">${N.sections.map((s, i) => `<a class="ncard" href="/jfw-net/${s.slug}"><span class="nnum">${String(i + 1).padStart(2, '0')}</span><b>${esc(s.name)}</b><span class="small mut">${esc((s.text[0] || '').split('. ')[0])}.</span><span class="more">Buka ${esc(s.name)} →</span></a>`).join('')}</div></div></section>
        <section class="band" style="background:var(--black);color:#fff"><div class="wrap"><div class="sec-h"><h2>Masterclass dan talks</h2><a href="/jfw-net/industry-talks" style="color:var(--orange)">Semua talks →</a></div><div class="evgrid">${N.events.map(evCard).join('')}</div>${note}</div></section>`;
    }
    const sec = N.sections.find((s) => s.slug === slug);
    if (sec) {
      document.title = sec.name + ' · JFW Net · Jakarta Film Week 2027';
      const evs = sec.events ? N.events.filter((e) => e.kind === sec.events) : [];
      const EXTRA = { 'talents-hub': ['/jfw-net/story-development-session-what-makes-a-story-yours'], 'industry-talks': ['/jfw-net/industry-visit-vidio-super8mm'] }[slug] || [];
      const extra = EXTRA.filter((u) => D.pages && D.pages[u]).map((u) => pageCard({ t: D.pages[u].title, url: u, img: D.pages[u].hero, k: sec.name }));
      return head(sec.name, sec.name, '') + subnav(NAV, path, 'JFW Net') +
        `<section class="band"><div class="wrap"><div class="prose">${paras(sec.text)}</div>
        ${(sec.groups || []).map(([label, ps]) => `<div class="sec-h" style="margin-top:48px"><h2>${esc(label)}</h2><span class="small mut">${ps.length}</span></div>${'by' in (ps[0] || {}) ? `<div class="ggrid">${ps.map((p) => `<div class="guest"><img class="gph proj" src="${esc(p.img)}" alt="" loading="lazy"><b>${esc(p.n)}</b>${p.by ? `<span class="small mut">${esc(p.by)}</span>` : ''}</div>`).join('')}</div>` : `<div class="ggrid">${ps.map(person).join('')}</div>`}`).join('')}
        ${evs.length || extra.length ? `<div class="sec-h" style="margin-top:48px"><h2>Sesi</h2></div><div class="evgrid light">${evs.map(evCard).join('')}${extra.join('')}</div>` : ''}
        ${sec.logos && sec.logos.length ? `<div class="sec-h" style="margin-top:48px"><h2>Mitra</h2></div>${logos(sec.logos)}` : ''}${note}</div></section>`;
    }
    const e = N.events.find((x) => x.slug === slug);
    if (!e) return notFound('Halaman JFW Net', '/jfw-net', 'Kembali ke JFW Net');
    document.title = e.title + ' · JFW Net · Jakarta Film Week 2027';
    const kind = N.sections.find((s) => s.slug === e.kind);
    const v = D.venues.find((x) => x.name.toLowerCase() === e.venue.toLowerCase());
    const others = N.events.filter((x) => x.kind === e.kind && x.slug !== e.slug);
    return `<section class="fhero"><img class="bg" src="${esc(e.img)}" alt=""><div class="wrap"><span class="crumb"><a href="/jfw-net">JFW Net</a> / <a href="/jfw-net/${kind.slug}">${esc(kind.name)}</a></span><h1 style="font-size:clamp(30px,4.4vw,56px)">${esc(e.title)}</h1>
      <div class="chips"><span class="chip dk">${dayName(e.date, true)}</span><span class="chip dk">${esc(e.time)} WIB</span>${v ? `<a class="chip dk" href="/venue-location-map#venue-${v.n}">${esc(v.name)} ↗</a>` : `<span class="chip dk">${esc(e.venue)}</span>`}<span class="chip dk">${esc(e.room)}</span></div></div></section>
      <section class="band"><div class="wrap split"><div style="display:grid;gap:40px">${e.text.length ? `<div class="prose">${paras(e.text)}</div>` : ''}
        <div><h2 style="font-size:26px;margin-bottom:18px">Narasumber</h2><div class="ggrid">${e.speakers.map(person).join('')}</div></div>
        ${e.moderator.length ? `<div><h2 style="font-size:26px;margin-bottom:18px">Moderator</h2><div class="ggrid">${e.moderator.map(person).join('')}</div></div>` : ''}</div>
        <aside class="panel sticky"><h3 style="margin-bottom:14px">Waktu dan tempat</h3><p><b>${dayName(e.date, true)}</b><br>${esc(e.time)} WIB</p><p style="margin-top:10px">${esc(e.venue)}<br><span class="mut">${esc(e.room)}</span></p>${v ? `<a class="btn btn-black btn-sm" style="margin-top:16px" href="/venue-location-map#venue-${v.n}">Lihat di peta</a>` : ''}<p class="note" style="margin-top:16px">Pendaftaran dibuka menjelang festival. Tanggal dan tempat masih contoh dari edisi 2026.</p></aside></div></section>
      ${others.length ? `<section class="band" style="padding-top:0"><div class="wrap"><div class="sec-h"><h2>Sesi ${esc(kind.name)} lainnya</h2></div><div class="evgrid light">${others.map(evCard).join('')}</div></div></section>` : ''}`;
  };

  /* ---------- Halaman konten umum: Media, JFF, JFW360, Fringe, Katalog, Regulasi ---------- */
  const LIVE = 'https://jakartafilmweek.com';
  const ROUTES = /^\/($|films$|jadwal$|program(\/|$)|jakarta-500|venue-location-map$|about(\/|$)|festival-ambassador$|previous-edition$|festival-film-guest\/|jfw-net(\/(producers-lab|pitching|talents-hub|master-class|industry-talks|networking-night)$|$))/;
  const linkTo = (u) => {
    if (!u) return { href: '', ext: false };
    if (/^https?:/.test(u)) return { href: u, ext: true };
    const p = u.split('?')[0].split('#')[0];
    const ok = (D.pages && D.pages[p]) || ROUTES.test(p) || (p.startsWith('/film/') && film(p.slice(6))) || (p.startsWith('/jfw-net/') && D.info && D.info.net.events.some((e) => '/jfw-net/' + e.slug === p)) || p === '/galleries/gallery-details';
    return ok ? { href: u, ext: false } : { href: LIVE + u, ext: true };
  };
  const aTag = (u, inner, cls = '') => { const l = linkTo(u); return l.href ? `<a class="${cls}" href="${esc(l.href)}"${l.ext ? ' target="_blank" rel="noopener"' : ''}>${inner}${l.ext && !cls ? ' ↗' : ''}</a>` : `<div class="${cls}">${inner}</div>`; };
  const pageCard = (c) => { const l = linkTo(c.url); return aTag(c.url, `${c.img ? `<img src="${esc(c.img)}" alt="" loading="lazy">` : '<span class="ph-empty"></span>'}<div>${c.k ? `<span class="small" style="color:var(--orange);font-weight:700">${esc(c.k === 'film' ? 'Film' : c.k)}${l.ext ? ' ↗' : ''}</span>` : ''}<b>${esc(c.t)}</b>${c.m ? `<span class="small mut">${esc(c.m)}</span>` : ''}${c.d ? `<span class="small mut clamp3">${esc(c.d)}</span>` : ''}</div>`, 'evcard'); };
  const renderBlocks = (bs) => {
    let html = '', list = [];
    const flushList = () => { if (list.length) { html += `<ul class="plist">${list.join('')}</ul>`; list = []; } };
    bs.forEach((b) => {
      if (b[0] !== 'li') flushList();
      if (b[0] === 'p') html += `<p>${b[2] ? aTag(b[2], esc(b[1])) : esc(b[1])}</p>`;
      else if (b[0] === 'h') html += `<h2 class="ph2">${esc(b[1])}</h2>`;
      else if (b[0] === 'li') list.push(`<li>${b[2] ? aTag(b[2], esc(b[1])) : esc(b[1])}</li>`);
      else if (b[0] === 'img') html += `<figure class="pfig"><img src="${esc(b[1])}" alt="" loading="lazy">${b[2] ? `<figcaption>${esc(b[2])}</figcaption>` : ''}</figure>`;
      else if (b[0] === 'btn') html += `<p>${aTag(b[2], esc(b[1]), 'btn btn-black btn-sm')}</p>`;
      else if (b[0] === 'cards') html += `<div class="evgrid light wide">${b[1].map(pageCard).join('')}</div>`;
      else if (b[0] === 'people') html += `<div class="ggrid wide">${b[1].map(person).join('')}</div>`;
      else if (b[0] === 'gallery') html += `<div class="gal wide">${b[1].map(([u, c]) => `<a href="${esc(u.replace(/-\d+x\d+(\.\w+)$/, '$1'))}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="${esc(c || '')}" loading="lazy">${c ? `<span>${esc(c)}</span>` : ''}</a>`).join('')}</div>`;
    });
    flushList();
    return html;
  };

  views.halaman = () => {
    let path = location.pathname.replace(/\/$/, '');
    const P = D.pages || {};
    let pg = P[path];
    if (path === '/galleries/gallery-details') {
      const y = new URLSearchParams(location.search).get('y') || '2026'; const g = P['/galleries']; const bs = g.blocks; const i = bs.findIndex((b) => b[0] === 'h' && b[1].endsWith(y));
      pg = { ...g, title: 'Galeri Jakarta Film Week ' + y, blocks: i < 0 ? [] : bs.slice(i + 1, i + 2).concat([['btn', 'Semua galeri', '/galleries']]) };
    }
    if (!pg) return notFound('Halaman', '/', 'Kembali ke beranda');
    document.title = pg.title + ' · Jakarta Film Week 2027';
    const listPath = '/' + path.split('/')[1];
    const isMediaDetail = ['/article', '/press-release', '/feature'].includes(listPath) && path !== listPath;
    const kids = pg.subnav.filter(([, u]) => u !== path && u !== listPath && P[u]);
    const isRoot = pg.secUrl === path || (P[listPath] && listPath === path);
    const hasCards = pg.blocks.some((b) => b[0] === 'cards');
    const more = isMediaDetail ? (P[listPath].blocks.find((b) => b[0] === 'cards') || [0, []])[1].filter((c) => c.url !== path).slice(0, 3) : [];
    const listName = P[listPath] ? P[listPath].title : pg.sec;
    const crumb = `<a href="${pg.secUrl || listPath}">${esc(pg.sec)}</a>${path !== listPath && P[listPath] ? ` / <a href="${listPath}">${esc(listName)}</a>` : ''}`;
    return `<section class="phead ${pg.sec === 'Program' ? 'or' : ''}"><div class="wrap"><span class="crumb">${crumb}</span><h1 style="font-size:clamp(30px,4.6vw,58px);max-width:22ch">${esc(pg.title)}</h1>${pg.date ? `<p style="opacity:.8">${esc(pg.date)}</p>` : ''}</div></section>
      ${pg.subnav.length ? subnav(pg.subnav.map(([n, u]) => [u, n]), pg.subnav.some(([, u]) => u === path) ? path : listPath, pg.title) : ''}
      <section class="band"><div class="wrap">${pg.hero ? `<img class="phero" src="${esc(pg.hero)}" alt="" loading="lazy">` : ''}
        <div class="prose pbody">${renderBlocks(pg.blocks) || '<p class="mut">Detail menyusul.</p>'}</div>
        ${isRoot && !hasCards && kids.length ? `<div class="evgrid light" style="margin-top:32px">${kids.map(([n, u]) => pageCard({ t: n, url: u, img: P[u].hero || ((P[u].blocks.find((b) => b[0] === 'cards') || [0, [{}]])[1][0].img) || '', k: pg.title })).join('')}</div>` : ''}
        ${more.length ? `<div class="sec-h" style="margin-top:56px"><h2>${esc(listName)} lainnya</h2><a href="${listPath}">Semua ${esc(listName.toLowerCase())} →</a></div><div class="evgrid light">${more.map(pageCard).join('')}</div>` : ''}
        <p class="note" style="margin-top:36px">Isi dari Jakarta Film Week 2026 di jakartafilmweek.com, dipakai sebagai contoh. <a href="${esc(pg.src)}" target="_blank" rel="noopener">Lihat versi asli ↗</a></p></div></section>`;
  };

  /* ---------- Tentang ---------- */
  views.tentang = () => {
    const A = D.info.about; const path = location.pathname.replace(/\/$/, '') || '/about';
    const FW = A.forewords; const FWK = FW.find((f) => f.slug === 'foreword-by-the-jakarta-provincial-office') || FW[0];
    const NAV = [['/about', 'Tentang festival'], ['/about/' + FWK.slug, 'Pengantar'], ['/festival-ambassador', 'Duta'], ['/about/partners', 'Rekanan'], ['/about/organizer-team', 'Penyelenggara'], ['/previous-edition', 'Edisi sebelumnya']];
    const head = (title, sub) => `<section class="phead or"><div class="wrap"><span class="crumb"><a href="/about">TENTANG</a>${title !== 'Tentang Jakarta Film Week' ? ' / ' + esc(title) : ''}</span><h1>${esc(title)}</h1>${sub ? `<p style="max-width:62ch">${esc(sub)}</p>` : ''}</div></section>${balang('#000', '#FD780F', 18)}`;
    const nav = (cur) => subnav(NAV, cur, 'Tentang');
    const note = (t) => `<p class="note" style="margin-top:32px">${t || 'Isi dari Jakarta Film Week 2026 di jakartafilmweek.com, dipakai sebagai contoh.'}</p>`;
    const fw = FW.find((f) => path === '/about/' + f.slug);

    if (path === '/about') {
      document.title = 'Tentang · Jakarta Film Week 2027';
      const cards = [['/about/' + FWK.slug, 'Kata pengantar', `${FW.length} sambutan untuk festival.`], ['/festival-ambassador', 'Duta festival', `${A.ambassador.name} dan duta dari edisi sebelumnya.`], ['/about/partners', 'Rekanan', 'Lembaga dan mitra yang mendukung festival.'], ['/about/organizer-team', 'Penyelenggara', 'Komite dan kru festival.'], ['/previous-edition', 'Edisi sebelumnya', `${A.editions.length} edisi, 2021 sampai 2025.`], ['/jfw-net', 'JFW Net', 'Program industri festival.']];
      return head('Tentang Jakarta Film Week', 'Festival film internasional Jakarta.') + nav('/about') +
        `<section class="band"><div class="wrap split"><div class="prose">${paras(A.intro)}</div><img src="${esc(A.kv)}" alt="" style="border-radius:20px" loading="lazy"></div></section>
        <section class="band" style="background:var(--cobalt);color:#fff"><div class="wrap split"><div><span class="badge">Tema 2026</span><h2 style="font-size:clamp(40px,6vw,80px);margin:14px 0 18px;color:var(--yellow)">${esc(A.theme.name)}</h2><div class="prose" style="color:#E6E8FF">${paras(A.theme.text)}</div></div><img src="${esc(A.theme.img)}" alt="" style="border-radius:20px" loading="lazy"></div></section>
        <section class="band"><div class="wrap"><div class="ngrid">${cards.map(([u, n, d]) => `<a class="ncard" href="${u}"><b>${esc(n)}</b><span class="small mut">${esc(d)}</span><span class="more">Buka →</span></a>`).join('')}</div></div></section>
        <section class="band" style="padding-top:0"><div class="wrap grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
          <article id="katalog" class="panel" style="display:grid;gap:10px"><h3>Katalog program</h3><p class="mut">Katalog lengkap film dan jadwal festival. Versi 2027 terbit menjelang festival.</p><a class="btn btn-black btn-sm" style="width:max-content" href="/films">Lihat daftar film</a></article>
          <article id="merchandise" class="panel" style="display:grid;gap:10px"><h3>Merchandise</h3><p class="mut">Merchandise resmi festival tersedia di venue selama festival berlangsung.</p><a class="btn btn-black btn-sm" style="width:max-content" href="/venue-location-map">Lihat lokasi venue</a></article></div>${note()}</section>`;
    }
    if (fw) {
      document.title = 'Kata Pengantar · Jakarta Film Week 2027';
      return head('Kata pengantar', '') + nav('/about/' + FWK.slug) +
        `<section class="band"><div class="wrap fwrap"><nav class="fwtabs" aria-label="Kata pengantar">${FW.map((f) => `<a href="/about/${f.slug}" ${f === fw ? 'aria-current="page"' : ''}><b>${esc(f.name)}</b><span class="small">${esc(f.title)}</span></a>`).join('')}</nav>
        <article><img src="${esc(fw.img)}" alt="" style="border-radius:20px;aspect-ratio:16/9;object-fit:cover;width:100%" loading="lazy"><h2 style="margin:24px 0 4px">${esc(fw.name)}</h2><p class="mut" style="margin-bottom:20px">${esc(fw.title)}</p><div class="prose">${paras(fw.text)}</div>${note()}</article></div></section>`;
    }
    if (path === '/festival-ambassador') {
      document.title = 'Duta Festival · Jakarta Film Week 2027';
      const d = A.ambassador;
      return head('Duta festival', '') + nav(path) +
        `<section class="band"><div class="wrap split"><div><span class="badge">Duta festival ${d.year}</span><h2 style="margin:14px 0 18px">${esc(d.name)}</h2><div class="prose"><p>${esc(d.bio)}</p></div></div><img src="${esc(d.img)}" alt="" style="border-radius:20px" loading="lazy"></div></section>
        <section class="band" style="padding-top:0"><div class="wrap"><div class="sec-h"><h2>Duta edisi sebelumnya</h2></div><div class="evgrid light">${d.past.map(([y, n, im]) => `<a class="evcard" href="/previous-edition?filter=${y}"><img src="${esc(im)}" alt="" loading="lazy"><div><span class="small" style="color:var(--orange);font-weight:700">Duta festival ${y}</span><b>${esc(n)}</b><span class="small mut">Lihat edisi ${y} →</span></div></a>`).join('')}</div>${note()}</div></section>`;
    }
    if (path === '/about/partners') {
      document.title = 'Rekanan · Jakarta Film Week 2027';
      return head('Rekanan', 'Lembaga dan mitra yang mendukung Jakarta Film Week.') + nav(path) +
        `<section class="band"><div class="wrap">${A.partners.map(([label, ls]) => `<div class="sec-h" style="margin-top:28px"><h2 style="font-size:24px">${esc(label)}</h2></div>${logos(ls)}`).join('')}${note('Sebagian logo rekanan Jakarta Film Week 2026 dari jakartafilmweek.com, dipakai sebagai contoh.')}</div></section>`;
    }
    if (path === '/about/organizer-team') {
      document.title = 'Penyelenggara · Jakarta Film Week 2027';
      return head('Penyelenggara', 'Komite Jakarta Film Week.') + nav(path) +
        `<section class="band"><div class="wrap"><div class="ggrid">${A.team.map(person).join('')}</div>${note('Komite Jakarta Film Week 2026 dari jakartafilmweek.com.')}</div></section>`;
    }
    if (path === '/previous-edition') {
      document.title = 'Edisi Sebelumnya · Jakarta Film Week 2027';
      const y = +new URLSearchParams(location.search).get('filter') || A.editions[0].year;
      const e = A.editions.find((x) => x.year === y) || A.editions[0];
      const fmt = (n) => n.toLocaleString('id-ID');
      return head('Edisi sebelumnya', '') + nav(path) +
        `<section class="band"><div class="wrap"><div class="chips" role="group" aria-label="Pilih tahun" style="margin-bottom:28px">${A.editions.map((x) => `<a class="chip ${x === e ? 'on' : ''}" href="/previous-edition?filter=${x.year}" ${x === e ? 'aria-current="page"' : ''}>${x.year}</a>`).join('')}</div>
        <div class="split"><div><span class="badge">Jakarta Film Week ${e.year}</span><h2 style="font-size:clamp(36px,5vw,64px);margin:14px 0 18px">${esc(e.theme)}</h2><div class="prose">${paras(e.desc)}</div></div><img src="${esc(e.img)}" alt="" style="border-radius:20px" loading="lazy"></div>
        <div class="stats">${e.stats.map(([n, l]) => `<div><b>${fmt(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
        ${e.awards.length ? `<div class="sec-h" style="margin-top:48px"><h2>Pemenang</h2><span class="small mut">Buka di jakartafilmweek.com</span></div><div class="evgrid light">${e.awards.map((a) => `<a class="evcard" href="https://jakartafilmweek.com/film/${a.slug}" target="_blank" rel="noopener"><img src="${esc(a.img)}" alt="" loading="lazy"><div><span class="small" style="color:var(--orange);font-weight:700">${esc(a.prog)}</span><b>${esc(a.title)}</b><span class="small mut">Lihat film ↗</span></div></a>`).join('')}</div>` : ''}${note()}</div></section>`;
    }
    return notFound('Halaman', '/about', 'Kembali ke Tentang');
  };
  /* ---------- Tamu undangan: juri, pembicara, mentor ---------- */
  views.juri = () => {
    const T = D.tamu;
    const TABS = [['juri', 'Juri', '/festival-film-guest/judges', 'Juri untuk tiap penghargaan Jakarta Film Week 2027.'], ['pembicara', 'Pembicara', '/festival-film-guest/speakers', 'Pembicara talks, masterclass, dan forum JFW Net.'], ['mentor', 'Mentor', '/festival-film-guest/mentors', 'Mentor Jakarta Film Fund dan program JFW Net, beserta moderator.']];
    const tab = TABS.find((t) => location.pathname.startsWith(t[2])) || TABS[0];
    const list = T[tab[0]];
    const awName = (k) => (T.awards.find((a) => a[0] === k) || [])[1] || '';
    const sub = (p) => [p.r, p.a && awName(p.a)].filter(Boolean).join(' · ');
    const initials = (n) => n.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    const pic = (p, cls) => p.img ? `<img class="${cls}" src="${p.img}" alt="" loading="lazy">` : `<span class="${cls} noimg" aria-hidden="true">${esc(initials(p.n))}</span>`;
    const q = new URLSearchParams(location.search);
    let cat = tab[0] === 'juri' && T.awards.some((a) => a[0] === q.get('category')) ? q.get('category') : '';

    const setUrl = (k, v) => { const u = new URL(location.href); v ? u.searchParams.set(k, v) : u.searchParams.delete(k); history.replaceState(null, '', u); };
    const grid = () => {
      const shown = list.filter((p) => !cat || p.a === cat);
      return shown.map((p) => `<button class="guest" data-guest="${p.s}" aria-haspopup="dialog">${pic(p, 'gph')}<b>${esc(p.n)}</b><span class="small mut">${esc(sub(p))}</span></button>`).join('');
    };
    const chips = () => tab[0] !== 'juri' ? '' : `<div class="chips gchips" role="group" aria-label="Saring menurut penghargaan">${[['', 'Semua', list.length], ...T.awards.map(([k, n]) => [k, n, list.filter((p) => p.a === k).length])].map(([k, n, c]) => `<button class="chip" data-cat="${k}" aria-pressed="${k === cat}">${esc(n)} <span class="cnt">${c}</span></button>`).join('')}</div>`;

    let lastFocus = null;
    const open = (s) => {
      const p = list.find((x) => x.s === s); if (!p) return;
      lastFocus = document.activeElement;
      const bio = p.bio ? p.bio.split(/\n+/).map((t) => `<p>${esc(t)}</p>`).join('') : '<p class="mut">Profil lengkap menyusul.</p>';
      const g = $('#gsheet');
      g.innerHTML = `<div class="gs-panel" role="dialog" aria-modal="true" aria-labelledby="gs-name"><span class="gs-handle" aria-hidden="true"></span><button class="gs-x" data-gclose aria-label="Tutup profil">✕</button>
        <div class="gs-head">${pic(p, 'gs-ph')}<div><h2 id="gs-name">${esc(p.n)}</h2><p class="gs-role">${esc(sub(p))}</p></div></div>
        <div class="gs-bio">${bio}</div>${p.k.length ? `<h3 class="gs-k">Karya</h3><ul class="gs-list">${p.k.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}</div>`;
      g.hidden = false; document.documentElement.classList.add('locked');
      requestAnimationFrame(() => g.classList.add('open'));
      $('.gs-x', g).focus(); setUrl('tamu', s);
    };
    const close = () => {
      const g = $('#gsheet'); if (g.hidden) return;
      g.classList.remove('open'); document.documentElement.classList.remove('locked'); setUrl('tamu', '');
      setTimeout(() => { g.hidden = true; g.innerHTML = ''; }, 200);
      if (lastFocus) lastFocus.focus();
    };

    setTimeout(() => {
      const root = $('#app');
      root.addEventListener('click', (e) => {
        const c = e.target.closest('[data-cat]');
        if (c) { cat = c.dataset.cat; setUrl('category', cat); $('.gchips').outerHTML = chips(); $('#ggrid').innerHTML = grid(); return; }
        const b = e.target.closest('[data-guest]'); if (b) return open(b.dataset.guest);
        if (e.target.closest('[data-gclose]') || e.target.id === 'gsheet') close();
      });
      document.addEventListener('keydown', (e) => {
        const g = $('#gsheet'); if (g.hidden) return;
        if (e.key === 'Escape') close();
        if (e.key === 'Tab') { const f = [...g.querySelectorAll('button,a[href]')]; if (f.length === 1) { e.preventDefault(); f[0].focus(); } }
      });
      if (q.get('tamu')) open(q.get('tamu'));
    });

    return `<section class="phead ye"><div class="wrap"><span class="crumb">TAMU UNDANGAN / ${tab[1]}</span><h1>${tab[1]}</h1><p style="max-width:60ch">${tab[3]}</p>
      <nav class="gtabs" aria-label="Tamu undangan">${TABS.map((t) => `<a href="${t[2]}" ${t === tab ? 'aria-current="page"' : ''}>${t[1]}</a>`).join('')}</nav></div></section>${balang('#000', '#FFD23F', 18)}
      <section class="band"><div class="wrap">${chips()}<div id="ggrid" class="ggrid">${grid()}</div>
      <p class="note" style="margin-top:28px">Daftar tamu Jakarta Film Week 2026 dari jakartafilmweek.com, dipakai sebagai contoh sampai tamu 2027 diumumkan.</p></div></section>
      <div id="gsheet" class="gsheet" hidden></div>`;
  };
  views.artikel = () => simple('MEDIA & PUBLIKASI', 'Kabar', 'Siaran press, artikel, feature, dan galeri foto.', [['siaran-press', 'Siaran Press', 'Rilis resmi festival.', D.gallery[2]], ['artikel', 'Artikel', 'Liputan dan ulasan program.', D.gallery[0]], ['feature', 'Feature', 'Cerita di balik film.', null], ['galeri', 'Galeri Foto', 'Foto dari setiap edisi.', D.gallery[3]]]);

  function render() {
    if (views[page]) app.innerHTML = views[page]();
    else if (window.JFWPAGE) window.JFWPAGE();
    updateCounts();
  }
  window.JFWAPP.render = render;
  render();
})();
