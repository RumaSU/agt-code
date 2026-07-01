import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import {
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Eye,
  EyeOff,
  Loader2,
  KeyRound,
  AlertCircle,
  Award,
  Gift,
  HeadphonesIcon,
  Phone,
  Globe,
  MessageCircle,
  HelpCircle,
  ScanLine,
  Package,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  PartyPopper,
  RefreshCw,
  X,
  AlertTriangle
} from 'lucide-react'

const url_api = import.meta.env.VITE_API_URL
const url_api_target = 'web/claim'
const api_app_id = import.meta.env.VITE_API_APP_ID

// ============================================================================
// INTERFACES
// ============================================================================
interface ClaimError {
  title: string
  message: string
  field?: 'email' | 'password' | 'pin' | 'general'
}

interface ClaimState {
  code: string
  coords: { latitude: number; longitude: number }
  pin: boolean
  product?: {
    name: string
    image: string | null
    size?: string
    color?: string
  }
  brand?: {
    name: string
    supportPhone?: string
    supportEmail?: string
    website?: string
  }
}

interface ConflictData {
  code: string
  brandName: string
  productName: string
  message: string
}

// ============================================================================
// MAIN COMPONENT: ClaimLandingPage
// ============================================================================
export default function ClaimLandingPage() {
  const location = useLocation()
  
  const state = location.state as ClaimState | null
  
  const hasCode = state?.code && typeof state.code === 'string' && state.code.trim() !== ''
  const hasCoords = state?.coords && 
    typeof state.coords.latitude !== 'undefined' && 
    typeof state.coords.longitude !== 'undefined'
  const isAccessValid = hasCode && hasCoords
  
  if (!isAccessValid) {
    return <AccessDeniedScreen hasCode={Boolean(hasCode)} hasCoords={Boolean(hasCoords)} />
  }
  
  return (
    <>
      <ClaimForm state={state!} />
      <HelpSupportSection />
    </>
  )
}

// ============================================================================
// COMPONENT: AccessDeniedScreen
// ============================================================================
function AccessDeniedScreen({ hasCode, hasCoords }: { hasCode: boolean; hasCoords: boolean }) {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full bg-white border border-red-100 rounded-3xl p-8 shadow-sm"
      >
        <div className="inline-flex p-4 rounded-full bg-red-100 text-red-600 mb-6 mx-auto">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold text-[#1A1A1A] mb-3">Akses Ditolak</h2>
        <p className="text-gray-600 mb-3 leading-relaxed">
          Data klaim tidak lengkap atau tidak valid. 
          {!hasCode && ' Kode produk tidak ditemukan.'}
          {!hasCoords && ' Data lokasi (GPS) tidak tersedia.'}
        </p>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          Untuk menjaga keamanan dan integritas data, silakan pindai ulang produk Anda dari awal.
        </p>
        <button 
          onClick={() => navigate('/scan')}
          className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/20"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Pemindaian
        </button>
        
        <div className="mt-6 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400 leading-relaxed">
            Jika masalah berlanjut, silakan hubungi{' '}
            <Link to="/contact" className="text-[#8C6F3D] font-semibold hover:underline">
              Customer Service
            </Link>{' '}
            kami.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

// ============================================================================
// COMPONENT: ClaimForm
// ============================================================================
function ClaimForm({ state }: { state: ClaimState }) {
  const navigate = useNavigate()
  
  const productCode = state.code
  const hasPin = state.pin ?? false
  const product = state.product || { name: 'Produk', image: null, size: '', color: '' }
  const brand = state.brand || { name: 'Brand', supportPhone: '', supportEmail: '', website: '' }
  const coords = state.coords
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    pin: ''
  })
  
  const [showPassword, setShowPassword] = useState(false)
  const [showPin, setShowPin] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<ClaimError | null>(null)
  
  // Modal states
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [showConflictModal, setShowConflictModal] = useState(false)
  const [countdown, setCountdown] = useState(5)
  const [successData, setSuccessData] = useState<{ title: string; message: string } | null>(null)
  const [conflictData, setConflictData] = useState<ConflictData | null>(null)
  
  // Countdown timer untuk auto-redirect (success modal)
  useEffect(() => {
    if (!showSuccessModal) return
    
    if (countdown <= 0) {
      navigate(`/scan/result/${encodeURIComponent(productCode)}`)
      return
    }
    
    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1)
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [showSuccessModal, countdown, navigate, productCode])
  
  const handleManualRedirect = () => {
    navigate(`/scan/result/${encodeURIComponent(productCode)}`)
  }
  
  const handleContactCS = () => {
    // Navigate ke contact page dengan state berisi konteks masalah
    navigate('/contact', {
      state: {
        issue: 'claim_conflict',
        productCode: conflictData?.code || productCode,
        brandName: conflictData?.brandName || brand.name,
        errorMessage: conflictData?.message || 'Produk sudah diklaim oleh pengguna lain'
      }
    })
  }
  
  const handleRescan = () => {
    setShowConflictModal(false)
    navigate('/scan')
  }
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (error) setError(null)
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isLoading) return
    
    setIsLoading(true)
    setError(null)
    
    const claimUrl = `${url_api}/${url_api_target}/${encodeURIComponent(productCode)}`
    
    try {
      const response = await axios.post(claimUrl, {
        appid: api_app_id,
        latitude: coords.latitude,
        longitude: coords.longitude,
        email: formData.email,
        password: formData.password,
        pin: formData.pin || undefined
      })
      
      const data = response.data
      
      if (data.status === 'success') {
        setSuccessData({
          title: data.title || 'Klaim Berhasil!',
          message: data.message || 'Produk berhasil diklaim atas nama Anda.'
        })
        setCountdown(5)
        setShowSuccessModal(true)
      }
    } catch (err: any) {
      const response = err.response
      const status = response?.status
      const data = response?.data
      
      // 🔑 Handle khusus untuk 409 Conflict (Produk sudah diklaim)
      if (status === 409) {
        setConflictData({
          code: productCode,
          brandName: brand.name,
          productName: product.name,
          message: data?.message || 'Kode ini sudah diklaim oleh pengguna lain.'
        })
        setShowConflictModal(true)
        setIsLoading(false)
        return
      }
      
      // Error handling untuk status lainnya (inline di form)
      let errorMessage: ClaimError = {
        title: 'Klaim Gagal',
        message: 'Terjadi kesalahan saat memproses klaim. Silakan coba lagi.',
        field: 'general'
      }
      
      if (data?.title) errorMessage.title = data.title
      if (data?.message) errorMessage.message = data.message
      
      switch (status) {
        case 401:
          if (data?.message?.toLowerCase().includes('pin')) {
            errorMessage.field = 'pin'
            errorMessage.message = 'PIN yang Anda masukkan salah. Periksa kembali PIN pada kemasan produk.'
          } else {
            errorMessage.field = 'password'
            errorMessage.message = 'Password yang Anda masukkan salah. Periksa kembali kredensial Anda.'
          }
          break
          
        case 404:
          if (data?.message?.toLowerCase().includes('email')) {
            errorMessage.field = 'email'
            errorMessage.message = 'Email tidak terdaftar dalam sistem. Silakan daftar akun terlebih dahulu.'
          } else {
            errorMessage.field = 'general'
            errorMessage.message = 'Kode produk tidak ditemukan. Silakan pindai ulang produk Anda.'
          }
          break
          
        case 422:
          if (data?.message?.toLowerCase().includes('pin')) {
            errorMessage.field = 'pin'
            errorMessage.message = 'Produk ini dilindungi PIN. Harap masukkan PIN yang tertera pada kemasan.'
          } else if (data?.message?.toLowerCase().includes('email') || data?.message?.toLowerCase().includes('password')) {
            errorMessage.field = 'general'
            errorMessage.message = 'Email dan Password wajib diisi untuk melanjutkan klaim.'
          }
          break
          
        case 400:
          errorMessage.field = 'general'
          errorMessage.message = 'Kode tidak valid atau data produk tidak ditemukan.'
          break
          
        default:
          if (!response) {
            errorMessage.message = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'
          }
          break
      }
      
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <>
      <div className="w-full max-w-md mx-auto space-y-6">
        <ProductSummaryHeader product={product} brand={brand} />
        
        <div className="bg-white border border-[#E8D09E]/30 rounded-2xl shadow-lg p-6">
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-[#8C6F3D]" />
              <h3 className="text-lg font-bold text-[#1A1A1A]">Masuk untuk Klaim</h3>
            </div>
            <p className="text-sm text-gray-500">
              Gunakan akun AuthenticGuards Anda untuk mengklaim produk ini.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className={`p-3 rounded-xl flex items-start gap-2 ${
                    error.field === 'general' 
                      ? 'bg-red-50 border border-red-100' 
                      : 'bg-amber-50 border border-amber-100'
                  }`}>
                    <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${
                      error.field === 'general' ? 'text-red-600' : 'text-amber-600'
                    }`} />
                    <div className="flex-1">
                      <p className={`text-sm font-bold mb-0.5 ${
                        error.field === 'general' ? 'text-red-900' : 'text-amber-900'
                      }`}>
                        {error.title}
                      </p>
                      <p className={`text-xs leading-relaxed ${
                        error.field === 'general' ? 'text-red-700' : 'text-amber-700'
                      }`}>
                        {error.message}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-semibold text-gray-700">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white ${
                    error?.field === 'email'
                      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                      : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
                  }`}
                  placeholder="nama@email.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-semibold text-gray-700">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-11 pr-12 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white ${
                    error?.field === 'password'
                      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                      : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
                  }`}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {hasPin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  <label htmlFor="pin" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-[#8C6F3D]" />
                    PIN Produk
                    <span className="text-xs font-normal text-gray-500">(Wajib)</span>
                  </label>
                  <div className="relative">
                    <input
                      id="pin"
                      type={showPin ? 'text' : 'password'}
                      name="pin"
                      required={hasPin}
                      value={formData.pin}
                      onChange={handleChange}
                      className={`w-full px-4 pr-12 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white font-mono text-center text-lg tracking-widest ${
                        error?.field === 'pin'
                          ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                          : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
                      }`}
                      placeholder="••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPin(!showPin)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                    >
                      {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Gosok lapisan perak pada kemasan untuk melihat 6 digit PIN rahasia.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-[#C5A059] text-[#1A1A1A] font-bold py-3.5 rounded-xl hover:bg-[#E8D09E] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-[#C5A059]/30 hover:-translate-y-0.5 active:translate-y-0 mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Memproses Klaim...</span>
                </>
              ) : (
                <>
                  <Award className="w-5 h-5" />
                  <span>Klaim Produk Sekarang</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <p className="text-xs text-gray-500">
                Transaksi aman & terenkripsi end-to-end
              </p>
            </div>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-500">Belum punya akun?</span>
            </div>
          </div>

          <Link 
            to="/account/register"
            className="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] py-3 rounded-xl font-bold hover:bg-[#1A1A1A] hover:text-white transition-all duration-300 group"
          >
            <span>Daftar Akun Baru</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <BrandSupportActions brand={brand} />
      </div>

      {/* Modals */}
      <SuccessModal
        show={showSuccessModal}
        data={successData}
        product={product}
        brand={brand}
        countdown={countdown}
        onClose={() => setShowSuccessModal(false)}
        onManualRedirect={handleManualRedirect}
      />

      <ConflictErrorModal
        show={showConflictModal}
        data={conflictData}
        onClose={() => setShowConflictModal(false)}
        onContactCS={handleContactCS}
        onRescan={handleRescan}
      />
    </>
  )
}

// ============================================================================
// COMPONENT: ProductSummaryHeader
// ============================================================================
function ProductSummaryHeader({ product, brand }: { 
  product: { name: string; image: string | null; size?: string; color?: string }
  brand: { name: string }
}) {
  const benefits = [
    { icon: <ShieldCheck className="w-3.5 h-3.5" />, text: "Garansi Resmi" },
    { icon: <Gift className="w-3.5 h-3.5" />, text: "Poin Reward" },
    { icon: <HeadphonesIcon className="w-3.5 h-3.5" />, text: "Support Prioritas" }
  ]
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-2xl p-5 text-white shadow-lg relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-40 h-40 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center shrink-0 border border-white/20 overflow-hidden">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <Package className="w-8 h-8 text-[#E8D09E]" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Award className="w-4 h-4 text-[#E8D09E]" />
              <span className="text-xs font-bold text-[#E8D09E] uppercase tracking-wider">Klaim Produk</span>
            </div>
            <h2 className="text-base font-bold leading-tight mb-1 truncate">
              {product.name}
            </h2>
            <p className="text-xs text-gray-300">
              {brand.name}
            </p>
            {(product.size || product.color) && (
              <p className="text-xs text-gray-400 mt-1">
                {product.size && <span>Size: {product.size}</span>}
                {product.size && product.color && <span> • </span>}
                {product.color && <span>{product.color}</span>}
              </p>
            )}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 pt-1">
          {benefits.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5 bg-white/5 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px] font-medium text-[#E8D09E] border border-white/10">
              {item.icon}
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ============================================================================
// COMPONENT: BrandSupportActions
// ============================================================================
function BrandSupportActions({ brand }: { 
  brand: { name: string; supportPhone?: string; supportEmail?: string; website?: string }
}) {
  if (!brand.supportPhone && !brand.supportEmail && !brand.website) return null
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-2xl p-5"
    >
      <div className="flex items-center gap-2 mb-3">
        <HelpCircle className="w-4 h-4 text-[#8C6F3D]" />
        <h4 className="text-sm font-bold text-[#1A1A1A]">Butuh bantuan dari {brand.name}?</h4>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {brand.supportPhone && (
          <a 
            href={`tel:${brand.supportPhone}`}
            className="flex items-center justify-center gap-2 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-[#C5A059]/40 hover:bg-white transition-all"
          >
            <Phone className="w-4 h-4 text-[#8C6F3D]" />
            <span>Telepon</span>
          </a>
        )}
        
        {brand.supportEmail && (
          <a 
            href={`mailto:${brand.supportEmail}`}
            className="flex items-center justify-center gap-2 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-[#C5A059]/40 hover:bg-white transition-all"
          >
            <Mail className="w-4 h-4 text-[#8C6F3D]" />
            <span>Email</span>
          </a>
        )}
        
        {brand.website && (
          <a 
            href={brand.website.startsWith('http') ? brand.website : `https://${brand.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-[#C5A059]/40 hover:bg-white transition-all"
          >
            <Globe className="w-4 h-4 text-[#8C6F3D]" />
            <span>Website</span>
          </a>
        )}
      </div>
    </motion.div>
  )
}

// ============================================================================
// COMPONENT: HelpSupportSection
// ============================================================================
function HelpSupportSection() {
  return (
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
  )
}

// ============================================================================
// COMPONENT: SuccessModal
// ============================================================================
function SuccessModal({ 
  show, 
  data, 
  product, 
  brand, 
  countdown, 
  onClose, 
  onManualRedirect 
}: {
  show: boolean
  data: { title: string; message: string } | null
  product: { name: string; image: string | null }
  brand: { name: string }
  countdown: number
  onClose: () => void
  onManualRedirect: () => void
}) {
  return (
    <AnimatePresence>
      {show && data && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 pointer-events-auto border border-[#E8D09E]/30 relative overflow-hidden">
              
              <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-100/40 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#E8D09E]/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.2
                      }}
                      className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/30"
                    >
                      <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
                    </motion.div>
                    
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.5, 0] }}
                      transition={{ duration: 1.5, delay: 0.3, repeat: Infinity, repeatDelay: 2 }}
                      className="absolute inset-0 rounded-full border-4 border-emerald-400/30"
                    />
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0, rotate: -30 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5, type: "spring" }}
                      className="absolute -top-2 -right-2 bg-amber-400 p-2 rounded-full shadow-lg"
                    >
                      <PartyPopper className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center space-y-2 mb-6"
                >
                  <h3 className="text-2xl font-extrabold text-[#1A1A1A]">
                    {data.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {data.message}
                  </p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-2xl p-4 mb-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-[#E8D09E]/40 overflow-hidden shrink-0">
                      {product.image ? (
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <Package className="w-6 h-6 text-[#8C6F3D]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#8C6F3D] uppercase tracking-wider mb-0.5">Produk Diklaim</p>
                      <p className="text-sm font-bold text-[#1A1A1A] truncate">{product.name}</p>
                      <p className="text-xs text-gray-500 truncate">{brand.name}</p>
                    </div>
                    <div className="p-1.5 bg-emerald-100 rounded-lg shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-center mb-6"
                >
                  <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full">
                    <RefreshCw className="w-3.5 h-3.5 text-blue-600 animate-spin" style={{ animationDuration: '3s' }} />
                    <p className="text-xs font-medium text-blue-900">
                      Mengarahkan kembali ke hasil verifikasi dalam{' '}
                      <span className="font-bold text-blue-600 tabular-nums">{countdown}</span> detik...
                    </p>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-col gap-3"
                >
                  <button
                    onClick={onManualRedirect}
                    className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] text-white font-bold py-3.5 rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <span>Lihat Hasil Verifikasi</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={onClose}
                    className="w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 hover:border-[#C5A059]/40 transition-all duration-300"
                  >
                    <span>Tutup</span>
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ============================================================================
// COMPONENT: ConflictErrorModal (NEW - untuk HTTP 409)
// ============================================================================
function ConflictErrorModal({ 
  show, 
  data, 
  onClose, 
  onContactCS, 
  onRescan 
}: {
  show: boolean
  data: ConflictData | null
  onClose: () => void
  onContactCS: () => void
  onRescan: () => void
}) {
  return (
    <AnimatePresence>
      {show && data && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9998]"
            onClick={onClose}
          />
          
          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full pointer-events-auto border-2 border-amber-200 relative overflow-hidden">
              
              {/* Decorative Background - amber/red theme untuk warning */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-100/50 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />
              
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-500 hover:text-gray-700 hover:bg-white transition-all shadow-sm"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="relative z-10 p-8">
                
                {/* Warning Icon dengan shake animation */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ 
                        scale: 1, 
                        rotate: 0,
                      }}
                      transition={{ 
                        type: "spring",
                        stiffness: 200,
                        damping: 15,
                        delay: 0.2
                      }}
                      className="w-24 h-24 bg-gradient-to-br from-amber-400 to-red-500 rounded-full flex items-center justify-center shadow-xl shadow-amber-500/30"
                    >
                      <motion.div
                        animate={{
                          rotate: [0, -10, 10, -10, 10, 0]
                        }}
                        transition={{
                          duration: 0.5,
                          delay: 0.6,
                          repeat: 1
                        }}
                      >
                        <ShieldAlert className="w-12 h-12 text-white" strokeWidth={2.5} />
                      </motion.div>
                    </motion.div>
                    
                    {/* Pulse ring warning */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.5, 0] }}
                      transition={{ duration: 2, delay: 0.3, repeat: Infinity, repeatDelay: 1 }}
                      className="absolute inset-0 rounded-full border-4 border-amber-400/40"
                    />
                  </div>
                </div>
                
                {/* Title & Message */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-center space-y-2 mb-6"
                >
                  <h3 className="text-2xl font-extrabold text-[#1A1A1A]">
                    Produk Sudah Diklaim
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {data.message}
                  </p>
                </motion.div>
                
                {/* Product Info Card - untuk referensi saat hubungi CS */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <p className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                      Informasi Produk
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Kode Produk</span>
                      <span className="text-sm font-mono font-bold text-[#1A1A1A] bg-white px-2 py-0.5 rounded border border-gray-200">
                        {data.code}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Nama Produk</span>
                      <span className="text-sm font-semibold text-[#1A1A1A] truncate ml-4 max-w-[180px]">
                        {data.productName}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Brand</span>
                      <span className="text-sm font-semibold text-[#1A1A1A]">
                        {data.brandName}
                      </span>
                    </div>
                  </div>
                </motion.div>
                
                {/* Instruction Box */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6"
                >
                  <p className="text-xs text-blue-900 leading-relaxed">
                    <strong className="font-bold">Jika Anda adalah pemilik sah produk ini,</strong> segera hubungi customer service dengan menyertakan informasi di atas untuk verifikasi lebih lanjut.
                  </p>
                </motion.div>
                
                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-col gap-3"
                >
                  {/* Primary: Hubungi CS */}
                  <button
                    onClick={onContactCS}
                    className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] text-white font-bold py-3.5 rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Hubungi Customer Service</span>
                  </button>
                  
                  {/* Secondary: Kembali ke Pemindaian */}
                  <button
                    onClick={onRescan}
                    className="w-full flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-[#1A1A1A] font-bold py-3 rounded-xl hover:bg-gray-50 hover:border-[#C5A059]/40 transition-all duration-300"
                  >
                    <ScanLine className="w-4 h-4" />
                    <span>Pindai Produk Lain</span>
                  </button>
                  
                  {/* Tertiary: Tutup */}
                  <button
                    onClick={onClose}
                    className="w-full flex items-center justify-center gap-2 text-gray-500 hover:text-gray-700 font-medium py-2 transition-colors"
                  >
                    <span>Tutup</span>
                  </button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
