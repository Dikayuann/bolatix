import { useNavigate, useLocation } from 'react-router-dom'
import { X, ChevronRight, ChevronDown, CheckCircle2 } from 'lucide-react'
import gopayIcon from '../assets/gopay.png'
import danaIcon from '../assets/dana.png'
import shopeeIcon from '../assets/shopee.png'

export default function PaymentReviewPage() {
  const navigate = useNavigate()
  const location = useLocation()
  
  const statePayload = location.state || {}
  const method = statePayload.method || 'gopay'
  const total = statePayload.total || 176615

  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number).replace('Rp', 'Rp. ')
  }

  let config = {
    color: '#36845B',
    hover: '#2e6e4c',
    promoColor: '#209F59',
    promoText: 'Dapetin 8 GoPay Coins',
    icon: gopayIcon,
    name: 'Gopay'
  }

  if (method === 'dana') {
    config = {
      color: '#118EEA',
      hover: '#0f79c7',
      promoColor: '#118EEA',
      promoText: 'Pakai Voucher DANA',
      icon: danaIcon,
      name: 'DANA'
    }
  } else if (method === 'shopee') {
    config = {
      color: '#EE4D2D',
      hover: '#d14328',
      promoColor: '#EE4D2D',
      promoText: 'Dapetin 8000 Shopee Coins',
      icon: shopeeIcon,
      name: 'Shopee Pay'
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] relative">
      {/* ── HEADER ── */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <X size={20} className="text-black" />
        </button>
        <h1 className="flex-1 font-bold text-[18px] text-black pl-[16px]">
          Review Pembayaran
        </h1>
      </header>

      <div className="px-[24px] mt-[16px]">
        {/* Merchant Info */}
        <div className="flex items-center gap-[16px] mb-[32px]">
          <div className="w-[48px] h-[48px] bg-[#E0E0E0] rounded-[12px] flex items-center justify-center flex-shrink-0 shadow-sm">
             <span className="font-bold text-[16px] text-black">CM</span>
          </div>
          <div>
            <h3 className="font-bold text-[15px] text-black">PT. Creative Minds</h3>
            <p className="text-[13px] text-gray-700 mt-[2px]">Sleman, Yogyakarta, Indonesia</p>
          </div>
        </div>

        {/* Amount Box */}
        <div className="border border-gray-200 rounded-[16px] py-[32px] flex items-center justify-center shadow-sm">
           <span className="font-bold text-[20px] text-black">{formatRupiah(total)}</span>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[32px] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] px-[24px] pb-[32px] pt-[16px] z-50">
         <div className="w-[40px] h-[3px] bg-gray-800 rounded-full mx-auto mb-[24px]"></div>
         
         <div className="space-y-[16px] mb-[24px]">
           {/* Promo Card */}
           <div 
             className="border rounded-[16px] p-[16px] flex items-center justify-between cursor-pointer transition shadow-sm"
             style={{ borderColor: config.promoColor }}
           >
              <div className="flex items-center gap-[12px]">
                 <CheckCircle2 size={24} style={{ color: config.promoColor }} fill={config.promoColor} stroke="white" />
                 <span className="text-[13px] font-medium" style={{ color: config.promoColor }}>{config.promoText}</span>
              </div>
              <ChevronRight size={20} className="text-black" />
           </div>

           {/* Payment Method Selector */}
           <div className="border border-gray-200 rounded-[16px] p-[16px] flex items-center justify-between cursor-pointer shadow-sm">
              <div className="flex items-center gap-[12px]">
                 <img src={config.icon} alt={config.name} className="w-[36px] h-[36px] rounded-full object-cover shadow-sm" />
                 <span className="text-[14px] font-bold text-black">{config.name}</span>
              </div>
              <ChevronDown size={20} className="text-black" />
           </div>
         </div>

         {/* Pay Button */}
         <button 
           onClick={() => navigate('/payment-success', { state: statePayload })}
           className="w-full text-white font-bold py-[16px] px-[20px] rounded-full text-[16px] active:scale-95 transition shadow-lg flex items-center justify-between"
           style={{ backgroundColor: config.color }}
           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = config.hover}
           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = config.color}
         >
           <span>Bayar</span>
           <div className="flex items-center gap-[8px]">
             <span>{formatRupiah(total)}</span>
             <div className="bg-white/20 p-[4px] rounded-full">
               <ArrowRight />
             </div>
           </div>
         </button>
      </div>
    </div>
  )
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-white">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}
