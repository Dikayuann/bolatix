import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Minus, Plus } from 'lucide-react'
import type { MatchData } from '../data/matches'
import bannerImg from '../assets/banner2.png'

export default function SeatSelectionPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = location.state?.match as MatchData | undefined
  const zoneId = location.state?.zoneId || 'tribun_utara'
  
  const [ticketCount, setTicketCount] = useState(1)

  const handlePesan = () => {
    navigate('/cart', { state: { match, zoneId, ticketCount } })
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
    // A placeholder visual for clubs since we don't have wide banners
    matchBanner = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="150" fill="%230E56A8"><rect width="400" height="150"/></svg>'
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-[220px]">
      {/* Header */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">Jumlah Kursi</h1>
      </header>

      {/* Hero Banner Area */}
      <div className="px-[24px] mt-[8px]">
        <div className="relative w-full rounded-[16px] overflow-hidden shadow-sm border border-gray-100 bg-gray-50 flex items-center justify-center min-h-[120px]">
          {match.type === 'club' ? (
             <div className="w-full h-[140px] bg-gradient-to-r from-[#0E56A8] to-[#1a6bbf] flex items-center justify-center gap-[24px]">
                <img src={match.team1?.logo} alt={match.team1?.name} className="w-[60px] h-[60px] object-contain drop-shadow-md" />
                <span className="font-black text-[24px] text-white italic">VS</span>
                <img src={match.team2?.logo} alt={match.team2?.name} className="w-[60px] h-[60px] object-contain drop-shadow-md" />
             </div>
          ) : (
             <img src={matchBanner} alt={match.title} className="w-full h-auto object-cover" />
          )}
        </div>
      </div>

      {/* Info Section matching the design */}
      <div className="px-[24px] mt-5">
        <h2 className="text-[18px] font-black text-gray-900 leading-snug">
          {match.title}
        </h2>
        <p className="text-[13px] text-gray-600 mt-2 font-medium">Match {match.time} WIB | {match.title}</p>
        
        <hr className="my-5 border-gray-900" />
        
        <div className="space-y-5">
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">Tanggal</h3>
            <p className="text-[13px] text-gray-800 mt-1">{match.date}</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">Stadion</h3>
            <p className="text-[13px] text-gray-800 mt-1">{match.stadium}</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900 mb-2.5">Genre</h3>
            <div className="flex gap-2.5">
              <span className="text-[11px] border border-gray-200 text-gray-800 rounded-full px-4 py-1.5 font-medium">Football</span>
              <span className="text-[11px] border border-gray-200 text-gray-800 rounded-full px-4 py-1.5 font-medium">{match.tag || 'Senior'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Section */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white px-[24px] pt-[16px] pb-[20px] border-t border-gray-100 shadow-[0_-8px_20px_rgba(0,0,0,0.04)] z-50">
        <h3 className="text-[15px] font-bold text-black mb-[12px]">Jumlah tiket dipesan</h3>
        <div className="flex items-center gap-[20px] mb-[16px]">
          <button 
            onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}
            className="w-[36px] h-[36px] rounded-full border border-[#EF3E42] flex items-center justify-center text-[#EF3E42] hover:bg-red-50 transition active:scale-95"
          >
            <Minus size={18} strokeWidth={2.5} />
          </button>
          <span className="text-[16px] font-bold w-[24px] text-center text-gray-900">{ticketCount}</span>
          <button 
            onClick={() => setTicketCount(Math.max(1, ticketCount + 1))}
            className="w-[36px] h-[36px] rounded-full border border-[#EF3E42] flex items-center justify-center text-[#EF3E42] hover:bg-red-50 transition active:scale-95"
          >
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>

        <button
          onClick={handlePesan}
          className="w-full py-[16px] rounded-[24px] font-bold text-[16px] transition-all flex items-center justify-center bg-[#EF3E42] text-white hover:bg-red-600 shadow-lg active:scale-[0.98]"
        >
          Pesan
        </button>
      </div>
    </div>
  )
}
