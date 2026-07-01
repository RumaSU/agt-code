import { useState, useEffect } from 'react'
import {
  ShieldCheck,
  Package,
  Tag,
  Palette,
  Ruler,
  Phone,
  Mail,
  MapPin,
  Globe,
  Clock,
  MessageCircle,
  ExternalLink,
  Map,
  CheckCircle2,
  ArrowRight,
  User,
  Calendar,
  AlertTriangle,
  Loader2,
  ShieldAlert
} from 'lucide-react'
import { motion } from 'motion/react';
import { preloadImage } from '@/utils/image';
import { useNavigate } from 'react-router';

const url_api = import.meta.env.VITE_API_URL;
const api_app_id = import.meta.env.VITE_API_APP_ID;

const formatPrice = (price: string | number | undefined | null): string => {
  if (price === undefined || price === null || price === '') return '-';
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  if (isNaN(numPrice)) return '-';
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(numPrice);
};

const formatDate = (dateVal: unknown): string => {
  if (!dateVal || String(dateVal).trim() === '' || String(dateVal) === '-') return 'Tidak tersedia';
  try {
    return new Date(String(dateVal)).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return 'Tidak tersedia';
  }
};

const formatWebLink = (url: string | null | undefined): string | undefined => {
  if (!url || url === '-') return undefined;
  return url.startsWith('http') ? url : `https://${url}`;
};

interface ProductDetailComponent {
  code: string;
  pathImg: string | null;
  product: ResultDetailProduct;
}

const ProductDetail = ({
  code,
  pathImg,
  product
}: ProductDetailComponent) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!pathImg || !product?.image) {
      setImageLoading(false);
      return;
    }

    const currentImageUrl = `${pathImg}${product.image}`;
    preloadImage(currentImageUrl)
      .then(v => {
        setImageUrl(v);
      })
      .finally(() => {
        setImageLoading(false);
      })
  }, []);

  return (
    <div className="bg-white border border-[#E8D09E]/30 rounded-3xl overflow-hidden shadow-sm">
      <div className="bg-[#FAF8F5] p-8 flex items-center justify-center border-b border-[#E8D09E]/20 relative min-h-[220px]">
        {imageLoading && 
          <div className="size-48 bg-gray-400 animate-pulse rounded-2xl"></div>
        }
        
        {!imageLoading && (
          <div className="flex items-center justify-center size-48">
            {imageUrl && (
              <img 
                src={imageUrl} 
                alt={product?.nama || 'Produk'} 
                className="max-h-48 object-contain drop-shadow-md"
                onError={(e) => { 
                  (e.target as HTMLImageElement).style.display = 'none'; 
                  (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                }}
              />
            )}
            
            {!imageUrl && (
              <div className="w-32 h-32 bg-gradient-to-br from-[#E8D09E] to-[#C5A059] rounded-2xl flex items-center justify-center shadow-lg">
                <Package className="w-16 h-16 text-white/80" />
              </div>
            )}
          </div>
        )}
        
        <div className="absolute top-4 right-4 bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm border border-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" />
          Terverifikasi
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <h3 className="text-xl md:text-2xl font-bold text-[#1A1A1A] leading-tight">
            {product?.nama || 'Nama Produk Tidak Tersedia'}
          </h3>
        </div>
          
        <div className="grid grid-cols-2 gap-x-4 gap-y-5">
          <div className="flex items-start gap-3">
            <Ruler className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ukuran</p>
              <p className="text-sm font-semibold text-[#1A1A1A]">{product?.size || '-'}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Palette className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Varian / Warna</p>
              <p className="text-sm font-semibold text-[#1A1A1A]">{product?.color || '-'}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Package className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Material</p>
              <p className="text-sm font-semibold text-[#1A1A1A]">{product?.material || '-'}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Tag className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Harga Resmi</p>
              <p className="text-sm font-semibold text-[#1A1A1A]">{formatPrice(product?.price)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-amber-600" />
            <h4 className="text-sm font-bold text-amber-900">Informasi Distribusi & Kadaluarsa</h4>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Tanggal Distribusi</p>
              <p className="text-sm font-semibold text-amber-950">{formatDate(product?.distributedOn)}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Kadaluarsa (EXP)</p>
              <p className="text-sm font-semibold text-amber-950">{formatDate(product?.expireDate)}</p>
            </div>
          </div>
        </div>
          
        <div className="pt-4 border-t border-gray-100 bg-gray-50/50 -mx-6 px-6 py-5 mt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Kode Verifikasi Unik
              </p>
              <p className="text-lg font-mono font-bold text-[#1A1A1A] tracking-wider break-all">{code}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const BrandDetail = ({
  brand
}: {
  brand: ResultBrandProduct
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm">
      <div className="bg-gradient-to-br from-[#FAF8F5] to-white p-6 border-b border-[#E8D09E]/20 flex items-start gap-4">
        <div className="w-16 h-16 rounded-xl bg-[#1A1A1A] flex items-center justify-center text-[#E8D09E] font-bold text-2xl border border-[#C5A059]/30 shrink-0">
          {brand.Name ? brand.Name.charAt(0) : 'B'}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <h3 className="text-xl font-bold text-[#1A1A1A] truncate">{brand.Name || 'Nama Brand'}</h3>
            {brand.client?.type?.name && (
              <span className="shrink-0 bg-[#E8D09E]/20 text-[#8C6F3D] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                {brand.client.type.name}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 line-clamp-2">
            Produsen resmi dan terdaftar di sistem AuthenticGuards.
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Perusahaan / Produsen</p>
            <p className="text-base font-bold text-[#1A1A1A]">{brand.client?.name || 'Nama Perusahaan'}</p>
            
            <p className="text-sm text-gray-600 mt-2 flex items-start gap-1.5 leading-relaxed">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#8C6F3D]" />
              {brand.client?.address || brand.addressOfficeOrStore || 'Alamat tidak tersedia'}
            </p>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Kontak & Media Resmi</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(brand.csPhone || brand.client?.phone) && (
                <a href={`tel:${brand.csPhone || brand.client.phone}`} className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#8C6F3D] hover:bg-[#E8D09E]/10 transition-colors p-3 rounded-xl border border-transparent hover:border-[#E8D09E]/30">
                  <div className="p-2 bg-gray-100 rounded-lg text-gray-600"><Phone className="w-4 h-4" /></div>
                  <span className="font-medium truncate">{brand.csPhone || brand.client.phone}</span>
                </a>
              )}

              {brand.whatsapp && brand.whatsapp !== '-' && (
                <a href={`https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-colors p-3 rounded-xl border border-transparent hover:border-emerald-200">
                  <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><MessageCircle className="w-4 h-4" /></div>
                  <span className="font-medium truncate">WhatsApp</span>
                </a>
              )}

              {(brand.csEmail || brand.client?.email) && (
                <a href={`mailto:${brand.csEmail || brand.client.email}`} className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#8C6F3D] hover:bg-[#E8D09E]/10 transition-colors p-3 rounded-xl border border-transparent hover:border-[#E8D09E]/30">
                  <div className="p-2 bg-gray-100 rounded-lg text-gray-600"><Mail className="w-4 h-4" /></div>
                  <span className="font-medium truncate">{brand.csEmail || brand.client.email}</span>
                </a>
              )}

              {formatWebLink(brand.web || brand.client?.web) && (
                <a href={formatWebLink(brand.web || brand.client.web)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#8C6F3D] hover:bg-[#E8D09E]/10 transition-colors p-3 rounded-xl border border-transparent hover:border-[#E8D09E]/30">
                  <div className="p-2 bg-gray-100 rounded-lg text-gray-600"><Globe className="w-4 h-4" /></div>
                  <span className="font-medium truncate flex items-center gap-1">Website Resmi <ExternalLink className="w-3 h-3" /></span>
                </a>
              )}
            </div>
          </div>
            
          {brand.lat && brand.lon && (
            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${brand.lat},${brand.lon}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 w-full py-3 bg-[#FAF8F5] border border-[#E8D09E]/30 text-[#8C6F3D] font-semibold rounded-xl hover:bg-[#E8D09E]/20 transition-colors"
            >
              <Map className="w-4 h-4" />
              Lihat Lokasi Kantor di Peta
            </a>
          )}
        </div>
      </div>
      
      <div className="bg-[#1A1A1A] text-white p-4 flex items-center justify-center gap-2 text-xs font-medium">
        <ShieldCheck className="w-4 h-4 text-[#E8D09E]" />
        <span>Brand ini adalah mitra resmi terverifikasi AuthenticGuards</span>
      </div>
    </div>
  )
}

// ============================================================================
// UPDATED INTERFACE: OwnerData - sesuai dengan response API baru
// ============================================================================
interface OwnerData {
  isClaimed: boolean;
  code: string;
  codeId: number;
  claimId: number;
  claimDate: string;
  approved: boolean;
  owner: {
    name: string;
    username: string;
    email: string;
    phone: string;
    dateOfBirth: string;
    address: string;
    photo: string | null;
    memberSince: string;
  };
  product: {
    id: number;
    name: string;
    image: string;
    size: string;
    color: string;
    brand: string;
    client: string;
  };
  claimLocation: {
    latitude: number;
    longitude: number;
  };
  hasKTA: boolean;
}

// ============================================================================
// UPDATED COMPONENT: OwnerInfoCard - fokus pada data owner saja
// ============================================================================
const OwnerInfoCard = ({ ownerData }: { ownerData: OwnerData }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-3xl p-6 md:p-8 relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 space-y-6">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="p-3 bg-amber-100 text-amber-700 rounded-2xl shrink-0">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-amber-900 mb-2">
              Produk Sudah Diklaim
            </h3>
            <p className="text-sm text-amber-800 leading-relaxed">
              Kode produk ini telah diklaim oleh pengguna lain. Informasi pemilik dapat dilihat di bawah ini.
            </p>
          </div>
        </div>

        {/* Claim Date & Status */}
        <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <p className="text-xs font-bold text-amber-700 uppercase tracking-wider">Tanggal Klaim</p>
                <p className="text-sm font-semibold text-amber-950">{formatDate(ownerData.claimDate)}</p>
              </div>
            </div>
            {ownerData.approved && (
              <div className="flex items-center gap-1.5 bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Disetujui</span>
              </div>
            )}
          </div>
        </div>

        {/* Product Info (Singkat) */}
        <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Package className="w-5 h-5 text-amber-600" />
            <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wider">Produk</h4>
          </div>
          
          <div className="space-y-2">
            <div>
              <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Nama Produk</p>
              <p className="text-sm font-semibold text-amber-950">{ownerData.product.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Brand</p>
                <p className="text-sm font-semibold text-amber-950">{ownerData.product.brand}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Produsen</p>
                <p className="text-sm font-semibold text-amber-950">{ownerData.product.client}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Owner Info */}
        <div className="bg-white/60 backdrop-blur-sm border border-amber-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <User className="w-5 h-5 text-amber-600" />
            <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wider">Informasi Pemilik</h4>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ownerData.owner.name && (
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Nama Lengkap</p>
                <p className="text-sm font-semibold text-amber-950">{ownerData.owner.name}</p>
              </div>
            )}
            
            {ownerData.owner.username && (
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Username</p>
                <p className="text-sm font-semibold text-amber-950 font-mono">@{ownerData.owner.username}</p>
              </div>
            )}
            
            {ownerData.owner.email && (
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Email</p>
                <p className="text-sm font-semibold text-amber-950">{ownerData.owner.email}</p>
              </div>
            )}
            
            {ownerData.owner.phone && (
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Telepon</p>
                <p className="text-sm font-semibold text-amber-950">{ownerData.owner.phone}</p>
              </div>
            )}
            
            {ownerData.owner.dateOfBirth && (
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Tanggal Lahir</p>
                <p className="text-sm font-semibold text-amber-950">{formatDate(ownerData.owner.dateOfBirth)}</p>
              </div>
            )}
            
            {ownerData.owner.memberSince && (
              <div>
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Member Sejak</p>
                <p className="text-sm font-semibold text-amber-950">{formatDate(ownerData.owner.memberSince)}</p>
              </div>
            )}
            
            {ownerData.owner.address && (
              <div className="sm:col-span-2">
                <p className="text-xs font-bold text-amber-700/70 uppercase tracking-wider">Alamat</p>
                <p className="text-sm font-semibold text-amber-950">{ownerData.owner.address}</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-xs text-blue-900 leading-relaxed">
            <strong className="font-bold">Jika Anda adalah pemilik sah produk ini,</strong> segera hubungi customer service untuk verifikasi lebih lanjut.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('/contact')}
            className="flex-1 flex items-center justify-center gap-2 bg-[#1A1A1A] text-white font-bold py-3.5 rounded-xl hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Hubungi Customer Service</span>
          </button>
          
          <button
            onClick={() => navigate('/scan')}
            className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-gray-200 text-[#1A1A1A] font-bold py-3.5 rounded-xl hover:bg-gray-50 hover:border-[#C5A059]/40 transition-all duration-300"
          >
            <ArrowRight className="w-5 h-5" />
            <span>Pindai Produk Lain</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}


// ============================================================================
// UPDATED COMPONENT: ClaimDetail - dengan check owner status
// ============================================================================
const ClaimDetail = ({
  data,
  geoLocation
}: {
  data: ResultDetail,
  geoLocation: GeolocationPosition | null
}) => {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);
  const [isClaimed, setIsClaimed] = useState(false);
  const [ownerData, setOwnerData] = useState<OwnerData | null>(null);
  const [checkError, setCheckError] = useState<string | null>(null);

  useEffect(() => {
    const checkOwnerStatus = async () => {
      setIsChecking(true);
      setCheckError(null);

      try {
        const response = await fetch(`${url_api}/web/check/owner`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            code: data.code,
            appid: api_app_id
          })
        });

        const result = await response.json();

        if (result.status === 'success' && result.data) {
          setIsClaimed(result.data.isClaimed);
          if (result.data.isClaimed) {
            setOwnerData(result.data);
          }
        } else {
          setCheckError(result.message || 'Gagal memeriksa status klaim');
        }
      } catch (err) {
        console.error('Error checking owner status:', err);
        setCheckError('Tidak dapat terhubung ke server. Silakan coba lagi.');
      } finally {
        setIsChecking(false);
      }
    };

    checkOwnerStatus();
  }, [data.code]);

  const navigateClaim = () => {
    if (!data || !geoLocation) return;

    navigate('/claim', {
      state: {
        code: data.code,
        coords: {
          latitude: geoLocation.coords.latitude,
          longitude: geoLocation.coords.longitude
        },
        pin: data.pin !== null && data.pin !== undefined,
        product: {
          name: data.product.nama,
          size: data.product.size,
          color: data.product.color
        },
        brand: {
          name: data.brand_name,
          supportPhone: data.brand.csPhone,
          supportEmail: data.brand.csEmail,
          website: data.brand.web
        }
      }
    });
  }

  // Loading state
  if (isChecking) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white border border-[#E8D09E]/30 rounded-3xl p-8 text-center"
      >
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-[#8C6F3D] animate-spin" />
          <div>
            <h3 className="text-lg font-bold text-[#1A1A1A] mb-1">Memeriksa Status Klaim</h3>
            <p className="text-sm text-gray-500">Mohon tunggu sebentar...</p>
          </div>
        </div>
      </motion.div>
    );
  }

  // Error state
  if (checkError) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-red-50 border border-red-200 rounded-3xl p-6"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-lg font-bold text-red-900 mb-1">Gagal Memeriksa Status</h3>
            <p className="text-sm text-red-700 mb-4">{checkError}</p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // Jika sudah diklaim, tampilkan owner info
  if (isClaimed && ownerData) {
    return <OwnerInfoCard ownerData={ownerData} />;
  }

  // Jika belum diklaim, tampilkan tombol klaim
  return (
    <>
      {/* Claim Ownership Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-[#1A1A1A] to-[#2a2a2a] border border-[#C5A059]/30 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#E8D09E] border border-white/10">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Garansi Resmi Tersedia
            </div>
            <h3 className="text-xl md:text-2xl font-bold">Klaim Kepemilikan Produk</h3>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              Daftarkan produk ini atas nama Anda untuk mengaktifkan garansi resmi, mendapatkan poin reward, dan memastikan dukungan purna jual dari {data.brand_name || 'Brand Resmi'}.
            </p>
          </div>
          
          <button 
            onClick={navigateClaim}
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center cursor-pointer gap-2 bg-[#C5A059] text-[#1A1A1A] px-6 py-3.5 rounded-xl font-bold hover:bg-[#E8D09E] transition-all duration-300 shadow-lg hover:shadow-[#C5A059]/20 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Mulai Proses Klaim</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </>
  );
}

export default function ResultDetailComponent({
  dataDetail,
  geoLocation
}: {
  dataDetail: ResultDetail,
  geoLocation: GeolocationPosition | null
}) {
  return (
    <>
      <ProductDetail
        code={dataDetail.code}
        pathImg={dataDetail.pathImg}
        product={dataDetail.product}
      />
      <BrandDetail brand={dataDetail.brand} />
      <ClaimDetail data={dataDetail} geoLocation={geoLocation} />
    </>
  );
}
