import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import qrticket from '../assets/qrticket.png'
import qrisIcon from '../assets/qris.png'
import tunaiIcon from '../assets/tunai.png'
import CancelTransactionModal from '../components/CancelTransactionModal'

export default function PaymentQrisPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [showCancelModal, setShowCancelModal] = useState(false)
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
        {/* Large QR Code */}
        <div className="w-[280px] h-[280px] flex items-center justify-center mb-[24px]">
            <img src={qrticket} alt="QR Code" className="w-full h-full object-contain" />
        </div>

        <p className="text-center text-[13px] text-black mb-[24px] px-[16px] leading-relaxed">
          Scan atau download QRIS untuk melanjutkan pembayaran Anda melalui E-Wallet atau Mobile Banking
        </p>

        {/* Timer */}
        <div className="text-center mb-[32px]">
           <h3 className="font-bold text-[16px] text-black mb-[8px]">Waktu Tersisa</h3>
           <p className="font-black text-[18px] text-black">05 Menit : 00 Detik</p>
        </div>

        <div className="w-full space-y-[24px] mb-[32px]">
          {/* Method summary */}
          <div>
            <h4 className="font-bold text-[14px] text-black mb-[12px]">Metode Pembayaran</h4>
            <div className="border border-gray-200 rounded-[16px] p-[16px] flex items-center gap-[16px] shadow-sm">
               <img src={qrisIcon} alt="QRIS" className="h-[20px] object-contain" />
               <span className="text-[14px] font-bold text-black">QRIS</span>
            </div>
          </div>

          {/* Total Price */}
          <div>
            <h4 className="font-bold text-[14px] text-black mb-[12px]">Total Harga</h4>
            <div className="border border-gray-200 rounded-[16px] p-[16px] flex items-center gap-[16px] shadow-sm">
               <img src={tunaiIcon} alt="Tunai" className="h-[20px] object-contain ml-[4px]" />
               <span className="text-[14px] font-bold text-black ml-[4px]">{formatRupiah(total)}</span>
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="text-center mb-[24px] w-full">
           <p className="text-[14px] font-medium text-black mb-[4px]">Sudah Melakukan Pembayaran?</p>
           <button onClick={() => navigate('/payment-success', { state: statePayload })} className="text-[14px] font-medium text-[#007BFF] hover:underline">
             Perbarui Status Pembayaran
           </button>
        </div>

        {/* Bottom CTA */}
        <div className="w-full mt-auto flex flex-col gap-[12px]">
          <button
            onClick={() => navigate('/payment-success', { state: statePayload })}
            className="w-full bg-[#EF3E42] text-white font-bold py-[16px] rounded-[24px] text-[16px] hover:bg-[#d63437] transition shadow-lg active:scale-95"
          >
            Download QRIS
          </button>
          
          <button 
            onClick={() => setShowCancelModal(true)} 
            className="w-full text-[#666] font-semibold py-[16px] text-[14px] hover:text-black transition"
          >
            Batalkan Transaksi
          </button>
        </div>
      </div>

      <CancelTransactionModal 
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={() => navigate('/home')}
      />
    </div>
  )
}
