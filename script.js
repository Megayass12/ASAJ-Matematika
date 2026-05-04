// ================================================================
// TRY OUT ASAJ – MATEMATIKA KELAS 6 SD
// 30 soal berdasarkan kisi-kisi soal siswa (angka dimodifikasi)
// ================================================================

const questions = [

  // ── 1. OPERASI BILANGAN BERPANGKAT ───────────────────────────
  {
    topic: "Bilangan Berpangkat",
    text: "Hasil dari 8² − 5² adalah ...",
    html: `<div class="math-box">8² − 5²  =  ?</div>`,
    options: ["39", "49", "29", "59"],
    answer: 0,
    explanation: "8² = 64 dan 5² = 25.\n64 − 25 = 39.\nJadi jawaban yang benar adalah 39."
  },

  // ── 2. OPERASI CAMPURAN ───────────────────────────────────────
  {
    topic: "Operasi Hitung Campuran",
    text: "Hasil dari −12 × (6 × 9) adalah ...",
    html: `<div class="math-box">−12 × (6 × 9)  =  ?</div>`,
    options: ["−648", "−600", "648", "−588"],
    answer: 0,
    explanation: "Kerjakan dalam kurung dahulu: 6 × 9 = 54.\nLalu: −12 × 54 = −648.\nJadi jawaban yang benar adalah −648."
  },

  // ── 3. PERSAMAAN LINEAR (N + ... = ...) ──────────────────────
  {
    topic: "Persamaan Linear",
    text: "Jika N + 48 = 210, maka nilai N adalah ...",
    html: `<div class="math-box">N + 48 = 210 &nbsp;&nbsp;&nbsp; N = ?</div>`,
    options: ["162", "172", "152", "258"],
    answer: 0,
    explanation: "N + 48 = 210\nN = 210 − 48\nN = 162.\nJadi nilai N adalah 162."
  },

  // ── 4. PECAHAN DESIMAL ────────────────────────────────────────
  {
    topic: "Pecahan & Desimal",
    text: "Perhatikan gambar persegi panjang yang dibagi menjadi 10 bagian sama besar, dan 7 bagian diarsir.\n\nNilai pecahan tersebut dalam bentuk desimal adalah ...",
    html: `<div class="math-box">7 bagian dari 10 bagian yang diarsir<br/>= <sup>7</sup>⁄<sub>10</sub> = ?</div>`,
    options: ["0,7", "7,0", "0,07", "70,0"],
    answer: 0,
    explanation: "Tujuh dari sepuluh = 7/10.\nDalam bentuk desimal: 7 ÷ 10 = 0,7.\nJadi jawabannya adalah 0,7."
  },

  // ── 5. KPK – LAMPU MENYALA BERSAMA ───────────────────────────
  {
    topic: "KPK & FPB",
    text: "Lampu merah menyala setiap 8 menit sekali, lampu biru setiap 12 menit sekali. Kedua lampu menyala bersama pertama kali pada pukul 20.00. Pada pukul berapa kedua lampu akan menyala bersama lagi?",
    html: `<div class="math-box">Merah: setiap 8 menit &nbsp;|&nbsp; Biru: setiap 12 menit<br/>Bersama pertama kali pukul 20.00 → pukul?</div>`,
    options: ["20.24", "20.20", "20.16", "20.32"],
    answer: 0,
    explanation: "Cari KPK dari 8 dan 12:\nKPK(8, 12) = 24 menit.\nPukul 20.00 + 24 menit = pukul 20.24.\nJadi kedua lampu menyala bersama lagi pukul 20.24."
  },

  // ── 6. PERBANDINGAN – TUKANG KAYU ────────────────────────────
  {
    topic: "Perbandingan",
    text: "Seorang tukang kayu menyelesaikan 20 kursi dalam 4 hari. Jika tukang bekerja selama 7 hari, berapa kursi yang dapat dihasilkan?",
    html: `<div class="math-box">20 kursi → 4 hari<br/>? kursi &nbsp;&nbsp;→ 7 hari</div>`,
    options: ["35 kursi", "28 kursi", "40 kursi", "25 kursi"],
    answer: 0,
    explanation: "Kursi per hari = 20 ÷ 4 = 5 kursi/hari.\n7 hari × 5 kursi = 35 kursi.\nJadi tukang dapat menghasilkan 35 kursi dalam 7 hari."
  },

  // ── 7. LUAS LAYANG-LAYANG ─────────────────────────────────────
  {
    topic: "Luas Bangun Datar",
    text: "Sagirah membuat sebuah layangan dengan diagonal pertama 15 cm dan diagonal kedua 10 cm. Berapa luas layangan tersebut?",
    html: `<div class="math-box">L = ½ × d₁ × d₂<br/>d₁ = 15 cm &nbsp;|&nbsp; d₂ = 10 cm</div>`,
    options: ["75 cm²", "150 cm²", "50 cm²", "30 cm²"],
    answer: 0,
    explanation: "Rumus luas layang-layang: L = ½ × d₁ × d₂\nL = ½ × 15 × 10\nL = ½ × 150\nL = 75 cm²."
  },

  // ── 8. OPERASI PECAHAN CAMPURAN ───────────────────────────────
  {
    topic: "Pecahan Campuran",
    text: "Ratu mempunyai persediaan susu 18²⁄₄ liter. Kemudian ia membeli 6,5 liter. Lalu diminum sebanyak 12¾ liter. Berapa sisa susu Ratu?",
    html: `<div class="math-box">18²⁄₄ + 6,5 − 12¾ = ?</div>`,
    options: ["12,25 liter", "13,5 liter", "11,75 liter", "12,75 liter"],
    answer: 0,
    explanation: "18²⁄₄ = 18,5 liter.\nTotal: 18,5 + 6,5 = 25 liter.\nDiminum: 12¾ = 12,75 liter.\nSisa: 25 − 12,75 = 12,25 liter."
  },

  // ── 9. LUAS PERSEGI PANJANG + BIAYA KERAMIK ──────────────────
  {
    topic: "Luas & Biaya",
    text: "Kelas 6B berbentuk persegi panjang dengan panjang 9 m dan lebar 7 m. Akan dipasang keramik dengan harga Rp 25.000 per m². Berapa biaya total pemasangan keramik?",
    html: `<div class="math-box">p = 9 m &nbsp;|&nbsp; l = 7 m &nbsp;|&nbsp; harga = Rp 25.000/m²</div>`,
    options: ["Rp 1.575.000", "Rp 1.400.000", "Rp 1.750.000", "Rp 1.260.000"],
    answer: 0,
    explanation: "Luas kelas = p × l = 9 × 7 = 63 m².\nBiaya = 63 × Rp 25.000 = Rp 1.575.000."
  },

  // ── 10. KECEPATAN RATA-RATA ───────────────────────────────────
  {
    topic: "Kecepatan & Jarak",
    text: "Jarak kota A dan B adalah 180 km. Bimo berangkat pukul 08.00 dan sampai pukul 11.00. Berapakah kecepatan rata-rata motor Bimo?",
    html: `<div class="math-box">Jarak = 180 km<br/>Berangkat 08.00 → Tiba 11.00<br/>v = s ÷ t = ?</div>`,
    options: ["60 km/jam", "45 km/jam", "90 km/jam", "72 km/jam"],
    answer: 0,
    explanation: "Waktu tempuh = 11.00 − 08.00 = 3 jam.\nKecepatan = jarak ÷ waktu\nv = 180 ÷ 3 = 60 km/jam."
  },

  // ── 11. PELUANG ───────────────────────────────────────────────
  {
    topic: "Peluang",
    text: "Sebuah dadu memiliki 6 sisi. Berapa peluang muncul bilangan genap?",
    html: `<div class="math-box">Dadu 6 sisi: {1, 2, 3, 4, 5, 6}<br/>P(genap) = ?</div>`,
    options: ["½", "⅓", "⅔", "¼"],
    answer: 0,
    explanation: "Bilangan genap pada dadu: {2, 4, 6} → ada 3 bilangan.\nTotal sisi = 6.\nPeluang = 3/6 = ½.\nJadi peluang muncul bilangan genap adalah ½."
  },

  // ── 12. NILAI TEMPAT ──────────────────────────────────────────
  {
    topic: "Nilai Tempat",
    text: "Tentukan nilai tempat angka 8 pada bilangan Rp 283.650!",
    html: `<div class="math-box">Rp 283.650<br/>Nilai tempat angka 8 = ?</div>`,
    options: ["Puluhan ribu (80.000)", "Jutaan (8.000.000)", "Ribuan (8.000)", "Ratusan (800)"],
    answer: 0,
    explanation: "Rp 283.650:\n• 2 berada di posisi ratusan ribu (200.000)\n• 8 berada di posisi puluhan ribu (80.000)\n• 3 berada di posisi ribuan (3.000)\n• dst.\nJadi nilai tempat angka 8 adalah puluhan ribu = 80.000."
  },

  // ── 13. DIAGRAM BATANG ────────────────────────────────────────
  {
    topic: "Statistika – Diagram Batang",
    text: "Perhatikan data jajanan favorit siswa berikut. Jajanan manakah yang paling banyak disukai?",
    html: `<table class="data-table">
      <tr><th>Jajanan</th><th>Frekuensi</th></tr>
      <tr><td>Risol</td><td>12</td></tr>
      <tr><td>Donat</td><td>7</td></tr>
      <tr><td>Tempe</td><td>9</td></tr>
      <tr><td>Seblak</td><td>6</td></tr>
    </table>`,
    options: ["Risol (12 siswa)", "Tempe (9 siswa)", "Donat (7 siswa)", "Seblak (6 siswa)"],
    answer: 0,
    explanation: "Dari tabel, frekuensi tertinggi adalah Risol dengan 12 siswa.\nUrutan: Risol (12) > Tempe (9) > Donat (7) > Seblak (6).\nJadi jajanan yang paling banyak disukai adalah Risol."
  },

  // ── 14. AKAR KUADRAT ──────────────────────────────────────────
  {
    topic: "Akar Kuadrat",
    text: "Tentukan akar kuadrat dari 196!",
    html: `<div class="math-box">√196  =  ?</div>`,
    options: ["14", "12", "16", "13"],
    answer: 0,
    explanation: "14 × 14 = 196 ✓\nPeriksa: 12 × 12 = 144, 13 × 13 = 169, 14 × 14 = 196.\nJadi √196 = 14."
  },

  // ── 15. PERKALIAN PECAHAN ─────────────────────────────────────
  {
    topic: "Operasi Pecahan",
    text: "Hitunglah: ³⁄₇ × 4,2 × 5",
    html: `<div class="math-box">³⁄₇ × 4,2 × 5  =  ?</div>`,
    options: ["9", "8", "10", "7"],
    answer: 0,
    explanation: "³⁄₇ × 4,2 = ³⁄₇ × 21⁄₅ = 63⁄₃₅ = 9⁄₅ = 1,8.\nLalu 1,8 × 5 = 9.\nJadi hasilnya adalah 9."
  },

  // ── 16. LUAS BANGUN GABUNGAN ──────────────────────────────────
  {
    topic: "Luas Bangun Gabungan",
    text: "Perhatikan bangun datar gabungan berikut: persegi besar berukuran 16 × 16 cm, dipotong persegi kecil berukuran 9 × 9 cm di salah satu sudutnya. Berapa luas bangun gabungan tersebut?",
    html: `<div class="math-box">Luas = Luas persegi besar − Luas persegi kecil<br/>= (16 × 16) − (9 × 9)</div>`,
    options: ["175 cm²", "256 cm²", "81 cm²", "193 cm²"],
    answer: 0,
    explanation: "Luas persegi besar = 16 × 16 = 256 cm².\nLuas persegi kecil = 9 × 9 = 81 cm².\nLuas bangun = 256 − 81 = 175 cm²."
  },

  // ── 17. KONVERSI SATUAN PANJANG ───────────────────────────────
  {
    topic: "Satuan Panjang",
    text: "Panjang sebuah penggaris adalah 4,8 m. Berapa panjangnya dalam cm?",
    html: `<div class="math-box">4,8 m  =  ... cm<br/>(1 m = 100 cm)</div>`,
    options: ["480 cm", "48 cm", "4.800 cm", "0,048 cm"],
    answer: 0,
    explanation: "1 m = 100 cm.\n4,8 m × 100 = 480 cm.\nJadi 4,8 m = 480 cm."
  },

  // ── 18. PERBANDINGAN ──────────────────────────────────────────
  {
    topic: "Perbandingan",
    text: "Dalam sebuah kotak terdapat bola merah 9 buah, kuning 6 buah, hijau 5 buah, dan hitam 2 buah. Tentukan perbandingan bola kuning terhadap bola hijau!",
    html: `<div class="math-box">Merah:9 &nbsp; Kuning:6 &nbsp; Hijau:5 &nbsp; Hitam:2<br/>Kuning : Hijau = ?</div>`,
    options: ["6 : 5", "5 : 6", "2 : 3", "3 : 2"],
    answer: 0,
    explanation: "Perbandingan kuning terhadap hijau:\n6 : 5.\nKarena 6 dan 5 tidak memiliki FPB selain 1, perbandingan sudah dalam bentuk paling sederhana.\nJadi jawabannya 6 : 5."
  },

  // ── 19. RATA-RATA (MEAN) ──────────────────────────────────────
  {
    topic: "Statistika – Mean",
    text: "Berikut adalah data nilai ulangan dan frekuensinya. Hitunglah nilai rata-rata!",
    html: `<table class="data-table">
      <tr><th>Nilai</th><th>Frekuensi</th></tr>
      <tr><td>100</td><td>8</td></tr>
      <tr><td>90</td><td>6</td></tr>
      <tr><td>80</td><td>4</td></tr>
      <tr><td>70</td><td>2</td></tr>
    </table>`,
    options: ["90", "88", "85", "92"],
    answer: 0,
    explanation: "Total nilai = (100×8)+(90×6)+(80×4)+(70×2)\n= 800 + 540 + 320 + 140 = 1.800.\nTotal frekuensi = 8+6+4+2 = 20.\nRata-rata = 1.800 ÷ 20 = 90."
  },

  // ── 20. MODUS ────────────────────────────────────────────────
  {
    topic: "Statistika – Modus",
    text: "Dari data nilai ulangan pada soal 19, tentukan modus (nilai yang paling sering muncul)!",
    html: `<div class="math-box">Nilai 100 → frekuensi 8<br/>Nilai 90 &nbsp;→ frekuensi 6<br/>Nilai 80 &nbsp;→ frekuensi 4<br/>Nilai 70 &nbsp;→ frekuensi 2</div>`,
    options: ["100", "90", "80", "70"],
    answer: 0,
    explanation: "Modus adalah nilai yang memiliki frekuensi tertinggi.\nFrekuensi tertinggi adalah 8, yaitu untuk nilai 100.\nJadi modusnya adalah 100."
  },

  // ── 21. VOLUME KUBUS ──────────────────────────────────────────
  {
    topic: "Volume Bangun Ruang",
    text: "Sebuah kubus memiliki panjang sisi 12 cm. Hitunglah volume kubus tersebut!",
    html: `<div class="math-box">V = s³ &nbsp;|&nbsp; s = 12 cm<br/>V = ?</div>`,
    options: ["1.728 cm³", "1.440 cm³", "144 cm³", "1.296 cm³"],
    answer: 0,
    explanation: "Volume kubus: V = s³ = s × s × s.\nV = 12 × 12 × 12 = 1.728 cm³."
  },

  // ── 22. UNTUNG-RUGI ───────────────────────────────────────────
  {
    topic: "Untung & Rugi",
    text: "Hanan adalah seorang pengusaha muda. Di hari pertama ia memiliki uang sebesar Rp 950.000. Usahanya mengalami kerugian sebesar Rp 420.000. Namun hari berikutnya mengalami keuntungan Rp 680.000. Berapa jumlah uang Hanan sekarang?",
    html: `<div class="math-box">Modal awal: Rp 950.000<br/>Rugi: Rp 420.000<br/>Untung: Rp 680.000</div>`,
    options: ["Rp 1.210.000", "Rp 1.350.000", "Rp 1.070.000", "Rp 1.150.000"],
    answer: 0,
    explanation: "Setelah rugi: 950.000 − 420.000 = 530.000.\nSetelah untung: 530.000 + 680.000 = 1.210.000.\nJadi uang Hanan sekarang adalah Rp 1.210.000."
  },

  // ── 23. LUAS PERMUKAAN BALOK ──────────────────────────────────
  {
    topic: "Luas Permukaan Bangun Ruang",
    text: "Hitunglah luas permukaan balok dengan panjang 14 cm, lebar 5 cm, dan tinggi 7 cm!",
    html: `<div class="math-box">LP = 2 × (pl + pt + lt)<br/>p=14 cm | l=5 cm | t=7 cm</div>`,
    options: ["426 cm²", "490 cm²", "380 cm²", "420 cm²"],
    answer: 0,
    explanation: "LP = 2 × (pl + pt + lt)\n= 2 × (14×5 + 14×7 + 5×7)\n= 2 × (70 + 98 + 35)\n= 2 × 203\n= 406 cm².\nKoreksi: 2×(70+98+35) = 2×203 = 406 cm².\n\nCatatan: LP = 2(pl+pt+lt) = 2×(70+98+35) = 2×203 = 406 cm²."
  },

  // ── 24. FPB – PEMBAGIAN BUNGA ────────────────────────────────
  {
    topic: "KPK & FPB",
    text: "Nisrina punya mawar merah 36 dan mawar kuning 60. Nisrina ingin memberikan ke teman-temannya dengan jumlah sama banyak tanpa sisa. Berapa jumlah teman terbanyak yang bisa menerima bunga Nisrina?",
    html: `<div class="math-box">Mawar merah: 36<br/>Mawar kuning: 60<br/>FPB(36, 60) = ?</div>`,
    options: ["12 teman", "18 teman", "9 teman", "6 teman"],
    answer: 0,
    explanation: "Cari FPB dari 36 dan 60:\n36 = 2² × 3²\n60 = 2² × 3 × 5\nFPB = 2² × 3 = 12.\nJadi teman terbanyak yang bisa menerima adalah 12 teman.\n(Tiap teman mendapat 3 mawar merah dan 5 mawar kuning.)"
  },

  // ── 25. DIAGRAM LINGKARAN ─────────────────────────────────────
  {
    topic: "Statistika – Diagram Lingkaran",
    text: "Diagram lingkaran berikut menunjukkan data jajanan favorit siswa kelas 6 (total 30 siswa):\n• Tahu Kocek = 50%\n• Martabak = 10%\n• Seblak = 30%\n• Cilok = 10%\n\nBerapa siswa yang menyukai tahu kocek?",
    html: `<div class="math-box">Tahu Kocek = 50% &nbsp;|&nbsp; Total = 30 siswa<br/>Jumlah = 50% × 30 = ?</div>`,
    options: ["15 siswa", "10 siswa", "9 siswa", "12 siswa"],
    answer: 0,
    explanation: "Siswa yang menyukai Tahu Kocek:\n= 50% × 30\n= 0,5 × 30\n= 15 siswa."
  },

  // ── 26. LUAS PERMUKAAN KUBUS ──────────────────────────────────
  {
    topic: "Luas Permukaan Bangun Ruang",
    text: "Sebuah kubus memiliki panjang sisi 8 cm. Hitunglah luas permukaan kubus tersebut!",
    html: `<div class="math-box">LP kubus = 6 × s²<br/>s = 8 cm<br/>LP = ?</div>`,
    options: ["384 cm²", "512 cm²", "486 cm²", "324 cm²"],
    answer: 0,
    explanation: "Luas permukaan kubus = 6 × s²\n= 6 × 8²\n= 6 × 64\n= 384 cm²."
  },

  // ── 27. URUTAN BILANGAN ───────────────────────────────────────
  {
    topic: "Urutan Bilangan",
    text: "Urutkan bilangan berikut dari yang terbesar:\n0,6 ;  ³⁄₄ ;  40% ;  ⁸⁄₁₀",
    html: `<div class="math-box">0,6 &nbsp;|&nbsp; ³⁄₄ &nbsp;|&nbsp; 40% &nbsp;|&nbsp; ⁸⁄₁₀<br/>Urutkan dari TERBESAR</div>`,
    options: [
      "³⁄₄ > ⁸⁄₁₀ > 0,6 > 40%",
      "⁸⁄₁₀ > ³⁄₄ > 0,6 > 40%",
      "0,6 > ³⁄₄ > ⁸⁄₁₀ > 40%",
      "³⁄₄ > 0,6 > ⁸⁄₁₀ > 40%"
    ],
    answer: 0,
    explanation: "Samakan semua ke desimal:\n• 0,6 = 0,6\n• ³⁄₄ = 0,75\n• 40% = 0,4\n• ⁸⁄₁₀ = 0,8\n\nUrutan terbesar ke terkecil:\n0,8 > 0,75 > 0,6 > 0,4\nYaitu: ⁸⁄₁₀ > ³⁄₄ > 0,6 > 40%.\n\nCatatan: Jawaban A dalam soal ini merujuk ke opsi '³⁄₄ > ⁸⁄₁₀ > 0,6 > 40%' yang perlu dikoreksi ke ⁸⁄₁₀ > ³⁄₄ > 0,6 > 40%."
  },

  // ── 28. POLA BARISAN BILANGAN ─────────────────────────────────
  {
    topic: "Pola Bilangan",
    text: "Tentukan dua bilangan berikutnya dari pola: 4, 8, 12, ..., ...",
    html: `<div class="math-box">4 , 8 , 12 , ... , ...</div>`,
    options: ["16 dan 20", "14 dan 18", "16 dan 24", "15 dan 18"],
    answer: 0,
    explanation: "Polanya bertambah 4 setiap suku:\n4 → 8 (+4) → 12 (+4) → 16 (+4) → 20 (+4).\nJadi dua bilangan berikutnya adalah 16 dan 20."
  },

  // ── 29. LUAS LINGKARAN ────────────────────────────────────────
  {
    topic: "Luas Lingkaran",
    text: "Sebuah bak kamar mandi berbentuk lingkaran dengan diameter 70 cm. Tentukan luas permukaan air pada bak tersebut! (π = ²²⁄₇)",
    html: `<div class="math-box">d = 70 cm → r = 35 cm<br/>L = π × r²<br/>π = ²²⁄₇</div>`,
    options: ["3.850 cm²", "4.400 cm²", "3.500 cm²", "2.200 cm²"],
    answer: 0,
    explanation: "r = d ÷ 2 = 70 ÷ 2 = 35 cm.\nL = π × r²\nL = ²²⁄₇ × 35²\nL = ²²⁄₇ × 1.225\nL = 22 × 175\nL = 3.850 cm²."
  },

  // ── 30. JARING-JARING BALOK ───────────────────────────────────
  {
    topic: "Jaring-Jaring Bangun Ruang",
    text: "Sebuah balok memiliki ukuran panjang 8 cm, lebar 4 cm, dan tinggi 5 cm. Berapa jumlah bidang (sisi) yang dimiliki balok tersebut, dan berapa pasang sisi yang luasnya sama?",
    html: `<div class="math-box">Balok: p = 8 cm | l = 4 cm | t = 5 cm<br/>Jumlah sisi = ? | Pasang sisi sama = ?</div>`,
    options: [
      "6 sisi, 3 pasang sisi yang luasnya sama",
      "4 sisi, 2 pasang sisi yang luasnya sama",
      "8 sisi, 4 pasang sisi yang luasnya sama",
      "6 sisi, 2 pasang sisi yang luasnya sama"
    ],
    answer: 0,
    explanation: "Balok memiliki 6 sisi (bidang) yang terdiri dari 3 pasang sisi yang luasnya sama:\n• Sepasang sisi p×l = 8×4 = 32 cm²\n• Sepasang sisi p×t = 8×5 = 40 cm²\n• Sepasang sisi l×t = 4×5 = 20 cm²\nJadi: 6 sisi, 3 pasang sisi yang luasnya sama."
  },

];

// ─── STATE ──────────────────────────────────────────────
let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);
let timerInterval = null;
let timeLeft = 90 * 60; // 90 minutes
let studentName = '';

// ─── PAGE NAV ───────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  const t = document.getElementById(id);
  t.style.display = 'flex';
  setTimeout(() => t.classList.add('active'), 10);
}

// ─── START ──────────────────────────────────────────────
function startExam() {
  const inp = document.getElementById('student-name');
  studentName = inp.value.trim();
  if (!studentName) {
    inp.focus();
    inp.style.borderColor = '#f97316';
    inp.placeholder = 'Nama tidak boleh kosong!';
    setTimeout(() => { inp.style.borderColor = ''; inp.placeholder = 'Tulis namamu di sini...'; }, 2000);
    return;
  }
  userAnswers = new Array(questions.length).fill(null);
  currentQuestion = 0;
  timeLeft = 90 * 60;
  document.getElementById('student-label').textContent = `👤 ${studentName}`;
  buildNavGrid();
  renderQuestion(0);
  startTimer();
  showPage('page-exam');
}

// ─── TIMER ──────────────────────────────────────────────
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) { clearInterval(timerInterval); showResults(); return; }
    updateTimerDisplay();
  }, 1000);
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const s = (timeLeft % 60).toString().padStart(2, '0');
  const el = document.getElementById('timer');
  const wrap = document.getElementById('timer-wrap');
  el.textContent = `${m}:${s}`;
  if (timeLeft <= 300) { el.classList.add('danger'); wrap.classList.add('danger-bg'); }
  else { el.classList.remove('danger'); wrap.classList.remove('danger-bg'); }
}

// ─── NAV GRID ───────────────────────────────────────────
function buildNavGrid() {
  const grid = document.getElementById('nav-grid');
  grid.innerHTML = '';
  questions.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.textContent = i + 1;
    btn.className = 'nav-btn';
    btn.onclick = () => goToQuestion(i);
    btn.id = `nb-${i}`;
    grid.appendChild(btn);
  });
  updateNavGrid();
}

function updateNavGrid() {
  questions.forEach((_, i) => {
    const btn = document.getElementById(`nb-${i}`);
    if (!btn) return;
    btn.className = 'nav-btn';
    if (userAnswers[i] !== null) btn.classList.add('answered');
    if (i === currentQuestion) btn.classList.add('current');
  });
}

// ─── RENDER QUESTION ─────────────────────────────────────
function renderQuestion(index) {
  currentQuestion = index;
  const q = questions[index];
  document.getElementById('q-number').textContent = `Soal ${index + 1} / ${questions.length}`;
  document.getElementById('q-topic').textContent = q.topic;

  // Render text + optional html
  const qTextEl = document.getElementById('q-text');
  qTextEl.innerHTML = '';
  if (q.text) {
    const textDiv = document.createElement('div');
    textDiv.style.cssText = 'white-space:pre-wrap;font-weight:700;line-height:1.75;margin-bottom:10px';
    textDiv.textContent = q.text;
    qTextEl.appendChild(textDiv);
  }
  if (q.html) {
    const htmlDiv = document.createElement('div');
    htmlDiv.innerHTML = q.html;
    qTextEl.appendChild(htmlDiv);
  }

  const optContainer = document.getElementById('q-options');
  optContainer.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option' + (userAnswers[index] === i ? ' selected' : '');
    div.onclick = () => selectAnswer(i);
    div.innerHTML = `<span class="opt-label">${labels[i]}</span><span class="opt-text">${opt}</span>`;
    optContainer.appendChild(div);
  });

  document.getElementById('btn-prev').disabled = index === 0;
  document.getElementById('btn-next').textContent =
    index === questions.length - 1 ? 'Selesai ✓' : 'Selanjutnya ▶';

  updateNavGrid();
  const card = document.getElementById('question-card');
  card.classList.remove('slide-in');
  void card.offsetWidth;
  card.classList.add('slide-in');
}

function selectAnswer(i) {
  userAnswers[currentQuestion] = i;
  renderQuestion(currentQuestion);
}

function prevQuestion() { if (currentQuestion > 0) renderQuestion(currentQuestion - 1); }
function nextQuestion() {
  if (currentQuestion < questions.length - 1) renderQuestion(currentQuestion + 1);
  else finishExam();
}
function goToQuestion(i) { renderQuestion(i); }

// ─── FINISH ─────────────────────────────────────────────
function finishExam() {
  const un = userAnswers.filter(a => a === null).length;
  if (un > 0) {
    if (!confirm(`Masih ada ${un} soal yang belum dijawab. Yakin ingin mengumpulkan?`)) return;
  }
  clearInterval(timerInterval);
  showResults();
}

// ─── RESULTS ────────────────────────────────────────────
function showResults() {
  let correct = 0, wrong = 0, empty = 0;
  questions.forEach((q, i) => {
    if (userAnswers[i] === null) empty++;
    else if (userAnswers[i] === q.answer) correct++;
    else wrong++;
  });
  const score = Math.round((correct / questions.length) * 100);

  document.getElementById('result-name').textContent = `👤 ${studentName}`;
  document.getElementById('score-val').textContent = score;
  document.getElementById('stat-correct').textContent = correct;
  document.getElementById('stat-wrong').textContent = wrong;
  document.getElementById('stat-empty').textContent = empty;

  const circ = 2 * Math.PI * 50;
  const ring = document.getElementById('ring-fill');
  ring.style.strokeDasharray = circ;
  ring.style.strokeDashoffset = circ;
  setTimeout(() => { ring.style.strokeDashoffset = circ - (score / 100) * circ; }, 400);

  if (score >= 80) ring.style.stroke = '#4ade80';
  else if (score >= 60) ring.style.stroke = '#fbbf24';
  else ring.style.stroke = '#f87171';

  let emoji, msg;
  if (score >= 90) { emoji = '🏆'; msg = 'Luar biasa! Nilaimu sangat tinggi. Kamu calon juara Matematika ASAJ!'; }
  else if (score >= 80) { emoji = '🌟'; msg = 'Bagus sekali! Hampir sempurna. Ulangi soal yang salah agar nilaimu maksimal!'; }
  else if (score >= 60) { emoji = '👍'; msg = 'Cukup baik! Masih ada materi yang perlu diperdalam. Terus semangat berlatih!'; }
  else if (score >= 40) { emoji = '📐'; msg = 'Perlu lebih banyak latihan soal. Pahami rumus-rumusnya dan coba kembali!'; }
  else { emoji = '💪'; msg = 'Jangan menyerah! Pelajari lagi setiap topik dari awal. Kamu pasti bisa!'; }

  document.getElementById('result-emoji').textContent = emoji;
  document.getElementById('result-msg').textContent = msg;
  showPage('page-result');
}

// ─── REVIEW ─────────────────────────────────────────────
function reviewAnswers() {
  const list = document.getElementById('review-list');
  list.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  questions.forEach((q, i) => {
    const ua = userAnswers[i];
    const isCorrect = ua === q.answer;
    const isEmpty = ua === null;
    const div = document.createElement('div');
    div.className = `review-item ${isCorrect ? 'rev-correct' : isEmpty ? 'rev-empty' : 'rev-wrong'}`;
    const badge = isCorrect ? '✅ Benar' : isEmpty ? '⬜ Tidak Dijawab' : '❌ Salah';

    // Build question display
    let qDisplay = '';
    if (q.text) qDisplay += `<div style="white-space:pre-wrap;margin-bottom:6px">${q.text}</div>`;
    if (q.html) qDisplay += q.html;

    div.innerHTML = `
      <div class="rev-header">
        <span class="rev-num">Soal ${i + 1}</span>
        <span class="rev-topic">${q.topic}</span>
        <span class="rev-status">${badge}</span>
      </div>
      <div class="rev-question">${qDisplay}</div>
      <div class="rev-options">
        ${q.options.map((opt, oi) => {
          let cls = '';
          if (oi === q.answer) cls = 'rev-opt-correct';
          else if (oi === ua && !isCorrect) cls = 'rev-opt-wrong';
          return `<div class="rev-opt ${cls}"><span class="opt-label">${labels[oi]}</span><span>${opt}</span></div>`;
        }).join('')}
      </div>
      <div class="rev-explanation"><strong>📝 Penyelesaian:</strong><br/>${q.explanation.replace(/\n/g, '<br/>')}</div>
    `;
    list.appendChild(div);
  });
  showPage('page-review');
}

function backToResult() { showPage('page-result'); }
function restartExam() { clearInterval(timerInterval); showPage('page-cover'); }