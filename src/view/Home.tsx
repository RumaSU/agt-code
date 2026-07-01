import { useState } from 'react'
import { Link } from 'react-router'
import { Globe, CheckCircle, Zap, ArrowRight, ShieldAlert, Smartphone, ShieldCheck, Fingerprint } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

function HeroFeatures() {
  const features = [
    { icon: <CheckCircle className="w-4 h-4 text-emerald-600" />, text: "Akurasi 99.9%" },
    { icon: <Fingerprint className="w-4 h-4 text-[#8C6F3D]" />, text: "Scratch PIN Unik" },
    { icon: <Zap className="w-4 h-4 text-amber-600" />, text: "Verifikasi Real-time" }
  ]

  return (
    <div className="flex flex-wrap gap-3 pt-4">
      {features.map((item, idx) => (
        <div 
          key={idx}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/70 backdrop-blur-md border border-gray-200/60 shadow-sm transition-transform hover:scale-105 duration-200"
        >
          {item.icon}
          <span className="text-sm font-semibold text-gray-700 tracking-wide">{item.text}</span>
        </div>
      ))}
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#FAF8F5] via-[#F5EFE6] to-[#E8D09E]/30 p-6 md:p-10 lg:p-14 border border-[#E8D09E]/40 shadow-sm">
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-72 h-72 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-56 h-56 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 max-w-3xl space-y-8">
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-[#C5A059]/30 px-4 py-2 rounded-full shadow-sm">
          <Globe className="w-4 h-4 text-[#8C6F3D]" />
          <p className="text-sm text-[#8C6F3D] font-medium">
            Pelopor <span className="font-bold text-[#1A1A1A]">Asia Pasifik</span>
          </p>
        </div>
        
        <div className="space-y-4">
          <p className="text-[#8C6F3D] font-bold tracking-widest uppercase text-xs md:text-sm">
            Sistem Anti-Counterfeit
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1A1A1A] leading-[1.1]">
            Pastikan Produk Anda <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] via-[#C5A059] to-[#8C6F3D]">
              100% Original
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
            Alat verifikasi cepat dan terpercaya. Integrasikan keamanan tingkat tinggi ke dalam genggaman Anda melalui proteksi scratch PIN dan database real-time untuk menjamin keaslian produk.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/scan" 
            className="group inline-flex items-center justify-center gap-3 bg-[#1A1A1A] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg shadow-[#1A1A1A]/10 hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5"
          >
            <span>Mulai Verifikasi</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        <div className="pt-6 border-t border-[#C5A059]/20">
          <HeroFeatures />
        </div>
      </div>
    </section>
  )
}

function FeatureSwapper() {
  const [activeIndex, setActiveIndex] = useState(0)

  const features = [
    {
      id: 'accuracy',
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Akurasi 99.9%",
      shortDesc: "Sistem validasi anti-duplikasi.",
      fullDesc: "Didukung oleh arsitektur database terenkripsi yang memastikan setiap kode QR dan kombinasi PIN hanya dapat dipindai dan diverifikasi satu kali. Ini menghilangkan risiko duplikasi, cloning, atau pemalsuan label secara total.",
      gradient: "from-emerald-500/5 to-emerald-500/[0.02]",
      borderColor: "border-emerald-100",
      iconColor: "text-emerald-600",
      bgIcon: "bg-emerald-100"
    },
    {
      id: 'pin',
      icon: <Fingerprint className="w-8 h-8" />,
      title: "Scratch PIN Unik",
      shortDesc: "Keamanan fisik & digital.",
      fullDesc: "Jembatan keamanan premium antara produk fisik dan sistem digital. Lapisan scratch hologram yang tidak dapat dipalsukan melindungi 6 digit security PIN rahasia Anda, memastikan hanya pemilik sah yang dapat membuka kode tersebut.",
      gradient: "from-[#C5A059]/10 to-[#E8D09E]/5",
      borderColor: "border-[#C5A059]/20",
      iconColor: "text-[#8C6F3D]",
      bgIcon: "bg-[#E8D09E]/30"
    },
    {
      id: 'realtime',
      icon: <Zap className="w-8 h-8" />,
      title: "Verifikasi Real-time",
      shortDesc: "Konfirmasi instan dalam detik.",
      fullDesc: "Dapatkan konfirmasi keaslian produk dalam hitungan milidetik. Tanpa proses manual yang lambat atau antrian verifikasi, sistem kami langsung memberikan status otentikasi dan riwayat klaim secara transparan.",
      gradient: "from-blue-500/5 to-blue-500/[0.02]",
      borderColor: "border-blue-100",
      iconColor: "text-blue-600",
      bgIcon: "bg-blue-100"
    }
  ]

  const activeFeature = features[activeIndex]

  return (
    <section className="py-8 md:py-16">
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] tracking-tight">
          Mengapa Memilih Sistem Kami?
        </h2>
        <p className="text-gray-500 text-lg leading-relaxed">
          Kombinasi teknologi canggih dan keamanan fisik untuk memberikan jaminan keaslian produk yang tak tertandingi.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
        <div className="lg:col-span-4 flex flex-col gap-3">
          {features.map((feature, index) => (
            <button
              key={feature.id}
              onClick={() => setActiveIndex(index)}
              className={`group relative flex items-center gap-4 p-5 rounded-2xl text-left transition-all duration-300 border ${
                activeIndex === index
                  ? 'bg-white border-[#C5A059]/40 shadow-lg shadow-[#E8D09E]/10 scale-[1.02]'
                  : 'bg-gray-50/50 border-transparent hover:bg-white hover:border-gray-200 hover:shadow-md'
              }`}
            >
              <div className={`p-3 rounded-xl transition-colors duration-300 ${
                activeIndex === index ? feature.bgIcon : 'bg-gray-200/50 group-hover:bg-gray-200'
              }`}>
                <div className={`transition-colors duration-300 ${
                  activeIndex === index ? feature.iconColor : 'text-gray-500 group-hover:text-gray-700'
                }`}>
                  {feature.icon}
                </div>
              </div>
              <div className="flex-1">
                <h3 className={`font-bold text-lg transition-colors duration-300 ${
                  activeIndex === index ? 'text-[#1A1A1A]' : 'text-gray-600 group-hover:text-gray-900'
                }`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 mt-0.5">{feature.shortDesc}</p>
              </div>
              {activeIndex === index && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute right-4 w-2 h-2 rounded-full bg-[#8C6F3D]"
                />
              )}
            </button>
          ))}
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className={`h-full relative overflow-hidden rounded-3xl border bg-linear-to-br ${activeFeature.gradient} ${activeFeature.borderColor} p-8 md:p-12 flex flex-col justify-center`}
            >
              <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-40 ${activeFeature.bgIcon}`} />
              
              <div className="relative z-10 space-y-6">
                <div className={`inline-flex p-4 rounded-2xl w-fit ${activeFeature.bgIcon} ${activeFeature.iconColor}`}>
                  {activeFeature.icon}
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-3xl md:text-4xl font-bold text-[#1A1A1A]">
                    {activeFeature.title}
                  </h3>
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl">
                    {activeFeature.fullDesc}
                  </p>
                </div>

                <div className="pt-4">
                  <Link 
                    to="/scan" 
                    className="inline-flex items-center gap-2 text-[#8C6F3D] font-bold hover:text-[#6b5530] transition-colors group"
                  >
                    <span>Coba verifikasi sekarang</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function VerificationSection() {
  const steps = [
    {
      num: "01",
      icon: <Smartphone className="w-6 h-6" />,
      title: "Pindai Kode QR",
      desc: "Arahkan kamera handphone Anda langsung pada kode QR unik yang tertera di label segel kemasan barang.",
      color: "text-[#8C6F3D]",
      bg: "bg-[#E8D09E]/20"
    },
    {
      num: "02",
      icon: <Fingerprint className="w-6 h-6" />,
      title: "Gosok Pelindung PIN",
      desc: "Gosok perlahan lapisan pelindung (scratch section) pada fisik label untuk melihat 6 digit security PIN rahasia.",
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      num: "03",
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Masukkan PIN & Klaim",
      desc: "Ketikkan 6 digit security PIN ke kolom input web app, lalu klik tombol Claim untuk validasi status otentikasi.",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    }
  ]

  return (
    <section className="space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight">
          Panduan Verifikasi & Klaim Produk
        </h2>
        <p className="text-gray-500 leading-relaxed">
          Ikuti 3 langkah mudah berikut setelah Anda menekan tombol pemindai untuk memastikan keaslian produk yang Anda beli.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute top-4 right-4 text-7xl font-black text-gray-50 group-hover:text-[#E8D09E]/30 transition-colors duration-300 pointer-events-none select-none font-mono">
              {step.num}
            </div>
            
            <div className={`w-14 h-14 rounded-2xl ${step.bg} ${step.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
              {step.icon}
            </div>
            
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-3 relative z-10">{step.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed relative z-10">{step.desc}</p>
          </div>
        ))}
      </div>
    
      <div className="bg-[#FAF8F5] border border-[#E8D09E]/40 rounded-2xl p-5 md:p-6 flex gap-4 items-start shadow-sm">
        <div className="p-2.5 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl shrink-0 mt-0.5">
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-[#1A1A1A] text-base">Kendala Saat Memindai?</h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            Jika kamera tidak merespons atau kode QR fisik sedikit buram/rusak, Anda tetap bisa memasukkan kode unik autentikasi produk secara manual pada kolom pencarian di halaman pemindai.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      {/* <style>{`
        @import url('https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.16/index.css');
        body { font-family: 'Inter', sans-serif; background-color: #FAFAFA; }
      `}</style> */}
      <div className="min-h-screen text-[#1A1A1A]">
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-16 space-y-16 md:space-y-24">
          <HeroSection />
          <FeatureSwapper />
          <VerificationSection />
        </div>
      </div>
    </>
  )
}
