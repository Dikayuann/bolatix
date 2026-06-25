import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Search, ShoppingCart, Bell, MapPin, Calendar, X } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import logo1 from '../assets/logo1.png'
import banner from '../assets/banner.png'
import banner2 from '../assets/banner2.png'
import bg1 from '../assets/bg1.png'
import { timnasMatches, briMatches, getMatchSeries } from '../data/matches'
import type { MatchData } from '../data/matches'

export default function HomePage() {

  const [activeTab, setActiveTab] = useState('Timnas')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Carousel State
  const [currentBanner, setCurrentBanner] = useState(0)
  const banners = [banner, banner2]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [banners.length])

  // ── SEARCH LOGIC ──
  const allMatches: MatchData[] = [...timnasMatches, ...briMatches]
  const query = searchQuery.trim().toLowerCase()

  const searchResults = query
    ? allMatches.filter((m) =>
        m.title.toLowerCase().includes(query) ||
        m.location.toLowerCase().includes(query) ||
        m.stadium.toLowerCase().includes(query) ||
        m.team1?.name.toLowerCase().includes(query) ||
        m.team2?.name.toLowerCase().includes(query) ||
        getMatchSeries(m).toLowerCase().includes(query)
      )
    : []

  const isSearching = query.length > 0

  const clearSearch = () => {
    setSearchQuery('')
    inputRef.current?.focus()
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif]">
      {/* Container */}
      <div className="w-full max-w-md mx-auto relative h-full min-h-screen bg-white pb-[90px] shadow-2xl">

        {/* ── HEADER ── */}
        <header className="sticky top-0 bg-white/95 backdrop-blur-sm px-[24px] pt-[16px] pb-[16px] flex items-center justify-between z-40 border-b border-gray-50/50">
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
              <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
            </Link>
          </div>
        </header>

        {/* ── SEARCH BAR ── */}
        <div className="px-[24px] pt-[24px] pb-[16px] bg-white relative z-30">
          <div className={`relative transition-all duration-200 ${isSearchFocused ? 'scale-[1.01]' : ''}`}>
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Cari Tiket atau Event Pertandingan"
              className="w-full h-[46px] pl-[16px] pr-[80px] rounded-full border-[1.5px] border-[#E61C38] text-[13px] font-medium outline-none placeholder:text-gray-400 focus:ring-4 focus:ring-red-50 transition-all bg-white shadow-sm"
            />
            <div className="absolute right-[8px] top-1/2 -translate-y-1/2 flex items-center gap-[2px]">
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="text-gray-400 p-[6px] hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={16} strokeWidth={2.5} />
                </button>
              )}
              <button className="text-[#E61C38] p-[6px] hover:bg-red-50 rounded-full transition-colors">
                <Search size={20} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>

        {/* ── SEARCH RESULTS ── */}
        {isSearching ? (
          <div className="px-[24px]">
            <div className="flex items-center justify-between mb-[16px]">
              <h2 className="font-black text-[15px] text-black tracking-tight">
                Hasil Pencarian
              </h2>
              <span className="text-[12px] text-gray-400 font-medium">
                {searchResults.length} ditemukan
              </span>
            </div>

            {searchResults.length > 0 ? (
              <div className="flex flex-col gap-[16px] pb-[30px]">
                {searchResults.map((match) => {
                  const isTimnas = match.type === 'timnas'
                  return isTimnas ? (
                    /* ── TIMNAS CARD ── */
                    <div key={match.id} className="rounded-[16px] shadow-sm border border-gray-100 flex relative min-h-[155px] w-full overflow-hidden hover:shadow-md transition-shadow" style={{ backgroundImage: `url(${bg1})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}>
                      <div className="w-[130px] relative h-full flex flex-col items-center justify-center shrink-0 z-10 py-[15px]">
                        {match.graphic ? (
                          <div className="w-[95px] h-[95px] rounded-[16px] bg-white relative shadow-sm border-[3.5px] border-white z-10 flex items-center justify-center">
                            <img src={match.graphic} alt={match.title} className="w-full h-full object-cover rounded-[12px]" />
                            <div className="absolute -bottom-[12px] bg-[#1661D6] px-[16px] py-[4px] min-w-[70px] rounded-[20px] shadow-sm border-[2px] border-white z-20 flex items-center justify-center">
                              <span className="text-white text-[9px] font-black tracking-wide text-center leading-none whitespace-nowrap pt-[2px]">{match.tag}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="w-[95px] h-[95px] rounded-[16px] bg-white relative shadow-sm border-[3.5px] border-white z-10 flex flex-col items-center justify-center gap-[4px] p-[8px]">
                            {match.team1?.logo ? (
                              <img src={match.team1.logo} alt={match.team1.name} className="w-[30px] h-[30px] object-contain" />
                            ) : (
                              <span className="text-[24px] leading-none">{match.team1?.code}</span>
                            )}
                            <span className="text-[10px] font-bold italic text-[#E61C38]">VS</span>
                            {match.team2?.logo ? (
                              <img src={match.team2.logo} alt={match.team2.name} className="w-[30px] h-[30px] object-contain" />
                            ) : (
                              <span className="text-[24px] leading-none">{match.team2?.code}</span>
                            )}
                            <div className="absolute -bottom-[12px] bg-[#1661D6] px-[16px] py-[4px] min-w-[70px] rounded-[20px] shadow-sm border-[2px] border-white z-20 flex items-center justify-center">
                              <span className="text-white text-[9px] font-black tracking-wide text-center leading-none whitespace-nowrap pt-[2px]">{match.tag}</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="w-[20px] h-full absolute left-[120px] z-0 pointer-events-none"></div>
                      <div className="flex-1 pl-[12px] pr-[16px] py-[12px] flex flex-col z-10 bg-transparent justify-center">
                        <div className="bg-[#E61C38] rounded-[20px] px-[10px] py-[4px] w-fit mb-[8px] shadow-sm flex items-center justify-center">
                          <span className="text-white text-[7.5px] font-black tracking-wide text-center leading-none pt-[2px]">{getMatchSeries(match)}</span>
                        </div>
                        <h3 className="font-black text-[13px] text-black leading-tight w-full pr-[5px] mb-[8px] tracking-tight">{match.title}</h3>
                        <div className="flex flex-col gap-[6px] mb-[16px]">
                          <div className="flex items-center gap-[8px]">
                            <div className="w-[14px] h-[14px] bg-black text-white flex items-center justify-center rounded-[3px]"><Calendar size={10} strokeWidth={3} /></div>
                            <span className="text-[11px] font-medium text-black">{match.date}</span>
                          </div>
                          <div className="flex items-start gap-[8px]">
                            <div className="w-[14px] flex justify-center mt-[1px]"><MapPin size={15} fill="black" stroke="white" strokeWidth={1} /></div>
                            <span className="text-[11px] font-medium text-black leading-snug">{match.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-[6px] mt-auto pb-[2px] justify-start pl-[2px] overflow-hidden">
                          <Link to="/match-detail" state={{ match }} className="h-[28px] flex items-center border-[1.5px] border-[#E61C38] bg-transparent text-black text-[9px] font-bold px-[12px] rounded-[20px] hover:bg-red-50 transition-colors whitespace-nowrap">SELENGKAPNYA</Link>
                          {match.graphic ? (
                            <Link to="/tribun-selection" state={{ match }} className="h-[28px] flex items-center bg-[#E61C38] text-white text-[9px] font-bold px-[12px] rounded-[20px] hover:bg-[#d90429] shadow-sm transition-colors whitespace-nowrap">PESAN</Link>
                          ) : (
                            <button disabled className="h-[28px] flex items-center bg-gray-300 text-gray-500 text-[9px] font-bold px-[12px] rounded-[20px] cursor-not-allowed whitespace-nowrap">PESAN</button>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* ── BRI CARD ── */
                    <div key={match.id} className="bg-white rounded-[20px] border-[2px] border-[#0E56A8] shadow-sm flex flex-col relative min-h-[190px] w-full overflow-hidden hover:shadow-md transition-shadow">
                      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '5px 5px' }}></div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden pointer-events-none opacity-[0.15] leading-[0.8] z-0 select-none">
                        <span className="text-[85px] font-black text-transparent italic tracking-tighter" style={{ WebkitTextStroke: '2px #0E56A8' }}>SUPER</span>
                        <span className="text-[85px] font-black text-transparent italic tracking-tighter ml-[20px]" style={{ WebkitTextStroke: '2px #0E56A8' }}>LEAGUE</span>
                      </div>
                      {match.isLagaBesar && (
                        <div className="absolute top-[-2px] left-[16px] bg-[#F89B00] px-[12px] py-[6px] rounded-b-[8px] z-20 shadow-sm border-x border-b border-[#F89B00]">
                          <span className="text-white text-[9px] font-black italic tracking-wide">🔥 LAGA BESAR!</span>
                        </div>
                      )}
                      <div className="absolute top-[10px] left-1/2 -translate-x-1/2 bg-white px-[14px] py-[4px] rounded-[20px] border border-[#e0e0e0] shadow-sm z-20 flex items-center gap-[6px]">
                        <div className="w-[10px] h-[10px] bg-[#0E56A8] rounded-[2px] flex items-center justify-center">
                          <div className="w-[4px] h-[4px] bg-white rounded-full"></div>
                        </div>
                        <span className="text-[7.5px] font-black tracking-wide text-black">{getMatchSeries(match)}</span>
                      </div>
                      <div className="flex flex-col w-full h-full px-[16px] pt-[45px] pb-[16px] z-10 relative">
                        <div className="flex justify-between items-start px-[4px]">
                          <div className="flex flex-col items-center gap-[8px] w-[70px]">
                            {match.team1?.logo ? (
                              <div className="w-[48px] h-[48px] flex items-center justify-center">
                                <img src={match.team1.logo} alt={match.team1.name} className="max-w-full max-h-full object-contain" />
                              </div>
                            ) : (
                              <div className={`w-[48px] h-[48px] rounded-full border-[2.5px] border-[#0E56A8]/20 shadow-sm flex items-center justify-center ${match.team1?.color}`}>
                                <span className="text-white font-black text-[13px]">{match.team1?.code}</span>
                              </div>
                            )}
                            <span className="text-[10px] font-bold text-black text-center leading-tight tracking-tight">{match.team1?.name}</span>
                          </div>
                          <div className="flex flex-col items-center flex-1 pt-[6px]">
                            <span className="text-[8.5px] text-[#555] font-semibold">{match.date}</span>
                            <span className="text-[26px] font-black text-black leading-none tracking-tighter my-[4px]">{match.time}</span>
                            <span className="text-[8px] text-[#888] font-medium">{match.matchday}</span>
                          </div>
                          <div className="flex flex-col items-center gap-[8px] w-[70px]">
                            {match.team2?.logo ? (
                              <div className="w-[48px] h-[48px] flex items-center justify-center">
                                <img src={match.team2.logo} alt={match.team2.name} className="max-w-full max-h-full object-contain" />
                              </div>
                            ) : (
                              <div className={`w-[48px] h-[48px] rounded-full border-[2.5px] border-[#0E56A8]/20 shadow-sm flex items-center justify-center ${match.team2?.color}`}>
                                <span className="text-white font-black text-[13px]">{match.team2?.code}</span>
                              </div>
                            )}
                            <span className="text-[10px] font-bold text-black text-center leading-tight tracking-tight">{match.team2?.name}</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-center mt-auto pt-[12px] gap-[10px]">
                          <div className="bg-white border border-[#e0e0e0] rounded-[20px] px-[16px] py-[4px] shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
                            <span className="text-[8px] font-bold text-black tracking-tight">{match.stadium}</span>
                          </div>
                          <div className="flex justify-center gap-[6px]">
                            <Link to="/match-detail" state={{ match }} className="bg-white border-[1.5px] border-[#0E56A8] rounded-[20px] px-[10px] py-[6px] shadow-sm hover:bg-gray-50 transition-colors whitespace-nowrap flex items-center justify-center">
                              <span className="text-[8px] font-bold text-black tracking-wide">SELENGKAPNYA</span>
                            </Link>
                            <Link to="/tribun-selection" state={{ match }} className="bg-white border-[1.5px] border-[#0E56A8] rounded-[20px] px-[16px] py-[6px] shadow-sm hover:bg-[#f0f5ff] transition-colors whitespace-nowrap flex items-center justify-center">
                              <span className="text-[8px] font-bold text-[#0E56A8] tracking-wide">PESAN</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              /* ── EMPTY STATE ── */
              <div className="flex flex-col items-center justify-center py-[60px] text-center">
                <div className="w-[72px] h-[72px] bg-red-50 rounded-full flex items-center justify-center mb-[20px]">
                  <Search size={32} className="text-[#E61C38] opacity-60" />
                </div>
                <p className="font-black text-[16px] text-black mb-[8px]">Tidak Ada Hasil</p>
                <p className="text-[13px] text-gray-400 font-medium leading-snug max-w-[220px]">
                  Pertandingan "<span className="text-[#E61C38] font-bold">{searchQuery}</span>" tidak ditemukan.
                  Coba kata kunci lain.
                </p>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* ── BANNER CAROUSEL ── */}
            <div className="px-[24px] mb-[24px]">
              <h2 className="font-black text-[15px] mb-[12px] text-black tracking-tight">Event Terdekat</h2>
              <div className="relative w-full rounded-[16px] overflow-hidden shadow-sm h-[145px] bg-gray-100 group">
                {banners.map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt="Banner"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === currentBanner ? 'opacity-100 relative' : 'opacity-0'}`}
                  />
                ))}
                <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 flex gap-[6px] z-10">
                  {banners.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-[4px] rounded-full transition-all duration-300 ${currentBanner === idx ? 'w-[16px] bg-white' : 'w-[4px] bg-white/50'}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* ── MAIN CONTENT ── */}
            <div className="px-[24px]">
              <h2 className="font-black text-[15px] mb-[16px] text-black tracking-tight">Kategori Laga</h2>

              {/* ── TABS ── */}
              <div className="flex gap-[12px] mb-[20px]">
                <button
                  onClick={() => setActiveTab('Timnas')}
                  className={`flex-1 py-[12px] rounded-[30px] font-bold text-[13px] border-[1.5px] transition-all shadow-sm ${
                    activeTab === 'Timnas'
                      ? 'bg-[#E61C38] text-white border-[#E61C38]'
                      : 'bg-white text-black border-gray-200 hover:border-gray-300'
                  }`}
                >
                  Timnas
                </button>
                <button
                  onClick={() => setActiveTab('BRI Super League')}
                  className={`flex-1 py-[12px] rounded-[30px] font-bold text-[13px] border-[1.5px] transition-all shadow-sm ${
                    activeTab === 'BRI Super League'
                      ? 'bg-[#E61C38] text-white border-[#E61C38]'
                      : 'bg-white text-black border-gray-200 hover:border-gray-300'
                  }`}
                >
                  BRI Super League
                </button>
              </div>

              {/* ── MATCH CARDS ── */}
              <div className="flex flex-col gap-[16px] pb-[30px]">
                {activeTab === 'Timnas' ? (
                  // ── TIMNAS CARDS ──
                  timnasMatches.map((match) => (
                    <div key={match.id} className="rounded-[16px] shadow-sm border border-gray-100 flex relative min-h-[155px] w-full overflow-hidden hover:shadow-md transition-shadow" style={{ backgroundImage: `url(${bg1})`, backgroundSize: '100% 100%', backgroundRepeat: 'no-repeat' }}>

                      {/* Left Graphics */}
                      <div className="w-[130px] relative h-full flex flex-col items-center justify-center shrink-0 z-10 py-[15px]">

                        {/* Match Graphic Square or Team VS Box */}
                        {match.graphic ? (
                          <div className="w-[95px] h-[95px] rounded-[16px] bg-white relative shadow-sm border-[3.5px] border-white z-10 flex items-center justify-center">
                            <img src={match.graphic} alt={match.title} className="w-full h-full object-cover rounded-[12px]" />
                            <div className="absolute -bottom-[12px] bg-[#1661D6] px-[16px] py-[4px] min-w-[70px] rounded-[20px] shadow-sm border-[2px] border-white z-20 flex items-center justify-center">
                              <span className="text-white text-[9px] font-black tracking-wide text-center leading-none whitespace-nowrap pt-[2px]">{match.tag}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="w-[95px] h-[95px] rounded-[16px] bg-white relative shadow-sm border-[3.5px] border-white z-10 flex flex-col items-center justify-center gap-[4px] p-[8px]">
                            {/* Team 1 Emoji/Logo */}
                            {match.team1?.logo ? (
                              <img src={match.team1.logo} alt={match.team1.name} className="w-[30px] h-[30px] object-contain" />
                            ) : (
                              <span className="text-[24px] leading-none">{match.team1?.code}</span>
                            )}

                            {/* VS */}
                            <span className="text-[10px] font-bold italic text-[#E61C38]">VS</span>

                            {/* Team 2 Emoji/Logo */}
                            {match.team2?.logo ? (
                              <img src={match.team2.logo} alt={match.team2.name} className="w-[30px] h-[30px] object-contain" />
                            ) : (
                              <span className="text-[24px] leading-none">{match.team2?.code}</span>
                            )}

                            <div className="absolute -bottom-[12px] bg-[#1661D6] px-[16px] py-[4px] min-w-[70px] rounded-[20px] shadow-sm border-[2px] border-white z-20 flex items-center justify-center">
                              <span className="text-white text-[9px] font-black tracking-wide text-center leading-none whitespace-nowrap pt-[2px]">{match.tag}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="w-[20px] h-full absolute left-[120px] z-0 pointer-events-none"></div>

                      {/* Right Content */}
                      <div className="flex-1 pl-[12px] pr-[16px] py-[12px] flex flex-col z-10 bg-transparent justify-center">
                        <div className="bg-[#E61C38] rounded-[20px] px-[10px] py-[4px] w-fit mb-[8px] shadow-sm flex items-center justify-center">
                          <span className="text-white text-[7.5px] font-black tracking-wide text-center leading-none pt-[2px]">{getMatchSeries(match)}</span>
                        </div>
                        <h3 className="font-black text-[13px] text-black leading-tight w-full pr-[5px] mb-[8px] tracking-tight">{match.title}</h3>

                        <div className="flex flex-col gap-[6px] mb-[16px]">
                          <div className="flex items-center gap-[8px]">
                            <div className="w-[14px] h-[14px] bg-black text-white flex items-center justify-center rounded-[3px]"><Calendar size={10} strokeWidth={3} /></div>
                            <span className="text-[11px] font-medium text-black">{match.date}</span>
                          </div>
                          <div className="flex items-start gap-[8px]">
                            <div className="w-[14px] flex justify-center mt-[1px]"><MapPin size={15} fill="black" stroke="white" strokeWidth={1} /></div>
                            <span className="text-[11px] font-medium text-black leading-snug">{match.location}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-[6px] mt-auto pb-[2px] justify-start pl-[2px] overflow-hidden">
                          <Link to="/match-detail" state={{ match }} className="h-[28px] flex items-center border-[1.5px] border-[#E61C38] bg-transparent text-black text-[9px] font-bold px-[12px] rounded-[20px] hover:bg-red-50 transition-colors whitespace-nowrap">SELENGKAPNYA</Link>
                          {match.graphic ? (
                            <Link to="/tribun-selection" state={{ match }} className="h-[28px] flex items-center bg-[#E61C38] text-white text-[9px] font-bold px-[12px] rounded-[20px] hover:bg-[#d90429] shadow-sm transition-colors whitespace-nowrap">PESAN</Link>
                          ) : (
                            <button disabled className="h-[28px] flex items-center bg-gray-300 text-gray-500 text-[9px] font-bold px-[12px] rounded-[20px] cursor-not-allowed whitespace-nowrap">PESAN</button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  // ── BRI SUPER LEAGUE CARDS ──
                  briMatches.map((match) => (
                    <div key={match.id} className="bg-white rounded-[20px] border-[2px] border-[#0E56A8] shadow-sm flex flex-col relative min-h-[190px] w-full overflow-hidden hover:shadow-md transition-shadow">
                      {/* Texture */}
                      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '5px 5px' }}></div>

                      {/* Huge Background Outline Text */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden pointer-events-none opacity-[0.15] leading-[0.8] z-0 select-none">
                        <span className="text-[85px] font-black text-transparent italic tracking-tighter" style={{ WebkitTextStroke: '2px #0E56A8' }}>SUPER</span>
                        <span className="text-[85px] font-black text-transparent italic tracking-tighter ml-[20px]" style={{ WebkitTextStroke: '2px #0E56A8' }}>LEAGUE</span>
                      </div>

                      {/* Laga Besar Badge */}
                      {match.isLagaBesar && (
                        <div className="absolute top-[-2px] left-[16px] bg-[#F89B00] px-[12px] py-[6px] rounded-b-[8px] z-20 shadow-sm border-x border-b border-[#F89B00]">
                          <span className="text-white text-[9px] font-black italic tracking-wide">🔥 LAGA BESAR!</span>
                        </div>
                      )}

                      {/* Center Top Pill */}
                      <div className="absolute top-[10px] left-1/2 -translate-x-1/2 bg-white px-[14px] py-[4px] rounded-[20px] border border-[#e0e0e0] shadow-sm z-20 flex items-center gap-[6px]">
                        <div className="w-[10px] h-[10px] bg-[#0E56A8] rounded-[2px] flex items-center justify-center">
                          <div className="w-[4px] h-[4px] bg-white rounded-full"></div>
                        </div>
                        <span className="text-[7.5px] font-black tracking-wide text-black">{getMatchSeries(match)}</span>
                      </div>

                      <div className="flex flex-col w-full h-full px-[16px] pt-[45px] pb-[16px] z-10 relative">
                        {/* Teams and Score */}
                        <div className="flex justify-between items-start px-[4px]">
                          {/* Team 1 */}
                          <div className="flex flex-col items-center gap-[8px] w-[70px]">
                            {match.team1?.logo ? (
                              <div className="w-[48px] h-[48px] flex items-center justify-center">
                                <img src={match.team1.logo} alt={match.team1.name} className="max-w-full max-h-full object-contain" />
                              </div>
                            ) : (
                              <div className={`w-[48px] h-[48px] rounded-full border-[2.5px] border-[#0E56A8]/20 shadow-sm flex items-center justify-center ${match.team1?.color}`}>
                                <span className="text-white font-black text-[13px]">{match.team1?.code}</span>
                              </div>
                            )}
                            <span className="text-[10px] font-bold text-black text-center leading-tight tracking-tight">{match.team1?.name}</span>
                          </div>

                          {/* Center Details */}
                          <div className="flex flex-col items-center flex-1 pt-[6px]">
                            <span className="text-[8.5px] text-[#555] font-semibold">{match.date}</span>
                            <span className="text-[26px] font-black text-black leading-none tracking-tighter my-[4px]">{match.time}</span>
                            <span className="text-[8px] text-[#888] font-medium">{match.matchday}</span>
                          </div>

                          {/* Team 2 */}
                          <div className="flex flex-col items-center gap-[8px] w-[70px]">
                            {match.team2?.logo ? (
                              <div className="w-[48px] h-[48px] flex items-center justify-center">
                                <img src={match.team2.logo} alt={match.team2.name} className="max-w-full max-h-full object-contain" />
                              </div>
                            ) : (
                              <div className={`w-[48px] h-[48px] rounded-full border-[2.5px] border-[#0E56A8]/20 shadow-sm flex items-center justify-center ${match.team2?.color}`}>
                                <span className="text-white font-black text-[13px]">{match.team2?.code}</span>
                              </div>
                            )}
                            <span className="text-[10px] font-bold text-black text-center leading-tight tracking-tight">{match.team2?.name}</span>
                          </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="flex flex-col items-center mt-auto pt-[12px] gap-[10px]">
                          {/* Stadium Pill */}
                          <div className="bg-white border border-[#e0e0e0] rounded-[20px] px-[16px] py-[4px] shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
                            <span className="text-[8px] font-bold text-black tracking-tight">{match.stadium}</span>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex justify-center gap-[6px]">
                            <Link to="/match-detail" state={{ match }} className="bg-white border-[1.5px] border-[#0E56A8] rounded-[20px] px-[10px] py-[6px] shadow-sm hover:bg-gray-50 transition-colors whitespace-nowrap flex items-center justify-center">
                              <span className="text-[8px] font-bold text-black tracking-wide">SELENGKAPNYA</span>
                            </Link>
                            <Link to="/tribun-selection" state={{ match }} className="bg-white border-[1.5px] border-[#0E56A8] rounded-[20px] px-[16px] py-[6px] shadow-sm hover:bg-[#f0f5ff] transition-colors whitespace-nowrap flex items-center justify-center">
                              <span className="text-[8px] font-bold text-[#0E56A8] tracking-wide">PESAN</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          </>
        )}

        <BottomNav />
      </div>
    </div>
  )
}
