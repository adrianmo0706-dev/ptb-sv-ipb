import {
  MissionItem,
  AdvantageItem,
  SemesterActivity,
  FacilityItem,
  InnovationItem,
  CareerProspect,
  GalleryItem,
  TestimonialItem,
  NewsItem,
  AdmissionRequirement,
  TuitionFee,
  ContactInfo
} from '../types';

export const programName = "Pemuliaan Tanaman dan Teknologi Benih";
export const degree = "Sarjana Terapan (D4)";
export const institution = "Sekolah Vokasi, IPB University";

export const programProfile = {
  description: "Program Studi Sarjana Terapan (D4) Pemuliaan Tanaman dan Teknologi Benih (PTB) Sekolah Vokasi IPB University berkomitmen menghasilkan lulusan ahli madya atau sarjana terapan yang menguasai teknik perakitan varietas unggul (breeding) dan sistem perbenihan tanaman yang berkualitas dari hulu sampai hilir. Kurikulum kami didesain berbasis praktik industri (60% praktikum dan magang lapangan, 40% pemahaman teoretis kunci) guna menjawab tantangan ketahanan pangan berkelanjutan serta implementasi smart farming di era industri 4.0.",
  keyCompetencies: [
    {
      id: 1,
      title: "Persilangan Tanaman",
      description: "Melakukan kastrasi, emaskulasi, dan penyerbukan silang buatan untuk penggabungan sifat unggul."
    },
    {
      id: 2,
      title: "Pemuliaan Konvensional & Modern",
      description: "Memahami seleksi silsilah, backcrossing, kultur jaringan, hingga analisis marka molekuler terkini (bioteknologi)."
    },
    {
      id: 3,
      title: "Teknologi Produksi Benih",
      description: "Menguasai budidaya tanaman induk (parental line) baik secara generatif (biji) maupun vegetatif (okulasi, stek, kultur sel)."
    },
    {
      id: 4,
      title: "Koleksi & Konservasi Plasma Nutfah",
      description: "Mengeksplorasi, merawat, dan mengevaluasi keanekaragaman genetik tanaman tropis demi keamanan varietas lokal."
    },
    {
      id: 5,
      title: "Quality Control (QC) & Seed Testing",
      description: "Melakukan pengujian mutu fisik, fisiologis (daya berkecambah, vigor), serta kemurnian genetis benih berstandar internasional ISTA."
    },
    {
      id: 6,
      title: "Sertifikasi Mutu Benih",
      description: "Memahami alur regulasi hukum, registrasi varietas, dan prosedur pengawasan label benih berkolaborasi dengan BPSB."
    },
    {
      id: 7,
      title: "Smart Farming & Pertanian Presisi",
      description: "Menggunakan otomasi greenhouse, IoT sensor kelembaban, drone indeks kesehatan tanaman, dan sistem pemupukan nutrisi presisi."
    }
  ]
};

export const vision = "Menjadi Program Studi Sarjana Terapan unggul yang menghasilkan sumber daya manusia kompeten, berkarakter kewirausahaan, terampil menyusun inovasi pemuliaan tanaman, serta menguasai teknologi benih berkelas nasional maupun internasional untuk menopang ketahanan pangan tropika.";

export const missions: MissionItem[] = [
  {
    id: 1,
    statement: "Menyelenggarakan pendidikan sarjana terapan vokasional berkualitas tinggi yang adaptif terhadap akselerasi teknologi pemuliaan tanaman modern dan otomatisasi industri keping benih."
  },
  {
    id: 2,
    statement: "Melaksanakan riset terapan inovatif kerja sama dengan industri benih swasta dan badan pemerintah guna melahirkan varietas bercita rasa tinggi, tahan cekaman hayati dan non-hayati."
  },
  {
    id: 3,
    statement: "Mendesiminasikan iptek tepat guna melalui pengabdian masyarakat guna mengedukasi penangkar benih lokal agar mampu memproduksi benih berkualitas tinggi secara mandiri dan bersertifikat."
  },
  {
    id: 4,
    statement: "Membangun ekosistem kemitraan strategis multilataral yang kokoh dalam peningkatan kapasitas kompetensi mahasiswa, pengembangan bahan ajar, serta rekrutmen alumni terpadu."
  }
];

export const statistics = [
  { label: "IPB Ranking EduRank (Agri)", value: "No. 1", suffix: " di Indonesia" },
  { label: "Akurasi Praktik Lapangan", value: "60+", suffix: "% Porsi Praktik" },
  { label: "Mitra Industri Aktif", value: "25", suffix: "+ Produsen Benih" },
  { label: "Varietas yang Dirakit Alumni", value: "10", suffix: "+ Benih Unggul" },
  { label: "Masa Tunggu Kerja Alumni", value: "< 3", suffix: " Bulan" },
  { label: "Dosen Bersertifikasi Ahli", value: "100", suffix: "% Kompeten" }
];

export const advantages: AdvantageItem[] = [
  {
    id: 1,
    title: "Satu-satunya di Indonesia",
    description: "Satu-satunya Program Sarjana Terapan pendidikan vokasi di Indonesia yang mengkhususkan diri pada irisan strategis Pemuliaan Tanaman sekaligus Teknologi Benih.",
    iconName: "Award"
  },
  {
    id: 2,
    title: "Pembelajaran Berbasis Praktik",
    description: "Kurikulum interaktif dengan porsi praktikum 60%. Mahasiswa tidak hanya mengobservasi, tapi langsung melakukan polinasi silang buatan dan sertifikasi benih mandiri.",
    iconName: "FileSpreadsheet"
  },
  {
    id: 3,
    title: "Greenhouse & Smart Open Field",
    description: "Memiliki fasilitas modern yang terintegrasi dengan teknologi Internet of Things (IoT) untuk mengendalikan suhu udara, kelembaban, dan jadwal pemberian nutrisi mikro secara presisi.",
    iconName: "Container"
  },
  {
    id: 4,
    title: "Laboratorium Benih Standar ISTA",
    description: "Laboratorium pengujian kebenaran varietas dan vigor berkecambah yang lengkap, mengajarkan tata cara standardisasi internasional uji benih.",
    iconName: "FlaskConical"
  },
  {
    id: 5,
    title: "Kolaborasi Industri Benih",
    description: "Kerja sama erat dengan jaringan produsen benih nasional (PT East West Seed Indonesia, Syngenta, Sang Hyang Seri, dll) untuk program magang 1 semester penuh dan rekrutmen lulusan.",
    iconName: "Handshake"
  },
  {
    id: 6,
    title: "Akselerator Kedaulatan Pangan",
    description: "Pembelajaran berorientasi nyata menjawab krisis iklim demi melahirkan benih tanaman tropis yang tahan kekeringan, tahan hama tanaman, dan melimpah secara kuantitas.",
    iconName: "Leaf"
  }
];

export const learningRoadmap: SemesterActivity[] = [
  {
    semester: "Semester 1",
    focus: "Mata Kuliah Dasar & Kewarganegaraan",
    courses: [
      { name: "Kewirausahaan", code: "MAB2108", credits: 3, description: "Konsep dasar kewirausahaan dan pengembangan bisnis di bidang agrokompleks." },
      { name: "Pendidikan Pancasila", code: "SVI2107", credits: 2, description: "Pemahaman nilai-nilai Pancasila sebagai dasar etika dan moral bangsa." },
      { name: "Pendidikan Kewarganegaraan", code: "SVI2108", credits: 2, description: "Kesadaran berbangsa dan bernegara serta pemahaman hak dan kewajiban warga negara." },
      { name: "Bahasa Indonesia", code: "SVI2109", credits: 2, description: "Peningkatan keterampilan berbahasa Indonesia dalam penulisan ilmiah dan komunikasi formal." },
      { name: "Agroklimatologi", code: "SVI2115", credits: 3, description: "Hubungan unsur iklim terhadap pertumbuhan tanaman serta adaptasi perubahan cuaca." },
      { name: "Pertanian Inovatif", code: "SVI2117", credits: 2, description: "Konseptualisasi teknologi modern, digitalisasi pertanian, dan solusi inovasi lahan." },
      { name: "Biologi", code: "SVI2128", credits: 3, description: "Dasar biologi sel, jaringan, fisiologi makhluk hidup, serta klasifikasi taksonomi tumbuhan." },
      { name: "Berpikir Komputasional", code: "TPL2103", credits: 3, description: "Metode pemecahan masalah secara logis terstruktur dengan pendekatan teknologi digital." }
    ],
    skillsLearned: ["Analisis agroklimatologi tanaman", "Penerapan berpikir komputasional dalam agribisnis", "Pengembangan ide bisnis agropreneurship"]
  },
  {
    semester: "Semester 2",
    focus: "Fondasi Budidaya Tanaman & Teknologi Benih",
    courses: [
      { name: "Dasar Budidaya Tanaman", code: "PTB2101", credits: 3, description: "Prinsip dasar agronomi, teknik penanaman, pemeliharaan, serta teknik panen tanaman pertanian." },
      { name: "Proteksi Tanaman", code: "PTB2102", credits: 3, description: "Dasar-dasar perlindungan tanaman dari hama, patogen penyakit, dan gulma pengganggu." },
      { name: "Dasar Teknologi Benih", code: "PTB2103", credits: 3, description: "Proses perkembangan biji, kematangan fisiologis, dormansi, serta pengenalan struktur anatomi benih." },
      { name: "Dasar Genetika Tanaman", code: "PTB2104", credits: 3, description: "Hukum pewarisan sifat Mendel, ekspresi gen, variasi genetik, serta dasar persilangan tanaman." },
      { name: "Pengelolaan Tanah dan Air", code: "PTB2105", credits: 3, description: "Sifat fisik-kimia tanah, konservasi air, manajemen irigasi, serta pemeliharaan kesuburan lahan." },
      { name: "Pendidikan Agama Islam", code: "SVI2101", credits: 3, description: "Pembentukan karakter spiritual dan etika kehidupan beragama Islam." },
      { name: "Pendidikan Agama Katolik", code: "SVI2102", credits: 3, description: "Pembentukan karakter spiritual dan etika kehidupan beragama Katolik." },
      { name: "Pendidikan Agama Kristen", code: "SVI2103", credits: 3, description: "Pembentukan karakter spiritual dan etika kehidupan beragama Kristen." },
      { name: "Pendidikan Agama Hindu", code: "SVI2104", credits: 3, description: "Pembentukan karakter spiritual dan etika kehidupan beragama Hindu." },
      { name: "Pendidikan Agama Budha", code: "SVI2105", credits: 3, description: "Pembentukan karakter spiritual dan etika kehidupan beragama Buddha." },
      { name: "Pendidikan Agama Konghucu", code: "SVI2106", credits: 3, description: "Pembentukan karakter spiritual dan etika kehidupan beragama Konghucu." },
      { name: "Bahasa Inggris", code: "SVI2110", credits: 2, description: "Pengembangan kemampuan membaca, menulis, dan berbicara dalam konteks akademis global." },
      { name: "Kepercayaan Kepada Tuhan YME", code: "SVI2116", credits: 3, description: "Pembentukan nilai-nilai spiritualitas ketuhanan sesuai aliran kepercayaan." }
    ],
    skillsLearned: ["Teknik dasar budidaya dan pemeliharaan", "Identifikasi hama gulma & penyakit tanaman", "Penerapan kaidah konservasi tanah & air"]
  },
  {
    semester: "Semester 3",
    focus: "Mata Kuliah Pemuliaan & Produksi Benih Terapan",
    courses: [
      { name: "Fisiologi Tanaman", code: "PTB2201", credits: 3, description: "Metabolism tumbuhan, proses fotosintesis, respirasi, serta peran fitohormon penunjang tumbuh." },
      { name: "Dasar Kultur Jaringan Tanaman", code: "PTB2202", credits: 3, description: "Prinsip isolasi sel, jaringan, atau organ tanaman pada kondisi aseptik untuk multiplikasi klonal." },
      { name: "Dasar Bioteknologi Tanaman", code: "PTB2203", credits: 3, description: "Aplikasi teknik biologi molekuler, rekayasa genetika, serta metode marka DNA tanaman." },
      { name: "Teknik Pemuliaan Tanaman Menyerbuk Sendiri", code: "PTB2204", credits: 3, description: "Metode seleksi silsilah, pedigree, bulk, dan backcross pada tanaman autogam." },
      { name: "Teknik Pemuliaan Tanaman Menyerbuk Silang dan Membiak Vegetatif", code: "PTB2205", credits: 3, description: "Seleksi berulang, hibridisasi tanaman allogam, serta perbanyakan klonal vegetatif unggulan." },
      { name: "Produksi Benih Tanaman Pangan dan Hortikultura", code: "PTB2206", credits: 3, description: "Prosedur operasional budidaya tanaman pangan (padi, jagung) dan hortikultura untuk produksi benih berkualitas." },
      { name: "Produksi Benih Hibrida", code: "PTB2207", credits: 3, description: "Prinsip perakitan galur induk, sinkronisasi bunga paternal-maternal, serta panen buah hibrida." }
    ],
    skillsLearned: ["Kultur jaringan aseptik tanaman", "Teknik hibridisasi mandiri cabai/tomat", "Manajemen sinkronisasi polinasi induk"]
  },
  {
    semester: "Semester 4",
    focus: "Evaluasi, Pengolahan & Pengujian Mutu Benih",
    courses: [
      { name: "Penulisan Karya Ilmiah", code: "PTB2208", credits: 2, description: "Tata cara penyusunan naskah penelitian, etika kepenulisan, serta teknik pemetaan sitasi ilmiah." },
      { name: "Produksi Benih Tanaman Perkebunan dan Kehutanan", code: "PTB2209", credits: 3, description: "Teknologi pembibitan, pelestarian, budidaya tanaman tahunan (kopi, sawit, jati) berkualitas tinggi." },
      { name: "Pengujian dan Evaluasi Calon Varietas", code: "PTB2210", credits: 3, description: "Prosedur uji BUSS (Baru, Unik, Seragam, Stabil) untuk pelepasan varietas baru ke publik." },
      { name: "Pengolahan Benih", code: "PTB2211", credits: 3, description: "Pembersihan, pemilahan ukuran (grading), pengeringan, seed treatment, dan pelapisan benih pasca panen." },
      { name: "Penyimpanan Benih", code: "PTB2212", credits: 3, description: "Metode pemeliharaan viabilitas benih, pengaturan temperatur & kelembaban cold storage." },
      { name: "Hama dan Penyakit Benih", code: "PTB2213", credits: 3, description: "Deteksi patogen tular benih, manajemen hama gudang, serta penanganan sanitasi preventif." },
      { name: "Metode Statistika", code: "SVI2114", credits: 3, description: "Konsep probabilitas, pengujian hipotesis, korelasi, regresi, dan pengantar analisis statistika." }
    ],
    skillsLearned: ["Uji BUSS keunikan calon varietas", "Operasional pengolahan seed grading & treatment", "Deteksi patogen tular benih dan serbuan gudang"]
  },
  {
    semester: "Semester 5",
    focus: "Rancangan Percobaan & Manajemen Industri Benih",
    courses: [
      { name: "Rancangan Percobaan Terapan", code: "PTB2301", credits: 3, description: "Penerapan rancangan acak lengkap (RAL), acak kelompok (RAK), dan faktorial dalam riset pertanian." },
      { name: "Analisis Data Pemuliaan Tanaman", code: "PTB2302", credits: 2, description: "Penggunaan software statistika untuk menghitung heritabilitas, korelasi genetik, dan sidik lintas." },
      { name: "Penyuluhan dan Komunikasi Pertanian", code: "PTB2303", credits: 3, description: "Metodologi transfer teknologi pertanian ke kelompok tani dan teknik komunikasi massa." },
      { name: "Komersialisasi Varietas Tanaman", code: "PTB2304", credits: 2, description: "Manajemen hak kekayaan intelektual (HKI), lisensi varietas, serta strategi branding benih." },
      { name: "Pengujian Benih", code: "PTB2305", credits: 3, description: "Standardisasi penentuan kadar air, kemurnian fisik, daya berkecambah, dan vigor berasaskan aturan ISTA." },
      { name: "Manajemen Industri Benih", code: "PTB2306", credits: 3, description: "Penyusunan SOP pabrik benih, perhitungan manajemen rantai pasok (supply chain), dan kelayakan pabrikasi." },
      { name: "Tataniaga Benih", code: "PTB2307", credits: 3, description: "Analisis saluran pemasaran benih, penetapan harga produk, pasar sasar, serta teknik distribusi." },
      { name: "Etika Profesi Pemuliaan dan Perbenihan", code: "PTB2308", credits: 1, description: "Prinsip etis ahli pemuliaan, kejujuran sertifikasi, perlindungan plasma nutfah, serta regulasi kelestarian hayati." },
      { name: "Regulasi Pemuliaan dan Perbenihan", code: "PTB2309", credits: 2, description: "Sertifikasi BPSB, perlindungan hukum atas varietas tanaman (PVT), undang-undang pelepasan varietas nasional." }
    ],
    skillsLearned: ["Analisis rancangan statistik terapan RAL/RAK", "Manual mutu pengujian laborat standar ISTA", "Penyusunan feasibility study industri perbenihan"]
  },
  {
    semester: "Semester 6",
    focus: "Magang Profesi & Pengembangan Karakter",
    courses: [
      { name: "Magang Profesi", code: "IPB130A", credits: 6, description: "Praktik lapang terstruktur berdurasi menengah di industri perbenihan nasional." },
      { name: "Magang Profesi", code: "IPB130C", credits: 10, description: "Magang kerja intensif satu semester penuh di kemitraan industri atau balai penelitian perbenihan." },
      { name: "Summer Course", code: "IPB201", credits: 2, description: "Program pelatihan musim panas bertemakan teknologi agribisnis dan kultivasi tropika." },
      { name: "Konferensi Nasional", code: "IPB202", credits: 2, description: "Partisipasi aktif dalam mempublikasikan serta mempresentasikan hasil karya ilmiah pada simposium nasional." },
      { name: "Pengembangan Talenta", code: "IPB203", credits: 2, description: "Program identifikasi, pengasahan, serta visualisasi kompetensi non-akademik unggulan." },
      { name: "Manajemen Even", code: "IPB204", credits: 2, description: "Perencanaan, pelaksanaan, serta tata kelola kepanitiaan acara berskala besar." },
      { name: "Pembelajaran Emosi & Sosial", code: "IPB205", credits: 2, description: "Manajemen diri, kesadaran sosial, keterampilan berelasi untuk keharmonisan ekosistem kerja." },
      { name: "Komunikasi dan Kerjasama Tim", code: "IPB206", credits: 2, description: "Teknik bernegosiasi, kepemimpinan kolaboratif, serta presentasi ide secara argumentatif." },
      { name: "Kepemimpinan Inklusif", code: "IPB207", credits: 2, description: "Gaya kepemimpinan merangkul perbedaan, berkeadilan sosial, dan menggerakkan perubahan." },
      { name: "Empati dan Kecerdasan Emosional", code: "IPB208", credits: 2, description: "Mengenali emosi diri dan orang lain untuk pengambilan keputusan bijaksana." },
      { name: "Pengambilan Keputusan Efektif", code: "IPB209", credits: 2, description: "Analisis risiko, perbandingan opsi, serta penyelesaian keputusan kompleks secara taktis." },
      { name: "Pemecahan Masalah Kompleks", code: "IPB20A", credits: 2, description: "Metodologi root-cause analysis untuk memecahkan problematika agraria secara kreatif." },
      { name: "Kewirausahaan Sosial", code: "IPB20B", credits: 2, description: "Konsep bisnis yang memberdayakan ekonomi masyarakat marginal pedesaan." },
      { name: "Berpikir Kritis dan Kreatif", code: "IPB20C", credits: 2, description: "Metode analitis logis dipadu pemikiran lateral untuk melahirkan konsep inovatif." },
      { name: "Strategi Negosiasi", code: "IPB20D", credits: 2, description: "Taktik memenangkan kesepakatan bisnis mufakat dalam rantai pasok perbenihan." },
      { name: "Etika Profesional", code: "IPB20E", credits: 2, description: "Standar moralitas kerja, integritas akademis, serta etos kerja profesional." },
      { name: "Keberagaman & Multibudaya", code: "IPB20F", credits: 2, description: "Pemahaman pluralisme adat istiadat guna bersinergi di pasar kerja multinasional." },
      { name: "Summer Course", code: "IPB301", credits: 3, description: "Studi komparatif isu-isu terkini sektor pertanian bersama mahasiswa mancanegara." },
      { name: "Konferensi Internasional", code: "IPB302", credits: 3, description: "Presentasi naskah penelitian orisinal menggunakan bahasa Inggris panggung global." },
      { name: "Pengembangan Profesi", code: "IPB303", credits: 3, description: "Sertifikasi penunjang, penyusunan portofolio kompetensi karir, dan persiapan seleksi dunia kerja." },
      { name: "Pengembangan Talenta", code: "IPB304", credits: 3, description: "Pembinaan kemampuan aplikatif khusus tingkat lanjut bidang softskills agronomis." },
      { name: "Pengembangan Masyarakat", code: "IPB305", credits: 3, description: "Penyuluhan langsung, pembinaan kelompok tani, serta aksi gotong royong pedesaan." },
      { name: "Kewirausahaan Sosial", code: "IPB306", credits: 3, description: "Praktik model bisnis terapan pemberdayaan komunitas petani penangkar lokal." },
      { name: "Kewirausahaan", code: "IPB307", credits: 3, description: "Perancangan prototipe usaha komersil perbenihan, penulisan pitchdeck investor." },
      { name: "Kepemimpinan Inklusif & Inovatif", code: "IPB308", credits: 3, description: "Kepemimpinan transformasional berbasis adopsi inovasi teknologi pertanian." },
      { name: "Inovasi dan Pemikiran Desain", code: "IPB309", credits: 3, description: "Kerangka human-centered design untuk menciptakan teknologi tepat guna bidang pertanian." }
    ],
    skillsLearned: ["Pengalaman operasional langsung di industri perbenihan", "Manajemen kepemimpinan inklusif", "Pendekatan inovasi & critical thinking agraria"]
  },
  {
    semester: "Semester 7",
    focus: "Immersive Program & Work Plan",
    courses: [
      { name: "Immersive Program", code: "SVI2401", credits: 14, description: "Program pembelajaran mendalam di lapangan agroindustri atau ekosistem kemitraan luar kampus." },
      { name: "Work Plan", code: "SVI2402", credits: 1, description: "Penyusunan target rincian kerja lapangan dan target luaran inovatif." }
    ],
    skillsLearned: ["Kemandirian rancangan rencana kerja imersif", "Penyusunan target luaran industri nyata", "Adaptasi lapangan berskala penuh"]
  },
  {
    semester: "Semester 8",
    focus: "Diseminasi Ilmiah & Evaluasi Sidang Proyek Akhir",
    courses: [
      { name: "Seminar", code: "SVI2403", credits: 1, description: "Pemaparan progres dan hasil penelitian proyek akhir di depan dewan penguji dan civitas akademika." },
      { name: "Laporan Proyek Akhir", code: "SVI2404", credits: 6, description: "Penulisan manuskrip skripsi terapan lisan-tertulis di hadapan dosen penguji dan dewan pembimbing." }
    ],
    skillsLearned: ["Diseminasi lisan forum seminar ilmiah", "Penyusunan dokumen teknis laporan karya ilmiah akhir", "Pertanggungjawaban klinis riset terapan"]
  }
];

export const facilities: FacilityItem[] = [
  {
    id: 1,
    name: "Buka bersama PTB",
    description: "Buka bersama di bulan ramadhan",
    category: "Fasilitas Lapangan",
    image: "/images/ptb 1 (1).jpeg"
  },
  {
    id: 2,
    name: "Smart Farming IoT Open Field",
    description: "Lahan terbuka pertanian presisi yang dilengkapi stasiun cuaca otomatis, sensor IoT untuk memonitor kelembaban tanah nirkabel, dan drone multispektral guna membaca cekaman klorofil daun.",
    category: "Pertanian Presisi",
    image: "/images/ptb 1 (2).jpeg"
  },
  {
    id: 3,
    name: "Laboratorium Pengujian Mutu Benih (Seed Lab)",
    description: "Uji daya berkecambah (germination room) dengan temperature control chambers, ruang pengeringan benih, alat pengukur kadar air inframerah, serta timbangan kemurnian analitis.",
    category: "Laboratorium",
    image: "/images/ptb 1 (3).jpeg"
  },
  {
    id: 4,
    name: "Unit Pengolahan Benih (Seed Processing Unit)",
    description: "Fasilitas pemrosesan benih pasca panen berskala percontohan, dilengkapi mesin seed cleaner air-screen separator, drum penyaing ukuran (gravity separator), serta liquid seed treater.",
    category: "Pabrikasi Terpadu",
    image: "/images/ptb 1 (4).jpeg"
  },
  {
    id: 5,
    name: "Kebun Percobaan Cikarawang IPB",
    description: "Lahan seluas 2 hektar khusus untuk uji multilokasi ketahanan varietas tanaman hortikultura (cabai, tomat, melon) serta budidaya pelestarian plasma nutfah leluhur.",
    category: "Fasilitas Lapangan",
    image: "/images/ptb 1 (5).jpeg"
  },
  {
    id: 6,
    name: "Laboratorium Bioteknologi & Kultur Jaringan",
    description: "Fasilitas steril laminating flow hood, autoklaf berteknologi tinggi, ruang kultur pertumbuhan berpencahayaan LED khusus, serta peralatan isolasi DNA dan PCR guna uji sidik kemurnian genetik.",
    category: "Laboratorium",
    image: "/images/ptb 1 (6).jpeg"
  },
  {
    id: 7,
    name: "Laboratorium Desain Percobaan & Multi-Komputer",
    description: "Dilengkapi dengan software analisis data statistika (SAS, SPSS, R-Studio) dan aplikasi bioinformatika penyejajaran genetik untuk membantu mahasiswa menghitung efektivitas persilangan.",
    category: "Analisis Data",
    image: "/images/ptb 1 (7).jpeg"
  },
  {
    id: 8,
    name: "Unit Penyimpanan Benih Khusus (Cold Storage)",
    description: "Ruang penyimpanan benih berpendingin udara konstan (suhu 15°C and kelembaban relatif 40-50%) guna melestarikan dan mempertahankan viabilitas vigor benih induk selama kurun waktu bertahun-tahun.",
    category: "Pabrikasi Terpadu",
    image: "/images/ptb 1 (8).jpeg"
  }
];

export const innovations: InnovationItem[] = [
  {
    id: 1,
    title: "Perakitan Cabai Hibrida",
    varietyName: "Cabai BONITA IPB",
    description: "Cabai hibrida tropika unggul berdaya hasil tinggi (mencapai 15-18 ton per hektar). Diperoleh dari persilangan induk lokal murni terseleksi, memiliki keunggulan adaptasi kuat di dataran rendah berhawa panas dan toleran alami terhadap kekeringan kronis.",
    year: "2024",
    image: "/images/ptb 1 (9).jpeg",
    features: [
      "Produktivitas buah 1.2 kg per pohon",
      "Kulit buah tebal (daya simpan transportasi panjang)",
      "Toleran cuaca ekstrem kering",
      "Kandungan capsaicin pedas sedang-tinggi"
    ]
  },
  {
    id: 2,
    title: "Perakitan Tomat Unggul Tahan Penyakit",
    varietyName: "Tomat TORA IPB",
    description: "Varietas tomat komersial yang dirakit khusus untuk ketahanan terhadap momok layu bakteri (Ralstonia solanacearum) di lahan berkelembaban tinggi. Memiliki buah berbentuk bulat lonjong berdaging tebal, cocok untuk pasokan segar maupun bahan baku industri.",
    year: "2025",
    image: "/images/ptb 1 (10).jpeg",
    features: [
      "Tahan penuh penyakit layu bakteri Ralstonia",
      "Buah matang serempak (efisiensi panen)",
      "Kadar brix kemanisan tinggi ( Brix > 6.0 )",
      "Cocok ditanam dataran rendah hingga madya"
    ]
  },
  {
    id: 3,
    title: "Pemanfaatan Teknologi Pertanian Presisi",
    varietyName: "Seed Production Smart Monitoring System",
    description: "Integrasi sistem sensor kelembaban nirkabel dan pengairan pintar (smart irrigation) di kebun produksi benih. Penggunaan penginderaan jauh drone pemetaan mulisespektral mendeteksi kesehatan serbukan sari tanaman jantan secara waktu nyata.",
    year: "2025",
    image: "/images/ptb 1 (11).jpeg",
    features: [
      "Mengurangi konsumsi air pengairan hingga 40%",
      "Prediksi tanggal panen akurat +/- 2 hari",
      "Deteksi stres tanaman dini sebelum tanaman layu",
      "Sinkronisasi puncak mekar serbuk sari jantan-betina"
    ]
  },
  {
    id: 4,
    title: "Nano-Coating Organik Pelindung Benih",
    varietyName: "EcoSeed Protector Coating",
    description: "Teknologi pelapis benih jagung dan padi menggunakan bahan polimer organik ramah lingkungan diperkaya ekstrak minyak atsiri tanaman pengusir hama bubuk beras (Sitophilus oryzae) selama penyimpanan.",
    year: "2026",
    image: "/images/ptb 1 (12).jpeg",
    features: [
      "Mencegah serangan rontok hama gudang 12 bulan",
      "Mempercapat masa perkecambahan lokal hingga 24 jam",
      "Bahan bio-degradable 100% aman untuk tanah",
      "Dilengkapi trace element mikro perangsang akar awal"
    ]
  }
];

export const careerProspects: CareerProspect[] = [
  {
    id: 1,
    title: "Pemulia Tanaman",
    role: "Plant Breeder",
    description: "Melakukan riset genetika tanaman, merancang skema emaskulasi dan penyerbukan silang buatan untuk perakitan varietas unggul komersial baru di industri perbenihan.",
    salaryRange: "Rp 8.000.000 - Rp 15.000.000",
    potentialEmployers: ["PT East West Seed Indonesia (Cap Panah Merah)", "Syngenta Indonesia", "PT Bisi International", "BRIN"]
  },
  {
    id: 2,
    title: "Spesialis Produksi Benih",
    role: "Seed Production Specialist",
    description: "Mengelola penanaman, pemeliharaan, rogueing silsilah tetua, dan menjalin kemitraan dengan petani penangkar benih untuk memproduksi benih komersil skala ribuan ton.",
    salaryRange: "Rp 7.000.000 - Rp 12.000.000",
    potentialEmployers: ["PT Sang Hyang Seri (Persero)", "PT Advanta Seeds", "PT DuPont Pioneer Indonesia", "Koperasi Produsen Perbenihan"]
  },
  {
    id: 3,
    title: "Analis Laboratorium QC Benih",
    role: "Seed Quality Control Officer",
    description: "Memimpin analisis pengujian kemurnian benih, kadar air, kekuatan vigor, serta uji kesehatan benih dari penyakit patogenik tular-benih (seed-borne diseases) sebelum label segel diterbitkan.",
    salaryRange: "Rp 6.000.000 - Rp 10.000.000",
    potentialEmployers: ["SGS Indonesia", "Balai Besar Standardisasi Instrumen Pertanian", "Laboratorium Internal Produsen Benih Swasta"]
  },
  {
    id: 4,
    title: "Pengawas Penerbit Sertifikat Benih",
    role: "Seed Certification Officer",
    description: "Mengaudit kesesuaian dokumen isolasi tanam, memeriksa kemurnian varietas di lapangan penangkar, serta memastikan silsilah kelas benih sesuai dengan aturan label resmi pemerintah.",
    salaryRange: "Rp 5.500.000 - Rp 9.500.000",
    potentialEmployers: ["BPSB (Balai Pengawasan & Sertifikasi Benih Pemerintah)", "Kementerian Pertanian RI", "Dinas Pertanian Provinsi"]
  },
  {
    id: 5,
    title: "Agronomis Pertanian Presisi",
    role: "Smart Farming Specialist",
    description: "Merawat dan mendesain implementasi instrumen sensor, drone deteksi, nutrisi nirkabel otomatis pada areal pengembangan varietas induk di greenhouse komersial.",
    salaryRange: "Rp 7.500.000 - Rp 13.000.000",
    potentialEmployers: ["Agrotech Startup", "Sayurbox R&D", "E-Fishery (Agri-division)", "Perkebunan Nusantara (PTPN)"]
  },
  {
    id: 6,
    title: "Wirausaha Penangkar Benih Mandiri",
    role: "Agribusiness Seed Entrepreneur",
    description: "Mendirikan usaha pendaftaran, pembudidayaan, sertifikasi, pelabelan, dan penjualan benih cabai, padi hias, melon premium bersertifikasi BPSB dengan hak perlindungan merek sendiri.",
    salaryRange: "Rp 10.000.000 - Rp 35.000.000+ (Profit)",
    potentialEmployers: ["Mendirikan CV/PT Mandiri Perbenihan", "Usaha Penangkaran Benih Hortikultura Lokal", "Distributor Utama Input Pertanian"]
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Polinasi Silang Cabai",
    category: "Breeding",
    image: "/images/ptb 1 (13).jpeg",
    description: "Mahasiswa mempraktekkan transfer tepung sari jantan ke kepala putik cabai betina yang telah di-emaskulasi di dalam Rumah Kaca."
  },
  {
    id: 2,
    title: "Analisis Kemurnian Benih",
    category: "Laboratory",
    image: "/images/ptb 1 (14).jpeg",
    description: "Menggunakan mikroskop stereo beresolusi tinggi untuk memisahkan benih murni, benih tanaman lain, dan kotoran fisik."
  },
  {
    id: 3,
    title: "Monitoring Smart Farming",
    category: "Field",
    image: "/images/ptb 1 (3).jpeg",
    description: "Uji coba monitoring indeks vegetasi klorofil pertanaman famili Solanaceae menggunakan multispektral di Kebun Cikarawang."
  },
  {
    id: 4,
    title: "Kultur Sel Antera Buah",
    category: "Laboratory",
    image: "/images/ptb 1 (6).jpeg",
    description: "Metode kultur jaringan haploid menggunakan kepala sari (antera) untuk memperoleh tanaman murni homozigot dalam satu generasi."
  },
  {
    id: 5,
    title: "Pemanenan Benih Melon Hibrida",
    category: "Student",
    image: "/images/ptb 1 (5).jpeg",
    description: "Kolaborasi mahasiswa tim penelitian terapan membelah buah melon jantan-betina hibrida hasil crossing mandiri."
  },
  {
    id: 6,
    title: "Uji Kecambah Bak Bakar Pasir",
    category: "Field",
    image: "/images/ptb 1 (4).jpeg",
    description: "Uji kekuatan tumbuh (vigor) benih jagung tropika di bawah kondisi tertekan media pasir basah tersaturasi."
  }
];

export const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: "Siti Aminah, S.Tr.P",
    role: "S.Tr.P Alumni Angkatan 2020",
    affiliation: "Junior Plant Breeder di PT East West Seed Indonesia",
    image: "/images/ptb 1 (13).jpeg",
    quote: "Di PTB IPB, saya belajar dari para praktisi industri yang luar biasa. 60% praktikum lapangan membuat saya sangat luwes saat masuk dunia kerja asli. Saya menguasai polinasi, alur sertifikasi BPSB, dan sekarang langsung dipercaya memegang blok pemuliaan tanaman mentimun hibrida hanya dalam 1 tahun setelah kelulusan!",
    category: "Alumni"
  },
  {
    id: 2,
    name: "Andi Wijaya",
    role: "Mahasiswa Semester 6",
    affiliation: "Ketua Himpunan Mahasiswa Perbenihan Vokasi IPB",
    image: "/images/ptb 1 (7).jpeg",
    quote: "Mengambil Program Studi PTB di Sekolah Vokasi IPB adalah keputusan terbaik. Laboratorium di sini berstandar industri dengan pengajar yang sangat membimbing. Kami tidak hanya belajar mendengarkan, tapi dikirim langsung untuk mengoperasikan drone pertanian IoT dan menguji benih asli bersertifikat nasional.",
    category: "Mahasiswa"
  },
  {
    id: 3,
    name: "Dr. Ir. Herwin Setiyanto",
    role: "Direktur Riset & Pengembangan",
    affiliation: "PT Sang Hyang Seri (Persero)",
    image: "/images/ptb 1 (11).jpeg",
    quote: "Kerja sama kami dengan Program Studi PTB Sekolah Vokasi IPB mengesankan. Mahasiswa magang yang dikirim ke kebun pemuliaan dan lab kami memiliki kompetensi teknis yang 'siap tempur'. They langsung paham asas isolasi penyerbukan, rogueing varietas menyimpang, and protokol pengawasan mutu.",
    category: "Mitra"
  }
];

export const news: NewsItem[] = [
  {
    id: 1,
    title: "IPB Launching Cabai BONITA IPB Generasi Terbaru Tahan Hama Antraknosa",
    category: "Inovasi & Riset",
    date: "02 Juni 2026",
    summary: "Tim peneliti dwi-dosen and asisten riset mahasiswa D4 PTB IPB meluncurkan pemutakhiran seleksi Cabai BONITA. Penambahan penanda PCR menunjukkan ekspresi tingkat resistensi tinggi terhadap infeksi jamur patek antraknosa.",
    image: "/images/ptb 1 (9).jpeg",
    link: "#news-1"
  },
  {
    id: 2,
    title: "Mahasiswa Vokasi PTB Juara 1 Nasional Kompetisi Inovasi Pertanian Presisi",
    category: "Prestasi Mahasiswa",
    date: "25 Mei 2026",
    summary: "Mengintegrasikan sistem IoT sensor kelembaban nirkabel dengan algoritma otomatisasi pembukaan atap naungan greenhouse pada fase polinasi cabai hibrida, menghantarkan tim mahasiswa menyabet medali emas kementerian.",
    image: "/images/ptb 1 (7).jpeg",
    link: "#news-2"
  },
  {
    id: 3,
    title: "Sosialisasi Teknologi Coating Benih Organik Bagi Kelompok Penangkar Binaan Bogor",
    category: "Pengabdian Masyarakat",
    date: "14 Mei 2026",
    summary: "Guna menekan tingginya rontok bibit kerdil akibat hama kumbang bubuk jagung, program studi PTB melangsungkan kuliah praktik pengabdian langsung cara pencampuran polimer selulosa organik ramah lingkungan petani lokal.",
    image: "/images/ptb 1 (12).jpeg",
    link: "#news-3"
  }
];

export const admissionRequirements: AdmissionRequirement[] = [
  {
    title: "Persyaratan Akademik",
    items: [
      "Lulusan SMA/SMK/MA Sederajat dari rumpun IPA, Agrokompleks, Kimia, Biologi atau Mekatronika.",
      "Lulusan SMK bidang Pertanian (Agribisnis Tanaman, Pemuliaan, atau Teknologi Benih) sangat diutamakan dan mendapat poin penilaian khusus.",
      "Tidak memiliki buta warna (parsial maupun total) dibuktikan dengan surat keterangan resmi dokter, dikarenakan intensitas pengerjaan pengamatan polinasi warna kelopak & pelabelan."
    ]
  },
  {
    title: "Jalur Pendaftaran",
    items: [
      "SNBP (Seleksi Nasional Berdasarkan Prestasi) - Berkas raport sekolah.",
      "SNBT (Seleksi Nasional Berdasarkan Tes) - Ujian UTBK tertulis nasional.",
      "USMI (Undangan Seleksi Masuk IPB Sekolah Vokasi) - Khusus kuota kemitraan sekolah vokasional.",
      "SM-IPB Mandiri Sekolah Vokasi - Ujian tulis mandiri IPB daring dan seleksi portofolio siswa berprestasi."
    ]
  }
];

export const tuitionFees: TuitionFee[] = [
  { category: "UKT Golongan 1 - 2", nominal: "Rp 500.000 - Rp 1.000.000", description: "Bantuan KIP Kuliah / Mahasiswa kriteria khusus pendapatan ekonomi terbatas." },
  { category: "UKT Golongan 3 - 4", nominal: "Rp 3.500.000 - Rp 5.500.000", description: "Sesuai rentang penghasilan orang tua / pendaftar jalur reguler nasional." },
  { category: "UKT Golongan 5 - 6", nominal: "Rp 6.500.000 - Rp 8.500.000", description: "Golongan pendapatan menengah ke atas tingkat regional." },
  { category: "UKT Golongan Mandiri", nominal: "Rp 9.500.000", description: "Khusus pendaftar jalur ujian mandiri Sekolah Vokasi IPB, tanpa dipungut uang pangkal gedung." }
];

export const contactInfo: ContactInfo = {
  office: "Program Studi Pemuliaan Tanaman dan Teknologi Benih, Sekolah Vokasi IPB",
  address: "Kampus IPB Gunung Gede, Jl. Kumbang No. 14, Babakan, Kota Bogor, Jawa Barat 16128, Indonesia",
  phone: "+62 (251) 8376845 / 8329101",
  email: "ptb-vokasi@apps.ipb.ac.id",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.48622152869!2d106.8049187!3d-6.5863266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c5c7bb74149b%3A0xe54e1ce01cb10dcf!2sSekolah%20Vokasi%20IPB!5e0!3m2!1sid!2sid!4v1700000000000"
};

export const breedingWorkflow = [
  {
    step: 1,
    title: "Eksplorasi Plasma Nutfah",
    desc: "Mencari sumber genotipe induk dengan sifat unggul unik seperti tahan penyakit atau rasa buah manis.",
    icon: "Search"
  },
  {
    step: 2,
    title: "Kastrasi & Emaskulasi",
    desc: "Membuang kelopak dan kepala sari bunga jantan calon induk betina untuk mencegah penyerbukan sendiri.",
    icon: "Scissors"
  },
  {
    step: 3,
    title: "Hibridisasi (Polinasi Silang)",
    desc: "Mentransfer langsung tepung sari matang dari tetua jantan terpilih ke kepala putik induk betina.",
    icon: "Sparkles"
  },
  {
    step: 4,
    title: "Isolasi & Pembungkusan",
    desc: "Membungkus bunga kawin dengan kantong khusus agar terhindar dari serbuk sari asing liar terbawa angin.",
    icon: "ShieldAlert"
  },
  {
    step: 5,
    title: "Seleksi Genotipe Keturunan",
    desc: "Menyeleksi anakan F1, F2 hingga memperoleh galur murni stabil yang mengombinasikan keunggulan kedua tetua.",
    icon: "GitBranch"
  }
];

export const seedWorkflow = [
  {
    step: 1,
    title: "Pemanenan Buah Induk",
    desc: "Menyortir hasil panen buah jantan-betina hibrida yang telah mencapai tingkat ketuaan fisiologis prima.",
    icon: "Container"
  },
  {
    step: 2,
    title: "Ekstraksi & Pencucian",
    desc: "Memisahkan bijih benih dari daging buah, lendir, atau sekam pembungkus luar secara higienis.",
    icon: "RotateCw"
  },
  {
    step: 3,
    title: "Curing & Pengeringan",
    desc: "Menjemur atau mengeringkan benih dalam box drayer otomatis hingga mencapai kadar air aman (8-11%).",
    icon: "Sun"
  },
  {
    step: 4,
    title: "Uji Mutu Laboratorium",
    desc: "Melakukan pengetesan sampel kadar air, kemurnian fisik, daya kecambah, serta vigor kekuatan benih.",
    icon: "FlaskConical"
  },
  {
    step: 5,
    title: "Sertifikasi BPSB & Pelabelan",
    desc: "Pengajuan segel label sertifikat warna biru (Benih Sebar) setelah melampaui kelayakan uji mutu.",
    icon: "FileCheck"
  },
  {
    step: 6,
    title: "Seed Coating & Packing",
    desc: "Pemberian pelindung fungisida tipis dan pengemasan kedap udara alumunium foil siap edar ke pasar.",
    icon: "Package"
  }
];
