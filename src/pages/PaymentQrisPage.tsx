import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye } from 'lucide-react'

export default function PaymentQrisPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white pb-10">
      {/* ── HEADER ── */}
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40 border-b border-gray-100 mb-6">
        <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition">
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900 pr-9">
          Pembayaran
        </h1>
      </header>

      <div className="px-5 flex-1 flex flex-col items-center">
        {/* Large QR Code */}
        <div className="w-64 h-64 bg-gray-100 flex items-center justify-center border-4 border-gray-900 rounded-lg relative mb-6">
            <div className="absolute inset-4 border-4 border-gray-900 border-dashed opacity-50"></div>
            <div className="absolute top-8 left-8 w-8 h-8 bg-gray-900"></div>
            <div className="absolute top-8 right-8 w-8 h-8 bg-gray-900"></div>
            <div className="absolute bottom-8 left-8 w-8 h-8 bg-gray-900"></div>
            <div className="w-24 h-24 bg-gray-900"></div>
        </div>

        <p className="text-center text-[10px] text-gray-500 mb-6 px-4">
          Scan atau download QRIS untuk melanjutkan pembayaran Anda melalui E-Wallet atau Mobile Banking
        </p>

        {/* Timer */}
        <div className="text-center mb-8">
           <h3 className="font-bold text-xs text-gray-900 mb-1">Waktu Tersisa</h3>
           <p className="font-black text-sm text-gray-900">05 Menit : 00 Detik</p>
        </div>

        <div className="w-full space-y-4 mb-8">
          {/* Method summary */}
          <div>
            <h4 className="font-bold text-[10px] text-gray-900 mb-1.5">Metode Pembayaran</h4>
            <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3">
               <div className="w-12 h-6 flex items-center justify-center">
                 <span className="font-black text-sm italic">QRIS</span>
               </div>
               <span className="text-[11px] font-bold text-gray-900">QRIS</span>
            </div>
          </div>

          {/* Total Price */}
          <div>
            <h4 className="font-bold text-[10px] text-gray-900 mb-1.5">Total Harga</h4>
            <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3">
               <div className="w-8 h-6 flex items-center justify-center text-gray-500">
                 <Eye size={18} />
               </div>
               <span className="text-[11px] font-bold text-gray-900">Rp 176,615</span>
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="text-center mb-6 w-full">
           <p className="text-xs font-semibold text-gray-900 mb-1">Sudah Melakukan Pembayaran?</p>
           <button onClick={() => navigate('/verification-success')} className="text-xs font-bold text-[#1877F2] hover:underline">
             Perbarui Status Pembayaran
           </button>
        </div>

        <button onClick={() => navigate(-1)} className="w-full bg-[#EF3E42] text-white font-bold py-3.5 rounded-full text-sm hover:bg-[#d63437] transition shadow-md mt-auto">
          Batalkan Transaksi
        </button>
      </div>
    </div>
  )
}
