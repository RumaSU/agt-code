import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { 
  Shield, 
  Lock, 
  FileText, 
  Mail, 
  ArrowLeft, 
  Clock, 
  Database, 
  Eye, 
  Share2, 
  Cookie,
  UserCheck,
  type LucideIcon
} from 'lucide-react'

interface ContentSectionProps {
  id: string;
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, ease: "easeOut" }
}

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: { staggerChildren: 0.1 }
  }
}

// TODO: Perbarui tanggal ini sesuai dengan tanggal revisi terakhir dokumen hukum Anda
const LAST_UPDATED = "14 Juni 2026"

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] p-8 md:p-12 text-white mb-8">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/10 rounded-full blur-[80px] pointer-events-none" />
      
      <motion.div 
        className="relative z-10 max-w-3xl space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="inline-flex items-center gap-2 text-[#E8D09E] hover:text-white transition-colors text-sm font-medium mb-2 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Beranda
        </Link>
        
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full">
          <Lock className="w-4 h-4 text-[#E8D09E]" />
          <span className="text-xs font-semibold text-[#E8D09E] tracking-wide uppercase">Kebijakan Privasi</span>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
          Perlindungan Data & <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#E8D09E] to-[#C5A059]">
            Privasi Pengguna
          </span>
        </h1>
        
        <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
          <Clock className="w-4 h-4" />
          <span>Terakhir diperbarui: {LAST_UPDATED}</span>
        </div>
      </motion.div>
    </section>
  )
}

function TableOfContents() {
  const sections = [
    { id: "pengantar", label: "1. Pengantar" },
    { id: "pengumpulan", label: "2. Informasi yang Kami Kumpulkan" },
    { id: "penggunaan", label: "3. Bagaimana Kami Menggunakan Data" },
    { id: "berbagi", label: "4. Berbagi dengan Pihak Ketiga" },
    { id: "keamanan", label: "5. Keamanan Data" },
    { id: "hak", label: "6. Hak Privasi Anda" },
    { id: "cookie", label: "7. Cookie & Teknologi Pelacakan" },
    { id: "perubahan", label: "8. Perubahan Kebijakan" },
    { id: "kontak", label: "9. Hubungi Kami" },
  ]

  return (
    <motion.div 
      className="hidden lg:block sticky top-24 self-start bg-white border border-[#E8D09E]/30 rounded-2xl p-6 shadow-sm"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <h3 className="font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
        <FileText className="w-4 h-4 text-[#8C6F3D]" />
        Daftar Isi
      </h3>
      <nav className="space-y-1">
        {sections.map((section) => (
          <a 
            key={section.id}
            href={`#${section.id}`}
            className="block text-sm text-gray-600 hover:text-[#8C6F3D] hover:bg-[#E8D09E]/10 px-3 py-2 rounded-lg transition-colors duration-200"
          >
            {section.label}
          </a>
        ))}
      </nav>
    </motion.div>
  )
}

function ContentSection({ id, icon: Icon, title, children }: ContentSectionProps) {
  return (
    <motion.section 
      id={id}
      className="scroll-mt-24 mb-10"
      variants={fadeInUp}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-lg">
          <Icon className="w-5 h-5" />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-[#1A1A1A]">{title}</h2>
      </div>
      <div className="pl-0 md:pl-14 space-y-4 text-gray-600 leading-relaxed">
        {children}
      </div>
    </motion.section>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* <style>{`
        @import url('https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.16/index.css');
        body { font-family: 'Inter', sans-serif; background-color: #FAFAFA; }
        html { scroll-behavior: smooth; }
      `}</style> */}
      
      <div className="min-h-screen text-[#1A1A1A] pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
          <HeroSection />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
            <div className="hidden lg:block lg:col-span-3">
              <TableOfContents />
            </div>
            
            <motion.div 
              className="lg:col-span-9 bg-white border border-[#E8D09E]/30 rounded-3xl p-6 md:p-10 shadow-sm"
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              <ContentSection id="pengantar" icon={Shield} title="Pengantar">
                <p>
                  Selamat datang di Kebijakan Privasi AuthenticGuards. Kami, <strong>PT. Autentikasi Garda Teknologi</strong>, berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda sesuai dengan peraturan perundang-undangan yang berlaku, termasuk Undang-Undang Pelindungan Data Pribadi (UU PDP) Republik Indonesia.
                </p>
                <p>
                  Kebijakan ini menjelaskan bagaimana kami mengumpulkan, menggunakan, menyimpan, dan melindungi informasi yang Anda berikan saat menggunakan layanan verifikasi produk kami.
                </p>
              </ContentSection>

              <ContentSection id="pengumpulan" icon={Database} title="Informasi yang Kami Kumpulkan">
                <p>Kami dapat mengumpulkan beberapa jenis informasi untuk menyediakan dan meningkatkan layanan kami:</p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>
                    <strong>Data Penggunaan:</strong> Waktu dan tanggal pemindaian, jenis perangkat (OS, browser), dan alamat IP (yang kami anonimkan).
                  </li>
                  <li>
                    <strong>Data Lokasi Umum:</strong> Informasi lokasi tingkat kota/provinsi (bukan GPS presisi) untuk mendeteksi pola pemalsuan regional.
                  </li>
                  <li>
                    <strong>Data Produk:</strong> ID unik QR Code dan status validasi Scratch PIN yang Anda masukkan.
                  </li>
                </ul>
                <p className="mt-4 text-sm bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-xl flex gap-3">
                  <UserCheck className="w-5 h-5 shrink-0" />
                  <span>
                    <strong>Catatan:</strong> Kami <strong>TIDAK</strong> mengumpulkan nama lengkap, nomor telepon, atau alamat email Anda kecuali Anda secara sukarela mengisinya pada formulir kontak atau pendaftaran kemitraan.
                  </span>
                </p>
              </ContentSection>

              <ContentSection id="penggunaan" icon={Eye} title="Bagaimana Kami Menggunakan Data">
                <p>Data yang kami kumpulkan digunakan semata-mata untuk tujuan berikut:</p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>Memvalidasi keaslian produk dan mencegah duplikasi kode.</li>
                  <li>Memberikan notifikasi peringatan jika terdeteksi pemindaian berulang yang mencurigakan pada kode yang sama.</li>
                  <li>Meningkatkan kinerja, keamanan, dan pengalaman pengguna pada platform kami.</li>
                  <li>Memenuhi kewajiban hukum dan regulasi yang berlaku.</li>
                </ul>
              </ContentSection>

              <ContentSection id="berbagi" icon={Share2} title="Berbagi dengan Pihak Ketiga">
                <p>
                  Kami tidak menjual, menyewakan, atau memperdagangkan data pribadi Anda kepada pihak ketiga untuk tujuan pemasaran. Kami hanya dapat membagikan informasi dalam situasi terbatas berikut:
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>
                    <strong>Brand Partner:</strong> Data agregat dan anonim (misalnya: "500 produk diverifikasi di Jakarta bulan ini") dibagikan kepada mitra brand untuk tujuan analitik rantai pasok.
                  </li>
                  <li>
                    <strong>Penyedia Layanan:</strong> Pihak ketiga tepercaya yang membantu kami mengoperasikan situs web (misalnya: penyedia hosting cloud seperti AWS), yang terikat pada perjanjian kerahasiaan yang ketat.
                  </li>
                  <li>
                    <strong>Kewajiban Hukum:</strong> Jika diwajibkan oleh hukum, perintah pengadilan, atau proses hukum yang berlaku.
                  </li>
                </ul>
              </ContentSection>

              <ContentSection id="keamanan" icon={Lock} title="Keamanan Data">
                <p>
                  Kami menerapkan langkah-langkah keamanan teknis dan organisasi yang ketat untuk melindungi data Anda dari akses tidak sah, alterasi, pengungkapan, atau penghancuran. Ini termasuk enkripsi end-to-end untuk data transmisi dan penyimpanan database yang terisolasi.
                </p>
                <p>
                  {/* TODO: Tambahkan detail spesifik jika perusahaan Anda memiliki sertifikasi keamanan seperti ISO 27001 */}
                  Meskipun kami berusaha menggunakan cara yang dapat diterima secara komersial untuk melindungi informasi pribadi Anda, tidak ada metode transmisi melalui internet atau penyimpanan elektronik yang 100% aman.
                </p>
              </ContentSection>

              <ContentSection id="hak" icon={UserCheck} title="Hak Privasi Anda">
                <p>Sesuai dengan peraturan yang berlaku, Anda memiliki hak untuk:</p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>Mengakses informasi yang kami miliki tentang Anda.</li>
                  <li>Meminta perbaikan atau pembaruan data yang tidak akurat.</li>
                  <li>Menarik persetujuan (opt-out) untuk penggunaan data non-esensial.</li>
                  <li>Mengajukan keluhan kepada kami atau otoritas pelindungan data yang berwenang.</li>
                </ul>
                <p className="mt-2">
                  Untuk menggunakan hak-hak ini, silakan hubungi Petugas Pelindungan Data (DPO) kami melalui kontak yang tertera di bawah.
                </p>
              </ContentSection>

              <ContentSection id="cookie" icon={Cookie} title="Cookie & Teknologi Pelacakan">
                <p>
                  Situs web kami menggunakan "cookie" dan teknologi serupa untuk meningkatkan pengalaman Anda, mengingat preferensi, dan menganalisis lalu lintas situs. Anda dapat memilih untuk menonaktifkan cookie melalui pengaturan browser Anda, namun hal ini mungkin membatasi fungsionalitas tertentu dari situs web kami.
                </p>
              </ContentSection>

              <ContentSection id="perubahan" icon={Clock} title="Perubahan Kebijakan">
                <p>
                  Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk mencerminkan perubahan dalam praktik kami atau untuk alasan operasional, hukum, atau peraturan lainnya. Tanggal "Terakhir Diperbarui" di bagian atas akan direvisi setiap kali kami membuat perubahan material. Kami mendorong Anda untuk meninjau halaman ini secara berkala.
                </p>
              </ContentSection>

              <ContentSection id="kontak" icon={Mail} title="Hubungi Kami">
                <p>
                  Jika Anda memiliki pertanyaan, kekhawatiran, atau permintaan terkait hak privasi Anda, silakan hubungi Tim Pelindungan Data kami:
                </p>
                <div className="mt-4 p-5 bg-[#FAF8F5] border border-[#E8D09E]/40 rounded-xl space-y-3">
                  {/* TODO: Perbarui email DPO dan alamat dengan informasi kontak perusahaan yang sebenarnya */}
                  <p className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-[#8C6F3D]" />
                    <span className="font-medium text-[#1A1A1A]">dpo@authenticguards.com</span>
                  </p>
                  <p className="flex items-start gap-2 text-sm">
                    <Shield className="w-4 h-4 text-[#8C6F3D] mt-0.5" />
                    <span>
                      <strong>PT. Autentikasi Garda Teknologi</strong><br/>
                      Gedung Menara Karya, Lantai 12<br/>
                      Jl. H.R. Rasuna Said, Jakarta Selatan, 12950, Indonesia
                    </span>
                  </p>
                </div>
              </ContentSection>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div 
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 mb-4">Ingin tahu lebih lanjut tentang bagaimana kami menjaga keamanan produk Anda?</p>
            <Link 
              to="/about" 
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:-translate-y-0.5"
            >
              Pelajari Tentang Kami
              <ArrowLeft className="w-4 h-4 rotate-180" />
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  )
}
