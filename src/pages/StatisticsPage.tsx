import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Flame, ShoppingCart, Bell, TrendingUp } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import logo1 from '../assets/logo1.png'
import { timnasMatches, briMatches } from '../data/matches'
import { competitions } from '../data/competitions'
import { getCompetitionStats } from '../data/competitionStats'


// Format date from "09-06-2026" to "09 Jun 2026"
const MONTHS = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des']
const formatDate = (d: string) => {
  const [day, month, year] = d.split('-')
  return `${day} ${MONTHS[parseInt(month) - 1]} ${year}`
}

// Get emoji flag from team name
const getFlag = (name: string) => {
  const n = name.toUpperCase()
  if (n.includes('INDONESIA')) return '🇮🇩'
  if (n.includes('MOZAMBIK') || n.includes('MOZAMBIQUE') || n.includes('MOZ')) return '🇲🇿'
  if (n.includes('VIETNAM') || n.includes('VIET')) return '🇻🇳'
  if (n.includes('MALAYSIA') || n.includes('MAS')) return '🇲🇾'
  if (n.includes('THAILAND') || n.includes('THA')) return '🇹🇭'
  if (n.includes('OMAN') || n.includes('OMA')) return '🇴🇲'
  return '🏳️'
}

export default function StatisticsPage() {
  const [activeTab, setActiveTab] = useState('jadwal')
  const [selectedCompetition, setSelectedCompetition] = useState('garuda-championship')

  // Get all unique competitions from matches
  const allMatches = [...timnasMatches, ...briMatches]
  const uniqueCompetitions = competitions.filter(comp =>
    allMatches.some(match => match.competitionId === comp.id)
  )

  // Get matches for selected competition
  const competitionMatches = allMatches.filter(match => match.competitionId === selectedCompetition)

  // Get stats for selected competition
  const stats = getCompetitionStats(selectedCompetition)
  const standings = stats?.standings || []
  const results = stats?.results || []
  const topScorers = stats?.topScorers || []
  const h2hStats = stats?.h2hStats || []

  // Group standings by group if applicable
  const groupedStandings = stats?.groupBy === 'group'
    ? Array.from(new Set(standings.map(s => s.group)))
    : []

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
          <div className="mb-[16px]">
            <h1 className="font-black text-[18px] text-gray-900">Pertandingan</h1>
            <p className="text-[12px] text-gray-400 mt-[2px]">Info liga & kompetisi</p>
          </div>

          {/* ── COMPETITION SELECTOR ── */}
          <div className="flex gap-[8px] overflow-x-auto no-scrollbar pb-[8px]">
            {uniqueCompetitions.map(comp => (
              <button
                key={comp.id}
                onClick={() => setSelectedCompetition(comp.id)}
                className={`px-[12px] py-[6px] rounded-full text-[11px] font-bold whitespace-nowrap transition-colors ${
                  selectedCompetition === comp.id
                    ? 'bg-[#EF3E42] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {comp.name}
              </button>
            ))}
          </div>
        </div>

        {/* ── TABS ── */}
        <div className="bg-white px-[24px] flex gap-[20px] border-b border-gray-100 overflow-x-auto no-scrollbar">
          {['Jadwal', 'Hasil', 'Klasemen', 'Head to Head', 'Top Skor'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`pb-[12px] pt-[14px] text-[12px] font-bold transition-colors relative whitespace-nowrap ${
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
        <div className="p-[16px] flex flex-col gap-[14px]">

          {/* TAB: JADWAL - data dari matches.ts */}
          {activeTab === 'jadwal' && (
            <div className="flex flex-col gap-[10px]">
              {competitionMatches.length > 0 ? (
              competitionMatches.map((match) => {
                const parts = match.title.split(' VS ')
                const team1 = parts[0]?.trim() || ''
                const team2 = parts[1]?.trim() || ''
                return (
                  <div key={match.id} className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-[16px]">
                    <div className="flex items-center justify-between mb-[12px]">
                      <span className="text-[10px] font-bold text-gray-400">{formatDate(match.date)} · {match.time} WIB</span>
                      <span className="text-[9px] font-bold text-blue-500 bg-blue-50 px-[8px] py-[3px] rounded-full border border-blue-100">Mendatang</span>
                    </div>
                    <div className="flex items-center justify-between mb-[12px]">
                      <div className="flex flex-col items-center gap-[4px] w-[70px]">
                        {match.type === 'club' && match.team1?.logo ? (
                          <img src={match.team1.logo} alt={match.team1?.name} className="w-[28px] h-[28px] object-contain" />
                        ) : (
                          <span className="text-[28px]">{match.type === 'club' ? '🏟️' : getFlag(team1)}</span>
                        )}
                        <span className="text-[9px] font-bold text-gray-900 text-center leading-tight">{match.team1?.name || team1}</span>
                      </div>
                      <div className="flex flex-col items-center gap-[4px] flex-1 px-[8px]">
                        <span className="text-[11px] font-bold text-gray-400">VS</span>
                        <span className="text-[8px] text-gray-400 font-medium text-center leading-tight">{match.location}</span>
                        {match.group && <span className="text-[7px] text-gray-300 font-medium">{match.group}</span>}
                      </div>
                      <div className="flex flex-col items-center gap-[4px] w-[70px]">
                        {match.type === 'club' && match.team2?.logo ? (
                          <img src={match.team2.logo} alt={match.team2?.name} className="w-[28px] h-[28px] object-contain" />
                        ) : (
                          <span className="text-[28px]">{match.type === 'club' ? '🏟️' : getFlag(team2)}</span>
                        )}
                        <span className="text-[9px] font-bold text-gray-900 text-center leading-tight">{match.team2?.name || team2}</span>
                      </div>
                    </div>
                    {match.graphic ? (
                      <Link
                        to="/tribun-selection"
                        state={{ match }}
                        className="block w-full text-center bg-[#EF3E42] text-white text-[11px] font-bold py-[8px] rounded-[12px] hover:bg-[#d90429] transition"
                      >
                        Beli Tiket
                      </Link>
                    ) : (
                      <button disabled className="block w-full text-center bg-gray-300 text-gray-500 text-[11px] font-bold py-[8px] rounded-[12px] cursor-not-allowed">
                        Tiket Belum Tersedia
                      </button>
                    )}
                  </div>
                )
              })
              ) : (
                <div className="text-center py-[24px] text-gray-400">
                  <p className="text-[12px] font-medium">Tidak ada pertandingan untuk kompetisi ini</p>
                </div>
              )}
            </div>
          )}

          {/* TAB: HASIL */}
          {activeTab === 'hasil' && (
            <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden">
              {results.length > 0 ? (
              results.map((match, i) => (
                <div key={i} className={`flex items-center px-[14px] py-[12px] ${i < results.length - 1 ? 'border-b border-gray-50' : ''} hover:bg-gray-50 transition`}>
                  <span className="text-[9px] text-gray-400 font-medium w-[52px] flex-shrink-0 leading-tight">{match.date}</span>
                  <div className="flex-1 flex items-center justify-center gap-[6px]">
                    <div className="flex items-center gap-[4px] justify-end w-[60px]">
                      <span className="text-[10px] font-bold text-gray-700">{match.homeCode}</span>
                      <span className="text-[14px]">{match.home}</span>
                    </div>
                    <div className="flex items-center justify-center gap-[4px] bg-gray-900 w-[50px] py-[4px] rounded-[6px] flex-shrink-0">
                      <span className="text-[13px] font-black text-white w-[12px] text-center">{match.homeGoal}</span>
                      <span className="text-[9px] text-gray-500 font-bold">-</span>
                      <span className="text-[13px] font-black text-white w-[12px] text-center">{match.awayGoal}</span>
                    </div>
                    <div className="flex items-center gap-[4px] justify-start w-[60px]">
                      <span className="text-[14px]">{match.away}</span>
                      <span className="text-[10px] font-bold text-gray-700">{match.awayCode}</span>
                    </div>
                  </div>
                  <span className="text-[8px] text-green-500 font-bold w-[44px] text-right flex-shrink-0">{match.status}</span>
                </div>
              ))
              ) : (
                <div className="text-center py-[24px] text-gray-400">
                  <p className="text-[12px] font-medium">Tidak ada hasil untuk kompetisi ini</p>
                </div>
              )}
            </div>
          )}

          {/* TAB: KLASEMEN */}
          {activeTab === 'klasemen' && (
            <div className="flex flex-col gap-[14px]">
              {groupedStandings.length > 0 ? (
                // Untuk kompetisi dengan grup (ASEAN U19)
                groupedStandings.map(group => (
                  <div key={group} className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden">
                    {/* Header */}
                    <div className="px-[20px] py-[12px] border-b border-gray-100 flex items-center gap-[8px] bg-gradient-to-r from-[#EF3E42]/5 to-white">
                      <Trophy size={16} className="text-[#EAB308]" />
                      <span className="text-[13px] font-black text-gray-800">{group}</span>
                    </div>

                    {/* Table Header */}
                    <div className="grid grid-cols-[1fr_26px_26px_26px_30px_30px_44px] px-[16px] py-[10px] border-b border-gray-50 bg-gray-50">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tim</span>
                      <span className="text-[10px] font-bold text-gray-400 text-center">M</span>
                      <span className="text-[10px] font-bold text-gray-400 text-center">S</span>
                      <span className="text-[10px] font-bold text-gray-400 text-center">K</span>
                      <span className="text-[10px] font-bold text-gray-400 text-center">G</span>
                      <span className="text-[10px] font-bold text-gray-400 text-center">SG</span>
                      <span className="text-[10px] font-bold text-gray-400 text-center">PTS</span>
                    </div>

                    {/* Table Rows */}
                    {standings.filter(team => team.group === group).map((team, idx) => {
                      const sg = team.gf - team.ga
                      const maxPts = 9
                      return (
                        <div key={team.name}>
                          <div
                            className={`grid grid-cols-[1fr_26px_26px_26px_30px_30px_44px] px-[16px] py-[11px] border-b border-gray-50 items-center transition ${
                              team.isCurrent ? 'bg-red-50/60' : 'bg-white hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center gap-[8px]">
                              <div className={`w-[3px] h-[20px] rounded-full ${idx < 2 ? 'bg-[#EF3E42]' : 'bg-gray-200'}`} />
                              <span className={`text-[11px] font-black w-3 text-center ${idx < 2 ? 'text-[#EF3E42]' : 'text-gray-400'}`}>{team.pos}</span>
                              <span className="text-[16px]">{team.flag}</span>
                              <span className={`text-[12px] truncate ${team.isCurrent ? 'font-black text-gray-900' : 'font-semibold text-gray-700'}`}>{team.name}</span>
                            </div>
                            <span className="text-[12px] font-semibold text-gray-600 text-center">{team.w}</span>
                            <span className="text-[12px] font-semibold text-gray-600 text-center">{team.d}</span>
                            <span className="text-[12px] font-semibold text-gray-600 text-center">{team.l}</span>
                            <span className="text-[12px] font-semibold text-gray-600 text-center">{team.gf}</span>
                            <span className={`text-[12px] font-bold text-center ${sg > 0 ? 'text-green-600' : sg < 0 ? 'text-red-500' : 'text-gray-500'}`}>{sg > 0 ? `+${sg}` : sg}</span>
                            <span className={`text-[13px] font-black text-center ${team.isCurrent ? 'text-[#EF3E42]' : 'text-gray-900'}`}>{team.pts}</span>
                          </div>
                          <div className="h-[3px] bg-gray-50">
                            <div
                              className={`h-full transition-all duration-500 ${team.isCurrent ? 'bg-[#EF3E42]' : idx < 2 ? 'bg-[#EF3E42]/40' : 'bg-gray-200'}`}
                              style={{ width: `${(team.pts / maxPts) * 100}%` }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ))
              ) : (
                // Untuk kompetisi tanpa grup
                <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden">
                  {/* Table Header */}
                  <div className="grid grid-cols-[1fr_26px_26px_26px_30px_30px_44px] px-[16px] py-[10px] border-b border-gray-50 bg-gray-50">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tim</span>
                    <span className="text-[10px] font-bold text-gray-400 text-center">M</span>
                    <span className="text-[10px] font-bold text-gray-400 text-center">S</span>
                    <span className="text-[10px] font-bold text-gray-400 text-center">K</span>
                    <span className="text-[10px] font-bold text-gray-400 text-center">G</span>
                    <span className="text-[10px] font-bold text-gray-400 text-center">SG</span>
                    <span className="text-[10px] font-bold text-gray-400 text-center">PTS</span>
                  </div>

                  {/* Table Rows */}
                  {standings.map((team, idx) => {
                    const sg = team.gf - team.ga
                    const maxPts = 9
                    return (
                      <div key={team.name}>
                        <div
                          className={`grid grid-cols-[1fr_26px_26px_26px_30px_30px_44px] px-[16px] py-[11px] border-b border-gray-50 items-center transition ${
                            team.isCurrent ? 'bg-red-50/60' : 'bg-white hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-[8px]">
                            <div className={`w-[3px] h-[20px] rounded-full ${idx < 2 ? 'bg-[#EF3E42]' : 'bg-gray-200'}`} />
                            <span className={`text-[11px] font-black w-3 text-center ${idx < 2 ? 'text-[#EF3E42]' : 'text-gray-400'}`}>{team.pos}</span>
                            <span className="text-[16px]">{team.flag}</span>
                            <span className={`text-[12px] truncate ${team.isCurrent ? 'font-black text-gray-900' : 'font-semibold text-gray-700'}`}>{team.name}</span>
                          </div>
                          <span className="text-[12px] font-semibold text-gray-600 text-center">{team.w}</span>
                          <span className="text-[12px] font-semibold text-gray-600 text-center">{team.d}</span>
                          <span className="text-[12px] font-semibold text-gray-600 text-center">{team.l}</span>
                          <span className="text-[12px] font-semibold text-gray-600 text-center">{team.gf}</span>
                          <span className={`text-[12px] font-bold text-center ${sg > 0 ? 'text-green-600' : sg < 0 ? 'text-red-500' : 'text-gray-500'}`}>{sg > 0 ? `+${sg}` : sg}</span>
                          <span className={`text-[13px] font-black text-center ${team.isCurrent ? 'text-[#EF3E42]' : 'text-gray-900'}`}>{team.pts}</span>
                        </div>
                        <div className="h-[3px] bg-gray-50">
                          <div
                            className={`h-full transition-all duration-500 ${team.isCurrent ? 'bg-[#EF3E42]' : idx < 2 ? 'bg-[#EF3E42]/40' : 'bg-gray-200'}`}
                            style={{ width: `${(team.pts / maxPts) * 100}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB: HEAD TO HEAD */}
          {activeTab === 'head to head' && (
            <div className="flex flex-col gap-[14px]">
              {competitionMatches.length > 0 ? (
                <>
                {/* Match Header */}
                <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-[20px]">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider text-center mb-[16px]">{competitionMatches[0]?.date} · {competitionMatches[0]?.group || ''}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col items-center gap-[8px]">
                      {competitionMatches[0]?.type === 'club' && competitionMatches[0]?.team1?.logo ? (
                        <img src={competitionMatches[0].team1.logo} alt={competitionMatches[0].team1?.name} className="w-[56px] h-[56px] rounded-full object-contain border border-gray-100" />
                      ) : (
                        <div className="w-[56px] h-[56px] rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-[28px] shadow-inner">{competitionMatches[0]?.team1?.code}</div>
                      )}
                      <span className="text-[14px] font-black text-gray-900">{competitionMatches[0]?.team1?.name?.substring(0, 3) || 'N/A'}</span>
                    </div>
                    <div className="flex flex-col items-center gap-[6px]">
                      <span className="text-[26px] font-black text-gray-900 tracking-tight">VS</span>
                      <span className="text-[9px] bg-red-50 text-[#EF3E42] px-[10px] py-[4px] rounded-full font-bold uppercase tracking-wider border border-red-100">{competitionMatches[0]?.matchday || 'Match'}</span>
                    </div>
                    <div className="flex flex-col items-center gap-[8px]">
                      {competitionMatches[0]?.type === 'club' && competitionMatches[0]?.team2?.logo ? (
                        <img src={competitionMatches[0].team2.logo} alt={competitionMatches[0].team2?.name} className="w-[56px] h-[56px] rounded-full object-contain border border-gray-100" />
                      ) : (
                        <div className="w-[56px] h-[56px] rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-[28px] shadow-inner">{competitionMatches[0]?.team2?.code}</div>
                      )}
                      <span className="text-[14px] font-black text-gray-900">{competitionMatches[0]?.team2?.name?.substring(0, 3) || 'N/A'}</span>
                    </div>
                  </div>
                </div>

              {/* Form */}
              <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-[16px]">
                <p className="text-[12px] font-black text-gray-800 mb-[12px] text-center">5 Pertandingan Terakhir</p>
                <div className="flex items-center gap-[6px]">
                  <div className="flex gap-[4px] flex-1 justify-center">
                    {['W', 'W', 'D', 'W', 'L'].map((r, i) => (
                      <div key={i} className={`w-[22px] h-[22px] rounded-[5px] flex items-center justify-center text-[9px] font-black text-white ${r === 'W' ? 'bg-green-500' : r === 'D' ? 'bg-gray-400' : 'bg-red-500'}`}>{r}</div>
                    ))}
                  </div>
                  <span className="text-[8px] font-bold text-gray-400 bg-gray-50 px-[6px] py-[3px] rounded-full border border-gray-100 uppercase tracking-wider flex-shrink-0">Form</span>
                  <div className="flex gap-[4px] flex-1 justify-center">
                    {['L', 'D', 'W', 'W', 'L'].map((r, i) => (
                      <div key={i} className={`w-[22px] h-[22px] rounded-[5px] flex items-center justify-center text-[9px] font-black text-white ${r === 'W' ? 'bg-green-500' : r === 'D' ? 'bg-gray-400' : 'bg-red-500'}`}>{r}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats Comparison */}
              <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-[20px]">
                <div className="flex items-center gap-[8px] mb-[20px] justify-center">
                  <TrendingUp size={14} className="text-[#EF3E42]" />
                  <p className="text-[13px] font-black text-gray-800">Statistik Tim</p>
                </div>
                <div className="flex flex-col gap-[18px]">
                  {h2hStats.length > 0 ? (
                  h2hStats.map((stat: any, i: number) => {
                    const total = Number(stat.team1Num) + Number(stat.team2Num) + (stat.draw ? Number(stat.draw) : 0)
                    const team1Pct = Math.round((Number(stat.team1Num) / total) * 100)
                    const team2Pct = stat.draw ? Number(stat.draw) : Math.round((Number(stat.team2Num) / total) * 100)
                    return (
                      <div key={i}>
                        <div className="flex justify-between items-center mb-[8px]">
                          <span className="text-[13px] font-black text-gray-900">{stat.team1Val}</span>
                          <span className="text-[11px] font-semibold text-gray-500">{stat.label}</span>
                          <span className="text-[13px] font-black text-gray-900">{stat.team2Val}</span>
                        </div>
                        <div className="flex h-[8px] rounded-full overflow-hidden bg-gray-100 gap-[2px]">
                          <div className="h-full bg-[#EF3E42] rounded-full transition-all" style={{ width: `${team1Pct}%` }} />
                          {stat.draw && <div className="h-full bg-gray-300 transition-all" style={{ width: `${team2Pct}%` }} />}
                          <div className="h-full bg-blue-400 rounded-full transition-all" style={{ width: `${stat.draw ? 100 - team1Pct - team2Pct : 100 - team1Pct}%` }} />
                        </div>
                        {stat.draw && (
                          <div className="flex justify-between mt-[4px]">
                            <span className="text-[9px] text-[#EF3E42] font-bold">{stat.team1Val}</span>
                            <span className="text-[9px] text-gray-400 font-bold">Imbang {stat.draw}</span>
                            <span className="text-[9px] text-blue-400 font-bold">{stat.team2Val}</span>
                          </div>
                        )}
                      </div>
                    )
                  })
                  ) : (
                    <p className="text-[12px] text-gray-400">Tidak ada statistik untuk kompetisi ini</p>
                  )}
                </div>
              </div>
                </>
              ) : (
                <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-[16px] text-center">
                  <p className="text-[12px] text-gray-400">Tidak ada pertandingan untuk kompetisi ini</p>
                </div>
              )}
            </div>
          )}

          {/* TAB: TOP SKOR */}
          {activeTab === 'top skor' && (
            <div className="flex flex-col gap-[10px]">
              <div className="bg-white rounded-[20px] border border-gray-100 shadow-sm p-[16px]">
                <div className="flex items-center gap-[8px] mb-[16px]">
                  <Flame size={14} className="text-[#EF3E42]" />
                  <p className="text-[13px] font-black text-gray-800">Pencetak Gol Terbanyak</p>
                </div>
                <div className="flex flex-col gap-[8px]">
                  {topScorers.length > 0 ? (
                  topScorers.map((player: any, i: number) => (
                    <div key={i} className={`flex items-center gap-[12px] p-[12px] rounded-[14px] transition ${i === 0 ? 'bg-yellow-50 border border-yellow-100' : 'bg-gray-50 hover:bg-gray-100/80'}`}>
                      <span className="text-[13px] font-black w-[18px] text-center flex-shrink-0">
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : <span className="text-gray-400">{i + 1}</span>}
                      </span>
                      {/* Player Avatar */}
                      <div className="relative flex-shrink-0">
                        <img src={player.avatar} alt={player.name} className="w-[40px] h-[40px] rounded-full object-cover border-[2px] border-white shadow-sm" />
                        <div className="absolute -bottom-[2px] -right-[2px] w-[18px] h-[18px] rounded-full bg-white border border-gray-100 flex items-center justify-center text-[10px] shadow-sm">{player.flag}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-bold text-gray-900 truncate">{player.name}</p>
                        <p className="text-[10px] font-medium text-gray-400">{player.code}</p>
                      </div>
                      <div className="flex items-center gap-[5px] bg-white px-[10px] py-[6px] rounded-[10px] border border-gray-100 shadow-sm flex-shrink-0">
                        <Flame size={12} className="text-[#EF3E42]" />
                        <span className="text-[14px] font-black text-gray-900">{player.goals}</span>
                      </div>
                    </div>
                  ))
                  ) : (
                    <p className="text-[12px] text-gray-400">Tidak ada data pencetak gol untuk kompetisi ini</p>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
      <BottomNav />
    </div>
  )
}
