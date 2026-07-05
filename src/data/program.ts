import type { Exercise, ScheduleDay, Workout } from '../types';

export const exercises: Exercise[] = [
  {
    id: 'warmup-treadmill',
    name: 'Warm Up Treadmill',
    equipment: 'Treadmill',
    target: 'Pemanasan sendi + naikkan suhu tubuh',
    sets: 1,
    reps: '8 menit',
    tempo: 'Speed 4, incline 3–5',
    rest: '-',
    intensity: 'Ringan, jangan ngos-ngosan',
    category: 'cardio',
    priority: 'main',
    instructions: [
      'Mulai speed 3.5–4 selama 2 menit.',
      'Naikkan incline ke 3–5 kalau lutut aman.',
      'Tujuan warm up: badan siap angkat, bukan capek duluan.'
    ],
    cues: ['Napas masih bisa ngobrol', 'Langkah stabil', 'Lutut tidak nyeri']
  },
  {
    id: 'leg-press',
    name: 'Leg Press',
    equipment: 'Leg Press Machine',
    target: 'Quads · Glute · Hamstring',
    sets: 3,
    reps: '10–12',
    tempo: 'Turun 2–3 detik, dorong 1 detik',
    rest: '90 detik',
    intensity: 'RPE 6–7',
    category: 'lower',
    priority: 'main',
    kneeNote: 'Jangan terlalu dalam dulu. Stop kalau nyeri tajam/tempurung lutut terasa ketarik.',
    instructions: [
      'Duduk dengan punggung full nempel sandaran.',
      'Telapak kaki selebar bahu, lutut mengikuti arah jari kaki.',
      'Turunkan sampai lutut sekitar 90 derajat atau sebelum lutut terasa tidak nyaman.',
      'Dorong platform sampai kaki hampir lurus, tapi jangan kunci lutut.'
    ],
    cues: ['Punggung jangan lepas dari sandaran', 'Tumit tetap menekan platform', 'Jangan ego range of motion'],
    alternatives: ['Hack Squat ringan', 'Goblet Squat ringan', 'Wall Sit']
  },
  {
    id: 'chest-press',
    name: 'Chest Press',
    equipment: 'Chest Press Machine',
    target: 'Dada · Triceps · Bahu depan',
    sets: 3,
    reps: '10–12',
    tempo: 'Dorong 1 detik, turun 2–3 detik',
    rest: '75–90 detik',
    intensity: 'RPE 6–7',
    category: 'upper',
    priority: 'main',
    instructions: [
      'Atur kursi sampai handle sejajar dada tengah.',
      'Punggung dan kepala nempel sandaran.',
      'Dorong handle ke depan sampai siku hampir lurus.',
      'Turunkan perlahan sampai siku sejajar atau sedikit di belakang badan.'
    ],
    cues: ['Bahu jangan naik ke telinga', 'Dada dibuka', 'Kontrol turun']
  },
  {
    id: 'lat-pulldown',
    name: 'Lat Pulldown',
    equipment: 'Lat Pulldown Machine',
    target: 'Lats · Punggung atas · Biceps',
    sets: 3,
    reps: '10–12',
    tempo: 'Tarik 1 detik, balik 2–3 detik',
    rest: '75–90 detik',
    intensity: 'RPE 6–7',
    category: 'upper',
    priority: 'main',
    instructions: [
      'Kunci paha di bantalan agar badan tidak ikut ketarik.',
      'Pegang bar sedikit lebih lebar dari bahu.',
      'Tarik bar ke dada atas, bukan ke belakang kepala.',
      'Balikkan bar perlahan sampai lengan hampir lurus.'
    ],
    cues: ['Siku turun ke arah pinggang', 'Dada tetap naik', 'Jangan ayun badan']
  },
  {
    id: 'hip-thrust',
    name: 'Hip Thrust Machine',
    equipment: 'Hip Thrust Machine',
    target: 'Glute · Hamstring · Stabilitas pinggul',
    sets: 3,
    reps: '10–12',
    tempo: 'Naik 1 detik, tahan 1 detik, turun 2 detik',
    rest: '75–90 detik',
    intensity: 'RPE 6–7',
    category: 'lower',
    priority: 'rehab',
    kneeNote: 'Bagus untuk glute tanpa tekanan lutut sebesar squat berat.',
    instructions: [
      'Atur bantalan/posisi supaya pinggul nyaman.',
      'Dorong lantai/platform lewat tumit.',
      'Angkat pinggul sampai badan lurus dari bahu ke lutut.',
      'Kencangkan glute di atas, lalu turun perlahan.'
    ],
    cues: ['Dagu sedikit masuk', 'Jangan over-arch punggung bawah', 'Rasakan pantat, bukan pinggang']
  },
  {
    id: 'seated-row',
    name: 'Seated Row',
    equipment: 'Seated Row Machine',
    target: 'Punggung tengah · Rhomboid · Biceps',
    sets: 3,
    reps: '10–12',
    tempo: 'Tarik 1 detik, tahan 1 detik, balik 2 detik',
    rest: '75–90 detik',
    intensity: 'RPE 6–7',
    category: 'upper',
    priority: 'main',
    instructions: [
      'Duduk tegak, dada naik, core sedikit dikencangkan.',
      'Tarik handle ke arah perut/rusuk bawah.',
      'Siku rapat ke sisi badan.',
      'Balikkan beban pelan, jangan sampai bahu ketarik maju berlebihan.'
    ],
    cues: ['Jangan bungkuk', 'Jangan ayun badan', 'Punggung kerja, bukan cuma tangan']
  },
  {
    id: 'lateral-raise-machine',
    name: 'Lateral Raise Machine',
    equipment: 'Lateral Raise Machine',
    target: 'Bahu samping',
    sets: 2,
    reps: '12–15',
    tempo: 'Naik 1 detik, turun 2–3 detik',
    rest: '60 detik',
    intensity: 'RPE 6–7',
    category: 'upper',
    priority: 'support',
    instructions: [
      'Duduk tegak dan posisikan lengan pada bantalan.',
      'Angkat lengan ke samping sampai sejajar bahu atau sedikit di bawah.',
      'Turunkan perlahan, jangan biarkan beban jatuh.'
    ],
    cues: ['Bahu jangan shrug', 'Beban ringan aja dulu', 'Kontrol > berat']
  },
  {
    id: 'pallof-press',
    name: 'Standing Pallof Press',
    equipment: 'Adjustable Cable Column',
    target: 'Core anti-rotasi · Stabilitas pinggul',
    sets: 2,
    reps: '10–12 / sisi',
    tempo: 'Dorong 1 detik, tahan 1 detik, balik 2 detik',
    rest: '45–60 detik',
    intensity: 'RPE 6',
    category: 'core',
    priority: 'rehab',
    instructions: [
      'Atur cable setinggi dada, pakai handle biasa.',
      'Berdiri menyamping dari mesin, pegang handle di depan dada.',
      'Dorong handle lurus ke depan tanpa membiarkan badan muter.',
      'Tarik kembali ke dada dengan kontrol.'
    ],
    cues: ['Pinggul tetap lurus', 'Core kencang', 'Beban kecil dulu']
  },
  {
    id: 'hack-squat',
    name: 'Hack Squat Ringan',
    equipment: 'Hack Squat Machine',
    target: 'Quads · Glute',
    sets: 3,
    reps: '8–10',
    tempo: 'Turun 3 detik, naik 1 detik',
    rest: '90 detik',
    intensity: 'RPE 6',
    category: 'lower',
    priority: 'main',
    kneeNote: 'Range jangan dalam dulu. Ini bukan ajang balas dendam sama mesin.',
    instructions: [
      'Punggung dan bahu nempel pad.',
      'Kaki selebar bahu, sedikit lebih maju kalau lutut kurang nyaman.',
      'Turun perlahan sampai lutut nyaman saja.',
      'Dorong naik lewat seluruh telapak kaki.'
    ],
    cues: ['Lutut ikut arah jari kaki', 'Jangan kunci lutut', 'Prioritas smooth']
  },
  {
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift',
    equipment: 'Smith Machine / Fixed Barbell / Dumbbell',
    target: 'Hamstring · Glute · Punggung bawah stabil',
    sets: 3,
    reps: '10',
    tempo: 'Turun 3 detik, naik 1 detik',
    rest: '90 detik',
    intensity: 'RPE 6–7',
    category: 'lower',
    priority: 'main',
    kneeNote: 'Bagus sebagai pengganti leg curl kalau alat leg curl tidak ada.',
    instructions: [
      'Berdiri tegak, beban di depan paha.',
      'Tekuk lutut sedikit saja, lalu dorong pinggul ke belakang.',
      'Turunkan beban sampai hamstring terasa ketarik nyaman.',
      'Naik dengan mengencangkan glute, bukan narik pakai pinggang.'
    ],
    cues: ['Punggung netral', 'Beban dekat kaki', 'Gerakan dari pinggul, bukan jongkok']
  },
  {
    id: 'pec-deck',
    name: 'Pec Deck',
    equipment: 'Pec Deck Machine',
    target: 'Dada',
    sets: 3,
    reps: '10–12',
    tempo: 'Tutup 1 detik, buka 2–3 detik',
    rest: '75 detik',
    intensity: 'RPE 6–7',
    category: 'upper',
    priority: 'support',
    instructions: [
      'Atur kursi agar siku/bantalan sejajar dada.',
      'Buka dada, bahu jangan maju.',
      'Tutup kedua lengan sampai depan dada.',
      'Buka perlahan sampai dada terasa stretch nyaman.'
    ],
    cues: ['Jangan pakai momentum', 'Dada yang squeeze', 'Bahu tetap aman']
  },
  {
    id: 'leg-extension',
    name: 'Leg Extension Ringan',
    equipment: 'Leg Extension Machine',
    target: 'Quads',
    sets: 2,
    reps: '12–15',
    tempo: 'Naik 1 detik, tahan 1 detik, turun 3 detik',
    rest: '60–75 detik',
    intensity: 'RPE 5–6',
    category: 'lower',
    priority: 'rehab',
    kneeNote: 'Karena ada catatan patellar tendon, pakai super ringan. Kalau nyeri bawah tempurung >3/10, skip.',
    instructions: [
      'Duduk tegak dan atur bantalan di atas punggung kaki.',
      'Luruskan lutut pelan sampai hampir lurus.',
      'Tahan 1 detik di atas.',
      'Turunkan 3 detik, jangan dilepas.'
    ],
    cues: ['Beban ringan', 'Pain check tiap set', 'Turun pelan banget']
  },
  {
    id: 'face-pull',
    name: 'Cable Face Pull',
    equipment: 'Adjustable Cable Column',
    target: 'Bahu belakang · Upper back · Postur',
    sets: 2,
    reps: '12–15',
    tempo: 'Tarik 1 detik, balik 2 detik',
    rest: '60 detik',
    intensity: 'RPE 6',
    category: 'upper',
    priority: 'support',
    instructions: [
      'Atur cable setinggi wajah. Pakai rope kalau ada; kalau tidak ada, pakai handle ringan.',
      'Tarik ke arah wajah dengan siku melebar.',
      'Bayangkan mau narik tali ke samping telinga.',
      'Balik perlahan.'
    ],
    cues: ['Bahu bawah', 'Jangan condong berlebihan', 'Ringan saja']
  },
  {
    id: 'preacher-curl',
    name: 'Preacher Curl',
    equipment: 'Preacher Curl Bench / Dumbbell',
    target: 'Biceps',
    sets: 2,
    reps: '12',
    tempo: 'Naik 1 detik, turun 3 detik',
    rest: '60 detik',
    intensity: 'RPE 7',
    category: 'upper',
    priority: 'support',
    instructions: [
      'Lengan atas nempel pada bantalan.',
      'Curl beban ke atas tanpa mengangkat siku.',
      'Turunkan perlahan sampai siku hampir lurus.'
    ],
    cues: ['Jangan ayun', 'Turun pelan', 'Siku diam']
  },
  {
    id: 'smith-calf-raise',
    name: 'Smith Machine Standing Calf Raise',
    equipment: 'Smith Machine + plate/step opsional',
    target: 'Betis · Gastrocnemius · Soleus',
    sets: 2,
    reps: '12–15',
    tempo: 'Naik 1 detik, tahan 1 detik, turun 2–3 detik',
    rest: '60 detik',
    intensity: 'RPE 6–7',
    category: 'lower',
    priority: 'support',
    kneeNote: 'Lutut soft, jangan dikunci keras. Kalau Achilles/tumit nyeri, turunkan beban atau pakai bodyweight.',
    instructions: [
      'Taruh bar Smith di upper traps, bukan di leher.',
      'Berdiri tegak, kaki selebar pinggul. Boleh pakai plate/step stabil kalau sudah pede.',
      'Naik setinggi mungkin lewat jempol kaki dan tahan 1 detik di atas.',
      'Turun pelan sampai betis terasa stretch nyaman. Jangan mantul.'
    ],
    cues: ['Lutut soft', 'Naik tinggi', 'Turun pelan', 'Jangan mantul'],
    alternatives: ['Bodyweight Standing Calf Raise', 'Leg Press Calf Raise ringan']
  },
  {
    id: 'triceps-pushdown',
    name: 'Triceps Pushdown',
    equipment: 'Adjustable Cable Column',
    target: 'Triceps',
    sets: 2,
    reps: '12',
    tempo: 'Dorong 1 detik, balik 2 detik',
    rest: '60 detik',
    intensity: 'RPE 7',
    category: 'upper',
    priority: 'support',
    instructions: [
      'Cable di posisi atas, pakai handle/rope/bar yang tersedia.',
      'Siku rapat di samping badan.',
      'Dorong handle ke bawah sampai lengan lurus.',
      'Balik perlahan sampai siku 90 derajat.'
    ],
    cues: ['Siku jangan maju mundur', 'Badan stabil', 'Triceps yang kerja']
  },
  {
    id: 'standing-single-leg-balance',
    name: 'Single Leg Balance',
    equipment: 'Dekat dinding / tiang mesin',
    target: 'Balance · Propriosepsi · Stabilitas lutut',
    sets: 2,
    reps: '30 detik / sisi',
    tempo: 'Tahan stabil',
    rest: '30 detik',
    intensity: 'Ringan-sedang',
    category: 'rehab',
    priority: 'rehab',
    kneeNote: 'Ini sesuai arahan fisio. Keliatan simpel tapi efeknya ngena.',
    instructions: [
      'Berdiri dekat dinding/tiang untuk pegangan darurat.',
      'Angkat satu kaki sedikit dari lantai.',
      'Tahan 30 detik tanpa pinggul jatuh ke samping.',
      'Ganti sisi.'
    ],
    cues: ['Pandang satu titik', 'Kaki tripod: jempol, kelingking, tumit', 'Jangan tahan napas']
  },
  {
    id: 'wall-sit',
    name: 'Wall Sit / Wall Squat',
    equipment: 'Dinding',
    target: 'Quads · Glute · Lutut stabil',
    sets: 2,
    reps: '20–40 detik',
    tempo: 'Tahan posisi',
    rest: '45–60 detik',
    intensity: 'RPE 5–6',
    category: 'rehab',
    priority: 'rehab',
    kneeNote: 'Jangan terlalu rendah kalau lutut sensitif.',
    instructions: [
      'Punggung nempel dinding.',
      'Turun perlahan sampai lutut nyaman, tidak harus 90 derajat di awal.',
      'Tahan posisi 20–40 detik.',
      'Naik kembali perlahan.'
    ],
    cues: ['Lutut ikut arah jari kaki', 'Berat di tumit dan tengah kaki', 'Stop kalau nyeri tajam']
  },
  {
    id: 'seated-adductor-squeeze',
    name: 'Seated Adductor Squeeze',
    equipment: 'Bench/kursi + handuk/botol',
    target: 'Adductor · Paha dalam · Kontrol lutut',
    sets: 2,
    reps: '12–15',
    tempo: 'Tekan 2 detik, lepas 2 detik',
    rest: '45 detik',
    intensity: 'Ringan',
    category: 'rehab',
    priority: 'rehab',
    kneeNote: 'Pengganti aman kalau tidak ada ankle strap/adductor machine.',
    instructions: [
      'Duduk di bench/kursi.',
      'Jepit handuk gulung/botol kecil di antara lutut.',
      'Tekan lutut ke dalam selama 2 detik.',
      'Lepaskan pelan tanpa menjatuhkan posisi.'
    ],
    cues: ['Tekanan halus', 'Duduk tegak', 'Tidak perlu keras-keras']
  },
  {
    id: 'standing-side-leg-raise',
    name: 'Standing Side Leg Raise',
    equipment: 'Dinding / tiang mesin',
    target: 'Glute medius · Pinggul samping',
    sets: 2,
    reps: '12–15 / sisi',
    tempo: 'Naik 1 detik, turun 2 detik',
    rest: '45 detik',
    intensity: 'Ringan',
    category: 'rehab',
    priority: 'rehab',
    kneeNote: 'Pengganti hip abduction kalau tidak ada ankle strap/mat.',
    instructions: [
      'Berdiri tegak sambil pegang dinding/tiang.',
      'Angkat satu kaki ke samping tanpa memiringkan badan.',
      'Turunkan perlahan.',
      'Ganti sisi.'
    ],
    cues: ['Jari kaki menghadap depan', 'Pinggul jangan muter', 'Gerakan kecil tapi rapi']
  },
  {
    id: 'cooldown-treadmill',
    name: 'Cooldown Treadmill',
    equipment: 'Treadmill',
    target: 'Cardio ringan + pendinginan',
    sets: 1,
    reps: '10–15 menit',
    tempo: 'Speed 4, incline 4–8',
    rest: '-',
    intensity: 'Ringan',
    category: 'cardio',
    priority: 'optional',
    kneeNote: 'Kalau habis kaki berat atau lutut sensitif, incline cukup 3–5.',
    instructions: [
      'Mulai speed 4 dengan incline 4–6.',
      'Kalau badan aman dan bukan hari kaki berat, boleh incline 8.',
      'Kalau lutut/patella terasa aneh, turunkan incline atau jalan flat.'
    ],
    cues: ['Pendinginan, bukan punish diri', 'Napas santai', 'Langkah stabil']
  }
];

export const workouts: Workout[] = [
  {
    id: 'A',
    title: 'Full Body A',
    subtitle: 'Fondasi aman: kaki, dada, punggung, glute, core',
    goal: 'Bangun teknik dasar + strength tanpa bikin lutut tantrum.',
    duration: '60–75 menit',
    vibe: 'Main character but responsible.',
    color: 'from-violet-500 to-fuchsia-500',
    exercises: [
      { exerciseId: 'warmup-treadmill' },
      { exerciseId: 'leg-press' },
      { exerciseId: 'smith-calf-raise' },
      { exerciseId: 'chest-press' },
      { exerciseId: 'lat-pulldown' },
      { exerciseId: 'hip-thrust' },
      { exerciseId: 'seated-row' },
      { exerciseId: 'lateral-raise-machine' },
      { exerciseId: 'pallof-press' },
      { exerciseId: 'cooldown-treadmill' }
    ]
  },
  {
    id: 'B',
    title: 'Full Body B',
    subtitle: 'Posterior chain + upper body + rehab lutut',
    goal: 'Kuatkan hamstring/glute, tetap aman untuk patellar tendon.',
    duration: '60–75 menit',
    vibe: 'Pelan tapi naik level.',
    color: 'from-rose-500 to-orange-400',
    exercises: [
      { exerciseId: 'warmup-treadmill' },
      { exerciseId: 'hack-squat' },
      { exerciseId: 'romanian-deadlift' },
      { exerciseId: 'pec-deck' },
      { exerciseId: 'seated-row' },
      { exerciseId: 'leg-extension' },
      { exerciseId: 'face-pull' },
      { exerciseId: 'preacher-curl' },
      { exerciseId: 'seated-adductor-squeeze' },
      { exerciseId: 'smith-calf-raise' },
      { exerciseId: 'standing-single-leg-balance' },
      { exerciseId: 'cooldown-treadmill' }
    ]
  },
  {
    id: 'C',
    title: 'Full Body C Optional',
    subtitle: 'Hari Minggu kalau sempat. Kalau skip, aman.',
    goal: 'Tambah volume tanpa ngegas kebablasan.',
    duration: '45–60 menit',
    vibe: 'Bonus episode, bukan kewajiban negara.',
    color: 'from-emerald-500 to-teal-400',
    exercises: [
      { exerciseId: 'warmup-treadmill' },
      { exerciseId: 'hip-thrust' },
      { exerciseId: 'lat-pulldown' },
      { exerciseId: 'chest-press' },
      { exerciseId: 'leg-press', sets: 2, reps: '12 ringan' },
      { exerciseId: 'romanian-deadlift', sets: 2, reps: '12 ringan' },
      { exerciseId: 'preacher-curl' },
      { exerciseId: 'triceps-pushdown' },
      { exerciseId: 'smith-calf-raise' },
      { exerciseId: 'standing-side-leg-raise' },
      { exerciseId: 'cooldown-treadmill' }
    ]
  },
  {
    id: 'BOXING',
    title: 'Boxing Day',
    subtitle: 'Teknik + strength conditioning sedang',
    goal: 'Tetap latihan, tapi jangan tambah beban gym berat di hari ini.',
    duration: 'Sesuai kelas',
    vibe: 'Pukul sans, recovery tetap jalan.',
    color: 'from-amber-400 to-yellow-500',
    exercises: [
      { exerciseId: 'standing-single-leg-balance' },
      { exerciseId: 'wall-sit' },
      { exerciseId: 'seated-adductor-squeeze' }
    ]
  },
  {
    id: 'REHAB',
    title: 'Mini Rehab No-Mat',
    subtitle: 'Bisa di gym/rumah tanpa matras',
    goal: 'Bayar pajak lutut biar boxing + gym tetap aman.',
    duration: '10–20 menit',
    vibe: 'Nggak keren, tapi lutut bilang makasih.',
    color: 'from-sky-400 to-cyan-400',
    exercises: [
      { exerciseId: 'standing-single-leg-balance' },
      { exerciseId: 'wall-sit' },
      { exerciseId: 'seated-adductor-squeeze' },
      { exerciseId: 'standing-side-leg-raise' }
    ]
  }
];

export const schedule: ScheduleDay[] = [
  { day: 1, label: 'Senin', workoutId: 'A', description: 'Full Body A. Mulai minggu dengan fondasi kuat.' },
  { day: 2, label: 'Selasa', workoutId: 'REHAB', description: 'Istirahat aktif. Mini rehab 10–15 menit kalau badan enak.' },
  { day: 3, label: 'Rabu', workoutId: 'BOXING', description: 'Boxing intensitas sedang. Setelahnya cukup mini rehab ringan.' },
  { day: 4, label: 'Kamis', workoutId: 'REST', description: 'Recovery. Jangan gym berat setelah boxing.' },
  { day: 5, label: 'Jumat', workoutId: 'B', description: 'Full Body B. Fokus posterior chain dan upper body.' },
  { day: 6, label: 'Sabtu', workoutId: 'REST', description: 'Rest / stretching santai / jalan ringan.' },
  { day: 0, label: 'Minggu', workoutId: 'C', description: 'Full Body C optional. Kalau ada halangan, libur total aman.' }
];

export const phases = [
  {
    name: 'Bulan 1 — Adaptasi',
    weeks: 'Minggu 1–4',
    focus: 'Hafal alat, form aman, cari beban awal.',
    rule: 'RPE 6–7, jangan gagal. Nyeri lutut maksimal 3/10.'
  },
  {
    name: 'Bulan 2 — Build',
    weeks: 'Minggu 5–8',
    focus: 'Progressive overload kecil-kecil.',
    rule: 'Kalau 2 sesi berturut-turut tembus reps atas dengan form rapi, naik beban 2.5–5 kg.'
  },
  {
    name: 'Bulan 3–4 — Konsolidasi',
    weeks: 'Minggu 9–16',
    focus: 'Set terakhir boleh RPE 7–8, volume stabil.',
    rule: 'Foto progress tiap 4 minggu, evaluasi lutut, baru pikirkan Upper-Lower split.'
  }
];

export const rules = [
  'Kalau nyeri lutut tajam atau lebih dari 3/10: stop gerakan itu, catat di log, ganti alternatif.',
  'Kalau hari Minggu tidak sempat, skip Full Body C. Program tetap valid dengan 2x gym + boxing.',
  'Treadmill setelah leg day: turunkan incline ke 3–6. Jangan keras kepala demi angka di layar.',
  'No ankle strap berarti cable hip adduction/abduction dicoret. Pakai seated adductor squeeze + standing side leg raise.',
  'No matras berarti dead bug/side plank dipindah ke rumah pakai handuk/mat murah.',
  'Betis dan biceps cukup 2 set sebagai accessory. Jangan nambah semua hal sampai workout jadi sinetron 90 menit.'
];
