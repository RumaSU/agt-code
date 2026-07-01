import { useState } from 'react'
import { useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { Keyboard, ArrowRight, AlertTriangle, X, Search } from 'lucide-react'

export default function ScanSearchPage() {
  const navigate = useNavigate()
  const [manualCode, setManualCode] = useState('')

  // @ts-ignore
  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedCode = manualCode.trim().toUpperCase()
    if (cleanedCode.length >= 4) {
      navigate(`/scan/result/${encodeURIComponent(cleanedCode)}`)
    }
  }

  const handleClear = () => {
    setManualCode('')
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-6 max-w-2xl mx-auto"
    >
      {/* Input Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white border border-[#E8D09E]/30 rounded-3xl p-6 md:p-10 shadow-sm ring-1 ring-black/2"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl shrink-0">
            <Keyboard className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#1A1A1A]">Masukkan Kode Unik</h2>
            <p className="text-sm text-gray-500 mt-1">Kode biasanya terletak di bawah atau di samping kode QR pada label.</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#8C6F3D] transition-colors">
              <Search className="w-5 h-5" />
            </div>
            <input 
              type="text" 
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value.toUpperCase())}
              placeholder="CONTOH: AGT-88392"
              className="w-full pl-12 pr-12 py-5 rounded-xl border-2 border-gray-200 focus:border-[#8C6F3D] focus:ring-4 focus:ring-[#E8D09E]/20 outline-none transition-all font-mono text-xl tracking-widest uppercase bg-gray-50 focus:bg-white text-center md:text-left placeholder:tracking-normal placeholder:font-sans placeholder:text-gray-400"
              maxLength={20}
              autoFocus
            />
            {manualCode && (
              <button 
                type="button"
                onClick={handleClear}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                aria-label="Hapus input"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          <button 
            type="submit"
            disabled={manualCode.trim().length < 4}
            className="w-full cursor-pointer py-4 bg-[#1A1A1A] text-white font-bold text-lg rounded-xl hover:bg-[#8C6F3D] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#1A1A1A] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
          >
            <span>Verifikasi Kode</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </motion.div>

      {/* Helper Text */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-amber-50/80 border border-amber-100 rounded-xl p-4 flex gap-3 items-start"
      >
        <div className="p-1.5 bg-amber-100 text-amber-700 rounded-lg mt-0.5 shrink-0">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div className="space-y-1">
          <h4 className="font-semibold text-amber-950 text-sm">Perhatian Saat Mengetik</h4>
          <p className="text-amber-800 text-xs leading-relaxed">
            Pastikan Anda mengetik kode dengan teliti. Huruf <strong>'O'</strong> dan angka <strong>'0'</strong>, atau huruf <strong>'I'</strong> dan angka <strong>'1'</strong> sering tertukar. Sistem akan otomatis mengubah semua huruf menjadi kapital.
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
