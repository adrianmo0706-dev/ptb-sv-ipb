import { CheckCircle2, ChevronRight, GraduationCap, Leaf, Sprout, Milestone } from 'lucide-react';
import { programProfile, programName, degree, institution } from '../data/programData';

export default function AboutSection() {
  return (
    <section id="profil" className="py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Profil Program Studi
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight">
            Mengenal Program Sarjana Terapan (D4) PTB IPB
          </h2>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Info and Description */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-bold text-2xl text-[#0c5132] dark:text-emerald-400">
              Membangun Kedaulatan Benih Nasional
            </h3>
            <p className="font-sans text-gray-600 dark:text-gray-300 text-sm leading-relaxed text-justify">
              {programProfile.description}
            </p>

            {/* Program Quick Profile Specs */}
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-sm space-y-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-gray-400 font-semibold uppercase">Gelar Akademik</span>
                  <span className="font-display font-bold text-sm text-gray-800 dark:text-white">Sarjana Terapan Pertanian (S.Tr.P)</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-emerald-0 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-gray-400 font-semibold uppercase">Akreditasi & Asosiasi</span>
                  <span className="font-display font-bold text-sm text-gray-800 dark:text-white">Unggul - Terakreditasi BAN-PT</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg bg-emerald-5px dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                  <Milestone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-gray-400 font-semibold uppercase">Kampus Utama Kuliah</span>
                  <span className="font-display font-bold text-sm text-gray-800 dark:text-white">Kampus Cikarawang & Gunung Gede, Bogor</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Interactive Competency Stack */}
          <div className="lg:col-span-7 space-y-4">
            <div className="border-l-4 border-emerald-500 pl-4 mb-6">
              <h4 className="font-display font-extrabold text-lg tracking-tight text-gray-900 dark:text-white uppercase">
                7 Pilar Kompetensi Inti Lulusan
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">
                Keahlian saksama yang dikuasai penuh oleh mahasiswa selama proses perkuliahan
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {programProfile.keyCompetencies.map((comp) => (
                <div 
                  key={comp.id}
                  className="group bg-white dark:bg-gray-900/60 p-5 rounded-2xl border border-gray-100 dark:border-gray-800/80 shadow-xs hover:shadow-md hover:border-emerald-500/20 hover:-translate-y-0.5 transition-all duration-300"
                  id={`competency-card-${comp.id}`}
                >
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                    <div className="space-y-1">
                      <h5 className="font-display font-bold text-sm text-gray-800 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {comp.title}
                      </h5>
                      <p className="font-sans text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                        {comp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Highlight Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#0c5132] to-[#073b24] border border-emerald-800/10 rounded-3xl p-8 text-white relative overflow-hidden shadow-sm">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 max-w-2xl text-center md:text-left">
              <h4 className="font-display font-extrabold text-lg sm:text-xl tracking-tight uppercase">
                Mendukung Kemandirian Pangan Melalui Benih Berkualitas
              </h4>
              <p className="text-xs text-emerald-100 opacity-90 max-w-xl">
                Benih unggul berkontribusi hingga 70% terhadap kenaikan produktivitas pertanian nasional. Jadilah bagian dari riset terapan unggulan kami.
              </p>
            </div>
            <a 
              href="#galeri" 
              className="inline-flex items-center space-x-2 bg-[#d4af37] hover:bg-[#c5a880] text-[#052618] font-sans font-bold text-xs tracking-wider uppercase px-6 py-3 rounded-xl shadow-md transition-all self-stretch sm:self-auto text-center justify-center shrink-0"
              id="cta-join-about"
            >
              <span>Jelajahi Galeri &amp; Unduhan</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          
          {/* Subtle Abstract Wave backgrounds */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full filter blur-3xl translate-x-12 -translate-y-12 shrink-0" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-500/10 rounded-full filter blur-2xl -translate-x-12 translate-y-12 shrink-0" />
        </div>

      </div>
    </section>
  );
}
