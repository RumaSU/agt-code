// import { Link } from 'react-router'
// import { ShieldCheck, Mail, MapPin, ArrowUpRight, Globe, Building2, Phone } from 'lucide-react'

// export default function MainFooter() {
//   const currentYear = new Date().getFullYear()

//   const offices = [
//     {
//       id: 'jakarta',
//       type: 'hq' as const,
//       city: 'Jakarta',
//       label: 'Kantor Pusat',
//       address: 'District 8 SCBD, Revenue Tower\nJl. Jend. Sudirman kav 52-53\nJakarta Selatan, 12190',
//       email: 'support@authenticguards.com',
//       phone: '021 39506110'
//     },
//     {
//       id: 'bandung',
//       type: 'branch' as const,
//       city: 'Bandung',
//       label: 'Kantor Cabang',
//       address: 'Jl. Tamblong No.46\nKb. Pisang, Kec. Sumur Bandung\nKota Bandung, 40112',
//       email: 'bandung@authenticguards.com',
//       phone: '022 4204029'
//     }
//   ]

//   return (
//     <footer className="bg-[#1A1A1A] text-gray-400 pt-16 pb-8 border-t border-[#C5A059]/20 mt-auto">
//       <div className="max-w-7xl mx-auto px-4 md:px-8">
        
//         {/* Top Section: Grid Layout */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
//           {/* Brand Column - 4 kolom */}
//           <div className="md:col-span-4 space-y-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-[#E8D09E]/10 rounded-xl border border-[#C5A059]/30">
//                 <ShieldCheck className="w-6 h-6 text-[#E8D09E]" />
//               </div>
//               <div>
//                 <h3 className="text-lg font-bold text-white tracking-tight">AuthenticGuards</h3>
//                 <p className="text-xs text-[#C5A059] font-medium tracking-wide">VERIFICATION SYSTEM</p>
//               </div>
//             </div>
//             <p className="text-sm leading-relaxed max-w-xs">
//               Pelopor sistem anti-counterfeit di Asia Pasifik. Melindungi integritas produk dan kepercayaan konsumen melalui teknologi verifikasi real-time yang terenkripsi.
//             </p>
//             <div className="flex items-center gap-2 text-xs text-[#E8D09E] pt-2">
//               <Globe className="w-3.5 h-3.5" />
//               <span>Melayani 5+ Negara di Asia Pasifik</span>
//             </div>
//           </div>

//           {/* Quick Links Container - 8 kolom */}
//           <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            
//             {/* Navigation */}
//             <div className="col-span-2 sm:col-span-2">
//               <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Navigasi</h4>
//               <ul className="space-y-3 text-sm">
//                 <li>
//                   <Link to="/" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Beranda 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/about" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Tentang Kami 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/contact" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Hubungi Kami 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/scan" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Mulai Verifikasi 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//               </ul>
//             </div>
            
//             {/* Legal & Support */}
//             <div className="col-span-2 sm:col-span-2">
//               <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Legal & Dukungan</h4>
//               <ul className="space-y-3 text-sm">
//                 <li>
//                   <Link to="/term-condition" className="hover:text-[#E8D09E] transition-colors">
//                     Syarat & Ketentuan
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/privacy-policy" className="hover:text-[#E8D09E] transition-colors">
//                     Kebijakan Privasi
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/help" className="hover:text-[#E8D09E] transition-colors">
//                     Pusat Bantuan
//                   </Link>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* 🔑 Kantor Kami - Full width row di bawah top section */}
//         <div className="border-t border-white/10 pt-10 mb-10">
//           {/* Header Section */}
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//             <div className="flex items-center gap-4">
//               <h4 className="text-white font-bold text-sm uppercase tracking-wider">Kantor Kami</h4>
//               <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-1 rounded-full border border-white/10">
//                 {offices.length} Lokasi
//               </span>
//             </div>
            
//             <Link 
//               to="/contact"
//               className="inline-flex items-center gap-2 text-xs text-[#E8D09E] hover:text-white transition-colors group w-fit"
//             >
//               <span>Lihat detail kontak lengkap</span>
//               <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//             </Link>
//           </div>
          
//           {/* Office Cards Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//             {offices.map((office) => (
//               <div 
//                 key={office.id}
//                 className="group relative bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-[#C5A059]/30 rounded-xl p-5 transition-all duration-300"
//               >
//                 {/* Badge Tipe Kantor */}
//                 <div className="flex items-center gap-2 mb-4">
//                   <div className={`p-2 rounded-lg ${
//                     office.type === 'hq' 
//                       ? 'bg-[#E8D09E]/20 text-[#E8D09E]' 
//                       : 'bg-white/5 text-gray-400'
//                   }`}>
//                     <Building2 className="w-4 h-4" />
//                   </div>
//                   <div>
//                     <p className="text-sm font-bold text-white leading-tight">{office.city}</p>
//                     <p className={`text-[11px] leading-tight font-medium ${
//                       office.type === 'hq' ? 'text-[#E8D09E]' : 'text-gray-500'
//                     }`}>
//                       {office.label}
//                     </p>
//                   </div>
//                 </div>

//                 {/* Alamat */}
//                 <div className="flex items-start gap-2 mb-4 min-h-[60px]">
//                   <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
//                   <p className="text-xs text-gray-400 leading-relaxed whitespace-pre-line">
//                     {office.address}
//                   </p>
//                 </div>

//                 {/* Kontak */}
//                 <div className="space-y-2 pt-4 border-t border-white/5">
//                   <a 
//                     href={`mailto:${office.email}`}
//                     className="flex items-center gap-2 text-xs text-gray-400 hover:text-[#E8D09E] transition-colors group/link"
//                   >
//                     <Mail className="w-3.5 h-3.5 shrink-0" />
//                     <span className="truncate">{office.email}</span>
//                   </a>
//                   <a 
//                     href={`tel:${office.phone.replace(/\s/g, '')}`}
//                     className="flex items-center gap-2 text-xs text-gray-400 hover:text-[#E8D09E] transition-colors group/link"
//                   >
//                     <Phone className="w-3.5 h-3.5 shrink-0" />
//                     <span>{office.phone}</span>
//                   </a>
//                 </div>
//               </div>
//             ))}
            
//             {/* Card tambahan untuk CTA (jika kantor kurang dari 3) */}
//             {offices.length < 3 && (
//               <div className="group relative bg-gradient-to-br from-[#E8D09E]/5 to-transparent border border-dashed border-[#C5A059]/30 rounded-xl p-5 flex flex-col items-center justify-center text-center min-h-[180px] hover:border-[#C5A059]/50 transition-all duration-300">
//                 <div className="p-3 bg-[#E8D09E]/10 rounded-xl mb-3">
//                   <Globe className="w-6 h-6 text-[#E8D09E]" />
//                 </div>
//                 <p className="text-sm font-bold text-white mb-1">Jangkauan Global</p>
//                 <p className="text-xs text-gray-400 leading-relaxed mb-4">
//                   Kami juga melayani partner dan klien di berbagai negara Asia Pasifik.
//                 </p>
//                 <Link 
//                   to="/contact"
//                   className="text-xs font-bold text-[#E8D09E] hover:text-white transition-colors"
//                 >
//                   Lihat semua lokasi →
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
//           <p className="text-gray-500 text-center md:text-left">
//             © {currentYear} PT. Autentikasi Garda Teknologi. All rights reserved.
//           </p>
          
//           <div className="flex items-center gap-4">
//             <span className="flex items-center gap-2 text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
//               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
//               Sistem Verifikasi Aktif & Aman
//             </span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }

// import { Link } from 'react-router'
// import { ShieldCheck, Mail, MapPin, ArrowUpRight, Globe, Building2, Phone } from 'lucide-react'

// export default function MainFooter() {
//   const currentYear = new Date().getFullYear()

//   // 🔑 Data kantor - mudah ditambahkan/diubah dari satu tempat
//   // Maksimal 3 kantor yang ditampilkan di footer
//   const offices = [
//     {
//       id: 'jakarta',
//       type: 'hq' as const, // headquarters / kantor pusat
//       city: 'Jakarta',
//       label: 'Kantor Pusat',
//       address: 'District 8 SCBD, Revenue Tower\nJl. Jend. Sudirman kav 52-53\nJakarta Selatan, 12190',
//       email: 'support@authenticguards.com',
//       phone: '021 39506110'
//     },
//     {
//       id: 'bandung',
//       type: 'branch' as const,
//       city: 'Bandung',
//       label: 'Kantor Cabang',
//       address: 'Jl. Tamblong No.46\nKb. Pisang, Kec. Sumur Bandung\nKota Bandung, 40112',
//       email: 'bandung@authenticguards.com',
//       phone: '022 4204029'
//     }
//   ]

//   return (
//     <footer className="bg-[#1A1A1A] text-gray-400 pt-16 pb-8 border-t border-[#C5A059]/20 mt-auto">
//       <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
//         {/* ═══════════════════════════════════════════════════════════════
//             ROW 1: TOP SECTION (Brand + Navigation)
//             ═══════════════════════════════════════════════════════════════ */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           {/* Brand Column */}
//           <div className="space-y-4">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-[#E8D09E]/10 rounded-xl border border-[#C5A059]/30">
//                 <ShieldCheck className="w-6 h-6 text-[#E8D09E]" />
//               </div>
//               <div>
//                 <h3 className="text-lg font-bold text-white tracking-tight">AuthenticGuards</h3>
//                 <p className="text-xs text-[#C5A059] font-medium tracking-wide">VERIFICATION SYSTEM</p>
//               </div>
//             </div>
//             <p className="text-sm leading-relaxed max-w-xs">
//               Pelopor sistem anti-counterfeit di Asia Pasifik. Melindungi integritas produk dan kepercayaan konsumen melalui teknologi verifikasi real-time yang terenkripsi.
//             </p>
//             <div className="flex items-center gap-2 text-xs text-[#E8D09E] pt-2">
//               <Globe className="w-3.5 h-3.5" />
//               <span>Melayani 5+ Negara di Asia Pasifik</span>
//             </div>
//           </div>
          
//           {/* Quick Links */}
//           <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-8">
//             {/* Navigation */}
//             <div>
//               <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Navigasi</h4>
//               <ul className="space-y-3 text-sm">
//                 <li>
//                   <Link to="/" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Beranda 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/about" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Tentang Kami 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/contact" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Hubungi Kami 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/scan" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
//                     Mulai Verifikasi 
//                     <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
//                   </Link>
//                 </li>
//               </ul>
//             </div>
            
//             {/* Legal & Support */}
//             <div>
//               <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Legal & Dukungan</h4>
//               <ul className="space-y-3 text-sm">
//                 <li>
//                   <Link to="/term-condition" className="hover:text-[#E8D09E] transition-colors">
//                     Syarat & Ketentuan
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/privacy-policy" className="hover:text-[#E8D09E] transition-colors">
//                     Kebijakan Privasi
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/help" className="hover:text-[#E8D09E] transition-colors">
//                     Pusat Bantuan
//                   </Link>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
        
//         {/* ═══════════════════════════════════════════════════════════════
//             DIVIDER: Separator antara Row 1 dan Row 2
//             ═══════════════════════════════════════════════════════════════ */}
//         <div className="border-t border-white/10"></div>
        
//         {/* ═══════════════════════════════════════════════════════════════
//             ROW 2: KANTOR KAMI (Baris baru, full width)
//             ═══════════════════════════════════════════════════════════════ */}
//         <div className="space-y-6">
          
//           {/* Header Kantor Kami */}
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-[#E8D09E]/10 rounded-lg border border-[#C5A059]/20">
//                 <Building2 className="w-4 h-4 text-[#E8D09E]" />
//               </div>
//               <div>
//                 <h4 className="text-white font-bold text-base">Kantor Kami</h4>
//                 <p className="text-xs text-gray-500 mt-0.5">Lokasi resmi yang melayani Anda</p>
//               </div>
//             </div>
            
//             {/* Navigate Contact */}
//             <Link 
//               to="/contact"
//               className="inline-flex items-center gap-2 text-xs text-[#E8D09E] hover:text-white transition-colors group bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-[#C5A059]/40 w-fit"
//             >
//               <span className="font-medium">Lihat detail kontak lengkap</span>
//               <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
//             </Link>
//           </div>
          
//           {/* 🔑 Grid Kantor - Responsive: 1 kolom (mobile) → 2 kolom (tablet+) */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {offices.map((office) => (
//               <div 
//                 key={office.id}
//                 className="group relative bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-[#C5A059]/30 rounded-2xl p-5 transition-all duration-300"
//               >
//                 {/* Header Kantor */}
//                 <div className="flex items-start justify-between mb-4">
//                   <div className="flex items-center gap-3">
//                     <div className={`p-2.5 rounded-xl ${
//                       office.type === 'hq' 
//                         ? 'bg-[#E8D09E]/20 text-[#E8D09E] border border-[#E8D09E]/30' 
//                         : 'bg-white/5 text-gray-400 border border-white/10'
//                     }`}>
//                       <Building2 className="w-5 h-5" />
//                     </div>
//                     <div>
//                       <p className="text-base font-bold text-white leading-tight">{office.city}</p>
//                       <p className={`text-xs font-semibold mt-0.5 ${
//                         office.type === 'hq' ? 'text-[#E8D09E]' : 'text-gray-500'
//                       }`}>
//                         {office.label}
//                       </p>
//                     </div>
//                   </div>
                  
//                   {office.type === 'hq' && (
//                     <span className="shrink-0 bg-[#E8D09E]/10 text-[#E8D09E] text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#E8D09E]/20 uppercase tracking-wider">
//                       HQ
//                     </span>
//                   )}
//                 </div>

//                 {/* Alamat */}
//                 <div className="flex items-start gap-3 mb-4 p-3 bg-black/20 rounded-xl">
//                   <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
//                   <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
//                     {office.address}
//                   </p>
//                 </div>

//                 {/* Kontak */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                   <a 
//                     href={`mailto:${office.email}`}
//                     className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-[#E8D09E] hover:bg-white/5 transition-all p-2.5 rounded-lg border border-transparent hover:border-white/10 group/link"
//                   >
//                     <div className="p-1.5 bg-white/5 rounded-md shrink-0 group-hover/link:bg-[#E8D09E]/10 transition-colors">
//                       <Mail className="w-3.5 h-3.5" />
//                     </div>
//                     <span className="truncate text-xs font-medium">{office.email}</span>
//                   </a>
//                   <a 
//                     href={`tel:${office.phone.replace(/\s/g, '')}`}
//                     className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-[#E8D09E] hover:bg-white/5 transition-all p-2.5 rounded-lg border border-transparent hover:border-white/10 group/link"
//                   >
//                     <div className="p-1.5 bg-white/5 rounded-md shrink-0 group-hover/link:bg-[#E8D09E]/10 transition-colors">
//                       <Phone className="w-3.5 h-3.5" />
//                     </div>
//                     <span className="text-xs font-medium">{office.phone}</span>
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* ═══════════════════════════════════════════════════════════════
//             ROW 3: BOTTOM BAR
//             ═══════════════════════════════════════════════════════════════ */}
//         <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
//           <p className="text-gray-500">
//             © {currentYear} PT. Autentikasi Garda Teknologi. All rights reserved.
//           </p>
          
//           <div className="flex items-center gap-6">
//             <span className="flex items-center gap-2 text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
//               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
//               Sistem Verifikasi Aktif & Aman
//             </span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }



import { Link } from 'react-router'
import { ShieldCheck, Mail, MapPin, ArrowUpRight, Phone, GlobeCheck, Award, ExternalLink, QrCode, Barcode } from 'lucide-react'
import { getHQOffice } from '@/data/offices'

export default function MainFooter() {
  const currentYear = new Date().getFullYear()
  const officeHQ = getHQOffice()
  
  
  const trustBadges = [
    { label: 'ISO/IEC 27000', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { label: 'ISO/IEC 18004', icon: <QrCode className="w-3.5 h-3.5" /> },
    { label: 'GS1 Standards', icon: <Barcode className="w-3.5 h-3.5" /> },
    { label: 'Since 2017', icon: <Award className="w-3.5 h-3.5" /> },
    { label: '500+ Brand', icon: <Award className="w-3.5 h-3.5" /> },
    { label: 'Made in Indonesia', icon: <GlobeCheck className="w-3.5 h-3.5" /> }
  ]
  
  const contactInfo = [
    {
      icon: <MapPin className="w-4 h-4" />,
      label: 'Alamat',
      value: officeHQ.address,
      href: officeHQ.mapsUrl
    },
    {
      icon: <Phone className="w-4 h-4" />,
      label: 'Telepon',
      value: officeHQ.phoneDisplay,
      href: officeHQ.phoneLink
    },
    {
      icon: <Mail className="w-4 h-4" />,
      label: 'Email',
      value: officeHQ.email,
      href: `mailto:${officeHQ.email}`
    }
  ]

  return (
    <footer className="bg-[#1A1A1A] text-gray-400 pt-16 pb-8 border-t border-[#C5A059]/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Top Section: Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#E8D09E]/10 rounded-xl border border-[#C5A059]/30">
                <ShieldCheck className="w-6 h-6 text-[#E8D09E]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">AuthenticGuards</h3>
                <p className="text-xs text-[#C5A059] font-medium tracking-wide">VERIFICATION SYSTEM</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Pelopor sistem anti-counterfeit di Asia Pasifik. Melindungi integritas produk dan kepercayaan konsumen melalui teknologi verifikasi real-time yang terenkripsi.
            </p>
            {/* <div className="flex items-center gap-2 text-xs text-[#E8D09E] pt-2">
              <Globe className="w-3.5 h-3.5" />
              <span>Melayani {OfficesData.length}+ Kantor di Asia Pasifik</span>
            </div> */}
            <div className="flex flex-wrap gap-2 pt-2">
              {trustBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs text-gray-300"
                >
                  <span className="text-[#E8D09E]">{badge.icon}</span>
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
                  Beranda 
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
                  Tentang Kami 
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
                  Hubungi Kami 
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                </Link>
              </li>
              <li>
                <Link to="/scan" className="hover:text-[#E8D09E] transition-colors flex items-center gap-2 group w-fit">
                  Mulai Verifikasi 
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Legal & Dukungan</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/term-condition" className="hover:text-[#E8D09E] transition-colors">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#E8D09E] transition-colors">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link to="/help" className="hover:text-[#E8D09E] transition-colors">
                  Pusat Bantuan
                </Link>
              </li>
            </ul>
          </div>
          
          
          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Kantor Kami</h4>
            <ul className="space-y-3 pt-4">
              {contactInfo.map((item, idx) => (
                <li>
                  <a
                    key={idx}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-[#E8D09E] shrink-0 group-hover:bg-[#E8D09E]/10 transition-colors">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5 font-semibold">
                        {item.label}
                      </p>
                      <p className="text-sm text-gray-300 group-hover:text-[#E8D09E] transition-colors leading-relaxed break-words">
                        {item.value}
                      </p>
                    </div>
                    {item.href.startsWith('http') && (
                      <ExternalLink className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-1" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-gray-500">
            © {currentYear} PT. Autentikasi Garda Teknologi. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Sistem Verifikasi Aktif & Aman
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}