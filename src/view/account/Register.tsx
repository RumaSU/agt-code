import axios, { AxiosError } from 'axios'
import { useState, useEffect, useRef } from 'react'
import { Link, useBlocker } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { 
  Mail, 
  Lock, 
  ArrowRight, 
  ShieldCheck, 
  Eye, 
  EyeOff,
  Loader2,
  User,
  AtSign,
  Phone,
  MapPin,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  AlertTriangle,
  Award,
  Gift,
  ScanLine,
  HelpCircle,
  MessageCircle,
  QrCode,
  Fingerprint,
  PartyPopper
} from 'lucide-react'

const url_api = import.meta.env.VITE_API_URL;
const url_api_target = 'web/account/register';
const url = `${url_api}/${url_api_target}`;

interface FormFieldError {
  message: string;
}

type FormErrors = Partial<Record<
  'email' | 'username' | 'password' | 'confirm_password' | 'name' | 'dateOfBirth' | 'phone' | 'address' | 'general',
  FormFieldError
>>

export default function AccountRegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  })
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  
  const [isDirty, setIsDirty] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isInitialMount = useRef(true)
  
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }
    
    if (isSubmitting) return
    
    const hasData = 
      formData.name.trim() !== '' ||
      formData.email.trim() !== '' ||
      formData.username.trim() !== '' ||
      formData.phone.trim() !== '' ||
      formData.dateOfBirth !== '' ||
      formData.address.trim() !== '' ||
      formData.password !== '' ||
      formData.confirmPassword !== ''
    
    setIsDirty(hasData)
  }, [formData, isSubmitting])
  
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    if (!isDirty) return false
    if (isSubmitting) return false
    if (currentLocation.pathname === nextLocation.pathname) return false
    
    return true
  })
  
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty && !isSubmitting) {
        e.preventDefault()
        e.returnValue = 'Perubahan yang Anda buat mungkin tidak akan disimpan.'
        return 'Perubahan yang Anda buat mungkin tidak akan disimpan.'
      }
    }
    
    window.addEventListener('beforeunload', handleBeforeUnload)
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [isDirty, isSubmitting])
  
  const handleConfirmLeave = () => {
    setIsDirty(false)
    blocker.proceed?.()
  }
  
  const handleCancelLeave = () => {
    blocker.reset?.()
  }
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }))
    
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name as keyof FormErrors]
        return newErrors
      })
    }
  }
  
  const getPasswordStrength = (password: string): { score: number; label: string; color: string } => {
    if (!password) return { score: 0, label: '', color: '' }
    
    let score = 0
    if (password.length >= 6) score++
    if (password.length >= 10) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    
    if (score <= 1) return { score: 1, label: 'Lemah', color: 'bg-red-500' }
    if (score <= 2) return { score: 2, label: 'Cukup', color: 'bg-amber-500' }
    if (score <= 3) return { score: 3, label: 'Baik', color: 'bg-blue-500' }
    return { score: 4, label: 'Kuat', color: 'bg-emerald-500' }
  }
  
  const passwordStrength = getPasswordStrength(formData.password)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isLoading || isSubmitting) return
    
    setIsLoading(true)
    setIsSubmitting(true)
    setErrors({})
    setSuccessMessage(null)
    
    try {
      const response = await axios.post(url, {
        name: formData.name,
        email: formData.email,
        username: formData.username,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        address: formData.address,
        password: formData.password,
        confirm_password: formData.confirmPassword
      })
      
      const data = response.data
      
      if (data.status === 'success') {
        setSuccessMessage(data.message || 'Registrasi berhasil! Anda sekarang dapat mulai menggunakan semua fitur AuthenticGuards.')
        setIsDirty(false)
      }
    } catch (err: AxiosError<any> | any) {
      const response = err.response
      const status = response?.status
      const data = response?.data
      
      if (status === 422) {
        const errorMessage = data?.message || ''
        
        const fieldMapping: Record<string, keyof FormErrors> = {
          'email': 'email',
          'username': 'username',
          'password': 'password',
          'confirm password': 'confirm_password',
          'confirm_password': 'confirm_password',
          'name': 'name',
          'date of birth': 'dateOfBirth',
          'phone': 'phone',
          'nomor telepon': 'phone',
          'address': 'address',
          'alamat': 'address'
        }
        
        let matchedField: keyof FormErrors = 'general'
        const lowerMsg = errorMessage.toLowerCase()
        
        for (const [key, field] of Object.entries(fieldMapping)) {
          if (lowerMsg.includes(key)) {
            matchedField = field
            break
          }
        }
        
        setErrors({
          [matchedField]: { message: errorMessage }
        })
      } else if (status === 409) {
        const errorMessage = data?.message || 'Data sudah terdaftar.'
        const lowerMsg = errorMessage.toLowerCase()
        
        let field: keyof FormErrors = 'general'
        if (lowerMsg.includes('email')) field = 'email'
        else if (lowerMsg.includes('username')) field = 'username'
        else if (lowerMsg.includes('telepon') || lowerMsg.includes('phone')) field = 'phone'
        
        setErrors({
          [field]: { message: errorMessage }
        })
      } else {
        setErrors({
          general: { 
            message: data?.message || 'Terjadi kesalahan saat mendaftar. Silakan coba lagi.' 
          }
        })
      }
    } finally {
      setIsLoading(false)
      setIsSubmitting(false)
    }
  }
  
  const getFieldError = (fieldName: keyof FormErrors): string | undefined => {
    return errors[fieldName]?.message
  }
  
  const getInputClass = (fieldName: keyof FormErrors): string => {
    const hasError = !!errors[fieldName]
    return `w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white ${
      hasError
        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
        : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
    }`
  }
  
  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl mx-auto"
      >
        <AnimatePresence>
          {isDirty && !isSubmitting && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              className="overflow-hidden mb-4"
            >
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="p-1.5 bg-amber-100 text-amber-700 rounded-lg shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <p className="text-sm text-amber-800 flex-1">
                  <strong>Perubahan belum disimpan.</strong> Jangan tinggalkan halaman ini sebelum menyelesaikan pendaftaran.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Info Card */}
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-6 mb-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#8C6F3D]/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 space-y-4">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#E8D09E]/20 text-[#E8D09E] rounded-xl shrink-0 border border-[#E8D09E]/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold mb-1">Selamat Datang di AuthenticGuards</h2>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Bergabunglah dengan ribuan pengguna yang telah mempercayakan keamanan produk mereka kepada kami.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/10">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-medium text-gray-200">Verifikasi Produk</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/10">
                <Award className="w-4 h-4 text-[#E8D09E] shrink-0" />
                <span className="text-xs font-medium text-gray-200">Garansi Resmi</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/10">
                <Gift className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs font-medium text-gray-200">Poin Reward</span>
              </div>
            </div>
          </div>
        </div>

        {/* Success Message - Tampilan setelah berhasil register */}
        <AnimatePresence>
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6"
            >
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-3xl p-6 md:p-8 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex p-4 bg-emerald-100 text-emerald-700 rounded-2xl">
                    <PartyPopper className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-emerald-900">Selamat, Akun Anda Berhasil Dibuat!</h3>
                    <p className="text-sm text-emerald-800 leading-relaxed max-w-md mx-auto">
                      {successMessage}
                    </p>
                  </div>

                  {/* Info Akun Singkat */}
                  <div className="bg-white/60 backdrop-blur-sm border border-emerald-100 rounded-xl p-4 text-left max-w-sm mx-auto">
                    <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">Detail Akun Anda</p>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Nama</span>
                        <span className="font-semibold text-[#1A1A1A] truncate ml-4">{formData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Email</span>
                        <span className="font-semibold text-[#1A1A1A] truncate ml-4">{formData.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Username</span>
                        <span className="font-semibold text-[#1A1A1A] truncate ml-4">@{formData.username}</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA ke Scan */}
                  <div className="pt-2">
                    <Link 
                      to="/scan"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#1A1A1A] text-white font-bold px-8 py-3.5 rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5"
                    >
                      <ScanLine className="w-5 h-5" />
                      <span>Mulai Verifikasi Produk</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <p className="text-xs text-emerald-700 mt-3">
                      Langsung scan kode QR pada produk Anda untuk memastikan keasliannya.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Card - Hanya tampil jika belum sukses */}
        {!successMessage && (
          <div className="bg-white border border-[#E8D09E]/30 rounded-3xl shadow-lg p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex p-3 bg-gradient-to-br from-[#E8D09E] to-[#C5A059] rounded-2xl mb-4 shadow-md">
                <User className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Buat Akun AuthenticGuards Anda</h2>
              <p className="text-sm text-gray-500">Lengkapi data di bawah untuk mulai menikmati semua fitur platform kami.</p>
            </div>

            {/* General Error */}
            <AnimatePresence>
              {errors.general && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mb-6"
                >
                  <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700 leading-relaxed">{errors.general.message}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* SECTION 1: Informasi Akun */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <AtSign className="w-4 h-4 text-[#8C6F3D]" />
                  <h3 className="text-sm font-bold text-[#1A1A1A] uppercase tracking-wider">Informasi Akun</h3>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-semibold text-gray-700">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      maxLength={100}
                      value={formData.name}
                      onChange={handleChange}
                      className={getInputClass('name')}
                      placeholder="Sesuai KTP"
                      autoComplete="name"
                    />
                  </div>
                  {getFieldError('name') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('name')}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-semibold text-gray-700">
                    Alamat Email <span className="text-red-500">*</span>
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
                      className={getInputClass('email')}
                      placeholder="nama@email.com"
                      autoComplete="email"
                    />
                  </div>
                  <p className="text-xs text-gray-500">Email akan digunakan untuk login dan menerima notifikasi penting.</p>
                  {getFieldError('email') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('email')}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="username" className="text-sm font-semibold text-gray-700">
                    Username <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <AtSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="username"
                      type="text"
                      name="username"
                      required
                      minLength={3}
                      maxLength={50}
                      value={formData.username}
                      onChange={handleChange}
                      className={getInputClass('username')}
                      placeholder="username_unik"
                      autoComplete="username"
                    />
                  </div>
                  <p className="text-xs text-gray-500">3-50 karakter. Identitas unik Anda di platform AuthenticGuards.</p>
                  {getFieldError('username') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('username')}
                    </p>
                  )}
                </div>
              </div>

              {/* SECTION 2: Informasi Pribadi */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <User className="w-4 h-4 text-[#8C6F3D]" />
                  <h3 className="text-sm font-bold text-[#1A1A1A] uppercase tracking-wider">Informasi Pribadi</h3>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="dateOfBirth" className="text-sm font-semibold text-gray-700">
                    Tanggal Lahir <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                    <input
                      id="dateOfBirth"
                      type="date"
                      name="dateOfBirth"
                      required
                      max={new Date().toISOString().split('T')[0]}
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className={getInputClass('dateOfBirth')}
                    />
                  </div>
                  {getFieldError('dateOfBirth') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('dateOfBirth')}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                    Nomor Telepon / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className={getInputClass('phone')}
                      placeholder="08123456789 atau +628123456789"
                      autoComplete="tel"
                    />
                  </div>
                  <p className="text-xs text-gray-500">Gunakan format: 08123456789 atau +628123456789</p>
                  {getFieldError('phone') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('phone')}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="address" className="text-sm font-semibold text-gray-700">
                    Alamat Lengkap <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-4 w-5 h-5 text-gray-400 pointer-events-none" />
                    <textarea
                      id="address"
                      name="address"
                      required
                      maxLength={255}
                      rows={3}
                      value={formData.address}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white resize-none ${
                        errors.address
                          ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                          : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
                      }`}
                      placeholder="Jl. Contoh No. 123, Kota, Provinsi, Kode Pos"
                    />
                  </div>
                  <p className="text-xs text-gray-500 text-right">{formData.address.length}/255 karakter</p>
                  {getFieldError('address') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('address')}
                    </p>
                  )}
                </div>
              </div>

              {/* SECTION 3: Keamanan Akun */}
              <div className="space-y-5">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                  <Lock className="w-4 h-4 text-[#8C6F3D]" />
                  <h3 className="text-sm font-bold text-[#1A1A1A] uppercase tracking-wider">Keamanan Akun</h3>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="password" className="text-sm font-semibold text-gray-700">
                    Kata Sandi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      required
                      minLength={6}
                      value={formData.password}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-12 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white ${
                        errors.password
                          ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                          : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
                      }`}
                      placeholder="Minimal 6 karakter"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  {formData.password && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map((level) => (
                          <div
                            key={level}
                            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                              level <= passwordStrength.score ? passwordStrength.color : 'bg-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs font-medium ${
                        passwordStrength.score <= 1 ? 'text-red-600' :
                        passwordStrength.score <= 2 ? 'text-amber-600' :
                        passwordStrength.score <= 3 ? 'text-blue-600' :
                        'text-emerald-600'
                      }`}>
                        Kekuatan kata sandi: {passwordStrength.label}
                      </p>
                    </div>
                  )}
                  
                  {getFieldError('password') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('password')}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="confirmPassword" className="text-sm font-semibold text-gray-700">
                    Konfirmasi Kata Sandi <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      required
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-12 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white ${
                        errors.confirm_password
                          ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
                          : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
                      }`}
                      placeholder="Ulangi kata sandi"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  {formData.confirmPassword && formData.password && (
                    <p className={`text-xs flex items-center gap-1 mt-1 ${
                      formData.password === formData.confirmPassword 
                        ? 'text-emerald-600' 
                        : 'text-red-600'
                    }`}>
                      {formData.password === formData.confirmPassword ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" /> Kata sandi cocok
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3 h-3" /> Kata sandi tidak cocok
                        </>
                      )}
                    </p>
                  )}

                  {getFieldError('confirm_password') && (
                    <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3" /> {getFieldError('confirm_password')}
                    </p>
                  )}
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start gap-3 pt-2">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  required
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded border-gray-300 text-[#8C6F3D] focus:ring-[#E8D09E]/50 cursor-pointer"
                />
                <label className="text-sm text-gray-600 leading-relaxed cursor-pointer">
                  Saya setuju dengan <Link to="/term-condition" target="_blank" rel="noopener noreferrer" className="text-[#8C6F3D] font-semibold hover:underline">Syarat & Ketentuan</Link> serta <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#8C6F3D] font-semibold hover:underline">Kebijakan Privasi</Link> AuthenticGuards.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !formData.agreeTerms}
                className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] text-white font-bold py-3.5 rounded-xl hover:bg-[#8C6F3D] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Membuat Akun...</span>
                  </>
                ) : (
                  <>
                    <span>Daftar Sekarang</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Security Badge */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Data Anda dienkripsi dan aman sesuai standar industri.</span>
        </div>
      </motion.div>

      {/* Ready to Scan CTA - Muncul setelah form */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A1A1A] via-[#2a2a2a] to-[#1A1A1A] p-8 md:p-14 text-white shadow-2xl mt-12"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#8C6F3D]/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(232, 208, 158, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(232, 208, 158, 1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-1.5 rounded-full">
                <Sparkles className="w-4 h-4 text-[#E8D09E]" />
                <span className="text-xs font-bold text-[#E8D09E] tracking-wider uppercase">Siap Memulai?</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                Sudah Punya Produk di Tangan? <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E8D09E] to-[#C5A059]">
                  Saatnya Verifikasi.
                </span>
              </h2>

              <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
                Hanya butuh beberapa detik untuk memastikan keaslian produk Anda. Aktifkan kamera, arahkan ke kode QR, dan dapatkan konfirmasi instan langsung dari database resmi AuthenticGuards.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/10">
                  <QrCode className="w-4 h-4 text-[#E8D09E]" />
                  <span className="text-xs font-medium text-gray-200">Scan QR Code</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/10">
                  <Fingerprint className="w-4 h-4 text-[#E8D09E]" />
                  <span className="text-xs font-medium text-gray-200">Input PIN</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/10">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-medium text-gray-200">Klaim Produk</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col items-center md:items-end gap-4">
              <Link 
                to="/scan" 
                className="group relative w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#C5A059] text-[#1A1A1A] px-8 py-5 rounded-2xl font-extrabold text-lg hover:bg-[#E8D09E] transition-all duration-300 shadow-2xl shadow-[#C5A059]/30 hover:shadow-[#E8D09E]/40 hover:-translate-y-1 active:translate-y-0"
              >
                <ScanLine className="w-6 h-6" />
                <span>Mulai Scan Sekarang</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                
                <span className="absolute inset-0 rounded-2xl border-2 border-[#C5A059] animate-ping opacity-20" />
              </Link>

              <p className="text-xs text-gray-400 text-center md:text-right max-w-xs">
                Gratis, cepat, dan aman. Tidak perlu registrasi untuk melakukan verifikasi awal.
              </p>
            </div>

          </div>
        </div>
      </motion.section>

      {/* Help & Support Footer */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="mt-8 bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-3xl p-8 md:p-10 text-center"
      >
        <div className="inline-flex p-3 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-2xl mb-4">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-xl md:text-2xl font-bold text-[#1A1A1A] mb-3">
          Masih Bingung atau Butuh Bantuan?
        </h3>
        <p className="text-gray-600 max-w-lg mx-auto mb-6 leading-relaxed">
          Jika Anda mengalami kendala saat mendaftar atau memiliki pertanyaan seputar fitur AuthenticGuards, tim dukungan kami siap membantu Anda.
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
      </motion.section>

      {/* Custom Blocker Modal */}
      <AnimatePresence>
        {blocker.state === 'blocked' && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998]"
              onClick={handleCancelLeave}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 md:p-8 pointer-events-auto border border-[#E8D09E]/30">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-4">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">
                    Tinggalkan Halaman Ini?
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Perubahan yang telah Anda isi <strong>tidak akan tersimpan</strong>. Anda akan kehilangan semua data yang sudah dimasukkan pada form pendaftaran.
                  </p>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <button
                    onClick={handleCancelLeave}
                    className="flex-1 py-3 px-4 bg-white border-2 border-gray-200 text-[#1A1A1A] font-bold rounded-xl hover:bg-gray-50 hover:border-[#C5A059]/40 transition-all duration-300"
                  >
                    Lanjutkan Mengisi
                  </button>
                  <button
                    onClick={handleConfirmLeave}
                    className="flex-1 py-3 px-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all duration-300 shadow-lg hover:shadow-red-500/30"
                  >
                    Ya, Keluar
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
