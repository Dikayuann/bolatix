const leagues = [
  { name: 'Liga 1', country: 'Indonesia', color: 'bg-red-600', emoji: '🇮🇩', matches: 18 },
  { name: 'Premier League', country: 'Inggris', color: 'bg-purple-700', emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', matches: 12 },
  { name: 'La Liga', country: 'Spanyol', color: 'bg-orange-600', emoji: '🇪🇸', matches: 9 },
  { name: 'Serie A', country: 'Italia', color: 'bg-blue-700', emoji: '🇮🇹', matches: 7 },
  { name: 'Bundesliga', country: 'Jerman', color: 'bg-yellow-500', emoji: '🇩🇪', matches: 6 },
  { name: 'AFC Champions', country: 'Asia', color: 'bg-teal-600', emoji: '🌏', matches: 4 },
]

export default function PopularLeagues() {
  return (
    <section id="leagues" className="bg-white py-8 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="mb-5">
        <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-1">Kompetisi</p>
        <h2 className="section-title">Kategori Laga</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {leagues.map((league) => (
          <button
            key={league.name}
            className="card p-4 flex items-center gap-3 hover:ring-2 hover:ring-red-500 transition-all group text-left"
          >
            <div className={`w-12 h-12 ${league.color} rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform`}>
              {league.emoji}
            </div>
            <div>
              <p className="font-bold text-sm text-gray-900">{league.name}</p>
              <p className="text-xs text-gray-400">{league.country}</p>
              <p className="text-xs text-red-600 font-semibold mt-0.5">{league.matches} laga</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
