import { useState, useEffect } from 'react';
import { ArrowRight, Leaf, Beaker, Cpu, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "/images/backrop%20PTB%202.png",
      mobileImage: "/images/Backdrop%20PTB%20potrait.png",
      title: "Greenhouse Hibridisasi",
      subtitle: "Persilangan Terkontrol",
      desc: "Laboratorium hidup tempat mahasiswa mempraktekkan langsung emaskulasi dan transfer tepung sari hibrida."
    },
    {
      id: 2,
      image: "/images/backrop%20PTB%202.png",
      mobileImage: "/images/Backdrop%20PTB%20potrait.png",
      title: "Teknologi Benih Unggul",
      subtitle: "Kualitas & Mutu Laboratorium",
      desc: "Pengujian daya kecambah, analisis vigor sel, dan formulasi seed coating berstandar internasional ISTA."
    },
    {
      id: 3,
      image: "/images/backrop%20PTB%202.png",
      mobileImage: "/images/Backdrop%20PTB%20potrait.png",
      title: "Pertanian Presisi (Smart Farming)",
      subtitle: "Teknologi Otomasi Modern",
      desc: "Implementasi sensor kelembaban nirkabel, drone multispektral, dan manajemen agroteknologi pintar."
    },
    {
      id: 4,
      image: "/images/backrop%20PTB%202.png",
      mobileImage: "/images/Backdrop%20PTB%20potrait.png",
      title: "Riset Adaptasi Tropika",
      subtitle: "Kedaulatan Ketahanan Pangan",
      desc: "Perakitan varietas baru tahan cekaman ekstrem untuk mengamankan kebutuhan nutrisi di masa depan."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="beranda" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      
      {/* Background Images */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === activeSlide ? 'opacity-60 scale-100' : 'opacity-0 scale-105'
          } transform duration-[2000ms]`}
        >
          {/* Mobile Image (Portrait) */}
          <img
            src={slide.mobileImage}
            alt={slide.title}
            className="w-full h-full object-cover block md:hidden"
            referrerPolicy="no-referrer"
          />
          {/* Laptop / Desktop Image (Landscape) */}
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover hidden md:block"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
        </div>
      ))}

      {/* Decorative Particle Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-emerald-500/10 rounded-full filter blur-3xl animate-bounce" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-emerald-600/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />

      {/* Hero Content Overlay */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10 select-none">
        
        {/* Department Badge */}
        <div className="inline-flex items-center space-x-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 px-4 py-2 rounded-full mb-6 transform hover:scale-105 transition-all">
          <Leaf className="w-4 h-4 text-emerald-400" />
          <span className="font-sans font-bold text-xs tracking-wider text-emerald-300 uppercase">
            Sarjana Terapan D4 Vokasi IPB
          </span>
        </div>

        {/* Hero Headings */}
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-none mb-4 uppercase">
          Pemuliaan Tanaman <br />
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-yellow-300 bg-clip-text text-transparent">
            dan Teknologi Benih
          </span>
        </h1>
        
        <p className="max-w-3xl mx-auto font-sans font-medium text-base sm:text-lg md:text-xl text-gray-200 mb-10 leading-relaxed">
          Mencetak Ahli Pemuliaan Tanaman dan Teknologi Benih untuk Mendukung Ketahanan Pangan Indonesia
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12 animate-fade-in-up">
          <a
            href="#profil"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-sm tracking-wide shadow-lg shadow-emerald-950/30 hover:scale-[1.02] hover:-translate-y-0.5 transition-all group"
            id="cta-pelajari"
          >
            Pelajari Program Studi
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#kurikulum"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-sans font-semibold text-sm border border-white/20 hover:border-white/40 hover:-translate-y-0.5 hover:scale-[1.02] transition-all backdrop-blur-xs"
            id="cta-kurikulum"
          >
            Kurikulum D4
          </a>
          <a
            href="#galeri"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-[#d4af37] hover:bg-[#c5a880] text-[#052618] font-sans font-bold text-sm shadow-md hover:-translate-y-0.5 hover:scale-[1.02] transition-all"
            id="cta-galeri"
          >
            Galeri &amp; Unduhan
          </a>
        </div>

        {/* Quick Nav Themes Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-white/10">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setActiveSlide(idx)}
              className={`flex items-start text-left p-3 rounded-xl transition-all ${
                idx === activeSlide 
                  ? 'bg-white/10 ring-1 ring-emerald-400 shadow-md scale-102' 
                  : 'bg-transparent opacity-60 hover:opacity-100 hover:bg-white/5'
              }`}
              id={`slide-indicator-${idx}`}
            >
              <div className="mr-3 p-2 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                {idx === 0 && <Leaf className="w-4 h-4" />}
                {idx === 1 && <Beaker className="w-4 h-4" />}
                {idx === 2 && <Cpu className="w-4 h-4" />}
                {idx === 3 && <GraduationCap className="w-4 h-4" />}
              </div>
              <div className="hidden sm:block">
                <span className="block text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  {slide.subtitle}
                </span>
                <span className="block text-xs font-semibold font-display text-white truncate max-w-[130px]">
                  {slide.title}
                </span>
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* Manual Sliding Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white hover:text-emerald-400 border border-white/10 hidden md:block z-10"
        aria-label="Slide Sebelumnya"
        id="hero-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white hover:text-emerald-400 border border-white/10 hidden md:block z-10"
        aria-label="Slide Selanjutnya"
        id="hero-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] text-gray-50 dark:text-gray-950 fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,20.43,84.09,30.3,163.26,57.21,247.05,67.31,321.39,56.44Z"></path>
        </svg>
      </div>

    </section>
  );
}
