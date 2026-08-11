import { advantages } from '../data/programData';
import { Award, FileSpreadsheet, Container, FlaskConical, Handshake, Leaf, Milestone, ShieldCheck } from 'lucide-react';

export default function Advantages() {
  
  // Render corresponding icon elements based on advantages configurations
  const getIcon = (iconName: string) => {
    const cls = "w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-350";
    switch (iconName) {
      case "Award": return <Award className={cls} />;
      case "FileSpreadsheet": return <FileSpreadsheet className={cls} />;
      case "Container": return <Container className={cls} />;
      case "FlaskConical": return <FlaskConical className={cls} />;
      case "Handshake": return <Handshake className={cls} />;
      case "Leaf": return <Leaf className={cls} />;
      default: return <ShieldCheck className={cls} />;
    }
  };

  return (
    <section id="unggulan" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Keunggulan Program
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight">
            Mengapa Memilih Pemuliaan Tanaman & Teknologi Benih IPB?
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
            Kombinasi sains terapan tercanggih, kemitraan global, dan prospek masa depan yang cemerlang
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((adv) => (
            <div 
              key={adv.id}
              className="group bg-gray-50 dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-emerald-500/20 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              id={`advantage-card-${adv.id}`}
            >
              <div className="space-y-4">
                {/* Floating Icon Box */}
                <div className="p-3 bg-white dark:bg-gray-900 rounded-xl w-12 h-12 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shadow-3xs group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950 transition-colors">
                  {getIcon(adv.iconName)}
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base text-gray-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {adv.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed text-justify">
                    {adv.description}
                  </p>
                </div>
              </div>

              {/* Decorative Index Label */}
              <div className="text-right mt-6 border-t border-gray-100 dark:border-gray-850 pt-2 text-[10px] font-mono font-bold text-gray-300 dark:text-gray-700">
                0{adv.id} / SEED TECH ADVANTAGE
              </div>
            </div>
          ))}
        </div>

        {/* Strategic Partnerships Section */}
        <div className="mt-20 border-t border-gray-100 dark:border-gray-850 pt-12 text-center">
          <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 tracking-widest uppercase block mb-6">
            Kolaborasi Kerja Sama Industri & Instansi Binaan Resmi
          </span>
          
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-50 dark:opacity-45 hover:opacity-75 transition-opacity duration-300">
            <div className="flex items-center space-x-2 grayscale">
              <Leaf className="w-5 h-5 text-emerald-600" />
              <span className="font-display font-black text-sm tracking-widest text-[#0c5132] dark:text-white uppercase">EAST WEST SEED</span>
            </div>
            <div className="flex items-center space-x-1 grayscale">
              <span className="font-display font-black text-sm tracking-widest text-[#0c5132] dark:text-white uppercase">SYNGENTA AGRI</span>
            </div>
            <div className="flex items-center space-x-2 grayscale">
              <span className="font-display font-extrabold text-sm text-[#0c5132] dark:text-white uppercase">SANG HYANG SERI</span>
            </div>
            <div className="flex items-center space-x-2 grayscale">
              <span className="font-display font-black text-sm tracking-widest text-[#0c5132] dark:text-white uppercase">BRIN RI</span>
            </div>
            <div className="flex items-center space-x-2 grayscale">
              <span className="font-display font-black text-sm tracking-widest text-emerald-600 dark:text-white uppercase">KEMENTAN BPSB</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
