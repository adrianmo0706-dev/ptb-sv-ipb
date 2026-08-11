import { useState } from 'react';
import { Music, Radio, Flame, Sparkles, Copy, Check, Quote, Share2, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Chant {
  id: string;
  title: string;
  subtitle: string;
  category: 'Vegetarian' | 'Kebersamaan' | 'Anthem' | 'Klasik';
  tempo: 'Cepat & Ceria' | 'Megah & Hikmat' | 'Sedang & Bergelora' | 'Cepat & Bersemangat';
  icon: any;
  lyrics: string;
  story: string;
}

export default function Chants() {
  const [selectedChantId, setSelectedChantId] = useState<string>('vegetarian');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isPlayingVibe, setIsPlayingVibe] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string>('Semua');

  const chantsData: Chant[] = [
    {
      id: 'vegetarian',
      title: 'Vegetarian',
      subtitle: 'Seed Holic, Vegan Vegetarian',
      category: 'Vegetarian',
      tempo: 'Cepat & Ceria',
      icon: Sparkles,
      story: 'Lagu khas kecintaan terhadap alam dan pola hidup sehat berbasis tumbuh-tumbuhan dan pemuliaan hortikultura terunggul.',
      lyrics: `kangkung, selada, sawi, 
brokoli dan bayam
tomat, timun, terong, 
lalabu siam

apa yang aku tanam, 
itu yang aku makan 
hidup yang menyehatkan 
vegan vegetarian

seed holic, vegan vegatarian 3x

Jagung ketela singkong ubian dan kentang
Tanah panjang polong berbagai macam kacang
Apa yang aku tanam
Itu yang aku makan
Hidup yang menyehatkan
Vegan vegetarian

seed holic, vegan vegatarian 3x
seed holicccc….`
    },
    {
      id: 'we-are-still-together',
      title: 'We Are Still Together',
      subtitle: 'In the Garden My Brother',
      category: 'Kebersamaan',
      tempo: 'Sedang & Bergelora',
      icon: Radio,
      story: 'Nyanyian solidaritas dan persaudaraan mahasiswa PTB di kebun praktik maupun di tribun kompetisi.',
      lyrics: `we are we are still together 
we are we are still together 
in the garden we are my brother
now and forever

we are we are still together 
we are we are still together 
in the stands, in the field
now and forever`
    },
    {
      id: 'terbaik-untukmu',
      title: 'Terbaik Untukmu',
      subtitle: 'Ole Ole Super Tekben',
      category: 'Anthem',
      tempo: 'Megah & Hikmat',
      icon: Flame,
      story: 'Anthem kebanggaan Program Studi PTB Sekolah Vokasi IPB untuk membakar ambisi keberhasilan saat berjuang.',
      lyrics: `Ooooo... ooo.. ooo... ooo...
Ku datang disini berdiri tegak kembali,
Hijau yg kupandang dengarkan kami bernyanyi..
Ooooo... ooo.. ooo... ooo... Dengarkan kami bernyanyi.. Ooooo... ooo.. ooo... ooo...
Tak pernah ku lelah kita tak akan menyerah,
Tetaplah menjadi PTB kebanggaan kami,
Semua kan ku berikan,
Satukan semua tujuan tuk menang,

OHH PTB !!

*Reff :
Hilang lelah ku saat kita bersama, berikan terbaik untukmu disana, bersinarlah bagai bintang yg berpijar di angkasa, (2x)
Ole Ole Ole Ole Super tekben Ole Ole (4x)
Semua kan ku berikan,
Satukan semua tujuan tuk menang,

Hilang lelah ku saat kita bersama, berikan terbaik untukmu disana, bersinarlah bagai bintang yg berpijar di angkasa, (2x)
Ooooo... ooo.. ooo... ooo...
Hilang lelah ku saat kita bersama, berikan terbaik untukmu disana, bersinarlah bagai bintang yg berpijar di angkasa.`
    },
    {
      id: 'blowing-bubbles',
      title: "I'm Forever Blowing Bubbles",
      subtitle: 'Pretty Bubbles in the Air',
      category: 'Klasik',
      tempo: 'Sedang & Bergelora',
      icon: Music,
      story: 'Lagu klasik penuh asa yang diadopsi dengan penuh suka cita untuk merayakan petualangan perkecambahan benih.',
      lyrics: `I'm forever blowing bubbles
Pretty bubbles in the air
They fly so high , Nearly reach the sky
Then like my dreams, they fade and die
Fortunes always hiding (hiding)
i’ve looked everywhere (everywhere)
I'm forever blowing bubbles
Pretty bubbles in the air!

PTB PTB PTB !!!`
    },
    {
      id: 'plant-breeder-til-i-die',
      title: 'Plant Breeder Til I Die',
      subtitle: 'Breeder Selamanya',
      category: 'Kebersamaan',
      tempo: 'Cepat & Bersemangat',
      icon: Flame,
      story: 'Yel-yel loyalitas mutlak mahasiswa terhadap disiplin ilmu pemuliaan tanaman yang dipegang erat.',
      lyrics: `Plant breeder til i die
i’m breeder til i die 
i know i’m
i’m sure i’m
i’m breeder til i die`
    },
    {
      id: 'ynwa',
      title: "You'll Never Walk Alone",
      subtitle: 'Walk On My Brother',
      category: 'Anthem',
      tempo: 'Megah & Hikmat',
      icon: Music,
      story: 'Sebuah komitmen agung bahwa di setiap langkah penelitian benih dan praktikum lapangan, tidak ada rekan yang tertinggal.',
      lyrics: `Walk on, walk on
With hope in your heart
And you'll never walk alone
You'll never walk alone

Walk on, walk on
With hope in your heart
And you'll never walk alone
You'll never walk alone`
    }
  ];

  const categories = ['Semua', 'Vegetarian', 'Kebersamaan', 'Anthem', 'Klasik'];

  const filteredChants = chantsData.filter(chant => 
    activeCategory === 'Semua' ? true : chant.category === activeCategory
  );

  const selectedChant = chantsData.find(c => c.id === selectedChantId) || chantsData[0];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="chants" className="py-24 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in" id="chants-section-header">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30">
            <Music className="w-3.5 h-3.5 animate-pulse" />
            Yel-Yel & Chants PTB
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight mt-3">
            Lagu &amp; Chants Mahasiswa PTB
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">
            Senandung kebersamaan korps Pemuliaan Tanaman dan Teknologi Benih IPB. Dinyanyikan dalam kegiatan field trip, praktikum kebun, perkumpulan resmi, hingga ajang kompetisi olahraga.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" id="chants-category-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                const matched = chantsData.find(c => cat === 'Semua' ? true : c.category === cat);
                if (matched && !filteredChants.some(c => c.id === selectedChantId)) {
                  setSelectedChantId(matched.id);
                }
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold font-sans uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs scale-[1.03]'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1: Chants Selection List */}
          <div className="lg:col-span-5 space-y-3" id="chants-list">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 pl-1">
              Daftar Lagu ({filteredChants.length})
            </h3>
            
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {filteredChants.map((chant, idx) => {
                  const IconComponent = chant.icon;
                  const isSelected = selectedChantId === chant.id;
                  
                  return (
                    <motion.div
                      key={chant.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      id={`chant-card-item-${chant.id}`}
                      onClick={() => setSelectedChantId(chant.id)}
                      className={`group relative p-4 rounded-xl border cursor-pointer transition-all duration-200 flex items-start gap-4 ${
                        isSelected
                          ? 'bg-emerald-550/8 dark:bg-emerald-950/20 border-emerald-500/30 shadow-xs'
                          : 'bg-white dark:bg-gray-800/80 hover:bg-gray-100 dark:hover:bg-gray-800 border-gray-100 dark:border-gray-800'
                      }`}
                    >
                      {/* Active indicator bar */}
                      {isSelected && (
                        <div className="absolute left-0 top-3 bottom-3 w-1 bg-emerald-600 dark:bg-emerald-500 rounded-r-md" />
                      )}

                      <div className={`p-2.5 rounded-lg shrink-0 ${
                        isSelected 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/30 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                      } transition-colors duration-200`}>
                        <IconComponent className="w-5 h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37] dark:text-yellow-450">
                            {chant.category}
                          </span>
                          <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-900 px-2 py-0.5 rounded border border-gray-100 dark:border-gray-800">
                            {chant.tempo}
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-base text-gray-800 dark:text-gray-100 mt-1 truncate">
                          {chant.title}
                        </h4>
                        <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                          {chant.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Visualizer Trigger Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-900 to-teal-900 text-white border border-emerald-800/40 shadow-md relative overflow-hidden flex items-center justify-between gap-4 mt-6">
              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-emerald-750/30 rounded-full blur-xl" />
              <div className="relative z-10">
                <h5 className="font-display font-semibold text-xs uppercase tracking-wider text-emerald-300">
                  Nyalakan Atmosfer Kebun
                </h5>
                <p className="text-[10px] text-emerald-100 mt-0.5 leading-snug">
                  Aktifkan visualisasi gelombang suara pemandu berirama di lirik sebelah kanan!
                </p>
              </div>
              <button
                onClick={() => setIsPlayingVibe(!isPlayingVibe)}
                className={`relative z-10 shrink-0 p-3 rounded-full flex items-center justify-center transition-all ${
                  isPlayingVibe 
                    ? 'bg-yellow-400 text-gray-900 scale-105 shadow-md shadow-yellow-400/20' 
                    : 'bg-emerald-600 text-white hover:bg-emerald-500'
                }`}
                title={isPlayingVibe ? "Matikan Vibe" : "Nyalakan Vibe"}
              >
                {isPlayingVibe ? <Volume2 className="w-5 h-5 animate-bounce" /> : <VolumeX className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Column 2: Selected Chant Detail View */}
          <div className="lg:col-span-7" id="chant-detail-view">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xs overflow-hidden relative">
              
              {/* Card Decoration Background */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-b from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />

              {/* Detail Header */}
              <div className="p-6 sm:p-8 border-b border-gray-100 dark:border-gray-800 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-emerald-100 dark:bg-emerald-950/65 text-emerald-800 dark:text-emerald-400">
                      {selectedChant.category}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#d4af37]">
                      {selectedChant.tempo}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-gray-900 dark:text-white mt-1.5">
                    {selectedChant.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {selectedChant.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(selectedChant.lyrics, selectedChant.id)}
                    className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 border border-gray-100 dark:border-gray-800 transition"
                    title="Salin Lirik"
                  >
                    {copiedId === selectedChant.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Story / Context Callout */}
              <div className="mx-6 sm:mx-8 mt-6 p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-start gap-3">
                <Quote className="w-5 h-5 text-emerald-500/30 shrink-0 mt-0.5" />
                <p className="font-sans text-xs text-gray-600 dark:text-gray-400 leading-relaxed italic">
                  &ldquo;{selectedChant.story}&rdquo;
                </p>
              </div>

              {/* Lyrics Panel */}
              <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-stretch justify-between relative min-h-[350px]">
                
                {/* Visualizer Simulation Bars (Shows if sound vibe is enabled) */}
                {isPlayingVibe && (
                  <div className="absolute right-8 top-10 flex items-end gap-1 h-12">
                    {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
                      <motion.div
                        key={bar}
                        className="w-1.5 bg-emerald-500 dark:bg-emerald-450 rounded-full"
                        animate={{
                          height: [12, 48, 20, 36, 16, 42, 12][bar - 1],
                        }}
                        transition={{
                          height: {
                            repeat: Infinity,
                            repeatType: "reverse",
                            duration: 0.4 + bar * 0.1,
                            ease: "easeInOut"
                          }
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* Actual Scrollable Text View */}
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-gray-400 dark:text-gray-500 font-bold mb-4">
                    Lirik Lengkap
                  </div>
                  <pre 
                    className="font-mono text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre font-medium pl-4 border-l-2 border-emerald-500/20 dark:border-emerald-500/45 focus-visible:outline-none"
                    style={{ fontFamily: '"Inter", "JetBrains Mono", var(--font-sans), monospace' }}
                  >
                    {selectedChant.lyrics}
                  </pre>
                </div>

                {/* Decorative Side Column on Desktop representing vocal vibes */}
                <div className="hidden md:flex flex-col items-center justify-between shrink-0 px-4 border-l border-gray-100 dark:border-gray-800/80">
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center mt-2 writing-vertical">
                    STUDENT BOOK
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="w-1.5 h-1.5 bg-emerald-500/30 rounded-full" />
                    <div className="w-1.5 h-1.5 bg-emerald-500/60 rounded-full animate-ping" />
                    <div className="w-1.5 h-1.5 bg-emerald-500/30 rounded-full" />
                  </div>
                  <div className="text-emerald-500/80 mb-2">
                    <Music className="w-5 h-5 animate-pulse" />
                  </div>
                </div>

              </div>

              {/* Card Footer status info */}
              <div className="bg-gray-50 dark:bg-gray-900 px-6 sm:px-8 py-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-[11px] text-gray-400 dark:text-gray-500">
                <span>Dinyanyikan dengan serentak dan penuh semangat</span>
                <span>Prodi PTB Sekolah Vokasi IPB</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
