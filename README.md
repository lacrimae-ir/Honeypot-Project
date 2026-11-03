# Global Honeypot Network Project

Proyek monitoring telemetri honeypot global berskala besar dengan visualisasi real-time ancaman siber (Dark Mode Dashboard).

## Struktur Repositori

```
├── frontend/             # Next.js 16 App Router + Tailwind CSS (Dark Mode)
│   ├── src/
│   │   ├── app/          # App Router (layout, page, globals.css)
│   │   ├── components/   # Komponen UI dashboard (Map, KPI, Charts, Table)
│   │   ├── data/         # Mock data & telemetri honeypot
│   │   └── types/        # Definisi antarmuka TypeScript
│   ├── public/           # Aset statis & favicon
│   ├── package.json      # Konfigurasi dependensi frontend
│   └── tsconfig.json     # Konfigurasi TypeScript frontend
│
├── backend/              # Placeholder direktori untuk service backend
│   └── README.md         # Dokumentasi arsitektur ingestion & API
│
├── .husky/               # Git pre-commit hook (lint-staged)
├── .prettierrc           # Konfigurasi Prettier code formatter
├── package.json          # Root orchestration scripts
└── README.md
```

## Memulai Cepat

### 1. Menjalankan Frontend
```bash
# Melalui root:
npm run dev

# Atau langsung di dalam folder frontend:
cd frontend
npm run dev
```
Buka browser di [http://localhost:3000](http://localhost:3000).

### 2. Memeriksa Standar Kode (Linting & Formatting)
```bash
# Linting
npm run lint

# Format check
npm run format:check

# Auto format
npm run format
```

### 3. Build Produksi
```bash
npm run build
npm run start
```
