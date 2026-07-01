// import { useEffect, useState } from 'react';
import { Link, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { motion } from 'motion/react'
import { 
  Camera,
  Keyboard,
  ScanLine,
  HelpCircle,
  MessageCircle 
} from 'lucide-react'


// const cardVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: (i: number) => ({
//     opacity: 1,
//     y: 0,
//     transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" as const }
//   }),
//   hover: {
//     y: -8,
//     boxShadow: "0 20px 40px -10px rgba(140, 111, 61, 0.15)",
//     transition: { duration: 0.3, ease: "easeOut" as const }
//   }
// }

export default function ScanLayout() {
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
  
  // const listQuickAction = [
  //   'camera',
  //   'search'
  // ];
  // const [quickActionShow, setQuickActionShow] = useState<boolean>(true);
  
  // useEffect(() => {
  //   setQuickActionShow(listQuickAction.filter((v) => location.pathname.includes(v)).length > 0);
    
  //   console.log(quickActionShow);
  // }, [location.pathname]);
  
  // console.log(quickActionShow);
  const location = useLocation()
  const showQuickAction = location.pathname === '/scan/camera' || location.pathname === '/scan/search'
  
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="space-y-8 pb-8"
    >
      {/* Quick Action Header (Segmented Control) */}
      {/* {quickActionShow && ( */}
      {showQuickAction && (
        <div className="flex p-1.5 bg-gray-100/80 backdrop-blur-sm rounded-2xl max-w-md mx-auto border border-gray-200/50">
          <Link
            to="/scan/camera"
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
              location.pathname.includes('/camera') 
                ? 'bg-white text-[#1A1A1A] shadow-sm ring-1 ring-black/5' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
            }`}
          >
            <Camera className="w-4 h-4" />
            Pindai Kamera
          </Link>
          <Link
            to="/scan/search"
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
              location.pathname.includes('/search') 
                ? 'bg-white text-[#1A1A1A] shadow-sm ring-1 ring-black/5' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
            }`}
          >
            <Keyboard className="w-4 h-4" />
            Input Manual
          </Link>
        </div>
      )}
      
      <Outlet />
      
      {/* Help & Support Buffer Section (Menambahkan ruang dan navigasi tambahan sebelum footer) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-12 bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-3xl p-8 md:p-10 text-center"
      >
        <div className="inline-flex p-3 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-2xl mb-4">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-[#1A1A1A] mb-3">
          Masih Bingung atau Butuh Bantuan?
        </h3>
        <p className="text-gray-600 max-w-lg mx-auto mb-6 leading-relaxed">
          Jika Anda mengalami kendala saat memindai atau memiliki pertanyaan seputar keaslian produk, tim dukungan kami siap membantu Anda.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/help"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 text-[#1A1A1A] font-bold rounded-xl hover:bg-gray-50 hover:border-[#C5A059]/40 transition-all duration-300"
          >
            <ScanLine className="w-4 h-4" />
            Lihat Panduan Lengkap
          </Link>
          <Link 
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/20"
          >
            <MessageCircle className="w-4 h-4" />
            Hubungi Customer Service
          </Link>
        </div>
      </motion.div>
      
      <ScrollRestoration />
    </motion.div>
  )
}
