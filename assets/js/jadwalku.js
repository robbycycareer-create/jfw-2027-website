/* Jadwalku: langkah 2 (/films/jadwalku) dan langkah 3 (/films/jadwalku/bagikan).
   Hasil akhir berupa JPG 1080 × 1920 yang digambar di <canvas>. */
(() => {
  const A = window.JFWAPP; const { D, S, film, prog, venue, sess, sessOf, DAYS, dayName, esc, J, toast, balang } = A;
  const $ = (s, r = document) => r.querySelector(s);
  const page = document.body.dataset.page;
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

  /* Link bagikan: ?ids=s01,s05 memuat jadwal orang lain tanpa menimpa punyamu. */
  const shared = new URLSearchParams(location.search).get('ids');
  const sharedIds = shared ? shared.split(',').filter((id) => sess(id)) : null;

  function planned() {
    const o = sharedIds ? Object.fromEntries(sharedIds.map((id) => [sess(id).f, id])) : J.all();
    const scheduled = Object.entries(o).filter(([, id]) => id).map(([f, id]) => sess(id)).filter(Boolean)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    const pending = Object.entries(o).filter(([, id]) => !id).map(([f]) => f).filter(film);
    scheduled.forEach((s) => (s.clash = scheduled.filter((o2) => o2 !== s && o2.date === s.date && toMin(o2.time) < toMin(s.time) + s.dur && toMin(s.time) < toMin(o2.time) + o2.dur)));
    return { scheduled, pending };
  }
  const status = (s) => {
    const start = new Date(`${s.date}T${s.time}:00+07:00`), end = new Date(start.getTime() + s.dur * 6e4), now = new Date();
    if (now > end) return '<span class="st selesai">SELESAI</span>';
    if (now >= start) return '<span class="st live">SEDANG TAYANG</span>';
    return '<span class="st nanti">NANTI</span>';
  };
  const shareLink = () => { const ids = planned().scheduled.map((s) => s.id).join(','); return `${location.origin}/films/jadwalku${ids ? '?ids=' + ids : ''}`; };

  function viewJadwalku() {
    const { scheduled, pending } = planned();
    const days = [...new Set(scheduled.map((s) => s.date))];
    const total = scheduled.length + pending.length;
    return `<section class="phead or"><div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px">
      <div style="display:grid;gap:10px"><span class="crumb">Langkah 2 dari 3 · <a href="/films">← Tambah film lagi</a></span><h1>${sharedIds ? 'Jadwal teman' : 'Jadwalku'}</h1><p><b>${total} film</b> · ${sharedIds ? 'dibagikan lewat link' : 'tersimpan di browser ini, tanpa login'}</p></div>
      ${sharedIds ? `<button class="btn btn-black" data-copyshared>Simpan ke Jadwalku</button>` : total ? `<a class="btn btn-black" href="/films/jadwalku/bagikan">Bagikan →</a>` : ''}</div></section>
      <section class="band" style="border-radius:32px 32px 0 0;margin-top:-24px;background:#fff;position:relative"><div class="wrap split"><div>
      ${!total ? `<div class="panel" style="text-align:center;display:grid;gap:14px;justify-items:center"><h3>Jadwalku masih kosong</h3><p class="mut">Tap + di poster film untuk mulai menyusun tontonanmu.</p><a class="btn btn-orange" href="/films">Pilih film</a></div>` : ''}
      ${days.map((d) => `<div class="jk-day"><h3>${dayName(d)}</h3><i></i><span class="small mut">${dayName(d, true)}</span></div>${scheduled.filter((s) => s.date === d).map((s) => { const f = film(s.f), v = venue(s.v); return `<div class="jk-row ${s.clash.length ? 'clash' : ''}"><img src="${D.img(f.img)}" alt=""><div style="min-width:0"><a href="/film/${f.slug}" class="ttl" style="display:block;text-decoration:none">${esc(f.title)}</a><div class="small">${status(s)}<b>${s.time.replace(':', '.')}</b> <span class="mut">${v.name} · ${esc(s.studio)}</span></div>${s.clash.length ? `<div class="warn">⚠ Bentrok dengan ${s.clash.map((c) => esc(film(c.f).title)).join(', ')}. Pilih satu.</div>` : ''}</div><div style="display:flex;gap:8px;align-items:center">${sharedIds ? '' : `<button class="add on" data-rm="${f.slug}" aria-label="Hapus ${esc(f.title)} dari Jadwalku">✓</button>`}${s.seat === 'habis' ? '<span class="soldout">Habis</span>' : `<a class="btn btn-sm btn-black" href="${D.ticketUrl}" target="_blank" rel="noopener">Tiket ↗</a>`}</div></div>`; }).join('')}`).join('')}
      ${pending.length ? `<div class="jk-day"><h3 style="color:var(--cobalt)">Belum dijadwalkan</h3><i></i></div>${pending.map((slug) => { const f = film(slug); return `<div class="jk-row" style="background:var(--soft)"><img src="${D.img(f.img)}" alt=""><div><span class="ttl" style="display:block">${esc(f.title)}</span><label class="small mut">Pilih jam: <select data-pick="${slug}" class="search" style="min-height:40px;display:inline-flex;width:auto;margin-left:6px"><option value="">—</option>${sessOf(slug).map((s) => `<option value="${s.id}">${dayName(s.date)} ${s.time.replace(':', '.')} · ${venue(s.v).short}</option>`).join('')}</select></label></div><button class="add on" data-rm="${slug}" aria-label="Hapus">✓</button></div>`; }).join('')}` : ''}
      </div>
      ${total && !sharedIds ? `<aside class="panel sticky" style="display:grid;gap:14px"><span class="eyebrow">LANGKAH 3 DARI 3</span><h2 style="font-size:28px">Siap dipamerin?</h2><p class="mut">Jadwalmu jadi kartu story 9:16 dalam format JPG. Simpan, kirim ke Instagram, atau bagikan link.</p><a class="btn btn-orange" href="/films/jadwalku/bagikan">Bagikan jadwal →</a><div class="chips"><button class="btn btn-sm btn-soft" data-ics>Ke kalender</button><button class="btn btn-sm btn-soft" data-copy>Salin link</button></div></aside>` : ''}
      </div></section>`;
  }

  /* ---------- kartu story (canvas → JPG) ---------- */
  function drawStory(canvas, day) {
    const W = 1080, H = 1920; canvas.width = W; canvas.height = H; const c = canvas.getContext('2d');
    const { scheduled } = planned(); const list = scheduled.filter((s) => !day || s.date === day);
    c.fillStyle = '#1F3BFF'; c.fillRect(0, 0, W, H);
    // ornamen bunga (kembang) dan lingkaran
    const flower = (x, y, r, col) => { c.fillStyle = col; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; c.beginPath(); c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.45, 0, 7); c.fill(); } c.fillStyle = '#FFD23F'; c.beginPath(); c.arc(x, y, r * 0.5, 0, 7); c.fill(); };
    flower(130, 160, 60, '#E4252B'); flower(950, 260, 80, '#FD780F'); flower(880, 90, 36, '#FFFFFF'); flower(180, 420, 30, '#FFFFFF');
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 3; for (let r = 120; r < 900; r += 60) { c.beginPath(); c.arc(540, 1960, r, Math.PI, 0); c.stroke(); }
    // logo teks
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(340, 120, 400, 150, 28); c.fill();
    c.fillStyle = '#FD780F'; c.font = '700 44px Unbounded'; c.textAlign = 'center'; c.fillText('JAKARTA', 540, 182); c.fillText('FILM WEEK', 540, 236);
    // chip
    const chip = (txt, y, bg) => { c.font = '800 36px Urbanist'; const w = c.measureText(txt).width + 70; c.fillStyle = bg; c.beginPath(); c.roundRect(540 - w / 2, y, w, 70, 35); c.fill(); c.fillStyle = '#000'; c.fillText(txt, 540, y + 48); };
    chip('JADWALKU', 340, '#FFD23F'); chip('OTW JADI SINEFIL HARIAN', 426, '#FD780F');
    c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = '800 40px Urbanist';
    c.fillText(day ? dayName(day, true) + ' 2027' : D.festival.dates, 90, 600);
    let y = 680; const max = day ? 8 : 9;
    list.slice(0, max).forEach((s) => {
      const f = film(s.f); c.fillStyle = '#FFD23F'; c.font = '800 44px Urbanist'; c.fillText(s.time.replace(':', '.'), 90, y);
      if (!day) { c.fillStyle = '#C9CCFF'; c.font = '700 26px Urbanist'; c.fillText(dayName(s.date).toUpperCase(), 90, y + 40); }
      c.fillStyle = '#fff'; c.font = '800 38px Urbanist'; let t = f.title.toUpperCase(); while (c.measureText(t).width > 560 && t.length > 4) t = t.slice(0, -2); if (t !== f.title.toUpperCase()) t = t.trim() + '…'; c.fillText(t, 250, y);
      c.textAlign = 'right'; c.fillStyle = '#C9CCFF'; c.font = '700 30px Urbanist'; c.fillText(venue(s.v).short.toUpperCase(), 990, y); c.textAlign = 'left';
      c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(90, y + (day ? 32 : 62), 900, 3); y += day ? 110 : 130;
    });
    if (!list.length) { c.fillStyle = '#fff'; c.font = '700 40px Urbanist'; c.fillText('Belum ada film di hari ini.', 90, 700); }
    if (list.length > max) { c.fillStyle = '#C9CCFF'; c.font = '700 32px Urbanist'; c.fillText(`+${list.length - max} film lagi di Jadwalku`, 90, y); }
    c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '700 34px Urbanist'; c.fillText('jakartafilmweek.com/films/jadwalku', 540, H - 140);
    c.fillStyle = '#FD780F'; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, H); c.lineTo(x + 30, H - 60); c.lineTo(x + 60, H); c.fill(); }
  }

  function viewBagikan() {
    const { scheduled } = planned(); const days = [...new Set(scheduled.map((s) => s.date))];
    let day = new URLSearchParams(location.search).get('hari'); if (day && !days.includes(day)) day = null; if (!day && days.length) day = days[0];
    setTimeout(async () => {
      try { await document.fonts.load('700 44px Unbounded'); await document.fonts.load('800 40px Urbanist'); } catch {}
      const cv = $('#story'); const redraw = () => { drawStory(cv, day); const u = new URL(location); day ? u.searchParams.set('hari', day) : u.searchParams.delete('hari'); history.replaceState(null, '', u); };
      redraw();
      $('#days').addEventListener('click', (e) => { const b = e.target.closest('[data-day]'); if (!b) return; day = b.dataset.day || null; document.querySelectorAll('#days .chip').forEach((x) => x.classList.toggle('on', x === b)); redraw(); });
      const blob = () => new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.92));
      const name = `jadwalku-jfw-2027${day ? '-' + day : ''}.jpg`;
      const download = async () => { const b = await blob(); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
      $('[data-save]').addEventListener('click', async () => { await download(); toast('JPG tersimpan. Cek folder unduhan atau galeri.'); });
      $('[data-ig]').addEventListener('click', async () => {
        const b = await blob(); const file = new File([b], name, { type: 'image/jpeg' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: 'Jadwalku · Jakarta Film Week 2027' }); return; } catch (e) { if (e.name === 'AbortError') return; } }
        await download(); toast('JPG tersimpan. Unggah dari galeri ke Instagram Story.');
      });
    });
    return `<section class="phead or"><div class="wrap"><span class="crumb">Langkah 3 dari 3 · <a href="/films/jadwalku">← Kembali ke Jadwalku</a></span><h1>Bagikan</h1></div></section>
      <section class="band"><div class="wrap share-wrap">
      ${scheduled.length ? `<div class="chips" id="days" style="justify-content:center"><button class="chip ${!day ? 'on' : ''}" data-day="">Semua hari</button>${days.map((d) => `<button class="chip ${d === day ? 'on' : ''}" data-day="${d}">${dayName(d)}</button>`).join('')}</div>
      <canvas id="story" width="1080" height="1920" role="img" aria-label="Kartu story Jadwalku"></canvas>
      <p class="small mut">JPG 1080 × 1920, pas untuk Instagram Story</p>
      <div class="share-acts"><button class="btn btn-ghost" data-save>Simpan JPG</button><button class="btn btn-orange" data-ig>Ke Instagram</button></div>
      <div class="share-more"><button class="btn btn-sm btn-soft" data-copy>Salin link</button><button class="btn btn-sm btn-soft" data-ics>Ke kalender</button><a class="btn btn-sm btn-soft" href="https://wa.me/?text=${encodeURIComponent('Jadwal JFW 2027 gue: ' + shareLink())}" target="_blank" rel="noopener">Ke teman (WhatsApp)</a></div>`
      : `<div class="panel" style="text-align:center;display:grid;gap:14px;justify-items:center"><h3>Belum ada film yang dijadwalkan</h3><p class="mut">Pilih jam tayang film di Jadwalku dulu.</p><a class="btn btn-orange" href="/films/jadwalku">Ke Jadwalku</a></div>`}
      </div></section>`;
  }

  /* kalender .ics */
  function ics() {
    const { scheduled } = planned(); const pad = (n) => String(n).padStart(2, '0');
    const fmt = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
    const ev = scheduled.map((s) => { const st = new Date(`${s.date}T${s.time}:00+07:00`), en = new Date(st.getTime() + s.dur * 6e4), v = venue(s.v); return `BEGIN:VEVENT\r\nUID:${s.id}@jfw2027\r\nDTSTAMP:${fmt(new Date())}\r\nDTSTART:${fmt(st)}\r\nDTEND:${fmt(en)}\r\nSUMMARY:${film(s.f).title} · JFW 2027\r\nLOCATION:${v.name}, ${s.studio}\r\nEND:VEVENT`; }).join('\r\n');
    const blob = new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//JFW 2027//Jadwalku//ID\r\n${ev}\r\nEND:VCALENDAR`], { type: 'text/calendar' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'jadwalku-jfw-2027.ics'; a.click();
  }

  document.addEventListener('click', async (e) => {
    const rm = e.target.closest('[data-rm]'); if (rm) { J.remove(rm.dataset.rm); toast('Dihapus dari Jadwalku'); A.render(); return; }
    if (e.target.closest('[data-copy]')) { try { await navigator.clipboard.writeText(shareLink()); toast('Link disalin'); } catch { prompt('Salin link ini:', shareLink()); } }
    if (e.target.closest('[data-ics]')) ics();
    if (e.target.closest('[data-copyshared]')) { sharedIds.forEach((id) => J.set(sess(id).f, id)); location.href = '/films/jadwalku'; }
  });
  document.addEventListener('change', (e) => { const p = e.target.closest('[data-pick]'); if (p && p.value) { J.set(p.dataset.pick, p.value); toast('Jam dipilih'); A.render(); } });

  window.JFWPAGE = () => { $('#app').innerHTML = page === 'bagikan' ? viewBagikan() : viewJadwalku(); };
  A.render();
})();
