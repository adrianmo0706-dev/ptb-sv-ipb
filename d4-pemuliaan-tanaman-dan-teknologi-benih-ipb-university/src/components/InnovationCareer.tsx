import { useState } from 'react';
import { innovations, careerProspects } from '../data/programData';
import { 
  Award, Brain, Landmark, ChevronRight, Coins, 
  Sparkles, ShieldCheck, Microscope, CircleCheck, Compass, Briefcase 
} from 'lucide-react';

export default function InnovationCareer() {
  const [activeIno, setActiveIno] = useState(0);

  return (
    <section id="inovasi" className="py-20 bg-gradient-to-b from-[#f4fcf6] to-white dark:from-[#071f14] dark:to-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==============================================
            SECTION 1: RESEARCH & INNOVATION UNGGULAN
           ============================================== */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Pusat Unggulan Riset Vokasi
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight font-display">
            Inovasi Terapan & Perakitan Varietas Unggul
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
            Karya nyata dosen dan asisten riset mahasiswa PTB IPB yang telah dipekerjakan resmi di tingkat nasional
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Innovation Interlocking Dashboard Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-28">
          
          {/* Left list selector (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display font-extrabold text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-widest pl-3 border-l-2 border-emerald-500 mb-6">
              Pilih Inovasi & Hasil Varietas IPB
            </h3>

            <div className="space-y-3">
              {innovations.map((ino, idx) => {
                const isActive = idx === activeIno;
                return (
                  <button
                    key={ino.id}
                    onClick={() => setActiveIno(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between ${
                      isActive 
                        ? 'bg-white dark:bg-gray-900 border-emerald-500/30 shadow-md ring-1 ring-emerald-500/15' 
                        : 'bg-transparent border-gray-150 dark:border-gray-850 hover:bg-white/45 dark:hover:bg-gray-900/35'
                    }`}
                    id={`innovation-selector-${idx}`}
                  >
                    <div className="space-y-1 pr-4">
                      <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 block uppercase">
                        KARYA TERAPAN RISET ({ino.year})
                      </span>
                      <span className="block font-display font-black text-sm text-gray-850 dark:text-white uppercase tracking-tight">
                        {ino.varietyName}
                      </span>
                      <span className="block text-xs font-sans text-gray-500 dark:text-gray-450 truncate max-w-[2400px]">
                        {ino.title}
                      </span>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${isActive ? 'translate-x-1 text-emerald-500' : ''}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Detailed Showcase Frame (7 cols) */}
          <div className="lg:col-span-7" id="innovation-details-display">
            <div className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-3xl border border-gray-200/50 dark:border-gray-800 shadow-xl space-y-6 relative overflow-hidden">
              
              {/* Image Banner */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-gray-50 shadow-inner">
                <img
                  src={innovations[activeIno].image}
                  alt={innovations[activeIno].varietyName}
                  className="w-full h-full object-cover select-none filter brightness-95"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Year badge */}
                <div className="absolute top-4 right-4 px-4 py-1.5 bg-yellow-500 text-gray-950 font-mono font-bold text-[10px] tracking-widest uppercase rounded-lg shadow-sm">
                  LAUNCHING {innovations[activeIno].year}
                </div>
              </div>

              {/* Descriptions & Specs */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-extrabold font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
                    {innovations[activeIno].title}
                  </span>
                  <h4 className="font-display font-black text-xl sm:text-2xl text-gray-955 dark:text-white uppercase leading-none">
                    {innovations[activeIno].varietyName}
                  </h4>
                </div>

                <p className="font-sans text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
                  {innovations[activeIno].description}
                </p>

                {/* Key feature bullets */}
                <div className="border-t border-gray-100 dark:border-gray-850 pt-4">
                  <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block mb-3">
                    Parameter Keunggulan Hasil Mutu Uji:
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {innovations[activeIno].features.map((feature) => (
                      <div key={feature} className="flex items-center space-x-2.5">
                        <CircleCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="font-sans text-xs font-semibold text-gray-700 dark:text-gray-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              
              {/* Background decorative watermark */}
              <div className="absolute bottom-0 right-0 opacity-5 -translate-x-4 translate-y-4">
                <Microscope className="w-32 h-32 text-gray-400" />
              </div>

            </div>
          </div>

        </div>

        {/* ==============================================
            SECTION 2: CAREER PROSPECTS PINTAR
           ============================================== */}
        <div id="karir" className="pt-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
              Proyeksi Karir Lulusan
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight font-display">
              Prospek Kerja & Lapangan Karir Lulusan S.Tr.P
            </h2>
            <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
              Lulusan dibekali sertifikat BNSP siap mengisi peranan esensial di produsen benih multinasional maupun wirausaha mandiri
            </p>
            <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
          </div>

          {/* Career Grid mapping the 6 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {careerProspects.map((career) => (
              <div 
                key={career.id}
                className="group bg-white dark:bg-gray-900 p-6 rounded-2.5xl border border-gray-150 dark:border-gray-800 shadow-3xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                id={`career-card-${career.id}`}
              >
                
                <div className="space-y-4">
                  {/* Title Block */}
                  <div className="border-b border-gray-100 dark:border-gray-850 pb-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-extrabold text-base text-gray-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {career.title}
                      </h3>
                      <span className="text-[10px] font-mono font-bold text-emerald-500 tracking-wider">
                        PROFESI: {career.role}
                      </span>
                    </div>
                    <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl group-hover:scale-105 transition-transform shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body description */}
                  <p className="font-sans text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed text-justify">
                    {career.description}
                  </p>
                </div>

                {/* Foot indicators: estimated salary / hires */}
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850 space-y-3 bg-gray-50 dark:bg-gray-950/50 p-4 rounded-xl">
                  {/* Salary Indicator */}
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-gray-400 dark:text-gray-400 font-semibold uppercase text-[10px] tracking-wider flex items-center space-x-1.5">
                      <Coins className="w-3.5 h-3.5 text-yellow-500" />
                      <span>Rentang Gaji Industri</span>
                    </span>
                    <span className="font-display font-extrabold text-gray-850 dark:text-white text-xs">
                      {career.salaryRange}
                    </span>
                  </div>

                  {/* Potential Hires */}
                  <div className="space-y-1 text-xs font-sans">
                    <span className="text-gray-400 dark:text-gray-450 font-semibold uppercase text-[10px] tracking-wider">
                      Target Rekrutmen & Penempatan:
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {career.potentialEmployers.map((emp) => (
                        <span 
                          key={emp}
                          className="text-[9px] font-medium font-sans px-2 py-0.5 rounded-full bg-white dark:bg-gray-900 border border-gray-200/55 dark:border-gray-800 text-gray-600 dark:text-gray-300"
                        >
                          {emp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
