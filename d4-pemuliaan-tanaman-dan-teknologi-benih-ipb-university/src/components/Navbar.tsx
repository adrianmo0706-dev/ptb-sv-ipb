import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Leaf, GraduationCap } from 'lucide-react';
import PtbLogo from './PtbLogo';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Profil & Visi", href: "#profil" },
    { name: "Unggulan", href: "#unggulan" },
    { name: "Infografis", href: "#infografis" },
    { name: "Kurikulum", href: "#kurikulum" },
    { name: "Dokumentasi PTB", href: "#fasilitas" },
    { name: "Inovasi", href: "#inovasi" },
    { name: "Karir", href: "#karir" },
    { name: "Chants", href: "#chants" },
    { name: "Galeri & Unduhan", href: "#galeri" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/98 dark:bg-gray-900/98 shadow-sm border-b border-gray-100 dark:border-gray-800 py-3.5 backdrop-blur-md' 
        : 'bg-white/90 dark:bg-gray-950/90 shadow-2xs py-4.5 border-b border-gray-100 dark:border-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Brand IPB Vokasi */}
          <a href="#beranda" className="flex items-center space-x-3.5 group animate-fade-in" id="nav-brand">
            {/* Custom Highly Professional PTB Official Brand Logo */}
            <div className="relative shrink-0 w-13 h-13 flex items-center justify-center transform group-hover:scale-[1.04] transition-transform duration-300">
              <PtbLogo className="w-13 h-13" isDarkBackground={darkMode} />
            </div>
            
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-tight text-[#0c5132] dark:text-emerald-450 leading-tight uppercase animate-fade-in">
                Pemuliaan Tanaman
              </span>
              <span className="font-display font-medium text-xs text-[#0c5132] dark:text-emerald-500 tracking-wide leading-none animate-fade-in">
                &amp; Teknologi Benih
              </span>
              <span className="text-[9px] text-[#d4af37] font-sans font-bold tracking-widest uppercase mt-0.5 animate-fade-in">
                Sekolah Vokasi IPB University
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-xs font-semibold font-sans uppercase tracking-wider rounded-lg text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
            
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="ml-4 p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:scale-105 transition-all"
              aria-label="Toggle Dark Mode"
              id="theme-toggle-desktop"
            >
              {darkMode ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
          </div>

          {/* Mobile Menu & Theme Toggle Trigger */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200"
              aria-label="Toggle Dark Mode Mobile"
              id="theme-toggle-mobile"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none"
              aria-expanded={isOpen}
              aria-label="Menu Utama"
              id="menu-trigger"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
      } bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800`}>
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
