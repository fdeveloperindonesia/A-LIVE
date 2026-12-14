A LIVE - cara pakai
1. Firebase Console > buat project > Build > Realtime Database > Create (mode test dulu).
2. Project settings > Your apps > Web (</>) > salin config ke firebase-config.js.
3. Ganti OPERATOR_PIN di firebase-config.js.
4. Upload semua file ke hosting (Firebase Hosting / Netlify / GitHub Pages), atau jalankan lokal: python -m http.server
5. Link penonton: index.html  |  Link operator: operator.html
6. Rules Realtime Database (agar penonton hanya bisa baca):
   Penonton perlu menulis ke alive/viewers saja. Contoh:
   { "rules": { "alive": { "state": { ".read": true, ".write": true },
     "viewers": { ".read": true, ".write": true } } } }
   Catatan: PIN hanya di sisi klien. Untuk keamanan penuh, pakai Firebase Authentication untuk operator.
