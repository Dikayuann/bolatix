import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Copy } from 'lucide-react'
import bniIcon from '../assets/bni.png'

export default function PaymentVirtualAccountPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const statePayload = location.state || {}
  const total = statePayload.total || 176615

  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number).replace('Rp', 'Rp. ')
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-[32px]">
      {/* ── HEADER ── */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">
          Pembayaran
        </h1>
      </header>

      <div className="px-[24px] flex-1 flex flex-col items-center mt-[16px]">
        {/* VA Card */}
        <div className="w-full border border-gray-200 rounded-[16px] p-[24px] shadow-sm mb-[24px] bg-white">
            <div className="flex justify-between items-center mb-[16px]">
               <span className="text-[14px] font-medium text-gray-600">Bank Transfer</span>
               <img src={bniIcon} alt="BNI" className="h-[20px] object-contain" />
            </div>
            
            <h3 className="text-[13px] text-gray-500 mb-[4px]">Nomor Virtual Account</h3>
            <div className="flex justify-between items-center bg-gray-50 p-[12px] rounded-[12px] border border-gray-200">
               <span className="font-bold text-[20px] tracking-wide text-black">8273 0182 8392 1192</span>
               <button className="text-[#EF3E42] flex items-center gap-[4px] hover:text-red-700 transition">
                  <Copy size={16} />
                  <span className="text-[12px] font-bold">Salin</span>
               </button>
            </div>
        </div>

        <p className="text-center text-[13px] text-gray-600 mb-[24px] px-[16px] leading-relaxed">
          Silakan transfer sesuai nominal di bawah ke nomor virtual account di atas sebelum waktu habis.
        </p>

        {/* Timer */}
        <div className="text-center mb-[32px]">
           <h3 className="font-bold text-[16px] text-black mb-[8px]">Batas Waktu Pembayaran</h3>
           <p className="font-black text-[18px] text-[#EF3E42]">23 Jam : 59 Menit : 59 Detik</p>
        </div>

        <div className="w-full space-y-[24px] mb-[32px]">
          {/* Total Price */}
          <div>
            <h4 className="font-bold text-[14px] text-black mb-[12px]">Total Pembayaran</h4>
            <div className="border border-gray-200 rounded-[16px] p-[16px] flex items-center justify-between shadow-sm">
               <span className="text-[14px] font-bold text-black">Total</span>
               <span className="text-[18px] font-black text-[#EF3E42]">{formatRupiah(total)}</span>
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="text-center mb-[24px] w-full">
           <p className="text-[14px] font-medium text-black mb-[4px]">Sudah Melakukan Pembayaran?</p>
           <button onClick={() => navigate('/payment-success', { state: statePayload })} className="text-[14px] font-medium text-[#007BFF] hover:underline">
             Cek Status Pembayaran
           </button>
        </div>

        <button 
          onClick={() => navigate(-1)} 
          className="w-full bg-white border border-[#EF3E42] text-[#EF3E42] font-bold py-[16px] rounded-full text-[16px] hover:bg-red-50 active:scale-95 transition mt-auto"
        >
          Ubah Metode Pembayaran
        </button>
      </div>
    </div>
  )
}
