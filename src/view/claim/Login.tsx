// import axios from 'axios'
// import { useState } from 'react'
// import { Link, useNavigate, useSearchParams, useLocation } from 'react-router'
// import { motion, AnimatePresence } from 'motion/react'
// import { 
//   ArrowLeft, 
//   Mail, 
//   Lock, 
//   ArrowRight, 
//   ShieldCheck, 
//   Eye, 
//   EyeOff,
//   Loader2,
//   KeyRound,
//   AlertCircle,
//   Package,
//   Award
// } from 'lucide-react'

// import { useClaimData } from '@/layout/LayoutClaim'

// const url_api = import.meta.env.VITE_API_URL;
// const url_api_target = 'web/claim';
// const api_app_id = import.meta.env.VITE_API_APP_ID;

// interface ClaimError {
//   title: string;
//   message: string;
//   field?: 'email' | 'password' | 'pin' | 'general';
// }

// export default function ClaimLoginPage() {
//   const navigate = useNavigate()
//   const location = useLocation()
//   const [searchParams] = useSearchParams()
//   const claimData = useClaimData()
//   const productCode = claimData.code || searchParams.get('code') || ''
  
//   const [formData, setFormData] = useState<{
//     email: string; 
//     password: string; 
//     pin: string
//   }>({
//     email: '',
//     password: '',
//     pin: ''
//   })
//   const [showPassword, setShowPassword] = useState<boolean>(false)
//   const [showPin, setShowPin] = useState<boolean>(false)
//   const [isLoading, setIsLoading] = useState<boolean>(false)
//   const [error, setError] = useState<ClaimError | null>(null)
//   const [pinRequired, setPinRequired] = useState<boolean>(false)
  
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target
//     setFormData(prev => ({ ...prev, [name]: value }))
    
//     if (error) setError(null)
//   }
  
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (isLoading) return;
    
//     setIsLoading(true)
//     setError(null)
    
//     const claimUrl = `${url_api}/${url_api_target}/${encodeURIComponent(productCode)}`;
    
//     try {
//       const response = await axios.post(claimUrl, {
//         appid: api_app_id,
//         latitude: claimData.coords.latitude,
//         longitude: claimData.coords.longitude,
//         email: formData.email,
//         password: formData.password,
//         pin: formData.pin || undefined
//       })
      
//       const data = response.data;
      
//       if (data.status === 'success') {
//         // Redirect ke halaman success klaim dengan membawa data
//         navigate(`/claim/success`, {
//           state: {
//             title: data.title || 'Klaim Berhasil',
//             message: data.message || 'Produk berhasil diklaim atas nama Anda.',
//             claimData: data.data,
//             code: productCode
//           }
//         })
//       } else {
//         setError({
//           title: data.title || 'Klaim Gagal',
//           message: data.message || 'Terjadi kesalahan yang tidak terduga.',
//           field: 'general'
//         })
//       }
//     } catch (err: any) {
//       const response = err.response;
//       const status = response?.status;
//       const data = response?.data;
      
//       let errorMessage: ClaimError = {
//         title: 'Klaim Gagal',
//         message: 'Terjadi kesalahan saat memproses klaim. Silakan coba lagi.',
//         field: 'general'
//       }
      
//       if (data?.title) errorMessage.title = data.title
//       if (data?.message) errorMessage.message = data.message
      
//       switch (status) {
//         case 401:
//           if (data?.message?.toLowerCase().includes('pin')) {
//             errorMessage.field = 'pin'
//             errorMessage.message = 'PIN yang Anda masukkan salah. Periksa kembali PIN pada kemasan produk.'
//           } else {
//             errorMessage.field = 'password'
//             errorMessage.message = 'Password yang Anda masukkan salah. Periksa kembali kredensial Anda.'
//           }
//           break;
          
//         case 404:
//           if (data?.message?.toLowerCase().includes('email')) {
//             errorMessage.field = 'email'
//             errorMessage.message = 'Email tidak terdaftar dalam sistem. Silakan daftar akun terlebih dahulu.'
//           } else {
//             errorMessage.field = 'general'
//             errorMessage.message = 'Kode produk tidak ditemukan. Silakan pindai ulang produk Anda.'
//           }
//           break;
          
//         case 409:
//           errorMessage.field = 'general'
//           errorMessage.title = 'Produk Sudah Diklaim'
//           errorMessage.message = 'Kode ini sudah diklaim oleh pengguna lain. Jika Anda yakin ini adalah kesalahan, silakan hubungi customer service.'
//           break;
          
//         case 422:
//           if (data?.message?.toLowerCase().includes('pin')) {
//             setPinRequired(true)
//             errorMessage.field = 'pin'
//             errorMessage.message = 'Produk ini dilindungi PIN. Harap masukkan PIN yang tertera pada kemasan.'
//           } else if (data?.message?.toLowerCase().includes('email') || data?.message?.toLowerCase().includes('password')) {
//             errorMessage.field = 'general'
//             errorMessage.message = 'Email dan Password wajib diisi untuk melanjutkan klaim.'
//           } else {
//             errorMessage.field = 'general'
//           }
//           break;
          
//         case 400:
//           errorMessage.field = 'general'
//           errorMessage.message = 'Kode tidak valid atau data produk tidak ditemukan.'
//           break;
          
//         default:
//           if (!response) {
//             errorMessage.message = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.'
//           }
//           break;
//       }
      
//       setError(errorMessage)
//     } finally {
//       setIsLoading(false)
//     }
//   }
  
//   return (
//     <>
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }} 
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className=""
//       >
//         {/* Hero Info Card - Konteks Klaim Produk */}
//         <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-6 mb-6 text-white shadow-xl relative overflow-hidden">
//           <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/20 rounded-full blur-3xl pointer-events-none" />
          
//           <div className="relative z-10 space-y-4">
//             <div className="flex items-start gap-3">
//               <div className="p-2.5 bg-[#E8D09E]/20 text-[#E8D09E] rounded-xl shrink-0 border border-[#E8D09E]/30">
//                 <Award className="w-5 h-5" />
//               </div>
//               <div className="flex-1">
//                 <h2 className="text-lg font-bold mb-1">Klaim Kepemilikan Produk</h2>
//                 <p className="text-sm text-gray-300 leading-relaxed">
//                   Masuk untuk mengklaim produk ini dan mengaktifkan garansi resmi.
//                 </p>
//               </div>
//             </div>

//             {/* Product Code Badge */}
//             <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center gap-3">
//               <div className="p-2 bg-[#E8D09E]/10 rounded-lg shrink-0">
//                 <Package className="w-4 h-4 text-[#E8D09E]" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-xs text-gray-400 mb-0.5">Kode Produk</p>
//                 <p className="text-sm font-mono font-bold text-[#E8D09E] truncate">
//                   {productCode || 'XXXX-XXXX'}
//                 </p>
//               </div>
//               <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
//             </div>
//           </div>
//         </div>

//         {/* Form Card */}
//         <div className="bg-white border border-[#E8D09E]/30 rounded-3xl shadow-lg p-6 md:p-8">
//           <div className="text-center mb-8">
//             <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Masuk untuk Melanjutkan</h2>
//             <p className="text-sm text-gray-500">Gunakan akun AuthenticGuards Anda untuk mengklaim produk ini.</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">
//             {/* Error Message */}
//             <AnimatePresence mode="wait">
//               {error && (
//                 <motion.div 
//                   key="error"
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: 'auto' }}
//                   exit={{ opacity: 0, height: 0 }}
//                   className="overflow-hidden"
//                 >
//                   <div className={`p-4 rounded-xl border flex items-start gap-3 ${
//                     error.field === 'general' 
//                       ? 'bg-red-50 border-red-100' 
//                       : 'bg-amber-50 border-amber-100'
//                   }`}>
//                     <AlertCircle className={`w-5 h-5 shrink-0 mt-0.5 ${
//                       error.field === 'general' ? 'text-red-600' : 'text-amber-600'
//                     }`} />
//                     <div className="flex-1">
//                       <p className={`text-sm font-bold mb-1 ${
//                         error.field === 'general' ? 'text-red-900' : 'text-amber-900'
//                       }`}>
//                         {error.title}
//                       </p>
//                       <p className={`text-sm leading-relaxed ${
//                         error.field === 'general' ? 'text-red-700' : 'text-amber-700'
//                       }`}>
//                         {error.message}
//                       </p>
//                     </div>
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Email Input */}
//             <div className="space-y-1.5">
//               <label htmlFor="email" className="text-sm font-semibold text-gray-700">Alamat Email</label>
//               <div className="relative">
//                 <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
//                 <input
//                   id="email"
//                   type="email"
//                   name="email"
//                   required
//                   value={formData.email}
//                   onChange={handleChange}
//                   className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white ${
//                     error?.field === 'email'
//                       ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
//                       : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
//                   }`}
//                   placeholder="nama@email.com"
//                   autoComplete="email"
//                 />
//               </div>
//             </div>

//             {/* Password Input */}
//             <div className="space-y-1.5">
//               <label htmlFor="password" className="text-sm font-semibold text-gray-700">Kata Sandi</label>
//               <div className="relative">
//                 <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
//                 <input
//                   id="password"
//                   type={showPassword ? 'text' : 'password'}
//                   name="password"
//                   required
//                   value={formData.password}
//                   onChange={handleChange}
//                   className={`w-full pl-11 pr-12 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white ${
//                     error?.field === 'password'
//                       ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
//                       : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
//                   }`}
//                   placeholder="••••••••"
//                   autoComplete="current-password"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
//                   aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
//                 >
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//             </div>

//             {/* PIN Input (Muncul jika produk dilindungi PIN) */}
//             <AnimatePresence>
//               {(pinRequired || formData.pin) && (
//                 <motion.div
//                   initial={{ opacity: 0, height: 0 }}
//                   animate={{ opacity: 1, height: 'auto' }}
//                   exit={{ opacity: 0, height: 0 }}
//                   className="space-y-1.5 overflow-hidden"
//                 >
//                   <label htmlFor="pin" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
//                     <KeyRound className="w-4 h-4 text-[#8C6F3D]" />
//                     PIN Produk
//                     <span className="text-xs font-normal text-gray-500">(Gosok lapisan perak pada kemasan)</span>
//                   </label>
//                   <div className="relative">
//                     <input
//                       id="pin"
//                       type={showPin ? 'text' : 'password'}
//                       name="pin"
//                       value={formData.pin}
//                       onChange={handleChange}
//                       className={`w-full px-4 pr-12 py-3 rounded-xl border outline-none transition-all bg-gray-50 focus:bg-white font-mono text-center text-lg tracking-widest ${
//                         error?.field === 'pin'
//                           ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
//                           : 'border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50'
//                       }`}
//                       placeholder="••••••"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPin(!showPin)}
//                       className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
//                       aria-label={showPin ? 'Sembunyikan PIN' : 'Tampilkan PIN'}
//                     >
//                       {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                     </button>
//                   </div>
//                   <p className="text-xs text-gray-500">
//                     Masukkan 6 digit PIN yang tersembunyi di balik lapisan scratch pada kemasan produk.
//                   </p>
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={isLoading}
//               className="w-full flex items-center justify-center gap-2 bg-[#C5A059] text-[#1A1A1A] font-bold py-3.5 rounded-xl hover:bg-[#E8D09E] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-[#C5A059]/30 hover:-translate-y-0.5 active:translate-y-0 mt-2"
//             >
//               {isLoading ? (
//                 <>
//                   <Loader2 className="w-5 h-5 animate-spin" />
//                   <span>Memproses Klaim...</span>
//                 </>
//               ) : (
//                 <>
//                   <Award className="w-5 h-5" />
//                   <span>Klaim Produk Sekarang</span>
//                   <ArrowRight className="w-5 h-5" />
//                 </>
//               )}
//             </button>

//             {/* Helper Info */}
//             <div className="flex items-center justify-center gap-2 pt-2">
//               <ShieldCheck className="w-4 h-4 text-emerald-600" />
//               <p className="text-xs text-gray-500 text-center">
//                 Transaksi aman & terenkripsi end-to-end
//               </p>
//             </div>
//           </form>

//           {/* Divider */}
//           <div className="relative my-8">
//             <div className="absolute inset-0 flex items-center">
//               <div className="w-full border-t border-gray-200"></div>
//             </div>
//             <div className="relative flex justify-center text-sm">
//               <span className="px-4 bg-white text-gray-500">Belum punya akun?</span>
//             </div>
//           </div>

//           {/* Register Link */}
//           <Link 
//             to={`/account/register`}
//             className="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#1A1A1A] text-[#1A1A1A] font-bold py-3.5 rounded-xl hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
//           >
//             <span>Daftar Akun Baru</span>
//             <ArrowRight className="w-5 h-5" />
//           </Link>
//         </div>
        
//         {/* Footer Info */}
//         <div className="mt-6 text-center">
//           <p className="text-xs text-gray-500 leading-relaxed max-w-sm mx-auto">
//             Dengan melanjutkan, Anda menyetujui{' '}
//             <Link to="/term-condition" target="_blank" rel="noopener noreferrer" className="text-[#8C6F3D] font-semibold hover:underline">
//               Syarat & Ketentuan
//             </Link>{' '}
//             serta{' '}
//             <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#8C6F3D] font-semibold hover:underline">
//               Kebijakan Privasi
//             </Link>{' '}
//             kami.
//           </p>
//         </div>
//       </motion.div>
//     </>
//   )
// }
