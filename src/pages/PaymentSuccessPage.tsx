import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'

export default function PaymentSuccessPage() {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    // Auto redirect to transaction details after 2 seconds
    const timer = setTimeout(() => {
      navigate('/transaction-detail', { state: location.state || {} })
    }, 2000)
    return () => clearTimeout(timer)
  }, [navigate, location])

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] items-center justify-center">
      <div className="relative mb-[32px]">
         {/* Green Circle */}
         <div className="w-[140px] h-[140px] bg-[#53B984] rounded-full flex items-center justify-center shadow-lg relative z-10">
            <Check size={64} className="text-white" strokeWidth={4} />
         </div>

         {/* Stars (Using pure CSS for shapes) */}
         <div className="absolute -top-[10px] -right-[10px] text-[#FFC107] text-[36px] font-black z-0 rotate-12">✦</div>
         <div className="absolute top-[30px] -right-[30px] text-[#FFC107] text-[24px] font-black z-0 rotate-45">✦</div>
         <div className="absolute -bottom-[10px] -left-[20px] text-[#FFC107] text-[32px] font-black z-0 -rotate-12">✦</div>
         <div className="absolute bottom-[20px] left-[5px] text-[#FFC107] text-[20px] font-black z-0 rotate-12">✦</div>
      </div>
      
      <h1 className="font-bold text-[24px] text-black">
        Pembayaran Berhasil!
      </h1>
    </div>
  )
}
