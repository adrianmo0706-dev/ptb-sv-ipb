import { contactInfo } from '../data/programData';
import { MapPin, Phone, Mail, Leaf, GraduationCap, Globe, Clock, ChevronUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#072416] dark:bg-black text-gray-300 relative border-t border-white/5 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/10 pb-12">
          
          {/* Column 1 (4 cols): Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white shadow-md">
                <Leaf className="w-6 h-6 text-yellow-400" />
                <GraduationCap className="w-5 h-5 text-white/50 translate-x-3 translate-y-3 absolute" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xs sm:text-sm text-white tracking-widest uppercase mb-0.5">
                  PTB IPB UNIVERSITY
                </span>
                <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-wider font-bold">
                  SEKOLAH VOKASI IPB
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-400 leading-relaxed text-justify">
              Pendidikan Sarjana Terapan Unggul di Indonesia yang mengkhusukan diri pada integrasi sains pemuliaan varietas hibrida tahan perubahan iklim serta teknologi pengujian mutu benih.
            </p>

            {/* Quick social media icons mockup */}
            <div className="flex items-center space-x-3 pt-2">
              {['Instagram', 'Twitter', 'YouTube', 'LinkedIn'].map((sm) => (
                <span 
                  key={sm}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[10px] font-mono hover:text-emerald-400 transition-colors uppercase tracking-widest cursor-pointer"
                >
                  {sm}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2 (4 cols): Physical Contacts */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-emerald-400 pb-2 border-b border-white/10">
              Sekretariat Program Studi
            </h4>

            <div className="space-y-3 text-xs">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-bold text-white uppercase text-[10px] tracking-wide font-mono">Alamat Kampus:</span>
                  <p className="text-gray-400 leading-relaxed">{contactInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-bold text-white uppercase text-[10px] tracking-wide font-mono">Telepon Kantor:</span>
                  <p className="text-gray-400 leading-none">{contactInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-bold text-white uppercase text-[10px] tracking-wide font-mono">Surat Elektronik (Email):</span>
                  <p className="text-gray-400 leading-none hover:text-emerald-400 transition-colors cursor-pointer">{contactInfo.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3 (4 cols): Map Embed */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-emerald-400 pb-2 border-b border-white/10">
              Peta Lokasi Sekolah Vokasi
            </h4>

            <div className="w-full aspect-[16/10] bg-gray-900 rounded-2xl overflow-hidden border border-white/10 relative shadow-inner">
              <iframe
                title="Peta Sekolah Vokasi IPB"
                src={contactInfo.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="grayscale opacity-75 contrast-125 focus:outline-none"
              ></iframe>
              <div className="absolute bottom-2 left-2 px-3 py-1 bg-black/80 rounded-lg text-[9px] uppercase tracking-wider font-semibold font-mono text-emerald-400 backdrop-blur-3xs border border-white/10 pointer-events-none">
                Gg. Kumbang, Bogor
              </div>
            </div>
          </div>

        </div>

        {/* Footer Base */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <div className="text-center md:text-left space-y-1">
            <p className="font-sans">
              &copy; {currentYear} IPB University. Hak Cipta Dilindungi Undang-Undang.
            </p>
            <p className="text-[10px] text-gray-600">
              Dikembangkan oleh Departemen Humas D4 Pemuliaan Tanaman dan Teknologi Benih, Sekolah Vokasi IPB.
            </p>
          </div>

          {/* Back to top selector */}
          <button
            onClick={handleScrollToTop}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:text-emerald-400 text-white rounded-xl flex items-center space-x-1.5 transition-all text-[10px] font-mono uppercase tracking-widest cursor-pointer select-none"
            aria-label="Kembali ke Atas"
            id="back-to-top"
          >
            <span>Navigasi Atas</span>
            <ChevronUp className="w-4 h-4 text-emerald-400" />
          </button>
        </div>

      </div>
    </footer>
  );
}
