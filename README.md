<div align="center">

# 🚀 TEFU CRM

### *Telemarketing Engine for Users*

**Aplikasi CRM telemarketing modern berbasis web untuk mengelola leads LinkedIn secara efisien**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 📖 Tentang TEFU

**TEFU** (Telemarketing Engine for Users) adalah aplikasi CRM (Customer Relationship Management) yang dirancang khusus untuk kebutuhan **tim telemarketing** yang bekerja dengan data leads dari LinkedIn.

Aplikasi ini memungkinkan tim untuk:
- 📥 **Import leads** langsung dari file CSV hasil scraping LinkedIn
- 📋 **Mengelola 500+ kontak** dalam tampilan yang bersih dan terorganisir
- 🏷️ **Melacak status prospek** — dari kontak baru hingga deal berhasil
- 📝 **Mencatat notes & nomor telepon** untuk setiap lead
- 💾 **Menyimpan data secara permanen** di database cloud Supabase
- 📤 **Mengekspor data** kembali ke CSV kapan saja

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 📂 **Upload CSV** | Import leads dari file CSV hasil scraping LinkedIn |
| 🗄️ **Database Cloud** | Data tersimpan permanen di Supabase (PostgreSQL) |
| 🏷️ **Status Tracking** | Kelola status: Baru, Dihubungi, Negosiasi, Berhasil, Tidak Tertarik |
| 📝 **Edit Inline** | Update notes, nomor telepon, dan status langsung dari card |
| 🔍 **Filter by Status** | Tampilkan leads berdasarkan status melalui sidebar |
| 📊 **Dashboard Stats** | Ringkasan total leads dan konversi berhasil di header |
| 📤 **Export CSV** | Download data terkini (termasuk status & notes) ke CSV |
| ⚡ **Optimistic UI** | Update langsung tampil di UI, sinkron ke database di background |
| 📱 **Responsive** | Tampilan optimal di desktop, tablet, dan mobile |

---

## 🛠️ Tech Stack

```
Frontend:
├── Next.js 14          —  App Router, Server Components
├── TypeScript 5        —  Type safety end-to-end
└── CSS Modules         —  Vanilla CSS, no framework

Backend:
├── Next.js API Routes  —  /api/leads, /api/csv
└── Supabase (PostgreSQL) — Database cloud + RLS

Data:
├── CSV Parser          —  Custom parser (support quoted values)
└── CSV Exporter        —  Export dengan BOM untuk Excel compatibility
```

---

## 🗂️ Struktur Project

```
TEFU/
├── public/
│   └── data/
│       └── linkedin_profiles_IT Departemen.csv   # Data LinkedIn (528 leads)
│
├── scripts/
│   ├── create-table.sql      # SQL schema untuk Supabase
│   └── seed-supabase.mjs     # Script seed data CSV → Supabase
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── csv/route.ts      # POST: upload CSV + upsert Supabase
│   │   │   │                     # GET:  download CSV
│   │   │   └── leads/route.ts    # GET: fetch leads | PATCH: update | POST: batch upsert
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx              # Halaman utama CRM
│   │
│   ├── components/
│   │   ├── Header.tsx            # Stats + Upload + Export button
│   │   ├── Sidebar.tsx           # Filter berdasarkan status
│   │   ├── LeadCard.tsx          # Card detail satu lead
│   │   └── EmptyState.tsx        # State kosong
│   │
│   ├── hooks/
│   │   └── useLeads.ts           # State management + Supabase sync
│   │
│   ├── lib/
│   │   └── supabase.ts           # Supabase client singleton
│   │
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   │
│   ├── utils/
│   │   ├── csvParser.ts          # Parse CSV → Lead[]
│   │   └── csvExporter.ts        # Lead[] → CSV string
│   │
│   ├── constants/
│   │   └── statuses.ts           # Definisi status leads
│   │
│   └── data/
│       └── initialData.ts        # Sample data fallback
│
├── .env.local                    # Konfigurasi Supabase (jangan di-commit!)
├── package.json
└── tsconfig.json
```

---

## 🗄️ Skema Database

Tabel `leads` di Supabase PostgreSQL:

```sql
CREATE TABLE leads (
    id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    name        TEXT        NOT NULL DEFAULT '',
    jabatan     TEXT        NOT NULL DEFAULT '',
    location    TEXT        NOT NULL DEFAULT '',
    company     TEXT        NOT NULL DEFAULT '',
    email       TEXT                 DEFAULT '',
    profile_url TEXT        UNIQUE   DEFAULT '',   -- Unique key untuk upsert
    status      TEXT        NOT NULL DEFAULT 'new',
    notes       TEXT                 DEFAULT '',
    phone       TEXT                 DEFAULT '',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**Status yang tersedia:**
| ID | Label | Keterangan |
|----|-------|------------|
| `new` | 🔵 Baru | Lead baru belum dihubungi |
| `contacted` | 🟡 Dihubungi | Sudah ada kontak awal |
| `negotiating` | 🟠 Negosiasi | Sedang dalam proses diskusi |
| `success` | 🟢 Berhasil | Deal / konversi berhasil |
| `not_interested` | 🔴 Tidak Tertarik | Lead tidak tertarik |

---

## ⚙️ Setup & Instalasi

### Prasyarat
- Node.js 18+
- Akun [Supabase](https://supabase.com) (gratis)

### 1. Clone & Install

```bash
git clone <repo-url>
cd "crm tele/TEFU"
npm install
```

### 2. Konfigurasi Supabase

Buat file `.env.local` di root project:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

> 💡 Temukan credentials di: **Supabase Dashboard → Project Settings → API**

### 3. Buat Tabel di Supabase

Buka **Supabase Dashboard → SQL Editor**, lalu jalankan script:

```bash
# Salin isi file ini ke Supabase SQL Editor
scripts/create-table.sql
```

### 4. (Opsional) Seed Data dari CSV

Untuk import 528 leads yang sudah ada:

```bash
node scripts/seed-supabase.mjs
```

Output yang diharapkan:
```
🌱 TEFU CRM — Seed Supabase
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📂 Membaca CSV: .../public/data/linkedin_profiles_IT Departemen.csv
✅ Parsed: 528 leads dari CSV
⬆️  Mengupload ke Supabase dalam batch 50...
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   ✓ Batch 1/11 — 50 leads (total: 50)
   ✓ Batch 2/11 — 50 leads (total: 100)
   ...
   ✓ Batch 11/11 — 28 leads (total: 528)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Selesai! 528 leads berhasil di-seed
📊 Total leads di Supabase: 528
🎉 Seed selesai! Sekarang jalankan: npm run dev
```

### 5. Jalankan Aplikasi

```bash
npm run dev
```

Buka **http://localhost:3000** 🎉

---

## 📡 API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/leads` | Ambil semua leads dari Supabase |
| `PATCH` | `/api/leads` | Update field satu lead (status/notes/phone) |
| `POST` | `/api/leads` | Batch upsert leads ke Supabase |
| `POST` | `/api/csv` | Upload file CSV → simpan + upsert ke Supabase |
| `GET` | `/api/csv` | Download file CSV |

### Contoh Request PATCH:
```json
PATCH /api/leads
{
  "id": "uuid-lead",
  "field": "status",
  "value": "success"
}
```

---

## 🔄 Alur Kerja

```
Scraping LinkedIn
      │
      ▼
Export CSV → Upload via TEFU
      │
      ├── Simpan file ke public/data/
      └── Parse + Upsert ke Supabase leads table
                    │
                    ▼
             [Supabase Database]
                    │
            GET /api/leads
                    │
                    ▼
            useLeads (React Hook)
                    │
                    ▼
         UI: Card view semua leads
                    │
         Tim telemarketing:
         - Update status ──────────► PATCH /api/leads → Supabase
         - Tambah notes ────────────► PATCH /api/leads → Supabase
         - Catat nomor telepon ─────► PATCH /api/leads → Supabase
                    │
                    ▼
              Export CSV terkini
```

---

## 🔐 Keamanan

- **Row Level Security (RLS)** aktif di semua tabel Supabase
- Mode development menggunakan **anon key** (akses publik)
- **Jangan commit** `.env.local` ke repository!

> ⚠️ Untuk production: implementasi autentikasi user dan ganti RLS policy dengan policy berbasis `auth.uid()`.

---

## 📦 Scripts Tersedia

```bash
npm run dev      # Jalankan development server (localhost:3000)
npm run build    # Build production bundle
npm run start    # Jalankan production server
npm run lint     # Cek kode dengan ESLint

# Custom scripts
node scripts/seed-supabase.mjs   # Seed data CSV ke Supabase
```

---

## 📊 Data LinkedIn

Dataset saat ini berisi **528 leads** dari departemen IT di Indonesia, meliputi:

- **Head of IT** — pemimpin divisi IT di berbagai perusahaan
- **IT Manager** — manajer IT di perusahaan swasta & BUMN
- **IT Director** — direktur IT di korporasi besar
- **VP of IT** — Vice President bidang teknologi

Perusahaan yang tercakup antara lain: Bank Mandiri, BCA, Telkomsel, Garuda Indonesia, Traveloka, Lazada, dan ratusan korporat lainnya.

---

## 🤝 Kontribusi

Project ini dikembangkan untuk kebutuhan internal tim telemarketing. Untuk pertanyaan atau pengembangan lebih lanjut, hubungi tim developer.

---

<div align="center">

**TEFU CRM** — *Dibuat dengan ❤️ untuk tim telemarketing Indonesia*

</div>
