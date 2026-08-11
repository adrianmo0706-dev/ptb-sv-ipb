import { useState, ChangeEvent, FormEvent } from 'react';
import { 
  galleryItems, testimonials, admissionRequirements, 
  tuitionFees, contactInfo 
} from '../data/programData';
import { 
  Quote, ChevronLeft, ChevronRight, CheckCircle2, DollarSign, 
  MapPin, Phone, Mail, HelpCircle, Check, Send, AlertCircle, X, ZoomIn 
} from 'lucide-react';

export default function AdmissionGallery() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState<'All' | 'Breeding' | 'Laboratory' | 'Field' | 'Student'>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  // Admission Form States
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    whatsapp: '',
    jalurPendaftaran: 'USMI Mandiri',
    pertanyaan: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.nama || !formData.email || !formData.pertanyaan) {
      setFormError('Harap lengkapi semua kolom wajib (Nama, Email, dan Pertanyaan).');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      nama: '',
      email: '',
      whatsapp: '',
      jalurPendaftaran: 'USMI Mandiri',
      pertanyaan: ''
    });
    setFormSubmitted(false);
  };

  const filteredGallery = galleryFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === galleryFilter);

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      
      {/* ==============================================
          SECTION 1: MASONRY GALLERY PRAYER
         ============================================== */}
      <section id="galeri" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-100 dark:border-gray-850">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
            Dokumentasi Praktik
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight font-display">
            Galeri Kegiatan &amp; Praktikum Lapangan
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
            Potret antusiasme civitas akademika dalam kegiatan polinasi hibridisasi mendalam, uji kemurnian laboratorium, dan ekosistem smart farming kebun percobaan
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Gallery filtration tags */}
        <div className="flex justify-center flex-wrap gap-2 mb-10 select-none">
          {['All', 'Breeding', 'Laboratory', 'Field', 'Student'].map((cat) => (
            <button
              key={cat}
              onClick={() => setGalleryFilter(cat as any)}
              className={`px-4 py-2.5 rounded-xl font-display font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                galleryFilter === cat
                  ? 'bg-[#0c5132] text-white shadow-xs'
                  : 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-950 hover:bg-gray-100 dark:hover:bg-gray-850'
              }`}
              id={`gallery-filter-${cat}`}
            >
              {cat === 'All' ? 'Semua' : cat === 'Breeding' ? 'Emasculasi & Silang' : cat === 'Laboratory' ? 'Uji Benih Lab' : cat === 'Field' ? 'Open Field IoT' : 'Proyek Mahasiswa'}
            </button>
          ))}
        </div>

        {/* Dense Masonry Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item.image)}
              className="group relative cursor-pointer overflow-hidden rounded-2.5xl border border-gray-100 dark:border-gray-850 bg-gray-50 dark:bg-gray-950 shadow-sm hover:shadow-md transition-all duration-300"
              id={`gallery-item-${item.id}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <div className="text-white space-y-1">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-400">
                      KLIK UNTUK MEMPERBESAR
                    </span>
                    <h3 className="font-display font-bold text-[13px] sm:text-sm uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[10px] text-gray-200 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
                
                {/* Floating zoom indicator on hover */}
                <div className="absolute top-4 right-4 p-2 bg-black/60 rounded-xl text-white transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==============================================
          SECTION 2: STUDENT TESTIMONIALS SLIDER
         ============================================== */}
      <section className="py-20 bg-gradient-to-br from-[#0c5132] to-[#073b24] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full filter blur-3xl translate-x-24 -translate-y-24" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-yellow-400 tracking-widest uppercase block mb-1">
              Kolom Testimoni
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wide text-white">
              Suara Alumni, Mahasiswa &amp; Mitra Industri
            </h2>
            <div className="w-12 h-1 bg-yellow-400 mx-auto mt-3 rounded-full" />
          </div>

          <div className="relative bg-white/5 border border-white/10 backdrop-blur-md p-6 sm:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-8 md:gap-12" id="testimonial-slider-frame">
            
            {/* Portrait left */}
            <div className="w-24 h-24 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 border-2 border-yellow-400/30 bg-gray-900 group shadow-md">
              <img
                src={testimonials[activeTestimonial].image}
                alt={testimonials[activeTestimonial].name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Testimonial Statement on right */}
            <div className="space-y-4 flex-1 text-center md:text-left">
              <Quote className="w-10 h-10 text-yellow-400 opacity-60 mx-auto md:mx-0 animate-pulse" />
              
              <p className="font-sans text-xs sm:text-sm md:text-base leading-relaxed text-gray-100 italic font-medium">
                &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
              </p>

              <div className="border-t border-white/10 pt-4">
                <h4 className="font-display font-extrabold text-sm sm:text-base text-white">
                  {testimonials[activeTestimonial].name}
                </h4>
                <span className="block text-[10px] font-mono text-yellow-300 font-bold uppercase tracking-widest">
                  {testimonials[activeTestimonial].role}
                </span>
                <span className="block text-xs text-gray-200 font-sans mt-0.5">
                  {testimonials[activeTestimonial].affiliation}
                </span>
              </div>
            </div>

            {/* Slider Switch controls inside frame */}
            <div className="absolute bottom-4 right-4 flex items-center space-x-2">
              <button
                onClick={prevTestimonial}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Testimoni Sebelumnya"
                id="testimonial-prev"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[10px] font-mono text-emerald-200">
                0{activeTestimonial + 1} / 0{testimonials.length}
              </span>
              <button
                onClick={nextTestimonial}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Testimoni Selanjutnya"
                id="testimonial-next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* ==============================================
          SECTION 3: ACADEMIC DOCUMENTS & DOWNLOADS (REPLACED ADMISSIONS)
         ============================================== */}
      <section id="unduhan" className="py-20 bg-gradient-to-b from-white to-[#f4fcf6] dark:from-gray-950 dark:to-[#071f14] transition-colors duration-300 border-t border-gray-200/50 dark:border-gray-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-widest uppercase block mb-2">
              Direktori Publikasi Resmi
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white uppercase leading-tight font-display">
              Dokumentasi &amp; Panduan Program Studi
            </h2>
            <p className="font-sans text-xs text-gray-500 dark:text-gray-400 mt-2">
              Unduh brosur kurikulum terapan, peta sebaran lulusan, serta kumpulan dokumen resmi yang tersimpan di direktori /public/dokumentasi/
            </p>
            <div className="w-16 h-1 bg-emerald-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: General Guidance context */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-emerald-100/60 dark:bg-emerald-950/40 text-[#0c5132] dark:text-emerald-450 px-3.5 py-1.5 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Akses File Publik</span>
              </div>
              
              <h3 className="font-display font-bold text-2xl text-[#0c5132] dark:text-emerald-400 leading-tight">
                Transparansi &amp; Rujukan Informasi Terbuka
              </h3>
              
              <p className="font-sans text-xs sm:text-sm text-gray-650 dark:text-gray-300 leading-relaxed text-justify">
                Kami berkomitmen menyediakan akses rujukan kurikulum dan tata pamong program studi secara terbuka bagi pelaku industri pertanian, peneliti tanaman, instansi pembuat kebijakan benih nasional, maupun masyarakat umum.
              </p>

              <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 space-y-4 shadow-3xs">
                <div className="flex items-start space-x-3 text-xs text-gray-650 dark:text-gray-350">
                  <div className="p-2 rounded-lg bg-emerald-100/50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold block uppercase font-mono text-[9px] text-gray-400">Penyimpanan Berkas</span>
                    <p className="leading-normal font-sans mt-0.5">
                      Semua dokumen statis dalam situs ini terorganisir rapi di struktur direktori <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-[11px] font-mono">/public/dokumentasi/</code>. 
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-xs text-gray-650 dark:text-gray-350">
                  <div className="p-2 rounded-lg bg-emerald-100/50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold block uppercase font-mono text-[9px] text-gray-400">Kontak Sekretariat</span>
                    <p className="leading-normal font-sans mt-0.5">
                      {contactInfo.address} <br />
                      <span className="font-semibold">Telepon:</span> {contactInfo.phone} <br />
                      <span className="font-semibold">Email Resmi:</span> {contactInfo.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Grid of 4 download tiles representing documents */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Document 1 */}
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2.5xl border border-gray-150 dark:border-gray-800 flex flex-col justify-between shadow-2xs hover:shadow-md transition-shadow group">
                <div className="space-y-4">
                  <span className="px-2.5 py-1 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 font-mono font-bold text-[9px] uppercase tracking-wider inline-block">
                    PDF Document
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-sm text-gray-900 dark:text-white leading-snug">
                      Brosur Profil Kurikulum PTB SV-IPB
                    </h4>
                    <p className="font-sans text-[11px] text-gray-500 dark:text-gray-400">
                      Berisi rincian mata kuliah wajib, sebaran dosen pembimbing, prasyarat praktikum lapang, dan profil kelulusan.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-400 font-bold">2.4 MB</span>
                  <a 
                    href="dokumentasi/README.md" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-display cursor-pointer hover:underline"
                  >
                    <span>Baca Berkas</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Document 2 */}
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2.5xl border border-gray-150 dark:border-gray-800 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow group">
                <div className="space-y-4">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 font-mono font-bold text-[9px] uppercase tracking-wider inline-block">
                    ZIP Archives / RPS
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-sm text-gray-900 dark:text-white leading-snug">
                      Modul Pembelajaran &amp; Silabus RPS
                    </h4>
                    <p className="font-sans text-[11px] text-gray-500 dark:text-gray-400">
                      Paket berkas Rencana Pembelajaran Semester untuk total 48 mata kuliah dari semester 1 hingga magang industri.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-400 font-bold">14.8 MB</span>
                  <a 
                    href="dokumentasi/README.md" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-display cursor-pointer hover:underline"
                  >
                    <span>Pelajari File</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Document 3 */}
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2.5xl border border-gray-150 dark:border-gray-800 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow group">
                <div className="space-y-4">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-[9px] uppercase tracking-wider inline-block">
                    PDF Document
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-sm text-gray-900 dark:text-white leading-snug">
                      Panduan Magang &amp; Riset Terapan
                    </h4>
                    <p className="font-sans text-[11px] text-gray-500 dark:text-gray-400">
                      Standard Operating Procedure (SOP) pendaftaran magang di perusahaan benih multinasional bekerjasama dengan IPB.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-400 font-bold">1.2 MB</span>
                  <a 
                    href="dokumentasi/README.md" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-display cursor-pointer hover:underline"
                  >
                    <span>Baca Berkas</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Document 4 */}
              <div className="bg-white dark:bg-gray-900 p-6 rounded-2.5xl border border-gray-150 dark:border-gray-800 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow group">
                <div className="space-y-4">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-[9px] uppercase tracking-wider inline-block">
                    PDF / BNSP
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-sm text-gray-900 dark:text-white leading-snug">
                      Skema Sertifikasi Kompetensi BNSP
                    </h4>
                    <p className="font-sans text-[11px] text-gray-500 dark:text-gray-400">
                      Draft rencana ujian kompetensi standardisasi profesi Pengawas Mutu Benih &amp; Pemulia Tanaman dari LSP IPB.
                    </p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-400 font-bold">850 KB</span>
                  <a 
                    href="dokumentasi/README.md" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold font-display cursor-pointer hover:underline"
                  >
                    <span>Baca Berkas</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ==============================================
          GALLERY IMAGE CLOSEUP OVERLAY MODAL
         ============================================== */}
      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          id="gallery-modal-overlay"
        >
          <div className="relative max-w-4xl max-h-[85vh] w-full border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={selectedImage}
              alt="Perbesaran Kegiatan SV IPB"
              className="w-full h-auto object-contain max-h-[80vh] m-auto"
              referrerPolicy="no-referrer"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-black/60 rounded-xl text-white hover:text-emerald-400 transition-colors"
              aria-label="Tutup Galeri"
              id="gallery-modal-close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
