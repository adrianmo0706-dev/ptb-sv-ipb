import { useState } from 'react';
import { learningRoadmap } from '../data/programData';
import { Calendar, BookOpen, Star, GraduationCap, CheckCircle2, ChevronDown, ListPlus } from 'lucide-react';

export default function AcademicTimeline() {
  const [activeSem, setActiveSem] = useState(0);
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const toggleCourse = (code: string) => {
    if (expandedCourse === code) {
      setExpandedCourse(null);
    } else {
      setExpandedCourse(code);
    }
  };

  return (
    <section id="kurikulum" className="py-20 bg-gradient-to-b from-[#f4fcf6] to-white dark:from-[#071f14] dark:to-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Peta Kurikulum & Studi
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight">
            Roadmap Pembelajaran & Praktikum D4
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
            Kurikulum Sarjana Terapan terstruktur selama 8 semester dengan porsi penekanan praktik lapangan 60%
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Column Left: Semester Selection Stepper (4 cols) */}
          <div className="lg:col-span-4 space-y-3 bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-150 dark:border-gray-800 shadow-xs">
            <h3 className="font-display font-extrabold text-sm tracking-widest uppercase text-[#0c5132] dark:text-emerald-400 border-b border-gray-100 dark:border-gray-800 pb-3 mb-4 flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span>Pilih Semester Pembelajaran</span>
            </h3>

            <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible space-x-3 lg:space-x-0 lg:space-y-2 pb-3 lg:pb-0 scrollbar-none select-none">
              {learningRoadmap.map((roadmap, idx) => {
                const isActive = idx === activeSem;
                return (
                  <button
                    key={roadmap.semester}
                    onClick={() => {
                      setActiveSem(idx);
                      setExpandedCourse(null);
                    }}
                    className={`flex items-center space-x-3 lg:w-full text-left p-3.5 rounded-xl transition-all duration-200 shrink-0 ${
                      isActive 
                        ? 'bg-emerald-600 text-white shadow-md font-bold' 
                        : 'bg-gray-50 dark:bg-gray-950 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                    id={`semester-trigger-${idx}`}
                  >
                    <span className={`w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}>
                      {idx + 1}
                    </span>
                    <div className="text-xs">
                      <span className="block font-semibold uppercase font-display leading-tight">{roadmap.semester}</span>
                      <span className={`block text-[10px] leading-tight truncate max-w-[150px] font-sans ${isActive ? 'text-emerald-200' : 'text-gray-400'}`}>
                        {roadmap.focus}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column Right: Selected Semester Course Syllabi (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Focal Point Card */}
            <div className="bg-gradient-to-r from-[#0c5132] to-[#073b24] border border-emerald-900/15 text-white p-6 rounded-3xl shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full filter blur-xl" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold font-mono tracking-widest text-emerald-300 uppercase block">
                  Fokus Akademik Utama ({learningRoadmap[activeSem]?.semester})
                </span>
                <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-wider">
                  {learningRoadmap[activeSem]?.focus}
                </h3>
                <p className="text-xs text-emerald-100 max-w-2xl font-sans leading-relaxed">
                  Latihan lapangan mengacu standar kompetensi hulu-hilir industri benih komersil Indonesia, dibimbing langsung di kebun percobaan Sekolah Vokasi.
                </p>
              </div>
            </div>

            {/* Courses List */}
            <div className="space-y-4">
              <h4 className="font-display font-extrabold text-xs tracking-wider uppercase text-gray-900 dark:text-white mb-2">
                Mata Kuliah Unggulan & Praktikum Terpadu
              </h4>

              {learningRoadmap[activeSem]?.courses.map((course) => {
                const isExpanded = expandedCourse === course.code;
                return (
                  <div 
                    key={course.code}
                    className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-2xl shadow-3xs overflow-hidden transition-all duration-300"
                    id={`course-block-${course.code}`}
                  >
                    <button
                      onClick={() => toggleCourse(course.code)}
                      className="w-full text-left p-5 flex items-center justify-between focus:outline-none focus:ring-0 group select-none"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="p-2 rounded-xl bg-gray-50 dark:bg-gray-950 text-emerald-600 dark:text-emerald-400 mt-1 shrink-0 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950 transition-colors">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 px-1.5 py-0.5 rounded-md bg-gray-100 dark:bg-gray-850">
                              {course.code}
                            </span>
                            <span className="text-[10px] font-sans font-bold text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40">
                              {course.credits} SKS
                            </span>
                          </div>
                          <span className="block font-display font-bold text-sm text-gray-800 dark:text-white mt-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                            {course.name}
                          </span>
                        </div>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${isExpanded ? 'rotate-180 text-emerald-500' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 border-t border-gray-50 dark:border-gray-850 bg-gray-50/50 dark:bg-gray-950/30 font-sans text-xs sm:text-sm text-gray-650 dark:text-gray-350 leading-relaxed text-justify space-y-3">
                        <p>{course.description}</p>
                        <div className="flex items-center space-x-2 text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>Berorientasi Evaluasi Sertifikasi BNSP</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* List Skills Learned */}
            <div className="bg-emerald-50/30 dark:bg-emerald-950/20 border border-emerald-500/10 p-6 rounded-2xl space-y-4">
              <h4 className="font-display font-extrabold text-xs tracking-wider uppercase text-emerald-700 dark:text-emerald-400 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Keterampilan & Kompetensi Praktis yang Dikuasai</span>
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {learningRoadmap[activeSem]?.skillsLearned.map((skill) => (
                  <div key={skill} className="flex items-center space-x-2.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="font-sans text-xs font-semibold text-gray-700 dark:text-gray-300">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
