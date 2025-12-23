# DevAcademy Platform

Project ini telah direorganisasi untuk meningkatkan maintainability dan scalability.

## Struktur Folder

- `src/components`: Komponen React terbagi menjadi:
  - `layout`: Komponen tata letak (Navbar, Footer, dll)
  - `sections`: Bagian-bagian utama halaman (Hero, Roadmap, Sidebar, MainContent)
  - `ui`: Komponen UI reusable (Modal, ChatWidget)
- `src/data`: Data statis seperti Syllabus dan RoadmapSteps.
- `src/lib`: Utility functions dan Helper (Gemini API, Text Formatter, Calendar).

## Cara Menjalankan

1. Install dependencies:
   ```bash
   npm install
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

## Catatan
Pastikan untuk menambahkan API KEY Gemini di `src/lib/gemini.js` atau gunakan environment variables (`.env`).
