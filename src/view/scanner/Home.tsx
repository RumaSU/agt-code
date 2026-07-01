import { Link } from 'react-router'
import { motion } from 'motion/react'
import { 
  ArrowRight,
  Camera,
  CheckCircle2,
  Keyboard,
  ScanLine,
  ShieldCheck,
  Sparkles
} from 'lucide-react'

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" as const }
  }),
  hover: {
    y: -8,
    boxShadow: "0 20px 40px -10px rgba(140, 111, 61, 0.15)",
    transition: { duration: 0.3, ease: "easeOut" as const }
  }
}

export default function ScanHome() {
  // const cardVariants = {
  //   hidden: { opacity: 0, y: 30 },
  //   visible: (i) => ({ 
  //     opacity: 1, 
  //     y: 0,
  //     transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" }
  //   }),
  //   hover: { 
  //     y: -8, 
  //     boxShadow: "0 20px 40px -10px rgba(140, 111, 61, 0.15)",
  //     transition: { duration: 0.3, ease: "easeOut" }
  //   }
  // }

  return (
    <>
      {/* Header Section */}
      <div className="text-center space-y-4 max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 bg-[#E8D09E]/20 text-[#8C6F3D] px-4 py-2 rounded-full text-sm font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>Verifikasi Keaslian Produk</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
          Pilih Metode Verifikasi
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Kami menyediakan dua cara mudah dan aman untuk memastikan produk yang Anda miliki adalah 100% asli dan terdaftar di database AuthenticGuards.
        </p>
      </div>

      {/* Choice Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        
        {/* Card 1: Camera */}
        <motion.div
          custom={0}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ once: true }}
          className="group relative bg-white border-2 border-transparent hover:border-[#C5A059]/40 rounded-3xl p-8 shadow-sm transition-all duration-300 flex flex-col"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ScanLine className="w-24 h-24 text-[#8C6F3D]" />
          </div>
          
          <div className="w-16 h-16 bg-linear-to-br from-[#E8D09E] to-[#C5A059] rounded-2xl flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
            <Camera className="w-8 h-8" />
          </div>
          
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Pindai Kamera</h3>
          <p className="text-gray-600 leading-relaxed mb-6 flex-1">
            Cara tercepat dan paling direkomendasikan. Cukup arahkan kamera ponsel Anda ke kode QR pada label segel produk.
          </p>
          
          <ul className="space-y-3 mb-8">
            {["Otomatis terdeteksi dalam hitungan detik", "Tidak perlu mengetik kode manual", "Cocok untuk label yang kondisi baik"].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <Link
            to="/scan/camera"
            className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#8C6F3D] transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#8C6F3D]/20"
          >
            <span>Mulai Pindai</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Card 2: Manual */}
        <motion.div
          custom={1}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          whileHover="hover"
          viewport={{ once: true }}
          className="group relative bg-white border-2 border-transparent hover:border-[#C5A059]/40 rounded-3xl p-8 shadow-sm transition-all duration-300 flex flex-col"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Keyboard className="w-24 h-24 text-[#8C6F3D]" />
          </div>
          
          <div className="w-16 h-16 bg-gray-100 group-hover:bg-[#E8D09E]/20 rounded-2xl flex items-center justify-center text-gray-600 group-hover:text-[#8C6F3D] shadow-sm mb-6 group-hover:scale-110 transition-all duration-300">
            <Keyboard className="w-8 h-8" />
          </div>
          
          <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Input Manual</h3>
          <p className="text-gray-600 leading-relaxed mb-6 flex-1">
            Alternatif yang andal jika kode QR rusak, buram, terkena air, atau kamera ponsel Anda mengalami kendala.
          </p>
          
          <ul className="space-y-3 mb-8">
            {["Tetap akurat dan terverifikasi", "Cukup masukkan 6-12 digit kode unik", "Solusi terbaik untuk label rusak"].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-[#8C6F3D] shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <Link 
            to="/scan/search"
            className="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] py-4 rounded-xl font-bold text-lg hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
          >
            <span>Masukkan Kode</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>

      {/* Pro Tips Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-8 bg-linear-to-r from-amber-50 to-orange-50 border border-amber-200/60 rounded-2xl p-6 flex gap-4 items-start"
      >
        <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl shrink-0 mt-1">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-amber-900 mb-1">Tips Penting Sebelum Memulai</h4>
          <p className="text-sm text-amber-800 leading-relaxed">
            Pastikan Anda telah menggosok lapisan perak (<em>scratch section</em>) pada label untuk mendapatkan kode PIN rahasia (jika diminta oleh sistem). Lakukan pemindaian di area dengan pencahayaan yang cukup untuk hasil terbaik.
          </p>
        </div>
      </motion.div>
    </>
  )
}
