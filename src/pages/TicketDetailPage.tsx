import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'

export default function TicketDetailPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* ── HEADER ── */}
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition">
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900 pr-9">
          Tiket Saya
        </h1>
      </header>

      <div className="px-6 py-6 flex-1 overflow-y-auto">
        {/* QR Code Placeholder */}
        <div className="flex justify-center mb-8">
          <div className="w-48 h-48 bg-gray-100 flex items-center justify-center border-4 border-gray-900 rounded-lg relative">
             {/* Simple visual representation of a QR code */}
             <div className="absolute inset-2 border-4 border-gray-900 border-dashed opacity-50"></div>
             <div className="absolute top-4 left-4 w-6 h-6 bg-gray-900"></div>
             <div className="absolute top-4 right-4 w-6 h-6 bg-gray-900"></div>
             <div className="absolute bottom-4 left-4 w-6 h-6 bg-gray-900"></div>
             <div className="w-16 h-16 bg-gray-900"></div>
          </div>
        </div>

        {/* Ticket Summary Card */}
        <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 mb-6 shadow-sm">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex flex-col items-center justify-center p-1 relative overflow-hidden flex-shrink-0">
             <div className="bg-white/80 w-[80%] h-3 rounded mt-1"></div>
             <div className="bg-[#EF3E42] w-[60%] h-1.5 rounded mt-auto mb-1"></div>
          </div>
          <div>
            <h3 className="font-bold text-[11px] text-gray-900 leading-tight pr-2">
              ASEAN U23 Mandiri Cup 2025 - Final
            </h3>
            <p className="text-[10px] text-gray-500 mt-0.5">1x Tribun Utara - Zona 1</p>
          </div>
        </div>

        {/* Flags & Match */}
        <div className="flex items-center justify-between px-6 mb-4">
          <div className="flex flex-col items-center">
            <div className="w-12 h-8 bg-red-500 border border-gray-200 rounded flex flex-col overflow-hidden mb-1.5">
               <div className="flex-1 bg-red-600"></div>
               <div className="flex-1 bg-white"></div>
            </div>
            <span className="text-[10px] font-medium text-gray-600">Indonesia</span>
          </div>
          <span className="text-xs font-bold text-gray-400">Vs</span>
          <div className="flex flex-col items-center">
            <div className="w-12 h-8 bg-red-500 border border-gray-200 rounded flex flex-col overflow-hidden mb-1.5 relative">
               {/* Mozambik flag approximation */}
               <div className="flex-1 bg-teal-600"></div>
               <div className="flex-1 bg-black"></div>
               <div className="flex-1 bg-yellow-500"></div>
               <div className="absolute left-0 top-0 bottom-0 w-4 bg-red-600 clip-triangle"></div>
            </div>
            <span className="text-[10px] font-medium text-gray-600">Mozambik</span>
          </div>
        </div>
        <div className="text-center mb-6">
           <p className="text-[10px] text-gray-500">Match 20:00 WIB | Indonesia vs Mozambik</p>
        </div>

        <hr className="border-gray-100 mb-5" />

        {/* Date & Location */}
        <div className="mb-4">
          <h4 className="font-bold text-xs text-gray-900 mb-1">Tanggal</h4>
          <p className="text-xs text-gray-600">09 Juni 2026</p>
        </div>
        <div className="mb-6">
          <h4 className="font-bold text-xs text-gray-900 mb-1">Stadion</h4>
          <p className="text-xs text-gray-600">Stadion Gelora Bung Karno, Jakarta Indonesia</p>
        </div>

        {/* Detail Pemesanan Card */}
        <div className="bg-gray-50 rounded-xl p-4">
          <h4 className="font-bold text-xs text-gray-900 mb-3">Detail Pemesanan</h4>
          <div className="space-y-2.5">
            <div className="flex justify-between text-[10px]">
              <span className="text-gray-500">Nama Pemesan</span>
              <span className="font-semibold text-gray-900">Dika</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-gray-500">Kode Transaksi</span>
              <span className="font-semibold text-gray-900">BIKAL YAAG0323</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-gray-500">Jenis Tiket</span>
              <span className="font-semibold text-gray-900">Reguler</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-gray-500">Jumlah Tiket</span>
              <span className="font-semibold text-gray-900">1</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-gray-500">Kursi</span>
              <span className="font-semibold text-gray-900">Tribun Utara - Zona 1</span>
            </div>
            
            <div className="pt-2 mt-2 border-t border-gray-200">
               <h4 className="font-bold text-xs text-gray-900 mb-2">Status Tiket</h4>
               <div className="flex justify-between items-center text-[10px]">
                 <span className="font-semibold text-gray-900">Tiket Aktif</span>
                 <CheckCircle2 size={16} className="text-[#2ECC71]" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
