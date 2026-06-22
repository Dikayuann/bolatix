import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import qrticket from '../assets/qrticket.png'
import ceklist from '../assets/ceklist.png'
import bannerImg from '../assets/banner2.png'
import type { MatchData } from '../data/matches'

// Map country code/name to emoji flag
const getFlag = (title: string) => {
  const t = title.toUpperCase()
  if (t.includes('INDONESIA')) return '🇮🇩'
  if (t.includes('MOZAMBIK') || t.includes('MOZAMBIQUE') || t.includes('MOZ')) return '🇲🇿'
  if (t.includes('VIETNAM') || t.includes('VIET')) return '🇻🇳'
  if (t.includes('MALAYSIA') || t.includes('MAS')) return '🇲🇾'
  if (t.includes('THAILAND') || t.includes('THA')) return '🇹🇭'
  if (t.includes('OMAN') || t.includes('OMA')) return '🇴🇲'
  return '🏳️'
}

export default function TicketDetailPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = location.state?.match as MatchData | undefined

  if (!match) {
    return (
      <div className="flex flex-col min-h-screen bg-white items-center justify-center p-[24px]">
        <p className="mb-4">Tiket tidak ditemukan.</p>
        <button onClick={() => navigate('/my-tickets')} className="bg-[#EF3E42] text-white px-4 py-2 rounded-full">Kembali</button>
      </div>
    )
  }

  let matchBanner = match.graphic || bannerImg
  if (match.type === 'club') {
    matchBanner = match.team1?.logo || bannerImg
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-[40px]">
      
      {/* ── HEADER ── */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 font-bold text-[18px] text-black text-center pr-[40px]">
          Tiket Saya
        </h1>
      </header>

      <div className="px-[24px] pt-[24px] flex-1">
        
        {/* QR Code */}
        <div className="flex justify-center mb-[32px]">
          <img src={qrticket} alt="QR Code Ticket" className="w-[240px] h-auto object-contain" />
        </div>

        {/* Ticket Summary Card */}
        <div className="border border-gray-200 rounded-[12px] p-[16px] flex items-center gap-[16px] mb-[32px] shadow-sm">
          <div className="w-[60px] h-[60px] rounded-[8px] bg-gray-50 flex items-center justify-center flex-shrink-0">
             <img src={matchBanner} alt="Match" className={match.type === 'club' ? "w-[40px] h-[40px] object-contain" : "w-full h-full object-cover rounded-[8px]"} />
          </div>
          <div>
            <h3 className="font-bold text-[14px] text-black leading-snug">
              {match.title}
            </h3>
            <p className="text-[13px] font-bold text-black mt-[4px]">1x Tribun Utara - Zona 1</p>
          </div>
        </div>

        {/* Flags & Match */}
        {match.type === 'club' ? (
           <div className="flex justify-center items-center gap-[32px] mb-[16px]">
             <div className="flex flex-col items-center">
               <div className="w-[60px] h-[60px] mb-[8px]">
                 <img src={match.team1?.logo} alt={match.team1?.name} className="w-full h-full object-contain" />
               </div>
               <span className="text-[13px] text-black font-bold">{match.team1?.name}</span>
             </div>
             
             <span className="text-[16px] font-black text-black pb-[24px] italic text-[#0E56A8]">VS</span>
             
             <div className="flex flex-col items-center">
               <div className="w-[60px] h-[60px] mb-[8px]">
                 <img src={match.team2?.logo} alt={match.team2?.name} className="w-full h-full object-contain" />
               </div>
               <span className="text-[13px] text-black font-bold">{match.team2?.name}</span>
             </div>
           </div>
        ) : (
           // Timnas match — use emoji flags dynamically from match title
           (() => {
             const parts = match.title.split(' VS ')
             const team1Name = parts[0]?.trim() || 'Indonesia'
             const team2Name = parts[1]?.trim() || ''
             return (
               <div className="flex justify-center items-center gap-[32px] mb-[16px]">
                 <div className="flex flex-col items-center">
                   <div className="w-[64px] h-[64px] rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-[38px] shadow-inner mb-[8px]">
                     {getFlag(team1Name)}
                   </div>
                   <span className="text-[13px] text-black font-bold">{team1Name}</span>
                 </div>
                 <span className="text-[18px] font-black text-[#EF3E42] pb-[28px] italic">VS</span>
                 <div className="flex flex-col items-center">
                   <div className="w-[64px] h-[64px] rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-[38px] shadow-inner mb-[8px]">
                     {getFlag(team2Name)}
                   </div>
                   <span className="text-[13px] text-black font-bold">{team2Name}</span>
                 </div>
               </div>
             )
           })()
        )}
        
        <div className="text-center mb-[24px]">
           <p className="text-[14px] text-black">Match {match.time} WIB | {match.title}</p>
        </div>

        <hr className="border-t border-black mb-[24px]" />

        {/* Date & Location */}
        <div className="mb-[20px]">
          <h4 className="font-bold text-[16px] text-black mb-[4px]">Tanggal</h4>
          <p className="text-[14px] text-black">{match.date}</p>
        </div>
        <div className="mb-[32px]">
          <h4 className="font-bold text-[16px] text-black mb-[4px]">Stadion</h4>
          <p className="text-[14px] text-black">{match.stadium}</p>
        </div>

        {/* Detail Pemesanan Card */}
        <div className="bg-[#F2F2F2] rounded-[16px] p-[20px]">
          <h4 className="font-bold text-[14px] text-black mb-[16px]">Detail Pemesanan</h4>
          <div className="space-y-[12px]">
            <div className="flex justify-between items-center">
              <span className="text-[13px] font-bold text-black">Nama Pemesan</span>
              <span className="text-[13px] text-black">Dika</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[13px] font-bold text-black">Kode Transaksi</span>
              <span className="text-[13px] text-black">DIKAXYAAGD623</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[13px] font-bold text-black">Jenis Tiket</span>
              <span className="text-[13px] text-black">Reguler</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[13px] font-bold text-black">Jumlah Tiket</span>
              <span className="text-[13px] text-black">1</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[13px] font-bold text-black">Kursi</span>
              <span className="text-[13px] text-black">Tribun Utara - Zona 1</span>
            </div>
            
            <div className="pt-[16px] mt-[8px]">
               <h4 className="font-bold text-[14px] text-black mb-[12px]">Status Tiket</h4>
               <div className="flex justify-between items-center">
                 <span className="text-[13px] font-bold text-black">Tiket Aktif</span>
                 <img src={ceklist} alt="Aktif" className="w-[24px] h-[24px]" />
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
