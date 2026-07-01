import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

interface ErrorProps {
  title: string;
  message: string;
}

export default function ResultDetailError({ error }: { error: ErrorProps }) {
  const navigate = useNavigate();
  
  return (
    <motion.div 
      key="error"
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white border border-red-100 rounded-3xl p-8 text-center shadow-sm"
    >
      <div className="inline-flex p-4 rounded-full bg-red-50 text-red-600 mb-6 ring-1 ring-red-100">
        <AlertTriangle className="w-10 h-10" />
      </div>
      
      <h2 className="text-2xl font-bold text-[#1A1A1A] mb-3">
        {error.title || 'Terjadi Kesalahan'}
      </h2>
      
      <p className="text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
        {error.message || 'Silakan coba pindai ulang kode pada produk Anda.'}
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button 
          onClick={() => navigate('/scan/camera')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1A1A1A] text-white font-bold rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          Pindai Ulang
        </button>
        
        <button 
          onClick={() => navigate('/')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-all duration-300 active:scale-95"
        >
          <Home className="w-4 h-4" />
          Kembali ke Beranda
        </button>
      </div>
    </motion.div>
  );
}
