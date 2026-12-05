# Panduan kerja

Situs ini dibangkitkan `app.py` lalu diekspor `export.py` ke `docs/`. Jangan pernah menyunting `docs/` langsung.

## Alur wajib

    python -c "import app"        # 1. pastikan app.py masih bisa diimpor
    rm -rf docs && python export.py
    node --check docs/boost-all.js
    git add -A && git commit -m "..." && git push

Kalau langkah 1 gagal, jangan sentuh `docs`.

## Peta berkas

- `static/boost.css` — seluruh gaya. Satu-satunya.
- `static/boost1..12.js` — digabung otomatis jadi `docs/boost-all.js`. Ubah berkasnya, jangan buat baru kecuali perlu.
- `static/verifikasi.html` — halaman cek sertifikat.
- `static/kunci-publik.json` — kunci verifikasi.
- `static/sertifikat-cabut.json` — daftar nomor yang dicabut.
- `static/model.gltf` — model AR.
- `kunci-privat.txt` — tidak ikut git, isinya tertanam di boost8.

## Tempat mengubah angka

- Statistik beranda: `static/boost.js`, fungsi `stats()`.
- Harga: `static/boost.js` (`PR`), `static/boost11.js`, dan `app.py` bagian REAPER.
- Alamat kripto bawaan: `static/boost11.js`, objek `DEF`.

## Aturan

1. `node --check` sebelum push. Wajib.
2. Jangan menumpuk berkas JS baru kalau bisa mengubah yang ada.
3. Satu perubahan, satu commit.
4. Setelah push, bersihkan service worker kalau tampilan tidak berubah.

## Larangan

- `rm -rf docs` sebelum `python -c "import app"`.
- Menyunting string panjang di `app.py` tanpa menutupnya rapi.
- Menaruh kunci rahasia yang bisa dibaca di HTML.
