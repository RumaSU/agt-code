import { useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { 
  // MessageCircle, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowLeft, 
  Send, 
  ExternalLink,
  Building2,
  Phone,
  Calendar,
  AlertCircle,
  Award,
  ChevronDown,
  Check,
  Globe,
  HelpCircle,
  ArrowRight,
} from 'lucide-react'
import { OfficesData, getSocialIcon, getSocialColor, type OfficeProps, type SocialMedia } from '@/data/offices'

const heroImageUrl = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, ease: "easeOut" }
}

// @ts-ignore
const staggerContainer = {
  initial: {},
  whileInView: {
    transition: { staggerChildren: 0.1 }
  }
}

const getCurrentDay = () => {
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  return days[new Date().getDay()]
}



// ============================================================================
// HERO SECTION
// ============================================================================
function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#1A1A1A] p-8 md:p-12 text-white mb-8">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImageUrl} 
          alt="Customer Support Office" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/90 to-transparent" />
      </div>
      
      <motion.div 
        className="relative z-10 max-w-3xl space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="inline-flex items-center gap-2 text-[#E8D09E] hover:text-white transition-colors text-sm font-medium mb-2 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Beranda
        </Link>
        
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
          Hubungi <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8D09E] to-[#C5A059]">
            Tim Kami
          </span>
        </h1>
        
        <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
          Kami siap membantu Anda memverifikasi keaslian produk, menjawab pertanyaan seputar kemitraan, atau memberikan dukungan teknis.
        </p>

        {/* Quick Stats */}
        <div className="flex flex-wrap gap-3 pt-4">
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-medium text-gray-200">Online & Siap Membantu</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
            <Globe className="w-3.5 h-3.5 text-[#E8D09E]" />
            <span className="text-xs font-medium text-gray-200">
              {OfficesData.length} Kantor di {new Set(OfficesData.map(o => o.country)).size} Negara
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}


function OfficeSelectSection({ 
  activeOffice, 
  setActiveOffice 
}: { 
  activeOffice: OfficeProps
  setActiveOffice: (office: OfficeProps) => void
}) {
  const [isSelect, setIsSelect] = useState<boolean>(false)
  
  const selectOffice = (id: string) => {
    const find = OfficesData.find(o => o.id === id)
    if (find) {
      setActiveOffice(find)
      setIsSelect(false)
    }
  }

  return (
    <motion.section
      className="py-12 md:py-16 bg-[#FAF8F5] relative rounded-3xl border border-[#E8D09E]/30 px-6 md:px-10"
      variants={fadeInUp}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true }}
    >
      {/* Decorative Background - Lebih subtle */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#C5A059]/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-5xl mx-auto">
        
        {/* Section Header - Lebih compact */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E8D09E]/40 px-3 py-1.5 rounded-full shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-[#8C6F3D]" />
            <span className="text-[11px] font-bold text-[#8C6F3D] uppercase tracking-wider">Lokasi Kantor</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1A1A1A] tracking-tight">
            Pilih Kantor <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C6F3D] to-[#C5A059]">Terdekat</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            Pilih kantor untuk melihat detail lengkap dan cara menghubungi kami.
          </p>
        </div>
        
        
        
        
        {/* Selector Card - Horizontal Layout */}
        <div className="bg-white rounded-2xl p-4 md:p-5 border border-[#E8D09E]/30 shadow-sm relative">
          <div className="flex items-center gap-4 pr-14">
            
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              activeOffice.type === 'hq' 
                ? 'bg-gradient-to-br from-[#E8D09E] to-[#C5A059] text-white shadow-md'
                : activeOffice.type === 'regional'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-[#E8D09E]/20 text-[#8C6F3D]'
            }`}>
              <Building2 className="w-5 h-5" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <h3 className="text-base md:text-lg font-bold text-[#1A1A1A] truncate">
                  {activeOffice.city}
                </h3>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full shrink-0 ${
                  activeOffice.type === 'hq'
                    ? 'bg-[#E8D09E]/30 text-[#8C6F3D]'
                    : activeOffice.type === 'regional'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-500'
                }`}>
                  {activeOffice.label}
                </span>
              </div>
              <p className="text-xs text-gray-500 truncate">
                {activeOffice.countryName} • {activeOffice.address.split('\n')[0]}
              </p>
            </div>
          </div>
          
          <button
            type='button'
            className='absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl border border-gray-200 hover:border-[#C5A059]/40 hover:bg-[#FAF8F5] transition-all cursor-pointer group'
            onClick={() => setIsSelect(!isSelect)}
          >
            <ChevronDown className={`w-5 h-5 text-gray-600 group-hover:text-[#8C6F3D] transition-transform duration-300 ${isSelect ? 'rotate-180' : 'rotate-0'}`} />
          </button>
          
          <AnimatePresence>
            {isSelect && (
              <>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-40"
                  onClick={() => setIsSelect(false)}
                />
                
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-3 top-full mt-2 z-50 w-[calc(100%-1.5rem)] max-w-md bg-white rounded-2xl border border-[#E8D09E]/30 shadow-2xl overflow-hidden"
                >
                  <div className="px-4 py-2.5 bg-[#FAF8F5] border-b border-[#E8D09E]/20">
                    <p className="text-xs font-bold text-[#8C6F3D] uppercase tracking-wider">
                      Pilih Kantor ({OfficesData.length} Lokasi)
                    </p>
                  </div>

                  <div className="max-h-[320px] overflow-y-auto">
                    {OfficesData.map((office) => {
                      const isActive = office.id === activeOffice.id
                      const isHQ = office.type === 'hq'
                      const firstLineAddress = office.address.split('\n')[0]
                      
                      return (
                        <button
                          key={office.id}
                          onClick={() => selectOffice(office.id)}
                          className={`w-full px-4 py-3 text-left transition-all border-b border-gray-100 last:border-b-0 group/item ${
                            isActive ? 'bg-[#FAF8F5]' : 'hover:bg-[#FAF8F5]/50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            
                            <div className={`p-2 rounded-lg shrink-0 ${
                              isHQ
                                ? 'bg-gradient-to-br from-[#E8D09E] to-[#C5A059] text-white'
                                : isActive
                                  ? 'bg-[#E8D09E]/20 text-[#8C6F3D]'
                                  : 'bg-gray-100 text-gray-600'
                            }`}>
                              <Building2 className="w-4 h-4" />
                            </div>
                            
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <h4 className={`text-sm font-bold truncate ${
                                  isActive ? 'text-[#1A1A1A]' : 'text-gray-700 group-hover/item:text-[#1A1A1A]'
                                }`}>
                                  {office.city}
                                </h4>
                                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                                  isHQ
                                    ? 'bg-[#E8D09E]/30 text-[#8C6F3D]'
                                    : office.type === 'regional'
                                      ? 'bg-blue-100 text-blue-700'
                                      : 'bg-gray-100 text-gray-500'
                                }`}>
                                  {office.label}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 truncate">
                                {firstLineAddress}
                              </p>
                            </div>
                            
                            
                            {isActive && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="p-1 bg-emerald-100 rounded-full shrink-0"
                              >
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              </motion.div>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  
                  <div className="px-4 py-2.5 bg-[#FAF8F5] border-t border-[#E8D09E]/20">
                    <Link 
                      to="/contact"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#8C6F3D] hover:text-[#6b5530] transition-colors group/link"
                    >
                      <span>Lihat semua detail kontak</span>
                      <ArrowRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  )
}

// ============================================================================
// SECTION 1: CONTACT - Quick Contact Cards (Refined Design)
// ============================================================================
function OfficeSelectedContactSection({
  activeOffice
}: {
  activeOffice: OfficeProps
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeOffice.id + '-contact'}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          
          {/* Phone Card */}
          <a 
            href={activeOffice.phoneLink}
            className="group bg-white rounded-2xl p-6 border border-[#E8D09E]/30 shadow-sm hover:shadow-md hover:border-[#C5A059]/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="flex flex-col h-full">
              {/* Icon */}
              <div className="w-12 h-12 bg-[#E8D09E]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#E8D09E]/30 transition-colors">
                <Phone className="w-6 h-6 text-[#8C6F3D]" />
              </div>
              
              {/* Content */}
              <div className="flex-1 mb-4">
                <h4 className="text-lg font-bold text-[#1A1A1A] mb-2">Telepon</h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Respon cepat untuk pertanyaan umum dan bantuan teknis.
                </p>
              </div>
              
              {/* Phone Number */}
              <p className="text-base font-bold text-[#1A1A1A] mb-3">
                {activeOffice.phoneDisplay}
              </p>
              
              {/* Link */}
              <div className="flex items-center gap-2 text-sm font-medium text-[#8C6F3D] group-hover:text-[#6b5530]">
                <span>Hubungi Sekarang</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          </a>
          
          {/* Email Card */}
          <a 
            href={`mailto:${activeOffice.email}`}
            className="group bg-white rounded-2xl p-6 border border-[#E8D09E]/30 shadow-sm hover:shadow-md hover:border-[#C5A059]/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="flex flex-col h-full">
              {/* Icon */}
              <div className="w-12 h-12 bg-[#E8D09E]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#E8D09E]/30 transition-colors">
                <Mail className="w-6 h-6 text-[#8C6F3D]" />
              </div>
              
              {/* Content */}
              <div className="flex-1 mb-4">
                <h4 className="text-lg font-bold text-[#1A1A1A] mb-2">Email Pusat</h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Untuk pertanyaan formal, kemitraan, dan laporan hukum.
                </p>
              </div>
              
              {/* Email */}
              <p className="text-base font-bold text-[#1A1A1A] mb-3 truncate">
                {activeOffice.email}
              </p>
              
              {/* Link */}
              <div className="flex items-center gap-2 text-sm font-medium text-[#8C6F3D] group-hover:text-[#6b5530]">
                <span>Kirim Email</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
          </a>
          
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// ============================================================================
// SECTION 2: DETAIL - Address, Hours, Holidays, CTA
// ============================================================================
function OfficeSelectedDetailSection({
  activeOffice
}: {
  activeOffice: OfficeProps
}) {
  const currentDay = getCurrentDay()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeOffice.id + '-detail'}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="space-y-4"
      >
        {/* Map Placeholder */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeOffice.id + '-map'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-3xl overflow-hidden shadow-lg min-h-[280px] bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a]"
          >
            <div 
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage: `linear-gradient(rgba(232, 208, 158, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(232, 208, 158, 0.2) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />
            
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 bg-[#E8D09E]/20 rounded-2xl flex items-center justify-center mb-3 border border-[#E8D09E]/30">
                <MapPin className="w-7 h-7 text-[#E8D09E]" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">{activeOffice.label} - {activeOffice.city}</h4>
              <p className="text-base text-gray-400 mb-4 max-w-sm whitespace-pre-line leading-relaxed">
                {activeOffice.address}
              </p>
              <a
                href={activeOffice.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C5A059] text-[#1A1A1A] px-4 py-2 rounded-xl font-semibold hover:bg-[#E8D09E] transition-all duration-300 text-sm"
              >
                <span>Buka di Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Jam Operasional & Hari Libur - Grid 2 Kolom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Jam Operasional */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8D09E]/30 shadow-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-lg shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-[#1A1A1A] text-base">Jam Operasional</h4>
                {activeOffice.timezone && (
                  <p className="text-xs text-gray-500 mt-0.5">{activeOffice.timezone}</p>
                )}
              </div>
            </div>
            <div className="space-y-1.5 text-sm">
              {activeOffice.operatingHours.map((item, idx) => {
                const isToday = item.day.toLowerCase().includes(currentDay.toLowerCase()) ||
                               (currentDay === 'Sabtu' && item.day.toLowerCase().includes('sabtu')) ||
                               (currentDay === 'Minggu' && item.day.toLowerCase().includes('minggu'))
                
                return (
                  <div 
                    key={idx} 
                    className={`flex justify-between items-center py-1.5 px-2 rounded-lg ${
                      isToday ? 'bg-[#FAF8F5] border border-[#E8D09E]/30' : ''
                    }`}
                  >
                    <span className={`text-gray-600 ${isToday ? 'font-semibold text-[#8C6F3D]' : ''}`}>
                      {item.day}
                      {isToday && (
                        <span className="ml-2 text-[10px] bg-[#C5A059] text-white px-1.5 py-0.5 rounded-full">
                          Hari Ini
                        </span>
                      )}
                    </span>
                    <span className={`font-semibold ${item.isClosed ? 'text-red-500' : 'text-[#1A1A1A]'}`}>
                      {item.hours}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Hari Libur */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8D09E]/30 shadow-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-lg shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1A1A1A] text-base">Hari Libur</h4>
            </div>
            <div className="space-y-1.5 mb-3">
              {activeOffice.holidays.map((holiday, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]"></div>
                  <span>{holiday}</span>
                </div>
              ))}
            </div>
            {activeOffice.notes && (
              <div className="flex items-start gap-2 text-xs text-gray-500 bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-lg p-2.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8C6F3D]" />
                <span className="leading-relaxed">{activeOffice.notes}</span>
              </div>
            )}
          </div>
        </div>

        {/* CTA Kunjungan Bisnis */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#C5A059]/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1.5">
                <Award className="w-4 h-4 text-[#E8D09E]" />
                <h4 className="font-bold text-sm">Kunjungan Bisnis</h4>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Untuk kunjungan bisnis atau meeting di {activeOffice.city}, harap buat janji terlebih dahulu.
              </p>
            </div>
            <a
              href={`mailto:${activeOffice.email}?subject=Permintaan%20Kunjungan%20Kantor%20${activeOffice.city}`}
              className="inline-flex items-center gap-1.5 bg-[#C5A059] text-[#1A1A1A] px-4 py-2 rounded-xl font-semibold hover:bg-[#E8D09E] transition-all duration-300 text-xs whitespace-nowrap"
            >
              <span>Buat Janji</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// ============================================================================
// SECTION 3: SOCIAL MEDIA - Social Media Links (Refined Design)
// ============================================================================
function OfficeSelectedSocialSection({
  activeOffice
}: {
  activeOffice: OfficeProps
}) {
  // Return null jika tidak ada social media
  if (!activeOffice.socialMedia || activeOffice.socialMedia.length === 0) {
    return null
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeOffice.id + '-social'}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-2xl p-6 border border-[#E8D09E]/30 shadow-sm"
      >
        {/* Header */}
        <div className="flex items-start gap-3 mb-5">
          <div className="p-2 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-lg">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1A1A1A] mb-0.5">Media Sosial</h3>
            <p className="text-xs text-gray-500">Ikuti kami untuk update terbaru</p>
          </div>
        </div>
        
        {/* Social Media Grid */}
        <div className="flex flex-wrap gap-2.5">
          {activeOffice.socialMedia.map((social: SocialMedia, idx: number) => {
            const Icon = getSocialIcon(social.platform)
            const colorClass = getSocialColor(social.platform)
            
            return (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${colorClass}`}
                title={social.label || social.username}
              >
                <div className="p-1.5 bg-white rounded-lg shadow-sm">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold truncate max-w-[120px]">
                  {social.username}
                </span>
              </a>
            )
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}


// ============================================================================
// CONTACT FORM SECTION - Terintegrasi dengan Selector
// ============================================================================
// @ts-ignore
function ContactFormSection({ 
  activeOffice, 
  setActiveOffice 
}: { 
  activeOffice: OfficeProps
  setActiveOffice: (office: OfficeProps) => void
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    office: activeOffice.id,
    subject: '',
    message: ''
  })
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    if (name === 'office') {
      const selectedOffice = OfficesData.find(o => o.id === value)
      if (selectedOffice) {
        setActiveOffice(selectedOffice)
      }
    }
    
    setFormData({ ...formData, [name]: value })
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const selectedOffice = OfficesData.find(o => o.id === formData.office)
    
    const subject = encodeURIComponent(formData.subject || 'Pertanyaan dari Website')
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\nKantor Tujuan: ${selectedOffice?.city || '-'}\n\nPesan:\n${formData.message}`
    )
    
    window.location.href = `mailto:${selectedOffice?.email || 'support@authenticguards.id'}?subject=${subject}&body=${body}`
  }

  return (
    <motion.section
      className="bg-white rounded-3xl border border-[#E8D09E]/30 shadow-sm p-6 md:p-10"
      variants={fadeInUp}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#E8D09E]/20 text-[#8C6F3D] px-4 py-2 rounded-full mb-4">
            <Send className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Formulir Kontak</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight mb-3">
            Kirim Pesan kepada Kami
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Isi formulir di bawah dan pesan Anda akan langsung dikirim ke kantor yang Anda pilih.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-gray-50"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Alamat Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-gray-50"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Kantor Tujuan</label>
            <select
              name="office"
              value={formData.office}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-gray-50"
            >
              {OfficesData.map((office) => (
                <option key={office.id} value={office.id}>
                  {office.city} - {office.label} ({office.countryName})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Subjek</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-gray-50"
              placeholder="Pertanyaan tentang verifikasi produk"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Pesan</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-gray-50 resize-none"
              placeholder="Tuliskan detail pertanyaan atau kendala Anda di sini..."
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:-translate-y-0.5"
          >
            <Send className="w-4 h-4" />
            Kirim Pesan
          </button>
        </form>
      </div>
    </motion.section>
  )
}

// ============================================================================
// FAQ TEASER
// ============================================================================
function FAQTeaser() {
  return (
    <motion.section 
      className="mt-12 bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-3xl p-8 md:p-12 text-center"
      variants={fadeInUp}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true }}
    >
      <div className="inline-flex items-center gap-2 bg-[#E8D09E]/20 text-[#8C6F3D] px-4 py-2 rounded-full mb-4">
        <HelpCircle className="w-4 h-4" />
        <span className="text-xs font-bold uppercase tracking-widest">Pusat Bantuan</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-3">
        Sering Diajukan Pertanyaan?
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-6">
        Sebelum menghubungi kami, Anda mungkin menemukan jawaban yang Anda cari di halaman panduan kami.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link 
          to="/help"
          className="inline-flex items-center gap-2 bg-white border border-[#C5A059]/30 text-[#1A1A1A] px-6 py-3 rounded-xl font-bold hover:bg-[#E8D09E]/20 transition-all duration-300 shadow-sm"
        >
          Lihat Pusat Bantuan
          <ArrowLeft className="w-4 h-4 rotate-180" />
        </Link>
        <Link 
          to="/term-condition"
          className="inline-flex items-center gap-2 bg-white border border-gray-200 text-[#1A1A1A] px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300"
        >
          Syarat & Ketentuan
        </Link>
      </div>
    </motion.section>
  )
}

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function ContactPage() {
  const [activeOffice, setActiveOffice] = useState<OfficeProps>(OfficesData[0])

  return (
    <div className="min-h-screen text-[#1A1A1A] pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-12">
        <HeroSection />
        <OfficeSelectSection
          activeOffice={activeOffice} 
          setActiveOffice={setActiveOffice} 
        />
        <OfficeSelectedContactSection activeOffice={activeOffice} />
        <OfficeSelectedDetailSection activeOffice={activeOffice} />
        <OfficeSelectedSocialSection activeOffice={activeOffice} />
        {/* <ContactFormSection 
          activeOffice={activeOffice} 
          setActiveOffice={setActiveOffice} 
        /> */}
        <FAQTeaser />
      </div>
    </div>
  )
}