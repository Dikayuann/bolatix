import { Link } from 'react-router-dom'
import { MapPin, Calendar, ChevronRight, Ticket } from 'lucide-react'

const matches = [
  {
    id: 1,
    homeTeam: 'Persija Jakarta',
    awayTeam: 'Persib Bandung',
    homeShort: 'PJK',
    awayShort: 'PBD',
    homeColor: 'bg-red-500',
    awayColor: 'bg-blue-500',
    date: '20 Maret 2025',
    time: '19:00 WIB',
    venue: 'Stadion GBK, Jakarta',
    price: 'Rp 75.000',
    status: 'Tersedia',
    statusColor: 'badge-green',
    competition: 'Liga 1',
    emoji: '🔴',
  },
  {
    id: 2,
    homeTeam: 'Persib Bandung',
    awayTeam: 'Arema FC',
    homeShort: 'PBD',
    awayShort: 'ARE',
    homeColor: 'bg-blue-500',
    awayColor: 'bg-yellow-400',
    date: '23 Maret 2025',
    time: '15:30 WIB',
    venue: 'Stadion GBLA, Bandung',
    price: 'Rp 50.000',
    status: 'Hampir Habis',
    statusColor: 'badge-yellow',
    competition: 'Liga 1',
    emoji: '🔵',
  },
  {
    id: 3,
    homeTeam: 'Persebaya',
    awayTeam: 'PSM Makassar',
    homeShort: 'PBY',
    awayShort: 'PSM',
    homeColor: 'bg-green-500',
    awayColor: 'bg-red-700',
    date: '27 Maret 2025',
    time: '18:00 WIB',
    venue: 'Stadion GBT, Surabaya',
    price: 'Rp 40.000',
    status: 'Tersedia',
    statusColor: 'badge-green',
    competition: 'Liga 1',
    emoji: '💚',
  },
  {
    id: 4,
    homeTeam: 'Bali United',
    awayTeam: 'Borneo FC',
    homeShort: 'BAL',
    awayShort: 'BFC',
    homeColor: 'bg-orange-500',
    awayColor: 'bg-teal-500',
    date: '30 Maret 2025',
    time: '16:00 WIB',
    venue: 'Stadion Kapten Dipta, Bali',
    price: 'Rp 60.000',
    status: 'Tersedia',
    statusColor: 'badge-green',
    competition: 'Liga 1',
    emoji: '🟠',
  },
]

export default function FeaturedMatches() {
  return (
    <section id="matches" className="bg-gray-50 py-8 px-4 md:px-8 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-1">Segera Berlangsung</p>
          <h2 className="section-title">Laga Mendatang</h2>
        </div>
        <button className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors">
          Lihat Semua
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Match List */}
      <div className="space-y-3">
        {matches.map((match, idx) => (
          <div
            key={match.id}
            className="match-card card p-4 cursor-pointer"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="flex items-center gap-4">
              {/* Team Logos */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className={`w-10 h-10 ${match.homeColor} rounded-xl flex items-center justify-center shadow-sm`}>
                  <span className="text-white font-black text-xs">{match.homeShort}</span>
                </div>
                <div className="text-center">
                  <span className="text-xs font-black text-gray-400 block leading-none">VS</span>
                </div>
                <div className={`w-10 h-10 ${match.awayColor} rounded-xl flex items-center justify-center shadow-sm`}>
                  <span className="text-white font-black text-xs">{match.awayShort}</span>
                </div>
              </div>

              {/* Match Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-sm text-gray-900 leading-tight">
                      {match.homeTeam}
                    </p>
                    <p className="text-xs text-gray-500 leading-tight">vs {match.awayTeam}</p>
                  </div>
                  <span className={`flex-shrink-0 ${match.statusColor}`}>
                    {match.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-[11px] text-gray-400">
                    <Calendar size={10} />
                    {match.date} • {match.time}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <MapPin size={10} className="text-gray-400 flex-shrink-0" />
                  <span className="text-[11px] text-gray-400 truncate">{match.venue}</span>
                </div>
              </div>

              {/* Price & CTA */}
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <span className="text-xs text-gray-400">ab.</span>
                <span className="text-sm font-bold text-red-600">{match.price}</span>
                <Link
                  to="/register"
                  className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all shadow-sm"
                >
                  <Ticket size={12} />
                  Beli
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
