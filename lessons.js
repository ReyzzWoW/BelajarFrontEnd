const LESSONS = [
  {
    "id": "html-intro",
    "category": "html",
    "title": "1. Pengenalan & Struktur Dasar HTML",
    "keywords": "html doctype head body struktur dasar tag",
    "body": "\n<p><strong>HTML (HyperText Markup Language)</strong> adalah bahasa standar untuk menyusun kerangka halaman web. Browser membaca tag HTML untuk menentukan mana judul, paragraf, tombol, maupun gambar.</p>\n<h2>Struktur Wajib Dokumen HTML</h2>\n<table class=\"ref-table\">\n  <thead><tr><th>Tag Asli</th><th>Fungsi</th></tr></thead>\n  <tbody>\n    <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Memberi tahu browser bahwa dokumen memakai standar HTML5.</td></tr>\n    <tr><td><code>&lt;html lang=\"en\"&gt;</code></td><td>Elemen akar pembungkus seluruh isi halaman.</td></tr>\n    <tr><td><code>&lt;head&gt;</code></td><td>Berisi metadata, judul tab (<code>&lt;title&gt;</code>), dan link CSS.</td></tr>\n    <tr><td><code>&lt;body&gt;</code></td><td>Berisi semua konten yang tampil di layar browser.</td></tr>\n  </tbody>\n</table>\n<div class=\"note-box\">Semua nama tag dan atribut tetap memakai bahasa Inggris aslinya agar langsung valid saat kamu ngoding project nyata.</div>\n",
    "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>Ini adalah halaman HTML pertamaku.</p>\n</body>\n</html>",
    "quiz": {
      "q": "Tag mana yang membungkus seluruh konten yang terlihat langsung oleh user di layar browser?",
      "options": [
        "<head>",
        "<body>",
        "<meta>",
        "<title>"
      ],
      "answer": 1,
      "explain": "Benar. Semua teks, gambar, dan tombol yang tampil di layar wajib berada di dalam <body>."
    }
  },
  {
    "id": "html-text",
    "category": "html",
    "title": "2. Heading, Paragraf & Formatting Teks",
    "keywords": "h1 h2 h3 p strong em br hr heading paragraf",
    "body": "\n<p>Untuk menyusun hierarki tulisan yang rapi dan ramah mesin pencari (SEO), gunakan tag heading dan paragraf sesuai tingkat kepentingannya.</p>\n<table class=\"ref-table\">\n  <thead><tr><th>Tag Asli</th><th>Kegunaan</th></tr></thead>\n  <tbody>\n    <tr><td><code>&lt;h1&gt;</code> - <code>&lt;h6&gt;</code></td><td>Judul utama (<code>h1</code> paling besar) hingga sub-judul terkecil (<code>h6</code>).</td></tr>\n    <tr><td><code>&lt;p&gt;</code></td><td>Membuat blok paragraf dengan jarak otomatis atas-bawah.</td></tr>\n    <tr><td><code>&lt;strong&gt;</code></td><td>Menebalkan teks yang memiliki penekanan penting.</td></tr>\n    <tr><td><code>&lt;em&gt;</code></td><td>Memiringkan teks (italic) untuk penekanan intonasi.</td></tr>\n    <tr><td><code>&lt;br&gt;</code> / <code>&lt;hr&gt;</code></td><td>Pindah baris baru / membuat garis pemisah horizontal.</td></tr>\n  </tbody>\n</table>\n",
    "code": "<h1>Judul Utama Website</h1>\n<h2>Sub Judul Bagian</h2>\n<p>Ini contoh paragraf dengan teks <strong>sangat penting</strong> dan kata <em>miring</em>.</p>\n<hr>\n<p>Baris pertama.<br>Baris kedua setelah tag br.</p>",
    "quiz": {
      "q": "Tag heading mana yang memiliki ukuran dan prioritas paling tinggi?",
      "options": [
        "<h6>",
        "<head>",
        "<h1>",
        "<header>"
      ],
      "answer": 2,
      "explain": "Tepat. <h1> adalah heading tingkat tertinggi dan sebaiknya hanya ada satu per halaman."
    }
  },
  {
    "id": "html-link-img",
    "category": "html",
    "title": "3. Hyperlink & Gambar (Anchor & Image)",
    "keywords": "a href target blank img src alt link gambar",
    "body": "\n<p>Navigasi antar halaman memakai tag <code>&lt;a&gt;</code> (anchor), sedangkan gambar ditampilkan menggunakan tag tunggal <code>&lt;img&gt;</code>.</p>\n<ul>\n  <li><code>href</code>: menentukan alamat tujuan link.</li>\n  <li><code>target=\"_blank\"</code>: membuka link di tab baru.</li>\n  <li><code>src</code>: path atau URL lokasi file gambar.</li>\n  <li><code>alt</code>: teks deskripsi wajib jika gambar gagal dimuat atau dibaca screen reader.</li>\n</ul>\n<div class=\"note-box\">Pada contoh di bawah, gambar menggunakan SVG Data URI bawaan agar tetap tampil sempurna meski laptopmu sedang offline tanpa internet.</div>\n",
    "code": "<h2>Contoh Link dan Gambar</h2>\n<p>\n  <a href=\"#section-bawah\">Lompat ke Bagian Bawah</a> |\n  <a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">Buka Tab Baru</a>\n</p>\n\n<img\n  src=\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='110'><rect width='260' height='110' rx='8' fill='%231f6feb'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='white' font-family='sans-serif' font-size='16'>Offline SVG Image</text></svg>\"\n  alt=\"Ilustrasi kotak biru offline\"\n>\n\n<p id=\"section-bawah\" style=\"margin-top: 40px;\">Ini target bagian bawah halaman.</p>",
    "quiz": {
      "q": "Atribut apa pada tag <img> yang wajib diisi sebagai teks alternatif saat gambar gagal dimuat?",
      "options": [
        "title",
        "src",
        "alt",
        "href"
      ],
      "answer": 2,
      "explain": "Benar. Atribut alt menjaga aksesibilitas dan memberi keterangan jika file gambar tidak ditemukan."
    }
  },
  {
    "id": "html-list-table",
    "category": "html",
    "title": "4. List & Tabel Data",
    "keywords": "ul ol li table thead tbody tr th td daftar tabel",
    "body": "\n<p>Gunakan <code>&lt;ul&gt;</code> (unordered list) untuk daftar poin bulat dan <code>&lt;ol&gt;</code> (ordered list) untuk daftar bernomor urut.</p>\n<p>Untuk data terstruktur baris-dan-kolom, gunakan <code>&lt;table&gt;</code> bersama <code>&lt;tr&gt;</code> (baris), <code>&lt;th&gt;</code> (sel header), dan <code>&lt;td&gt;</code> (sel data).</p>\n",
    "code": "<h3>Daftar Materi Front-End</h3>\n<ul>\n  <li>HTML Structure</li>\n  <li>CSS Layouting</li>\n  <li>JavaScript DOM</li>\n</ul>\n\n<h3>Jadwal Piket Lab</h3>\n<table border=\"1\" cellpadding=\"8\" cellspacing=\"0\">\n  <thead>\n    <tr>\n      <th>Hari</th>\n      <th>Tugas</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Senin</td>\n      <td>Cek Kabel LAN</td>\n    </tr>\n    <tr>\n      <td>Rabu</td>\n      <td>Update Linux</td>\n    </tr>\n  </tbody>\n</table>",
    "quiz": {
      "q": "Tag mana yang digunakan untuk membuat satu baris di dalam <table>?",
      "options": [
        "<td>",
        "<th>",
        "<tr>",
        "<ul>"
      ],
      "answer": 2,
      "explain": "Benar. <tr> adalah singkatan dari Table Row (baris tabel)."
    }
  },
  {
    "id": "html-form",
    "category": "html",
    "title": "5. Form & Elemen Input",
    "keywords": "form input label select option textarea button type",
    "body": "\n<p>Form bertugas menangkap masukan dari pengguna seperti teks, password, pilihan dropdown, maupun tombol kirim.</p>\n<table class=\"ref-table\">\n  <thead><tr><th>Elemen / Atribut</th><th>Fungsi</th></tr></thead>\n  <tbody>\n    <tr><td><code>&lt;label for=\"id\"&gt;</code></td><td>Label yang terhubung ke input lewat atribut <code>id</code>.</td></tr>\n    <tr><td><code>type=\"text\"</code> / <code>\"password\"</code> / <code>\"email\"</code></td><td>Menentukan jenis validasi dan tampilan kotak input.</td></tr>\n    <tr><td><code>required</code></td><td>Mewajibkan kolom diisi sebelum form dikirim.</td></tr>\n    <tr><td><code>&lt;select&gt;</code> &amp; <code>&lt;option&gt;</code></td><td>Membuat menu pilihan dropdown.</td></tr>\n  </tbody>\n</table>\n",
    "code": "<form onsubmit=\"event.preventDefault(); alert('Data terkirim!');\">\n  <p>\n    <label for=\"username\">Username:</label><br>\n    <input type=\"text\" id=\"username\" name=\"username\" placeholder=\"Masukkan nama\" required>\n  </p>\n  <p>\n    <label for=\"role\">Divisi:</label><br>\n    <select id=\"role\" name=\"role\">\n      <option value=\"frontend\">Front-End</option>\n      <option value=\"network\">Networking</option>\n    </select>\n  </p>\n  <button type=\"submit\">Submit Data</button>\n</form>",
    "quiz": {
      "q": "Atribut apa pada <label> yang menghubungkannya dengan atribut id milik <input>?",
      "options": [
        "name",
        "for",
        "target",
        "rel"
      ],
      "answer": 1,
      "explain": "Benar. Jika <label for='email'> diklik, kursor otomatis fokus ke <input id='email'>."
    }
  },
  {
    "id": "html-semantic",
    "category": "html",
    "title": "6. Semantic HTML5",
    "keywords": "header nav main section article aside footer semantic",
    "body": "\n<p>Daripada membungkus semuanya dengan <code>&lt;div&gt;</code>, HTML5 menyediakan tag semantik yang namanya langsung menjelaskan peran bagian tersebut.</p>\n<ul>\n  <li><code>&lt;header&gt;</code>: kepala halaman atau kepala artikel.</li>\n  <li><code>&lt;nav&gt;</code>: kumpulan link navigasi utama.</li>\n  <li><code>&lt;main&gt;</code>: konten utama halaman (hanya 1 per halaman).</li>\n  <li><code>&lt;section&gt;</code> &amp; <code>&lt;article&gt;</code>: pengelompokan topik dan konten mandiri.</li>\n  <li><code>&lt;footer&gt;</code>: bagian kaki halaman (hak cipta, kontak).</li>\n</ul>\n",
    "code": "<header>\n  <h1>Catatan Belajar</h1>\n  <nav>\n    <a href=\"#home\">Home</a> |\n    <a href=\"#posts\">Artikel</a>\n  </nav>\n</header>\n\n<main>\n  <article>\n    <h2>Kenapa Pakai Semantic HTML?</h2>\n    <p>Kode jauh lebih mudah dibaca developer lain dan screen reader.</p>\n  </article>\n</main>\n\n<footer>\n  <small>Copyright 2026 - KodeDasar</small>\n</footer>",
    "quiz": {
      "q": "Tag semantik mana yang paling tepat untuk membungkus menu navigasi utama website?",
      "options": [
        "<section>",
        "<nav>",
        "<aside>",
        "<footer>"
      ],
      "answer": 1,
      "explain": "Tepat. <nav> dirancang khusus untuk blok tautan navigasi utama."
    }
  },
  {
    "id": "html-media",
    "category": "html",
    "title": "7. Iframe & Embed Konten",
    "keywords": "iframe embed video audio controls srcdoc",
    "body": "\n<p>Tag <code>&lt;iframe&gt;</code> dipakai untuk menyematkan halaman HTML lain di dalam halaman saat ini. Pada HTML5 modern, atribut <code>srcdoc</code> memungkinkan kita merender kode HTML langsung tanpa file terpisah.</p>\n<p>Untuk media lokal, tersedia tag <code>&lt;video controls&gt;</code> dan <code>&lt;audio controls&gt;</code>.</p>\n",
    "code": "<h3>Contoh Iframe dengan srcdoc</h3>\n<iframe\n  title=\"Mini Frame\"\n  width=\"100%\"\n  height=\"120\"\n  srcdoc=\"<body style='font-family:sans-serif;background:#f0f6fc;padding:12px;'><h4>Halo dari dalam Iframe</h4><p>Ini terisolasi dari halaman luar.</p></body>\">\n</iframe>",
    "quiz": {
      "q": "Atribut apa yang wajib ditambahkan pada tag <video> atau <audio> agar tombol play/pause muncul?",
      "options": [
        "autoplay",
        "controls",
        "loop",
        "muted"
      ],
      "answer": 1,
      "explain": "Benar. Tanpa atribut controls, pemutar media tidak akan menampilkan tombol kontrol bawaan browser."
    }
  },
  {
    "id": "html-attributes",
    "category": "html",
    "title": "8. Atribut Global: id, class, dan data-*",
    "keywords": "id class data attribute global selector",
    "body": "\n<p>Atribut global bisa dipasang di hampir semua elemen HTML untuk menghubungkannya dengan CSS maupun JavaScript.</p>\n<ul>\n  <li><code>id</code>: penanda unik (hanya boleh dipakai 1 elemen dalam satu halaman).</li>\n  <li><code>class</code>: penanda kelompok (boleh dipakai banyak elemen sekaligus).</li>\n  <li><code>data-*</code>: menyimpan data kustom tambahan pada elemen HTML (misal <code>data-price=\"15000\"</code>).</li>\n</ul>\n",
    "code": "<div id=\"promo-banner\" class=\"box highlight\" data-discount=\"20%\">\n  Diskon Spesial Hari Ini!\n</div>\n<p class=\"box\">Paragraf ini ikut memakai class \"box\".</p>\n\n<script>\n  const banner = document.getElementById(\"promo-banner\");\n  console.log(\"Diskon:\", banner.dataset.discount);\n</script>",
    "quiz": {
      "q": "Atribut mana yang boleh digunakan berulang kali pada banyak elemen berbeda di halaman yang sama?",
      "options": [
        "id",
        "class",
        "doctype",
        "charset"
      ],
      "answer": 1,
      "explain": "Benar. class digunakan untuk memberi gaya atau seleksi ke banyak elemen sekaligus, sedangkan id harus unik."
    }
  },
  {
    "id": "html-svg-canvas",
    "category": "html",
    "title": "9. HTML Lanjutan: SVG & Canvas 2D",
    "keywords": "svg canvas getContext rect circle grafik vektor",
    "body": "\n<p>HTML5 mendukung dua cara menggambar grafik langsung tanpa file gambar eksternal:</p>\n<ul>\n  <li><code>&lt;svg&gt;</code>: grafik vektor berbasis XML yang tajam di semua ukuran layar dan tiap bentuknya bisa di-style lewat CSS.</li>\n  <li><code>&lt;canvas&gt;</code>: kanvas piksel yang digambar memakai JavaScript (<code>getContext(\"2d\")</code>), sering dipakai untuk chart maupun game web.</li>\n</ul>\n",
    "code": "<h3>Grafik SVG</h3>\n<svg width=\"220\" height=\"70\">\n  <rect x=\"4\" y=\"4\" width=\"212\" height=\"62\" rx=\"8\" fill=\"#0969da\"></rect>\n  <circle cx=\"38\" cy=\"35\" r=\"18\" fill=\"#58a6ff\"></circle>\n  <text x=\"70\" y=\"40\" fill=\"white\" font-family=\"sans-serif\" font-size=\"14\">Vektor SVG</text>\n</svg>\n\n<h3>Grafik Canvas 2D</h3>\n<canvas id=\"myCanvas\" width=\"220\" height=\"70\" style=\"border:1px solid #999;\"></canvas>\n\n<script>\n  const ctx = document.getElementById(\"myCanvas\").getContext(\"2d\");\n  ctx.fillStyle = \"#2ea043\";\n  ctx.fillRect(12, 14, 90, 42);\n  ctx.fillStyle = \"#111\";\n  ctx.font = \"14px sans-serif\";\n  ctx.fillText(\"Canvas 2D\", 115, 40);\n</script>",
    "quiz": {
      "q": "Method JavaScript apa yang dipanggil pada elemen <canvas> untuk mulai menggambar bentuk 2D?",
      "options": [
        "getCanvas('2d')",
        "getContext('2d')",
        "draw2D()",
        "createSVG()"
      ],
      "answer": 1,
      "explain": "Benar. canvas.getContext('2d') mengembalikan objek konteks gambar 2 dimensi."
    }
  },
  {
    "id": "html-seo-aria",
    "category": "html",
    "title": "10. HTML Lanjutan: Meta SEO & Aksesibilitas (ARIA)",
    "keywords": "meta description viewport aria-label role seo accessibility",
    "body": "\n<p>Sebelum website di-deploy ke GitHub Pages atau hosting publik, lengkapi metadata di <code>&lt;head&gt;</code> dan atribut aksesibilitas agar web ramah mesin pencari serta pembaca layar (screen reader).</p>\n<ul>\n  <li><code>&lt;meta name=\"description\" content=\"...\"&gt;</code>: ringkasan halaman yang tampil di hasil pencarian Google.</li>\n  <li><code>aria-label</code>: memberi nama yang terbaca screen reader pada tombol ikon yang tidak punya teks.</li>\n</ul>\n",
    "code": "<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Portofolio proyek front-end dan jaringan.\">\n  <title>Web Siap Deploy</title>\n</head>\n<body>\n  <button aria-label=\"Tutup dialog\">X</button>\n  <p>Tombol X di atas tetap jelas dibaca screen reader berkat aria-label.</p>\n</body>\n</html>",
    "quiz": {
      "q": "Atribut apa yang disarankan pada tombol ikon tanpa teks agar screen reader bisa membacakan fungsinya?",
      "options": [
        "data-name",
        "aria-label",
        "meta-tag",
        "alt-text"
      ],
      "answer": 1,
      "explain": "Benar. aria-label menyediakan label teks aksesibel untuk elemen interaktif."
    }
  },
  {
    "id": "css-intro",
    "category": "css",
    "title": "1. Cara Pasang CSS & Selector Dasar",
    "keywords": "css selector class id element hover style",
    "body": "\n<p><strong>CSS (Cascading Style Sheets)</strong> mengatur tampilan visual HTML. Praktik terbaik adalah menaruhnya di file terpisah lewat <code>&lt;link rel=\"stylesheet\" href=\"style.css\"&gt;</code>.</p>\n<table class=\"ref-table\">\n  <thead><tr><th>Selector Asli</th><th>Target Elemen</th></tr></thead>\n  <tbody>\n    <tr><td><code>p { ... }</code></td><td>Semua tag <code>&lt;p&gt;</code>.</td></tr>\n    <tr><td><code>.card { ... }</code></td><td>Semua elemen dengan <code>class=\"card\"</code>.</td></tr>\n    <tr><td><code>#header { ... }</code></td><td>Satu elemen dengan <code>id=\"header\"</code>.</td></tr>\n    <tr><td><code>button:hover { ... }</code></td><td>Tombol saat kursor mouse berada di atasnya.</td></tr>\n  </tbody>\n</table>\n",
    "code": "<style>\n  body { font-family: sans-serif; padding: 16px; }\n  #judul { color: #0969da; }\n  .card {\n    border: 1px solid #d0d7de;\n    padding: 12px;\n    border-radius: 6px;\n    margin-bottom: 10px;\n  }\n  .btn {\n    background: #1f883d;\n    color: white;\n    border: none;\n    padding: 8px 14px;\n    border-radius: 6px;\n    cursor: pointer;\n  }\n  .btn:hover { background: #1a7f37; }\n</style>\n\n<h2 id=\"judul\">Belajar Selector CSS</h2>\n<div class=\"card\">Elemen ini memakai class <strong>.card</strong></div>\n<button class=\"btn\">Arahkan Kursor ke Sini</button>",
    "quiz": {
      "q": "Simbol awalan apa yang dipakai di CSS untuk memilih elemen berdasarkan atribut class?",
      "options": [
        "#",
        ".",
        "@",
        "*"
      ],
      "answer": 1,
      "explain": "Benar. Titik (.) memilih class, sedangkan pagar (#) memilih id."
    }
  },
  {
    "id": "css-color-text",
    "category": "css",
    "title": "2. Warna, Background & Tipografi",
    "keywords": "color background-color font-size font-weight line-height text-align",
    "body": "\n<p>Pengaturan teks yang nyaman dibaca bergantung pada kontras warna, ukuran huruf, dan jarak antar baris (<code>line-height</code>).</p>\n<ul>\n  <li><code>color</code>: warna teks (bisa pakai HEX <code>#111827</code> atau RGB).</li>\n  <li><code>background-color</code>: warna latar elemen.</li>\n  <li><code>font-size</code> &amp; <code>font-weight</code>: ukuran huruf dan ketebalan huruf.</li>\n  <li><code>line-height</code>: spasi vertikal antar baris teks (ideal <code>1.5</code> - <code>1.7</code>).</li>\n</ul>\n",
    "code": "<style>\n  .hero-box {\n    background-color: #161b22;\n    color: #f0f6fc;\n    padding: 20px;\n    border-radius: 8px;\n    font-family: sans-serif;\n  }\n  .hero-box h2 {\n    font-size: 22px;\n    margin: 0 0 8px;\n    color: #58a6ff;\n  }\n  .hero-box p {\n    font-size: 14px;\n    line-height: 1.6;\n    margin: 0;\n  }\n</style>\n\n<div class=\"hero-box\">\n  <h2>Tipografi & Kontras</h2>\n  <p>Teks terang di atas latar gelap dengan line-height 1.6 membuat paragraf panjang tetap nyaman dibaca.</p>\n</div>",
    "quiz": {
      "q": "Properti CSS mana yang mengatur warna tulisan (teks)?",
      "options": [
        "font-color",
        "text-color",
        "color",
        "background-color"
      ],
      "answer": 2,
      "explain": "Tepat. Properti resminya adalah color, bukan font-color."
    }
  },
  {
    "id": "css-box-model",
    "category": "css",
    "title": "3. CSS Box Model (Margin, Border, Padding)",
    "keywords": "box model margin padding border box-sizing border-box width height",
    "body": "\n<p>Setiap elemen HTML pada dasarnya adalah sebuah kotak yang terdiri dari 4 lapisan dari dalam ke luar: <strong>Content &rarr; Padding &rarr; Border &rarr; Margin</strong>.</p>\n<ul>\n  <li><code>padding</code>: ruang jarak di dalam kotak (antara teks dan garis border).</li>\n  <li><code>border</code>: garis tepi kotak.</li>\n  <li><code>margin</code>: ruang jarak di luar kotak (memisahkan kotak dengan elemen tetangganya).</li>\n  <li><code>box-sizing: border-box</code>: memastikan <code>width</code> sudah termasuk padding dan border agar ukuran kotak tidak melar.</li>\n</ul>\n",
    "code": "<style>\n  * { box-sizing: border-box; }\n  .box-a, .box-b {\n    width: 240px;\n    padding: 16px;\n    border: 3px solid #0969da;\n    background: #ddf4ff;\n    font-family: sans-serif;\n  }\n  .box-a { margin-bottom: 20px; }\n</style>\n\n<div class=\"box-a\">Kotak A (margin-bottom: 20px)</div>\n<div class=\"box-b\">Kotak B (lebar tetap 240px karena border-box)</div>",
    "quiz": {
      "q": "Properti mana yang memberi jarak ruang DI DALAM elemen antara konten dan border?",
      "options": [
        "margin",
        "padding",
        "gap",
        "outline"
      ],
      "answer": 1,
      "explain": "Benar. Padding adalah jarak dalam, sedangkan margin adalah jarak luar antar elemen."
    }
  },
  {
    "id": "css-position",
    "category": "css",
    "title": "4. Display & Positioning",
    "keywords": "display block inline inline-block position relative absolute fixed",
    "body": "\n<p>Properti <code>display</code> mengatur perilaku aliran elemen, sementara <code>position</code> mengatur koordinat penempatan elemen secara presisi.</p>\n<table class=\"ref-table\">\n  <thead><tr><th>Nilai</th><th>Perilaku</th></tr></thead>\n  <tbody>\n    <tr><td><code>position: relative</code></td><td>Menjadi patokan koordinat bagi elemen anak yang memakai <code>absolute</code>.</td></tr>\n    <tr><td><code>position: absolute</code></td><td>Melayang bebas mengikuti induk terdekat yang berposisi <code>relative</code>.</td></tr>\n    <tr><td><code>position: fixed</code></td><td>Menempel tetap di layar meski halaman di-scroll (cocok untuk navbar).</td></tr>\n  </tbody>\n</table>\n",
    "code": "<style>\n  .card {\n    position: relative;\n    width: 260px;\n    padding: 20px;\n    border: 1px solid #ccc;\n    border-radius: 8px;\n    font-family: sans-serif;\n  }\n  .tag {\n    position: absolute;\n    top: -10px;\n    right: 12px;\n    background: #cf222e;\n    color: white;\n    font-size: 11px;\n    padding: 2px 8px;\n    border-radius: 99px;\n  }\n</style>\n\n<div class=\"card\">\n  <span class=\"tag\">BARU</span>\n  <h3>Kartu Produk</h3>\n  <p>Badge merah diposisikan dengan absolute di pojok kartu relative.</p>\n</div>",
    "quiz": {
      "q": "Agar elemen dengan position: absolute menempel relatif terhadap kartu induknya (bukan seluruh halaman), posisi apa yang harus diberikan pada kartu induk?",
      "options": [
        "static",
        "relative",
        "inline",
        "float"
      ],
      "answer": 1,
      "explain": "Benar. Induk harus diberi position: relative sebagai titik acuan koordinat."
    }
  },
  {
    "id": "css-flexbox",
    "category": "css",
    "title": "5. Flexbox Layout (Satu Dimensi)",
    "keywords": "display flex justify-content align-items gap flex-direction flex-wrap",
    "body": "\n<p><strong>Flexbox</strong> adalah cara paling praktis untuk menyusun elemen sejajar horizontal maupun vertikal (navbar, baris kartu, atau menengahkan elemen).</p>\n<ul>\n  <li><code>display: flex</code>: mengaktifkan mode flex pada container induk.</li>\n  <li><code>justify-content</code>: mengatur perataan sumbu utama (<code>flex-start</code>, <code>center</code>, <code>space-between</code>).</li>\n  <li><code>align-items</code>: mengatur perataan sumbu silang (<code>center</code>, <code>stretch</code>).</li>\n  <li><code>gap</code>: memberi jarak bersih antar item flex tanpa ribet margin.</li>\n</ul>\n",
    "code": "<style>\n  .navbar {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    background: #24292f;\n    color: white;\n    padding: 12px 16px;\n    border-radius: 6px;\n    font-family: sans-serif;\n  }\n  .menu {\n    display: flex;\n    gap: 14px;\n  }\n  .menu a { color: #58a6ff; text-decoration: none; }\n</style>\n\n<nav class=\"navbar\">\n  <strong>BrandLogo</strong>\n  <div class=\"menu\">\n    <a href=\"#\">Home</a>\n    <a href=\"#\">Project</a>\n    <a href=\"#\">Kontak</a>\n  </div>\n</nav>",
    "quiz": {
      "q": "Pada container display: flex, properti mana yang memisahkan item pertama ke ujung kiri dan item terakhir ke ujung kanan?",
      "options": [
        "align-items: center",
        "justify-content: space-between",
        "flex-wrap: wrap",
        "text-align: justify"
      ],
      "answer": 1,
      "explain": "Tepat. justify-content: space-between membagi ruang kosong di antara item."
    }
  },
  {
    "id": "css-grid",
    "category": "css",
    "title": "6. CSS Grid Layout (Dua Dimensi)",
    "keywords": "display grid grid-template-columns repeat fr gap",
    "body": "\n<p><strong>CSS Grid</strong> ideal untuk tata letak dua dimensi (baris dan kolom sekaligus), seperti galeri foto atau dashboard kartu.</p>\n<p>Satuan <code>1fr</code> (fraction) membagi sisa lebar layar secara proporsional tanpa perlu menghitung persen secara manual.</p>\n",
    "code": "<style>\n  .grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 12px;\n    font-family: sans-serif;\n  }\n  .item {\n    background: #eaeef2;\n    border: 1px solid #d0d7de;\n    padding: 18px;\n    text-align: center;\n    border-radius: 6px;\n    font-weight: bold;\n  }\n</style>\n\n<div class=\"grid\">\n  <div class=\"item\">Kolom 1</div>\n  <div class=\"item\">Kolom 2</div>\n  <div class=\"item\">Kolom 3</div>\n</div>",
    "quiz": {
      "q": "Apa arti dari grid-template-columns: repeat(3, 1fr)?",
      "options": [
        "Membuat 3 baris tinggi sama",
        "Membuat 3 kolom dengan lebar sama rata",
        "Memberi jarak 3px antar kolom",
        "Mengulang warna 3 kali"
      ],
      "answer": 1,
      "explain": "Benar. repeat(3, 1fr) membagi container menjadi 3 kolom yang masing-masing mendapat 1 bagian sama besar."
    }
  },
  {
    "id": "css-responsive",
    "category": "css",
    "title": "7. Responsive Design & Media Query",
    "keywords": "media query max-width responsive mobile viewport",
    "body": "\n<p>Website modern wajib rapi di layar HP maupun laptop. Gunakan <code>@media</code> query untuk mengubah aturan CSS berdasarkan lebar layar perangkat.</p>\n<div class=\"note-box\">Pastikan tag <code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;</code> selalu ada di <code>&lt;head&gt;</code> HTML agar media query bekerja di HP.</div>\n",
    "code": "<style>\n  .wrap {\n    display: flex;\n    gap: 10px;\n    font-family: sans-serif;\n  }\n  .panel {\n    flex: 1;\n    padding: 16px;\n    background: #dafbe1;\n    border: 1px solid #2da44e;\n    border-radius: 6px;\n  }\n  @media (max-width: 500px) {\n    .wrap { flex-direction: column; }\n  }\n</style>\n\n<div class=\"wrap\">\n  <div class=\"panel\">Panel Kiri (Turun ke bawah jika lebar &lt; 500px)</div>\n  <div class=\"panel\">Panel Kanan</div>\n</div>",
    "quiz": {
      "q": "Aturan CSS mana yang dipakai untuk menerapkan gaya khusus saat layar berukuran maksimal 600px?",
      "options": [
        "@import (600px)",
        "@media (max-width: 600px)",
        "@screen (width <= 600)",
        "@keyframes 600px"
      ],
      "answer": 1,
      "explain": "Benar. @media (max-width: 600px) aktif saat lebar viewport 600px atau lebih kecil."
    }
  },
  {
    "id": "css-vars-transition",
    "category": "css",
    "title": "8. CSS Variables & Transition",
    "keywords": "root var transition transform hover animasi",
    "body": "\n<p><strong>CSS Custom Properties (Variables)</strong> menyimpan nilai warna atau ukuran di satu tempat (biasanya <code>:root</code>) agar mudah diganti secara global.</p>\n<p>Properti <code>transition</code> membuat perubahan gaya (seperti warna atau posisi saat <code>:hover</code>) berjalan mulus.</p>\n",
    "code": "<style>\n  :root {\n    --primary: #8250df;\n    --radius: 8px;\n  }\n  .action-btn {\n    background: var(--primary);\n    color: white;\n    border: none;\n    padding: 10px 18px;\n    border-radius: var(--radius);\n    font-weight: bold;\n    cursor: pointer;\n    transition: transform 0.2s ease, opacity 0.2s ease;\n  }\n  .action-btn:hover {\n    transform: translateY(-2px);\n    opacity: 0.9;\n  }\n</style>\n\n<button class=\"action-btn\">Tombol dengan CSS Variable</button>",
    "quiz": {
      "q": "Fungsi CSS apa yang dipakai untuk memanggil nilai variabel --primary?",
      "options": [
        "get(--primary)",
        "var(--primary)",
        "$primary",
        "val(--primary)"
      ],
      "answer": 1,
      "explain": "Benar. Sintaks standar CSS adalah var(--nama-variabel)."
    }
  },
  {
    "id": "css-keyframes",
    "category": "css",
    "title": "9. CSS Lanjutan: Animasi @keyframes",
    "keywords": "keyframes animation infinite alternate transform rotate pulse",
    "body": "\n<p>Berbeda dengan <code>transition</code> yang butuh pemicu seperti <code>:hover</code>, aturan <code>@keyframes</code> memungkinkan elemen beranimasi otomatis dalam beberapa tahap (<code>0%</code>, <code>50%</code>, <code>100%</code>).</p>\n<ul>\n  <li><code>animation-name</code>: nama aturan <code>@keyframes</code>.</li>\n  <li><code>animation-duration</code>: durasi satu siklus animasi (misal <code>1.5s</code>).</li>\n  <li><code>animation-iteration-count: infinite</code>: mengulang animasi terus-menerus.</li>\n</ul>\n",
    "code": "<style>\n  @keyframes pulseRing {\n    0% { transform: scale(1); opacity: 1; }\n    50% { transform: scale(1.08); opacity: 0.7; }\n    100% { transform: scale(1); opacity: 1; }\n  }\n  .status-badge {\n    display: inline-block;\n    background: #1f883d;\n    color: white;\n    font-family: sans-serif;\n    font-weight: bold;\n    padding: 10px 18px;\n    border-radius: 999px;\n    animation: pulseRing 1.6s ease-in-out infinite;\n  }\n</style>\n\n<div class=\"status-badge\">SERVER ONLINE</div>",
    "quiz": {
      "q": "Aturan CSS apa yang digunakan untuk mendefinisikan langkah-langkah frame animasi?",
      "options": [
        "@media",
        "@keyframes",
        "@supports",
        "@frames"
      ],
      "answer": 1,
      "explain": "Benar. @keyframes menentukan gaya elemen pada setiap titik persentase animasi."
    }
  },
  {
    "id": "css-pseudo-specificity",
    "category": "css",
    "title": "10. CSS Lanjutan: Pseudo-elements & Specificity",
    "keywords": "before after nth-child focus specificity important",
    "body": "\n<p><strong>Pseudo-elements</strong> (<code>::before</code> dan <code>::after</code>) menyisipkan elemen dekoratif lewat CSS tanpa mengotori file HTML (wajib menyertakan properti <code>content: \"\"</code>).</p>\n<p><strong>Specificity</strong> menentukan aturan mana yang menang jika dua selector menargetkan elemen yang sama: Inline Style &gt; <code>#id</code> &gt; <code>.class</code> &gt; Tag HTML.</p>\n",
    "code": "<style>\n  .quote {\n    position: relative;\n    padding-left: 16px;\n    font-family: sans-serif;\n    color: #24292f;\n  }\n  .quote::before {\n    content: \"\";\n    position: absolute;\n    left: 0;\n    top: 0;\n    bottom: 0;\n    width: 4px;\n    background: #0969da;\n    border-radius: 4px;\n  }\n  li:nth-child(odd) { background: #f6f8fa; }\n</style>\n\n<p class=\"quote\">Garis biru di kiri dibuat murni memakai ::before.</p>\n<ul>\n  <li>Baris 1 (odd)</li>\n  <li>Baris 2 (even)</li>\n  <li>Baris 3 (odd)</li>\n</ul>",
    "quiz": {
      "q": "Properti CSS apa yang wajib ada agar ::before atau ::after muncul di layar?",
      "options": [
        "display",
        "content",
        "visibility",
        "z-index"
      ],
      "answer": 1,
      "explain": "Benar. Tanpa properti content (meski isinya string kosong ''), pseudo-element tidak dirender."
    }
  },
  {
    "id": "js-variables",
    "category": "js",
    "title": "1. Variabel & Tipe Data JavaScript",
    "keywords": "const let var string number boolean array object typeof",
    "body": "\n<p><strong>JavaScript</strong> memberi logika dan interaktivitas pada halaman web. Gunakan <code>const</code> secara default untuk nilai tetap, dan <code>let</code> jika nilainya akan diubah nanti. Hindari <code>var</code> pada kode modern.</p>\n<table class=\"ref-table\">\n  <thead><tr><th>Tipe Data</th><th>Contoh Kode Asli</th></tr></thead>\n  <tbody>\n    <tr><td>String</td><td><code>const nama = \"Rey\";</code></td></tr>\n    <tr><td>Number</td><td><code>let umur = 16;</code></td></tr>\n    <tr><td>Boolean</td><td><code>const aktif = true;</code></td></tr>\n    <tr><td>Array</td><td><code>const hobi = [\"Coding\", \"Voli\"];</code></td></tr>\n    <tr><td>Object</td><td><code>const user = { name: \"Rey\", kelas: \"XI TKJ 2\" };</code></td></tr>\n  </tbody>\n</table>\n",
    "code": "<p id=\"info\"></p>\n\n<script>\n  const student = {\n    name: \"Rey\",\n    skills: [\"HTML\", \"CSS\", \"JavaScript\"],\n    ready: true\n  };\n\n  console.log(\"Object student:\", student);\n  document.getElementById(\"info\").textContent =\n    `${student.name} sedang belajar ${student.skills.join(\", \")}`;\n</script>",
    "quiz": {
      "q": "Keyword mana yang paling disarankan untuk mendeklarasikan variabel yang nilainya tidak akan di-reassign?",
      "options": [
        "var",
        "let",
        "const",
        "static"
      ],
      "answer": 2,
      "explain": "Benar. Gunakan const secara default untuk mencegah perubahan referensi variabel yang tidak disengaja."
    }
  },
  {
    "id": "js-conditions",
    "category": "js",
    "title": "2. Operator & Percabangan (if / else)",
    "keywords": "if else switch ternary === !== operator logika",
    "body": "\n<p>Percabangan menjalankan blok kode berbeda berdasarkan kondisi tertentu. Selalu gunakan <code>===</code> (strict equality) dibanding <code>==</code> agar tipe data ikut dicek secara akurat.</p>\n<ul>\n  <li><code>===</code>: sama nilai dan sama tipe data.</li>\n  <li><code>!==</code>: tidak sama nilai atau tipe data.</li>\n  <li><code>&amp;&amp;</code> (AND) dan <code>||</code> (OR): menggabungkan dua kondisi logika.</li>\n</ul>\n",
    "code": "<p id=\"status\"></p>\n\n<script>\n  const score = 85;\n  let grade = \"\";\n\n  if (score >= 80) {\n    grade = \"A (Sangat Baik)\";\n  } else if (score >= 70) {\n    grade = \"B (Baik)\";\n  } else {\n    grade = \"C (Perlu Latihan)\";\n  }\n\n  console.log(\"Nilai:\", score, \"Grade:\", grade);\n  document.getElementById(\"status\").textContent = \"Hasil: \" + grade;\n</script>",
    "quiz": {
      "q": "Apa hasil dari ekspresi JavaScript: 5 === '5' ?",
      "options": [
        "true",
        "false",
        "undefined",
        "Error"
      ],
      "answer": 1,
      "explain": "Benar. Operator === mengecek nilai sekaligus tipe data (number 5 tidak sama dengan string '5')."
    }
  },
  {
    "id": "js-loops",
    "category": "js",
    "title": "3. Perulangan (for, while, forEach)",
    "keywords": "for while forEach loop iterasi array",
    "body": "\n<p>Perulangan mengotomatiskan tugas berulang seperti merender daftar item dari array ke dalam HTML.</p>\n<p>Untuk array, method <code>forEach()</code> lebih ringkas dan minim risiko infinite loop dibanding <code>while</code>.</p>\n",
    "code": "<ul id=\"list\"></ul>\n\n<script>\n  const tools = [\"Cisco Packet Tracer\", \"Linux Mint\", \"VS Code\", \"Git\"];\n  const ul = document.getElementById(\"list\");\n\n  tools.forEach((item, index) => {\n    const li = document.createElement(\"li\");\n    li.textContent = `${index + 1}. ${item}`;\n    ul.appendChild(li);\n  });\n\n  console.log(\"Total item:\", tools.length);\n</script>",
    "quiz": {
      "q": "Method array mana yang menjalankan sebuah fungsi satu kali untuk setiap elemen di dalam array?",
      "options": [
        "forEach()",
        "split()",
        "slice()",
        "join()"
      ],
      "answer": 0,
      "explain": "Benar. array.forEach((item) => { ... }) mengeksekusi callback untuk tiap item."
    }
  },
  {
    "id": "js-functions",
    "category": "js",
    "title": "4. Function & Arrow Function",
    "keywords": "function return arrow function parameter callback",
    "body": "\n<p><strong>Function</strong> membungkus logika agar bisa dipanggil ulang dengan input (parameter) berbeda dan mengembalikan hasil lewat <code>return</code>.</p>\n<p>ES6 memperkenalkan <strong>Arrow Function</strong> <code>(a, b) =&gt; a + b</code> yang lebih singkat dan sering dipakai sebagai callback.</p>\n",
    "code": "<p id=\"output\"></p>\n\n<script>\n  function calcArea(width, height) {\n    return width * height;\n  }\n\n  const formatRupiah = (num) => \"Rp \" + num.toLocaleString(\"id-ID\");\n\n  const luas = calcArea(5, 4);\n  console.log(\"Luas:\", luas);\n  document.getElementById(\"output\").textContent =\n    `Luas: ${luas} m2 | Harga: ${formatRupiah(150000)}`;\n</script>",
    "quiz": {
      "q": "Keyword apa yang digunakan di dalam function untuk mengirimkan nilai hasil keluar dari fungsi?",
      "options": [
        "send",
        "output",
        "return",
        "break"
      ],
      "answer": 2,
      "explain": "Benar. return menghentikan eksekusi fungsi sekaligus mengembalikan nilai ke pemanggilnya."
    }
  },
  {
    "id": "js-dom",
    "category": "js",
    "title": "5. Manipulasi DOM (Document Object Model)",
    "keywords": "document querySelector textContent innerHTML classList style",
    "body": "\n<p><strong>DOM</strong> adalah representasi struktur HTML dalam bentuk objek JavaScript. Lewat DOM, JS bisa mengubah teks, gaya CSS, hingga menambah/menghapus class.</p>\n<ul>\n  <li><code>document.querySelector(\".box\")</code>: memilih elemen pertama yang cocok dengan selector CSS.</li>\n  <li><code>element.textContent</code>: mengubah isi teks secara aman (mencegah injeksi HTML/XSS).</li>\n  <li><code>element.classList.toggle(\"active\")</code>: menambah class jika belum ada, atau menghapusnya jika sudah ada.</li>\n</ul>\n",
    "code": "<style>\n  .box { padding: 14px; border: 1px solid #999; border-radius: 6px; font-family: sans-serif; }\n  .dark { background: #161b22; color: #58a6ff; border-color: #58a6ff; }\n</style>\n\n<div id=\"card\" class=\"box\">Teks awal sebelum diubah JS</div>\n<br>\n<button id=\"toggleBtn\">Ubah Teks & Tema</button>\n\n<script>\n  const card = document.querySelector(\"#card\");\n  const btn = document.querySelector(\"#toggleBtn\");\n\n  btn.onclick = () => {\n    card.classList.toggle(\"dark\");\n    card.textContent = card.classList.contains(\"dark\")\n      ? \"Mode Gelap Aktif!\"\n      : \"Kembali ke Mode Terang\";\n  };\n</script>",
    "quiz": {
      "q": "Properti DOM mana yang paling aman untuk menyisipkan teks biasa tanpa mengeksekusi tag HTML berbahaya?",
      "options": [
        "innerHTML",
        "textContent",
        "outerHTML",
        "write"
      ],
      "answer": 1,
      "explain": "Tepat. textContent memperlakukan input murni sebagai teks biasa sehingga aman dari celah XSS."
    }
  },
  {
    "id": "js-events",
    "category": "js",
    "title": "6. Event Listener & Interaksi User",
    "keywords": "addEventListener click input submit keydown preventDefault",
    "body": "\n<p><code>addEventListener(\"event\", callback)</code> membuat halaman bereaksi terhadap klik tombol, ketikan keyboard, maupun pengiriman form.</p>\n<p>Pada event <code>submit</code> form, panggil <code>event.preventDefault()</code> agar halaman tidak me-refresh secara bawaan.</p>\n",
    "code": "<input type=\"text\" id=\"nameInput\" placeholder=\"Ketik namamu...\">\n<p>Halo, <strong id=\"mirror\">Tamu</strong>!</p>\n\n<script>\n  const input = document.getElementById(\"nameInput\");\n  const mirror = document.getElementById(\"mirror\");\n\n  input.addEventListener(\"input\", (event) => {\n    const val = event.target.value.trim();\n    mirror.textContent = val || \"Tamu\";\n  });\n</script>",
    "quiz": {
      "q": "Method apa yang dipanggil di dalam event submit form agar browser tidak memuat ulang (reload) halaman?",
      "options": [
        "event.stop()",
        "event.preventDefault()",
        "event.cancel()",
        "return true"
      ],
      "answer": 1,
      "explain": "Benar. event.preventDefault() membatalkan perilaku reload bawaan form."
    }
  },
  {
    "id": "js-array-methods",
    "category": "js",
    "title": "7. Array Modern: map, filter & find",
    "keywords": "map filter find destructuring spread array modern",
    "body": "\n<p>Pengolahan data di aplikasi front-end sangat bergantung pada tiga method array non-mutasi ini:</p>\n<ul>\n  <li><code>filter()</code>: menyaring item yang memenuhi syarat menjadi array baru.</li>\n  <li><code>map()</code>: mengubah setiap item array menjadi bentuk baru.</li>\n  <li><code>find()</code>: mencari satu item pertama yang cocok.</li>\n</ul>\n",
    "code": "<div id=\"result\"></div>\n\n<script>\n  const prices = [12000, 45000, 8000, 60000, 25000];\n\n  const affordable = prices\n    .filter((price) => price <= 25000)\n    .map((price) => \"Rp \" + price.toLocaleString(\"id-ID\"));\n\n  console.log(\"Harga terjangkau:\", affordable);\n  document.getElementById(\"result\").textContent = affordable.join(\" | \");\n</script>",
    "quiz": {
      "q": "Method array mana yang menghasilkan array baru berisi item-item yang lolos kondisi tertentu?",
      "options": [
        "filter()",
        "push()",
        "pop()",
        "sort()"
      ],
      "answer": 0,
      "explain": "Benar. filter() mengembalikan array baru berisi elemen yang callback-nya bernilai true."
    }
  },
  {
    "id": "js-storage-json",
    "category": "js",
    "title": "8. JSON & LocalStorage (Simpan Data Offline)",
    "keywords": "localStorage setItem getItem JSON stringify parse offline",
    "body": "\n<p><strong>localStorage</strong> menyimpan data kecil langsung di browser user secara permanen (tetap ada walau tab ditutup atau laptop offline).</p>\n<p>Karena localStorage hanya bisa menyimpan string, gunakan <code>JSON.stringify()</code> saat menyimpan object/array dan <code>JSON.parse()</code> saat membacanya kembali.</p>\n",
    "code": "<button id=\"saveBtn\">Simpan Catatan</button>\n<button id=\"loadBtn\">Baca Catatan</button>\n<p id=\"noteOut\"></p>\n\n<script>\n  const out = document.getElementById(\"noteOut\");\n\n  document.getElementById(\"saveBtn\").onclick = () => {\n    const data = { topic: \"LocalStorage\", savedAt: new Date().toLocaleTimeString() };\n    localStorage.setItem(\"demo_note\", JSON.stringify(data));\n    out.textContent = \"Tersimpan ke localStorage!\";\n  };\n\n  document.getElementById(\"loadBtn\").onclick = () => {\n    const raw = localStorage.getItem(\"demo_note\");\n    if (!raw) {\n      out.textContent = \"Belum ada data tersimpan.\";\n      return;\n    }\n    const parsed = JSON.parse(raw);\n    out.textContent = `Topik: ${parsed.topic} (Jam: ${parsed.savedAt})`;\n  };\n</script>",
    "quiz": {
      "q": "Method JSON apa yang dipakai untuk mengubah string JSON dari localStorage kembali menjadi objek JavaScript?",
      "options": [
        "JSON.stringify()",
        "JSON.parse()",
        "JSON.toObject()",
        "JSON.decode()"
      ],
      "answer": 1,
      "explain": "Benar. JSON.parse() mengonversi teks JSON menjadi objek atau array JavaScript."
    }
  },
  {
    "id": "js-async-await",
    "category": "js",
    "title": "9. JS Lanjutan: Promise & async / await",
    "keywords": "async await promise setTimeout fetch asynchronous",
    "body": "\n<p>Operasi seperti mengambil data dari server (<code>fetch()</code>) membutuhkan waktu dan berjalan secara <strong>asynchronous</strong> agar tampilan web tidak macet (freeze).</p>\n<p>Keyword <code>async</code> dan <code>await</code> membuat kode berbasis <code>Promise</code> terlihat rapi seperti kode sinkron biasa.</p>\n",
    "code": "<button id=\"fetchBtn\">Simulasi Ambil Data</button>\n<p id=\"asyncOut\">Klik tombol di atas.</p>\n\n<script>\n  function fakeServerRequest() {\n    return new Promise((resolve) => {\n      setTimeout(() => {\n        resolve({ status: 200, message: \"Data berhasil dimuat dari server!\" });\n      }, 700);\n    });\n  }\n\n  document.getElementById(\"fetchBtn\").onclick = async () => {\n    const out = document.getElementById(\"asyncOut\");\n    out.textContent = \"Loading...\";\n    const res = await fakeServerRequest();\n    console.log(\"Response:\", res);\n    out.textContent = res.message;\n  };\n</script>",
    "quiz": {
      "q": "Keyword apa yang harus ditambahkan di depan deklarasi fungsi agar kita bisa memakai keyword await di dalamnya?",
      "options": [
        "defer",
        "async",
        "promise",
        "wait"
      ],
      "answer": 1,
      "explain": "Benar. await hanya boleh digunakan di dalam fungsi yang ditandai async."
    }
  },
  {
    "id": "js-es6-trycatch",
    "category": "js",
    "title": "10. JS Lanjutan: Destructuring, Spread & try/catch",
    "keywords": "destructuring spread operator try catch error handling json",
    "body": "\n<p><strong>Destructuring</strong> mengekstrak nilai dari object/array secara ringkas, sedangkan <strong>Spread Operator (<code>...</code>)</strong> menyalin atau menggabungkan isi array/object.</p>\n<p>Blok <code>try { ... } catch (err) { ... }</code> mencegah aplikasi berhenti total saat memproses data yang berpotensi error (misalnya <code>JSON.parse()</code> pada string rusak).</p>\n",
    "code": "<pre id=\"esOut\"></pre>\n\n<script>\n  const profile = { username: \"ReyzzWoW\", role: \"Front-End\", city: \"Bekasi\" };\n  const { username, role } = profile;\n\n  const baseStack = [\"HTML\", \"CSS\"];\n  const fullStack = [...baseStack, \"JavaScript\", \"Git\"];\n\n  let parseStatus = \"\";\n  try {\n    JSON.parse(\"{ rusak_json }\");\n  } catch (err) {\n    parseStatus = \"Tertangkap catch: \" + err.message;\n  }\n\n  document.getElementById(\"esOut\").textContent =\n    `User: ${username} (${role})\\nStack: ${fullStack.join(\", \")}\\n${parseStatus}`;\n</script>",
    "quiz": {
      "q": "Blok mana yang dieksekusi oleh JavaScript ketika terjadi runtime error di dalam blok try?",
      "options": [
        "else",
        "catch",
        "fallback",
        "throw"
      ],
      "answer": 1,
      "explain": "Benar. Blok catch(error) menangkap error dari try sehingga program tidak crash."
    }
  },
  {
    "id": "project-profile-card",
    "category": "project",
    "title": "Proyek 1: Kartu Profil & Link Bio Responsif",
    "keywords": "proyek mini kartu profil link bio flexbox css",
    "checklist": [
      "Pusatkan kartu di tengah layar menggunakan Flexbox",
      "Tampilkan nama, jurusan/role, dan bio singkat",
      "Buat minimal 3 tombol tautan penuh (width: 100%) dengan efek :hover"
    ],
    "body": "\n<p><strong>Studi Kasus:</strong> Rakit halaman Link-in-Bio pribadi (seperti Linktree sederhana) memakai HTML semantik dan CSS Flexbox.</p>\n<p>Lengkapi bagian yang masih kosong pada editor di bawah, atau klik <strong>Lihat Solusi</strong> jika ingin membandingkan hasilmu.</p>\n",
    "code": "<style>\n  * { box-sizing: border-box; margin: 0; padding: 0; }\n  body {\n    font-family: sans-serif;\n    background: #0d1117;\n    color: #e6edf3;\n    min-height: 100vh;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    padding: 16px;\n  }\n  .bio-card {\n    width: 100%;\n    max-width: 360px;\n    background: #161b22;\n    border: 1px solid #30363d;\n    border-radius: 12px;\n    padding: 24px;\n    text-align: center;\n  }\n</style>\n\n<main class=\"bio-card\">\n  <h1>Nama Kamu</h1>\n  <p style=\"color:#8b949e; margin: 6px 0 18px;\">Front-End &amp; Networking Student</p>\n  <div class=\"links\">\n    <a class=\"link-btn\" href=\"#github\">GitHub Portfolio</a>\n    <a class=\"link-btn\" href=\"#project\">Proyek Web</a>\n    <a class=\"link-btn\" href=\"#contact\">Kontak</a>\n  </div>\n</main>",
    "solution": "<style>\n  * { box-sizing: border-box; margin: 0; padding: 0; }\n  body {\n    font-family: sans-serif;\n    background: #0d1117;\n    color: #e6edf3;\n    min-height: 100vh;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    padding: 16px;\n  }\n  .bio-card {\n    width: 100%;\n    max-width: 360px;\n    background: #161b22;\n    border: 1px solid #30363d;\n    border-radius: 12px;\n    padding: 24px;\n    text-align: center;\n  }\n  .links {\n    display: flex;\n    flex-direction: column;\n    gap: 10px;\n  }\n  .link-btn {\n    display: block;\n    width: 100%;\n    padding: 11px;\n    background: #21262d;\n    border: 1px solid #30363d;\n    border-radius: 8px;\n    color: #58a6ff;\n    text-decoration: none;\n    font-weight: 600;\n    transition: background 0.2s, transform 0.2s;\n  }\n  .link-btn:hover {\n    background: #2ea043;\n    border-color: #2ea043;\n    color: #ffffff;\n    transform: translateY(-2px);\n  }\n</style>\n\n<main class=\"bio-card\">\n  <h1>Rey</h1>\n  <p style=\"color:#8b949e; margin: 6px 0 18px;\">Front-End &amp; Networking Student</p>\n  <div class=\"links\">\n    <a class=\"link-btn\" href=\"#github\">GitHub Portfolio</a>\n    <a class=\"link-btn\" href=\"#project\">Proyek Web</a>\n    <a class=\"link-btn\" href=\"#contact\">Kontak</a>\n  </div>\n</main>",
    "quiz": {
      "q": "Kombinasi properti Flexbox mana yang memusatkan kartu tepat di tengah layar secara horizontal dan vertikal?",
      "options": [
        "justify-content: center; align-items: center;",
        "text-align: center; vertical-align: middle;",
        "align-content: space-around;",
        "flex-wrap: wrap;"
      ],
      "answer": 0,
      "explain": "Benar. justify-content mengatur sumbu horizontal (default row) dan align-items mengatur sumbu vertikal."
    }
  },
  {
    "id": "project-split-bill",
    "category": "project",
    "title": "Proyek 2: Kalkulator Patungan (Split Bill)",
    "keywords": "proyek mini kalkulator patungan dom input aritmatika",
    "checklist": [
      "Ambil nilai total tagihan dan jumlah orang dari input HTML",
      "Validasi agar jumlah orang minimal 1 (tidak dibagi nol)",
      "Tampilkan hasil patungan per orang dalam format Rupiah"
    ],
    "body": "\n<p><strong>Studi Kasus:</strong> Buat kalkulator pembagi tagihan makan bareng menggunakan DOM manipulation dan event listener JavaScript.</p>\n",
    "code": "<div style=\"font-family:sans-serif; max-width:340px;\">\n  <h3>Kalkulator Patungan</h3>\n  <p>\n    <label>Total Tagihan (Rp):</label><br>\n    <input type=\"number\" id=\"totalInput\" value=\"120000\">\n  </p>\n  <p>\n    <label>Jumlah Orang:</label><br>\n    <input type=\"number\" id=\"peopleInput\" value=\"4\" min=\"1\">\n  </p>\n  <button id=\"calcBtn\">Hitung Per Orang</button>\n  <p id=\"billResult\" style=\"font-weight:bold; margin-top:12px;\"></p>\n</div>\n\n<script>\n  const btn = document.getElementById(\"calcBtn\");\n</script>",
    "solution": "<div style=\"font-family:sans-serif; max-width:340px;\">\n  <h3>Kalkulator Patungan</h3>\n  <p>\n    <label>Total Tagihan (Rp):</label><br>\n    <input type=\"number\" id=\"totalInput\" value=\"120000\">\n  </p>\n  <p>\n    <label>Jumlah Orang:</label><br>\n    <input type=\"number\" id=\"peopleInput\" value=\"4\" min=\"1\">\n  </p>\n  <button id=\"calcBtn\">Hitung Per Orang</button>\n  <p id=\"billResult\" style=\"font-weight:bold; margin-top:12px;\"></p>\n</div>\n\n<script>\n  document.getElementById(\"calcBtn\").addEventListener(\"click\", () => {\n    const total = Number(document.getElementById(\"totalInput\").value);\n    const people = Number(document.getElementById(\"peopleInput\").value);\n    const out = document.getElementById(\"billResult\");\n\n    if (total <= 0 || people < 1) {\n      out.textContent = \"Masukkan nominal dan jumlah orang yang valid.\";\n      return;\n    }\n\n    const perPerson = Math.ceil(total / people);\n    out.textContent = \"Bayar per orang: Rp \" + perPerson.toLocaleString(\"id-ID\");\n  });\n</script>",
    "quiz": {
      "q": "Mengapa nilai dari input.value perlu dikonversi menggunakan Number() sebelum dihitung?",
      "options": [
        "Karena input.value selalu bertipe String",
        "Karena HTML tidak mendukung angka",
        "Agar variabel menjadi const",
        "Supaya tidak perlu memakai DOM"
      ],
      "answer": 0,
      "explain": "Benar. Nilai dari elemen <input> selalu bertipe string sehingga harus diubah ke Number untuk operasi matematika."
    }
  },
  {
    "id": "project-todo-app",
    "category": "project",
    "title": "Proyek 3: Aplikasi To-Do List + LocalStorage",
    "keywords": "proyek mini todo list array render localstorage",
    "checklist": [
      "Tambah tugas baru ke dalam array saat form dikirim",
      "Render daftar tugas ke <ul> dan sediakan tombol hapus per item",
      "Simpan perubahan daftar tugas ke localStorage"
    ],
    "body": "\n<p><strong>Studi Kasus:</strong> Gabungkan seluruh materi HTML Form, CSS, Array <code>map/filter</code>, DOM, dan <code>localStorage</code> menjadi aplikasi pencatat tugas yang datanya tetap tersimpan saat halaman di-refresh.</p>\n",
    "code": "<div style=\"font-family:sans-serif; max-width:380px;\">\n  <h3>To-Do List Offline</h3>\n  <form id=\"todoForm\" style=\"display:flex; gap:6px;\">\n    <input type=\"text\" id=\"todoInput\" placeholder=\"Tugas baru...\" required style=\"flex:1; padding:6px;\">\n    <button type=\"submit\">Tambah</button>\n  </form>\n  <ul id=\"todoList\" style=\"margin-top:14px; padding-left:18px;\"></ul>\n</div>\n\n<script>\n  let tasks = JSON.parse(localStorage.getItem(\"mini_todos\") || \"[]\");\n</script>",
    "solution": "<div style=\"font-family:sans-serif; max-width:380px;\">\n  <h3>To-Do List Offline</h3>\n  <form id=\"todoForm\" style=\"display:flex; gap:6px;\">\n    <input type=\"text\" id=\"todoInput\" placeholder=\"Tugas baru...\" required style=\"flex:1; padding:6px;\">\n    <button type=\"submit\">Tambah</button>\n  </form>\n  <ul id=\"todoList\" style=\"margin-top:14px; padding-left:18px;\"></ul>\n</div>\n\n<script>\n  let tasks = JSON.parse(localStorage.getItem(\"mini_todos\") || \"[]\");\n  const form = document.getElementById(\"todoForm\");\n  const input = document.getElementById(\"todoInput\");\n  const list = document.getElementById(\"todoList\");\n\n  function saveAndRender() {\n    localStorage.setItem(\"mini_todos\", JSON.stringify(tasks));\n    list.innerHTML = \"\";\n    tasks.forEach((task, idx) => {\n      const li = document.createElement(\"li\");\n      li.style.marginBottom = \"6px\";\n      li.textContent = task + \" \";\n\n      const del = document.createElement(\"button\");\n      del.textContent = \"Hapus\";\n      del.onclick = () => {\n        tasks = tasks.filter((_, i) => i !== idx);\n        saveAndRender();\n      };\n      li.appendChild(del);\n      list.appendChild(li);\n    });\n  }\n\n  form.addEventListener(\"submit\", (e) => {\n    e.preventDefault();\n    const text = input.value.trim();\n    if (!text) return;\n    tasks.push(text);\n    input.value = \"\";\n    saveAndRender();\n  });\n\n  saveAndRender();\n</script>",
    "quiz": {
      "q": "Method array mana yang paling bersih untuk membuat array baru tanpa item pada indeks yang dihapus?",
      "options": [
        "tasks.filter((_, i) => i !== idx)",
        "tasks.join(idx)",
        "tasks.find(idx)",
        "tasks.includes(idx)"
      ],
      "answer": 0,
      "explain": "Benar. filter() menyaring semua elemen kecuali indeks yang ingin dihapus."
    }
  }
];
