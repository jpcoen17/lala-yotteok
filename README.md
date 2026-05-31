# 🍜 Lala Yotteok — Website Resmi

> 100% Korean Flavors in Jogja 🇰🇷 | Happy moments with Lala ᕱ ᕱ

Website resmi Lala Yotteok — Korean street food brand di Yogyakarta yang menyajikan tteokbokki, rabokki, ttangkong ppang, kopi, dan minuman segar.

---

## 🚀 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animasi premium)
- **Lucide React** (icons)
- **Embla Carousel** (carousel testimoni)
- **React Intersection Observer** (scroll reveal)

---

## 📦 Instalasi

### 1. Clone / Extract Project

```bash
# Jika dari zip, extract terlebih dahulu
cd lala-yotteok
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## 🏗️ Build Production

```bash
npm run build
npm start
```

---

## 🌐 Deploy ke Vercel

### Cara 1: Via Vercel CLI

```bash
npm install -g vercel
vercel
```

### Cara 2: Via GitHub + Vercel Dashboard

1. Push project ke GitHub repository
2. Buka [vercel.com](https://vercel.com)
3. Klik **New Project** → Import dari GitHub
4. Pilih repo ini → **Deploy**

> ⚡ Vercel otomatis mendeteksi Next.js — tidak perlu konfigurasi tambahan!

---

## 📁 Struktur Project

```
lala-yotteok/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page
│   ├── menu/page.tsx       # Menu page
│   ├── promo/page.tsx      # Promo page
│   ├── gallery/page.tsx    # Gallery page
│   ├── visit/page.tsx      # Visit Us page
│   ├── about/page.tsx      # About page
│   ├── order/page.tsx      # Order page
│   ├── reservasi/page.tsx  # Reservasi page
│   ├── layout.tsx          # Root layout
│   ├── not-found.tsx       # 404 page
│   ├── loading.tsx         # Loading state
│   └── error.tsx           # Error page
├── components/
│   ├── animations/         # Framer Motion components
│   ├── cards/              # Menu card components
│   ├── common/             # Reusable UI components
│   ├── layout/             # Navbar & Footer
│   └── sections/           # Page sections (Hero, Menu, etc.)
├── constants/              # Store info, delivery platforms
├── data/                   # Menu, promo, gallery, testimonials data
├── lib/                    # Utility functions
├── public/images/          # Semua gambar menu & assets
└── types/                  # TypeScript interfaces
```

---

## 📱 Halaman

| Halaman | URL | Deskripsi |
|---------|-----|-----------|
| Home | `/` | Landing page lengkap |
| Menu | `/menu` | Katalog menu dengan filter & search |
| Promo | `/promo` | Promo dan diskon aktif |
| Gallery | `/gallery` | Galeri foto |
| Visit Us | `/visit` | Lokasi + form reservasi |
| About | `/about` | Cerita brand |
| Order | `/order` | Halaman order online |
| Reservasi | `/reservasi` | Form reservasi meja |

---

## 💬 Reservasi via WhatsApp

Form reservasi di website otomatis mengirim data ke WhatsApp:
**081952355504**

Data yang dikirim: nama, tanggal, jam, jumlah tamu, catatan.

---

## 🔧 Kustomisasi

### Ubah Data Menu
Edit file: `data/menu.ts`

### Ubah Info Toko
Edit file: `constants/index.ts`

### Ubah Testimoni
Edit file: `data/testimonials.ts`

### Ubah Promo
Edit file: `data/promo.ts`

### Tambah Gambar
Taruh gambar di folder `public/images/` dan referensikan di data files.

---

## 📞 Kontak

- **Instagram:** [@lalayotteok](https://www.instagram.com/lalayotteok/)
- **TikTok:** [@lala.yotteok](https://www.tiktok.com/@lala.yotteok)
- **WhatsApp:** 081952355504
- **Lokasi:** Jl. Seturan Raya, Sleman, Yogyakarta

---

Made with ❤️ for Lala Yotteok 🇰🇷🍜
