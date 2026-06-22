import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { useState } from 'react'

const FAQS = [
  {
    q: 'Bagaimana cara membeli tiket pertandingan?',
    a: 'Pilih pertandingan di halaman Beranda, klik Pilih Tribun, tentukan kategori tiket dan kursi yang Anda inginkan, lalu selesaikan pembayaran.'
  },
  {
    q: 'Metode pembayaran apa saja yang tersedia?',
    a: 'Kami menerima pembayaran melalui QRIS, Virtual Account (BCA, Mandiri, BNI, BRI), Kartu Kredit, dan e-Wallet (GoPay, OVO, ShopeePay).'
  },
  {
    q: 'Apakah tiket bisa dibatalkan atau di-refund?',
    a: 'Tiket yang sudah dibeli tidak dapat dibatalkan atau diuangkan kembali kecuali ada pembatalan pertandingan dari pihak penyelenggara.'
  },
  {
    q: 'Bagaimana cara menukarkan e-tiket di stadion?',
    a: 'Tunjukkan e-tiket yang ada di menu Tiket Saya beserta kartu identitas asli (KTP/SIM) di loket penukaran resmi pada hari H pertandingan.'
  }
]

export default function HelpPage() {
  const navigate = useNavigate()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif]">
      {/* ── HEADER ── */}
      <header className="relative flex items-center px-[24px] pt-[16px] pb-[16px] w-full border-b border-gray-100 shadow-sm sticky top-0 bg-white z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] rounded-full flex items-center justify-center bg-white border border-gray-200 shadow-sm active:scale-95 transition-all"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">
          Bantuan & FAQ
        </h1>
      </header>

      {/* ── CONTENT ── */}
      <div className="px-[24px] py-[24px]">
        <h2 className="font-black text-[22px] tracking-tight text-black mb-[4px]">Pertanyaan Umum</h2>
        <p className="text-[13px] text-gray-500 mb-[24px]">Temukan jawaban untuk pertanyaan yang sering diajukan seputar layanan Bolatix.</p>

        <div className="space-y-[12px]">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded-[16px] overflow-hidden bg-white shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-[16px] text-left"
              >
                <span className="font-bold text-[14px] text-black pr-[16px]">{faq.q}</span>
                <ChevronDown size={20} className={`text-gray-500 shrink-0 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === idx && (
                <div className="px-[16px] pb-[16px] animate-in fade-in slide-in-from-top-2 duration-200">
                  <p className="text-[13px] text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-[40px] p-[20px] bg-red-50 rounded-[16px] border border-red-100 text-center">
          <h3 className="font-bold text-[15px] text-[#C1121F] mb-[8px]">Butuh Bantuan Lain?</h3>
          <p className="text-[13px] text-red-800/80 mb-[16px]">Tim customer support kami siap membantu Anda 24/7.</p>
          <button 
            onClick={() => navigate('/contact')}
            className="bg-[#C1121F] text-white font-bold text-[13px] px-[20px] py-[10px] rounded-full shadow-sm hover:bg-red-800 transition-colors"
          >
            Hubungi Customer Support
          </button>
        </div>
      </div>
    </div>
  )
}
