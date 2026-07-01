import { useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { 
  ShieldCheck, 
  Globe, 
  Zap, 
  Users, 
  ArrowRight, 
  Target, 
  Eye, 
  Lock,
  Building2,
  MapPin,
  Clock,
  ExternalLink,
  MessageCircle,
  ChevronDown,
  Check
} from 'lucide-react'
import { OfficesData, getHQOffice, type OperatingHours, type OfficeProps } from '@/data/offices'

// TODO: Ganti URL ini dengan gambar tim atau ilustrasi kantor yang sebenarnya
const placeholderTeamImage = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
// TODO: Ganti URL ini dengan foto founder/CEO yang sebenarnya
const placeholderFounderImage = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"


const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut" }
}

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.15
    }
  }
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A1A1A] via-[#2a2a2a] to-[#1A1A1A] p-8 md:p-16 text-white">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#8C6F3D]/20 rounded-full blur-[80px] pointer-events-none" />
      
      <motion.div 
        className="relative z-10 max-w-4xl mx-auto text-center space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
          <Globe className="w-4 h-4 text-[#E8D09E]" />
          <span className="text-sm font-medium text-[#E8D09E]">Tentang Kami</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Melindungi Integritas <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8D09E] via-[#C5A059] to-[#E8D09E]">
            Produk Asia Pasifik
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          AuthenticGuards hadir sebagai pelopor sistem anti-counterfeit yang mengintegrasikan keamanan fisik dan digital, memastikan setiap produk yang Anda beli adalah 100% asli dan terdaftar.
        </p>
      </motion.div>
    </section>
  )
}

function StatsSection() {
  // TODO: Sesuaikan angka-angka ini dengan data metrik bisnis yang sebenarnya
  const stats = [
    { label: "Produk Terverifikasi", value: "1.5M+", icon: <ShieldCheck className="w-6 h-6" /> },
    { label: "Brand Partner", value: "500+", icon: <Users className="w-6 h-6" /> },
    { label: "Tingkat Akurasi", value: "99.9%", icon: <Target className="w-6 h-6" /> },
    { label: "Negara Jangkauan", value: "5+", icon: <Globe className="w-6 h-6" /> },
  ]

  return (
    <section className="py-12 md:py-16">
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            variants={fadeInUp}
            className="bg-white border border-[#E8D09E]/30 rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:border-[#C5A059]/50 transition-all duration-300 group"
          >
            <div className="inline-flex p-3 bg-[#E8D09E]/10 text-[#8C6F3D] rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {stat.icon}
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

// function StorySection() {
//   return (
//     <section className="py-12 md:py-20">
//       <motion.div 
//         className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
//         variants={fadeInUp}
//         initial="initial"
//         whileInView="whileInView"
//         viewport={{ once: true }}
//       >
//         <div className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] tracking-tight">
//             Cerita di Balik <br />
//             <span className="text-[#8C6F3D]">AuthenticGuards</span>
//           </h2>
//           <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
//             <p>
//               Berangkat dari keprihatinan terhadap semakin maraknya peredaran produk palsu di berbagai sektor industri yang merugikan konsumen, pelaku usaha, serta merusak reputasi merek yang telah dibangun dengan susah payah, AuthenticGuards Technology didirikan sebagai solusi perlindungan merek yang inovatif dan terpercaya.
//             </p>
//             <p>
//               Kami meyakini bahwa kepercayaan adalah aset paling berharga dalam setiap transaksi dan hubungan antara merek dengan konsumennya. Di tengah meningkatnya tantangan pemalsuan produk, diperlukan sistem autentikasi yang tidak hanya aman, tetapi juga mudah diakses dan digunakan oleh seluruh lapisan masyarakat.
//             </p>
//             <p>
//               Atas dasar itulah kami mengembangkan teknologi autentikasi berlapis yang menggabungkan QR Code unik dan Scratch PIN rahasia, memungkinkan konsumen melakukan verifikasi keaslian produk secara instan melalui perangkat seluler. Sistem ini dirancang untuk memberikan tingkat keamanan yang tinggi, meminimalkan risiko pemalsuan, sekaligus menghadirkan transparansi yang lebih baik dalam rantai distribusi produk.
//             </p>
//             <p>
//               Sejak berdiri, AuthenticGuards terus berkomitmen menjadi mitra strategis bagi perusahaan, UMKM, distributor, dan pemilik merek dalam membangun ekosistem perdagangan yang lebih aman, transparan, dan terpercaya di Indonesia maupun kawasan Asia Pasifik. "Protecting Authenticity, Building Trust."
//             </p>
//           </div>
          
//           <div className="flex flex-wrap gap-4 pt-4">
//             <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1A1A]">
//               <div className="w-2 h-2 rounded-full bg-emerald-500" />
//               Terenkripsi End-to-End
//             </div>
//             <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1A1A]">
//               <div className="w-2 h-2 rounded-full bg-[#8C6F3D]" />
//               Database Real-time
//             </div>
//           </div>
//         </div>

//         <div className="relative">
//           {/* TODO: Ganti src di bawah ini dengan foto kantor, tim sedang bekerja, atau ilustrasi custom yang relevan */}
//           <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#C5A059]/10 border border-[#E8D09E]/30 aspect-4/3">
//             <img 
//               src={placeholderTeamImage} 
//               alt="Tim AuthenticGuards" 
//               className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent" />
//             <div className="absolute bottom-6 left-6 text-white">
//               <p className="font-bold text-lg">Kantor Pusat {getHQOffice().city}</p>
//               <p className="text-sm text-gray-200">{getHQOffice().address}</p>
//             </div>
//           </div>
          
//           {/* Decorative element */}
//           <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-2 border-[#C5A059]/30 rounded-3xl" />
//         </div>
//       </motion.div>
//     </section>
//   )
// }

function StorySection() {
  return (
    <section className="py-12 md:py-16">
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        {/* Left: Text Content */}
        <div className="space-y-5">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight mb-3">
              Cerita di Balik <span className="text-[#8C6F3D]">AuthenticGuards</span>
            </h2>
            <p className="text-sm text-[#8C6F3D] font-semibold italic">
              "Protecting Authenticity, Building Trust"
            </p>
          </div>

          <div className="space-y-3 text-gray-600 leading-relaxed text-base">
            <p>
              Berangkat dari keprihatinan terhadap maraknya produk palsu yang merugikan konsumen dan pelaku usaha, AuthenticGuards hadir sebagai solusi perlindungan merek yang inovatif dan terpercaya.
            </p>
            <p>
              Kami mengembangkan teknologi autentikasi berlapis dengan kombinasi <strong className="text-[#1A1A1A]">QR Code unik</strong> dan <strong className="text-[#1A1A1A]">Scratch PIN rahasia</strong>, memungkinkan verifikasi keaslian produk secara instan melalui perangkat seluler dengan tingkat keamanan tinggi.
            </p>
            <p>
              Sejak berdiri, AuthenticGuards berkomitmen menjadi mitra strategis bagi perusahaan, UMKM, dan pemilik merek dalam membangun ekosistem perdagangan yang aman dan transparan di Indonesia maupun Asia Pasifik.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] bg-[#FAF8F5] px-3 py-1.5 rounded-full border border-[#E8D09E]/30">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Terenkripsi End-to-End
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] bg-[#FAF8F5] px-3 py-1.5 rounded-full border border-[#E8D09E]/30">
              <div className="w-1.5 h-1.5 rounded-full bg-[#8C6F3D]" />
              Database Real-time
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] bg-[#FAF8F5] px-3 py-1.5 rounded-full border border-[#E8D09E]/30">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Verifikasi Instan
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-[#C5A059]/10 border border-[#E8D09E]/30 aspect-[4/3]">
            <img 
              src={placeholderTeamImage} 
              alt="Tim AuthenticGuards" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="font-bold text-base">Kantor Pusat {getHQOffice().city}</p>
              <p className="text-xs text-gray-200 line-clamp-2">{getHQOffice().address}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function OfficesSection() {
  const [activeOffice, setActiveOffice] = useState<OfficeProps>(OfficesData[0])
  const [isSelect, setIsSelect] = useState<boolean>(false)
  
  const selectOffice = (id: string) => {
    const find = OfficesData.find(o => o.id === id)
    if (find) {
      setActiveOffice(find)
      setIsSelect(false)
    }
  }
  
  return (
    <section className="py-16 md:py-24 bg-[#FAF8F5] relative overflow-hidden rounded-3xl border border-[#E8D09E]/30 px-6 md:px-12">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#8C6F3D]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-white border border-[#E8D09E]/40 px-4 py-2 rounded-full shadow-sm">
            <MapPin className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">Lokasi Kantor</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            Kunjungi <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C6F3D] to-[#C5A059]">Kantor Kami</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Pilih kantor untuk melihat informasi lengkap dan cara menghubungi kami.
          </p>
        </motion.div>
        
        {/* Office Selector & Compact Info */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Map Placeholder */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl min-h-[400px] bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a]">
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(rgba(232, 208, 158, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(232, 208, 158, 0.3) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }}
              />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 bg-[#E8D09E]/20 rounded-2xl flex items-center justify-center mb-4 border border-[#E8D09E]/30">
                  <MapPin className="w-10 h-10 text-[#E8D09E]" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{activeOffice.label} AuthenticGuards</h4>
                <p className="text-sm text-gray-400 mb-6 max-w-sm whitespace-pre-line leading-relaxed">
                  {activeOffice.address}
                </p>
                <a
                  href={activeOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C5A059] text-[#1A1A1A] px-6 py-3 rounded-xl font-bold hover:bg-[#E8D09E] transition-all duration-300 shadow-lg hover:shadow-[#C5A059]/30 hover:-translate-y-0.5"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Office Details - Compact */}
            <div className="space-y-4">
              {/* Alamat Card dengan Selector */}
              <div className="bg-white rounded-3xl p-6 border border-[#E8D09E]/30 shadow-sm relative">
                <div className="flex items-start gap-4 pr-12">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    activeOffice.type === 'hq' 
                      ? 'bg-gradient-to-br from-[#E8D09E] to-[#C5A059] text-white shadow-md'
                      : 'bg-[#E8D09E]/20 text-[#8C6F3D]'
                  }`}>
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{activeOffice.label}</p>
                      {activeOffice.type === 'hq' && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8D09E]/30 text-[#8C6F3D]">
                          HQ
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">PT. Autentikasi Garda Teknologi</h3>
                    <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                      {activeOffice.address}
                    </p>
                  </div>
                </div>
                
                {/* Selector Button */}
                <button
                  type='button'
                  className='absolute right-4 top-4 p-2.5 rounded-xl border border-gray-200 hover:border-[#C5A059]/40 hover:bg-[#FAF8F5] transition-all cursor-pointer group'
                  onClick={() => setIsSelect(!isSelect)}
                >
                  <ChevronDown className={`w-5 h-5 text-gray-600 group-hover:text-[#8C6F3D] transition-transform duration-300 ${isSelect ? 'rotate-180' : 'rotate-0'}`} />
                </button>

                {/* Dropdown Office List */}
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
                        className="absolute right-4 top-16 z-50 w-[calc(100%-2rem)] max-w-md bg-white rounded-2xl border border-[#E8D09E]/30 shadow-2xl overflow-hidden"
                      >
                        <div className="px-4 py-3 bg-[#FAF8F5] border-b border-[#E8D09E]/20">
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
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Operating Hours - Compact Preview */}
              <div className="bg-white rounded-3xl p-6 border border-[#E8D09E]/30 shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <Clock className="w-5 h-5 text-[#8C6F3D] shrink-0" />
                  <h4 className="font-bold text-[#1A1A1A]">Jam Operasional</h4>
                </div>
                <div className="space-y-2 text-sm">
                  {activeOffice.operatingHours.map((item: OperatingHours, idx: string | number) => (
                    <div key={idx} className="flex justify-between">
                      <span className="text-gray-600">{item.day}</span>
                      <span className={`font-semibold ${item.isClosed ? 'text-red-500' : 'text-[#1A1A1A]'}`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* CTA - Navigate to Contact */}
              <Link
                to="/contact"
                className="bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-6 text-white shadow-xl relative overflow-hidden block group"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageCircle className="w-5 h-5 text-[#E8D09E]" />
                    <h4 className="font-bold">Butuh Informasi Lengkap?</h4>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">
                    Lihat detail kontak, formulir pertanyaan, dan informasi lengkap lainnya di halaman Contact kami.
                  </p>
                  <div className="inline-flex items-center gap-2 text-[#E8D09E] font-bold text-sm group-hover:text-[#C5A059] transition-colors">
                    <span>Kunjungi Halaman Contact</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


function ValuesSection() {
  const values = [
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Keamanan Tingkat Tinggi",
      desc: "Menggunakan kombinasi hologram fisik dan enkripsi digital yang saling memvalidasi untuk mencegah duplikasi."
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Transparansi Penuh",
      desc: "Konsumen berhak mengetahui riwayat dan status keaslian produk secara instan dan tanpa biaya tambahan."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Inovasi Berkelanjutan",
      desc: "Kami terus memperbarui algoritma deteksi dan infrastruktur server untuk mengimbangi metode pemalsuan terbaru."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Berpusat pada Pengguna",
      desc: "Desain antarmuka yang intuitif memastikan siapa pun, dari berbagai kalangan, dapat melakukan verifikasi dengan mudah."
    }
  ]

  return (
    <section className="py-16 bg-[#FAF8F5] rounded-3xl border border-[#E8D09E]/30 px-6 md:px-12">
      <motion.div 
        className="text-center max-w-3xl mx-auto mb-12"
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] tracking-tight mb-4">
          Nilai-Nilai Inti Kami
        </h2>
        <p className="text-gray-600 text-lg">
          Prinsip yang memandu setiap keputusan dan pengembangan fitur di AuthenticGuards.
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        {values.map((value, idx) => (
          <motion.div 
            key={idx}
            variants={fadeInUp}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl flex items-center justify-center mb-5">
              {value.icon}
            </div>
            <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{value.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{value.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function TeamSection() {
  // ============================================================================
  // TODO: GANTI DATA DI BAWAH INI DENGAN PROFIL TIM MANAJEMEN/FOUNDER YANG SEBENARNYA
  // Data saat ini masih DUMMY/PLACEHOLDER untuk keperluan layout
  // ============================================================================
  const team = [
    {
      name: "Budi Santoso", // TODO: Ganti dengan nama asli
      role: "Founder & CEO",
      image: placeholderFounderImage, // TODO: Ganti dengan foto asli
      desc: "10+ tahun pengalaman di bidang cybersecurity dan supply chain management."
    },
    {
      name: "Siti Aminah", // TODO: Ganti dengan nama asli
      role: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400", // TODO: Ganti
      desc: "Ahli dalam arsitektur sistem terdistribusi dan enkripsi data."
    },
    {
      name: "Rizky Pratama", // TODO: Ganti dengan nama asli
      role: "Head of Partnerships",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400", // TODO: Ganti
      desc: "Membangun relasi strategis dengan brand-brand terkemuka di Asia Pasifik."
    }
  ]

  return (
    <section className="py-16 md:py-24">
      <motion.div 
        className="text-center max-w-3xl mx-auto mb-12"
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] tracking-tight mb-4">
          Dipimpin oleh Para Ahli
        </h2>
        <p className="text-gray-600 text-lg">
          Tim kami terdiri dari profesional yang berdedikasi untuk memberantas produk palsu.
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        {team.map((member, idx) => (
          <motion.div 
            key={idx}
            variants={fadeInUp}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="aspect-4/3 overflow-hidden bg-gray-100">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#1A1A1A]">{member.name}</h3>
              <p className="text-[#8C6F3D] font-semibold text-sm mb-3">{member.role}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{member.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-16">
      <motion.div 
        className="relative overflow-hidden rounded-3xl bg-[#1A1A1A] p-8 md:p-16 text-center"
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full bg-[#C5A059]/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Siap Melindungi Produk Anda?
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Bergabunglah dengan ratusan brand yang telah mempercayakan keamanan produk mereka kepada AuthenticGuards. Mulai verifikasi sekarang atau hubungi tim kami untuk kemitraan.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              to="/scan" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C5A059] text-[#1A1A1A] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#E8D09E] transition-all duration-300 shadow-lg shadow-[#C5A059]/20 hover:-translate-y-0.5"
            >
              Coba Verifikasi Sekarang
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300"
            >
              Hubungi Tim Sales
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8 md:space-y-12">
        <HeroSection />
        <StatsSection />
        <StorySection />
        <OfficesSection />
        <ValuesSection />
        <TeamSection />
        <CTASection />
      </div>
    </div>
  )
}