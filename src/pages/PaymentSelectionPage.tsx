import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin } from 'lucide-react'

export default function PaymentSelectionPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      {/* ── HEADER ── */}
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition">
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900 pr-9">
          Pembayaran
        </h1>
      </header>

      <div className="px-5 py-4 flex-1">
        {/* Ticket Summary */}
        <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 mb-5 shadow-sm">
          <div className="w-12 h-12 bg-gray-100 rounded-lg flex flex-col items-center justify-center p-1 relative overflow-hidden flex-shrink-0">
             <div className="bg-white/80 w-[80%] h-3 rounded mt-1"></div>
             <div className="bg-[#EF3E42] w-[60%] h-1.5 rounded mt-auto mb-1"></div>
          </div>
          <div>
            <h3 className="font-bold text-[11px] text-gray-900 leading-tight pr-2">
              FIFA Matchday : Indonesia vs Mozambik
            </h3>
            <p className="text-[10px] text-gray-500 mt-0.5">1x Tribun Utara - Zona 1</p>
          </div>
        </div>

        {/* Date & Location summary */}
        <div className="space-y-2 mb-6 ml-1">
           <div className="flex items-center gap-2">
             <Calendar size={12} className="text-[#EF3E42]" />
             <span className="text-[10px] text-gray-700">Selasa, 09 Juni 2026 - 20:00 WIB</span>
           </div>
           <div className="flex items-center gap-2">
             <MapPin size={12} className="text-[#EF3E42]" />
             <span className="text-[10px] text-gray-700">Stadion Gelora Bung Karno, Jakarta, Indonesia</span>
           </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-5">
          {/* QRIS */}
          <div>
            <h4 className="font-bold text-xs text-gray-900 mb-2">QRIS</h4>
            <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 hover:border-[#EF3E42] cursor-pointer transition">
               <div className="w-12 h-6 flex items-center justify-center">
                 <span className="font-black text-sm italic">QRIS</span>
               </div>
               <span className="text-xs font-bold text-gray-900">QRIS</span>
            </div>
          </div>

          {/* E-Wallet */}
          <div>
            <h4 className="font-bold text-xs text-gray-900 mb-2">E-Wallet</h4>
            <div className="space-y-2">
              <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 hover:border-[#EF3E42] cursor-pointer transition">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">D</div>
                <span className="text-xs font-bold text-gray-900">DANA</span>
              </div>
              <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 hover:border-[#EF3E42] cursor-pointer transition">
                <div className="w-8 h-8 bg-[#00AED6] rounded-full flex items-center justify-center text-white text-xs font-bold">G</div>
                <span className="text-xs font-bold text-gray-900">Gopay</span>
              </div>
              <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 hover:border-[#EF3E42] cursor-pointer transition">
                <div className="w-8 h-8 bg-[#EE4D2D] rounded flex items-center justify-center text-white text-xs font-bold">S</div>
                <span className="text-xs font-bold text-gray-900">Shopee Pay</span>
              </div>
            </div>
          </div>

          {/* Virtual Account */}
          <div>
            <h4 className="font-bold text-xs text-gray-900 mb-2">Virtual Account</h4>
            <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3 hover:border-[#EF3E42] cursor-pointer transition">
               <div className="w-8 h-6 text-[#F15A23] font-bold text-sm italic">BNI</div>
               <span className="text-xs font-bold text-gray-900">BNI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 max-w-[430px] mx-auto pb-safe">
        <button onClick={() => navigate('/payment-qris')} className="w-full bg-[#EF3E42] text-white font-bold py-3.5 rounded-full text-sm hover:bg-[#d63437] transition shadow-md">
          Pesan
        </button>
      </div>
    </div>
  )
}
