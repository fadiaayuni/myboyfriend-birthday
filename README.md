# 🎉 Website Ulang Tahun Kreatif

Website ulang tahun interaktif dengan 9 halaman yang penuh dengan animasi dan fitur kreatif untuk pacar tersayang.

## 📁 Struktur File

```
birthday-website/
├── index.html          # File HTML utama
├── styles.css          # File CSS untuk styling
├── script.js           # File JavaScript untuk interaksi
├── README.md           # Dokumentasi ini
└── images/             # Folder untuk foto-foto (buat sendiri)
    ├── profile-photo.jpg
    ├── notebook-photo.jpg
    ├── content-photo.jpg
    ├── final-photo.jpg
    ├── polaroid1.jpg sampai polaroid8.jpg
    ├── gallery1.jpg sampai gallery6.jpg
    └── birthday-music.mp3 (opsional)
```

## 🎨 Fitur Website

### Halaman 1 - Kartu Nama
- Kartu dengan foto profil yang beranimasi
- Tulisan "HAPPY BIRTHDAY!" dengan font Brush Script MT
- Sticker-sticker yang muncul saat scroll
- Teks berjalan di bagian bawah

### Halaman 2 - Amplop
- Amplop lucu dengan warna navy aesthetic
- Ketika diklik, kartu ucapan muncul
- Animasi smooth untuk membuka/menutup kartu

### Halaman 3 - Kotak Hadiah 3D
- Kotak hadiah putih dengan pita pink yang elegan
- Efek 3D dengan transformasi CSS
- Ketika diklik, muncul bubble chat dengan pesan-pesan romantis
- Animasi smooth untuk membuka/menutup bubble chat

### Halaman 4 - Botol dengan Pesan
- Botol dengan kertas gulung
- Ketika diklik, pesan muncul dalam bentuk bubble chat
- Animasi bertahap untuk setiap pesan

### Halaman 5 - Tulisan Elegan
- Tulisan "YOU ARE THE BEST THING THAT'S EVER BEEN MINE"
- Font elegan dengan animasi fade-in

### Halaman 6 - Kotak Foto
- Kotak hadiah yang bisa diklik
- Menampilkan 8 foto polaroid kecil
- Grid layout yang responsif

### Halaman 7 - Teks dan Foto
- Teks dengan dekorasi dan animasi
- Foto dengan efek hover
- Background dengan elemen dekoratif

### Halaman 8 - Galeri Polaroid
- Foto polaroid berjajar estetik
- Efek hover dan rotasi
- Layout yang responsif

### Halaman 9 - Enjoy Your Birthday
- Tulisan "Enjoy Your Birthday" dengan animasi bounce
- Foto polaroid di bawahnya
- Efek confetti saat muncul

## 🚀 Cara Menggunakan

1. **Siapkan Foto-foto**
   - Ganti semua file foto dengan foto-foto Anda sendiri
   - Pastikan ukuran foto sesuai (lihat CSS untuk detail ukuran)
   - Format yang didukung: JPG, PNG, WebP

2. **Tambahkan Musik (Opsional)**
   - Tambahkan file `birthday-music.mp3` untuk background music
   - Atau hapus bagian audio di HTML jika tidak ingin musik

3. **Buka Website**
   - Buka file `index.html` di browser
   - Website akan otomatis menampilkan loading screen
   - Scroll untuk melihat semua halaman

## 🎯 Interaksi

- **Scroll**: Navigasi antar halaman
- **Klik Amplop**: Membuka kartu ucapan
- **Klik Botol**: Membuka pesan-pesan
- **Klik Kotak**: Menampilkan foto-foto
- **Tombol Musik**: Play/pause background music
- **Touch Gesture**: Swipe untuk navigasi di mobile

## 📱 Responsive Design

Website sudah dioptimalkan untuk:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Customization

### Mengubah Warna
Edit file `styles.css`:
```css
body {
    background-color: #A6C8FF; /* Background utama */
}

.card-title {
    color: #2C3E50; /* Warna tulisan utama */
}
```

### Mengubah Font
Ganti import font di `styles.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Dancing+Script:wght@400;700&family=Poppins:wght@300;400;600&display=swap');
```

### Mengubah Animasi
Edit timing dan easing di `script.js`:
```javascript
// Contoh mengubah durasi animasi
setTimeout(() => {
    sticker.classList.add('visible');
}, index * 200); // Ubah 200 untuk kecepatan berbeda
```

## 🔧 Troubleshooting

### CSS Tidak Terdeteksi
1. Pastikan file `styles.css` ada di folder yang sama dengan `index.html`
2. Periksa path di tag `<link>` di HTML
3. Buka Developer Tools (F12) untuk melihat error

### JavaScript Tidak Berfungsi
1. Pastikan file `script.js` ada di folder yang sama
2. Periksa console browser untuk error
3. Pastikan semua foto sudah ada (atau ganti dengan placeholder)

### Foto Tidak Muncul
1. Pastikan nama file foto sesuai dengan yang ada di HTML
2. Periksa path file foto
3. Gunakan foto dengan ukuran yang sesuai

## 📝 Tips

1. **Optimasi Foto**: Kompres foto untuk loading yang lebih cepat
2. **Backup**: Simpan backup sebelum melakukan perubahan besar
3. **Testing**: Test di berbagai browser dan device
4. **Performance**: Website sudah dioptimalkan untuk performa yang baik

## 🎊 Selamat Menikmati!

Website ini dibuat dengan penuh cinta dan kreativitas. Semoga website ini bisa membuat hari ulang tahun pacar Anda menjadi lebih spesial! 💕 