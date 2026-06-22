import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import logo1 from '../assets/logo1.png'

export default function AboutPage() {
  const navigate = useNavigate()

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
          Tentang Kami
        </h1>
      </header>

      {/* ── CONTENT ── */}
      <div className="px-[24px] py-[40px] flex flex-col items-center text-center">
        <img src={logo1} alt="Bolatix" className="h-[40px] mb-[24px] object-contain" />
        
        <h2 className="font-black text-[22px] text-black mb-[12px] tracking-tight">Platform Tiket Bola #1 di Indonesia</h2>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-[32px]">
          Bolatix adalah platform terpercaya yang memudahkan para penggemar sepak bola di Indonesia untuk mendapatkan tiket pertandingan favorit mereka secara resmi, aman, dan cepat.
        </p>

        <div className="w-full bg-gray-50 rounded-[20px] p-[20px] border border-gray-100 flex flex-col gap-[16px] text-left">
          <h3 className="font-bold text-[15px] text-black border-b border-gray-200 pb-[8px]">Keunggulan Kami</h3>
          
          <div className="flex items-start gap-[12px]">
            <CheckCircle2 size={20} className="text-green-600 mt-[2px] shrink-0" />
            <div>
              <h4 className="font-bold text-[14px] text-black">Pemesanan 100% Aman</h4>
              <p className="text-[12px] text-gray-500 mt-[2px]">Bekerjasama langsung dengan klub dan penyelenggara resmi.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-[12px]">
            <CheckCircle2 size={20} className="text-green-600 mt-[2px] shrink-0" />
            <div>
              <h4 className="font-bold text-[14px] text-black">Denah 3D Interaktif</h4>
              <p className="text-[12px] text-gray-500 mt-[2px]">Pilih kursi favorit Anda dengan visualisasi stadion 3D yang nyata.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-[12px]">
            <CheckCircle2 size={20} className="text-green-600 mt-[2px] shrink-0" />
            <div>
              <h4 className="font-bold text-[14px] text-black">Pembayaran Mudah</h4>
              <p className="text-[12px] text-gray-500 mt-[2px]">Beragam metode pembayaran yang aman dan otomatis terverifikasi.</p>
            </div>
          </div>
        </div>

        <div className="mt-[60px] text-center">
          <p className="text-[12px] font-bold text-gray-400">Versi Aplikasi</p>
          <p className="text-[14px] font-black text-gray-800">v1.0.0 (Beta)</p>
          <p className="text-[11px] text-gray-400 mt-[8px]">© 2026 Bolatix Indonesia. Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </div>
  )
}
