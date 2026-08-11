import { useState } from 'react';
import { facilities } from '../data/programData';
import { FlaskConical, Filter, Milestone, ChevronRight, Container } from 'lucide-react';

export default function Facilities() {
  const [filter, setFilter] = useState<string>('Semua');

  const categories = ['Semua', 'Fasilitas Lapangan', 'Laboratorium', 'Pertanian Presisi', 'Pabrikasi Terpadu'];

  const filteredFacilities = filter === 'Semua' 
    ? facilities 
    : facilities.filter(f => f.category === filter);

  return (
    <section id="fasilitas" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Sarana Penelitian & Praktek
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight">
            Dokumentasi PTB
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
            Infrastruktur prima penunjang riset perakitan varietas baru dan pengujian vigor benih berstandar tinggi
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filter Categories */}
        <div className="flex justify-center mb-10">
          <div className="flex flex-wrap justify-center items-center gap-2 bg-gray-50 dark:bg-gray-950 p-1.5 rounded-2xl border border-gray-150 dark:border-gray-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-emerald-500 hover:bg-gray-100 dark:hover:bg-gray-850'
                }`}
                id={`facility-filter-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFacilities.map((fac) => (
            <div 
              key={fac.id}
              className="group bg-gray-50 dark:bg-gray-950 rounded-2xl border border-gray-150 dark:border-gray-850 shadow-3xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
              id={`facility-card-${fac.id}`}
            >
              
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <img
                  src={fac.image}
                  alt={fac.name}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 duration-500 filter brightness-95"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating category badge */}
                <span className="absolute top-3 left-3 px-3 py-1 bg-emerald-600/95 text-white font-mono font-bold text-[9px] uppercase tracking-widest rounded-lg shadow-sm">
                  {fac.category}
                </span>
              </div>

              {/* Informative description */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-sm sm:text-base text-gray-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {fac.name}
                  </h3>
                  <p className="font-sans text-xs text-gray-500 dark:text-gray-400 leading-relaxed text-justify line-clamp-4">
                    {fac.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-850 pt-3 flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                    SV IPB UNIVERSITY
                  </span>
                  <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase font-display group-hover:translate-x-1 transition-transform">
                    <span>Lihat Lab</span>
                    <ChevronRight className="w-4.5 h-4.5" />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
