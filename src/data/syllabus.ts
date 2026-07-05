export type SyllabusTopic = {
  title: string;
  body: string;
};

export type GlossaryItem = {
  term: string;
  description: string;
};

export type SyllabusSection = {
  id: string;
  icon: string;
  title: string;
  topics?: SyllabusTopic[];
  glossary?: GlossaryItem[];
};

export const syllabusSections: SyllabusSection[] = [
  {
    id: 'read-program',
    icon: '📖',
    title: 'Cara Baca Program: 3×10–12 Artinya Apa?',
    topics: [
      {
        title: '3×10–12 artinya apa?',
        body: `3 = jumlah SET atau putaran latihan.\n10–12 = jumlah REPS atau repetisi per set.\n\nContoh Leg Press 3×10–12:\n→ Set 1: dorong 10–12x, lalu istirahat 60–90 detik.\n→ Set 2: dorong 10–12x, lalu istirahat 60–90 detik.\n→ Set 3: dorong 10–12x, selesai.\n\nKalau 12 reps terasa mudah dengan form rapi, naikkan beban sedikit sesi berikutnya.`
      },
      {
        title: 'Apa itu set?',
        body: `Set = satu putaran latihan penuh sebelum istirahat.\n\nContoh Plank 3 set:\n→ Tahan plank 30 detik = set 1.\n→ Istirahat.\n→ Tahan plank 30 detik = set 2.\n→ Istirahat.\n→ Tahan plank 30 detik = set 3.`
      },
      {
        title: 'Kapan waktu istirahat?',
        body: `Istirahat di antara set, bukan di tengah set.\n\nUrutannya simpel:\nLatihan → istirahat 60–90 detik → latihan → istirahat → lanjut.\n\nPakai timer HP biar nggak kebablasan scroll TikTok 8 menit di mesin.`
      },
      {
        title: 'Bagaimana tahu beban yang tepat?',
        body: `Pakai trial ringan dulu:\n1. Mulai dari beban ringan.\n2. Coba 10–12 reps.\n3. Kalau terlalu mudah, naikkan sedikit.\n4. Kalau reps 10 aja form sudah rusak, turunkan.\n5. Beban tepat = reps terakhir terasa menantang, tapi teknik masih rapi.\n\nTarget awal: RPE 6–7. Jangan ego lifting dulu.`
      },
      {
        title: 'Kapan saatnya naik beban?',
        body: `Naikkan beban kalau:\n✓ 2 sesi berturut-turut bisa mencapai target reps.\n✓ Form masih rapi.\n✓ Nyeri lutut tidak naik.\n\nCara naik:\n→ Mesin: naik 1 pin kecil / 2.5–5 kg.\n→ Dumbbell: naik 1–2 kg per tangan kalau ada.\n\nKalau naik beban bikin form jadi kacau, balik dulu. Gym bukan ajang debat ego.`
      }
    ]
  },
  {
    id: 'equipment',
    icon: '🏗️',
    title: 'Jenis-Jenis Alat di Gym',
    topics: [
      {
        title: 'Machine — paling ramah pemula',
        body: `Mesin punya jalur gerakan yang sudah diarahkan. Ini bagus buat pemula karena risiko gerakan nyasar lebih kecil.\n\nContoh di program lu:\n• Leg Press\n• Chest Press\n• Lat Pulldown\n• Seated Row\n• Pec Deck\n• Hack Squat\n• Leg Extension\n• Hip Thrust Machine\n• Lateral Raise Machine`
      },
      {
        title: 'Dumbbell — beban kecil satu tangan',
        body: `Dumbbell cocok buat latihan tambahan seperti curl, shoulder, row, atau variasi ringan.\n\nCara pilih:\n1. Ambil beban ringan dulu.\n2. Coba 8–12 reps.\n3. Kalau terlalu gampang, naikkan.\n4. Kalau badan mulai ngayun, turunkan.\n5. Setelah selesai, balikin ke rak yang benar. Re-rack itu ibadah gym.`
      },
      {
        title: 'Smith Machine — bar dengan rel',
        body: `Smith Machine itu barbell yang jalurnya terkunci di rel. Cocok untuk variasi yang lebih stabil, misalnya:\n• Smith Romanian Deadlift\n• Smith Calf Raise\n• Smith Press\n\nTetap atur safety stop kalau tersedia. Jangan mentang-mentang rel, terus brutal.`
      },
      {
        title: 'Cable Machine — alat serbaguna',
        body: `Cable machine pakai kabel dan katrol. Bagus buat gerakan yang resistansinya halus.\n\nDi program lu bisa dipakai buat:\n• Face Pull\n• Pallof Press\n• Triceps Pushdown\n• Lat Pulldown atau Low Row kalau bentuk mesinnya combo\n\nKalau ankle strap nggak ada, hip adduction/abduction cable skip dulu.`
      }
    ]
  },
  {
    id: 'machine-setup',
    icon: '⚙️',
    title: 'Cara Atur & Pakai Mesin',
    topics: [
      {
        title: 'Cara atur beban pakai pin',
        body: `Langkah:\n1. Lihat weight stack atau tumpukan beban.\n2. Tarik pin.\n3. Masukkan pin ke angka beban yang diinginkan.\n4. Pastikan pin masuk penuh.\n\nBiasanya lubang paling atas = paling ringan. Mulai dari ringan dulu, bukan langsung sok NPC final boss.`
      },
      {
        title: 'Cara atur kursi mesin',
        body: `Cari tuas di bawah/samping kursi. Atur supaya posisi badan pas.\n\nPatokan cepat:\n• Chest Press: handle sejajar dada tengah.\n• Pec Deck: siku/bantalan sejajar dada.\n• Leg Extension: bantalan dekat punggung kaki, bukan tulang kering atas.\n• Lat Pulldown: paha terkunci nyaman di bawah bantalan.`
      },
      {
        title: 'Cara pakai Lat Pulldown',
        body: `1. Duduk menghadap mesin.\n2. Kunci paha di bawah bantalan.\n3. Pegang bar sedikit lebih lebar dari bahu.\n4. Dada naik, badan boleh condong sedikit.\n5. Tarik bar ke dada atas, bukan belakang leher.\n6. Siku turun ke bawah, jangan cuma tangan yang narik.\n7. Balikkan bar pelan sampai lengan hampir lurus.`
      },
      {
        title: 'Pertama kali pakai alat baru',
        body: `Rule aman:\n1. Baca gambar instruksi di mesin.\n2. Set beban paling ringan.\n3. Coba 2–3 reps pelan.\n4. Rasakan: natural atau aneh?\n5. Kalau bingung, tanya staff gym.\n\nTanya itu normal. Yang nggak normal: pura-pura paham lalu mesin dipakai kayak alat alien.`
      }
    ]
  },
  {
    id: 'technique',
    icon: '💨',
    title: 'Teknik Dasar Semua Latihan',
    topics: [
      {
        title: 'Cara bernapas',
        body: `Pola gampang:\n→ Hembuskan napas saat mendorong / mengangkat.\n→ Tarik napas saat menurunkan / kembali.\n\nContoh:\n• Chest Press: hembus saat dorong.\n• Lat Pulldown: hembus saat tarik.\n• Leg Press: hembus saat dorong.\n\nJangan tahan napas lama-lama.`
      },
      {
        title: 'Jaga punggung netral',
        body: `Punggung netral = tidak membungkuk berlebihan dan tidak melengkung berlebihan.\n\nCue cepat:\n• Dada dibuka.\n• Perut dikencangkan sedikit.\n• Bahu jangan naik ke telinga.\n• Gerakan dari sendi yang benar, bukan dari kompensasi badan.`
      },
      {
        title: 'Kontrol beban, jangan dilempar',
        body: `Fase naik/dorong boleh 1–2 detik.\nFase turun/balik harus lebih pelan, sekitar 2–3 detik.\n\nTurun pelan itu penting karena bikin otot kerja dan form lebih aman. Kalau beban sampai mental-mental, itu bukan latihan, itu konflik.`
      },
      {
        title: 'Nyeri otot vs nyeri cedera',
        body: `DOMS / pegal normal:\n• Muncul 12–48 jam setelah latihan.\n• Terasa di otot, bukan sendi tajam.\n• Membaik dalam beberapa hari.\n\nNyeri cedera:\n• Tajam.\n• Muncul saat gerakan.\n• Ada di sendi/tendon.\n• Makin dipakai makin sakit.\n\nRule lutut lu: nyeri tajam atau lebih dari 3/10 = stop gerakan itu.`
      }
    ]
  },
  {
    id: 'gym-etiquette',
    icon: '🤝',
    title: 'Etika & Unwritten Rules Gym',
    topics: [
      {
        title: 'Re-rack beban',
        body: `Setelah pakai:\n• Dumbbell balik ke rak sesuai angka.\n• Plate/barbel copot dan simpan lagi.\n• Mesin balikin pin ke beban ringan kalau perlu.\n\nIni aturan paling basic. Nggak re-rack = villain origin story.`
      },
      {
        title: 'Lap keringat',
        body: `Kalau pakai bench/mesin dan berkeringat, lap dulu sebelum pindah.\n\nBawa handuk kecil. Simple, murah, tapi aura member gym beradab langsung naik.`
      },
      {
        title: 'Cara pakai alat yang sedang dipakai orang',
        body: `Tunggu orang itu selesai satu set, baru tanya:\n“Bang/Kak, masih berapa set?”\n\nKalau dia bilang masih lama dan lu mau gantian:\n“Boleh working in?”\n\nJangan langsung duduk di alat orang. Itu bukan fast travel.`
      },
      {
        title: 'Yang jangan dilakukan',
        body: `❌ Duduk lama di mesin sambil main HP saat gym ramai.\n❌ Video/foto orang lain tanpa izin.\n❌ Ngajak ngobrol orang saat lagi angkat berat.\n❌ Pakai parfum brutal.\n❌ Banting beban tanpa kebutuhan.\n\nFokus latihan, selesai, pulang. Clean.`
      }
    ]
  },
  {
    id: 'checklist',
    icon: '🎒',
    title: 'Checklist Persiapan Gym',
    topics: [
      {
        title: 'Yang wajib dibawa',
        body: `✅ Handuk kecil\n✅ Botol minum minimal 500 ml\n✅ Sepatu olahraga\n✅ Baju nyaman\n✅ Headset kalau perlu fokus\n✅ HP buat buka guide + catat tracker`
      },
      {
        title: 'Sebelum gym',
        body: `1–2 jam sebelum gym, usahakan makan ringan/normal yang ada karbo + protein.\n\nContoh:\n• Nasi + ayam/telur/tempe.\n• Pisang + susu.\n• Roti + telur.\n\nJangan datang kelaparan parah, nanti set kedua sudah diskusi sama leluhur.`
      },
      {
        title: 'Setelah gym',
        body: `• Re-rack alat.\n• Cooldown / treadmill ringan.\n• Minum.\n• Makan protein + karbo.\n• Catat beban, reps, RPE, pain di tracker.\n\nCatatan kecil sekarang = progress kebaca nanti.`
      }
    ]
  },
  {
    id: 'glossary',
    icon: '📚',
    title: 'Glosarium Pemula A–Z',
    glossary: [
      { term: 'Barbell', description: 'Besi panjang untuk latihan dua tangan, biasanya dipakai dengan plate beban.' },
      { term: 'Dumbbell', description: 'Beban pendek satu tangan. Cocok untuk curl, press, raise, row, dan variasi accessory.' },
      { term: 'Set', description: 'Satu putaran repetisi sebelum istirahat.' },
      { term: 'Rep / Repetition', description: 'Satu kali gerakan penuh. Contoh 12 reps = gerakan diulang 12 kali.' },
      { term: 'RPE', description: 'Rate of Perceived Exertion, skala berat latihan 1–10. RPE 7 berarti kira-kira masih sisa 3 reps.' },
      { term: 'Progressive Overload', description: 'Naikkan stimulus pelan-pelan: beban, reps, set, atau kontrol gerakan. Kunci progress jangka panjang.' },
      { term: 'DOMS', description: 'Pegal otot yang muncul 12–48 jam setelah latihan. Normal kalau tidak tajam dan tidak di sendi.' },
      { term: 'Core', description: 'Otot tengah tubuh: perut, pinggang, panggul. Core kuat membantu stabilitas gerakan.' },
      { term: 'Glute', description: 'Otot pantat. Penting untuk hip thrust, stabilitas pinggul, dan support lutut.' },
      { term: 'Hamstring', description: 'Otot belakang paha. Kena di Romanian Deadlift, hip thrust, dan variasi curl.' },
      { term: 'Quadriceps / Quads', description: 'Otot paha depan. Kena di leg press, hack squat, dan leg extension.' },
      { term: 'Lats', description: 'Otot punggung besar samping. Kena di Lat Pulldown.' },
      { term: 'Eccentric', description: 'Fase menurunkan beban. Biasanya dibuat lebih pelan 2–3 detik.' },
      { term: 'Concentric', description: 'Fase mengangkat/mendorong/menarik beban.' },
      { term: 'Range of Motion / ROM', description: 'Rentang gerak. Full ROM bagus, tapi tetap sesuaikan dengan nyeri dan kontrol.' },
      { term: 'Deload', description: 'Minggu lebih ringan untuk recovery. Biasanya dipakai setelah beberapa minggu latihan konsisten.' },
      { term: 'Re-rack', description: 'Mengembalikan dumbbell/plate/alat ke tempatnya setelah dipakai. Wajib, no debat.' },
      { term: 'Warm Up', description: 'Pemanasan sebelum latihan. Bisa treadmill ringan + set pemanasan beban ringan.' },
      { term: 'Cooldown', description: 'Pendinginan setelah latihan. Bisa treadmill ringan dan stretching santai.' }
    ]
  }
];
