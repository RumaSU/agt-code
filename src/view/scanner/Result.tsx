import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import axios, { AxiosError } from 'axios'

import { ShieldCheck, CheckCircle2, MapPin, Server, Loader2, Wifi } from 'lucide-react'
import ResultDetailComponent from '@/components/result/detail'
import ResultDetailError from '@/components/result/error'

const url_api = import.meta.env.VITE_API_URL;
const url_api_target = 'web/check';
const url = `${url_api}/${url_api_target}`;
const api_app_id = import.meta.env.VITE_API_APP_ID;

interface ApiErrorData {
  title?: string;
  message?: string;
}

type LoadingStage = 'idle' | 'geo' | 'api'
type Phase = 'loading' | 'error' | 'success'

export default function ScanResultPage() {
  const { code: pathCode } = useParams<{code: string}>();
  
  const [loadingStage, setLoadingStage] = useState<LoadingStage>('idle')
  const [currentSubstep, setCurrentSubstep] = useState<number>(0)
  const [data, setData] = useState<ResultDetail | null>(null)
  const [error, setError] = useState<{ title: string, message: string }>({ title: '', message: '' })
  const [geoLocation, setGeoLocation] = useState<GeolocationPosition | null>(null)
  
  const substepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  
  const isLoading = loadingStage === 'geo' || loadingStage === 'api'
  
  // Tentukan phase untuk AnimatePresence (hanya berubah saat transisi besar)
  const phase: Phase = isLoading ? 'loading' : (error.title ? 'error' : (data ? 'success' : 'loading'))
  
  // Konfigurasi pesan per tahap
  const stageConfig: Record<Exclude<LoadingStage, 'idle'>, {
    icon: React.ReactNode;
    title: string;
    description: string;
    accent: string;
    substeps: string[];
    stageNumber: number;
  }> = {
    geo: {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Mengakses Lokasi Anda',
      description: 'Meminta izin GPS untuk memverifikasi keaslian produk di lokasi Anda.',
      accent: 'text-blue-600',
      substeps: ['Menginisialisasi sensor GPS', 'Mendapatkan koordinat lokasi', 'Memvalidasi akurasi posisi'],
      stageNumber: 1
    },
    api: {
      icon: <Server className="w-6 h-6" />,
      title: 'Memverifikasi Produk',
      description: 'Memeriksa kode produk di database AuthenticGuards secara real-time.',
      accent: 'text-[#8C6F3D]',
      substeps: ['Mengirim data ke server', 'Mencocokkan kode produk', 'Memvalidasi keaslian'],
      stageNumber: 2
    }
  }
  
  const activeStage = loadingStage === 'idle' ? 'geo' : loadingStage
  const activeConfig = stageConfig[activeStage]
  
  // 🔑 Progress substep secara bertahap tanpa me-render ulang komponen
  useEffect(() => {
    // Reset substep saat stage berubah
    setCurrentSubstep(0)
    
    // Bersihkan timer sebelumnya
    if (substepTimerRef.current) {
      clearTimeout(substepTimerRef.current)
    }
    
    // Jangan jalankan timer jika tidak loading
    if (!isLoading) return
    
    const totalSubsteps = activeConfig.substeps.length
    let currentStep = 0
    
    const advanceSubstep = () => {
      if (currentStep < totalSubsteps - 1) {
        currentStep++
        setCurrentSubstep(currentStep)
        substepTimerRef.current = setTimeout(advanceSubstep, 100)
      }
    }
    
    // Mulai advance substep setelah delay awal
    substepTimerRef.current = setTimeout(advanceSubstep, 100)
    
    return () => {
      if (substepTimerRef.current) {
        clearTimeout(substepTimerRef.current)
      }
    }
  }, [loadingStage, isLoading])
  
  // 1. Ambil Geolokasi
  useEffect(() => {
    if (!navigator.geolocation) {
      setError({
        title: 'Geolokasi Tidak Didukung',
        message: 'Browser Anda tidak mendukung fitur geolokasi. Mohon gunakan browser modern.'
      });
      setLoadingStage('idle');
      return;
    }
    
    setLoadingStage('geo');
    
    navigator.geolocation.getCurrentPosition(
      position => {
        setGeoLocation(position);
        setLoadingStage('api');
      },
      err => {
        let title = 'Gagal Mendapatkan Lokasi';
        let message = 'Mohon izinkan akses lokasi (GPS) pada browser Anda untuk melanjutkan verifikasi.';
        
        if (err.code === 1) {
          title = 'Akses Lokasi Ditolak';
          message = 'Anda menolak akses lokasi. Verifikasi memerlukan lokasi untuk keamanan. Mohon izinkan akses lokasi di pengaturan browser.';
        } else if (err.code === 2) {
          title = 'Lokasi Tidak Tersedia';
          message = 'Sinyal GPS lemah atau tidak tersedia. Pastikan GPS perangkat Anda aktif.';
        } else if (err.code === 3) {
          title = 'Waktu Habis (Timeout)';
          message = 'Permintaan lokasi memakan waktu terlalu lama. Silakan coba lagi.';
        }
        
        setError({ title, message });
        setLoadingStage('idle');
      },
      { 
        enableHighAccuracy: false, 
        maximumAge: 5 * 60 * 1000, 
        timeout: 10 * 1000 
      }
    )
  }, []);

  // 2. Request ke API
  useEffect(() => {
    if (loadingStage !== 'api') return;
    if (error.title) return;
    
    axios.post(url, {
      code: pathCode,
      appid: api_app_id,
      latitude: geoLocation?.coords.latitude,
      longitude: geoLocation?.coords.longitude,
    })
    .then((response) => {
      const resData = response.data
      
      if (resData.status === 'success' && resData.data) {
        setData(resData.data)
      } else {
        setError({
          title: resData.title || 'Verifikasi Gagal',
          message: resData.message || 'Kode tidak valid atau tidak ditemukan.'
        })
      }
    })
    .catch((err: AxiosError<ApiErrorData>) => {
      const errData = err.response?.data
      setError({
        title: errData?.title || 'Kesalahan Sistem',
        message: errData?.message || 'Terjadi kesalahan pada server. Silakan coba lagi nanti.'
      })
    })
    .finally(() => {
      setLoadingStage('idle');
    })
    
  }, [loadingStage, geoLocation, pathCode])

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-6 max-w-2xl mx-auto pb-12"
    >
      {/* 🔑 AnimatePresence hanya merespons perubahan PHASE (loading/error/success),
          bukan perubahan loadingStage di dalamnya */}
      <AnimatePresence mode="wait">
        {phase === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-[#E8D09E]/30 rounded-3xl p-8 md:p-10 shadow-sm"
          >
            <div className="flex flex-col items-center text-center space-y-6">
              {/* Icon dengan animasi */}
              <div className="relative">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FAF8F5] to-white border border-[#E8D09E]/30 flex items-center justify-center ${activeConfig.accent} shadow-sm`}>
                  <motion.div
                    key={`icon-${loadingStage}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: 1,
                      scale: 1,
                      rotate: loadingStage === 'api' ? 360 : 0
                    }}
                    transition={{ 
                      opacity: { duration: 0.3 },
                      scale: { duration: 0.3 },
                      rotate: { duration: 2, repeat: Infinity, ease: "linear" }
                    }}
                  >
                    {activeConfig.icon}
                  </motion.div>
                </div>
                
                {/* Pulse ring */}
                <motion.div 
                  className={`absolute inset-0 rounded-2xl border-2 ${
                    loadingStage === 'geo' ? 'border-blue-300' : 'border-[#E8D09E]'
                  }`}
                  animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                />
              </div>

              {/* Title & Description - di-animate saat stage berubah */}
              <motion.div 
                key={`text-${loadingStage}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2 max-w-md"
              >
                <h3 className="text-xl font-bold text-[#1A1A1A]">
                  {activeConfig.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {activeConfig.description}
                </p>
              </motion.div>

              {/* Progress Steps - substep di-animate tanpa re-mount container */}
              <div className="w-full max-w-sm space-y-2 pt-4">
                {activeConfig.substeps.map((step, idx) => {
                  const isActive = idx === currentSubstep
                  const isDone = idx < currentSubstep
                  
                  return (
                    <motion.div 
                      key={`${loadingStage}-step-${idx}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ 
                        opacity: isActive || isDone ? 1 : 0.4, 
                        x: 0 
                      }}
                      transition={{ duration: 0.3 }}
                      layout
                      className={`flex items-center gap-3 p-2.5 rounded-xl transition-all duration-300 ${
                        isActive 
                          ? 'bg-[#FAF8F5] border border-[#E8D09E]/40' 
                          : 'border border-transparent'
                      }`}
                    >
                      <motion.div 
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                          isDone 
                            ? 'bg-emerald-100 text-emerald-600' 
                            : isActive 
                              ? loadingStage === 'geo' ? 'bg-blue-100 text-blue-600' : 'bg-[#E8D09E]/30 text-[#8C6F3D]'
                              : 'bg-gray-100 text-gray-400'
                        }`}
                        animate={{ 
                          scale: isActive ? [1, 1.1, 1] : 1
                        }}
                        transition={{ 
                          scale: isActive ? { duration: 1, repeat: Infinity } : { duration: 0.3 }
                        }}
                      >
                        <AnimatePresence mode="wait">
                          {isDone ? (
                            <motion.div
                              key="done"
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <CheckCircle2 className="w-4 h-4" />
                            </motion.div>
                          ) : isActive ? (
                            <motion.div
                              key="active"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                            >
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="pending"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-1.5 h-1.5 rounded-full bg-current"
                            />
                          )}
                        </AnimatePresence>
                      </motion.div>
                      <span className={`text-sm font-medium transition-colors duration-300 ${
                        isActive ? 'text-[#1A1A1A]' : 'text-gray-500'
                      }`}>
                        {step}
                      </span>
                    </motion.div>
                  )
                })}
              </div>

              {/* Stage Indicator */}
              <div className="flex items-center gap-2 text-xs text-gray-400 pt-2">
                <Wifi className="w-3.5 h-3.5" />
                <span>Tahap {activeConfig.stageNumber} dari 2</span>
              </div>
            </div>
          </motion.div>
        )}

        {phase === 'error' && (
          <ResultDetailError key="error" error={error} />
        )}

        {phase === 'success' && data && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Success Banner */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl shrink-0">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-emerald-900 mb-1">Produk 100% Original</h2>
                <p className="text-emerald-800 text-sm leading-relaxed">
                  Selamat! Kode <span className="font-mono font-bold">{data.code}</span> terdaftar resmi di database AuthenticGuards. 
                  {data.brand_name && <span> Produk ini adalah milik brand <strong>{data.brand_name}</strong>.</span>}
                </p>
              </div>
            </div>
          
            <ResultDetailComponent dataDetail={data} geoLocation={geoLocation} />

            
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
