import { Html5Qrcode } from "html5-qrcode";
import { useState, useEffect, useRef } from 'react';
import { Scan, X, AlertTriangle } from 'lucide-react';

interface CameraComponentProps {
  cameraId: string | null
  onScanSuccess: (decodedText: string) => void
  isScanning: boolean
  setIsScanning: React.Dispatch<React.SetStateAction<boolean>>
}

export default function CameraComponent({
  cameraId,
  onScanSuccess,
  isScanning,
  setIsScanning
}: CameraComponentProps) {
  const html5QrcodeRef = useRef<Html5Qrcode | null>(null);
  const scannerElementIdRef = useRef(`camera-scanner-${Math.random().toString(36).substring(2)}`);
  const elementCameraId = scannerElementIdRef.current;
  
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleError = (error: unknown) => {
    const msg = typeof error === 'string' 
      ? error : 
      (error instanceof Error ? error.message : "Terjadi kesalahan pada kamera");
      
    setErrorMessage(msg);
    setIsScanning(false);
  };

  const handleStartScan = async () => {
    if (!cameraId) {
      handleError("ID kamera tidak ditemukan.");
      return;
    }
    if (!html5QrcodeRef.current) {
      handleError("Scanner belum terinisialisasi. Coba refresh halaman.");
      return;
    }
    
    // Jika sudah scanning, stop dulu
    if (isScanning) {
      await handleStopScan();
      return;
    }

    try {
      await html5QrcodeRef.current.start(
        cameraId,
        { 
          fps: 10, 
          // qrbox: { width: 0, height: 0 } 
        }, 
        async (decodedText) => {
          // QR berhasil dipindai
          console.log("QR berhasil dipindai:", decodedText);
          
          // Hentikan kamera setelah berhasil
          try {
            if (html5QrcodeRef.current?.isScanning) {
              await html5QrcodeRef.current.stop();
              setIsScanning(false);
            }
          } catch (stopErr) {
            console.error("Gagal menghentikan kamera:", stopErr);
          }
          
          // Panggil callback parent untuk navigasi
          onScanSuccess(decodedText);
        },
        () => {
          // Abaikan error frame-by-frame saat QR tidak terdeteksi
        }
      );
      setIsScanning(true);
      setErrorMessage(null);
    } catch (err) {
      console.error("Gagal memulai kamera:", err);
      handleError(err);
    }
  };

  const handleStopScan = async () => {
    if (!html5QrcodeRef.current || !isScanning) return;
    
    try {
      await html5QrcodeRef.current.stop();
      setIsScanning(false);
    } catch (err) {
      console.error("Gagal menghentikan kamera:", err);
      handleError(err);
    }
  };

  // Inisialisasi scanner
  useEffect(() => {  
    const timer = setTimeout(() => {
      try {
        html5QrcodeRef.current = new Html5Qrcode(elementCameraId);
        setIsInitialized(true);
      } catch (err) {
        console.error("Gagal inisialisasi Html5Qrcode:", err);
        handleError(err);
      }
    }, 100);
    
    return () => {
      clearTimeout(timer);
      if (html5QrcodeRef.current) {
        const scanner = html5QrcodeRef.current;
        if (scanner.isScanning) {
          scanner.stop().then(() => scanner.clear()).catch(() => scanner.clear());
        } else {
          scanner.clear();
        }
        html5QrcodeRef.current = null;
      }
    };
  }, [elementCameraId]);

  // Stop jika cameraId berganti
  useEffect(() => {
    if (html5QrcodeRef.current && isScanning) {
      handleStopScan();
    }
  }, [cameraId]);

  return (
    <>
      <div className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Target Div untuk Html5Qrcode */}
        <div id={elementCameraId} className="w-full h-full flex items-center justify-center" />
        
        {/* Error Overlay */}
        {errorMessage && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-6 text-center z-20">
            <AlertTriangle className="w-12 h-12 text-red-500 mb-3" />
            <p className="text-red-200 text-sm font-medium">{errorMessage}</p>
            <button 
              onClick={() => setErrorMessage(null)}
              className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Tombol Start/Stop (Overlay di tengah jika belum scanning) */}
        {!isScanning && !errorMessage && isInitialized && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/20 backdrop-blur-[2px]">
            <button 
              onClick={handleStartScan}
              disabled={!cameraId}
              className="flex items-center gap-2 bg-[#C5A059] hover:bg-[#E8D09E] text-[#1A1A1A] font-bold py-3 px-8 rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Scan className="w-5 h-5" />
              Aktifkan Kamera
            </button>
          </div>
        )}
      </div>
      {/* Tombol Stop (Muncul saat scanning) */}
      {isScanning && (
        // <div className="absolute bottom-24 left-0 right-0 flex justify-center z-20">
        <div className="absolute sm:bottom-24 p-4 sm:p-0 sm:left-0 right-0 flex justify-center z-20">
        {/* <div className="flex justify-center z-20"> */}
          <button 
            onClick={handleStopScan}
            className="flex items-center gap-2 bg-red-500/90 hover:bg-red-600 text-white font-semibold p-2 sm:py-2.5 sm:px-6 rounded-full shadow-lg backdrop-blur-sm transition-all active:scale-95"
          >
            <X className="w-4 h-4" />
            <span className='hidden sm:block'>Batalkan</span>
          </button>
        </div>
      )}
    </>
  );
}