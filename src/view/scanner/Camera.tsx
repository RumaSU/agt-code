import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'motion/react'
import { Html5Qrcode } from "html5-qrcode"
import { 
  AlertCircle,
  Keyboard,
  RefreshCw,
  Loader2,
  CameraOff,
  ShieldAlert,
  MonitorX,
  CheckCircle2
} from 'lucide-react'

// Pastikan path ini sesuai dengan struktur folder Anda
import CameraComponent from '@/components/scanner/camera'

// Tipe data untuk detail error yang terstruktur
interface CameraErrorDetails {
  title: string
  message: string
  steps: string[]
  icon: React.ElementType
}

const getCameraErrorDetails = (error: unknown): CameraErrorDetails => {
  const err = error as any
  const name = err.name || ''
  const message = err.message || ''
  
  // 1. Error Izin Ditolak
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || message.toLowerCase().includes('permission')) {
    return {
      title: "Akses Kamera Ditolak",
      message: "Browser Anda memblokir akses ke kamera. Fitur verifikasi memerlukan izin ini untuk berfungsi.",
      steps: [
        "Klik ikon 'Kamera' atau 'Gembok' (🔒) di sebelah kiri address bar (URL) browser Anda.",
        "Ubah pengaturan izin Kamera menjadi 'Izinkan' (Allow).",
        "Muat ulang (refresh) halaman ini."
      ],
      icon: ShieldAlert
    }
  }
  
  // 2. Error Kamera Tidak Ditemukan
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return {
      title: "Kamera Tidak Ditemukan",
      message: "Sistem tidak dapat mendeteksi perangkat kamera pada perangkat Anda saat ini.",
      steps: [
        "Pastikan perangkat Anda memiliki kamera yang berfungsi.",
        "Jika menggunakan laptop, pastikan penutup kamera fisik (privacy shutter) sudah dibuka.",
        "Coba gunakan perangkat lain (seperti smartphone) untuk melakukan pemindaian."
      ],
      icon: CameraOff
    }
  }
  
  // 3. Error Kamera Sedang Digunakan
  if (name === 'NotReadableError' || name === 'TrackStartError' || message.toLowerCase().includes('in use')) {
    return {
      title: "Kamera Sedang Digunakan",
      message: "Aplikasi atau tab browser lain sedang menggunakan kamera Anda secara eksklusif.",
      steps: [
        "Tutup aplikasi lain yang mungkin menggunakan kamera (Zoom, Google Meet, dll).",
        "Tutup tab browser lain yang mungkin sedang mengakses kamera.",
        "Muat ulang halaman ini dan coba lagi."
      ],
      icon: MonitorX
    }
  }
  
  // 4. Error Keamanan (Bukan HTTPS)
  if (typeof window !== 'undefined' && window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    return {
      title: "Koneksi Tidak Aman",
      message: "Browser modern memblokir akses kamera pada situs yang tidak menggunakan HTTPS.",
      steps: [
        "Pastikan Anda mengakses situs ini melalui alamat yang dimulai dengan 'https://'.",
        "Jika Anda adalah pengembang yang melakukan testing, gunakan 'localhost' atau layanan tunneling (seperti ngrok)."
      ],
      icon: ShieldAlert
    }
  }
  
  // 5. Fallback / Error Umum
  return {
    title: "Gagal Mengakses Kamera",
    message: "Terjadi kesalahan yang tidak terduga saat mencoba mengaktifkan kamera.",
    steps: [
      "Pastikan browser Anda sudah diperbarui ke versi terbaru (Chrome, Safari, atau Firefox).",
      "Coba bersihkan cache browser Anda.",
      "Gunakan fitur 'Input Manual' di bawah ini sebagai alternatif yang andal."
    ],
    icon: AlertCircle
  }
}

export default function ScanCameraPage() {
  const navigate = useNavigate()
  
  const [cameras, setCameras] = useState<CameraDevice[]>([])
  
  const [selectedCameraId, setSelectedCameraId] = useState<string | null>(null)
  const [isCameraLoading, setIsCameraLoading] = useState<boolean>(true)
  const [isScanning, setIsScanning] = useState<boolean>(false)
  
  const [cameraError, setCameraError] = useState<CameraErrorDetails | null>(null)
  
  // 1. Ambil daftar kamera saat komponen dimuat
  useEffect(() => {
    const initCamera = async () => {
      try {
        // Cek dukungan browser
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("Browser Anda tidak mendukung akses kamera. Mohon gunakan browser modern.")
        }
        
        setIsCameraLoading(true)
        const devices = await Html5Qrcode.getCameras()
        
        if (devices && devices.length > 0) {
          const typedDevices = devices as unknown as CameraDevice[]
          setCameras(typedDevices)
          
          // Prioritaskan kamera belakang (biasanya mengandung kata 'back', 'rear', 'environment')
          const rearCamera = typedDevices.find(d => 
            d.label.toLowerCase().includes('back') || 
            d.label.toLowerCase().includes('rear') || 
            d.label.toLowerCase().includes('environment')
          )
          
          setSelectedCameraId(rearCamera ? rearCamera.id : typedDevices[0].id)
        } else {
          setCameraError(getCameraErrorDetails(new Error("DevicesNotFoundError")))
        }
      } catch (err) {
        // const errorMessage = err instanceof Error ? err.message : "Gagal mengakses kamera. Pastikan izin kamera telah diberikan."
        setCameraError(getCameraErrorDetails(err))
      } finally {
        setIsCameraLoading(false)
      }
    }
    
    initCamera()
  }, [])
  
  // 2. Callback saat QR berhasil dipindai
  const handleScanSuccess = (code: string) => {
    // Navigasi ke halaman result
    navigate(`/scan/result/${encodeURIComponent(code)}`)
  }
  
  // UI Loading
  if (isCameraLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <Loader2 className="w-10 h-10 text-[#8C6F3D] animate-spin" />
        <p className="text-gray-600 font-medium">Mempersiapkan kamera...</p>
      </div>
    )
  }
  
  // UI Error yang Detail
  if (cameraError) {
    const ErrorIcon = cameraError.icon
    
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="max-w-2xl mx-auto py-8"
      >
        <div className="bg-red-50/80 border border-red-100 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-4">
              <ErrorIcon className="w-8 h-8" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-red-900 mb-2">{cameraError.title}</h3>
            <p className="text-red-700 text-sm md:text-base leading-relaxed max-w-md">
              {cameraError.message}
            </p>
          </div>

          <div className="bg-white/60 rounded-2xl p-5 mb-6 border border-red-100/50">
            <h4 className="text-sm font-bold text-red-900 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Langkah Perbaikan:
            </h4>
            <ul className="space-y-3">
              {cameraError.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-red-800/80">
                  <span className="flex-shrink-0 w-5 h-5 bg-red-200 text-red-800 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link 
              to="/scan/search"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/20"
            >
              <Keyboard className="w-4 h-4" />
              Gunakan Input Manual
            </Link>
            <button 
              onClick={() => window.location.reload()}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-[#C5A059]/40 transition-all duration-300"
            >
              <RefreshCw className="w-4 h-4" />
              Coba Lagi
            </button>
          </div>
        </div>
      </motion.div>
    )
  }
  
  return (
    <>
      <style>{`
        .scanner-grid {
          background-image: linear-gradient(rgba(140, 111, 61, 0.15) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(140, 111, 61, 0.15) 1px, transparent 1px);
          background-size: 30px 30px;
        }
        .scan-line {
          animation: scan 2.5s ease-in-out infinite;
        }
        @keyframes scan {
          0%, 100% { top: 10%; opacity: 0; }
          10%, 90% { opacity: 1; }
          50% { top: 90%; }
        }
        /* Override style bawaan html5-qrcode agar menyatu dengan UI */
        #html5-qrcode-button-camera-permission {
          @apply bg-[#C5A059] text-[#1A1A1A] font-bold py-2 px-4 rounded-lg mt-2 hover:bg-[#E8D09E] transition-colors;
        }
        #html5-qrcode-select-camera {
          @apply w-full p-2 border border-gray-300 rounded-lg mt-2 bg-white text-sm;
        }
      `}</style>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="space-y-6 max-w-2xl mx-auto"
      >
        {/* Camera Viewport Container */}
        <div className="relative w-full aspect-square md:aspect-[4/3] bg-[#1A1A1A] rounded-3xl overflow-hidden border-2 border-[#C5A059]/40 flex flex-col shadow-2xl ring-1 ring-black/5">
          
          {/* Render Komponen Kamera di sini */}
          <CameraComponent 
            cameraId={selectedCameraId}
            isScanning={isScanning}
            setIsScanning={setIsScanning}
            onScanSuccess={handleScanSuccess}
          />
          
          {/* Top Camera Controls (Hanya visual, atau bisa dihubungkan ke fitur torch jika didukung library) */}
          <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start bg-linear-to-b from-black/60 to-transparent z-10 pointer-events-none">
            <div className="pointer-events-auto">
              {/* Dropdown ganti kamera jika tersedia lebih dari 1 */}
              {cameras.length > 1 && (
                <select 
                  value={selectedCameraId || ''}
                  onChange={(e) => setSelectedCameraId(e.target.value)}
                  className="bg-black/40 backdrop-blur-md text-white text-xs font-medium py-2 pl-3 pr-8 rounded-full border border-white/20 focus:outline-none focus:border-[#E8D09E] appearance-none cursor-pointer"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.5rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em' }}
                >
                  {cameras.map(camera => (
                    <option key={camera.id} value={camera.id} className="text-black">
                      {camera.label || `Kamera ${camera.id}`}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          {/* Grid Overlay */}
          <div className="absolute inset-0 scanner-grid opacity-30 pointer-events-none z-0" />
          
          {/* Viewfinder Frame (Hanya muncul saat tidak scanning untuk estetika, atau tetap ada sebagai panduan) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="relative aspect-square size-40 sm:size-64 md:size-72">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#E8D09E] rounded-tl-xl -mt-1 -ml-1" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#E8D09E] rounded-tr-xl -mt-1 -mr-1" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#E8D09E] rounded-bl-xl -mb-1 -ml-1" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#E8D09E] rounded-br-xl -mb-1 -mr-1" />
              
              {isScanning && (
                <div className="absolute left-0 right-0 h-0.5 bg-[#E8D09E] shadow-[0_0_15px_rgba(232,208,158,0.8)] scan-line" />
              )}
            </div>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/80 via-black/50 to-transparent z-10 pointer-events-none">
            <p className="text-white/90 text-sm font-medium text-center drop-shadow-md">
              {isScanning ? 'Mencari Kode QR...' : 'Arahkan kamera ke Kode QR pada label segel produk'}
            </p>
          </div>
        </div>
        
        {/* Helper Text */}
        <div className="bg-blue-50/80 border border-blue-100 rounded-xl p-4 flex gap-3 items-start">
          <div className="p-1.5 bg-blue-100 text-blue-700 rounded-lg mt-0.5 shrink-0">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h4 className="font-semibold text-blue-950 text-sm">Tips Pemindaian</h4>
            <p className="text-blue-800 text-xs leading-relaxed">
              Pastikan pencahayaan cukup dan tidak ada silau pada label. Jarak ideal kamera ke kode QR adalah sekitar 10-15 cm. Jika kode QR fisik rusak, gunakan tab <strong>Input Manual</strong> di atas.
            </p>
          </div>
        </div>
      </motion.div>
    </>
  )
}