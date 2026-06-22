import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin } from 'lucide-react'
import type { MatchData } from '../data/matches'
import bannerImg from '../assets/banner2.png'
import qrisIcon from '../assets/qris.png'
import danaIcon from '../assets/dana.png'
import gopayIcon from '../assets/gopay.png'
import shopeeIcon from '../assets/shopee.png'
import bniIcon from '../assets/bni.png'

export default function PaymentSelectionPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = location.state?.match as MatchData | undefined
  const ticketCount = location.state?.ticketCount || 1
  const zoneId = location.state?.zoneId || 'tribun_utara'
  const total = location.state?.total || 176615

  const [selectedMethod, setSelectedMethod] = useState<string | null>('qris')

  const handlePesan = () => {
    const payload = { match, ticketCount, zoneId, total, method: selectedMethod }
    if (selectedMethod === 'qris') {
      navigate('/payment-qris', { state: payload })
    } else if (selectedMethod === 'gopay' || selectedMethod === 'dana' || selectedMethod === 'shopee') {
      navigate('/payment-review', { state: payload })
    } else if (selectedMethod === 'bni') {
      navigate('/payment-va', { state: payload })
    } else {
      navigate('/payment-qris', { state: payload }) // default
    }
  }

  if (!match) {
    return (
      <div className="flex flex-col min-h-screen bg-white items-center justify-center p-[24px]">
        <p className="mb-4">Pertandingan tidak ditemukan.</p>
        <button onClick={() => navigate('/home')} className="bg-[#EF3E42] text-white px-4 py-2 rounded-full">Kembali</button>
      </div>
    )
  }

  let matchBanner = match.graphic || bannerImg
  if (match.type === 'club') {
    matchBanner = match.team1?.logo || bannerImg
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-32">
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

      <div className="px-[24px] mt-[16px] flex-1">
        {/* Ticket Summary */}
        <div className="border border-gray-200 rounded-[16px] p-[16px] flex items-center gap-[16px] mb-[24px] shadow-sm">
          <div className="w-[56px] h-[56px] bg-white border border-gray-100 rounded-[12px] flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm bg-gray-50">
             <img src={matchBanner} alt="Match" className={match.type === 'club' ? "w-[40px] h-[40px] object-contain" : "w-full h-full object-cover"} />
          </div>
          <div className="flex flex-col gap-[4px]">
            <h3 className="font-bold text-[13px] text-black leading-tight pr-[8px]">
              {match.title}
            </h3>
            <p className="text-[13px] font-bold text-black mt-[2px]">{ticketCount}x {zoneId === 'tribun_utara' ? 'Tribun Utara - Zona 1' : 'Tribun'}</p>
          </div>
        </div>

        {/* Date & Location summary */}
        <div className="space-y-[12px] mb-[32px]">
           <div className="flex items-center gap-[12px]">
             <Calendar size={18} className="text-[#EF3E42]" strokeWidth={2.5} />
             <span className="text-[13px] text-gray-800">{match.date} - {match.time} WIB</span>
           </div>
           <div className="flex items-center gap-[12px]">
             <MapPin size={18} className="text-[#EF3E42]" strokeWidth={2.5} />
             <span className="text-[13px] text-gray-800">{match.stadium}</span>
           </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-[24px]">
          {/* QRIS */}
          <div>
            <h4 className="font-bold text-[16px] text-black mb-[16px]">QRIS</h4>
            <div 
              onClick={() => setSelectedMethod('qris')}
              className={`border rounded-[16px] p-[16px] flex items-center gap-[16px] cursor-pointer transition shadow-sm ${selectedMethod === 'qris' ? 'border-[#EF3E42] bg-red-50/20' : 'border-gray-200 hover:border-gray-300'}`}
            >
               <img src={qrisIcon} alt="QRIS" className="h-[20px] object-contain" />
               <span className="text-[14px] font-bold text-black">QRIS</span>
            </div>
          </div>

          {/* E-Wallet */}
          <div>
            <h4 className="font-bold text-[16px] text-black mb-[16px]">E-Wallet</h4>
            <div className="space-y-[12px]">
              <div 
                onClick={() => setSelectedMethod('dana')}
                className={`border rounded-[16px] p-[16px] flex items-center gap-[16px] cursor-pointer transition shadow-sm ${selectedMethod === 'dana' ? 'border-[#EF3E42] bg-red-50/20' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <img src={danaIcon} alt="DANA" className="w-[36px] h-[36px] rounded-full object-cover shadow-sm" />
                <span className="text-[14px] font-bold text-black">DANA</span>
              </div>
              <div 
                onClick={() => setSelectedMethod('gopay')}
                className={`border rounded-[16px] p-[16px] flex items-center gap-[16px] cursor-pointer transition shadow-sm ${selectedMethod === 'gopay' ? 'border-[#EF3E42] bg-red-50/20' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <img src={gopayIcon} alt="Gopay" className="w-[36px] h-[36px] rounded-full object-cover shadow-sm" />
                <span className="text-[14px] font-bold text-black">Gopay</span>
              </div>
              <div 
                onClick={() => setSelectedMethod('shopee')}
                className={`border rounded-[16px] p-[16px] flex items-center gap-[16px] cursor-pointer transition shadow-sm ${selectedMethod === 'shopee' ? 'border-[#EF3E42] bg-red-50/20' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <img src={shopeeIcon} alt="Shopee Pay" className="w-[36px] h-[36px] rounded-[8px] object-cover shadow-sm" />
                <span className="text-[14px] font-bold text-black">Shopee Pay</span>
              </div>
            </div>
          </div>

          {/* Virtual Account */}
          <div>
            <h4 className="font-bold text-[16px] text-black mb-[16px]">Virtual Account</h4>
            <div 
              onClick={() => setSelectedMethod('bni')}
              className={`border rounded-[16px] p-[16px] flex items-center gap-[16px] cursor-pointer transition shadow-sm ${selectedMethod === 'bni' ? 'border-[#EF3E42] bg-red-50/20' : 'border-gray-200 hover:border-gray-300'}`}
            >
               <img src={bniIcon} alt="BNI" className="h-[20px] object-contain ml-[4px]" />
               <span className="text-[14px] font-bold text-black ml-[4px]">BNI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-[24px] bg-white border-t border-gray-100 max-w-[430px] mx-auto pb-[32px] z-50">
        <button 
          onClick={handlePesan} 
          className="w-full bg-[#EF3E42] text-white font-bold py-[16px] rounded-full text-[16px] hover:bg-[#d63437] active:scale-95 transition shadow-lg flex items-center justify-center"
        >
          Pesan
        </button>
      </div>
    </div>
  )
}
