import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Minus, Plus } from 'lucide-react'
import heroStadium from '../assets/hero_stadium.png'
import { ZONES } from '../components/Stadium3D'

export default function SeatSelectionPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const zoneId = location.state?.zoneId || 'vip_barat'
  
  const [ticketCount, setTicketCount] = useState(1)

  // Normally we would use zoneId to show which zone they selected,
  // but the mockup for "Jumlah Kursi" just shows the general info and the ticket count.
  // We will pass the ticketCount to the next page.
  
  const handlePesan = () => {
    navigate('/payment-selection', { state: { zoneId, ticketCount } })
  }

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      {/* Header */}
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition"
        >
          <ArrowLeft size={18} className="text-gray-800" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[16px] text-gray-900 pr-9">Jumlah Kursi</h1>
      </header>

      {/* Hero Banner Area */}
      <div className="px-5 mt-2">
        <div className="relative w-full h-[150px] rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <img src={heroStadium} alt="Match Banner" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          
          <div className="absolute bottom-3 left-4 flex flex-col gap-1">
             <div className="flex items-center gap-2">
               <span className="text-[20px]">🇮🇩</span>
               <span className="text-white text-[12px] font-black tracking-wide">INDONESIA</span>
             </div>
             <div className="flex items-center gap-2">
               <span className="text-[20px]">🇲🇿</span>
               <span className="text-white text-[12px] font-black tracking-wide">MOZAMBIQUE</span>
             </div>
          </div>
        </div>
      </div>

      {/* Info Section matching the design */}
      <div className="px-5 mt-5">
        <h2 className="text-[18px] font-black text-gray-900 leading-snug">
          FIFA Matchday : Indonesia vs Mozambik
        </h2>
        <p className="text-[13px] text-gray-600 mt-2 font-medium">Match 20:00 WIB | Indonesia vs Mozambik</p>
        
        <hr className="my-5 border-gray-900" />
        
        <div className="space-y-5">
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">Tanggal</h3>
            <p className="text-[13px] text-gray-800 mt-1">09 Juni 2026</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">Stadion</h3>
            <p className="text-[13px] text-gray-800 mt-1">Stadion Gelora Bung Karno, Jakarta Indonesia</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900 mb-2.5">Genre</h3>
            <div className="flex gap-2.5">
              <span className="text-[11px] border border-gray-200 text-gray-800 rounded-full px-4 py-1.5 font-medium">Football</span>
              <span className="text-[11px] border border-gray-200 text-gray-800 rounded-full px-4 py-1.5 font-medium">Senior</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900 mb-4">Jumlah tiket dipesan</h3>
            <div className="flex items-center gap-5">
              <button 
                onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
                className="w-9 h-9 rounded-full border border-[#EF3E42] flex items-center justify-center text-[#EF3E42] hover:bg-red-50 transition active:scale-95"
              >
                <Minus size={18} strokeWidth={2.5} />
              </button>
              <span className="text-[16px] font-bold w-6 text-center text-gray-900">{ticketCount}</span>
              <button 
                onClick={() => setTicketCount(Math.max(1, ticketCount + 1))}
                className="w-9 h-9 rounded-full border border-[#EF3E42] flex items-center justify-center text-[#EF3E42] hover:bg-red-50 transition active:scale-95"
              >
                <Plus size={18} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white px-5 py-5">
        <button
          onClick={handlePesan}
          className="w-full py-4 rounded-full font-bold text-[16px] transition-all flex items-center justify-center bg-[#EF3E42] text-white hover:bg-red-600 active:scale-[0.98]"
        >
          Pesan
        </button>
      </div>
    </div>
  )
}
