const REFERENCE_ITEMS = [
  {
    "lang": "html",
    "syntax": "<a>",
    "desc": "Membuat hyperlink ke halaman lain, bagian halaman, atau file.",
    "sample": "<a href=\"#target\">Klik Link Ini</a>\n<p id=\"target\" style=\"margin-top:40px;\">Tujuan Link</p>"
  },
  {
    "lang": "html",
    "syntax": "<article>",
    "desc": "Membungkus konten mandiri seperti postingan blog atau berita.",
    "sample": "<article>\n  <h2>Judul Artikel</h2>\n  <p>Isi konten artikel mandiri.</p>\n</article>"
  },
  {
    "lang": "html",
    "syntax": "<audio>",
    "desc": "Menyematkan pemutar suara/musik dengan atribut controls.",
    "sample": "<audio controls>\n  Browser mendukung elemen audio.\n</audio>"
  },
  {
    "lang": "html",
    "syntax": "<button>",
    "desc": "Membuat tombol interaktif yang bisa diklik.",
    "sample": "<button onclick=\"alert('Tombol diklik!')\">Klik Saya</button>"
  },
  {
    "lang": "html",
    "syntax": "<canvas>",
    "desc": "Area kanvas piksel untuk menggambar grafik 2D lewat JavaScript.",
    "sample": "<canvas id=\"c\" width=\"180\" height=\"60\" style=\"border:1px solid #333\"></canvas>\n<script>\n  const ctx = document.getElementById('c').getContext('2d');\n  ctx.fillStyle = '#2ea043';\n  ctx.fillRect(10, 10, 80, 40);\n</script>"
  },
  {
    "lang": "html",
    "syntax": "<div>",
    "desc": "Wadah pembungkus blok generik untuk pengaturan layout CSS.",
    "sample": "<div style=\"padding:12px; border:1px solid #0969da;\">Kontainer Div</div>"
  },
  {
    "lang": "html",
    "syntax": "<form>",
    "desc": "Membungkus elemen input pengguna untuk dikirim atau diproses JS.",
    "sample": "<form onsubmit=\"event.preventDefault(); console.log('Form submitted');\">\n  <input type=\"text\" placeholder=\"Nama\" required>\n  <button type=\"submit\">Kirim</button>\n</form>"
  },
  {
    "lang": "html",
    "syntax": "<h1> - <h6>",
    "desc": "Judul hierarki halaman dari tingkat paling penting (h1) sampai terkecil (h6).",
    "sample": "<h1>Heading 1</h1>\n<h3>Heading 3</h3>"
  },
  {
    "lang": "html",
    "syntax": "<iframe>",
    "desc": "Menampilkan dokumen HTML terisolasi di dalam halaman saat ini.",
    "sample": "<iframe width=\"100%\" height=\"90\" srcdoc=\"<p>Konten di dalam iframe</p>\"></iframe>"
  },
  {
    "lang": "html",
    "syntax": "<img>",
    "desc": "Menampilkan gambar dengan atribut wajib src dan alt.",
    "sample": "<img src=\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='50'><rect width='140' height='50' fill='%232ea043'/><text x='25' y='30' fill='white'>SVG IMG</text></svg>\" alt=\"Contoh gambar\">"
  },
  {
    "lang": "html",
    "syntax": "<input>",
    "desc": "Kolom masukan data (text, number, email, password, checkbox, radio).",
    "sample": "<input type=\"email\" placeholder=\"nama@domain.com\">"
  },
  {
    "lang": "html",
    "syntax": "<label>",
    "desc": "Keterangan teks yang terhubung ke input melalui atribut for.",
    "sample": "<label for=\"kode\">Kode:</label>\n<input id=\"kode\" type=\"text\">"
  },
  {
    "lang": "html",
    "syntax": "<main>",
    "desc": "Menandai area konten utama dokumen HTML5.",
    "sample": "<main>\n  <h2>Konten Utama</h2>\n  <p>Bagian inti halaman.</p>\n</main>"
  },
  {
    "lang": "html",
    "syntax": "<nav>",
    "desc": "Membungkus kumpulan tautan navigasi utama website.",
    "sample": "<nav>\n  <a href=\"#\">Home</a> | <a href=\"#\">About</a>\n</nav>"
  },
  {
    "lang": "html",
    "syntax": "<select> & <option>",
    "desc": "Membuat daftar pilihan dropdown.",
    "sample": "<select>\n  <option>Pilihan 1</option>\n  <option>Pilihan 2</option>\n</select>"
  },
  {
    "lang": "html",
    "syntax": "<svg>",
    "desc": "Menggambar grafik vektor langsung menggunakan tag XML.",
    "sample": "<svg width=\"120\" height=\"60\">\n  <circle cx=\"30\" cy=\"30\" r=\"22\" fill=\"#cf222e\"></circle>\n</svg>"
  },
  {
    "lang": "html",
    "syntax": "<table>",
    "desc": "Menampilkan data dalam baris (<tr>) dan kolom (<th>, <td>).",
    "sample": "<table border=\"1\" cellpadding=\"6\">\n  <tr><th>Nama</th><th>Nilai</th></tr>\n  <tr><td>Rey</td><td>95</td></tr>\n</table>"
  },
  {
    "lang": "html",
    "syntax": "<ul> & <ol>",
    "desc": "Daftar tidak berurutan (bullet) dan daftar berurutan (nomor).",
    "sample": "<ul><li>Item A</li><li>Item B</li></ul>"
  },
  {
    "lang": "css",
    "syntax": "align-items",
    "desc": "Mengatur perataan vertikal item di dalam container Flexbox atau Grid.",
    "sample": "<div style=\"display:flex; align-items:center; height:80px; border:1px solid #333;\">\n  <span>Tengah Vertikal</span>\n</div>"
  },
  {
    "lang": "css",
    "syntax": "animation & @keyframes",
    "desc": "Menjalankan animasi bertahap secara otomatis.",
    "sample": "<style>\n@keyframes slide { from { transform: translateX(0); } to { transform: translateX(40px); } }\n.box { width:50px; height:50px; background:#0969da; animation: slide 1s infinite alternate; }\n</style>\n<div class=\"box\"></div>"
  },
  {
    "lang": "css",
    "syntax": "background-color",
    "desc": "Mengatur warna latar belakang suatu elemen.",
    "sample": "<div style=\"background-color:#ddf4ff; padding:12px;\">Latar Biru Muda</div>"
  },
  {
    "lang": "css",
    "syntax": "border-radius",
    "desc": "Membulatkan sudut kotak elemen (999px untuk bentuk pil/lingkaran).",
    "sample": "<button style=\"border-radius:999px; padding:8px 16px;\">Tombol Bulat</button>"
  },
  {
    "lang": "css",
    "syntax": "box-sizing: border-box",
    "desc": "Memasukkan padding dan border ke dalam perhitungan width/height.",
    "sample": "<div style=\"box-sizing:border-box; width:200px; padding:20px; border:4px solid #333;\">Lebar pas 200px</div>"
  },
  {
    "lang": "css",
    "syntax": "display: flex",
    "desc": "Mengaktifkan tata letak fleksibel satu dimensi.",
    "sample": "<div style=\"display:flex; gap:10px;\">\n  <div style=\"background:#eee;padding:8px;\">1</div>\n  <div style=\"background:#eee;padding:8px;\">2</div>\n</div>"
  },
  {
    "lang": "css",
    "syntax": "display: grid",
    "desc": "Mengaktifkan tata letak kolom dan baris dua dimensi.",
    "sample": "<div style=\"display:grid; grid-template-columns:1fr 1fr; gap:8px;\">\n  <div style=\"background:#eee;padding:8px;\">Kolom A</div>\n  <div style=\"background:#eee;padding:8px;\">Kolom B</div>\n</div>"
  },
  {
    "lang": "css",
    "syntax": "gap",
    "desc": "Mengatur jarak antar elemen anak pada Flexbox maupun CSS Grid.",
    "sample": "<div style=\"display:flex; gap:24px;\"><span>Kiri</span><span>Kanan</span></div>"
  },
  {
    "lang": "css",
    "syntax": "justify-content",
    "desc": "Mengatur distribusi ruang horizontal item dalam Flexbox.",
    "sample": "<div style=\"display:flex; justify-content:space-between; border:1px solid #333; padding:8px;\">\n  <span>Kiri</span><span>Kanan</span>\n</div>"
  },
  {
    "lang": "css",
    "syntax": "margin & padding",
    "desc": "margin memberi jarak luar elemen; padding memberi jarak dalam elemen.",
    "sample": "<div style=\"margin:16px; padding:16px; border:1px solid #0969da;\">Margin & Padding</div>"
  },
  {
    "lang": "css",
    "syntax": "@media (max-width)",
    "desc": "Menerapkan aturan CSS responsif sesuai ukuran layar.",
    "sample": "<style>\n.t { background:#dafbe1; padding:10px; }\n@media (max-width:450px) { .t { background:#ffebe9; } }\n</style>\n<div class=\"t\">Resize panel untuk uji media query</div>"
  },
  {
    "lang": "css",
    "syntax": "position",
    "desc": "Mengatur mode koordinat elemen (static, relative, absolute, fixed, sticky).",
    "sample": "<div style=\"position:relative; height:60px; border:1px solid #333;\">\n  <span style=\"position:absolute; right:8px; bottom:8px;\">Pojok Kanan Bawah</span>\n</div>"
  },
  {
    "lang": "css",
    "syntax": "transition",
    "desc": "Menghaluskan perubahan properti CSS saat terjadi perubahan state.",
    "sample": "<style>\n.b { background:#2ea043; color:#fff; padding:8px 14px; border:none; transition:0.2s; }\n.b:hover { background:#0969da; }\n</style>\n<button class=\"b\">Hover Saya</button>"
  },
  {
    "lang": "css",
    "syntax": ":root & var()",
    "desc": "Mendefinisikan dan memanggil CSS Custom Properties (variabel warna/ukuran).",
    "sample": "<style>\n:root { --accent: #8250df; }\np { color: var(--accent); font-weight: bold; }\n</style>\n<p>Teks memakai CSS Variable</p>"
  },
  {
    "lang": "js",
    "syntax": "addEventListener()",
    "desc": "Mendaftarkan fungsi pendengar aksi user (click, input, submit, keydown).",
    "sample": "<button id=\"b\">Klik</button>\n<script>\n  document.getElementById('b').addEventListener('click', () => console.log('Clicked!'));\n</script>"
  },
  {
    "lang": "js",
    "syntax": "Array.prototype.filter()",
    "desc": "Membuat array baru berisi elemen yang lolos pengujian kondisi.",
    "sample": "<script>\n  const nums = [10, 25, 40, 5];\n  console.log(nums.filter(n => n > 15));\n</script>"
  },
  {
    "lang": "js",
    "syntax": "Array.prototype.find()",
    "desc": "Mengembalikan elemen pertama dalam array yang memenuhi kondisi.",
    "sample": "<script>\n  const users = [{id:1, name:'Ani'}, {id:2, name:'Rey'}];\n  console.log(users.find(u => u.id === 2));\n</script>"
  },
  {
    "lang": "js",
    "syntax": "Array.prototype.map()",
    "desc": "Mengubah setiap elemen array menjadi array baru dengan panjang sama.",
    "sample": "<script>\n  const prices = [1000, 2000];\n  console.log(prices.map(p => p * 2));\n</script>"
  },
  {
    "lang": "js",
    "syntax": "async / await",
    "desc": "Menangani proses asynchronous berbasis Promise secara berurutan.",
    "sample": "<script>\n  async function run() {\n    const msg = await Promise.resolve('Selesai async!');\n    console.log(msg);\n  }\n  run();\n</script>"
  },
  {
    "lang": "js",
    "syntax": "const & let",
    "desc": "Deklarasi variabel modern (const untuk nilai tetap, let untuk nilai berubah).",
    "sample": "<script>\n  const app = 'KodeDasar';\n  let count = 1;\n  count += 1;\n  console.log(app, count);\n</script>"
  },
  {
    "lang": "js",
    "syntax": "document.createElement()",
    "desc": "Membuat elemen HTML baru lewat JavaScript untuk disisipkan ke DOM.",
    "sample": "<div id=\"root\"></div>\n<script>\n  const p = document.createElement('p');\n  p.textContent = 'Elemen baru dari JS';\n  document.getElementById('root').appendChild(p);\n</script>"
  },
  {
    "lang": "js",
    "syntax": "document.querySelector()",
    "desc": "Memilih elemen pertama yang cocok dengan selector CSS.",
    "sample": "<p class=\"msg\">Halo</p>\n<script>\n  document.querySelector('.msg').style.color = 'green';\n</script>"
  },
  {
    "lang": "js",
    "syntax": "element.classList",
    "desc": "Menambah (add), menghapus (remove), atau membalik (toggle) class CSS.",
    "sample": "<div id=\"box\">Box</div>\n<script>\n  const box = document.getElementById('box');\n  box.classList.add('active');\n  console.log(box.className);\n</script>"
  },
  {
    "lang": "js",
    "syntax": "JSON.stringify() & JSON.parse()",
    "desc": "Mengubah objek JS ke string JSON dan sebaliknya.",
    "sample": "<script>\n  const str = JSON.stringify({ ok: true });\n  console.log(str, JSON.parse(str));\n</script>"
  },
  {
    "lang": "js",
    "syntax": "localStorage",
    "desc": "Menyimpan data key-value secara permanen di browser secara offline.",
    "sample": "<script>\n  localStorage.setItem('test_key', '123');\n  console.log('Value:', localStorage.getItem('test_key'));\n</script>"
  },
  {
    "lang": "js",
    "syntax": "try { ... } catch (err)",
    "desc": "Menangkap runtime error agar script tidak berhenti mendadak.",
    "sample": "<script>\n  try {\n    throw new Error('Contoh error terkendali');\n  } catch (e) {\n    console.log('Tertangkap:', e.message);\n  }\n</script>"
  }
];
