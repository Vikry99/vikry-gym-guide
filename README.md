# Vikry Gym Guide

Personal gym guide + workout tracker berbasis **Vite + React + TypeScript + Tailwind CSS**.

Dibuat untuk program full body 3–4 bulan, dengan jadwal:

- **Senin**: Full Body A
- **Rabu**: Boxing intensitas sedang
- **Jumat**: Full Body B
- **Minggu**: Full Body C optional
- Hari lain: rest / mini rehab

App ini pakai **localStorage browser**, jadi tidak ada login, server, database, ataupun biaya hosting tambahan. Cocok untuk deploy gratis di Vercel.

---

## Kenapa stack ini?

### Vite + React, bukan Next.js

Untuk kebutuhan ini, app hanya butuh UI interaktif, data statis program latihan, dan localStorage. Tidak butuh SSR, API route, auth, database, atau server component.

Jadi stack paling masuk akal:

```txt
Vite + React + TypeScript + Tailwind CSS
```

Alasannya:

- ringan untuk app personal
- build static cepat
- gampang deploy ke Vercel
- struktur data latihan mudah di-upgrade
- tidak overkill seperti Next.js untuk use case tanpa backend

---

## Fitur App

### 1. Hari Ini

Menampilkan jadwal sesuai hari:

| Hari | Plan |
|---|---|
| Senin | Full Body A |
| Selasa | Mini Rehab / Rest |
| Rabu | Boxing + Mini Rehab |
| Kamis | Rest |
| Jumat | Full Body B |
| Sabtu | Rest |
| Minggu | Full Body C optional |

### 2. Program

Berisi detail:

- Full Body A
- Full Body B
- Full Body C optional
- Mini Rehab no-mat
- phase 3–4 bulan
- aturan nyeri lutut dan progressive overload

### 3. Silabus Pemula

Berisi materi beginner-friendly yang sebelumnya ada di app lama:

- cara baca set/reps dan RPE
- cara pilih beban
- jenis alat gym
- cara atur mesin
- teknik dasar latihan
- etika gym
- checklist persiapan
- glosarium istilah gym

### 4. Tracker

Bisa catat per session:

- tanggal
- workout A/B/C/Boxing/Rehab
- energy 1–10
- pain before dan pain after
- beban / level mesin
- reps
- RPE
- pain per set
- catatan sesi

### 5. Progress

Menampilkan:

- total session
- history session
- summary exercise terakhir
- catatan pain dan energy

### 6. Setting & Backup

Karena data hanya localStorage, app menyediakan:

- export JSON
- import JSON
- reset log
- setting berat badan / jam gym / default treadmill

---

## Struktur Data Penting

Kalau mau upgrade app nanti, file yang paling sering diedit:

```txt
src/data/program.ts    # jadwal + workout + exercise
src/data/syllabus.ts   # materi silabus pemula
src/App.tsx            # layout dan halaman app
src/styles.css         # style global dan helper mobile
```

---

## Program Latihan

Program ini disesuaikan dengan kondisi alat:

- kemungkinan tidak ada **ankle strap** untuk cable
- tidak ada area **matras** di gym
- leg curl belum confirmed
- boxing hari Rabu intensitas sedang
- ada catatan fisio terkait kaki O, patellar tendon, hamstring, popliteal, tibialis anterior, glute, adductor, core, balance, wall squat, dan stretching ITB

> Penting: ini bukan pengganti arahan dokter/fisioterapis. Kalau nyeri tajam, makin buruk, atau pain > 3/10, stop gerakan dan evaluasi.

---

## Full Body A — Fondasi Aman

Target: kaki aman, dada, punggung, glute, core.

| Urutan | Latihan | Alat | Set x Reps | Catatan |
|---|---|---|---|---|
| 1 | Warm Up Treadmill | Treadmill | 8 menit | speed 4, incline 3–5 |
| 2 | Leg Press | Leg Press Machine | 3 x 10–12 | jangan terlalu dalam, jangan lock lutut |
| 3 | Smith Machine Standing Calf Raise | Smith Machine | 2 x 12–15 | betis, lutut soft, jangan mantul |
| 4 | Chest Press | Chest Press Machine | 3 x 10–12 | punggung nempel sandaran |
| 5 | Lat Pulldown | Lat Pulldown Machine | 3 x 10–12 | tarik ke dada atas, bukan belakang kepala |
| 6 | Hip Thrust | Hip Thrust Machine | 3 x 10–12 | fokus glute |
| 7 | Seated Row | Seated Row Machine | 3 x 10–12 | punggung tegak |
| 8 | Lateral Raise | Lateral Raise Machine | 2 x 12–15 | ringan, kontrol |
| 9 | Pallof Press | Adjustable Cable Column | 2 x 10–12/sisi | core anti-rotasi |
| 10 | Cooldown Treadmill | Treadmill | 10–15 menit | incline 4–8 sesuai lutut |

---

## Full Body B — Posterior Chain + Upper Body

Target: hamstring, glute, punggung, dada, lutut stabil.

| Urutan | Latihan | Alat | Set x Reps | Catatan |
|---|---|---|---|---|
| 1 | Warm Up Treadmill | Treadmill | 8 menit | ringan |
| 2 | Hack Squat Ringan | Hack Squat Machine | 3 x 8–10 | range nyaman, jangan dalam dulu |
| 3 | Romanian Deadlift | Smith / Fixed Barbell / Dumbbell | 3 x 10 | pengganti leg curl |
| 4 | Pec Deck | Pec Deck Machine | 3 x 10–12 | dada, kontrol |
| 5 | Seated Row | Seated Row Machine | 3 x 10–12 | punggung tengah |
| 6 | Leg Extension Ringan | Leg Extension Machine | 2 x 12–15 | super ringan, pain check |
| 7 | Face Pull | Adjustable Cable Column | 2 x 12–15 | bahu belakang/postur |
| 8 | Preacher Curl | Preacher Bench / Dumbbell | 2 x 12 | biceps direct, setelah punggung |
| 9 | Seated Adductor Squeeze | Bench/kursi + handuk/botol | 2 x 12–15 | adductor, pengganti ankle strap |
| 10 | Smith Machine Standing Calf Raise | Smith Machine | 2 x 12–15 | betis ringan-sedang |
| 11 | Single Leg Balance | Dekat dinding/tiang | 2 x 30 detik/sisi | rehab/propriosepsi |
| 12 | Cooldown Treadmill | Treadmill | 10–15 menit | turunkan incline kalau kaki berat |

---

## Full Body C — Optional Minggu

Ini bonus. Kalau Minggu ada acara, skip aman. Program tetap valid dengan 2x gym + 1x boxing.

| Urutan | Latihan | Alat | Set x Reps | Catatan |
|---|---|---|---|---|
| 1 | Warm Up Treadmill | Treadmill | 8 menit | ringan |
| 2 | Hip Thrust | Hip Thrust Machine | 3 x 10–12 | glute |
| 3 | Lat Pulldown | Lat Pulldown Machine | 3 x 10–12 | punggung |
| 4 | Chest Press | Chest Press Machine | 3 x 10–12 | dada |
| 5 | Leg Press Ringan | Leg Press Machine | 2 x 12 | jangan berat |
| 6 | Romanian Deadlift Ringan | Dumbbell/Barbell | 2 x 12 | hamstring |
| 7 | Preacher Curl | Preacher Bench | 2 x 12 | biceps |
| 8 | Triceps Pushdown | Cable | 2 x 12 | triceps |
| 9 | Smith Machine Standing Calf Raise | Smith Machine | 2 x 12–15 | betis |
| 10 | Standing Side Leg Raise | Dinding/tiang | 2 x 12–15/sisi | glute medius |
| 11 | Cooldown Treadmill | Treadmill | 10 menit | ringan |

---

## Mini Rehab No-Mat

Karena tidak ada area matras, rehab gym dibuat versi berdiri/duduk.

| Latihan | Alat | Set x Reps |
|---|---|---|
| Single Leg Balance | dekat dinding/tiang | 2 x 30 detik/sisi |
| Wall Sit / Wall Squat | dinding | 2 x 20–40 detik |
| Seated Adductor Squeeze | bench/kursi + handuk/botol | 2 x 12–15 |
| Standing Side Leg Raise | dinding/tiang | 2 x 12–15/sisi |

### Rehab tambahan di rumah

Kalau punya matras atau handuk tebal di rumah, tambahkan:

- Dead Bug — 2 x 10/sisi
- Side Plank — 2 x 20–30 detik/sisi
- Glute Bridge — 2 x 12–15
- Stretching ITB, hamstring, hip flexor, quad, calf — 30 detik/sisi

---

## Aturan Progression

### Bulan 1 — Adaptasi

Fokus:

- hafal alat
- form aman
- cari beban awal
- RPE 6–7
- jangan sampai failure

### Bulan 2 — Build

Fokus:

- naikkan reps atau beban pelan-pelan
- kalau 2 sesi berturut-turut berhasil di reps atas, naik beban kecil

Contoh:

| Minggu | Leg Press |
|---|---|
| 1 | 50 kg x 10 |
| 2 | 50 kg x 12 |
| 3 | 55 kg x 10 |
| 4 | 55 kg x 12 |

### Bulan 3–4 — Konsolidasi

Fokus:

- set terakhir boleh RPE 7–8
- volume stabil
- foto progress tiap 4 minggu
- evaluasi nyeri lutut
- setelah 3–4 bulan baru pertimbangkan upper-lower split

---

## Aturan Lutut

Gunakan pain scale:

| Pain | Action |
|---|---|
| 0–2/10 | aman lanjut |
| 3/10 | lanjut hati-hati, turunkan beban/range |
| 4+/10 | stop gerakan itu |
| nyeri tajam | stop langsung |
| nyeri makin parah setelah sesi | catat dan evaluasi |

---

## Treadmill Rule

Default:

```txt
Speed 4 · incline 4–8 · 10–15 menit
```

Aturan:

- setelah upper body: incline 6–8 boleh
- setelah leg press/hack squat berat: incline 3–6 saja
- kalau lutut sensitif: jalan flat dulu
- setelah boxing berat: cardio tambahan tidak wajib


---

## Update Program v1.1

Perubahan terbaru:

- tambah **Smith Machine Standing Calf Raise** untuk betis
- tambah **Preacher Curl** ke Full Body B supaya biceps dapat direct work
- tambah **Seated Adductor Squeeze** ke Full Body B sebagai pengganti cable hip adduction
- update layout mobile supaya halaman Home/Program tidak melebar dan tidak perlu zoom out

Prinsipnya: betis dan biceps cukup **2 set accessory** dulu. Jangan nambah volume kebanyakan karena program masih full body + boxing.

---

## Struktur Project

```txt
vikry-gym-guide/
├── README.md
├── package.json
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── styles.css
    ├── vite-env.d.ts
    ├── types.ts
    ├── data/
    │   └── program.ts
    └── lib/
        ├── schedule.ts
        └── storage.ts
```

---

## Cara Jalanin Local

### 1. Install Node.js

Pakai Node.js versi LTS.

### 2. Install dependencies

```bash
npm install
```

### 3. Run dev server

```bash
npm run dev
```

Buka URL yang muncul, biasanya:

```txt
http://localhost:5173
```

### 4. Build production

```bash
npm run build
```

### 5. Preview build

```bash
npm run preview
```

---

## Deploy ke Vercel

### Opsi A — lewat GitHub

1. Buat repo baru di GitHub.
2. Push folder ini.
3. Buka Vercel.
4. Import repo.
5. Framework akan terdeteksi sebagai Vite.
6. Build command:

```bash
npm run build
```

7. Output directory:

```bash
dist
```

8. Deploy.

### Opsi B — Vercel CLI

```bash
npm install -g vercel
vercel
```

Untuk production:

```bash
vercel --prod
```

---

## Cara Upgrade Program Nanti

Edit file:

```txt
src/data/program.ts
```

### Tambah latihan baru

Tambahkan object baru di array `exercises`:

```ts
{
  id: 'nama-latihan-baru',
  name: 'Nama Latihan Baru',
  equipment: 'Nama Alat',
  target: 'Target otot',
  sets: 3,
  reps: '10–12',
  tempo: 'Turun 2 detik, naik 1 detik',
  rest: '75 detik',
  intensity: 'RPE 6–7',
  category: 'upper',
  priority: 'main',
  instructions: ['Step 1', 'Step 2'],
  cues: ['Cue 1', 'Cue 2']
}
```

### Masukkan ke workout

Cari `workouts`, lalu tambahkan:

```ts
{ exerciseId: 'nama-latihan-baru' }
```

---

## Catatan Privacy

Karena app ini personal:

- data tersimpan di browser yang dipakai
- kalau browser cache/localStorage dihapus, history hilang
- pakai fitur Export JSON untuk backup
- jangan simpan ID rekam medis atau data sensitif di repo publik

---

## Disclaimer

Program ini disusun sebagai guide latihan personal dan bukan pengganti konsultasi medis. Kalau ada nyeri tajam, bengkak, gejala memburuk, atau instruksi dari fisioterapis/dokter yang berbeda, ikuti tenaga medis.

## Update Program v1.3

Update mobile navigation:

- bottom navigation di mobile sekarang bisa digeser horizontal
- label menu tidak kepotong/dempet lagi
- padding bawah konten ditambah supaya card tidak ketutup nav
- menu workout A/B/C tetap horizontal scroll seperti sebelumnya

Catatan UX: bottom nav dibuat scrollable karena app personal punya 6 menu utama. Kalau nanti app makin besar, opsi yang lebih clean adalah 5 menu utama + menu "Lainnya" untuk Setting.

## Update v1.4

- Fix alignment picker tanggal/jam di halaman Setting.
- Fix kolom search Silabus supaya icon tidak tabrakan dengan placeholder.
- Tambah search di halaman Program untuk cari gerakan/alamat otot/alat, contoh: `calf`, `bicep`, `row`, `lutut`, `treadmill`.
