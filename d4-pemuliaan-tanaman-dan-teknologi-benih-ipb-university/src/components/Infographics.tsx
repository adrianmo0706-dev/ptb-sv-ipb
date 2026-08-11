import { useState } from 'react';
import { breedingWorkflow, seedWorkflow } from '../data/programData';
import { 
  Search, Scissors, Sparkles, ShieldAlert, GitBranch, 
  Container, RotateCw, Sun, FlaskConical, FileCheck, Package, 
  ChevronRight, Sprout, Info, Settings, ShieldCheck, Dna 
} from 'lucide-react';

export default function Infographics() {
  const [activeTab, setActiveTab] = useState<'breeding' | 'seed'>('breeding');
  const [activeBreedingStep, setActiveBreedingStep] = useState(0);
  const [activeSeedStep, setActiveSeedStep] = useState(0);

  // Map icon names to Lucide elements
  const getBreedingIcon = (iconName: string, active: boolean) => {
    const cls = `w-7 h-7 transition-all ${active ? 'scale-110 text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-emerald-500'}`;
    switch (iconName) {
      case "Search": return <Search className={cls} />;
      case "Scissors": return <Scissors className={cls} />;
      case "Sparkles": return <Sparkles className={cls} />;
      case "ShieldAlert": return <ShieldAlert className={cls} />;
      case "GitBranch": return <GitBranch className={cls} />;
      default: return <Sprout className={cls} />;
    }
  };

  const getSeedIcon = (iconName: string, active: boolean) => {
    const cls = `w-7 h-7 transition-all ${active ? 'scale-110 text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-emerald-500'}`;
    switch (iconName) {
      case "Container": return <Container className={cls} />;
      case "RotateCw": return <RotateCw className={cls} />;
      case "Sun": return <Sun className={cls} />;
      case "FlaskConical": return <FlaskConical className={cls} />;
      case "FileCheck": return <FileCheck className={cls} />;
      case "Package": return <Package className={cls} />;
      default: return <Sprout className={cls} />;
    }
  };

  // Extra instructional details to make the infographic ultra high-fidelity
  const breedingStepDetails = [
    {
      kategori: "Hulu Breeding",
      metodologi: "Eksplorasi Plasma Nutfah & Karakterisasi",
      alatBahan: "Global Positioning System (GPS), kamera data botani, tas penampung sampel, desikator silika gel.",
      tips: "Pastikan mengambil koordinat lintang-bujur dan data ketinggian (DPL) tempat tanaman liar/lokal ditemukan guna penyesuaian adaptasi asalnya."
    },
    {
      kategori: "Fase Pra-Silang",
      metodologi: "Kastrasi & Emaskulasi Organ Jantan",
      alatBahan: "Pinset bedah baja tahan karat, loupe (kaca pembesar) 10x, alkohol 70% steril.",
      tips: "Kastrasi dilakukan pada bunga kuncup (belum mekar). Keluarkan semua kepala sari jantan (anther) yang membengkak di kepala putik dengan sangat lembut tanpa melukai tangkai putik betina."
    },
    {
      kategori: "Fase Hibridisasi",
      metodologi: "Penyerbukan Silang Buatan (Polinasi)",
      alatBahan: "Kuas halus bulu kelinci, tabung reaksi pengumpul serbuk sari (pollen), jarum jahit steril.",
      tips: "Waktu polinasi paling efektif adalah pagi hari pukul 07:00 - 09:00 WIB saat kepala putik sedang berlendir lengket (reseptif tinggi) dan serbuk sari jantan matang merekah."
    },
    {
      kategori: "Fase Proteksi",
      metodologi: "Isolasi Kantong Pergamin/Kertas Khusus",
      alatBahan: "Kantong kertas pergamin tahan air, benang pengikat elastis, kartu label antiair (spidol permanen).",
      tips: "Tuliskan tanggal persilangan, nama induk betina x jantan (Induk Betina ♀ x Induk Jantan ♂), dan paraf operator pemulia secara jelas pada label segel pengikat."
    },
    {
      kategori: "Fase Evaluasi Silsilah",
      metodologi: "Pemurnian & Uji Segregasi Genotipe",
      alatBahan: "Software analisis statistika hortikultura, gel elektroforesis PCR, kit isolasi DNA daun.",
      tips: "Gunakan pendekatan pemuliaan molekuler (marker-assisted selection) pada anakan genotipe F1 untuk memverifikasi kebenaran pita DNA hibrida secara cepat."
    }
  ];

  const seedStepDetails = [
    {
      kategori: "Panen Presisi",
      metodologi: "Pemanenan Tingkat Ketuaan Fisiologis",
      alatBahan: "Gunting pangkas buah steril, keranjang aerasi plastik fleksibel, refractometer kemanisan buah.",
      tips: "Benih dipanen hanya saat buah penampung menguning merah sempurna (mencapai kadar bahan kering akumulasi puncak pada embrio biji)."
    },
    {
      kategori: "Pengolahan Basah",
      metodologi: "Ekstraksi Benih & Penghilangan Lendir",
      alatBahan: "Larutan asam klorida (HCl) 1% / larutan ragi fermipan, saringan nilon bertingkat.",
      tips: "Gunakan fermentasi ringan 24 jam dengan kultur ragi untuk membersihkan lendir pembatas luar (sarcotesta) pada biji tomat secara cepat tanpa memicu pecah dormansi."
    },
    {
      kategori: "Fase Curing Pasca-Panen",
      metodologi: "Pengeringan Perlahan Tingkat Kelembaban",
      alatBahan: "Seed Drying Room terkontrol sirkulasi kipas, thermo-hygrometer pengukur kelembaban udara.",
      tips: "Hindari menjemur benih di bawah terik matahari langsung secara frontal. Keringkan secara bertahap dalam ruangan bersuhu 32-35°C hingga mencapai kadar air 8-10%."
    },
    {
      kategori: "Fase Penjaminan Mutu (QC)",
      metodologi: "Analisis Fisik & Fisiologis Benih",
      alatBahan: "Germinator Cabinet (petri dish / kertas stensil), oven kelembaban kemurnian laboratorium.",
      tips: "Lakukan uji perkecambahan menggunakan metode UDK (Uji Di atas Kertas) atau UDKp (Antar Kertas) selama 7-14 hari untuk menghitung daya tumbuh normal benih."
    },
    {
      kategori: "Fase Regulasi Hukum",
      metodologi: "Pemeriksaan Lapangan Lapisan Pengawas",
      alatBahan: "Formulir pendaftaran sertifikat benih BPSB, segel tali timbal, label biru resmi.",
      tips: "Benih berlabel BIRU (Benih Sebar) harus memenuhi kriteria kemurnian fisik minimal 98% dan daya tumbuh perkecambahan tidak boleh kurang dari 80%."
    },
    {
      kategori: "Pengolahan Akhir",
      metodologi: "Seed Treatment & Pelapisan Alumunium Foil",
      alatBahan: "Mesin liquid seed coater hulu, plastik alumunium foil tiga lapis, thermal bag sealer.",
      tips: "Aplikasi fungisida tipis (spt metalaksil) berguna membentengi benih dari busuk semai akibat cendawan Pythium saat ditanam di kebun basah."
    }
  ];

  return (
    <section id="infografis" className="py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Teknologi & Alur Kerja
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight">
            Visualisasi Proses & Alur Kerja Terpadu
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
            Interaktif visualisasi dari awal perakitan jenis benih induk hingga lulus sertifikasi siap tanam petani
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Selection Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800 shadow-sm">
            <button
              onClick={() => setActiveTab('breeding')}
              className={`px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'breeding'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:text-emerald-500'
              }`}
              id="tab-infographic-breeding"
            >
              <Scissors className="w-4 h-4" />
              <span>Pemuliaan Tanaman</span>
            </button>
            <button
              onClick={() => setActiveTab('seed')}
              className={`px-5 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                activeTab === 'seed'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:text-emerald-500'
              }`}
              id="tab-infographic-seed"
            >
              <Package className="w-4 h-4" />
              <span>Teknologi Benih</span>
            </button>
          </div>
        </div>

        {/* Tab 1 Content: Plant Breeding Infographic */}
        {activeTab === 'breeding' && (
          <div className="space-y-10" id="infographic-breeding-content">
            
            {/* Horizontal Stepper */}
            <div className="grid grid-cols-5 gap-3 max-w-5xl mx-auto relative">
              
              {/* Connecting Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0 hidden md:block" />

              {breedingWorkflow.map((step, idx) => {
                const isActive = idx === activeBreedingStep;
                return (
                  <button
                    key={step.step}
                    onClick={() => setActiveBreedingStep(idx)}
                    className="group relative flex flex-col items-center text-center z-10 focus:outline-none focus:ring-0"
                    id={`breeding-step-trigger-${idx}`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-md transform group-hover:scale-105 duration-300 ${
                      isActive 
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-500/20' 
                        : 'bg-white dark:bg-gray-900 text-gray-500 border border-gray-100 dark:border-gray-800'
                    }`}>
                      {getBreedingIcon(step.icon, isActive)}
                    </div>
                    
                    {/* Number Pin badge */}
                    <div className={`absolute top-0 right-1/4 -translate-y-1/3 w-5 h-5 rounded-full border border-white dark:border-gray-900 text-[10px] font-bold font-mono flex items-center justify-center ${
                      isActive ? 'bg-yellow-400 text-gray-950 shadow-xs' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}>
                      {step.step}
                    </div>

                    <span className={`block text-[10px] font-display font-extrabold uppercase mt-3 tracking-wider max-w-[110px] line-clamp-1 truncate ${
                      isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400 group-hover:text-emerald-500'
                    }`}>
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Step Card Detailed Overview */}
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200/50 dark:border-gray-800 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-xl" />
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
                
                {/* Column Left */}
                <div className="md:col-span-7 space-y-5">
                  <div className="flex items-center space-x-3">
                    <span className="px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/10 text-[10px] font-bold font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                      {breedingStepDetails[activeBreedingStep]?.kategori}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">
                      Langkah {activeBreedingStep + 1} dari 5
                    </span>
                  </div>

                  <h3 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white uppercase leading-tight">
                    {breedingWorkflow[activeBreedingStep]?.title}
                  </h3>

                  <p className="font-sans text-sm text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                    {breedingWorkflow[activeBreedingStep]?.desc}
                  </p>

                  <div className="p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-850 space-y-3">
                    <h4 className="font-display font-bold text-xs text-gray-800 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                      <Settings className="w-4 h-4 text-emerald-500" />
                      <span>Alat, Bahan & Laboratorium Terkait</span>
                    </h4>
                    <p className="font-sans text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {breedingStepDetails[activeBreedingStep]?.alatBahan}
                    </p>
                  </div>
                </div>

                {/* Column Right (Action tips / Bio) */}
                <div className="md:col-span-5 space-y-4 pt-4 md:pt-0">
                  <div className="p-5 bg-gradient-to-br from-[#0c5132] to-[#073b24] border border-emerald-950/20 text-white rounded-2xl shadow-sm space-y-4">
                    <div className="flex items-center space-x-2 border-b border-white/20 pb-2">
                      <Info className="w-4 h-4 text-yellow-400 shrink-0" />
                      <span className="font-display font-extrabold text-xs tracking-wider uppercase text-yellow-400">
                        Protokol Pemulia Profesional
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-emerald-300 font-bold tracking-widest block font-mono">
                        TAHAPAN TEKNIS:
                      </span>
                      <p className="text-xs font-display font-semibold text-gray-100">
                        {breedingStepDetails[activeBreedingStep]?.metodologi}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-emerald-300 font-bold tracking-widest block font-mono">
                        STANDAR MAHASISWA IPB:
                      </span>
                      <p className="text-xs font-sans text-emerald-100 leading-relaxed text-justify italic">
                        &ldquo;{breedingStepDetails[activeBreedingStep]?.tips}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Tab 2 Content: Seed Technology Infographic */}
        {activeTab === 'seed' && (
          <div className="space-y-10" id="infographic-seed-content">
            
            {/* Horizontal Stepper */}
            <div className="grid grid-cols-6 gap-2 max-w-5xl mx-auto relative">
              
              {/* Connecting Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0 hidden md:block" />

              {seedWorkflow.map((step, idx) => {
                const isActive = idx === activeSeedStep;
                return (
                  <button
                    key={step.step}
                    onClick={() => setActiveSeedStep(idx)}
                    className="group relative flex flex-col items-center text-center z-10 focus:outline-none focus:ring-0"
                    id={`seed-step-trigger-${idx}`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-md transform group-hover:scale-105 duration-300 ${
                      isActive 
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-500/20' 
                        : 'bg-white dark:bg-gray-900 text-gray-500 border border-gray-100 dark:border-gray-800'
                    }`}>
                      {getSeedIcon(step.icon, isActive)}
                    </div>
                    
                    {/* Number Pin badge */}
                    <div className={`absolute top-0 right-1/4 -translate-y-1/3 w-5 h-5 rounded-full border border-white dark:border-gray-900 text-[10px] font-bold font-mono flex items-center justify-center ${
                      isActive ? 'bg-yellow-400 text-gray-950 shadow-xs' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}>
                      {step.step}
                    </div>

                    <span className={`block text-[10px] font-display font-extrabold uppercase mt-3 tracking-wider max-w-[110px] line-clamp-1 truncate ${
                      isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-500 dark:text-gray-400 group-hover:text-emerald-500'
                    }`}>
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Step Card Detailed Overview */}
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200/50 dark:border-gray-800 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-xl" />
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
                
                {/* Column Left */}
                <div className="md:col-span-7 space-y-5">
                  <div className="flex items-center space-x-3">
                    <span className="px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/10 text-[10px] font-bold font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                      {seedStepDetails[activeSeedStep]?.kategori}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">
                      Langkah {activeSeedStep + 1} dari 6
                    </span>
                  </div>

                  <h3 className="font-display font-black text-xl sm:text-2xl text-gray-900 dark:text-white uppercase leading-tight">
                    {seedWorkflow[activeSeedStep]?.title}
                  </h3>

                  <p className="font-sans text-sm text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                    {seedWorkflow[activeSeedStep]?.desc}
                  </p>

                  <div className="p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-850 space-y-3">
                    <h4 className="font-display font-bold text-xs text-gray-800 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                      <Settings className="w-4 h-4 text-emerald-500" />
                      <span>Alat, Mesin & Lab Terkait</span>
                    </h4>
                    <p className="font-sans text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                      {seedStepDetails[activeSeedStep]?.alatBahan}
                    </p>
                  </div>
                </div>

                {/* Column Right (Action tips / Bio) */}
                <div className="md:col-span-5 space-y-4 pt-4 md:pt-0">
                  <div className="p-5 bg-gradient-to-br from-[#0c5132] to-[#073b24] border border-emerald-950/20 text-white rounded-2xl shadow-sm space-y-4">
                    <div className="flex items-center space-x-2 border-b border-white/20 pb-2">
                      <Info className="w-4 h-4 text-yellow-400 shrink-0" />
                      <span className="font-display font-extrabold text-xs tracking-wider uppercase text-yellow-400">
                        Protokol Pengawas Mutu Benih
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-emerald-300 font-bold tracking-widest block font-mono">
                        TAHAPAN TEKNIS:
                      </span>
                      <p className="text-xs font-display font-semibold text-gray-100">
                        {seedStepDetails[activeSeedStep]?.metodologi}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-emerald-300 font-bold tracking-widest block font-mono">
                        STANDAR MAHASISWA IPB:
                      </span>
                      <p className="text-xs font-sans text-emerald-100 leading-relaxed text-justify italic">
                        &ldquo;{seedStepDetails[activeSeedStep]?.tips}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
