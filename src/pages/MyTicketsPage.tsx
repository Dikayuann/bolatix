import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Bell, Ticket, ChevronRight, Clock, MapPin } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import logo1 from '../assets/logo1.png'
import { timnasMatches } from '../data/matches'

const tickets = [
  { id: 1, match: timnasMatches[0], status: 'Aktif', seat: 'Tribun Utara - K12', ticketCode: 'BLT-2026-001' },
  { id: 2, match: timnasMatches[2], status: 'Aktif', seat: 'VIP Zone - A3', ticketCode: 'BLT-2026-002' },
]

export default function MyTicketsPage() {
  const [activeTab, setActiveTab] = useState('aktif')

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif]">
      <div className="w-full max-w-md mx-auto relative h-full min-h-screen bg-[#F8FAFC] pb-[90px] shadow-2xl">

        {/* ── HEADER ── */}
        <header className="sticky top-0 bg-white/95 backdrop-blur-sm px-[24px] pt-[16px] pb-[16px] flex items-center justify-between z-40 border-b border-gray-100">
          <img src={logo1} alt="Bolatix" className="h-[28px] object-contain" />
          <div className="flex items-center gap-[16px]">
            <Link to="/cart" className="text-black hover:text-gray-700 transition">
              <ShoppingCart size={22} strokeWidth={2.2} />
            </Link>
            <Link to="/notifications" className="text-black hover:text-gray-700 transition relative">
              <Bell size={22} strokeWidth={2.2} />
              <div className="absolute top-0 right-0 w-[8px] h-[8px] bg-[#d90429] rounded-full border-[1.5px] border-white" />
            </Link>
            <Link to="/profile" className="w-[28px] h-[28px] bg-gray-200 rounded-full overflow-hidden flex items-center justify-center shadow-sm hover:ring-2 hover:ring-[#EF3E42] transition-all">
              <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
            </Link>
          </div>
        </header>

        {/* ── PAGE TITLE ── */}
        <div className="px-[24px] pt-[20px] pb-[16px] bg-white border-b border-gray-100">
          <h1 className="font-black text-[18px] text-gray-900">Tiket Saya</h1>
          <p className="text-[12px] text-gray-400 mt-[2px]">Kelola semua tiket pertandingan Anda</p>
        </div>

        {/* ── TABS ── */}
        <div className="bg-white px-[24px] flex gap-[24px] border-b border-gray-100">
          {['Aktif', 'Riwayat'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`pb-[12px] pt-[14px] text-[13px] font-bold transition-colors relative whitespace-nowrap ${
                activeTab === tab.toLowerCase() ? 'text-[#EF3E42]' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab}
              {activeTab === tab.toLowerCase() && (
                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#EF3E42] rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* ── CONTENT ── */}
        <div className="px-[24px] pt-[20px] flex flex-col gap-[14px]">
          {activeTab === 'aktif' ? (
            tickets.map((ticket) => (
              <Link
                key={ticket.id}
                to="/ticket-detail"
                state={{ match: ticket.match }}
                className="block bg-white rounded-[20px] border border-gray-100 shadow-sm hover:shadow-md hover:border-[#EF3E42]/30 transition-all duration-200 overflow-hidden"
              >
                <div className="p-[16px]">
                  {/* Status badge */}
                  <div className="flex items-center justify-between mb-[12px]">
                    <span className="bg-green-50 text-green-600 text-[10px] font-bold px-[10px] py-[4px] rounded-full border border-green-100">
                      ✓ {ticket.status}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">{ticket.ticketCode}</span>
                  </div>

                  {/* Match info row */}
                  <div className="flex items-center gap-[14px]">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0 w-[56px] h-[56px] rounded-[12px] overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
                      <img
                        src={ticket.match.graphic || ticket.match.team1?.logo}
                        alt={ticket.match.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-[13px] text-gray-900 leading-tight line-clamp-2 mb-[6px]">
                        {ticket.match.title}
                      </p>
                      <div className="flex flex-col gap-[3px]">
                        <div className="flex items-center gap-[5px]">
                          <Clock size={10} className="text-gray-400 flex-shrink-0" />
                          <span className="text-[11px] text-gray-500">{ticket.match.date} · {ticket.match.time}</span>
                        </div>
                        <div className="flex items-center gap-[5px]">
                          <MapPin size={10} className="text-gray-400 flex-shrink-0" />
                          <span className="text-[11px] text-gray-500 truncate">{ticket.match.location}</span>
                        </div>
                      </div>
                    </div>

                    <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
                  </div>

                  {/* Seat Info */}
                  <div className="mt-[12px] pt-[12px] border-t border-dashed border-gray-100 flex items-center gap-[6px]">
                    <Ticket size={12} className="text-[#EF3E42]" />
                    <span className="text-[11px] font-bold text-gray-600">{ticket.seat}</span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-[60px] gap-[12px]">
              <div className="w-[64px] h-[64px] rounded-full bg-gray-100 flex items-center justify-center">
                <Ticket size={28} className="text-gray-300" />
              </div>
              <p className="text-[14px] font-bold text-gray-400">Belum ada riwayat tiket</p>
              <p className="text-[12px] text-gray-300 text-center">Tiket yang sudah digunakan akan muncul di sini</p>
            </div>
          )}
        </div>

      </div>
      <BottomNav />
    </div>
  )
}
