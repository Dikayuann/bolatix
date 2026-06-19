import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ShoppingCart, Bell, MapPin, Calendar, User } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import logo1 from '../assets/logo1.png'

const matches = [
  {
    id: 1,
    series: 'GARUDA CHAMPIONSHIP SERIES',
    title: 'INDONESIA VS MOZAMBIK',
    date: '09-06-2026',
    location: 'Gelora Bung Karno - Jakarta',
    tag: 'SENIOR',
    imageBg: 'bg-yellow-400',
  },
  {
    id: 2,
    series: 'ASEAN U19 BOYS\' CHAMPIONSHIP 2026',
    title: 'INDONESIA U19 VS VIETNAM U19',
    date: '07-06-2026',
    location: 'Stadion Utama Sumatera Utara',
    tag: 'U19 MEN',
    imageBg: 'bg-yellow-500',
  },
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('Timnas')

  return (
    <div className="flex flex-col min-h-screen bg-white pb-20">
      {/* ── HEADER ── */}
      <header className="flex items-center justify-between px-4 pt-12 pb-4 bg-white sticky top-0 z-40">
        <img src={logo1} alt="Bolatix" className="h-8 object-contain" />
        <div className="flex items-center gap-4">
          <button className="text-gray-700 hover:text-gray-900 transition">
            <ShoppingCart size={22} />
          </button>
          <Link to="/notifications" className="text-gray-700 hover:text-gray-900 transition relative">
            <Bell size={22} />
            <div className="absolute top-0 right-0 w-2 h-2 bg-[#EF3E42] rounded-full border border-white" />
          </Link>
          <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden flex items-center justify-center">
            {/* Avatar placeholder */}
            <User size={18} className="text-gray-500" />
          </div>
        </div>
      </header>

      <div className="px-4 space-y-6">
        {/* ── SEARCH ── */}
        <div className="relative">
          <input
            type="text"
            placeholder="Cari Tiket atau Event Pertandingan"
            className="w-full py-2.5 pl-4 pr-10 text-sm border-2 border-[#EF3E42] rounded-full focus:outline-none placeholder-gray-400"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#EF3E42]">
            <Search size={18} />
          </button>
        </div>

        {/* ── EVENT TERDEKAT ── */}
        <div>
          <h2 className="font-bold text-gray-900 mb-3">Event Terdekat</h2>
          <div className="bg-[#2D5A9C] rounded-xl overflow-hidden shadow-md h-32 relative flex flex-col items-center justify-center p-4">
            {/* Red badge */}
            <div className="absolute top-0 w-full bg-[#EF3E42] py-1 text-center">
              <span className="text-white font-black italic text-lg tracking-wider">BELI TIKET</span>
            </div>
            
            <div className="mt-6 text-center">
              <h3 className="text-white font-black text-2xl tracking-wide drop-shadow-md">
                MANDIRI CUP 2025
              </h3>
            </div>
            
            {/* Flags Placeholder */}
            <div className="absolute bottom-2 flex gap-4 w-full justify-center px-4">
               <div className="flex gap-1">
                 {['🟡','🔴','🔵','⚪'].map((f,i) => <span key={i} className="text-[10px]">{f}</span>)}
               </div>
               <div className="flex gap-1">
                 {['🔵','🔴','⭐','🌙'].map((f,i) => <span key={i} className="text-[10px]">{f}</span>)}
               </div>
            </div>
          </div>
        </div>

        {/* ── KATEGORI LAGA ── */}
        <div>
          <h2 className="font-bold text-gray-900 mb-3">Kategori Laga</h2>
          <div className="flex gap-3">
            {['Timnas', 'BRI Super League'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === tab
                    ? 'bg-[#EF3E42] text-white border-2 border-[#EF3E42] shadow-sm'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#EF3E42]/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ── MATCH CARDS ── */}
        <div className="space-y-4">
          {matches.map((match) => (
            <div key={match.id} className="bg-white rounded-2xl border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.06)] overflow-hidden flex min-h-[140px] relative">
              {/* Left yellow background graphic */}
              <div className={`w-32 ${match.imageBg} relative overflow-hidden flex flex-col items-center justify-center p-3 rounded-tr-3xl rounded-br-3xl`}>
                <div className="bg-white/90 backdrop-blur-sm p-2 rounded-lg mb-4 mt-2">
                   <div className="font-black text-[10px] text-center whitespace-nowrap px-1">IND VS MOZ</div>
                </div>
                <div className="bg-[#1877F2] text-white text-[9px] font-bold px-4 py-1 rounded-full absolute bottom-4">
                  {match.tag}
                </div>
              </div>

              {/* Right content */}
              <div className="flex-1 p-3.5 pl-4 flex flex-col">
                <span className="text-[9px] font-bold text-[#EF3E42] bg-red-50 px-2 py-0.5 rounded-md inline-block w-fit mb-1.5 uppercase">
                  {match.series}
                </span>
                <h3 className="font-black text-[13px] text-gray-900 mb-2 leading-tight pr-2">
                  {match.title}
                </h3>
                
                <div className="space-y-1 mb-auto">
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-600 font-medium">
                    <Calendar size={12} className="text-gray-400" />
                    <span>{match.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-600 font-medium">
                    <MapPin size={12} className="text-gray-400" />
                    <span className="truncate max-w-[140px]">{match.location}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-3">
                  <Link to="/match-detail" className="flex-1 py-1.5 text-[10px] font-bold text-[#EF3E42] border border-[#EF3E42] rounded-full hover:bg-red-50 transition text-center">
                    SELENGKAPNYA
                  </Link>
                  <Link to="/payment-selection" className="flex-1 py-1.5 text-[10px] font-bold text-white bg-[#EF3E42] rounded-full hover:bg-[#d63437] transition text-center shadow-sm">
                    PESAN
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
