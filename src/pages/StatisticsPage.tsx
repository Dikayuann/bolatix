import React, { useState } from 'react'
import BottomNav from '../components/BottomNav'
import { Trophy, ChevronDown, Flame } from 'lucide-react'

// Dummy data for Head to Head
const H2H_STATS = [
  { label: 'Probabilitas Menang', ind: '45%', moz: '25%', draw: '30%' },
  { label: 'Rata-rata Gol / Laga', ind: '2.1', moz: '1.4', draw: null },
  { label: 'Tembakan ke Gawang', ind: '6.5', moz: '4.2', draw: null },
  { label: 'Clean Sheets', ind: '3', moz: '1', draw: null },
]

export default function StatisticsPage() {
  const [activeTab, setActiveTab] = useState('klasemen')

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header */}
      <header className="px-5 pt-12 pb-4 bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm flex justify-between items-center">
        <h1 className="font-black text-[17px] text-gray-900">Statistik</h1>
        <button className="flex items-center gap-1.5 text-[11px] font-bold text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-100 transition">
          Garuda Series <ChevronDown size={14} />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        
        {/* Tabs */}
        <div className="bg-white px-5 pt-4 border-b border-gray-100 flex gap-6 overflow-x-auto no-scrollbar">
          {['Klasemen', 'Head to Head', 'Top Skor'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`pb-3.5 text-[13px] font-bold transition-colors relative whitespace-nowrap ${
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

        {/* Content Area */}
        <div className="p-5 flex flex-col gap-5">
          
          {/* TAB: KLASEMEN */}
          {activeTab === 'klasemen' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                <div className="flex items-center gap-2">
                  <Trophy size={16} className="text-[#EAB308]" />
                  <span className="text-[12px] font-bold text-gray-800">Grup A</span>
                </div>
              </div>
              
              <div className="w-full text-left">
                {/* Table Header */}
                <div className="grid grid-cols-[1fr_30px_30px_30px_40px] px-4 py-2.5 border-b border-gray-100 bg-white">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Negara</span>
                  <span className="text-[10px] font-bold text-gray-400 text-center">M</span>
                  <span className="text-[10px] font-bold text-gray-400 text-center">S</span>
                  <span className="text-[10px] font-bold text-gray-400 text-center">K</span>
                  <span className="text-[10px] font-bold text-gray-400 text-center">PTS</span>
                </div>
                
                {/* Table Body */}
                {[
                  { pos: 1, flag: '🇮🇩', name: 'Indonesia', w: 3, d: 0, l: 0, pts: 9, isCurrent: true },
                  { pos: 2, flag: '🇲🇿', name: 'Mozambique', w: 2, d: 0, l: 1, pts: 6, isCurrent: false },
                  { pos: 3, flag: '🇴🇲', name: 'Oman', w: 0, d: 1, l: 2, pts: 1, isCurrent: false },
                  { pos: 4, flag: '🇲🇾', name: 'Malaysia', w: 0, d: 1, l: 2, pts: 1, isCurrent: false },
                ].map((team, idx) => (
                  <div key={team.name} className={`grid grid-cols-[1fr_30px_30px_30px_40px] px-4 py-3.5 border-b border-gray-50 items-center ${team.isCurrent ? 'bg-red-50/40' : 'bg-white hover:bg-gray-50 transition'}`}>
                    <div className="flex items-center gap-3">
                      <span className={`text-[11px] font-bold w-3 text-center ${idx < 2 ? 'text-[#EF3E42]' : 'text-gray-400'}`}>{team.pos}</span>
                      <span className="text-[20px]">{team.flag}</span>
                      <span className={`text-[13px] ${team.isCurrent ? 'font-black text-gray-900' : 'font-bold text-gray-800'}`}>{team.name}</span>
                    </div>
                    <span className="text-[12px] font-semibold text-gray-600 text-center">{team.w}</span>
                    <span className="text-[12px] font-semibold text-gray-600 text-center">{team.d}</span>
                    <span className="text-[12px] font-semibold text-gray-600 text-center">{team.l}</span>
                    <span className="text-[13px] font-black text-gray-900 text-center">{team.pts}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: HEAD TO HEAD */}
          {activeTab === 'head to head' && (
            <div className="flex flex-col gap-4 animate-in fade-in duration-300">
              
              {/* Match Header */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center justify-between">
                 <div className="flex flex-col items-center gap-2">
                   <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-[28px] shadow-inner">🇮🇩</div>
                   <span className="text-[13px] font-bold text-gray-900 tracking-wide">IND</span>
                 </div>
                 
                 <div className="flex flex-col items-center">
                   <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">09 Juni 2026</span>
                   <span className="text-[22px] font-black text-gray-900 my-1">VS</span>
                   <span className="text-[9px] bg-red-100 text-red-600 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider">Matchday</span>
                 </div>
                 
                 <div className="flex flex-col items-center gap-2">
                   <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-[28px] shadow-inner">🇲🇿</div>
                   <span className="text-[13px] font-bold text-gray-900 tracking-wide">MOZ</span>
                 </div>
              </div>

              {/* Form (Last 5) */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-[13px] font-bold text-gray-900 mb-4 text-center">5 Pertandingan Terakhir</h3>
                <div className="flex justify-between items-center">
                  <div className="flex gap-1.5">
                    {['W', 'W', 'D', 'W', 'L'].map((r, i) => (
                      <div key={i} className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${r==='W'?'bg-green-500':r==='D'?'bg-gray-400':'bg-red-500'}`}>
                        {r}
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase bg-gray-50 px-2 py-1 rounded-md">Form</span>
                  <div className="flex gap-1.5">
                    {['L', 'D', 'W', 'W', 'L'].map((r, i) => (
                      <div key={i} className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-white shadow-sm ${r==='W'?'bg-green-500':r==='D'?'bg-gray-400':'bg-red-500'}`}>
                        {r}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats Comparison */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                 <h3 className="text-[13px] font-bold text-gray-900 mb-6 text-center">Statistik Tim</h3>
                 <div className="flex flex-col gap-5">
                   {H2H_STATS.map((stat, i) => (
                     <div key={i}>
                       <div className="flex justify-between items-center mb-2.5">
                         <span className="text-[13px] font-black text-gray-900 w-10 text-left">{stat.ind}</span>
                         <span className="text-[11px] font-bold text-gray-500">{stat.label}</span>
                         <span className="text-[13px] font-black text-gray-900 w-10 text-right">{stat.moz}</span>
                       </div>
                       
                       {stat.draw ? (
                         <div className="flex h-2.5 rounded-full overflow-hidden border border-gray-100">
                           <div className="bg-[#EF3E42]" style={{ width: stat.ind }} />
                           <div className="bg-gray-200" style={{ width: stat.draw }} />
                           <div className="bg-blue-500" style={{ width: stat.moz }} />
                         </div>
                       ) : (
                         <div className="flex justify-between gap-4">
                           <div className="h-2 bg-gray-100 rounded-full flex-1 flex justify-end overflow-hidden">
                              <div className="h-full bg-[#EF3E42] rounded-full" style={{ width: `${(parseFloat(stat.ind) / 8) * 100}%` }} />
                           </div>
                           <div className="h-2 bg-gray-100 rounded-full flex-1 overflow-hidden">
                              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(parseFloat(stat.moz) / 8) * 100}%` }} />
                           </div>
                         </div>
                       )}
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          )}
          
          {/* TAB: TOP SKOR */}
          {activeTab === 'top skor' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 animate-in fade-in duration-300">
               <div className="flex flex-col gap-3">
                 {[
                   { name: 'Marselino Ferdinan', goals: 4, team: '🇮🇩', code: 'IND' },
                   { name: 'Geny Catamo', goals: 3, team: '🇲🇿', code: 'MOZ' },
                   { name: 'Rafael Struick', goals: 2, team: '🇮🇩', code: 'IND' },
                   { name: 'Arif Aiman', goals: 2, team: '🇲🇾', code: 'MAS' },
                   { name: 'Ragnar Oratmangoen', goals: 1, team: '🇮🇩', code: 'IND' },
                 ].map((player, i) => (
                   <div key={i} className="flex items-center justify-between p-3.5 rounded-xl border border-gray-50 bg-gray-50 hover:bg-gray-100/50 transition">
                     <div className="flex items-center gap-3.5">
                       <span className="text-[13px] font-black text-gray-400 w-4">{i + 1}</span>
                       <div className="w-11 h-11 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[20px] shadow-sm">{player.team}</div>
                       <div>
                         <p className="text-[13px] font-bold text-gray-900">{player.name}</p>
                         <p className="text-[11px] font-medium text-gray-500 mt-0.5">{player.code}</p>
                       </div>
                     </div>
                     <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-gray-100 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
                       <Flame size={14} className="text-[#EF3E42]" />
                       <span className="text-[14px] font-black text-gray-900">{player.goals}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          )}

        </div>
      </main>

      <BottomNav />
    </div>
  )
}
