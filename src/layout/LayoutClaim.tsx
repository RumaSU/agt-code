import { useState, useEffect, createContext, useContext, useRef } from "react"
import { Outlet, Link, useLocation, useNavigate } from "react-router"
import { motion } from 'motion/react'
import { Lock, ShieldAlert, ArrowLeft, Loader2 } from 'lucide-react'

// 1. Buat Context
const ClaimContext = createContext<{ code: string; coords: { latitude: number; longitude: number }; pin: boolean } | null>(null)

// 2. Buat Provider
export const ClaimProvider = ({ children, initialCode, initialCoords, initialPin }: { 
  children: React.ReactNode
  initialCode: string
  initialCoords: { latitude: number; longitude: number }
  initialPin: boolean
}) => {
  // Data di dalam Provider tidak akan berubah selama Layout tidak unmount
  const [claimData] = useState({
    code: initialCode,
    coords: initialCoords,
    pin: initialPin
  })

  return (
    <ClaimContext.Provider value={claimData}>
      {children}
    </ClaimContext.Provider>
  )
}

// 3. Buat Custom Hook
export const useClaimData = () => {
  const context = useContext(ClaimContext)
  if (!context) {
    throw new Error("useClaimData must be used within ClaimProvider")
  }
  return context
}

const isPageReload = (): boolean => {
  const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (navEntries.length > 0) {
    return navEntries[0].type === 'reload'
  }
  
  // @ts-ignore
  if (performance.navigation) {
    // @ts-ignore
    return performance.navigation.type === 1
  }
  
  return false
}

export default function ClaimLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  
  const [isValid, setIsValid] = useState(false)
  const [isLoading, setLoading] = useState(true)
  const [validatedData, setValidatedData] = useState<{ code: string; coords: any; pin: boolean } | null>(null)
  const [errorMessage, setErrorMessage] = useState("")
  
  const isInitialMount = useRef(true)
  
  useEffect(() => {
    console.log(isInitialMount);
    
    if (isInitialMount.current) {
      isInitialMount.current = false
      
      if (isPageReload()) {
        console.log("[ClaimLayout] Halaman di-refresh. State navigation diabaikan.")
        setValidatedData(null)
      }
    }
    
    if (validatedData) {
      setIsValid(true)
      setLoading(false)
      return
    }

    const searchParams = new URLSearchParams(location.search)
    const codeFromQuery = searchParams.get('code')
    const state = location.state as any
    
    const code = codeFromQuery || state?.code
    const coords = state?.coords
    const pin = state?.pin
    
    let valid = true
    let error = ""
    
    // 1. Validasi Kode Produk
    if (!code || typeof code !== 'string' || code.trim() === '') {
      valid = false
      error = "Kode produk tidak ditemukan. Silakan pindai ulang produk Anda untuk memulai proses klaim."
    } 
    // 2. Validasi Data Lokasi (GPS)
    else if (!coords || typeof coords.latitude === 'undefined' || typeof coords.longitude === 'undefined') {
      valid = false
      error = "Data lokasi tidak lengkap. Sistem keamanan kami memerlukan data GPS untuk memvalidasi klaim. Silakan ulangi proses dari halaman pemindaian."
    }
    
    // Simpan data jika valid
    if (valid) {
      setValidatedData({ code, coords, pin })
      setIsValid(true)
    } else {
      setErrorMessage(error)
      setIsValid(false)
    }
    
    setLoading(false)
  }, [location]) // validatedData di dependency array memastikan efek ini stabil
  
  // Tampilan Loading saat memvalidasi
  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-10 h-10 text-[#8C6F3D] animate-spin" />
        <p className="text-gray-600 font-medium">Memverifikasi akses klaim...</p>
      </div>
    )
  }
  
  // Tampilan Error jika data tidak valid
  if (!isValid) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white border border-red-100 rounded-3xl p-8 shadow-sm"
        >
          <div className="inline-flex p-4 rounded-full bg-red-100 text-red-600 mb-6 mx-auto">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-3">Akses Ditolak</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">{errorMessage}</p>
          <button 
            onClick={() => navigate('/scan')}
            className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/20"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Pemindaian
          </button>
        </motion.div>
      </div>
    )
  }
  
  // Tampilan Utama jika Valid
  // ClaimProvider membungkus Outlet, sehingga semua child route punya akses ke useClaimData()
  return (
    <ClaimProvider initialCode={validatedData!.code} initialCoords={validatedData!.coords} initialPin={validatedData!.pin}>
      <div className="flex-1 px-4 md:px-8 py-8 md:py-12">
        <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
          
          {/* Render Halaman Anak (Login, Register, atau Form Klaim) */}
          <Outlet />
          
          {/* Trust & Security Footer Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-3 pt-8 border-t border-gray-100"
          >
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Data Anda dienkripsi dan aman sesuai standar industri.</span>
            </div>
            <p className="text-xs text-gray-400 text-center max-w-md leading-relaxed">
              Dengan melanjutkan, Anda menyetujui <Link to="/term-condition" className="underline hover:text-[#8C6F3D] transition-colors">Syarat & Ketentuan</Link> serta <Link to="/privacy-policy" className="underline hover:text-[#8C6F3D] transition-colors">Kebijakan Privasi</Link> kami.
            </p>
          </motion.div>
          
        </div>
      </div>
    </ClaimProvider>
  )
}
