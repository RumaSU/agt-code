import { motion } from 'motion/react'

export default function ResultDetailLoading() {
  return (
    <motion.div 
      key="loading"
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      className="flex flex-col items-center justify-center py-20 space-y-4 bg-white rounded-3xl border border-[#E8D09E]/30 shadow-sm"
    >
      <div className="w-12 h-12 border-4 border-[#E8D09E] border-t-[#8C6F3D] rounded-full animate-spin" />
      <p className="text-gray-600 font-medium animate-pulse">Memverifikasi keaslian produk...</p>
    </motion.div>
  )
}