import { news } from '../data/programData';
import { Calendar, Tag, ArrowRight, BookOpen } from 'lucide-react';

export default function NewsSection() {
  return (
    <section className="py-20 bg-emerald-50/25 dark:bg-[#052114]/20 border-t border-gray-100 dark:border-gray-850 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Warta & Liputan Terkini
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight font-display">
            Kabar & Aktivitas Kampus PTB IPB
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
            Ikuti berbagai perkembangan riset terapan terbaru, medali prestasi mahasiswa, dan seminar teknologi perbenihan nasional
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <div 
              key={item.id}
              className="group bg-white dark:bg-gray-900 rounded-2.5xl border border-gray-150 dark:border-gray-800 shadow-3xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
              id={`news-card-${item.id}`}
            >
              
              {/* Image banner */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-50">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating category */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#0c5132]/95 text-white font-mono font-bold text-[9px] uppercase tracking-widest rounded-lg shadow-sm">
                  {item.category}
                </span>
              </div>

              {/* Text summaries */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                
                <div className="space-y-2">
                  
                  {/* Date Block */}
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>LIPUTAN • {item.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-sm sm:text-base text-gray-955 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="font-sans text-xs text-gray-500 dark:text-gray-400 leading-relaxed text-justify line-clamp-4">
                    {item.summary}
                  </p>

                </div>

                {/* Read Link footer */}
                <div className="border-t border-gray-100 dark:border-gray-850 pt-3 flex items-center justify-between text-xs font-semibold">
                  <span className="text-[9px] font-mono font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest flex items-center space-x-1">
                    <BookOpen className="w-3 h-3 text-emerald-500" />
                    <span>PUBLIKASI SV IPB</span>
                  </span>
                  
                  <a 
                    href={item.link} 
                    className="inline-flex items-center text-emerald-600 dark:text-emerald-400 font-display group-hover:translate-x-1 transition-transform cursor-pointer"
                    id={`news-link-${item.id}`}
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </a>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
