# Nyai - Asisten Pribadi UMKM

Ini adalah proyek website untuk Nyai, asisten AI yang didedikasikan untuk membantu para pelaku UMKM di Indonesia. Dibuat menggunakan Vite dan Tailwind CSS.

## Cara Menjalankan Proyek

1.  **Install Dependencies**:
    Pastikan Anda memiliki Node.js terinstall. Buka terminal di folder proyek dan jalankan:
    ```bash
    npm install
    ```

2.  **Jalankan Development Server**:
    Setelah instalasi selesai, jalankan perintah berikut untuk memulai server pengembangan lokal:
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:3000`.

3.  **Build untuk Produksi**:
    Untuk membuat versi produksi yang siap di-deploy, jalankan:
    ```bash
    npm run build
    ```
    File hasil build akan tersedia di dalam folder `dist`. Folder ini yang siap untuk di-deploy ke platform seperti Netlify.

## Deployment ke Netlify

1.  Push kode Anda ke repository GitHub/GitLab.
2.  Login ke Netlify dan pilih "New site from Git".
3.  Pilih repository Anda.
4.  Netlify akan otomatis mendeteksi pengaturan Vite. Konfigurasi build default seharusnya sudah benar:
    - **Build command**: `vite build` atau `npm run build`
    - **Publish directory**: `dist`
5.  Klik "Deploy site".