/* Data contoh JFW 2027.
   Judul, gambar, dan program diambil dari film JFW 2026 di jakartafilmweek.com sebagai contoh.
   Jadwal, harga, dan kursi adalah data contoh: ganti dengan data resmi sebelum tayang. */

const UP = 'https://jakartafilmweek.com/wp-content/uploads/';

window.JFW = {
  festival: { name: 'Jakarta Film Week 2027', dates: '21–25 Oktober 2027', start: '2027-10-21T13:00:00+07:00' },

  menu: [
    ['TENTANG', [['Tentang festival', '/about'], ['Pengantar', '/about#pengantar'], ['Duta', '/about#duta'], ['Rekanan', '/about#rekanan'], ['Penyelenggara', '/about#penyelenggara'], ['Edisi sebelumnya', '/about#edisi']]],
    ['PROGRAM', [['Film', '/films'], ['Program', '/program'], ['Jakarta Film Fund', '/program/jakarta-film-fund-2026'], ['JFW360 × Vidio', '/program/jfw360-x-vidio'], ['Jakarta 500', '/jakarta-500']]],
    ['JFW NET—INDUSTRY PROGRAM', [['About', '/jfw-net'], ['Producers Lab', '/jfw-net#producers-lab'], ['Pitching Forum', '/jfw-net#pitching'], ['Talents Hub', '/jfw-net#talents-hub'], ['Masterclass', '/jfw-net#masterclass'], ['Industry Talk', '/jfw-net#industry-talk'], ['Networking Night', '/jfw-net#networking-night']]],
    ['TAMU UNDANGAN', [['Juri', '/festival-film-guest/judges'], ['Pembicara', '/festival-film-guest/judges#pembicara'], ['Mentor', '/festival-film-guest/judges#mentor']]],
    ['PANDUAN', [['Jadwal & Tiket', '/jadwal'], ['Peta & Lokasi', '/venue-location-map'], ['Katalog Program', '/about#katalog'], ['Merchandise', '/about#merchandise']]],
    ['MEDIA & PUBLIKASI', [['Siaran Press', '/article#siaran-press'], ['Artikel', '/article'], ['Feature', '/article#feature'], ['Galeri Foto', '/article#galeri']]]
  ],

  groups: [
    ['kompetisi', 'Kompetisi'], ['spesial', 'Program spesial'], ['kolaborasi', 'Kolaborasi'], ['fringe', 'Fringe Event']
  ],

  programs: [
    { slug: 'global-feature-competition-2026', name: 'Global Feature Competition', group: 'kompetisi', img: '2026/10/Still-CFTS-Salome-Chabert.png', desc: 'Film panjang dari berbagai negara bersaing untuk Global Feature Award.' },
    { slug: 'global-short-competition-2026', name: 'Global Short Competition', group: 'kompetisi', img: '2026/09/Potret_Preview-02_Stills_1.27.1.png', desc: 'Film pendek pilihan dari seluruh dunia.' },
    { slug: 'global-animation-competition-2026', name: 'Global Animation Competition', group: 'kompetisi', img: '2026/09/2.png', desc: 'Animasi pendek dan panjang dalam kompetisi.' },
    { slug: 'family-time-2026', name: 'Family Time', group: 'spesial', img: '2026/10/Papaya-stills5_300dpi.png', desc: 'Film yang bisa ditonton bersama keluarga.' },
    { slug: 'classique-jakarta-masa-ke-masa-2026', name: 'Classique: Jakarta masa ke masa', group: 'spesial', img: '2026/10/Blok-M-Bakal-Lokasi-Mejeng-1024x576-1.jpg', desc: 'Film-film yang merekam Jakarta dari dekade ke dekade.', j500: true },
    { slug: 'herstory-2026', name: 'Herstory', group: 'spesial', img: '2026/09/Tinah-Buys-Cigarettes-still-photo-1.png', desc: 'Cerita dari sudut pandang perempuan.' },
    { slug: 'jfw360-x-vidio', name: 'JFW360 × Vidio', group: 'kolaborasi', img: '2026/09/1.jpg', desc: 'Film pilihan yang bisa ditonton kapan saja di Vidio.' },
    { slug: 'jakarta-film-fund-2026', name: 'Jakarta Film Fund', group: 'kolaborasi', img: '2026/09/DoC-3.png', desc: 'Film pendek karya sineas muda Jakarta, hasil program Jakarta Film Fund.' },
    { slug: 'talks', name: 'Talks', group: 'fringe', img: '2026/10/Masterclass-with-Neo-Sora-moderated-by-Tumpal-Tampubolon-1-1024x683.jpg', desc: 'Diskusi bersama pembuat film.' },
    { slug: 'emergency-broadcast-2026', name: 'Emergency Broadcast', group: 'fringe', img: '2026/09/THK_PREVIEW-04_STILLS_1.58.png', desc: 'Cerita sebagai bentuk perlawanan.' }
  ],

  films: [
    { slug: 'rose', title: 'Rose', year: 2026, program: 'global-feature-competition-2026', img: '2026/10/001.jpg', rating: '17+' },
    { slug: 'chronicles-from-siege', title: 'Chronicles from the Siege', year: 2026, program: 'global-feature-competition-2026', img: '2026/10/Still-CFTS-Salome-Chabert.png', rating: '17+' },
    { slug: 'teenage-sex-and-death-at-camp-miasma', title: 'Teenage Sex and Death at Camp Miasma', year: 2026, program: 'global-feature-competition-2026', img: '2026/10/CampMiasma_Still_1_%C2%A9MUBI-scaled.jpg', rating: '17+' },
    { slug: 'playroom', title: 'Playroom', year: 2024, program: 'global-short-competition-2026', img: '2026/09/playroom_stills9-scaled.png', rating: '13+' },
    { slug: 'bagi-tiga', title: 'Bagi Tiga', year: 2026, program: 'global-short-competition-2026', img: '2026/09/Bagi-Tiga_Film-Still-1.jpg', rating: '13+' },
    { slug: 'flightless-bird', title: 'Flightless Bird', year: 2023, country: 'Indonesia', program: 'global-animation-competition-2026', img: '2026/09/2.png', rating: 'SU' },
    { slug: 'papaya', title: 'Papaya', year: 2026, program: 'family-time-2026', img: '2026/10/Papaya-stills5_300dpi.png', rating: 'SU' },
    { slug: 'blok-m-bakal-lokasi-mejeng', title: 'Blok M', year: 1990, program: 'classique-jakarta-masa-ke-masa-2026', img: '2026/10/Blok-M-Bakal-Lokasi-Mejeng-1024x576-1.jpg', rating: '13+', j500: '1980-an' },
    { slug: 'cintaku-di-rumah-susun', title: 'Cintaku di Rumah Susun', year: 1987, country: 'Indonesia', director: 'Nya’ Abbas Akup', program: 'classique-jakarta-masa-ke-masa-2026', img: '2026/10/videoframe_117307.png', rating: '13+', j500: '1980-an' },
    { slug: 'tinah-buys-cigarettes', title: 'Tinah Buys Cigarettes', year: 2024, country: 'Indonesia', program: 'herstory-2026', img: '2026/09/Tinah-Buys-Cigarettes-still-photo-1.png', rating: '13+' },
    { slug: 'jia', title: 'Jia', year: 2023, country: 'Indonesia', duration: 15, genre: 'Drama keluarga', director: 'Jessica Rai', program: 'jfw360-x-vidio', img: '2026/09/Still-3.jpg', rating: '13+', j500: 'Sekarang',
      synopsis: 'Dua saudara keturunan Tionghoa-Indonesia, Aming dan Annchi, bertemu lagi saat Imlek setelah lama berpisah. Perebutan warisan ibu mereka membuka luka lama tentang tradisi dan harapan keluarga.' },
    { slug: 'curhatan-revi-siterusah', title: 'Curhatan Revi Siterusah', year: 2025, country: 'Indonesia', program: 'jfw360-x-vidio', img: '2026/09/1.jpg', rating: '13+', tmdb: 1480780 },
    { slug: 'kholik', title: 'Kholik', year: 2025, country: 'Indonesia', program: 'jfw360-x-vidio', img: '2026/09/Still-Photo-3-1-scaled.jpg', rating: '13+', j500: 'Sekarang' },
    { slug: 'tutup-hari-kiamat', title: 'Tutup Hari Kiamat', year: 2025, country: 'Indonesia', program: 'emergency-broadcast-2026', img: '2026/09/THK_PREVIEW-04_STILLS_1.58.png', rating: '17+' },
    { slug: 'diary-of-cattle', title: 'Diary of Cattle', year: 2026, program: 'jakarta-film-fund-2026', img: '2026/09/DoC-3.png', rating: '13+' },
    { slug: 'a-tale-of-the-stolen-river', title: 'A Tale of the Stolen River', year: 2026, program: 'jakarta-film-fund-2026', img: '2026/09/Still-2025-05-19-171633_3.32.1.png', rating: '13+' }
  ],

  venues: [
    { id: 'cgv-gi', n: 1, name: 'CGV Grand Indonesia', short: 'CGV GI', addr: 'Jl. M.H. Thamrin No.1, Jakarta Pusat', transit: 'MRT Bundaran HI', lat: -6.1951, lng: 106.8209 },
    { id: 'cgv-fx', n: 2, name: 'CGV FX Sudirman', short: 'CGV FX', addr: 'Jl. Jend. Sudirman No.25, Jakarta Pusat', transit: 'MRT Istora', lat: -6.2247, lng: 106.8031 },
    { id: 'fx', n: 3, name: 'FX Sudirman', short: 'FX', addr: 'Jl. Jend. Sudirman No.25, Jakarta Pusat', transit: 'MRT Istora', lat: -6.2251, lng: 106.8045 },
    { id: 'tim', n: 4, name: 'Taman Ismail Marzuki', short: 'TIM', addr: 'Jl. Cikini Raya No.73, Jakarta Pusat', transit: 'KRL Cikini', lat: -6.1898, lng: 106.8389 },
    { id: 'mercure', n: 5, name: 'Mercure Jakarta Cikini', short: 'Mercure', addr: 'Jl. Cikini Raya No.66, Jakarta Pusat', transit: 'KRL Cikini', lat: -6.1921, lng: 106.8402 }
  ],

  /* Sesi contoh: [id, filmSlug, tanggal, jam, venueId, studio, durasi menit, status kursi] */
  sessions: [
    ['s01', 'jia', '2027-10-22', '16:00', 'tim', 'Teater Sjuman Djaja', 90, 'ada'],
    ['s02', 'rose', '2027-10-22', '19:00', 'cgv-fx', 'Audi 2', 110, 'ada'],
    ['s03', 'playroom', '2027-10-23', '13:20', 'cgv-fx', 'Audi 2', 90, 'ada'],
    ['s04', 'papaya', '2027-10-23', '15:30', 'cgv-gi', 'Audi 11', 80, 'habis'],
    ['s05', 'chronicles-from-siege', '2027-10-23', '19:00', 'tim', 'Teater Sjuman Djaja', 110, 'ada'],
    ['s06', 'bagi-tiga', '2027-10-24', '13:20', 'cgv-fx', 'Audi 2', 90, 'ada'],
    ['s07', 'cintaku-di-rumah-susun', '2027-10-24', '16:30', 'tim', 'Teater Sjuman Djaja', 100, 'ada'],
    ['s08', 'rose', '2027-10-24', '19:00', 'tim', 'Teater Sjuman Djaja', 110, 'ada'],
    ['s09', 'teenage-sex-and-death-at-camp-miasma', '2027-10-24', '19:15', 'cgv-fx', 'Audi 1', 100, 'ada'],
    ['s10', 'jia', '2027-10-24', '16:30', 'cgv-fx', 'Audi 1', 90, 'ada'],
    ['s11', 'flightless-bird', '2027-10-24', '14:00', 'cgv-gi', 'Audi 11', 80, 'ada'],
    ['s12', 'papaya', '2027-10-25', '13:00', 'cgv-gi', 'Audi 11', 80, 'ada'],
    ['s13', 'chronicles-from-siege', '2027-10-25', '16:00', 'cgv-fx', 'Audi 1', 110, 'ada'],
    ['s14', 'blok-m-bakal-lokasi-mejeng', '2027-10-25', '14:00', 'tim', 'Teater Sjuman Djaja', 100, 'ada'],
    ['s15', 'tinah-buys-cigarettes', '2027-10-21', '15:00', 'mercure', 'Ballroom', 90, 'ada'],
    ['s16', 'kholik', '2027-10-21', '19:00', 'tim', 'Teater Sjuman Djaja', 90, 'ada'],
    ['s17', 'curhatan-revi-siterusah', '2027-10-22', '13:00', 'mercure', 'Ballroom', 90, 'ada'],
    ['s18', 'tutup-hari-kiamat', '2027-10-23', '21:00', 'cgv-gi', 'Audi 11', 90, 'ada'],
    ['s19', 'diary-of-cattle', '2027-10-25', '19:00', 'tim', 'Teater Sjuman Djaja', 90, 'ada'],
    ['s20', 'a-tale-of-the-stolen-river', '2027-10-21', '13:00', 'cgv-gi', 'Audi 11', 90, 'ada']
  ],

  ticketUrl: 'https://www.tix.id/',

  eras: [
    ['1900', 'Gambar idoep pertama', '5 Desember 1900, film diputar untuk pertama kalinya di Tanah Abang, Batavia. Sinema masuk ke Nusantara lewat kota ini.', []],
    ['1920-an', 'Studio film di Batavia', 'Studio-studio film pertama berdiri di Batavia dan mulai memproduksi film cerita.', []],
    ['1950-an', 'Lahirnya film nasional', 'Usmar Ismail dan Perfini memulai syuting Darah dan Doa pada 30 Maret 1950, kini diperingati sebagai Hari Film Nasional.', ['Darah dan Doa', 'Tiga Dara']],
    ['1970-an', 'Betawi di layar lebar', 'Jagoan, anak kampung, dan logat Betawi jadi pusat cerita.', ['Si Pitung', 'Si Doel Anak Betawi', 'Si Doel Anak Modern']],
    ['1980-an', 'Kota anak muda', 'Rumah susun, pusat belanja, dan tempat nongkrong jadi latar film populer.', ['Kejarlah Daku Kau Kutangkap', 'Catatan Si Boy', 'Cintaku di Rumah Susun', 'Blok M']],
    ['2000-an', 'Jakarta kelas menengah', 'Film remaja dan satire kota menandai kebangkitan film Indonesia.', ['Ada Apa dengan Cinta?', 'Arisan!', 'Jakarta Maghrib']],
    ['Sekarang', 'Sineas muda merekam kota', 'Film pendek dan panjang dari generasi baru, termasuk karya Jakarta Film Fund.', ['Selamat Pagi, Malam', 'Jia', 'Kholik']]
  ],

  /* Daftar awal arsip, perlu dicek tim program. slug diisi kalau film diputar 2027. */
  arsip: [
    ['Darah dan Doa', 1950, 'Usmar Ismail', 'Hari pertama syutingnya diperingati sebagai Hari Film Nasional.'],
    ['Tiga Dara', 1956, 'Usmar Ismail', 'Potret keluarga dan anak muda Jakarta 1950-an.'],
    ['Si Pitung', 1970, 'Nawi Ismail', 'Legenda jagoan Betawi di layar lebar.'],
    ['Si Doel Anak Betawi', 1973, 'Sjuman Djaja', 'Anak Betawi di kota yang sedang berubah.'],
    ['Si Doel Anak Modern', 1976, 'Sjuman Djaja', 'Lanjutan kisah Si Doel di Jakarta yang makin modern.'],
    ['Kejarlah Daku Kau Kutangkap', 1985, 'Chaerul Umam', 'Komedi romantis keluarga kelas menengah Jakarta.'],
    ['Catatan Si Boy', 1987, 'Nasri Cheppy', 'Ikon gaya hidup anak muda Jakarta 1980-an.'],
    ['Cintaku di Rumah Susun', 1987, 'Nya’ Abbas Akup', 'Hidup bertetangga di rumah susun.', 'cintaku-di-rumah-susun'],
    ['Blok M', 1990, '—', 'Kawasan nongkrong anak muda Jakarta Selatan.', 'blok-m-bakal-lokasi-mejeng'],
    ['Ada Apa dengan Cinta?', 2002, 'Rudi Soedjarwo', 'Kisah SMA di Jakarta yang membuka gelombang film remaja.'],
    ['Arisan!', 2003, 'Nia Dinata', 'Satire sosialita Jakarta.'],
    ['Jakarta Maghrib', 2010, 'Salman Aristo', 'Lima cerita warga menjelang magrib.'],
    ['Selamat Pagi, Malam', 2014, 'Lucky Kuswandi', 'Satu malam, tiga perempuan, satu kota.'],
    ['Jia', 2023, 'Jessica Rai', 'Keluarga Tionghoa-Indonesia saat Imlek di Jakarta.', 'jia'],
    ['Kholik', 2025, '—', 'Film pendek JFW360 tentang warga kota.', 'kholik']
  ],

  img: (p) => (p && p.startsWith('http') ? p : UP + p),
  kv: UP + '2026/08/01.05_JFW_Web-KV-Release_Artboard-1-05-scaled.png',
  logo: 'https://jakartafilmweek.com/wp-content/themes/jfwtheme/assets/images/logo/logo-orange.png',
  gallery: [
    UP + '2026/10/Opening-Ceremony-Audience-1-1024x683.jpg',
    UP + '2026/10/Masterclass-with-Neo-Sora-moderated-by-Tumpal-Tampubolon-1-1024x683.jpg',
    UP + '2026/11/Reza-Rahardian-Marissa-Anita-and-others-on-the-Red-Carpet-1024x683.jpg',
    UP + '2025/10/JFW_1920x1080_DAY-1-11-01-1024x576.jpg'
  ]
};
