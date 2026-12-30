# 🔐 Safe Combination Lock (Simulasi Saklar Brankas Kode Rahasia)

Aplikasi simulasi brankas sandi (*Safe Combination Lock*) berbasis JavaScript murni untuk memutar 3 dial angka, mencocokkan kombinasi rahasia, serta menguji ketepatan logika perbandingan array dan aritmatika modular.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Modular Arithmetic (Number Wrapping 0–9):**
   Menerapkan operasi modulus matematis (`(val + direction + 10) % 10`) untuk memastikan angka dial berputar melingkar kembali ke `0` setelah `9` atau sebaliknya.
2. **Array Comparison (`.every()`):**
   Membandingkan kesamaan elemen demi elemen antara array nilai dial saat ini dengan array kombinasi rahasia secara efisien.
3. **State Management & DOM Binding:**
   Mengelola status brankas (terkunci vs terbuka) serta memperbarui tampilan antarmuka visual secara reaktif.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Status brankas, 3 dial angka putar, & tombol aksi buka/reset
├── style.css        # Desain Neobrutalism ungu-pop, layar dial monospaced, & bayangan keras
└── script.js        # Logika putar dial modular, verifikasi array, & pengacakan kode
