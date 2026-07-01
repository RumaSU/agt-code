import { useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  HelpCircle,  
  ChevronDown, 
  ArrowLeft, 
  Mail, 
  ShieldCheck, 
  Users,
  Smartphone
} from 'lucide-react'

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, ease: "easeOut" }
}

function HeroSection() {
  // @ts-ignore
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] p-8 md:p-12 text-white mb-8">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/10 rounded-full blur-[80px] pointer-events-none" />
      
      <motion.div 
        className="relative z-10 max-w-3xl space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="inline-flex items-center gap-2 text-[#E8D09E] hover:text-white transition-colors text-sm font-medium group w-fit">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Beranda
        </Link>
        
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
          Pusat <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#E8D09E] to-[#C5A059]">
            Bantuan & FAQ
          </span>
        </h1>
        
        <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
          Temukan jawaban atas pertanyaan umum seputar cara verifikasi, klaim produk, dan kemitraan dengan AuthenticGuards.
        </p>

        {/* <div className="relative max-w-xl mt-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Cari pertanyaan (misal: 'QR rusak', 'cara klaim')..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C5A059]/50 focus:bg-white/15 transition-all"
          />
        </div> */}
      </motion.div>
    </section>
  )
}

function AccordionItem({ question, answer, isOpen, onClick }: AccordionItemProps) {
  return (
    <div className="border border-[#E8D09E]/30 rounded-xl overflow-hidden bg-white hover:shadow-md transition-shadow duration-300">
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none focus:bg-[#FAF8F5]"
      >
        <span className="font-semibold text-[#1A1A1A] pr-4">{question}</span>
        <div className={`p-1 rounded-full bg-[#E8D09E]/20 text-[#8C6F3D] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className="w-5 h-5" />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-[#E8D09E]/20 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const categories = [
    {
      id: "verifikasi",
      title: "Verifikasi Produk",
      icon: <Smartphone className="w-5 h-5" />,
      faqs: [
        {
          q: "Bagaimana cara memastikan produk yang saya beli adalah asli?",
          a: "Cari label segel AuthenticGuards pada kemasan produk. Pindai kode QR menggunakan kamera ponsel Anda, lalu gosok lapisan perak (scratch) untuk mendapatkan 6 digit PIN rahasia. Masukkan PIN tersebut di halaman web yang muncul setelah pemindaian untuk mendapatkan status keaslian real-time."
        },
        {
          q: "Apa yang harus saya lakukan jika kode QR tidak terbaca atau rusak?",
          a: "Jangan khawatir. Di halaman pemindai, terdapat opsi 'Masukkan Kode Manual'. Anda dapat mengetikkan kode alfanumerik yang tercetak di bawah atau di sekitar area QR code untuk melakukan verifikasi tanpa memindai gambar."
        },
        {
          q: "Mengapa muncul peringatan 'Kode Sudah Pernah Dipindai'?",
          a: "Setiap kode QR dan PIN hanya valid untuk satu kali klaim pertama. Jika Anda melihat peringatan ini, ada kemungkinan produk tersebut sudah pernah diverifikasi sebelumnya. Jika Anda yakin ini adalah pembelian pertama Anda, segera hubungi tim dukungan kami dengan menyertakan foto bukti pembelian."
        }
      ]
    },
    {
      id: "klaim",
      title: "Klaim & Garansi",
      icon: <ShieldCheck className="w-5 h-5" />,
      faqs: [
        {
          q: "Apa keuntungan melakukan klaim produk di aplikasi ini?",
          a: "Dengan melakukan klaim, Anda secara resmi mendaftarkan kepemilikan produk tersebut. Ini mengaktifkan garansi resmi dari brand, memberikan akses ke poin reward (jika tersedia), dan memastikan Anda mendapatkan dukungan purna jual yang sah."
        },
        {
          q: "Apakah data saya aman saat melakukan klaim?",
          a: "Sangat aman. Kami hanya memerlukan informasi minimal (seperti nomor seri produk dan opsional: email untuk pengiriman e-warranty). Kami tidak menjual data pribadi Anda kepada pihak ketiga, sesuai dengan Kebijakan Privasi kami."
        }
      ]
    },
    {
      id: "mitra",
      title: "Untuk Brand & Mitra",
      icon: <Users className="w-5 h-5" />,
      faqs: [
        {
          q: "Bagaimana cara brand saya bergabung dengan AuthenticGuards?",
          a: "Kami menyediakan solusi end-to-end mulai dari pencetakan label keamanan fisik hingga dashboard analitik digital. Silakan hubungi tim sales kami melalui halaman Kontak untuk menjadwalkan demo dan diskusi kebutuhan rantai pasok Anda."
        },
        {
          q: "Apakah sistem ini bisa diintegrasikan dengan ERP atau sistem inventory kami?",
          a: "Ya, AuthenticGuards menyediakan API yang aman dan terdokumentasi dengan baik untuk integrasi seamless dengan sistem manajemen inventaris atau CRM yang sudah Anda gunakan."
        }
      ]
    }
  ]

  return (
    <motion.div 
      className="space-y-12"
      variants={fadeInUp}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true }}
    >
      {categories.map((category, catIdx) => (
        <div key={category.id} className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-[#E8D09E]/30">
            <div className="p-2 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-lg">
              {category.icon}
            </div>
            <h2 className="text-2xl font-bold text-[#1A1A1A]">{category.title}</h2>
          </div>
          
          <div className="space-y-4">
            {category.faqs.map((faq, faqIdx) => {
              const globalIndex = categories.slice(0, catIdx).reduce((acc, curr) => acc + curr.faqs.length, 0) + faqIdx
              return (
                <AccordionItem 
                  key={globalIndex}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openIndex === globalIndex}
                  onClick={() => setOpenIndex(openIndex === globalIndex ? -1 : globalIndex)}
                />
              )
            })}
          </div>
        </div>
      ))}
    </motion.div>
  )
}

function SupportCTA() {
  return (
    <motion.section 
      className="mt-16 bg-linear-to-br from-[#FAF8F5] to-white border border-[#E8D09E]/40 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
      variants={fadeInUp}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: true }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md h-full bg-[#C5A059]/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <div className="inline-flex p-3 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-2xl mx-auto">
          <HelpCircle className="w-8 h-8" />
        </div>
        
        <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A]">
          Masih Belum Menemukan Jawaban?
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Tim dukungan kami siap membantu Anda menyelesaikan kendala teknis atau menjawab pertanyaan seputar keaslian produk.
        </p>
        
        <div className="pt-4">
          <Link 
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg shadow-[#1A1A1A]/10 hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5"
          >
            <Mail className="w-5 h-5" />
            Hubungi Tim Dikungan
          </Link>
        </div>
      </div>
    </motion.section>
  )
}


export default function HelpPage() {
  return (
    <>
      {/* <style>{`
        @import url('https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.16/index.css');
        body { font-family: 'Inter', sans-serif; background-color: #FAFAFA; }
      `}</style> */}
      
      <div className="min-h-screen text-[#1A1A1A] pb-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          <HeroSection />
          <FAQSection />
          <SupportCTA />
        </div>
      </div>
    </>
  )
}
