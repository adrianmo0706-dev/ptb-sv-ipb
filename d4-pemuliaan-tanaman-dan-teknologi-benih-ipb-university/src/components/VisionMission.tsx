import { ShieldAlert, BookOpen, Microscope, Share2, Award, HeartHandshake } from 'lucide-react';
import { vision, missions } from '../data/programData';

export default function VisionMission() {
  const icons = [
    <BookOpen className="w-5 h-5 text-emerald-700" />,
    <Microscope className="w-5 h-5 text-emerald-600" />,
    <HeartHandshake className="w-5 h-5 text-emerald-500" />,
    <Share2 className="w-5 h-5 text-emerald-400" />
  ];

  const missionTitles = [
    "Pendidikan Vokasi Adaptif",
    "Riset Terapan Inovatif",
    "Desiminasi & Edukasi",
    "Ekosistem Kemitraan Kokoh"
  ];

  return (
    <section className="py-20 bg-emerald-50/25 dark:bg-emerald-950/15 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Orientasi Strategis
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight">
            Visi & Misi Program Studi
          </h2>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Vision Block */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 border border-gray-200/50 dark:border-gray-800 p-8 sm:p-12 rounded-3xl shadow-sm mb-16 relative overflow-hidden text-center">
          <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500" />
          
          <div className="relative z-10 space-y-4">
            <div className="inline-flex p-3 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-2">
              <Award className="w-8 h-8" />
            </div>
            
            <h3 className="font-display font-black text-xl sm:text-2xl text-[#0c5132] dark:text-emerald-400 uppercase tracking-wider">
              VISI UTAMA PTB
            </h3>
            
            <p className="font-sans text-base sm:text-lg text-gray-700 dark:text-gray-200 italic leading-relaxed max-w-3xl mx-auto font-medium">
              &ldquo;{vision}&rdquo;
            </p>
          </div>

          {/* Background Decorator */}
          <div className="absolute right-0 bottom-0 opacity-5 dark:opacity-10 translate-x-12 translate-y-12">
            <Award className="w-64 h-64 text-gray-400" />
          </div>
        </div>

        {/* Mission Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="font-display font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white tracking-wider uppercase">
              MISI STRATEGIS KAMI
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans mt-1">
              Rumusan aksi nyata program studi dalam mewujudkan keunggulan tri dharma perguruan tinggi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missions.map((mission, idx) => (
              <div 
                key={mission.id}
                className="group relative bg-gray-50 dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-emerald-500/30 shadow-xs hover:shadow-md transition-all duration-300"
                id={`mission-card-${mission.id}`}
              >
                <div className="flex items-start space-x-4">
                  {/* Icon Block */}
                  <div className="p-3 rounded-xl bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 shadow-xs group-hover:scale-110 transition-transform">
                    {icons[idx] || <BookOpen className="w-5 h-5 text-emerald-500" />}
                  </div>

                  {/* Text Block */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold font-mono tracking-widest text-emerald-500 uppercase block">
                      MISI PROGRAM #0{mission.id}
                    </span>
                    <h4 className="font-display font-extrabold text-sm text-gray-900 dark:text-white uppercase tracking-wider">
                      {missionTitles[idx]}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                      {mission.statement}
                    </p>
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
