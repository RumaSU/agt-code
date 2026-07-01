import { Link } from 'react-router'
import { motion } from 'motion/react'
import { 
  Scale, 
  Shield, 
  FileText, 
  Mail, 
  ArrowLeft, 
  Clock, 
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  type LucideIcon
} from 'lucide-react'

interface SectionItem {
  id: string;
  label: string;
}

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
        className="relative z-10 space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="header-section flex items-center justify-between flex-wrap">
          <Link to="/" className="inline-flex items-center gap-2 text-[#E8D09E] hover:text-white transition-colors text-sm font-medium mb-2 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Kembali ke Beranda
          </Link>
          
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full">
            <Scale className="w-4 h-4 text-[#E8D09E]" />
            <span className="text-xs font-semibold text-[#E8D09E] tracking-wide uppercase">Dokumen Hukum</span>
          </div>
        </div>
        
        
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
          Syarat & Ketentuan <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#E8D09E] to-[#C5A059]">
            Penggunaan Layanan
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
  const sections: SectionItem[] = [
    { id: "penerimaan", label: "1. Penerimaan Syarat" },
    { id: "layanan", label: "2. Deskripsi Layanan" },
    { id: "kewajiban", label: "3. Kewajiban Pengguna" },
    { id: "privasi", label: "4. Privasi & Data" },
    { id: "batasan", label: "5. Batasan Tanggung Jawab" },
    { id: "perubahan", label: "6. Perubahan Syarat" },
    { id: "hukum", label: "7. Hukum yang Berlaku" },
    { id: "kontak", label: "8. Kontak & Dukungan" },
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

export default function TermsPage() {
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
              <ContentSection id="penerimaan" icon={CheckCircle2} title="Penerimaan Syarat">
                <p>
                  Selamat datang di AuthenticGuards. Dengan mengakses situs web, aplikasi, atau menggunakan layanan verifikasi produk kami, Anda secara otomatis menyetujui dan terikat oleh Syarat & Ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari ketentuan ini, mohon untuk tidak menggunakan layanan kami.
                </p>
                <p>
                  {/* TODO: Tambahkan klausul khusus jika layanan ini hanya untuk usia tertentu atau entitas bisnis tertentu */}
                  Layanan ini ditujukan untuk digunakan oleh individu yang berusia minimal 18 tahun atau perwakilan sah dari suatu entitas bisnis.
                </p>
              </ContentSection>

              <ContentSection id="layanan" icon={Shield} title="Deskripsi Layanan">
                <p>
                  AuthenticGuards menyediakan sistem verifikasi keaslian produk berbasis teknologi QR Code unik dan Scratch PIN. Layanan ini memungkinkan konsumen untuk:
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>Memindai kode QR pada kemasan produk.</li>
                  <li>Menginputkan kode PIN rahasia yang tersembunyi di balik lapisan scratch.</li>
                  <li>Mendapatkan konfirmasi real-time mengenai status keaslian dan riwayat klaim produk tersebut.</li>
                </ul>
                <p className="mt-4 text-sm bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl flex gap-3">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <span>
                    <strong>Catatan Penting:</strong> AuthenticGuards adalah alat verifikasi. Kami tidak memproduksi, mendistribusikan, atau menjual produk fisik yang diverifikasi. Tanggung jawab atas kualitas fisik produk tetap berada pada pihak brand atau produsen.
                  </span>
                </p>
              </ContentSection>

              <ContentSection id="kewajiban" icon={Scale} title="Kewajiban Pengguna">
                <p>Dalam menggunakan layanan ini, Anda setuju untuk:</p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>Menggunakan layanan hanya untuk tujuan verifikasi keaslian produk yang sah.</li>
                  <li>Tidak mencoba meretas, memanipulasi, atau mengganggu sistem database AuthenticGuards.</li>
                  <li>Tidak menggunakan layanan untuk tujuan ilegal, penipuan, atau aktivitas yang merugikan pihak lain.</li>
                  <li>Menjaga kerahasiaan kode PIN yang telah Anda gosok, dan tidak membagikannya secara publik sebelum verifikasi selesai.</li>
                </ul>
              </ContentSection>

              <ContentSection id="privasi" icon={FileText} title="Privasi & Data">
                <p>
                  Kami menghargai privasi Anda. Data yang dikumpulkan selama proses verifikasi (seperti waktu pemindaian, lokasi umum, dan status keaslian) digunakan semata-mata untuk tujuan analitik keamanan dan pencegahan pemalsuan.
                </p>
                <p>
                  {/* TODO: Tautkan ke halaman Kebijakan Privasi (Privacy Policy) yang sebenarnya jika sudah ada */}
                  Penggunaan data pribadi Anda diatur lebih lanjut dalam <Link to="/privacy-policy" className="text-[#8C6F3D] font-semibold hover:underline">Kebijakan Privasi</Link> kami. Kami tidak akan menjual data pribadi Anda kepada pihak ketiga untuk tujuan pemasaran.
                </p>
              </ContentSection>

              <ContentSection id="batasan" icon={AlertTriangle} title="Batasan Tanggung Jawab">
                <p>
                  Layanan ini disediakan "apa adanya" (as-is). Meskipun kami berusaha menjaga akurasi sistem hingga 99.9%, AuthenticGuards tidak bertanggung jawab atas:
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                  <li>Kerusakan fisik pada label QR atau Scratch PIN yang disebabkan oleh pihak ketiga sebelum sampai ke tangan konsumen.</li>
                  <li>Kehilangan atau kerusakan yang timbul akibat penggunaan atau ketidakmampuan menggunakan layanan ini.</li>
                  <li>Sengketa perdagangan antara konsumen dan penjual/brand yang melampaui fungsi verifikasi keaslian.</li>
                </ul>
              </ContentSection>

              <ContentSection id="perubahan" icon={Clock} title="Perubahan Syarat">
                <p>
                  Kami berhak untuk mengubah, memodifikasi, atau memperbarui Syarat & Ketentuan ini sewaktu-waktu tanpa pemberitahuan sebelumnya. Perubahan akan berlaku efektif segera setelah dipublikasikan di halaman ini. Penggunaan layanan Anda secara berkelanjutan setelah perubahan tersebut constitutes acceptance of the new terms.
                </p>
              </ContentSection>

              <ContentSection id="hukum" icon={Scale} title="Hukum yang Berlaku">
                <p>
                  Syarat & Ketentuan ini diatur dan ditafsirkan sesuai dengan hukum yang berlaku di Negara Kesatuan Republik Indonesia. Setiap sengketa yang timbul dari atau sehubungan dengan penggunaan layanan ini akan diselesaikan terlebih dahulu melalui musyawarah untuk mufakat. Jika tidak tercapai kesepakatan, sengketa akan diajukan ke pengadilan yang berwenang di wilayah hukum Jakarta, Indonesia.
                </p>
              </ContentSection>

              <ContentSection id="kontak" icon={Mail} title="Kontak & Dukungan">
                <p>
                  Jika Anda memiliki pertanyaan, kekhawatiran, atau menemukan dugaan pelanggaran terkait penggunaan layanan AuthenticGuards, silakan hubungi tim kami melalui:
                </p>
                <div className="mt-4 p-5 bg-[#FAF8F5] border border-[#E8D09E]/40 rounded-xl space-y-2">
                  {/* TODO: Perbarui email dan alamat dengan informasi kontak perusahaan yang sebenarnya */}
                  <p className="flex items-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-[#8C6F3D]" />
                    <span className="font-medium text-[#1A1A1A]">legal@authenticguards.com</span>
                  </p>
                  <p className="flex items-start gap-2 text-sm">
                    <Scale className="w-4 h-4 text-[#8C6F3D] mt-0.5" />
                    <span>PT. Autentikasi Garda Teknologi<br/>Gedung Menara Karya, Lantai 12<br/>Jl. H.R. Rasuna Said, Jakarta Selatan, 12950</span>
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
            <p className="text-gray-500 mb-4">Masih memiliki pertanyaan tentang cara kerja verifikasi kami?</p>
            <Link 
              to="/scan" 
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:-translate-y-0.5"
            >
              Mulai Verifikasi
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  )
}
