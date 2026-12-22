/* Data contoh JFW 2027.
   Judul, gambar, dan program diambil dari film JFW 2026 di jakartafilmweek.com sebagai contoh.
   Jadwal, harga, dan kursi adalah data contoh: ganti dengan data resmi sebelum tayang. */

const UP = 'https://jakartafilmweek.com/wp-content/uploads/';

window.JFW = {
  festival: { name: 'Jakarta Film Week 2027', dates: '21–25 Oktober 2027', start: '2027-10-21T13:00:00+07:00' },

  menu: [
    ['TENTANG', [['Tentang festival', '/about'], ['Pengantar', '/about/foreword-by-the-jakarta-provincial-office'], ['Duta', '/festival-ambassador'], ['Rekanan', '/about/partners'], ['Penyelenggara', '/about/organizer-team'], ['Edisi sebelumnya', '/previous-edition']]],
    ['PROGRAM', [['Jakarta Film Fund', '/jakarta-film-fund'], ['Jakarta Film Submission', '/jakarta-film-fund/jakarta-film-fund-regulation'], ['Film', '/films'], ['Fringe Event', '/fringe-events'], ['JFW360', '/jfw360'], ['JFW360 – Film', '/jfw360-film/jfw360-x-vidio']]],
    ['JFW NET—INDUSTRY PROGRAM', [['About', '/jfw-net'], ['Producers Lab', '/jfw-net/producers-lab'], ['Pitching Forum', '/jfw-net/pitching'], ['Talents Hub', '/jfw-net/talents-hub'], ['Masterclass', '/jfw-net/master-class'], ['Industry Talk', '/jfw-net/industry-talks'], ['Networking Night', '/jfw-net/networking-night']]],
    ['TAMU UNDANGAN', [['Juri', '/festival-film-guest/judges'], ['Pembicara', '/festival-film-guest/speakers'], ['Mentor', '/festival-film-guest/mentors']]],
    ['PANDUAN', [['Jadwal & Tiket', '/jadwal'], ['Peta & Lokasi', '/venue-location-map'], ['Katalog Program', '/catalogue'], ['Merchandise', '/about#merchandise']]],
    ['MEDIA & PUBLIKASI', [['Siaran Press', '/press-release'], ['Artikel', '/article'], ['Feature', '/feature'], ['Galeri Foto', '/galleries']]]
  ],

  groups: [["kompetisi", "Kompetisi"], ["seleksi", "Seleksi resmi"], ["spesial", "Program spesial"], ["internasional", "Sinema dunia"], ["kolaborasi", "Kolaborasi & JFW360"]],

  /* Program dan film: sampel dari Jakarta Film Week 2026 (jakartafilmweek.com). */
  programs: [
   {
    "slug": "direction-award-2026",
    "name": "Direction Award",
    "group": "kompetisi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.347.1-scaled.png",
    "desc": "Film-film yang bersaing untuk penghargaan penyutradaraan."
   },
   {
    "slug": "global-animation-competition-2026",
    "name": "Global Animation Competition",
    "group": "kompetisi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Ce-quon-laisse-derriere_2025_Still-01_WEB-Pierre-Brouillette-Hamelin-scaled.jpg",
    "desc": "Animasi pendek dan panjang dalam kompetisi."
   },
   {
    "slug": "global-feature-competition-2026",
    "name": "Global Feature Competition",
    "group": "kompetisi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/001.jpg",
    "desc": "Film panjang dari berbagai negara bersaing untuk Global Feature Award."
   },
   {
    "slug": "global-short-competition-1-2026",
    "name": "Global Short Competition 1",
    "group": "kompetisi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Paper-Life-Still-1-Sofia-Tocari.jpg",
    "desc": "Film pendek pilihan dari seluruh dunia yang bersaing di Global Short Competition."
   },
   {
    "slug": "global-short-competition-2-2026",
    "name": "Global Short Competition 2",
    "group": "kompetisi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_01-Chen-Vincent-文森-scaled.jpeg",
    "desc": "Film pendek pilihan dari seluruh dunia yang bersaing di Global Short Competition."
   },
   {
    "slug": "opening-film-2026",
    "name": "Opening Film",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Ah-Girl-Fine-Cut-2.00_07_37_19.Still003-Felix-Tsang.png",
    "desc": "Film pembuka festival."
   },
   {
    "slug": "closing-film-2026",
    "name": "Closing Film",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/images-2.jpeg",
    "desc": "Film penutup festival."
   },
   {
    "slug": "global-animation-official-selection-1-2026",
    "name": "Global Animation Official Selection 1",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak3-Madina-Yelikbayeva-scaled.png",
    "desc": ""
   },
   {
    "slug": "global-animation-official-selection-2-2026",
    "name": "Global Animation Official Selection 2",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/EL-ASPIRANTE-02-Conflictivos-Productions-scaled.jpg",
    "desc": ""
   },
   {
    "slug": "global-feature-official-selection-2026",
    "name": "Global Feature Official Selection",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/1-1-scaled.jpg",
    "desc": ""
   },
   {
    "slug": "global-short-official-selection-1-2026",
    "name": "Global Short Official Selection 1",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/UPON_SUNRISE_01_300dpi_1800x1080_c_Non-Aligned_Films-Lights-On.jpg",
    "desc": ""
   },
   {
    "slug": "global-short-official-selection-2-2026",
    "name": "Global Short Official Selection 2",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_STILL-01-Margarita-Mina-scaled.jpg",
    "desc": ""
   },
   {
    "slug": "global-short-official-selection-3-2026",
    "name": "Global Short Official Selection 3",
    "group": "seleksi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still_Baby-Majeur_1-Eva-Dullaart.jpg",
    "desc": ""
   },
   {
    "slug": "classique-2026",
    "name": "Classique",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BMTMxNzMwNTM2M15BMl5BanBnXkFtZTcwMzY2NTI3Ng@@._V1_.jpg",
    "desc": "Film klasik Indonesia yang diputar kembali di layar lebar."
   },
   {
    "slug": "classique-jakarta-masa-ke-masa-2026",
    "name": "Classique: Jakarta Masa ke Masa",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Blok-M-Bakal-Lokasi-Mejeng-1024x576-1.jpg",
    "desc": "Film-film yang merekam Jakarta dari dekade ke dekade."
   },
   {
    "slug": "currents-2026",
    "name": "Currents",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00114478©LeylaBouzid-scaled.jpg",
    "desc": ""
   },
   {
    "slug": "emergency-broadcast-2026",
    "name": "Emergency Broadcast",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/CitysLaundryAndTaxes_still01-Diana-Galang-scaled.png",
    "desc": "Cerita sebagai bentuk perlawanan dan kesaksian."
   },
   {
    "slug": "family-time-2026",
    "name": "Family Time",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya-stills5_300dpi.png",
    "desc": "Film yang bisa ditonton bersama keluarga."
   },
   {
    "slug": "family-time-1-2026",
    "name": "Family Time 1",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/CHOPPED_STILL1-vv.png",
    "desc": "Film yang bisa ditonton bersama keluarga."
   },
   {
    "slug": "family-time-2-2026",
    "name": "Family Time 2",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/IMG_2595-Shane-David.jpeg",
    "desc": "Film yang bisa ditonton bersama keluarga."
   },
   {
    "slug": "fantasea-2026",
    "name": "Fantasea",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Donkey_Princess_Bendita_Film_Sales_01.jpg",
    "desc": "Film fantasi, horor, dan genre dari berbagai negara."
   },
   {
    "slug": "herstory-2026",
    "name": "Herstory",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/NYC-Teddy-Kiki-scaled.jpg",
    "desc": "Cerita dari sudut pandang perempuan."
   },
   {
    "slug": "jfw-vision-2026",
    "name": "JFW Vision",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/iknowles-vsowerwine_theworldcamefloodingin_2026-1-scaled.jpg",
    "desc": ""
   },
   {
    "slug": "next-step-studio-indonesia-2026",
    "name": "Next Step Studio Indonesia",
    "group": "spesial",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Holy-Crowd-1-KawanKawan-Media.png",
    "desc": ""
   },
   {
    "slug": "bioscoop-belanda-2026",
    "name": "Bioscoop Belanda",
    "group": "internasional",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILL1_NUCLEARBOY_JORENMOLTER-Eva-Dullaart-scaled.jpg",
    "desc": "Film-film Belanda pilihan."
   },
   {
    "slug": "hong-kong-gala-presentation-made-in-hong-kong-2026",
    "name": "Hong Kong Gala Presentation: Made in Hong Kong",
    "group": "internasional",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MainVisual-scaled.jpg",
    "desc": "Film-film baru dari Hong Kong."
   },
   {
    "slug": "italian-screens-2026",
    "name": "Italian Screens",
    "group": "internasional",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/1-1-scaled.jpg",
    "desc": "Sinema Italia kontemporer."
   },
   {
    "slug": "jff-x-vidio-2026",
    "name": "JFF × Vidio",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-YEAR-WITHOUT-SUMMER_STILLS1.jpg",
    "desc": ""
   },
   {
    "slug": "jfw-x-vidio-2026",
    "name": "JFW × Vidio",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_01-Chen-Vincent-文森-scaled.jpeg",
    "desc": ""
   },
   {
    "slug": "jfw360",
    "name": "JFW360",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills9-scaled.png",
    "desc": "Film pilihan JFW360 yang bisa ditonton daring."
   },
   {
    "slug": "jitex",
    "name": "JITEX",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/still1-Electric-Wongaloo.jpg",
    "desc": ""
   },
   {
    "slug": "jakarta-film-fund-2026",
    "name": "Jakarta Film Fund",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-YEAR-WITHOUT-SUMMER_STILLS1.jpg",
    "desc": "Film pendek karya sineas muda Jakarta, hasil program Jakarta Film Fund."
   },
   {
    "slug": "jakarta-film-fund-for-students-2026",
    "name": "Jakarta Film Fund for Students",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Copy-of-DSC06565-scaled.jpg",
    "desc": "Film pendek pelajar dan mahasiswa Jakarta dari program Jakarta Film Fund."
   },
   {
    "slug": "layar-anak-indonesiana-tv-2026",
    "name": "Layar Anak Indonesiana TV",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-10-07-at-11.00.56-scaled.png",
    "desc": ""
   },
   {
    "slug": "layar-indonesiana-2026",
    "name": "Layar Indonesiana",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/10.png",
    "desc": ""
   },
   {
    "slug": "vidio",
    "name": "Vidio",
    "group": "kolaborasi",
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills9-scaled.png",
    "desc": "Film yang tayang di platform Vidio."
   }
  ],

  films: [
   {
    "slug": "rose",
    "title": "Rose",
    "year": 2026,
    "country": "Austria, Germany",
    "duration": 94,
    "genre": "Drama",
    "rating": "17+",
    "program": "global-feature-competition-2026",
    "progs": [
     "global-feature-competition-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/001.jpg",
    "synopsis": "Pada awal abad ke-17, seorang prajurit tiba di sebuah desa Protestan terpencil di Jerman dan mengaku sebagai pewaris sebuah lahan pertanian yang telah lama terbengkalai. Meski ia membuktikan diri sebagai orang baik, kecurigaan warga terhadap identitasnya kian menguat hingga memaksa mereka menghadapi sebuah pertarungan batin.",
    "director": "Markus Schleinzer",
    "dbio": "Lahir di Wina, Schleinzer memulai karier sebagai casting director dan telah terlibat dalam lebih dari 60 produksi bersama pembuat film seperti Michael Haneke, Ulrich Seidl, dan Shirin Neshat. Dengan kepekaan tajam terhadap akting dan dinamika kekuasaan, ia memulai debut penyutradaraannya melalui Michael, yang tayang perdana di kompetisi Cannes Film Festival 2011. Rose (2026) merupakan film panjang ketiganya.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Editeur-image-1080x1350-45-240x300.jpg",
    "trailer": "https://www.youtube.com/watch?v=KrmkNoxS6t4",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Rose-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/001.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/002.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/004.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/003.jpg"
    ],
    "kw": [
     "women",
     "identity",
     "justice",
     "gender",
     "oppressive norms"
    ]
   },
   {
    "slug": "chronicles-from-siege",
    "title": "Chronicles from the Siege",
    "year": 2026,
    "country": "Algeria, France, Palestine",
    "duration": 98,
    "genre": "Drama",
    "rating": "13+",
    "program": "global-feature-competition-2026",
    "progs": [
     "global-feature-competition-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-CFTS-Salome-Chabert.png",
    "synopsis": "Saat kota mereka dikepung, sekelompok warga sipil berjuang untuk bertahan hidup di tengah kelaparan, ancaman penembak jitu, dan serangan bom, sembari berusaha mempertahankan hubungan, cinta, dan kebahagiaan-kebahagiaan kecil dalam keseharian. Di tengah tekanan mental dan pilihan sulit yang harus mereka hadapi, pengepungan perlahan menjadi bagian dari kehidupan mereka.",
    "director": "Abdallah Alkhatib",
    "dbio": "Abdallah Alkhatib lahir di Damaskus pada 1989. Ia menempuh pendidikan sosiologi di University of Damascus dan kini melanjutkan studi pekerjaan sosial di Jerman, tempat ia tinggal dan bekerja sebagai penulis, peneliti sosial, dan pembuat film. Pada 2014, Greenpeace Magazine di Jerman menobatkannya sebagai “Peace Maker of the Year”, dan pada 2016 ia menerima Swedish Human Rights Award. Abdallah menyutradarai film dokumenter panjang pertamanya, Little Palestine, yang meraih berbagai penghargaan di festival film internasional. Pada 2023, ia menyelesaikan film fiksi pendek pertamanya, Sokrania. Saat ini, ia tengah menyelesaikan tahap pascaproduksi film panjang keduanya, CHRONICLES FROM THE SIEGE.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Abdallah-Alkhatib_Réalisateur-Salome-Chabert-300x300.jpg",
    "trailer": "https://www.youtube.com/watch?v=X0h04OkhrzM",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/POSTERCHRONICLESFROMTHESIEG2026-Salome-Chabert-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-CFTS-Salome-Chabert.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/ISSAAD_Film_Productions©_Nadeem-Rimawi-Salome-Chabert.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/ISSAAD_Film_Productions©_Wassim-Fedriche-Salome-Chabert.png"
    ],
    "kw": [
     "war",
     "social/political repression",
     "humanity"
    ],
    "cw": [
     "Traumatic Themes"
    ],
    "moods": [
     "tegang",
     "sejarah"
    ]
   },
   {
    "slug": "teenage-sex-and-death-at-camp-miasma",
    "title": "Teenage Sex and Death at Camp Miasma",
    "year": 2026,
    "country": "Canada, United Kingdom, United States",
    "duration": 112,
    "genre": "Horror, Comedy",
    "rating": "21+",
    "program": "global-feature-competition-2026",
    "progs": [
     "global-feature-competition-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/CampMiasma_Still_1_©MUBI-scaled.jpg",
    "synopsis": "Setelah bertahun-tahun dihantam sekuel asal-asalan dan meredupnya antusiasme penggemar, waralaba slasher Camp Miasma dipercayakan kepada seorang sutradara muda penuh semangat untuk dihidupkan kembali. Namun, ketika ia menemui aktris pemeran film pertama yang kini mengasingkan diri dan diselimuti misteri, keduanya terseret ke dalam dunia penuh hasrat, ketakutan, dan delirium yang berlumuran darah.",
    "director": "Jane Schoenbrun",
    "dbio": "Jane Flannery Schoenbrun (lahir 5 Februari 1987) adalah pembuat film asal Amerika Serikat yang dikenal melalui film-filmnya, seperti We’re All Going to the World’s Fair, I Saw the TV Glow, dan Teenage Sex and Death at Camp Miasma. Dibesarkan di Brooklyn, New York, karya Schoenbrun dikenal lewat pendekatannya yang melampaui batas genre horor, sekaligus mengeksplorasi tema seks dan gender serta hubungan anak muda dengan media.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/1-JaneSchoenbrun_©Mila_Matveeva-231x300.jpg",
    "trailer": "https://www.youtube.com/watch?v=FhTEus8U9fI",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/CM_Key-Art_EN-GLOBAL_DIGI_OS_ComingSoon-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/CampMiasma_Still_1_©MUBI-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/CampMiasma_Still_2_©MUBI.jpg"
    ],
    "kw": [
     "women",
     "satire",
     "cinema/filmmaking",
     "sexuality"
    ],
    "cw": [
     "Blood",
     "Gore/Torture",
     "Sex Scene"
    ],
    "moods": [
     "ketawa",
     "tegang"
    ]
   },
   {
    "slug": "playroom",
    "title": "Playroom",
    "year": 2024,
    "country": "Indonesia",
    "duration": 3,
    "genre": "Animation",
    "rating": "13+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills9-scaled.png",
    "synopsis": "Kisah tentang seorang anak yatim piatu unik yang dikutuk oleh rentetan kemalangan dan berjuang untuk menemukan tempat di mana ia merasa diterima.",
    "director": "Shafyni",
    "dbio": "SHAFYNI adalah seorang seniman dan animator asal Indonesia yang merupakan lulusan MA Character Animation di Central Saint Martins. Karya-karyanya memiliki atmosfer khas yang bertujuan memicu rasa ketidaknyamanan emosional pada penontonnya serta mengajak mereka merenungkan hubungan antara diri mereka sendiri dan dunia di sekitar mereka.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/DirectorHeadshot-Shafira-Ayu-Ramadhani-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/PlayroomPoster-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills9-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills8-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills3-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills10-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills7-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills6-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills5-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/playroom_stills4-scaled.png"
    ]
   },
   {
    "slug": "bagi-tiga",
    "title": "Bagi Tiga",
    "year": 2023,
    "country": "Indonesia",
    "duration": 15,
    "genre": "Drama",
    "rating": "13+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Bagi-Tiga_Film-Still-1.jpg",
    "synopsis": "Hari Minggu pagi menjelang siang di sebuah lampu merah perempatan di daerah Jakarta. Alvin, Riki, Jaki sedang mengamen seperti biasanya, seorang turis Korea memberi mereka selembar uang 50.000 won. Namun karena keterbatasan pendidikan dan pengetahuan, mereka harus mencari cara bagaimana uang tersebut dapat dibagi rata. Mereka mencoba berbagai cara, namun semuanya gagal, sampai akhirnya mereka bertemu Arif, seorang guru matematika.",
    "director": "Lolaa Adiya",
    "dbio": "Lolaa Adiya adalah sineas film pendek asal Indonesia yang berfokus pada storytelling emosional, memadukan kelembutan dengan eksplorasi kompleksitas manusia. Film pendeknya, Bagi Tiga (Divided by Three), telah meraih berbagai penghargaan, termasuk Golden Light Prize di Seoul International Kids & Youth Film Festival 2024, serta sejumlah penghargaan di berbagai festival film lokal. Saat ini, Lolaa Adiya berfokus sebagai Founder dan Director di Creativeunoia, sebuah rumah produksi yang bergerak di bidang film dan produksi kreatif.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/LOLAA-ADIYA_DIRECTOR-creativeunoia-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/BAGI-TIGA-POSTER-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Bagi-Tiga_Film-Still-1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Bagi-Tiga_Film-Still-2.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Bagi-Tiga_Film-Still-3.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Bagi-Tiga_Film-Still-4.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Bagi-Tiga_Film-Still-5.png"
    ]
   },
   {
    "slug": "flightless-bird",
    "title": "Flightless Bird",
    "year": 2023,
    "country": "Indonesia",
    "duration": 8,
    "genre": "Animation Drama",
    "rating": "7+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/2.png",
    "synopsis": "Kishika, seekor angsa hitam, lahir di dunia yang penuh dengan ayam. Tumbuh sebagai sosok yang berbeda, ia disiksa tanpa henti hingga membuatnya terisolasi. Balet menjadi satu-satunya penyelamatnnya, sampai hal itu pun direnggut darinya. Keinginan untuk melepaskan diri dan mengepakkan sayap menjauh dari para penyiksanya tumbuh semakin kuat.",
    "director": "Clarecia Nathaniel",
    "dbio": "Clarecia berdedikasi dalam segala bentuk penceritaan, baik itu melalui ilustrasi, tulisan, grafis; dia senang melihat dunia sebagai kanvas untuknya berkreasi. lulusan Animasi Universitas Bina Nusantara dan Master of Filmmaking dari Sheffield Hallam University. Berpengalaman di media production, ia aktif mengeksplorasi berbagai peran kru seperti DP, Runner, 2nd AC, dan BTS. Sebagai sineas, ia telah melahirkan karya animasi pendek (Burnout, Flightless Bird) serta film live-action (ALIVE, Non-Linear, ECHO). Berpegang pada prinsip bahwa film harus emosional dan bermakna, Clarecia berambisi terus menciptakan terobosan dan siap berkarya di industri perfilman.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/IMG_20240113_221240-Clarecia-Nate-300x225.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Poster-1-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/2.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/3.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/4.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/5.png"
    ],
    "moods": [
     "keluarga"
    ]
   },
   {
    "slug": "papaya",
    "title": "Papaya",
    "year": 2026,
    "country": "Brazil",
    "duration": 75,
    "genre": "Coming-of-age",
    "program": "family-time-2026",
    "progs": [
     "family-time-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya-stills5_300dpi.png",
    "synopsis": "Terobsesi untuk terbang, sebutir biji pepaya mungil di hutan Amazon harus terus bergerak agar tidak berakar. Dalam perjalanannya, ia menemukan kekuatan dari akarnya sendiri. Ketekunan tersebut memicu sebuah revolusi yang mengubah dunianya dan membawanya meraih impian dengan cara yang tak terduga.",
    "director": "Priscilla Kellen",
    "dbio": "Priscilla Kellen adalah sutradara dan seniman yang berkarya di bidang film, televisi, dan ilustrasi. Ia memulai debutnya sebagai sutradara film panjang lewat Papaya, setelah sebelumnya menyutradarai serial televisi Vivi Viravento (Discovery Kids / Mixer / TV Cultura, 2017). Lulusan Desain Grafis dari Unesp, Priscilla memiliki kepekaan visual yang kuat serta pengalaman dalam desain, animasi, dan ilustrasi untuk film dan penerbitan. Ia pernah menjadi asisten animasi untuk film panjang Garoto Cósmico (Alê Abreu, 2007), serta Koordinator Artistik dan Asisten Sutradara untuk film pemenang penghargaan The Boy and the World (Alê Abreu, 2013), yang masuk nominasi Academy Award untuk Best Animated Feature pada 2016.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya_Director_Priscilla-Kellen_photo-300x300.jpg",
    "trailer": "https://www.youtube.com/watch?v=1IbY-RwgD5g",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya-stills5_300dpi.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya-stills2_300dpi.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya-stills_300dpi.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya-stills3_300dpi.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Papaya-stills6_300dpi.png"
    ],
    "moods": [
     "galau",
     "keluarga"
    ]
   },
   {
    "slug": "blok-m-bakal-lokasi-mejeng",
    "title": "Blok M",
    "year": 1990,
    "country": "Indonesia",
    "duration": 83,
    "genre": "Drama",
    "rating": "17+",
    "program": "classique-jakarta-masa-ke-masa-2026",
    "progs": [
     "classique-jakarta-masa-ke-masa-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Blok-M-Bakal-Lokasi-Mejeng-1024x576-1.jpg",
    "synopsis": "Film ini menceritakan kisah dari Lola dan Cindy. Lola anak yang kesepian bersama gangnya yang selalu berkumpul dan jalan-jalan di Blok M. tempatnya anak-anak muda. Sedangkan Cindy, terpaksa menjadi pelacur untuk memenuhi kebutuhan keluarganya. Lola yang menyadari keadaan Cindy kemudian bersahabat.",
    "director": "Eduart P. Sirait",
    "dbio": "Sebelum ke film Eduart pernah bekerja sebagai Show Manager Miraca Skyclub Sarinah dan Ass.Stage Manager di TIM. Pada tahun 1966 menggeluti dunia film sebagai pembantu sutradara untuk film-film dokumenter, pada tahun 1971-1974 menjadi assisten sutradara film cerita. Tahun 1975 menjadi sutradara film iklan untuk Ariza Jaya Film dan penyutradaraan film cerita yang pertama ialah dalam Chicha (1976). Film ini mendapat penghargaan pada Festival Film di Cairo (1977). Antara lain juga menyutradarai sinetron seperti Segenggam Kejujuran (1987), Suster Bulan (1992), Pariban Dari Bandung (1992), Sebening Air Matanya (1993), Azab dan Sengsara (1994), Sengsara Membawa Nikmat (1995), dan Keluarga Cemara (1996).",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/70654acaf9ab5a33065523a17653f210-300x225.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Blok_M_Bakal_Lokasi_Mejeng_1990__wiki.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Blok-M-Bakal-Lokasi-Mejeng-1024x576-1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/1bed102b4daf4801b97b6a1e02cb21f4.png"
    ],
    "kw": [
     "coming of age",
     "friendship",
     "urban",
     "family",
     "gender",
     "class"
    ],
    "cw": [
     "Sex Scene"
    ],
    "moods": [
     "galau",
     "sejarah"
    ],
    "j500": "1980-an"
   },
   {
    "slug": "cintaku-di-rumah-susun",
    "title": "Cintaku di Rumah Susun",
    "year": 1987,
    "country": "Indonesia",
    "duration": 101,
    "genre": "Comedy, Drama",
    "rating": "13+",
    "program": "classique-jakarta-masa-ke-masa-2026",
    "progs": [
     "classique-jakarta-masa-ke-masa-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/videoframe_117307.png",
    "synopsis": "Sketsa karikatural kehidupan rumah susun ini menyoroti lika-liku para penghuninya. Somad, pegawai pabrik bir yang dilarang pacaran oleh kakeknya, dibantu Badrun untuk mencari istri meski kerap gagal. Zuleha, simpanan bandit Gandun, beserta wanita lain turut mewarnai suasana rusun, mendampingi Ketua RT yang genit dan janda Mastun yang terus menunggak sewa. Somad sempat mengejar Enka, putri Gandun yang kaya raya, tetapi cintanya bertepuk sebelah tangan karena Enka hanya menganggapnya sahabat. Konflik memuncak saat Sandrak, kawan bandit Gandun yang buron, memicu kekacauan hingga ditangkap hansip. Akhirnya, Somad mendapatkan cinta dari gadis tetangganya sendiri.",
    "director": "Nya Abbas Akup",
    "dbio": "Lahir di Malang dan wafat di Jakarta pada 14 Februari 1991, Nyak Abbas Akup memulai kariernya setelah lolos ujian asisten sutradara PERFINI pimpinan Usmar Ismail pada 1952. Ia mendampingi D. Djajakusuma dalam film Harimau Tjampa (1953) sebelum menyutradarai karya pertamanya, Heboh (1954). Namanya kian melambung lewat Tiga Buronan (1957). Sepanjang kariernya, ia terlibat dalam 34 film dan konsisten menggarap genre komedi berkualitas. Karya-karya populernya yang menjadi film terlaris meliputi Bing Slamet Koboi Cengeng (1974) dan Inem Pelayan Sexy (1976). Skenarionya untuk Cintaku di Rumah Susun (1987) meraih penghargaan Festival Asia Pasifik 1988. Atas dedikasinya, ia dianugerahi Hadiah Usmar Ismail (1989) serta dua piala khusus pada FFI 1991.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/c4c012e409b3265a42158fec4a874808-225x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BZDUyYTJlNWEtMTE1Zi00MTdlLThmYzctNjRkZjZjYjJmZDRlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/videoframe_117307.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/videoframe_218607.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/videoframe_100103.png"
    ],
    "kw": [
     "love/romance",
     "community",
     "urban",
     "family",
     "friendship"
    ],
    "cw": [
     "Violence",
     "Sex Scene"
    ],
    "moods": [
     "ketawa",
     "galau",
     "sejarah"
    ],
    "j500": "1980-an"
   },
   {
    "slug": "tinah-buys-cigarettes",
    "title": "Tinah Buys Cigarettes",
    "year": 2024,
    "country": "Indonesia",
    "duration": 20,
    "genre": "Action Comedy",
    "rating": "13+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tinah-Buys-Cigarettes-still-photo-1.png",
    "synopsis": "Tinah adalah seorang wanita berusia 40-an yang tinggal bersama suaminya, Wawan. Wawan, yang juga berusia 40-an, adalah seorang pengangguran yang temperamental. Suatu tengah malam, Wawan menyuruh Tinah membeli rokok. Meski sebenarnya enggan, Tinah menuruti perintah itu agar Wawan tidak mengamuk. Tinah mengendarai sepeda motor menuju penjual yang lokasinya cukup jauh dari rumah. Saat kembali, Tinah diserang oleh sekelompok preman bermotor. Ia dikejar mulai dari jalan raya hingga ke halaman rumahnya. Wawan, yang membuka pintu untuk memeriksa keadaan, dipukuli oleh para preman tersebut. Sebagai balasan, Tinah menghajar para preman itu dengan kemampuan bela dirinya.",
    "director": "Gugun Arief",
    "dbio": "Gugun Arief lahir di Wlingi, Jawa Timur. Terinspirasi oleh sejumlah film laga kelas B, Gugun belajar perfilman secara otodidak. Melalui rumah produksi kecil miliknya, Javora Studio, Gugun menulis cerita, memproduseri, dan menyutradarai sejumlah film pendek yang diputar di berbagai festival film lokal maupun internasional.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Gugun-Arief-Gugun-Arief-300x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/TINAH-BUYS-CIGARETTES-poster-2025-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tinah-Buys-Cigarettes-still-photo-1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tinah-Buys-Cigarettes-still-photo-3.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tinah-Buys-Cigarettes-still-photo-2.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tinah-Buys-Cigarettes-still-photo-5-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tinah-Buys-Cigarettes-still-photo-4.png"
    ],
    "moods": [
     "ketawa",
     "tegang"
    ]
   },
   {
    "slug": "jia",
    "title": "Jia",
    "year": 2023,
    "country": "Indonesia",
    "duration": 15,
    "genre": "Family Drama",
    "rating": "13+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-3.jpg",
    "synopsis": "Aming dan Annchi, dua saudara keturunan Tionghoa-Indonesia, kembali bertemu saat Tahun Baru Imlek setelah bertahun-tahun berpisah. Ketika mereka memperebutkan warisan ibu mereka yang menua, ketegangan dan trauma lama kembali muncul, mengungkap bagaimana tradisi, keadaan, dan ekspektasi keluarga telah membentuk mereka serta memaksa keduanya menghadapi luka masa lalu.",
    "director": "Jessica Rai",
    "dbio": "Lahir di Jakarta dari keluarga keturunan Tionghoa-Jawa, Jessica Rai adalah seorang filmmaker yang lulus dari Bina Nusantara University, jurusan Film, dengan fokus pada Penyutradaraan dan Penulisan Naskah. Ia memiliki passion dalam menciptakan cerita yang emosional dan bermakna, sekaligus mampu bekerja dalam standar kerja produksi industri perfilman. Ia telah menyutradarai beberapa film pendek dan bekerja sebagai asisten sutradara dalam berbagai proyek music video, iklan, dan syuting komersial, yang mengasah kemampuannya dalam memimpin tim kreatif, beradaptasi dengan berbagai tantangan, serta menerjemahkan ide menjadi visual yang kuat.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Director_s-Portrait-updated-Jessica-Christabel-300x169.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/jia_70x100cm_150dpi-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-3.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-4-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-5-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2.jpg"
    ],
    "moods": [
     "galau",
     "sejarah"
    ],
    "j500": "Sekarang"
   },
   {
    "slug": "curhatan-revi-siterusah",
    "title": "Curhatan Revi Siterusah",
    "year": 2025,
    "country": "Indonesia",
    "duration": 20,
    "genre": "Comedy",
    "rating": "13+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/1.jpg",
    "synopsis": "Di negeri dengan persyaratan kerja yang tak masuk akal, Revi (20), seorang mahasiswa yang sungkan dan terdesak kebutuhan hidup, menerima pekerjaan sebagai editor. Namun, ia justru dihadapkan pada permintaan yang ambigu dan tuntutan yang tidak masuk akal.",
    "director": "Anggra Rocshe",
    "dbio": "Anggra Rocshe adalah filmmaker yang dikenal lewat karya-karyanya yang sarat kritik sosial, spiritualitas dan kejujuran emosional dalam balutan pendekatan satir. Saat ini ia sedang menambah skill & wawasannya tentang perfilman dengan berkuliah di Jogja Film Academy, ia juga memproduksi film pendek di sela-sela kesibukannya berkuliah. Pada tahun 2025, film pendeknya, Revi Siterusah's Heart Voice, terpilih sebagai Official Selection di Jogja-NETPAC Asian Film Festival (JAFF) dan meraih Penghargaan Pilihan Penonton di Ciputra International Film Festival 2025. Pengalaman tersebut menjadi bagian dari perjalanan Anggra dalam terus belajar, bereksperimen, dan mengembangkan karya-karyanya di dunia perfilman.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Anggra-Rocshe-Foto-IMDB-Anggra-Prastika-Rocshe-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Revi-Siterusahs-Heart-Voice_Poster-1-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/2.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/3.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/4.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/5.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/6.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/7.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/8.jpg"
    ],
    "moods": [
     "ketawa"
    ],
    "tmdb": 1480780
   },
   {
    "slug": "kholik",
    "title": "Kholik",
    "year": 2025,
    "country": "Indonesia",
    "duration": 17,
    "genre": "Drama, Mystery, Sci-fi",
    "rating": "7+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-Photo-3-1-scaled.jpg",
    "synopsis": "Setelah mengaku melihat cahaya terang misterius di tengah malam, Kholik berusaha meyakinkan keluarga dan teman-temannya bahwa ia menyaksikan UFO, bukan pertanda sial seperti pulung gantung. Di tengah pencarian bukti yang tak kunjung membuahkan hasil, keyakinan Kholik diuji antara nalar, mitos, dan kenyataan yang tak bisa dipastikan.",
    "director": "Mandella Majid Pracihara",
    "dbio": "Mandella adalah seorang sinematografer profesional. Ia memulai kariernya di departemen kamera pada tahun 2009 melalui beberapa produksi film panjang seperti Humba Dreams, Serendipity, Sakaratul Maut, Jalan Pulang dan Waktu Magrib. Sejak tahun 2017 hingga saat ini, aktif sebagai sinematografer profesional untuk film panjang dan serial yang ditayangkan di platform digital. Pada tahun 2024, ia melakukan debutnya sebagai sutradara melalui film pendek berjudul “Kholik”, yang dikembangkan dari sebuah forum pitching yang diselenggarakan oleh Dinas Kebudayaan Prov Yogyakarta dan film tersebut selesai di tahun 2025.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Mandella-Yusmita-Akhirul-AFY-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/poster-Film-Kholik--scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-Photo-3-1-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-Photo-1-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-photo-2-2-scaled.jpg"
    ],
    "moods": [
     "tegang",
     "sejarah"
    ],
    "j500": "Sekarang"
   },
   {
    "slug": "tutup-hari-kiamat",
    "title": "Tutup Hari Kiamat",
    "year": 2025,
    "country": "Indonesia",
    "duration": 14,
    "genre": "Comedy, Sci-Fi",
    "rating": "18+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/THK_PREVIEW-04_STILLS_1.58.png",
    "synopsis": "Sepasang suami istri pemilik warung Madura yang hanya akan tutup saat hari kiamat, ingin menyalurkan hasrat seksual mereka agar mereka kembali harmonis. Namun sang suami enggan menutup warungnya karena jika ia melakukannya kiamat akan terjadi.",
    "director": "Dzauqy Ilham",
    "dbio": "Dzauqy Ilham adalah seorang pembuat film Indonesia yang berbasis di Jawa Timur. Ia sering mengeksplorasi cerita yang berakar pada fenomena budaya, tradisional, sosial, dan politik di sekitarnya. Ia cenderung membingkai narasi ini dengan nuansa satire, komedi, dan fantasi. Salah satu karyanya yang paling terkenal, film pendek \"Tutup Hari Kiamat\" (Apocalypse Mart), telah mendapatkan pengakuan yang signifikan. Film ini terpilih sebagai Seleksi Resmi di Europe on Screen 2025, meraih Juara 2 di Festival Film Internasional Madani 2025, dan masuk dalam daftar 20 besar kategori Film Pendek Aksi Langsung Terbaik di Festival Film Indonesia (FFI) 2025.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Profile-1-Ilham-Dzauqy-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Official-Poster-Tutup-Hari-Kiamat-A3-FOR-JFW-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THK_PREVIEW-04_STILLS_1.58.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THK_PREVIEW-04_STILLS_1.8.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THK_PREVIEW-04_STILLS_1.9.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THK_PREVIEW-04_STILLS_1.31.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THK_PREVIEW-04_STILLS_1.41.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THK_PREVIEW-04_STILLS_1.54.png"
    ],
    "moods": [
     "ketawa"
    ]
   },
   {
    "slug": "diary-of-cattle",
    "title": "Diary of Cattle",
    "year": 2019,
    "country": "Indonesi",
    "duration": 17,
    "genre": "Documentary",
    "rating": "13+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/DoC-3.png",
    "synopsis": "Setiap pagi, ratusan ekor sapi digiring ke Tempat Pembuangan Akhir. Sapi-sapi ini menjadikan tempat tersebut seperti rumah sendiri; mereka makan, tidur siang, dan kawin di sini, sembari harus tetap menjaga diri agar aman dari alat berat yang lalu-lalang di sekitar lokasi. Jika tidak berhati-hati, seekor sapi bisa kehilangan nyawanya, tertabrak mesin berat atau tertimbun sampah. Praktik ini telah berlangsung selama bertahun-tahun karena pemiliknya tidak perlu repot mencari rumput dan justru mengandalkan limbah makanan manusia untuk memberi makan ternak mereka.",
    "director": "David Darmadi, Lidia Afrilita",
    "dbio": "David Darmadi adalah lulusan Televisi dan Film ISI Padangpanjang (2014) dan pendiri Komunitas Sarueh. Dari 2016 hingga 2018, ia memproduksi 23 \"Daily Documentary\", termasuk Jembatan Sibuk yang terpilih di FFD Yogyakarta dan Arkipel. Lidia Afrilita berlatar belakang dokumenter, linguistik, dan pendidikan. Karya pertamanya, Padang In Carnival (2010), telah diputar di kancah lokal dan internasional. Keduanya berkolaborasi dalam film Diary of Cattle (2018) yang sukses meraih penghargaan Tribeca Film Institute, tayang perdana di Visions Du Réel 2019, dan diputar di lebih dari 60 festival film dunia.",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/POSTER-DOC-1-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/DoC-3.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/DoC-1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/DoC-2.png"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "a-tale-of-the-stolen-river",
    "title": "A Tale of the Stolen River",
    "year": 2025,
    "country": "Indonesia",
    "duration": 29,
    "genre": "Documentary",
    "rating": "13+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "vidio"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171633_3.32.1.png",
    "synopsis": "Syamsiah dan Pandi hidup sederhana bersama anak dan cucu mereka di Sepaku, Kalimantan Timur. Kehidupan damai mereka berubah ketika pembangunan ibu kota baru Indonesia dimulai di tanah kelahiran mereka. Suara alat berat dan ancaman kehilangan tanah serta sumber air menghadirkan ketidakpastian. Akankah mereka mampu mempertahankan kehidupan yang selama ini mereka jalani?",
    "director": "Mahatma Putra",
    "dbio": "Mahatma Putra adalah sutradara dokumenter asal Indonesia yang saat ini berbasis di Bali. Ia menerima fellowship selama satu tahun dari PPIA–Voice of America di Washington, D.C, sebelum mendirikan Anatman Pictures pada 2013, sebuah rumah produksi dokumenter dan komersial yang telah meraih berbagai penghargaan nasional dan internasional, seperti Citra Pariwara, Piala Citra, AdFest, Balinale, dan Rhode Island International Film Festival. Gaya dokumenter Putra memadukan praktik mindfulness untuk mengajak penonton merefleksikan kontribusi yang dapat dilakukan setiap orang melalui tindakan-tindakan kecil dalam kehidupan sehari-hari.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-08-26-at-09.37.29-Muttaqiena-Imaamaa-200x300.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/1-A-Tale-of-the-Stolen-River-Anak-Sungai-A3--scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171633_3.32.1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171646_1.19.1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171558_1.122.1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171623_2.68.1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171629_2.112.1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171637_5.1.1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still-2025-05-19-171919_2.25.1.png"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "electric-wongaloo",
    "title": "Electric Wongaloo",
    "year": 2024,
    "country": "Singapore",
    "duration": 14,
    "genre": "2024",
    "rating": "7+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "jitex"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/still1-Electric-Wongaloo.jpg",
    "synopsis": "Berusaha menemukan kembali cinta setelah kepergian sang istri, Albert memasuki dunia kencan modern. Menghadapi berbagai rintangan seperti cucu yang tidak merestui hubungannya, catfish, dan pesta retro yang kacau, ia menyadari bahwa tantangan terbesarnya adalah belajar untuk merelakan masa lalu.",
    "director": "Arel Koh",
    "dbio": "Arel Koh adalah seorang penulis dan sutradara yang berbasis di Singapura. Kepekaannya berada di antara realisme dan genre, sering kali memadukan keduanya dalam karya-karyanya. Ia ingin film untuk menceritakan kisah-kisah tentang harapan dan cinta. Ia menantikan kesempatan untuk segera menyutradarai film panjangnya sendiri.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/solos_v2-91-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Keyart-Electric-Wongaloo-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/still1-Electric-Wongaloo.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Portrait-Electric-Wongaloo-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Landscape-Electric-Wongaloo-scaled.jpg"
    ]
   },
   {
    "slug": "stacy-2",
    "title": "Stacy",
    "year": 2025,
    "country": "Taiwan",
    "duration": 9,
    "genre": "Animation, Drama",
    "rating": "7+",
    "program": "jfw360",
    "progs": [
     "jfw360",
     "jitex"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2025/10/stacy-still5-Cinema-World-1.jpg",
    "synopsis": "Toothbag bergulat dengan emosinya yang kacau dan ketidakmampuannya merelakan kepergian sahabatnya. Dalam sebuah mimpi yang tak terduga, sahabatnya datang. Ia terbangun, dan belajar untuk melepaskan rasa bersalahnya.",
    "director": "Yi-Ling Lin",
    "dbio": "Yi-Ling, Lin, lahir pada tahun 2002 di Tainan, Taiwan. Ia sedang menempuh studi di Taipei National University of the Arts. Dirinya selalu memiliki sesuatu yang sangat ingin diungkapkannya, dengan harapan hal itu dapat beresonansi dengan orang-orang yang dicintainya melalui animasi.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2025/10/2.Stacy_Directors-photo-Cinema-World-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2025/10/4.Stacy_Poster-Cinema-World-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2025/10/stacy-still5-Cinema-World-1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2025/10/stacy-still1-Cinema-World.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2025/10/stacy-still2-Cinema-World.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2025/10/stacy-still3-Cinema-World.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2025/10/stacy-still4-Cinema-World.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2025/10/stacy-still5-Cinema-World.jpg"
    ],
    "moods": [
     "keluarga"
    ]
   },
   {
    "slug": "the-world-came-flooding-in",
    "title": "The World Came Flooding in",
    "year": 2025,
    "country": "Australia",
    "duration": 30,
    "genre": "VR 360",
    "rating": "7+",
    "program": "jfw-vision-2026",
    "progs": [
     "jfw-vision-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/iknowles-vsowerwine_theworldcamefloodingin_2026-1-scaled.jpg",
    "synopsis": "Melalui virtual reality (VR), The World Came Flooding In mengeksplorasi resiliensi ketika segalanya telah tersapu banjir. Marina, Antoinette, dan Tom berbagi kisah pribadi mereka saat menghadapi bencana iklim di berbagai wilayah Australia bagian timur. Meski terpisah ribuan kilometer, pengalaman yang sama menyatukan mereka. Kisah-kisah mereka kemudian membentuk satu kisah kebersamaan yang kuat.",
    "director": "Isobel Knowles and Van Sowerwine",
    "dbio": "Isobel Knowles dan Van Sowerwine memiliki ketertarikan yang sama pada animasi stop-motion, storytelling, dan teknologi. Mereka membuat film animasi, karya XR, dan instalasi imersif dengan detail yang kaya serta pendekatan teknologi yang kreatif. Mereka tertarik pada ketegangan yang tersembunyi di balik situasi yang tampak tenang, serta bagaimana sebuah cerita dan cara penyampaiannya dapat memengaruhi cara kita melihat dunia. Film dan karya imersif mereka telah diputar perdana di berbagai festival film dunia, termasuk Cannes, tempat mereka meraih Special Mention, serta Venice, Rotterdam, Chicago, dan Sundance. Mereka juga telah menerima berbagai penghargaan, termasuk Queensland's National New Media Art Award, serta penghargaan dari Thessaloniki International Film Festival dan AIDC untuk kategori Best Immersive/Interactive Documentary.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Isobel-Knowles-and-Van-Sowerwine-300x215.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/iknowles-vsowerwine_theworldcamefloodingin_2026-3-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/iknowles-vsowerwine_theworldcamefloodingin_2026-1-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/The-World-Came-Flooding-in_Marina-9-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/The-World-Came-Flooding-in_Marina-3-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/The-World-Came-Flooding-in-5-Installation-photo-Lauren-Dunn.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/iknowles-vsowerwine_theworldcamefloodingin_2026-2-scaled.jpg"
    ]
   },
   {
    "slug": "yellowfin",
    "title": "Yellowfin",
    "year": 2026,
    "country": "Philippines",
    "duration": 13,
    "genre": "VR 360",
    "rating": "13+",
    "program": "jfw-vision-2026",
    "progs": [
     "jfw-vision-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.38.40.png",
    "synopsis": "Setelah bertahun-tahun mendekam di penjara, Popi, 28 tahun, kembali ke desa pesisirnya. Namun, ia mendapati istrinya telah melanjutkan hidup dan membangun keluarga baru. Kehilangan arah dalam hidupnya sendiri, Popi kemudian berlayar di perairan Laut Sulawesi untuk mencari ketenangan dan tujuan hidup. Perjalanannya yang seorang diri berubah menjadi pengalaman yang aneh dan tak terduga ketika ia menyelamatkan seorang anggota penjaga pantai yang terdampar, menemukan harta karun emas tersembunyi, dan bertemu dengan putri duyung yang terluka.",
    "director": "E Del Mundo",
    "dbio": "E del Mundo adalah penulis, sutradara, produser, dan eksekutif film asal Filipina. Ia menerima Ani ng Dangal Award for Cinema dari Philippine National Commission for Culture and the Arts serta Film Ambassadorship Award dari Film Development Council of the Philippines. Ia menyelesaikan pendidikan pre-law di De La Salle University dan meraih gelar Master of Fine Arts in Film dari New York Film Academy. Saat bekerja di bagian Studio Operations di Warner Bros., ia terpilih mengikuti Women in Film’s Mentor Circle di Los Angeles.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/E-Del-Mundo-255x300.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Yellowfin_Cannes-Poster_Vertical_9x16-3375-x-6000-px_Digital-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.38.40.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.38.32.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.38.21.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.38.13.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.39.31.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.39.24.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.39.17.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-09-24-at-23.39.10.png"
    ]
   },
   {
    "slug": "trick",
    "title": "Trick",
    "year": 2026,
    "country": "Italy",
    "duration": 116,
    "genre": "Psychological Thriller",
    "rating": "13+",
    "program": "global-feature-official-selection-2026",
    "progs": [
     "global-feature-official-selection-2026",
     "italian-screens-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/1-1-scaled.jpg",
    "synopsis": "Ilustrator sukses Daniele Mallarico pergi ke Napoli untuk menjaga cucunya yang berusia empat tahun ketika putrinya pergi selama beberapa hari. Pekerjaan menjaga anak yang awalnya tampak sederhana berubah menjadi duel psikologis yang halus, ketika imajinasi sang anak yang tanpa batas perlahan menggoyahkannya. Terjebak bersama di apartemen, Daniele harus menghadapi sesuatu yang jauh lebih mengusik daripada kenakalan seorang anak: ketakutan akan penuaan dan hilangnya kreativitas. Melalui pertemuan yang tak biasa ini, ia mungkin dapat menemukan kembali kekuatan imajinasi yang ia kira telah hilang.",
    "director": "Mario Martone",
    "dbio": "Mario Martone adalah sutradara teater dan film yang berkarya di dunia teater avant-garde sejak 1977 dan mendirikan kelompok teater False Movement. Karya-karya yang ia sutradarai bersama kelompok ini menjadi rujukan dalam dunia teater, sinema, dan seni visual. Film panjang pertamanya, Death of a Neapolitan Mathematician, meraih Penghargaan Juri di Festival Film Venesia pada 1992. Ia juga menyutradarai sejumlah film pendek, dokumenter, dan rekaman pertunjukan teater, termasuk Rasoi, manifesto terkenal kelompok United Theatres.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Mario-Martone-300x200.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/1-1-scaled.jpg"
    ],
    "kw": [
     "family",
     "loneliness",
     "aging"
    ],
    "moods": [
     "tegang"
    ]
   },
   {
    "slug": "the-forbidden-city",
    "title": "The Forbidden City",
    "year": 2025,
    "country": "Italy",
    "duration": 139,
    "genre": "Action",
    "rating": "17+",
    "program": "global-feature-official-selection-2026",
    "progs": [
     "global-feature-official-selection-2026",
     "italian-screens-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BZjFiOTQ5ZDgtYjYzMi00OTgwLTkyYjYtNTIzMTkyY2Y4YWIyXkEyXkFqcGc@._V1_-scaled.jpg",
    "synopsis": "Anak seorang pemilik restoran yang terlilit utang bergabung dengan seorang perempuan asing dalam mencari saudara perempuannya. Bersama-sama, mereka harus menghadapi dan melawan anggota kelompok kriminal paling kejam di dunia bawah tanah Roma.",
    "director": "Gabriele Mainetti",
    "dbio": "Gabriele Mainetti adalah aktor, sutradara, produser, dan komponis asal Italia. Film pendeknya, Tiger Boy (2012), masuk dalam daftar film pendek yang dipertimbangkan untuk nominasi Academy Awards ke-86 dalam kategori Live Action Short. Film panjang pertamanya, Lo chiamavano Jeeg Robot (2016), memenangkan delapan penghargaan David di Donatello, termasuk Sutradara Terbaik dan Aktor Terbaik.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BMzI2ODJlNTAtMDE0MC00N2Y4LWFhMDMtZmNhMzc4N2JiZjVhXkEyXkFqcGc@._V1_CR19707911186_-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/eSwDbpNHm19QVfX2Da6jdvaPWTh-scaled.webp",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BZjFiOTQ5ZDgtYjYzMi00OTgwLTkyYjYtNTIzMTkyY2Y4YWIyXkEyXkFqcGc@._V1_-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/The-Forbidden-City.webp",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BODVhNTZjMTYtMDU3MC00MDU4LTg1ZjQtMWFlYWMyZTQ4NjRjXkEyXkFqcGc@._V1_.jpg"
    ],
    "kw": [
     "martial arts",
     "family",
     "romance",
     "revenge",
     "crime"
    ],
    "cw": [
     "Violence",
     "Nudity"
    ],
    "moods": [
     "tegang"
    ]
   },
   {
    "slug": "sejuk-ini-karena-aku",
    "title": "Sejuk Ini Karena Aku",
    "year": 2026,
    "country": "Indonesia",
    "genre": "Drama",
    "rating": "13+",
    "program": "jakarta-film-fund-2026",
    "progs": [
     "jakarta-film-fund-2026",
     "jff-x-vidio-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-YEAR-WITHOUT-SUMMER_STILLS1.jpg",
    "synopsis": "Uus mengikuti keseharian Surya bekerja sembari terus membujuknya untuk meninggalkan rumah mereka. Namun, ketika Agoy, teman lama mereka, kehilangan tempat tinggal, Surya memilih untuk menampungnya. Kehadiran Agoy membuat Uus tidak nyaman dan memaksanya mempertanyakan pandangannya terhadap orang-orang yang memilih bertahan di tempat yang perlahan runtuh, sekaligus memahami kembali arti kenyamanan baginya.",
    "director": "Rayhan Dharmawan",
    "dbio": "Rayhan adalah seorang sutradara film asal Indonesia yang berbasis di Jakarta dan pendiri rumah produksi Poolside Studios. Film pendeknya, Film untuk Babeh (2022), telah diputar di berbagai festival film internasional, termasuk Toronto Reel Asian 2022 dan Show Me Shorts 2023 New Zealand. Saat ini, Rayhan bekerja secara independen sebagai fotografer dan sutradara komersil. Sebagai seorang seniman, ia mengeksplorasi tema-tema nostalgia, keturunan, dan hubungan antar generasi. Menyampaikan cerita-cerita personal yang kritis terhadap isu-isu lokal dan global.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/TYWS_Foto-Sutradara_Rayhan-Dharmawan-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/A0_OFFICIAL-POSTER_THE-YEAR-WITHOUT-SUMMER-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-YEAR-WITHOUT-SUMMER_STILLS1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-YEAR-WITHOUT-SUMMER_STILLS2.jpg"
    ]
   },
   {
    "slug": "first-step",
    "title": "First Step",
    "year": 2026,
    "country": "Indonesia",
    "genre": "Drama",
    "rating": "13+",
    "program": "jakarta-film-fund-2026",
    "progs": [
     "jakarta-film-fund-2026",
     "jff-x-vidio-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/First-Step_Stills2.jpeg",
    "synopsis": "Menjelang peringatan 100 hari kepergian adiknya, Tan Man Moy, 62 tahun, bergabung dengan komunitas line dance di Petak Enam. Ketika kebahagiaan perlahan kembali ke dalam hidupnya, ia justru merasa bersalah karena bisa menikmati hidup lagi tanpa kehadiran orang yang paling ia cintai.",
    "director": "Jessica Rai",
    "dbio": "Lahir di Jakarta dari keluarga Indonesia keturunan Tionghoa-Jawa, Jessica Rai adalah seorang filmmaker dengan peminatan Directing & Writing. Ia memiliki ketertarikan besar dalam menciptakan cerita yang emosional dan dekat dengan pengalaman manusia, sekaligus menikmati proses kerja kolaboratif dalam lingkungan produksi film. Jessica telah menyutradarai beberapa film pendek dan bekerja sebagai asisten sutradara dalam berbagai proyek music video, iklan, dan serial. Pengalaman tersebut membentuk kemampuannya dalam memimpin tim kreatif, beradaptasi di lapangan, serta menerjemahkan ide menjadi visual yang kuat dan bermakna.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Directors-Portrait-updated-Jessica-Christabel-300x169.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/First-Step_Stills2.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/First-Step_Stills1.jpeg"
    ]
   },
   {
    "slug": "satu-bungkus",
    "title": "Satu Bungkus",
    "year": 2026,
    "country": "Indonesia",
    "duration": 15,
    "genre": "Comedy, Drama",
    "program": "jakarta-film-fund-for-students-2026",
    "progs": [
     "jakarta-film-fund-for-students-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Copy-of-DSC06565-scaled.jpg",
    "synopsis": "Bella, siswi pindahan SMA Swasta yang masih merasa asing memutuskan mengikuti teman-teman barunya di SMA Negeri jalan bareng di Glodok. Namun, peristiwa penjambretan HP memaksa mereka menyusuri kawasan itu bersama dan membuatnya perlahan memahami bahwa kebersamaan tidak ditentukan oleh kesamaan.",
    "director": "Geraldine Ghifania",
    "dbio": "Geraldine Gifhania, lahir di Jakarta pada tanggal 20 Februari 2009 dan saat ini merupakan siswa aktif dalam organisasi Media Informasi dan Komunikasi pada SMA Negeri 2 Jakarta",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/IMG_0587-300x169.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Poster-Satu-Bungkus_Draft-2-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Copy-of-DSC06565-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/1.1-scaled.jpg"
    ],
    "moods": [
     "ketawa"
    ]
   },
   {
    "slug": "sirkular",
    "title": "Sirkular",
    "year": 2026,
    "country": "Indonesia",
    "duration": 15,
    "genre": "Drama",
    "program": "jakarta-film-fund-for-students-2026",
    "progs": [
     "jakarta-film-fund-for-students-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Film.jpg",
    "synopsis": "Putri tinggal di pesisir Jakarta yang dipenuhi gunungan cangkang kerang. Ketika ibunya jatuh sakit, Putri mengambil alih pekerjaannya mengupas kerang. Tanpa disadari, usahanya untuk bertahan hidup justru perlahan membawa Putri mengulangi siklus hidup tragis yang dialami ibunya.",
    "director": "Darrel Islami Pasha",
    "dbio": "Lahir di Jakarta pada 06 April 2009, Darrel merupakan siswa kelas XII SMAN 6 Jakarta yang memiliki ketertarikan pada film, khususnya dalam penyutradaraan dan penulisan naskah. Darrel merupakan Direktur Utama ekstrakurikuler film SMAN 6 Jakarta “Sinemahakam”, selama Darrel memimpin ia berhasil meraih penghargaan di setiap karyanya. Darrel merupakan siswa yang aktif dalam berorganisasi dan berprestasi secara akademik maupun non-akademik. Bagi Darrel, film adalah kanvas, tempat gagasan dan suara hati menemukan bentuk seninya.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Foto-Sutradara-300x201.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Poster-Film-.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Film.jpg"
    ]
   },
   {
    "slug": "holy-crowd",
    "title": "Holy Crowd",
    "year": 2026,
    "country": "Indonesia",
    "duration": 16,
    "genre": "Drama",
    "rating": "13+",
    "program": "next-step-studio-indonesia-2026",
    "progs": [
     "next-step-studio-indonesia-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Holy-Crowd-1-KawanKawan-Media.png",
    "synopsis": "Ratna yang berusia 30 tahun, tiba-tiba bangkit dari kematian saat pemakamannya sendiri. Meski tak bisa berbicara, tubuhnya mulai menunjukkan kemampuan menyembuhkan berbagai penyakit. Suaminya, Arif, pun tanpa sengaja menjadi pusat perhatian. Kabar tentang “mukjizat” itu segera menyebar. Warga berdatangan, begitu pula orang-orang yang ingin mencari keuntungan dan para tokoh agama. Di tengah ramainya orang yang percaya dan memanfaatkan keadaan, batas antara iman dan kepentingan pribadi semakin kabur. Hingga akhirnya, mukjizat yang awalnya membawa harapan justru berkembang menjadi sesuatu yang tak lagi bisa dikendalikan.",
    "director": "M. Reza Fahriyansyah & Ananth Subramaniam",
    "dbio": "M. Reza Fahriyansyah adalah penulis dan sutradara asal Indonesia. Film-film pendeknya telah diputar di Clermont-Ferrand, Locarno, JAFF, QCinema, Hanoi, dan Tampere. Dancing Color (2022) tayang perdana di Pardi di Domani, Locarno, dan memenangkan Film Pendek Terbaik di Festival Film Indonesia 2022. Saat ini ia mengembangkan film panjang debutnya, Unholy, yang meraih penghargaan Proyek Terbaik di Bangkok Asian Project Market 2025. Ananth Subramaniam adalah filmmaker Malaysia keturunan Tamil. Film pendeknya, Bleat!, tayang perdana di La Semaine de la Critique, Cannes 2025, dan memenangkan Queer Palm. Ia sedang mengembangkan film panjang debutnya, Pray To The Thunder, dengan dukungan berbagai program dan pasar film internasional.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/01-Reza-Ananth-KawanKawan-Media-300x225.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Next-Step-Studio-Indonesia-Compressed-KawanKawan-Media-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Holy-Crowd-1-KawanKawan-Media.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Holy-Crowd-2-KawanKawan-Media.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Holy-Crowd-3-KawanKawan-Media.png"
    ],
    "kw": [
     "death",
     "spirituality",
     "social commentary",
     "healing"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "original-wound",
    "title": "Original Wound",
    "year": 2026,
    "country": "Indonesia",
    "duration": 14,
    "genre": "Drama",
    "rating": "17+",
    "program": "next-step-studio-indonesia-2026",
    "progs": [
     "next-step-studio-indonesia-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Original-Wound-1-KawanKawan-Media-scaled.jpg",
    "synopsis": "Setelah ibu mereka meninggal, seorang kakak beradik tetap tinggal di rumah yang selama ini berada di bawah kendalinya. Di sana, mereka mencoba berdamai dengan ingatan yang berbeda tentang sang ibu, antara pengalaman mendapat kasih sayang dan kekerasan. Seiring ritual, tubuh, dan kenangan saling berkaitan, duka yang mereka rasakan perlahan mengungkap luka dan keterikatan yang lebih dalam. Meski sang ibu telah tiada, pengaruhnya masih terus membayangi kehidupan mereka.",
    "director": "Shelby Kho and Sein Lyan Tun",
    "dbio": "Shelby Kho adalah filmmaker dan penulis asal Indonesia. Film pendeknya, I Took A Nap and I Miss You (2022) dan Ocean (2023), diputar di Minikino dan Singapore International Film Festival. Film panjang debutnya, Terbakar, meraih Most Promising Project Award di Southeast Asian Film Lab, SGIFF 2023, dan kini dalam tahap pengembangan bersama Red Sea Film Festival. Ia juga sedang menempuh MFA Penulisan Fiksi di Columbia University. Sein Lyan Tun adalah filmmaker Myanmar yang berbasis di Paris. Film pendeknya, Everybody’s Gotta Love Sometimes, tayang perdana di Busan IFF 2023 dan mendapat Sonje Special Mention. Karya-karyanya juga diputar di Winterthur, Clermont-Ferrand, dan Locarno. Film terbarunya, One Tropical Rain of Love and Guilt, terpilih untuk Clermont-Ferrand 2026.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/02-Shelby-Sein-KawanKawan-Media-300x225.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Next-Step-Studio-Indonesia-Compressed-KawanKawan-Media-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Original-Wound-1-KawanKawan-Media-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Original-Wound-2-KawanKawan-Media.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still-Original-Wound-3-KawanKawan-Media.png"
    ],
    "kw": [
     "memories",
     "family",
     "siblinghood",
     "grief",
     "generational trauma"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "salam-dahsyat-fantastis-luar-biasa",
    "title": "Salam Dahsyat Fantastis Luar Biasa",
    "year": 2025,
    "country": "Indonesia",
    "duration": 24,
    "genre": "Thriller, Drama",
    "rating": "13+",
    "program": "layar-indonesiana-2026",
    "progs": [
     "layar-indonesiana-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/10.png",
    "synopsis": "Angga, seorang pekerja kantoran yang menjadi tulang punggung keluarganya, terjerat utang pinjol. Di tengah keterpurukannya, ia diajak seorang teman menghadiri seminar finansial yang dipimpin Mira Prameswari, motivator karismatik yang konon memiliki indra keenam. Apa yang awalnya tampak seperti jalan menuju kebebasan finansial justru berubah menjadi pengalaman absurd, penuh teriakan afirmasi dan ritual ekstrem. Ketika batas antara motivasi dan manipulasi mulai kabur, Angga terjebak dalam pergulatan antara logika dan harapan untuk menemukan jalan keluar yang sebenarnya hanya ilusi.",
    "director": "Nadina Habsjah (Nadin) & Yusgunawan Marto (Yus)",
    "dbio": "Nadina Habsjah merupakan lulusan University of Technology Sydney jurusan Media Arts and Production. Ia ikut mendirikan NYRA Studio dan berpengalaman sebagai produser untuk berbagai serial populer seperti Ratu Adil dan Katarsis serta film layar lebar BASE Entertainment, Perempuan Tanah Jahanam. Kini, ia aktif berkarya sebagai produser dan sutradara di NYRA Studio. Sementara itu, Yusgunawan Marto menempuh studi film di Art Institute of Houston untuk mencari pelarian dari latar belakang keluarga yang represif. Kecewa dengan dunia periklanan, ia menyalurkan emosi dan keresahannya ke dalam proyek film personal yang liar, mendalam, sekaligus tragis. Bersama-sama, keduanya menjadi penggerak kreatif di NYRA Studio.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Amazing-Fantastic-Extraordinary-People_Nadina-Habsjah-300x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Amazing-Fantastic-Extraordinary-People-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/10.png"
    ],
    "kw": [
     "social commentary",
     "satire",
     "debt",
     "economy"
    ],
    "moods": [
     "ketawa",
     "tegang"
    ]
   },
   {
    "slug": "bulan-di-tepian-surga",
    "title": "Bulan di Tepian Surga",
    "year": 2025,
    "country": "Indonesia",
    "duration": 17,
    "genre": "Drama",
    "rating": "13+",
    "program": "layar-indonesiana-2026",
    "progs": [
     "layar-indonesiana-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/BULAN-STILL_1.jpg",
    "synopsis": "Di sebuah pulau yang selama ini selalu dianggap sebagai surga, seorang janda muda kehilangan suaminya karena mengejar impian bekerja di kapal pesiar. Kini, ia berada di persimpangan: pergi untuk mencari kehidupan baru, atau tetap tinggal dan perlahan tenggelam dalam keindahan pulau yang menjadi tempat tinggalnya.",
    "director": "Rai Pendet",
    "dbio": "Rai Pendet adalah seorang pembuat film asal Ubud, Bali, yang dikenal lewat karyanya yang menyoroti hubungan antara budaya, identitas, dan ekspresi sinematik. Pada tahun 2016, ia turut mendirikan Silurbarong.co, komunitas film kolaboratif di Ubud yang aktif memajukan sinema lokal melalui pemutaran film, lokakarya, dan kolaborasi kreatif. Film pendeknya Tarian Bumi tayang di berbagai kota Eropa, Depth of the Bamboo Forest meraih penghargaan di China Micro-Film Festival, dan KOTAK disutradarai oleh Dian Sastrowardoyo menunjukan pendekatan eksperimentalnya. Sebagai co-producer SAMSARA karya Garin Nugroho, Rai terus memperluas eksplorasi artistiknya. Naskah terbarunya, Bulan di Tepian Surga, dikembangkan melalui beasiswa Australia Awards Indonesia di Griffith Film School.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Bulan-At-The-Edge-of-Paradise-1-225x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Bulan-At-The-Edge-of-Paradise-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/BULAN-STILL_1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/BULAN-STILL_2.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/BULAN-STILL_4.jpg"
    ],
    "kw": [
     "women",
     "culture",
     "migration",
     "urban"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "katumbiri-nutug-leuwi",
    "title": "Katumbiri Nutug Leuwi",
    "year": 2025,
    "country": "Indonesia",
    "duration": 16,
    "genre": "Drama",
    "program": "layar-anak-indonesiana-tv-2026",
    "progs": [
     "layar-anak-indonesiana-tv-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-10-07-at-11.00.56-scaled.png",
    "synopsis": "Percaya bahwa pelangi yang menyentuh sungai bisa membawa keajaiban, sekelompok anak tergerak membersihkan sungai yang kotor agar para bidadari mau datang. Berkat gotong royong warga, sungai menjadi bersih, pelangi akhirnya menyentuh air, dan keceriaan di kampung pun kembali hidup.",
    "director": "Arfi Sn",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Katumbiri-Nutug-Leuwi-.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-10-07-at-11.00.56-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-10-07-at-11.00.25-scaled.png"
    ]
   },
   {
    "slug": "samasta-allegra",
    "title": "Samasta Allegra",
    "year": 2025,
    "country": "Indonesia",
    "duration": 15,
    "genre": "Drama",
    "program": "layar-anak-indonesiana-tv-2026",
    "progs": [
     "layar-anak-indonesiana-tv-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-10-06-at-09.06.52-scaled.png",
    "synopsis": "Allegra, seorang anak yang sering membuang makanan, tanpa sengaja terjebak di dunia ajaib tempat sayuran dapat berbicara. Di sana, ia dikejar oleh Brokoli, sayur yang paling ia benci, lalu dipaksa oleh Wortel untuk bertemu Dewi Sri. Alle mengetahui bahwa Dewi Sri semakin kehilangan kekuatannya sehingga dunia ajaib itu perlahan mulai lenyap. Keadaan itu sangat memengaruhi ibunya di dunia nyata. Untuk menyelamatkan ibunya, Alle harus menghadapi Brokoli dan menemukan cara untuk mengembalikan kekuatan Dewi Sri.",
    "director": "Della Kartika",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/SAMASTA-ALLEGRA-scaled.jpeg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-10-06-at-09.06.52-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Screenshot-2026-10-07-at-11.09.27-scaled.png"
    ]
   },
   {
    "slug": "el-aspirante",
    "title": "El Aspirante",
    "year": 2025,
    "country": "Spain",
    "duration": 15,
    "genre": "Fantasy, Sci-fi",
    "rating": "13+",
    "program": "global-animation-official-selection-2-2026",
    "progs": [
     "global-animation-official-selection-2-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/EL-ASPIRANTE-02-Conflictivos-Productions-scaled.jpg",
    "synopsis": "Ini adalah kisah keseharian seorang pegawai negeri yang tinggal dan bekerja di sebuah ruangan mungil, berantakan, dan suram. Misi hidupnya adalah menolak setiap permohonan yang diajukan di loketnya, sembari terus dihantui ketakutan bahwa suatu hari seseorang akan datang dengan seluruh persyaratan lengkap dan memaksanya menggunakan cap hijau tanda persetujuan.",
    "director": "Sam Orti",
    "dbio": "Lahir di Valencia, pembuat film serba bisa ini dikenal melalui film-film pendek peraih penghargaan, seperti Vicenta, The Werepig, dan Encarna, serta film panjang debutnya, Pos Eso. Selama lebih dari 25 tahun, ia menekuni animasi stop-motion, mengembangkan proyek personal dan berkolaborasi dengan berbagai perusahaan serta studio di seluruh dunia. Filmografinya juga mencakup Imaginario, Routine: The Prohibition, Carpe Diem, Parallels, The Fence, dan The Aspirant. Melalui karya-karya terbarunya, ia terus mengeksplorasi arah baru dalam filmografi sekaligus menyalurkan ketertarikannya pada seni gambar, patung, dan musik rock and roll.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/foto-del-director-Conflictivos-Productions-210x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/poster_EL-ASPIRANTE-Conflictivos-Productions-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/EL-ASPIRANTE-02-Conflictivos-Productions-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/EL-ASPIRANTE-03-Conflictivos-Productions-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/EL-ASPIRANTE-04-Conflictivos-Productions-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/EL-ASPIRANTE-04-Conflictivos-Productions-1-scaled.jpg"
    ],
    "kw": [
     "dystopian",
     "work/labour"
    ],
    "cw": [
     "violence"
    ],
    "moods": [
     "tegang"
    ]
   },
   {
    "slug": "a-voix-basse",
    "title": "À Voix Basse",
    "year": 2025,
    "country": "France, Tunisia",
    "duration": 113,
    "genre": "Drama",
    "rating": "21+",
    "program": "currents-2026",
    "progs": [
     "currents-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00114478©LeylaBouzid-scaled.jpg",
    "synopsis": "Kembali ke Tunisia untuk menghadiri pemakaman pamannya, Lilia bertemu kembali dengan keluarganya yang tidak tahu banyak tentang kehidupannya di Paris, terutama soal kehidupan percintaannya. Lilia berusaha mengungkap misteri di balik kematian mendadak pamannya, tetapi pencariannya justru membawanya pada berbagai rahasia keluarga. Di rumah itu, tiga generasi perempuan hidup bersama dalam kesunyian dan tradisi yang kuat. Lilia pun perlahan mengetahui sisi keluarganya yang selama ini tersembunyi.",
    "director": "Leyla Bouzid",
    "dbio": "Leyla Bouzid adalah pembuat film dan penulis skenario asal Tunisia yang lahir dan besar di Tunis. Setelah mempelajari sastra Prancis di Sorbonne, ia menempuh pendidikan penyutradaraan di La Fémis, Paris. Film panjang pertamanya, As I Open My Eyes (2015), tayang perdana di Venice Film Festival dan meraih lebih dari 40 penghargaan internasional. Film keduanya, A Tale of Love and Desire (2021), menjadi film penutup Critics’ Week di Cannes. Film terbarunya, À voix basse, tayang perdana dalam kompetisi Berlinale 2026.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/2022_-_Rendez-vous_dUnifrance_a_Paris_-_Philippe_Quaisse__Unifrance-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/A-Voix-Basse-Affiche-120x160_13.03_page-0001.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00114478©LeylaBouzid-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00116732R©LeylaBouzid-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00132950_SB©LeylaBouzid-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00170013©LeylaBouzid-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00179245_S©LeylaBouzid-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00215448_SB©LeylaBouzid-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/AVoixBasse_00220094R©LeylaBouzid-scaled.jpg"
    ],
    "kw": [
     "love/romance",
     "gender",
     "sexuality",
     "family",
     "grief"
    ],
    "cw": [
     "Sex Scene",
     "Intimacy"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "rosebush-pruning",
    "title": "Rosebush Pruning",
    "year": 2026,
    "country": "Italy, Germany, Spain, United Kingdom",
    "duration": 94,
    "genre": "Comedy, Drama",
    "rating": "17+",
    "program": "currents-2026",
    "progs": [
     "currents-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Callum-Turner.-Photo-credit-Felix-Dickinson-scaled.jpg",
    "synopsis": "Di sebuah vila mewah di bawah matahari Catalonia, empat bersaudara asal Amerika, Jack, Ed, Anna, dan Robert, hidup nyaman dari kekayaan warisan keluarga. Mereka mengabaikan keinginan ayah mereka yang tunanetra dan mencari perhatian serta kasih sayang satu sama lain, termasuk lewat pakaian desainer yang mereka kenakan. Namun, keadaan berubah ketika Jack, anak sulung yang selama ini menjadi perekat keluarga, mengatakan bahwa ia akan tinggal bersama pacarnya, Martha. Hubungan mereka pun mulai renggang. Ed kemudian mencoba mencari tahu apa yang sebenarnya terjadi pada ibu mereka. Sedikit demi sedikit, kebohongan lama mulai terungkap dan keluarga ini perlahan kehilangan keutuhan mereka.",
    "director": "Karim Aïnouz",
    "dbio": "Karim Aïnouz adalah sutradara film, penulis skenario, dan seniman visual Brasil-Aljazair yang dikenal lewat gaya visual berani dan cerita yang mengangkat isu politik. Karyanya mencakup film panjang, film pendek eksperimental, dan instalasi yang mengeksplorasi karakter, ingatan, dan perubahan. Ia mendapat perhatian internasional lewat Madame Satã (2002), yang tayang perdana di Un Certain Regard, Cannes. Empat filmnya kemudian berturut-turut diputar di Cannes: The Invisible Life (2019), Mariner of the Mountains (2021), Firebrand (2023), dan Motel Destino (2024). Karyanya mengangkat identitas kelompok minoritas seksual, pengalaman diaspora, dan ingatan sejarah.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Portrait-Karim_©Maria-Lobo-300x199.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/RP_KeyArt_OS_EN_ComingSoon-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Callum-Turner.-Photo-credit-Felix-Dickinson-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Riley-Keough-Lukas-Gage-Callum-Turner.-Photo-credit-Felix-Dickinson-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Pamela-Anderson.-Photo-credit-Felix-Dickinson-scaled.jpg"
    ],
    "kw": [
     "family",
     "satire"
    ],
    "cw": [
     "Violence"
    ],
    "moods": [
     "ketawa",
     "galau"
    ]
   },
   {
    "slug": "dead-end",
    "title": "Dead End",
    "year": 2026,
    "country": "Hong Kong, China",
    "duration": 88,
    "genre": "Drama",
    "rating": "13+",
    "program": "hong-kong-gala-presentation-made-in-hong-kong-2026",
    "progs": [
     "hong-kong-gala-presentation-made-in-hong-kong-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MainVisual-scaled.jpg",
    "synopsis": "Herman adalah seorang programmer komputer sekaligus ayah dari seorang putri berusia satu tahun. Ketika Lok muncul dan mengaku sebagai saudara tirinya, sembari terus mendesaknya tentang kematian sang ayah, keseharian Herman perlahan mulai berantakan. Lok terus berada di sekitar Herman dan tanpa henti memicu kembali traumanya. Hingga suatu hari, Lok tiba-tiba menghilang.",
    "director": "Isabella Lam Lok-hin",
    "dbio": "Isabella Lam Lok-hin merupakan lulusan School of Creative Media, City University of Hong Kong. Film pendeknya, On Sleepless Roads, the Sleepless Goes (2012), meraih Creativity Award di Fresh Wave International Short Film Festival dan mendapat Jury Recommendation di Hong Kong Independent Short Film and Video Awards. Ia kemudian terlibat dalam berbagai produksi film di Hong Kong. Dead End merupakan debut film panjangnya.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Director-300x200.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/POSTER_teaser-engbilingual-0831-F-OL_27x38-copy-32MB-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MainVisual-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/2-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/3-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/4-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/5-scaled.jpg"
    ],
    "kw": [
     "crime/investigation",
     "family",
     "mother son relationship"
    ],
    "cw": [
     "Suicide"
    ],
    "moods": [
     "galau",
     "tegang"
    ]
   },
   {
    "slug": "10s-across-the-borders",
    "title": "10s Across the Borders",
    "year": 2025,
    "country": "Philippines, Singapore, Germany, Indonesia",
    "duration": 103,
    "genre": "Documentary",
    "rating": "21+",
    "program": "herstory-2026",
    "progs": [
     "herstory-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/NYC-Teddy-Kiki-scaled.jpg",
    "synopsis": "10s Across the Borders adalah film yang memadukan tari dan dokumenter observasional, mengikuti tiga pelopor dalam dunia ballroom bawah tanah di Thailand, Malaysia, dan Filipina. Film ini merekam perjalanan mereka dalam menjaga hubungan dengan keluarga ballroom dan keluarga tempat mereka dilahirkan, menelusuri akar subkultur ini hingga ke New York City, serta membangun komunitas queer yang terus berkembang di Asia Tenggara.",
    "director": "Sze-Wei Chan",
    "dbio": "Sze adalah pembuat film dokumenter dan film tari eksperimental yang mengeksplorasi sejarah alternatif, identitas, dan isu sosial melalui tubuh, gerak, dan seni. Ia juga bekerja sebagai koreografer, jurnalis seni, orang tua, serta aktivis yang memperjuangkan hak kaum marginal dan seniman. Film tari dan eksperimentalnya telah diputar di Eropa, Amerika, dan Asia sejak 2015. Mentornya antara lain Tan Pin Pin (Singapura) dan Alex Reuben (Inggris). Ia juga merupakan anggota Cinemovement Collective (Singapura), yang didirikan Jeremy Chua dan Elysa Wendi. Film panjang pertamanya telah dipresentasikan di Cannes Docs, Sheffield MeetMarket, dan Poitiers Film Festival, serta akan tayang perdana di Busan International Film Festival dalam kompetisi dokumenter. Di luar perfilman, Sze juga mendalami integrasi hukum ASEAN.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Sze-1-300x200.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/TATB_Poster-Design_FA-01-RGB-5MB-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/NYC-Teddy-Kiki-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Sun-in-mountains-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/NYC-Teddy-Times-Sq.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Mizas-beach-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/xyza-boat-2-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TATB-Foot-washing.jpg"
    ],
    "kw": [
     "icon/figure",
     "gender",
     "sexuality",
     "activism"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "empat-musim-pertiwi",
    "title": "Empat Musim Pertiwi",
    "year": 2026,
    "country": "Indonesia, France, Netherlands, Norway, Saudi Arabia, Singapore, Poland",
    "duration": 137,
    "genre": "Drama",
    "rating": "17+",
    "program": "herstory-2026",
    "progs": [
     "herstory-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILLS-1.jpg",
    "synopsis": "Setelah 20 tahun, seorang perempuan bernama Pertiwi kembali ke kampung halamannya dan mencoba menghadapi empat musim dari masa lalunya. Kepulangan yang tidak diinginkan oleh warga desa dan bahkan keluarganya. Kepulangan yang membawanya kepada sebuah kekuatan yang tersembunyi. Pertiwi pulang untuk mencari kembali arti rumah, keluarga, dan kedamaian.",
    "director": "Kamila Andini",
    "dbio": "Lahir di Indonesia pada 1986, Kamila Andini mempelajari sosiologi dan seni media di Deakin University. Debut film panjangnya, The Mirror Never Lies (2011), diundang ke lebih dari 40 festival film di seluruh dunia, termasuk Busan International Film Festival. Ia kemudian menyutradarai The Seen and Unseen (2017), yang meraih Grand Prix dari International Jury Generation Kplus di Berlin International Film Festival, serta Yuni (2021), yang menerima Platform Prize di Toronto International Film Festival. Four Seasons in Java merupakan film panjang kelimanya.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Kamila-Andini-Foto-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Four-Seasons-In-Java-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILLS-1.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILLS-2.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILLS-3.jpg"
    ],
    "kw": [
     "women",
     "sisterhood",
     "revenge",
     "supernatural",
     "justice"
    ],
    "cw": [
     "Rape",
     "Abuse",
     "Flashing Image"
    ],
    "moods": [
     "galau",
     "tegang"
    ]
   },
   {
    "slug": "nuclear-boy",
    "title": "Nuclear Boy",
    "year": 2025,
    "country": "The Netherlands",
    "duration": 79,
    "genre": "Drama, coming-of-age",
    "program": "bioscoop-belanda-2026",
    "progs": [
     "bioscoop-belanda-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILL1_NUCLEARBOY_JORENMOLTER-Eva-Dullaart-scaled.jpg",
    "synopsis": "Aike, remaja 17 tahun yang kesepian dan merasa terasing, mencari perhatian di internet dengan melakukan eksperimen kimia berbahaya. Berharap Aike bisa menjauh dari dunia maya dan memiliki teman di kehidupan nyata, ibunya, seorang perawat yang sangat sibuk, mengirimnya ke kelompok pramuka. Namun, usaha itu gagal dan melukai perasaan Aike. Untuk membuktikan dirinya kepada dunia, Aike memulai eksperimen terbesarnya. Ia diam-diam membangun reaktor nuklir pembiak di gudang milik ibunya, dengan dukungan dari para pengikutnya yang semakin banyak di internet. Keberhasilan eksperimen tersebut membuat Aike semakin percaya diri, hingga ia berani mendekati anak-anak laki-laki di kelompok pramukanya. Namun, ketika reaktor itu mulai tak terkendali, akibat yang ditimbulkannya sangat mengerikan. NUCLEAR BOY terinspirasi dari kisah nyata.",
    "director": "Joren Molter",
    "dbio": "Joren Molter (1990) adalah sutradara film asal Belanda. Film panjang debutnya, SUMMER BROTHER (2023), yang diadaptasi dari novel karya Jaap Robben, membuatnya dikenal sebagai salah satu sutradara muda paling menjanjikan di Belanda. Film ini menjadi film penutup Netherlands Film Festival, meraih empat nominasi Golden Calves, serta memenangkan Dutch Film Critics’ Award dan sejumlah penghargaan internasional untuk Best Youth Film. Film kelulusannya, GREETINGS FROM KROPSDAM (2016), diputar di 54 festival internasional dan meraih 13 penghargaan. Joren juga menjadi sutradara Belanda pertama yang terpilih dalam Future Frames: Ten New Directors to Watch di Karlovy Vary Film Festival. Film TV-nya, DOST (2018), memenangkan Noorderkroon Award dan telah dijual ke Amazon.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/PORTRAITDIRECTOR_NUCLEARBOY_JORENMOLTER-Eva-Dullaart-225x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/FILMPOSTER_NUCLEARBOY_JORENMOLTER-Eva-Dullaart-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILL1_NUCLEARBOY_JORENMOLTER-Eva-Dullaart-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILL3_NUCLEARBOY_JORENMOLTER-Eva-Dullaart-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/STILL2_NUCLEARBOY_JORENMOLTER-Eva-Dullaart-scaled.jpg"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "forza",
    "title": "Forza",
    "year": 2026,
    "country": "Indonesia",
    "duration": 90,
    "genre": "Drama",
    "program": "family-time-2026",
    "progs": [
     "family-time-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-1.webp",
    "synopsis": "Bima, anak berusia 11 tahun dari kawasan prasejahtera di Bali, bermimpi menjadi pesepak bola profesional demi mengangkat keluarganya keluar dari kemiskinan. Ketika ia bertemu Marco, seorang pemain yang pernah berjaya dan kini mendekati akhir kariernya, impian yang terasa jauh itu pun mulai tampak mungkin diraih.",
    "director": "Marco Balsamo",
    "dbio": "Marco Balsamo adalah penulis-sutradara Italia-Amerika dan Presiden TeamTO, sebuah studio animasi Prancis. Ia memulai kariernya di Yogyakarta, Indonesia, dan menjadi salah satu penulis termuda yang memperoleh kredit penulis tunggal untuk film panjang melalui proyek pertamanya bersama Netflix. Forza menandai debut penyutradaraannya dalam film live-action, menghadirkan kisah inspiratif yang berpusat pada nilai-nilai kemanusiaan.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Marco-Balsamo-Headshot-204x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-1-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-1.webp",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-7.webp",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-6.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-5.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-4.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-3.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Forza-Image-2.webp"
    ],
    "moods": [
     "keluarga"
    ]
   },
   {
    "slug": "togel",
    "title": "Togel",
    "year": 2025,
    "country": "Indonesia",
    "duration": 109,
    "genre": "Horror Comedy",
    "rating": "13+",
    "program": "direction-award-2026",
    "progs": [
     "direction-award-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.347.1-scaled.png",
    "synopsis": "Agus baru saja kehilangan pekerjaan, tetapi pura-pura masih berangkat kerja demi menjaga perasaan istrinya yang sedang hamil. Alih-alih ke pabrik, ia berkeliling mencari cara bertahan hidup, dari melamar pekerjaan hingga gali lubang tutup lubang lewat pinjaman online. Saat Rijal, teman lamanya yang gemar berjudi dan bertindak ngawur, kembali muncul, Agus ikut mencoba peruntungan lewat togel dengan bantuan “buku sakti” yang konon berisi angka jitu. Bukannya kaya, hidup Agus malah makin kacau: dikejar penagih utang hingga bertemu Om Jhon, hantu nyeleneh yang mengaku jago meramal angka hoki. Demi satu angka yang bisa mengubah hidupnya, Agus terjebak dalam petualangan yang kocak dan serba salah.",
    "director": "Yogi S. Calam",
    "dbio": "Yogi S. Calam adalah filmmaker asal Indonesia yang berbasis di Jakarta, dengan pengalaman sebagai sutradara, produser, dan asisten sutradara. Ia memulai karier sebagai first assistant director pada 2009 dan terlibat dalam film seperti Jakarta Undercover dan waralaba Yowis Ben. Sebagai produser, ia menggarap film horor Qorin dan Seni Memahami Kekasih. Karya penyutradaraannya antara lain film pendek Udin’s Inferno, yang diputar di JAFF, Balinale, dan Piala Maya. Ia kemudian menyutradarai film panjang bersama Hanung Bramantyo, termasuk Ipar Adalah Maut. Debutnya sebagai sutradara film panjang tunggal adalah Ketok Mejik dan Togel adalah film kedua yang akan tayang segera di bioskop.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/YOGI-200x300.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/POSTER-TOGEL_ONESHEET_CMYK-CETAK-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.347.1-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.201.1-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.112.1-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.5.1-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_3.106.1-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.882.1-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/TOGEL_1.795.1-scaled.png"
    ],
    "kw": [
     "family",
     "friendship",
     "urban",
     "debt",
     "social commentary"
    ],
    "moods": [
     "ketawa",
     "tegang"
    ]
   },
   {
    "slug": "bandit",
    "title": "Bandit",
    "year": 2026,
    "country": "Indonesia",
    "duration": 95,
    "genre": "Action, Thriller",
    "rating": "13+",
    "program": "direction-award-2026",
    "progs": [
     "direction-award-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/BANDIT.00_51_41_06.Still276-Ursula-Dara-Ferrari.jpg",
    "synopsis": "Dua sahabat, Gatra dan Tiar, merencanakan satu aksi perampokan terakhir di Bali untuk mengakhiri kemiskinannya. Namun, ketika mereka menemukan mayat di bagasi mobil yang mereka curi, rencana mereka berubah menjadi mimpi buruk. Para preman dan polisi terus memburu mereka, sehingga keduanya harus mengandalkan kecerdikan dan kesetiaan satu sama lain untuk bertahan hidup sepanjang malam.",
    "director": "Brian L. Tan",
    "dbio": "Brian L. Tan “BLT” adalah pembuat film asal Indonesia yang memadukan cerita bergenre dengan perspektif global. Ia mengawali karier di bidang efek visual untuk produksi studio besar, termasuk Tron: Legacy, X-Men: First Class, dan The Girl with the Dragon Tattoo. Setelah beralih ke penyutradaraan, ia mengembangkan karya-karya yang mencakup genre aksi, thriller, dan horor.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/DSC09811-Ursula-Dara-Ferrari-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Bandit_teaser-poster-Ursula-Dara-Ferrari-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/BANDIT.00_51_41_06.Still276-Ursula-Dara-Ferrari.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/BANDIT.00_21_09_05.Still163-Ursula-Dara-Ferrari.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/BANDIT.00_16_20_20.Still138-Ursula-Dara-Ferrari.jpg"
    ],
    "kw": [
     "men",
     "family",
     "brotherhood"
    ],
    "cw": [
     "Violence"
    ],
    "moods": [
     "tegang"
    ]
   },
   {
    "slug": "the-dating-menu",
    "title": "The Dating Menu",
    "year": 2026,
    "country": "Hong Kong, Taiwan",
    "duration": 102,
    "genre": "Drama",
    "rating": "13+",
    "program": "hong-kong-gala-presentation-made-in-hong-kong-2026",
    "progs": [
     "hong-kong-gala-presentation-made-in-hong-kong-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_1-scaled.jpg",
    "synopsis": "Seorang chef omakase menjalani kencan pertama dengan empat perempuan dari latar belakang berbeda. Untuk setiap kencan, ia menyiapkan masakan rumahan yang menggambarkan beragam sisi kehidupan di Hong Kong. Hidangan-hidangan tersebut membangkitkan kenangan masa kecil sekaligus menghadirkan rasa rindu pada masa lalu.",
    "director": "Frankie Chung, Amos Why",
    "dbio": "Frankie Chung adalah penulis dan produser yang telah bekerja sama dengan sejumlah sutradara, termasuk Amos Why untuk Everyphone Everywhere dan Kiwi Chow untuk Say I Do To Me. Pada 2024, ia mengembangkan serial streaming pertamanya sebagai showrunner, Doomsday Kids' Survival Guide, yang terpilih dalam Golden Horse Project Promotion dan menerima CATCHPLAY International Spotlight Award. The Dating Menu menjadi debutnya sebagai sutradara. Dua film pertama Amos Why, Dot 2 Dot dan Napping Kid, meraih tiga nominasi Hong Kong Film Awards. Filmnya, Far Far Away, meraup lebih dari HK$10 juta di box office Hong Kong dan dirilis di Inggris, Taiwan, dan Jepang. Karya terbarunya termasuk Everyphone Everywhere dan film pendek Home Kong.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Amos-Wong_Final-Edited-16-300x200.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_MAIN-POSTER_27x38-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_1-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_12.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_11-scaled.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_8-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_7.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_6-scaled.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_5.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/THE-DATING-MENU_STILL_4-scaled.png"
    ],
    "kw": [
     "men",
     "food",
     "love/romance",
     "self-discovery",
     "identity"
    ],
    "cw": [
     "Intimacy"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "the-lion-king",
    "title": "The Lion King",
    "year": 1994,
    "country": "United States",
    "duration": 88,
    "genre": "Musical, Coming-of-age, Drama",
    "program": "classique-2026",
    "progs": [
     "classique-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BMTMxNzMwNTM2M15BMl5BanBnXkFtZTcwMzY2NTI3Ng@@._V1_.jpg",
    "synopsis": "Simba, seekor singa muda yang menjadi pewaris takhta, bersama ayahnya menjadi sasaran sang paman yang ingin merebut takhta dan menjadi raja.",
    "director": "Roger Allers, Rob Minkoff",
    "dbio": "Roger Allers adalah animator, sutradara, dan penulis naskah panggung asal Amerika Serikat yang dikenal sebagai salah satu sutradara The Lion King (1994) bersama Rob Minkoff. Ia memulai kariernya di Disney sebagai penata cerita untuk film seperti The Little Mermaid dan Beauty and the Beast. Ia kemudian menyutradarai Open Season (2006) dan menulis naskah untuk adaptasi musikal Broadway The Lion King yang meraih Tony Award. Rob Minkoff adalah sutradara dan animator asal Amerika Serikat yang menyutradarai The Lion King (1994) bersama Roger Allers. Setelah memulai karier sebagai animator di Disney, ia menyutradarai film animasi dan film gabungan animasi-live action, termasuk Stuart Little (1999), Stuart Little 2 (2002), The Forbidden Kingdom (2008), dan Mr. Peabody & Sherman (2014).",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Roger_Allers-Large-236x300.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Poster-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MV5BMTMxNzMwNTM2M15BMl5BanBnXkFtZTcwMzY2NTI3Ng@@._V1_.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/lion-king-1200-1200-675-675-crop-000000.jpg"
    ],
    "moods": [
     "ketawa",
     "galau",
     "sejarah"
    ]
   },
   {
    "slug": "cita-citaku-setinggi-tanah",
    "title": "Cita-Citaku Setinggi Tanah",
    "year": 2012,
    "country": "Indonesia",
    "duration": 82,
    "genre": "Drama, Comedy",
    "program": "classique-2026",
    "progs": [
     "classique-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/20138135_1_ORG.jpg",
    "synopsis": "Agus berasal dari keluarga sederhana. Ayahnya bekerja di pabrik tahu, sementara ibunya adalah ibu rumah tangga yang jago membuat tahu bacem. Suatu hari, Agus dibuat gelisah oleh tugas gurunya: menulis karangan tentang cita-cita. Teman-temannya punya cita-cita yang “besar”. Sri ingin menjadi artis terkenal dan bersikeras dipanggil Mey karena menurutnya nama Sri tidak menjual. Jono ingin menjadi tentara dan selalu bertingkah seperti pemimpin, lengkap dengan ambisinya menjadi ketua kelas. Puji mengaku ingin membahagiakan orang lain, meski sebenarnya ia cuma haus pujian dan ucapan terima kasih. Sementara teman-temannya ingin jadi orang hebat, Agus hanya punya satu cita-cita: makan di restoran Padang. Karena setiap hari makan tahu bacem, cita-cita sederhana itu justru membuatnya jadi bahan tertawaan.",
    "director": "Eugene Panji",
    "dbio": "Setelah lulus dari Institut Kesenian Jakarta (IKJ) pada 1998, ia telah menyutradarai lebih dari 200 video musik, banyak di antaranya meraih penghargaan. Pada 2012, ia memulai debut film melalui Cita-Citaku Setinggi Tanah, yang seluruh hasil penayangannya disumbangkan untuk anak-anak penderita kanker di Indonesia. Selain menyutradarai program televisi dan iklan, ia tetap membuat video musik untuk band independen dan musisi muda tanpa menerima bayaran.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/079364900_1787657442-eugenepanji_1774883413_3864324067487329999_5078855.jpgafdgfdg-300x169.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/coverIdFC_03102012_34522.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/20138135_1_ORG.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/ccst-5.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/ccst-4.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/ccst-2.jpg"
    ],
    "moods": [
     "ketawa",
     "sejarah"
    ]
   },
   {
    "slug": "vakkenvullers-xl",
    "title": "Discounters Xl",
    "year": 2026,
    "country": "The Netherlands",
    "duration": 90,
    "genre": "Comedy",
    "rating": "13+",
    "program": "bioscoop-belanda-2026",
    "progs": [
     "bioscoop-belanda-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/5rPbU1KnLcWTnyE9iGlmbPIOzcN-Large.jpeg",
    "synopsis": "Soufian, penipu online kelas teri, terpaksa bekerja di supermarket Super XL untuk melunasi utangnya. Di sana, ia menemukan rencana untuk menggantikan para pekerja dengan sistem kasir otomatis. Awalnya, Soufian hanya ingin mencari uang dengan cepat. Namun, semuanya berubah ketika para pekerja supermarket yang unik dan penuh tingkah menolak digantikan oleh mesin dan memilih melawan bersama.",
    "director": "Michael Middelkoop",
    "dbio": "Michael Middelkoop adalah penulis, sutradara, dan produser kreatif yang berbasis di Amsterdam. Berdarah Belanda dan Kongo, ia memadukan budaya populer dengan penceritaan yang tajam dalam karya-karyanya. Film pendek dan serial garapannya antara lain Netflix & Chill, Vakkenvullers, Snor, Cronos, Zina, dan Trauma Porn Club, yang telah meraih berbagai penghargaan. Film panjang perdananya, This Is Not a Christmas Movie, memenangkan tiga Golden Calves pada 2024.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Photo_Director_Writer_Michael-Middelkoop-sanne-van-rijswijk-300x185.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Discounters-XL.webp",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/5rPbU1KnLcWTnyE9iGlmbPIOzcN-Large.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/f0jM5TkqDWrxyp8pClUMZzgyRKc-Large.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/7JC2SLtw0HBJWiKJscAXsZsMr2R-Large.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/lu89i5hR38ja65VHra7KWdvSiw5.webp",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/NKwWDdS8rNANYSSJHfM4J8mHOR-Large.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/pDwzjTyCEPsdVWA6iAQXNY7uFBR.jpeg"
    ],
    "kw": [
     "men",
     "work/labour",
     "friendship",
     "social commentary",
     "technology"
    ],
    "moods": [
     "ketawa"
    ]
   },
   {
    "slug": "princesa-burro",
    "title": "Princesa Burro",
    "year": 2026,
    "country": "Chile, France, Netherlands, Uruguay, Germany",
    "duration": 90,
    "genre": "Fantasy, Drama",
    "rating": "17+",
    "program": "fantasea-2026",
    "progs": [
     "fantasea-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Donkey_Princess_Bendita_Film_Sales_01.jpg",
    "synopsis": "Di sebuah kerajaan seperti dalam dongeng, cinta adalah sesuatu yang dilarang. Putri Diana menentang titah Raja ketika ia jatuh cinta kepada Lalo. Saat Lalo diasingkan, sebuah gelang ajaib membawanya melintasi berbagai dunia dan ruang-waktu paralel dalam perjalanan untuk meraih kembali impiannya dan menemukan kembali cinta yang hilang.",
    "director": "Cristóbal León & Joaquín Cociña",
    "dbio": "Cristóbal León dan Joaquín Cociña adalah filmmaker dan seniman stop-motion asal Chile yang telah berkolaborasi sejak 2007. Keduanya mempelajari seni rupa di Universidad Católica de Chile, sementara León melanjutkan pendidikan di Berlin dan Amsterdam. Gaya eksperimental mereka memadukan fotografi, gambar, patung, dan pertunjukan, dengan penggunaan figur papier-mâché dan gambar bergaya naif untuk mengangkat tema seperti agama, seksualitas, dan kematian. Film panjang debut mereka, The Wolf House (2018), memenangkan Caligari Prize di Berlin Film Festival. Film pendek The Bones (2021) meraih penghargaan di Venice Film Festival, sementara The Hyperboreans tayang perdana di Cannes pada 2024. Karya mereka juga telah dipamerkan di institusi seperti MoMA dan Tate.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/LeonCociña®Sebastian_Utreras2-300x200.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/1791211175470-967d1106-3955-40cd-b86a-699ecbf7d760_1.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Donkey_Princess_Bendita_Film_Sales_01.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Donkey_Princess_Bendita_Film_Sales_03.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Donkey_Princess_Bendita_Film_Sales_02.jpg"
    ],
    "kw": [
     "love/romance",
     "gender",
     "self-discovery",
     "father daughter relationship",
     "tale"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "mum-im-alien-pregnant",
    "title": "Mum, I’m Alien Pregnant",
    "year": 2026,
    "country": "New Zealand",
    "duration": 95,
    "genre": "Comedy, Body Horror",
    "rating": "17+",
    "program": "fantasea-2026",
    "progs": [
     "fantasea-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/MIAP_241102_SD19_8760-scaled.jpg",
    "synopsis": "Mary dan Boo adalah dua anak muda berusia 20-an yang sama-sama masih tinggal bersama ibu mereka. Mary punya ketertarikan pada tentakel, sementara Boo justru memiliki tentakel sebagai alat kelaminnya. Impian Mary untuk hidup mandiri terpaksa tertunda setelah sebuah kejadian tak terduga membuatnya hamil oleh alien. Kedua ibu mereka ikut turun tangan, tetapi berbagai urusan yang rumit membuat mereka gagal menghentikan kehamilan tersebut. Hingga akhirnya, Mary melahirkan bayi alien dalam situasi yang absurd. Setelah selamat, Mary menolak mengasuh bayi itu dan menyerahkan tanggung jawab kepada Boo, sang ayah. Boo pun harus belajar merawat bayinya, dengan bantuan dan ketergantungan baru pada ibunya.",
    "director": "Thunderlips",
    "dbio": "THUNDERLIPS adalah nama kolektif yang dibentuk Sean Wallace dan Jordan Windsor pada 2013 untuk mewadahi kolaborasi mereka. Selama bertahun-tahun, keduanya membuat video musik dan film pendek dengan anggaran terbatas, namun berhasil meraih enam Vimeo Staff Picks. Karya mereka juga telah diputar di British Film Institute dan Clermont-Ferrand Festival du Court Métrage. Ingin mengembangkan karya ke film panjang, THUNDERLIPS menulis skenario The Golden Years of Wayne Patterson, yang masuk dalam tahap kedua Sundance Development Track 2019. Film panjang debut mereka, Mum, I’m Alien Pregnant, dijadwalkan rilis pada awal 2026.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/THUNDERLIPS-from-Mum-I_m-Alien-Pregnant_HighRes-photo-credit-Frances-Carterjpg-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Mum-I_m-Alien-Pregnant-Sundance-Teaser-Poster_Web-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MIAP_241102_SD19_8760-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Mum_Im_Alien_Pregnant-BrandedStill-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MIAP_241105_SD21_9474-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MIAP_241015_SD7_4977-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MIAP_241011_SD5_4061-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/MIAP_241010_SD4_3377-scaled.jpg"
    ],
    "kw": [
     "extraterrestrial",
     "gender",
     "sexuality"
    ],
    "cw": [
     "Disturbing Pictures",
     "Birth Scene",
     "Nudity"
    ],
    "moods": [
     "ketawa",
     "tegang"
    ]
   },
   {
    "slug": "ce-quon-laisse-derriere",
    "title": "Ce Qu’on Laisse Derrière",
    "year": 2025,
    "country": "Canada",
    "duration": 11,
    "genre": "Animation, Horror",
    "rating": "13+",
    "program": "global-animation-competition-2026",
    "progs": [
     "global-animation-competition-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Ce-quon-laisse-derriere_2025_Still-01_WEB-Pierre-Brouillette-Hamelin-scaled.jpg",
    "synopsis": "Dan memiliki luka menganga di lehernya yang tak kunjung sembuh. Mengapa? Ia tak bisa mengingat ataupun membicarakannya. Kembali ke arena kelam masa kecilnya, ia harus menemukan bagian dirinya yang pernah ia tinggalkan dan kini menghalanginya untuk menjadi pribadi yang utuh.",
    "director": "Jean-Sébastien Hamel, Alexandra Myotte",
    "dbio": "Jean-Sébastien Hamel dan Alexandra Myotte adalah duo penulis sekaligus sutradara yang berbasis di Montreal. Film-film pendek animasi mereka yang telah memenangkan berbagai penghargaan telah diputar di ratusan festival di seluruh dunia. Un trou dans la poitrine (A Crab in the Pool) telah meraih lebih dari 30 penghargaan—termasuk di SXSW dan Short Shorts Film Festival & Asia—serta masuk dalam daftar pendek (shortlist) untuk Academy Awards 2025.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Ce-quon-laisse-derriere_2025_headshot_duo_01-Pierre-Brouillette-Hamelin-300x200.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Ce-quon-laisse-derrière_Poster_WEB_Locarno-TIFF_EN-Pierre-Brouillette-Hamelin.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Ce-quon-laisse-derriere_2025_Still-01_WEB-Pierre-Brouillette-Hamelin-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Ce-quon-laisse-derriere_2025_Still-02_WEB-Pierre-Brouillette-Hamelin-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Ce-quon-laisse-derriere_2025_Still-03_WEB-Pierre-Brouillette-Hamelin-scaled.jpg"
    ],
    "kw": [
     "men",
     "memories",
     "mature"
    ],
    "moods": [
     "tegang"
    ]
   },
   {
    "slug": "le-chagrin-des-tournesols",
    "title": "Le Chagrin des Tournesols",
    "year": 2026,
    "country": "France",
    "duration": 19,
    "genre": "Animation, Comedy, Drama",
    "rating": "13+",
    "program": "global-animation-competition-2026",
    "progs": [
     "global-animation-competition-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/LCDT-C-LES_ASTRONAUTES-GIRELLE_1-Pentacle-Films.png",
    "synopsis": "Setelah bertahun-tahun berpisah, Sue dan Paula, dua mantan pegulat berusia tujuh puluhan, kembali bertemu untuk melakukan perjalanan terakhir dengan sepeda motor menuju kampung halaman mereka. Kata-kata yang selama ini terpendam akhirnya meledak.",
    "director": "Léa Krawczyk",
    "dbio": "Setelah menyelesaikan pendidikan menengah dengan peminatan sains dan meraih gelar negara di bidang arsitektur (DEA), Léa Krawczyk menempuh studi animasi di kelas persiapan Atelier de Sèvres, kemudian melanjutkan ke École de la Poudrière. Film kelulusannya, *À perdre haleine* (2016), terpilih untuk diputar di berbagai festival, termasuk program Cinéfondation di Festival Film Cannes.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/LK_photo_2026_min-Pentacle-Films-266x300.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/LCDT_AFFICHE_EN_600-1-Pentacle-Films-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/LCDT-C-LES_ASTRONAUTES-GIRELLE_1-Pentacle-Films.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/LCDT-C-LES_ASTRONAUTES-GIRELLE_2-Pentacle-Films.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/LCDT-C-LES_ASTRONAUTES-GIRELLE_3-Pentacle-Films.png"
    ],
    "kw": [
     "women",
     "sport",
     "memories",
     "sisterhood",
     "slice of life"
    ],
    "moods": [
     "ketawa",
     "galau"
    ]
   },
   {
    "slug": "ni-chui-do-wo-chui-si",
    "title": "Ni Chui Do Wo Chui Si",
    "year": 2026,
    "country": "Taiwan",
    "duration": 19,
    "genre": "Drama, Children, Coming-of-age",
    "program": "global-short-competition-2-2026",
    "progs": [
     "global-short-competition-2-2026",
     "jfw-x-vidio-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_01-Chen-Vincent-文森-scaled.jpeg",
    "synopsis": "Rong-Chen, seorang gadis yang berjuang untuk tetap bertahan di tim recorder, bertemu dengan Shao-Yu, seorang anak laki-laki yang justru ingin mengundurkan diri. Latihan bersama membuat mereka berkembang, bukan hanya dalam keterampilan, tetapi juga dalam sesuatu yang jauh lebih berarti.",
    "director": "Zhuang Rong-Zuo",
    "dbio": "Zhuang Rong-Zuo berfokus pada penceritaan dari sudut pandang anak-anak, dengan anak-anak sebagai tema utama dalam seluruh karyanya. Film pendek terbarunya, Tutti, terpilih dalam program Generation Kplus di Berlinale 2026.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Director-Zhuang-Rong-Zuo-Chen-Vincent-文森-279x300.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti_Poster_5mb-Chen-Vincent-文森-1-scaled.jpeg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_01-Chen-Vincent-文森-scaled.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_05-Chen-Vincent-文森-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_04-Chen-Vincent-文森-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_03-Chen-Vincent-文森-scaled.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Tutti-Stills_02-Chen-Vincent-文森-scaled.jpeg"
    ],
    "moods": [
     "galau",
     "keluarga"
    ]
   },
   {
    "slug": "les-jardins-du-paradis",
    "title": "Les Jardins du Paradis",
    "year": 2025,
    "country": "Morocco, France",
    "duration": 16,
    "genre": "Drama",
    "rating": "13+",
    "program": "global-short-competition-2-2026",
    "progs": [
     "global-short-competition-2-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/PARADISEGARDEN_1-Shortcuts-Distribution-1.jpg",
    "synopsis": "Maroko. Naima, seorang ibu tunggal, tinggal di sebuah kawasan kumuh bersama putranya, Ahmed, yang berusia 11 tahun. Ketika pemerintah memutuskan untuk memindahkan mereka ke tempat tinggal baru, Ahmed harus pindah sekolah. Namun, aturan yang berlaku tegas: hanya ayah yang dapat menandatangani surat pindah sekolah. Masalahnya, ayah Ahmed telah menghilang bertahun-tahun lalu.",
    "director": "Sonia Terrab",
    "dbio": "Sonia Terrab adalah jurnalis, penulis, aktivis, dan pembuat film dokumenter asal Maroko yang mengeksplorasi beragam bentuk dan genre untuk menyuarakan kisah perempuan dan anak muda Maroko. Setelah menyutradarai beberapa film dokumenter, termasuk Shakespeare in Casablanca (2016) dan L7sla – The Dead End (2019), Sonia memulai debutnya dalam film fiksi melalui Paradise Garden (2025).",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/PARADISEGARDEN_DIRECTOR-Shortcuts-Distribution-240x300.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/ParadiseGarden-Poster-Shortcuts-Distribution-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/PARADISEGARDEN_1-Shortcuts-Distribution-1.jpg"
    ],
    "kw": [
     "women",
     "mother son relationship",
     "equality",
     "education"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "%e7%be%8e%e5%a5%bd%e7%94%9f%e6%b4%bb",
    "title": "美好生活",
    "year": 2025,
    "country": "Taiwan",
    "duration": 14,
    "genre": "Drama",
    "rating": "17+",
    "program": "global-short-competition-1-2026",
    "progs": [
     "global-short-competition-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Paper-Life-Still-1-Sofia-Tocari.jpg",
    "synopsis": "Lin, seorang pekerja muda asal Taiwan, menghabiskan hari-harinya membuat rumah-rumahan kertas yang detail untuk persembahan dalam upacara pemakaman. Ketika majikannya mengatur kencan buta untuknya, ia mulai membayangkan masa depannya melalui rumah-rumahan kertas yang terbakar.",
    "director": "An Chu",
    "dbio": "An Chu merupakan lulusan program MFA Film di Columbia University. Ia pernah mengikuti Locarno Filmmakers Academy dan Golden Horse Academy. Film pendeknya, The Stag, meraih Short Film Jury Award: International Fiction di Sundance Film Festival 2024.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Director-An-Chu-Sofia-Tocari-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/美好生活-海報_A款-Sofia-Tocari-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Paper-Life-Still-1-Sofia-Tocari.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Paper-Life-Still-2-Sofia-Tocari.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Paper-Life-Still-3-Sofia-Tocari.jpg"
    ],
    "kw": [
     "men",
     "work/labour",
     "self-discovery"
    ],
    "moods": [
     "galau"
    ]
   },
   {
    "slug": "waagh",
    "title": "Waagh",
    "year": 2025,
    "country": "India",
    "duration": 20,
    "genre": "Drama, Psychological",
    "rating": "13+",
    "program": "global-short-competition-1-2026",
    "progs": [
     "global-short-competition-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Stills_02-mukti-krishan-scaled.png",
    "synopsis": "Ketika seekor macan tutul memasuki kompleks apartemen yang baru dibangun kembali di pinggiran Mumbai, kehadirannya mengusik para penghuni. Bagi Apu, bocah berusia delapan tahun, pertemuan itu terus membekas. Setelah macan tutul tersebut ditemukan mati, ia mulai melihat kekerasan yang terjadi di sekelilingnya hingga merasa terusik. Ketika ia sulit membedakan antara mana yang nyata dan mana yang hanya di dalam pikirannya sendiri, rasa takutnya berubah menjadi sesuatu yang lebih gelap dan sulit dikendalikan.",
    "director": "Mukti Krishan",
    "dbio": "Mukti Krishan adalah penulis dan sutradara lulusan Vancouver Film School yang berkarya dalam film fiksi, dokumenter, dan periklanan. Film dokumenternya, Raqs-e-Inquilab, telah ditayangkan di MUBI dan The Atlantic. Ia merupakan penerima DC South Asian Film Festival Emerging Writer & Director Fellowship dan Asia Society Screenplay Fellowship, serta telah menyutradarai berbagai kampanye untuk Netflix, Google, Airtel, Royal Enfield, dan sejumlah merek lainnya.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Mukti_ProfilePic-mukti-krishan-300x233.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Poster-Waagh-Horizontal-mukti-krishan-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Stills_02-mukti-krishan-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Stills_03-mukti-krishan-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Stills_05-mukti-krishan-scaled.png"
    ],
    "kw": [
     "child's point of view",
     "paranoia",
     "bully"
    ],
    "cw": [
     "disturbing behaviour"
    ],
    "moods": [
     "tegang"
    ]
   },
   {
    "slug": "dihapus-dari-peta",
    "title": "Dihapus dari Peta",
    "year": 2025,
    "country": "Indonesia",
    "duration": 17,
    "genre": "Drama",
    "rating": "13+",
    "program": "global-short-competition-1-2026",
    "progs": [
     "global-short-competition-1-2026",
     "jfw-x-vidio-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/DIHAPUS-DARI-PETA_ERASED-FROM-THE-MAP_STILL-1-Program-Jakarta-Film-Week.jpg",
    "synopsis": "Seorang laki-laki menceritakan kepada wartawan tentang foto-foto dan kenangan masa kecilnya ,di rumah dan desanya yang akan digusur untuk pembangunan ibu kota baru negara. Ia mengajak kakaknya kembali ke tempat bermain masa kecil mereka untuk memotret dan merangkai kembali sebuah kisah, seolah tanah itu masih seperti yang dulu.",
    "director": "Maarij Reka",
    "dbio": "Maarij Reka adalah seorang mahasiswa perfilman asal Indonesia. Film pendeknya, Erased from the Map (2025), terpilih untuk tayang di San Sebastián, INTERFILM Berlin, Tehran ISFF, dan JAFF. Saat ini, ia sedang mengembangkan film panjang pertamanya, The Boy with His Mother’s Statue, yang berhasil memenangkan Development Grant di Jakarta Film Week Producers Lab serta terpilih dalam Indonesia-France Film Lab di JAFF Market.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2025/10/Dihapus-dari-Peta_Directors-Profile-Picture-Maarij-Reka-200x300.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/DIHAPUS-DARI-PETA_ERASED-FROM-THE-MAP_POSTER-Program-Jakarta-Film-Week-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/DIHAPUS-DARI-PETA_ERASED-FROM-THE-MAP_STILL-1-Program-Jakarta-Film-Week.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/DIHAPUS-DARI-PETA_ERASED-FROM-THE-MAP_STILL-2-Program-Jakarta-Film-Week.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/DIHAPUS-DARI-PETA_ERASED-FROM-THE-MAP_STILL-Program-Jakarta-Film-Week.jpg"
    ],
    "kw": [
     "child's point of view",
     "social commentary",
     "land"
    ],
    "cw": [
     "dangerous behaviour"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "kad-svane",
    "title": "Kad Svane",
    "year": 2025,
    "country": "Serbia, Spain, Slovenia, Croatia",
    "duration": 15,
    "genre": "Drama",
    "rating": "13+",
    "program": "global-short-official-selection-1-2026",
    "progs": [
     "global-short-official-selection-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/UPON_SUNRISE_01_300dpi_1800x1080_c_Non-Aligned_Films-Lights-On.jpg",
    "synopsis": "Setelah kehilangan pekerjaannya, seorang ibu tunggal melakukan berbagai penipuan kecil demi memenuhi kebutuhan hidup dan menghidupi putranya yang berusia enam tahun.",
    "director": "Stefan Ivančić",
    "dbio": "Stefan Ivancic adalah sutradara, produser, dan programmer film asal Beograd, SFR Yugoslavia. Film-film pendek karyanya telah diputar di berbagai festival film internasional, termasuk Cannes, Rotterdam, FID Marseille, San Sebastián, Visions du Réel, dan Torino.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Stefan-Ivančić__©Locarno-Film-Festival-_-Michela-Di-Savino-2-Lights-On-300x200.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/UponSunrise_poster-Lights-On-scaled.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/UPON_SUNRISE_01_300dpi_1800x1080_c_Non-Aligned_Films-Lights-On.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/UPON_SUNRISE_02_300dpi_1800x1080_c_Non-Aligned_Films-Lights-On.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/UPON_SUNRISE_03_300dpi_1800x1080_c_Non-Aligned_Films-Lights-On.jpg"
    ],
    "kw": [
     "women",
     "work/labour",
     "economy",
     "domestic problem"
    ]
   },
   {
    "slug": "cest-ma-soeur",
    "title": "C’est Ma Soeur",
    "year": 2026,
    "country": "Canada",
    "duration": 15,
    "genre": "Comedy, Drama",
    "rating": "13+",
    "program": "global-short-official-selection-1-2026",
    "progs": [
     "global-short-official-selection-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur-2026_Stills_01_LO-Pierre-Brouillette-Hamelin.jpg",
    "synopsis": "Ketika Camille, seorang remaja dengan sindrom Down, mengikuti audisi sebuah sanggar tari, sang kakak, Agathe, berhadapan dengan kekejaman prasangka yang kerap tersembunyi—serta kasih sayang yang gigih melawannya.",
    "director": "Zoé Pelchat",
    "dbio": "Zoé meraih kesuksesan kritis pertamanya melalui serial web DOMINOS, yang memenangkan penghargaan Best Digital Series di Canneseries. Film pendek debutnya, LUNE (2020), ditayangkan perdana di Clermont-Ferrand dan kemudian diputar di lebih dari 40 festival. Pada 2021, Zoé mengikuti TIFF Filmmaker’s Lab. Film pendek keduanya, GABY LES COLLINES (2023), terpilih dalam program Generation Kplus di Berlinale dan TIFF.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur-2026_headshot_Zoe-Pelchat-Pierre-Brouillette-Hamelin-248x300.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur_2026_Poster_GREEN_world_WEB-Pierre-Brouillette-Hamelin-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur-2026_Stills_01_LO-Pierre-Brouillette-Hamelin.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur-2026_Stills_05_LO-Pierre-Brouillette-Hamelin.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur-2026_Stills_04_LO-Pierre-Brouillette-Hamelin.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur-2026_Stills_03_LO-Pierre-Brouillette-Hamelin.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Travelling_Cest-ma-soeur-2026_Stills_02_LO-Pierre-Brouillette-Hamelin.jpg"
    ],
    "kw": [
     "coming of age",
     "sisterhood",
     "dance",
     "disability",
     "self-discovery"
    ],
    "cw": [
     "discrimination"
    ],
    "moods": [
     "ketawa",
     "galau"
    ]
   },
   {
    "slug": "baby-majeur",
    "title": "Baby Majeur",
    "year": 2026,
    "country": "Netherlands",
    "duration": 17,
    "genre": "Drama",
    "rating": "13+",
    "program": "global-short-official-selection-3-2026",
    "progs": [
     "global-short-official-selection-3-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still_Baby-Majeur_1-Eva-Dullaart.jpg",
    "synopsis": "Di tengah hiruk-pikuk kota, hari-hari Umi sebagai seorang ibu dipenuhi rutinitas merawat bayi dengan rasa lelah yang tak kunjung reda. Dunianya seolah hanya berputar pada menggendong bayi dan menenangkan tangisnya. Di antara suara musik dari tetangga dan nasihat yang tak diminta, Umi berusaha menemukan kembali ruang untuk dirinya sendiri. Saat ia meraih ukulele, perlahan ia menemukan kembali dirinya dan menciptakan irama penuh harapan, seolah mengingatkan bahwa suaranya masih ada.",
    "director": "Lou Kranen",
    "dbio": "Lou (1989, Amsterdam) adalah aktris serta penulis dan sutradara film dan teater musikal. Ia lulus dari Royal Academy of Arts di Den Haag dengan karya instalasi video interaktif, kemudian melanjutkan studi teater di de Koningstheateracademie, de Toneelmeester Amsterdam, dan Paul Dekker Meisner Studio. Saat ini, ia tengah mengembangkan karya teater musikal komedi tentang tahun pertama menjadi seorang ibu.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/BABY_MAJEUR_DIRECTOR-Eva-Dullaart-291x300.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/BABYMAJEUR_POSTER-Eva-Dullaart.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still_Baby-Majeur_1-Eva-Dullaart.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still_Baby-Majeur_2-Eva-Dullaart.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/Still_Baby-Majeur_3-Eva-Dullaart.jpg"
    ],
    "kw": [
     "woman",
     "parenthood",
     "society"
    ]
   },
   {
    "slug": "the-4ply-clandestine-system",
    "title": "The 4ply Clandestine System",
    "year": 2025,
    "country": "Singapore",
    "duration": 19,
    "genre": "Crime & Mystery, Drama",
    "rating": "13+",
    "program": "global-short-official-selection-3-2026",
    "progs": [
     "global-short-official-selection-3-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/10/4PLY_Stills_01_1.1.2-Daryl-Cheong-1.png",
    "synopsis": "Dua pembuat film dokumenter membuat film tentang seorang penjual tisu yang unik. Namun, rasa penasaran mereka berubah ketika menemukan sebuah rahasia mengganggu yang tersembunyi di balik sikapnya yang tampak rapuh dan polos.",
    "director": "Natalie Sin",
    "dbio": "Natalie Sin adalah pembuat film yang berbasis di Singapura. Ia pertama kali terlibat dalam produksi film naratif melalui departemen artistik, salah satunya dalam Stranger Eyes karya Yeo Siew Hua. Ia lulus dari National University of Singapore pada 2025 dengan gelar Bachelor of Social Sciences (Hons) di bidang Sosiologi. Dalam beberapa tahun ke depan, Sin ingin mengembangkan karya yang lebih mendalam merefleksikan pemikiran sosiologis dan antropologis. Ia mengeksplorasi konsep kotor, bersih, dan kemurnian, serta rasa malu. Film debut penyutradaraannya, The 4PLY Clandestine System, meraih SCAPE Film Facilitation Programme and Mentorship 2024 dan dikembangkan di bawah bimbingan Aiko Masubuchi (Happyend). Ia juga merupakan alumni Objectifs Youth Photographer Mentorship Programme 2024.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/10/Copy-of-Nat-Headshot-1-Daryl-Cheong-1-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/10/the4plyclandestinesystem_poster-1-2-Daryl-Cheong-1-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/4PLY_Stills_01_1.1.2-Daryl-Cheong-1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/4PLY_Stills_11_2.14.1-Daryl-Cheong-1.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/10/4PLY_Stills_04_1.8.1-Daryl-Cheong-1.png"
    ],
    "kw": [
     "elderly",
     "work/labour",
     "cinema/filmmaking",
     "economy"
    ],
    "moods": [
     "tegang"
    ]
   },
   {
    "slug": "baby-fat",
    "title": "Baby Fat",
    "year": 2025,
    "country": "Philippines, United States",
    "duration": 11,
    "genre": "Drama, Coming-of-age",
    "rating": "13+",
    "program": "global-short-official-selection-2-2026",
    "progs": [
     "global-short-official-selection-2-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_STILL-01-Margarita-Mina-scaled.jpg",
    "synopsis": "Seorang anak perempuan keturunan Filipina-Amerika bertubuh gempal tak sengaja menumpahkan saus tomat ke pakaian tradisional warisan keluarganya. Ia kemudian mengikuti ibunya ke tempat laundry untuk membersihkan pakaian tersebut. Namun, saat berusaha mengembalikan pakaian itu seperti semula, ia justru semakin merasa tidak nyaman dengan dirinya sendiri.",
    "director": "Margarita Mina",
    "dbio": "Margarita Mina adalah pembuat film asal Filipina yang berasal dari Quezon City dan kini berbasis di New York. Melalui video digital, fotografi analog, dan catatan harian, karyanya mengeksplorasi berbagai sisi unik identitas perempuan, kekacauan masa tumbuh dewasa, serta batas yang semakin kabur antara fiksi dan kenyataan dalam kehidupan sehari-hari.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_DIRECTOR-Margarita-Mina-300x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_POSTER-Margarita-Mina-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_STILL-01-Margarita-Mina-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_STILL-02-Margarita-Mina-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_STILL-03-Margarita-Mina-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_STILL-04-Margarita-Mina-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/BABY-FAT_STILL-05-Margarita-Mina-scaled.jpg"
    ],
    "kw": [
     "coming of age",
     "mother daughter relationship",
     "culture",
     "identity"
    ],
    "moods": [
     "galau",
     "sejarah"
    ]
   },
   {
    "slug": "cold-calling",
    "title": "Cold Calling",
    "year": 2025,
    "country": "Myanmar",
    "duration": 13,
    "genre": "Drama",
    "rating": "13+",
    "program": "global-short-official-selection-2-2026",
    "progs": [
     "global-short-official-selection-2-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Main-Film-Still-Preference-Yuzana-Win-1-scaled.png",
    "synopsis": "Seorang perempuan muda yang bekerja sebagai agen asuransi menghabiskan siangnya menelepon calon pelanggan dari rumah. Awalnya, ia hanya menawarkan produk seperti biasa. Namun, percakapan-percakapan itu perlahan berubah menjadi cerita pribadi tentang hidup yang terasa rapuh ketika rasa aman sulit didapat. Semakin banyak telepon yang ia lakukan, semakin dekat kita dengan kehidupannya. Janji tentang perlindungan yang ia tawarkan justru memperlihatkan betapa tidak pastinya kehidupan. Dengan gaya sederhana dan ritme yang tenang, film ini mengajak kita melihat kembali hal-hal yang sering kita anggap biasa. Sederhana tetapi membekas, kisah ini terus terngiang bahkan setelah telepon terakhir berakhir.",
    "director": "Yuzana Win",
    "dbio": "Yuzana Win adalah pembuat film asal Myanmar yang mengangkat isu sosial dan berbagai sisi kehidupan melalui cerita-ceritanya. Film pendek debutnya, Cold Calling, terpilih di Red Sea International Film Festival 2025, Jakarta Film Week 2026, Dili International Film Festival 2026, 40th Braunschweig International Film Festival, dan Berlin NewGen Film Festival 2026. Ia juga merupakan alumni Purin Short Film Camp 2025.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Directors-Portrait-Yuzana-Win-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/cold-calling-poster-Yuzana-Win.jpeg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Main-Film-Still-Preference-Yuzana-Win-1-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Film-Still-2-Yuzana-Win-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Film-Still-1-Yuzana-Win-scaled.png"
    ],
    "kw": [
     "woman",
     "work/labour",
     "politics",
     "slice of life",
     "loneliness"
    ],
    "moods": [
     "galau",
     "sejarah"
    ]
   },
   {
    "slug": "%e3%81%9d%e3%81%97%e3%81%a6%e3%83%8a%e3%82%a4%e3%83%95%e3%82%92%e6%89%8b%e3%81%ab%e3%81%97%e3%81%9f",
    "title": "そしてナイフを手にした",
    "year": 2026,
    "country": "Japan, China",
    "duration": 12,
    "genre": "Documentary, Animation",
    "rating": "17+",
    "program": "global-animation-official-selection-2-2026",
    "progs": [
     "global-animation-official-selection-2-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still_1-Sam-Kuwa.png",
    "synopsis": "Seorang anak laki-laki mengambil pisau yang pernah diberikan ayahnya. Apakah kejadian setelahnya menjadikannya seorang “pria”?",
    "director": "Sam Kuwa",
    "dbio": "Sam KUWA adalah sutradara animasi berbasis di Tokyo. Ia lulus dari Tokyo University of the Arts. Karyanya memadukan teknik gambar tangan dan VR untuk mengeksplorasi ingatan, persepsi, dan pengalaman pribadi. Film animasinya, So He Grabbed the Knife, meraih Best Student Film – Dušan Vukotić Award di Animafest Zagreb 2026.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/4_Director_Sam_KUWA-Sam-Kuwa-225x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Poster_SoHeGrabbedtheKnife海报-Sam-Kuwa-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still_1-Sam-Kuwa.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still_3-Sam-Kuwa.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Still_4-Sam-Kuwa.png"
    ],
    "kw": [
     "boyhood",
     "masculinity",
     "self-discovery"
    ],
    "cw": [
     "dangerous behaviour"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "aktos",
    "title": "Aktos",
    "year": 2026,
    "country": "Kazakhstan",
    "duration": 13,
    "genre": "Animation, Drama",
    "rating": "7+",
    "program": "global-animation-official-selection-1-2026",
    "progs": [
     "global-animation-official-selection-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak3-Madina-Yelikbayeva-scaled.png",
    "synopsis": "Batyr yang berusia dua belas tahun diam-diam mengerjakan sebuah proyek berani dengan hanya ditemani anjing setianya, Aktos. Ketika krisis mendadak mengancam rencananya, Batyr harus berpacu dengan waktu untuk menyelesaikannya sebelum terlambat.",
    "director": "Madina Yelikbayeva",
    "dbio": "Madina Yelikbayeva adalah animator stop-motion dan sutradara asal Almaty, Kazakhstan. Setelah lebih dari satu dekade membuat animasi stop-motion untuk berbagai merek lokal dan internasional, ia melakukan debut penyutradaraan melalui AKTOS (2026). Karyanya mengeksplorasi empati, tanggung jawab, dan kedalaman emosional dari sudut pandang anak-anak.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Madina-Yelikbayeva-Director-Producer-AKTOS-Madina-Yelikbayeva-300x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/AKTOS_poster-Madina-Yelikbayeva-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak3-Madina-Yelikbayeva-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak1-Madina-Yelikbayeva-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak2-Madina-Yelikbayeva-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak4-Madina-Yelikbayeva-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak5-Madina-Yelikbayeva-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak6-Madina-Yelikbayeva-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak7-Madina-Yelikbayeva-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/ak8-Madina-Yelikbayeva-scaled.png"
    ],
    "kw": [
     "child's point of view",
     "family",
     "humanity",
     "slice of life"
    ],
    "moods": [
     "galau",
     "keluarga"
    ]
   },
   {
    "slug": "pingvinas-ir-balandis",
    "title": "Pingvinas Ir Balandis",
    "year": 2025,
    "country": "Lithuania",
    "duration": 7,
    "genre": "Animation, Comedy",
    "program": "global-animation-official-selection-1-2026",
    "progs": [
     "global-animation-official-selection-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/vlcsnap-2025-09-15-12h34m44s680-Pentacle-Films.png",
    "synopsis": "Bagi Penguin, tidak ada yang lebih menyenangkan daripada menonton televisi dengan tenang di rumah. Namun, tetangga barunya, Pigeon, punya pandangan berbeda. Listrik terbatas, tetapi amarah sang burung tidak.",
    "director": "Gertrūda Nemčauskaitė",
    "dbio": "Gertrūda Nemčauskaitė adalah animator 2D dan stop-motion muda yang sukses. Ia lulus dari Vilnius Academy of Arts pada 2020 dan kini mengerjakan sejumlah proyek di Lithuania maupun luar negeri. Backstreet Birds adalah film pendek pertama yang ia tulis dan sutradarai.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Directors-photo-1-Pentacle-Films-300x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/vlcsnap-2025-09-15-12h36m30s475-Pentacle-Films.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/vlcsnap-2025-09-15-12h34m44s680-Pentacle-Films.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/vlcsnap-2025-09-15-12h37m21s788-Pentacle-Films.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/vlcsnap-2025-09-15-12h38m17s802-Pentacle-Films.png"
    ],
    "moods": [
     "ketawa",
     "keluarga"
    ]
   },
   {
    "slug": "muli-na-ka-merlie",
    "title": "Muli Na Ka, Merlie",
    "year": 2025,
    "country": "Philippines",
    "duration": 20,
    "genre": "Drama",
    "rating": "11+",
    "program": "family-time-2-2026",
    "progs": [
     "family-time-2-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/IMG_2595-Shane-David.jpeg",
    "synopsis": "Di tengah ancaman penggusuran, Merlie, seorang gadis ceria, mengambil keputusan paling berani dengan harapan dapat tetap tinggal.",
    "director": "Shane David",
    "dbio": "Shane David adalah pembuat film asal Filipina yang percaya bahwa film dapat menginspirasi harapan dan keadilan sosial. Ia merupakan alumni University of the Philippines dan ASEAN-RoK Film Leaders’ Incubator. Film pendeknya, “Muli na ka, Merlie,” memenangkan hibah iNDIEGENIUS dari iAcademy dan Netflix.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/IMG_2262-Shane-David-300x300.jpeg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Merlie-Go-Home-Poster-Shane-David-scaled.jpeg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/IMG_2595-Shane-David.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/IMG_9962-Shane-David.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/IMG_2787-Shane-David.jpeg"
    ],
    "kw": [
     "children",
     "social commentary",
     "urban",
     "society",
     "land"
    ],
    "moods": [
     "keluarga",
     "sejarah"
    ]
   },
   {
    "slug": "%e0%a6%b2%e0%a6%be%e0%a6%95%e0%a7%8d%e0%a6%b7%e0%a6%be",
    "title": "লাক্ষা",
    "year": 2025,
    "country": "Bangladesh",
    "duration": 11,
    "genre": "Drama",
    "rating": "11+",
    "program": "family-time-2-2026",
    "progs": [
     "family-time-2-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/THE-PAIR-OF-WHITE-PIGEONS-FILM.00_02_51_10.Still007-shaumik.jpg",
    "synopsis": "Noor, seorang siswa kelas lima, ingin membeli sepasang sepatu kets baru, tetapi ia tidak memiliki uang. Namun, ia mempunyai sepasang “Lakkha” (burung merpati). Ia pun memulai perjalanan untuk menjual merpatinya, tetapi tiba-tiba seorang gangster lokal muncul dan merampas burung-burung itu.",
    "director": "Shahriar Azad (Shaumik)",
    "dbio": "Shahriar Azad Shaumik adalah pembuat film independen dan seniman multidisiplin berbasis di Dhaka yang berkarya dalam penulisan skenario, penyuntingan film, fotografi, dan kaligrafi fusi. Film pendek debutnya, The Pair of White Pigeons, meraih pengakuan internasional melalui seleksi di berbagai festival ternama. Film tersebut tayang perdana di XXI Kazan International Film Festival “Altyn Minbar” (2025), kemudian diputar di Clapham International Film Festival (Inggris), Nepal International Film Festival (2026), dan The Mari International Ethnic Film Festival (Rusia, 2026), tempat film itu meraih Best Camera Award.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/shaumik-shaumik-300x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Film-Poster-in-Black-and-White-Red-Dark-Serious-Style-shaumik.png",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THE-PAIR-OF-WHITE-PIGEONS-FILM.00_02_51_10.Still007-shaumik.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THE-PAIR-OF-WHITE-PIGEONS-FILM.00_06_47_05.Still010-shaumik.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/THE-PAIR-OF-WHITE-PIGEONS-FILM.00_07_48_13.Still015-shaumik.jpg"
    ],
    "kw": [
     "social commentary",
     "child's point of view",
     "poverty",
     "economy"
    ],
    "cw": [
     "Dangerous Behaviour"
    ],
    "moods": [
     "keluarga"
    ]
   },
   {
    "slug": "chopped-2",
    "title": "Chopped",
    "year": 2026,
    "country": "Indonesia",
    "duration": 5,
    "genre": "Animation, Drama, Thriller",
    "rating": "7+",
    "program": "jfw-x-vidio-2026",
    "progs": [
     "jfw-x-vidio-2026",
     "family-time-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/CHOPPED_STILL1-vv.png",
    "synopsis": "Tama dan ayahnya mengelola toko ikan terkenal di sebuah pasar. Ia akan segera mengambil alih usaha itu ketika ayahnya pensiun, tetapi Tama terus dihantui pikiran bahwa ayahnya yang keras tidak akan merestuinya. Namun, kenyataan terkadang berbeda.",
    "director": "Maria Vianney Nangoy",
    "dbio": "Maria Vianney Nangoy menempuh studi animasi di Universitas Bina Nusantara, Jakarta, Indonesia. Vianney telah berpartisipasi dalam pembuatan aset dan latar animasi untuk berbagai proyek di sebuah studio animasi lokal. Vianney kemudian menyutradarai film pendek “Chopped” sebagai proyek akhir kuliahnya bersama dua anggota tim lainnya.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/CHOPPED_DIRECTORS-PHOTO-vv-300x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/CHOPPED_POSTER-vv-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/CHOPPED_STILL1-vv.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/CHOPPED_STILL3-vv.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/CHOPPED_STILL2-vv.png"
    ],
    "kw": [
     "boyhood",
     "father son relationship",
     "self-discovery",
     "masculinity"
    ],
    "moods": [
     "galau",
     "tegang",
     "keluarga"
    ]
   },
   {
    "slug": "i-dont-want-to-go-home",
    "title": "I Don’t Want to Go Home",
    "year": 2026,
    "country": "Indonesia",
    "duration": 11,
    "genre": "Animation, Comedy, Drama",
    "rating": "7+",
    "program": "jfw-x-vidio-2026",
    "progs": [
     "jfw-x-vidio-2026",
     "family-time-1-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/1_HOME_STILL-IMAGE-Khelfi-Chen.png",
    "synopsis": "Seekor tikus kecil yang penuh rasa ingin tahu takut pulang ke rumah yang sepi dan justru menemukan kenyamanan dalam komunitas sekolahnya yang ramai. Setiap hari, ia berusaha berbaur dengan semua kelompok—anak-anak atletis, kutu buku, hingga kaum gotik—berharap diterima, tetapi tak pernah benar-benar merasa menjadi bagian dari mereka. Namun, mungkin hari ini akan berbeda. Mungkin hari ini ia akhirnya menemukan tempatnya.",
    "director": "Ade Riadi Cen",
    "dbio": "Ade Riadi Cen adalah mahasiswa Animasi di Universitas Bina Nusantara dengan spesialisasi animasi 2D. Ia telah menyutradarai dua film pendek, Remember Me dan I Don’t Want to Go Home, serta berkontribusi sebagai animator untuk It Hides in the Woods dan Nahi. Film-film Ade telah terpilih di sejumlah festival, termasuk Festival Film Indonesia, Jakarta Film Week, dan CinemaSHORT Asia.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/REMEMBER-ME_DIRECTOR-Khelfi-Chen-300x300.png",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/POSTER-Khelfi-Chen-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/1_HOME_STILL-IMAGE-Khelfi-Chen.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/2_HOME_STILL-IMAGE-Khelfi-Chen.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/3_HOME_STILL-IMAGE-Copy-Khelfi-Chen.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/4_HOME_STILL-IMAGE-Khelfi-Chen.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/5_HOME_STILL-IMAGE-Copy-Khelfi-Chen.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/7_HOME_STILL-IMAGE-Khelfi-Chen.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/9_HOME_STILL-IMAGE-Khelfi-Chen.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/10_HOME_STILL-IMAGE-Copy-Khelfi-Chen.png"
    ],
    "kw": [
     "coming of age",
     "friendship",
     "self-discovery",
     "identity"
    ],
    "moods": [
     "ketawa",
     "galau",
     "keluarga"
    ]
   },
   {
    "slug": "citys-laundry-and-taxes",
    "title": "City’s Laundry and Taxes",
    "year": 2025,
    "country": "Philippines",
    "duration": 19,
    "genre": "Crime, Mystery, Drama",
    "rating": "17+",
    "program": "emergency-broadcast-2026",
    "progs": [
     "emergency-broadcast-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/CitysLaundryAndTaxes_still01-Diana-Galang-scaled.png",
    "synopsis": "Di sebuah kota kecil di luar Manila pada 2017, anak pemilik usaha laundry menemukan kartu identitas teman sekelasnya yang hilang di antara cucian kotor milik seorang polisi.",
    "director": "Diana Galang",
    "dbio": "DIANA GALANG, 24, adalah pembuat film asal Filipina yang lahir di Laguna, Filipina. Ia lulus Cum Laude dari De La Salle-College of Saint Benilde. Film-filmnya telah diputar di berbagai festival film lokal maupun internasional yang berfokus pada isu dan advokasi hak asasi manusia. Rolling Stone Philippines menobatkannya sebagai salah satu Film Pendek Filipina Terbaik 2025. Diana merupakan alumni Ricky Lee’s Screenwriting Workshop, Dweiny and Friends Filmmaking Workshop, dan BIFF Platform Busan.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Directors-Photo-Diana-Galang-300x293.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/CitysLaundryAndTaxes_poster-Diana-Galang.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/CitysLaundryAndTaxes_still01-Diana-Galang-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/CitysLaundryAndTaxes_still03-Diana-Galang-scaled.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/CitysLaundryAndTaxes_still05-Diana-Galang-scaled.png"
    ],
    "kw": [
     "youth",
     "social/political repression"
    ],
    "moods": [
     "tegang",
     "sejarah"
    ]
   },
   {
    "slug": "perfected-grammar",
    "title": "Perfected Grammar",
    "year": 2024,
    "country": "Indonesia / Hungary",
    "duration": 11,
    "genre": "Documentary, History",
    "rating": "13+",
    "program": "emergency-broadcast-2026",
    "progs": [
     "emergency-broadcast-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Perfected-Grammar-Still-1-Andrea-Suwito-scaled.jpg",
    "synopsis": "Seorang ibu mengajarkan bahasa Indonesia, bahasa yang ia bawa dari tanah kelahirannya, kepada putrinya yang berbahasa Hungaria. Namun, proses belajar itu perlahan membuka kembali kisah rumit sang ibu dengan tanah kelahirannya. Di tengah hiruk-pikuknya Budapest, sang putri perlahan menemukan kisah-kisah yang mengungkap sejarah kelam Indonesia, sekaligus kerinduan pada tempat yang pernah mereka sebut “rumah”.",
    "director": "Andrea Suwito",
    "dbio": "Andrea Suwito adalah pembuat film independen asal Semarang, Indonesia. Film-filmnya telah diputar di berbagai festival film internasional, termasuk HotDocs, Visions du Réel, dan Sheffield Doc/Fest. Ia pernah menjadi penerima fellowship dari Scottish Documentary Institute dan Points North Institute di Camden International Film Festival. Ia juga merupakan alumni DocNomads.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Andrea-2026-2by3-Andrea-Suwito-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/PG_Poster_compressed-Andrea-Suwito-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Perfected-Grammar-Still-1-Andrea-Suwito-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Perfected-Grammar-Still-2-Andrea-Suwito-scaled.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Perfected-Grammar-Still-5-Andrea-Suwito-scaled.jpg"
    ],
    "kw": [
     "women",
     "history",
     "identity",
     "politics"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "laut-bercerita",
    "title": "Laut Bercerita",
    "year": 2026,
    "country": "Indonesia",
    "duration": 135,
    "genre": "Drama, Historical",
    "rating": "17+",
    "program": "closing-film-2026",
    "progs": [
     "closing-film-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/images-2.jpeg",
    "synopsis": "Tentang sebuah keluarga yang kehilangan, sekelompok sahabat yang merasa hampa, orang-orang yang gemar menyiksa dan mengkhianati, serta keluarga-keluarga yang mencari jawaban tentang apa yang terjadi pada anak-anak mereka. Di antara semua itu, ada cinta yang tetap bertahan dan tak pernah pudar.",
    "director": "Yosep Anggi Noen",
    "dbio": "Yosep Anggi Noen adalah sutradara, penulis skenario, dan produser asal Indonesia. Lahir di Yogyakarta pada 1983, ia menyelesaikan program Asian Film Academy di Busan International Film Festival. Film panjang debutnya, Peculiar Vacation and Other Illnesses (2012), mendapat Special Mention dari juri Dragons and Tigers Award di Vancouver International Film Festival. Film berikutnya, Solo, Solitude (2016), terpilih dalam kompetisi Filmmakers of the Present di Locarno Film Festival. Sementara itu, 24 Hours with Gaspar (2023) diputar di Busan International Film Festival.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Yosep-Anggi-Noen-200x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Laut-Bercerita-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/images-2.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/The-Sea-Speaks-His-Name.webp",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/x720.jpeg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/17863305452.jpg",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/1788012862.jpg"
    ],
    "kw": [
     "social/political repression",
     "justice",
     "youth",
     "activism"
    ],
    "moods": [
     "sejarah"
    ]
   },
   {
    "slug": "%e6%b3%a1%e6%b3%a1%e7%b3%96%e5%a5%b3%e5%ad%a9",
    "title": "泡泡糖女孩",
    "year": 2026,
    "country": "Singapore",
    "duration": 99,
    "genre": "Drama, Coming-of-age",
    "rating": "13+",
    "program": "opening-film-2026",
    "progs": [
     "opening-film-2026"
    ],
    "img": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Ah-Girl-Fine-Cut-2.00_07_37_19.Still003-Felix-Tsang.png",
    "synopsis": "Singapura tahun 1994, Ah Girl yang berusia tujuh tahun tinggal bersama kakak perempuannya, ayah yang penyabar, dan nenek yang mudah marah. Mereka hidup bersama setelah kedua orang tuanya berpisah. Ketika ibunya yang sering mengecewakannya meminta Ah Girl untuk tinggal bersamanya dalam keadaan mabuk, kehidupan Ah Girl berubah. Menghadapi pilihan sulit, ia mulai menyadari bahwa keluarganya selama ini tidak baik-baik saja.",
    "director": "Ang Geck Geck Priscilla",
    "dbio": "Ang Geck Geck Priscilla adalah pembuat film asal Singapura yang dikenal lewat film-filmnya yang mengangkat kisah-kisah tentang kelompok rentan dengan pendekatan yang dekat dengan kehidupan manusia. Ia merupakan lulusan film dari NTU dan alumni Busan Asian Film Academy. Film-film pendeknya yang telah meraih penghargaan, termasuk Broken Crayon dan Three Little Pigs, mengantarkannya pada film panjang debutnya, Ah Girl, yang banyak terinspirasi dari pengalaman masa kecilnya sendiri.",
    "dphoto": "https://jakartafilmweek.com/wp-content/uploads/2026/09/ANG-Geck-Geck-Priscilla-Profile-Pic-compressed-Felix-Tsang-235x300.jpg",
    "poster": "https://jakartafilmweek.com/wp-content/uploads/2026/09/Ah-Girl-1-Sheet-Eng-Layout-Felix-Tsang-scaled.jpg",
    "stills": [
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/Ah-Girl-Fine-Cut-2.00_07_37_19.Still003-Felix-Tsang.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/240730-AG-Trailer-5min-Master.00_03_27_16.Still003-Felix-Tsang.png",
     "https://jakartafilmweek.com/wp-content/uploads/2026/09/240730-AG-Trailer-5min-Master.00_01_20_14.Still005-Felix-Tsang.png"
    ],
    "kw": [
     "child's point of view",
     "family",
     "marriage"
    ],
    "moods": [
     "galau"
    ]
   }
  ],

  venues: [
    { id: 'cgv-gi', n: 1, name: 'CGV Grand Indonesia', short: 'CGV GI', addr: 'Jl. M.H. Thamrin No.1, Jakarta Pusat', transit: 'MRT Bundaran HI', lat: -6.1951, lng: 106.8209 },
    { id: 'cgv-fx', n: 2, name: 'CGV FX Sudirman', short: 'CGV FX', addr: 'Jl. Jend. Sudirman No.25, Jakarta Pusat', transit: 'MRT Istora', lat: -6.2247, lng: 106.8031 },
    { id: 'fx', n: 3, name: 'FX Sudirman', short: 'FX', addr: 'Jl. Jend. Sudirman No.25, Jakarta Pusat', transit: 'MRT Istora', lat: -6.2251, lng: 106.8045 },
    { id: 'tim', n: 4, name: 'Taman Ismail Marzuki', short: 'TIM', addr: 'Jl. Cikini Raya No.73, Jakarta Pusat', transit: 'KRL Cikini', lat: -6.1898, lng: 106.8389 },
    { id: 'mercure', n: 5, name: 'Mercure Jakarta Cikini', short: 'Mercure', addr: 'Jl. Cikini Raya No.66, Jakarta Pusat', transit: 'KRL Cikini', lat: -6.1921, lng: 106.8402 }
  ],

  /* Jadwal: tanggal, jam, venue, dan studio pemutaran JFW 2026, digeser ke Oktober 2027 sebagai contoh.
     [id, filmSlug, tanggal, jam, venueId, studio, durasi menit, status kursi] */
  sessions: [
    ["j01", "%e6%b3%a1%e6%b3%a1%e7%b3%96%e5%a5%b3%e5%ad%a9", "2027-10-21", "19:15", "cgv-gi", "Audi 11 / Audi 1", 95, "ada"],
    ["j02", "the-dating-menu", "2027-10-22", "16:00", "cgv-fx", "Audi 2", 102, "ada"],
    ["j03", "sejuk-ini-karena-aku", "2027-10-22", "16:00", "cgv-gi", "Audi 4", 90, "ada"],
    ["j04", "first-step", "2027-10-22", "16:00", "cgv-gi", "Audi 4", 90, "ada"],
    ["j05", "ni-chui-do-wo-chui-si", "2027-10-22", "16:00", "tim", "Teater Sjuman Djaya", 19, "ada"],
    ["j06", "les-jardins-du-paradis", "2027-10-22", "16:00", "tim", "Teater Sjuman Djaya", 16, "ada"],
    ["j07", "trick", "2027-10-22", "16:10", "cgv-gi", "Audi 7", 116, "ada"],
    ["j08", "kad-svane", "2027-10-22", "16:15", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j09", "cest-ma-soeur", "2027-10-22", "16:15", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j10", "chronicles-from-siege", "2027-10-22", "17:00", "cgv-gi", "Audi 11", 98, "ada"],
    ["j11", "holy-crowd", "2027-10-22", "18:45", "cgv-gi", "Audi 4", 16, "ada"],
    ["j12", "original-wound", "2027-10-22", "18:45", "cgv-gi", "Audi 4", 15, "ada"],
    ["j13", "cintaku-di-rumah-susun", "2027-10-22", "19:00", "tim", "Open Air Screening", 120, "ada"],
    ["j14", "el-aspirante", "2027-10-22", "19:15", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j15", "%e3%81%9d%e3%81%97%e3%81%a6%e3%83%8a%e3%82%a4%e3%83%95%e3%82%92%e6%89%8b%e3%81%ab%e3%81%97%e3%81%9f", "2027-10-22", "19:15", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j16", "bandit", "2027-10-22", "19:20", "cgv-gi", "Audi 6", 95, "ada"],
    ["j17", "the-forbidden-city", "2027-10-22", "20:00", "cgv-gi", "Audi 7", 139, "ada"],
    ["j18", "mum-im-alien-pregnant", "2027-10-22", "21:05", "cgv-gi", "Audi 11", 95, "ada"],
    ["j19", "sejuk-ini-karena-aku", "2027-10-23", "16:00", "tim", "Teater Sjuman Djaya", 90, "ada"],
    ["j20", "first-step", "2027-10-23", "16:00", "tim", "Teater Sjuman Djaya", 90, "ada"],
    ["j21", "baby-fat", "2027-10-23", "16:00", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j22", "cold-calling", "2027-10-23", "16:00", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j23", "ce-quon-laisse-derriere", "2027-10-23", "16:30", "cgv-fx", "Audi 2", 15, "ada"],
    ["j24", "le-chagrin-des-tournesols", "2027-10-23", "16:30", "cgv-fx", "Audi 2", 19, "ada"],
    ["j25", "vakkenvullers-xl", "2027-10-23", "16:45", "cgv-gi", "Audi 11", 90, "ada"],
    ["j26", "rose", "2027-10-23", "18:45", "cgv-gi", "Audi 11", 94, "ada"],
    ["j27", "baby-majeur", "2027-10-23", "18:45", "tim", "Teater Asrul Sani", 17, "ada"],
    ["j28", "the-4ply-clandestine-system", "2027-10-23", "18:45", "tim", "Teater Asrul Sani", 19, "ada"],
    ["j29", "ni-chui-do-wo-chui-si", "2027-10-23", "19:00", "cgv-fx", "Audi 2", 19, "ada"],
    ["j30", "les-jardins-du-paradis", "2027-10-23", "19:00", "cgv-fx", "Audi 2", 16, "ada"],
    ["j31", "%e7%be%8e%e5%a5%bd%e7%94%9f%e6%b4%bb", "2027-10-23", "19:00", "tim", "Teater Sjuman Djaya", 15, "ada"],
    ["j32", "waagh", "2027-10-23", "19:00", "tim", "Teater Sjuman Djaya", 20, "ada"],
    ["j33", "dihapus-dari-peta", "2027-10-23", "19:00", "tim", "Teater Sjuman Djaya", 17, "ada"],
    ["j34", "dead-end", "2027-10-23", "19:30", "cgv-gi", "Audi 3", 88, "ada"],
    ["j35", "teenage-sex-and-death-at-camp-miasma", "2027-10-23", "21:15", "cgv-gi", "Audi 4", 112, "ada"],
    ["j36", "aktos", "2027-10-24", "13:15", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j37", "pingvinas-ir-balandis", "2027-10-24", "13:15", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j38", "%e7%be%8e%e5%a5%bd%e7%94%9f%e6%b4%bb", "2027-10-24", "13:20", "cgv-fx", "Audi 2", 15, "ada"],
    ["j39", "waagh", "2027-10-24", "13:20", "cgv-fx", "Audi 2", 20, "ada"],
    ["j40", "dihapus-dari-peta", "2027-10-24", "13:20", "cgv-fx", "Audi 2", 17, "ada"],
    ["j41", "empat-musim-pertiwi", "2027-10-24", "13:30", "cgv-gi", "Audi 3", 137, "ada"],
    ["j42", "salam-dahsyat-fantastis-luar-biasa", "2027-10-24", "14:20", "cgv-gi", "Audi 11", 24, "ada"],
    ["j43", "bulan-di-tepian-surga", "2027-10-24", "14:20", "cgv-gi", "Audi 11", 17, "ada"],
    ["j44", "togel", "2027-10-24", "16:30", "cgv-gi", "Audi 4", 109, "ada"],
    ["j45", "citys-laundry-and-taxes", "2027-10-24", "16:45", "tim", "Teater Asrul Sani", 19, "ada"],
    ["j46", "perfected-grammar", "2027-10-24", "16:45", "tim", "Teater Asrul Sani", 15, "ada"],
    ["j47", "nuclear-boy", "2027-10-24", "16:50", "cgv-gi", "Audi 11", 79, "ada"],
    ["j48", "satu-bungkus", "2027-10-24", "17:00", "tim", "Teater Sjuman Djaya", 15, "ada"],
    ["j49", "sirkular", "2027-10-24", "17:00", "tim", "Teater Sjuman Djaya", 15, "ada"],
    ["j50", "ce-quon-laisse-derriere", "2027-10-24", "19:00", "tim", "Teater Sjuman Djaya", 15, "ada"],
    ["j51", "le-chagrin-des-tournesols", "2027-10-24", "19:00", "tim", "Teater Sjuman Djaya", 19, "ada"],
    ["j52", "a-voix-basse", "2027-10-24", "19:10", "cgv-gi", "Audi 11", 113, "ada"],
    ["j53", "10s-across-the-borders", "2027-10-24", "19:15", "cgv-fx", "Audi 1", 103, "ada"],
    ["j54", "the-lion-king", "2027-10-24", "19:15", "tim", "Teater Asrul Sani", 88, "ada"],
    ["j55", "princesa-burro", "2027-10-24", "19:20", "cgv-gi", "Audi 4", 90, "ada"],
    ["j56", "rosebush-pruning", "2027-10-24", "21:10", "cgv-gi", "Audi 3", 94, "ada"],
    ["j57", "%e6%b3%a1%e6%b3%a1%e7%b3%96%e5%a5%b3%e5%ad%a9", "2027-10-25", "12:30", "cgv-gi", "Audi 1", 99, "ada"],
    ["j58", "papaya", "2027-10-25", "13:00", "cgv-fx", "Audi 2", 75, "ada"],
    ["j59", "cita-citaku-setinggi-tanah", "2027-10-25", "13:00", "tim", "Teater Sjuman Djaya", 82, "ada"],
    ["j60", "katumbiri-nutug-leuwi", "2027-10-25", "13:10", "cgv-fx", "Audi 1", 16, "ada"],
    ["j61", "samasta-allegra", "2027-10-25", "13:10", "cgv-fx", "Audi 1", 15, "ada"],
    ["j62", "forza", "2027-10-25", "15:10", "cgv-gi", "Audi 6", 90, "ada"],
    ["j63", "laut-bercerita", "2027-10-25", "20:00", "cgv-gi", "Audi 1", 135, "ada"]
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
