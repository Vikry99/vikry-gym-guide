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

Program ini sudah disesuaikan dari feedback latihan real di gym:

- **Warm Up Treadmill dicoret** dari list workout. Tetap lakukan pemanasan biasa/dynamic warm-up 5–8 menit sebelum set pertama.
- **Romanian Deadlift dicoret dulu** karena kurang beginner friendly. Hamstring diganti **Leg Curl Machine**.
- **Leg Extension dicoret dulu** karena sudah ada Leg Curl dan fokus lutut dibuat lebih aman lewat leg press/hack squat/wall sit.
- **Preacher Curl diganti dumbbell curl variation** karena bench/machine jarang dipakai.
- **Single Leg Balance tidak masuk sesi gym A/B/C**. Itu dipindahkan ke Mini Rehab rumah sesuai arahan fisio.
- Direct arm training ditambah: **Hammer Curl, Concentration Curl, Underhand Triceps Pushdown, Lateral Head Triceps Pushdown, Dumbbell Triceps Kickback**.

> Penting: ini bukan pengganti arahan dokter/fisioterapis. Kalau nyeri tajam, makin buruk, atau pain > 3/10, stop gerakan dan evaluasi.

---

## Full Body A — Fondasi Aman + Lengan Ringan

Target: kaki aman, dada, punggung, glute, core, plus direct arm ringan.

| Urutan | Latihan | Alat | Set x Reps | Catatan |
|---|---|---|---|---|
| 1 | Leg Press | Leg Press Machine | 3 x 10–12 | jangan terlalu dalam, jangan lock lutut |
| 2 | Smith Machine Standing Calf Raise | Smith Machine | 2 x 12–15 | betis, lutut soft, jangan mantul |
| 3 | Chest Press | Chest Press Machine | 3 x 10–12 | punggung nempel sandaran |
| 4 | Lat Pulldown | Lat Pulldown Machine | 3 x 10–12 | tarik ke dada atas, bukan belakang kepala |
| 5 | Hip Thrust | Hip Thrust Machine | 3 x 10–12 | fokus glute |
| 6 | Seated Row | Seated Row Machine | 3 x 10–12 | punggung tegak |
| 7 | Lateral Raise | Lateral Raise Machine | 2 x 12–15 | ringan, kontrol |
| 8 | Dumbbell Hammer Curl | Dumbbell | 2 x 10–12 | biceps/brachialis |
| 9 | Triceps Pushdown Underhand Grip | Cable | 2 x 10–12 | siku rapat, kontrol |
| 10 | Pallof Press | Adjustable Cable Column | 2 x 10–12/sisi | core anti-rotasi |
| 11 | Cooldown Treadmill | Treadmill | 10–15 menit | optional, incline sesuai lutut |

---

## Full Body B — Hamstring Machine + Upper Body + Arm Isolation

Target: hamstring lebih beginner friendly, punggung, dada, postur, biceps, triceps, betis.

| Urutan | Latihan | Alat | Set x Reps | Catatan |
|---|---|---|---|---|
| 1 | Hack Squat Ringan | Hack Squat Machine | 3 x 8–10 | range nyaman, jangan dalam dulu |
| 2 | Leg Curl Machine | Leg Curl Machine | 3 x 10–12 | pengganti RDL, fokus hamstring |
| 3 | Pec Deck | Pec Deck Machine | 3 x 10–12 | dada, kontrol |
| 4 | Seated Row | Seated Row Machine | 3 x 10–12 | punggung tengah |
| 5 | Cable Face Pull | Cable | 2 x 12–15 | bahu belakang/postur |
| 6 | Concentration Curl | Dumbbell + bench/kursi | 2 x 10–12/sisi | biceps isolation |
| 7 | Dumbbell Triceps Kickback | Dumbbell | 2 x 12/sisi | triceps, beban ringan |
| 8 | Seated Adductor Squeeze | Bench/kursi + handuk/botol | 2 x 12–15 | adductor, pengganti ankle strap |
| 9 | Smith Machine Standing Calf Raise | Smith Machine | 2 x 12–15 | betis ringan-sedang |
| 10 | Cooldown Treadmill | Treadmill | 10–15 menit | optional |

---

## Full Body C — Optional Minggu

Ini bonus. Kalau Minggu ada acara, skip aman. Program tetap valid dengan 2x gym + 1x boxing.

| Urutan | Latihan | Alat | Set x Reps | Catatan |
|---|---|---|---|---|
| 1 | Hip Thrust | Hip Thrust Machine | 3 x 10–12 | glute |
| 2 | Lat Pulldown | Lat Pulldown Machine | 3 x 10–12 | punggung |
| 3 | Chest Press | Chest Press Machine | 3 x 10–12 | dada |
| 4 | Leg Press Ringan | Leg Press Machine | 2 x 12 | jangan berat |
| 5 | Leg Curl Ringan | Leg Curl Machine | 2 x 12 | hamstring ringan |
| 6 | Lateral Raise | Lateral Raise Machine | 2 x 12–15 | bahu samping |
| 7 | Dumbbell Hammer Curl | Dumbbell | 2 x 10–12 | biceps/brachialis |
| 8 | Triceps Pushdown Lateral Head Focus | Cable | 2 x 12–15 | triceps samping |
| 9 | Smith Machine Standing Calf Raise | Smith Machine | 2 x 12–15 | betis |
| 10 | Cooldown Treadmill | Treadmill | 10 menit | optional |

---

## Mini Rehab Rumah / No-Mat

Single Leg Balance dan Standing Side Leg Raise dipindahkan ke sini karena ini latihan fisio rumah, bukan bagian utama sesi gym A/B/C.

| Latihan | Alat | Set x Reps |
|---|---|---|
| Single Leg Balance | dekat dinding | 2 x 30 detik/sisi |
| Wall Sit / Wall Squat | dinding | 2 x 20–40 detik |
| Seated Adductor Squeeze | kursi + handuk/botol | 2 x 12–15 |
| Standing Side Leg Raise | dinding/tiang | 2 x 12–15/sisi |

### Rehab tambahan di rumah

Kalau punya matras atau handuk tebal di rumah, tambahkan:

- Dead Bug — 2 x 10/sisi
- Side Plank — 2 x 20–30 detik/sisi
- Glute Bridge — 2 x 12–15
- Stretching ITB, hamstring, hip flexor, quad, calf — 30 detik/sisi

---


## Update Program v1.5

- Warm Up Treadmill dicoret dari workout list.
- Romanian Deadlift diganti Leg Curl Machine.
- Leg Extension dicoret dulu.
- Preacher Curl diganti dumbbell-based biceps variations.
- Single Leg Balance dipindah ke Mini Rehab rumah, tidak masuk gym A/B/C.
- Direct arm training ditambah dan dirotasi: Hammer Curl, Concentration Curl, Underhand Triceps Pushdown, Lateral Head Triceps Pushdown, Dumbbell Triceps Kickback.


## Update Program v1.6

- Standing Side Leg Raise dicoret dari Full Body C.
- Standing Side Leg Raise tetap ada di Mini Rehab Rumah / No-Mat.
- Full Body C sekarang murni sesi gym optional: hip thrust, pull, push, kaki ringan, arm, betis, cooldown optional.
