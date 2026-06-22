import { Link } from 'react-router-dom'
import { briMatches } from '../data/matches'

// Team colors for gradients
const teamGradients: { [key: string]: string } = {
  'PERSIJA': 'from-[#ea580c] to-[#fb923c]',
  'PERSIB': 'from-[#1d4ed8] to-[#3b82f6]',
  'PERSEBAYA': 'from-[#15803d] to-[#22c55e]',
  'BORNEO FC': 'from-[#8b0000] to-[#dc3545]',
}

export default function FeaturedMatches() {
  return (
    <section id="matches" className="bg-white pb-[48px] px-[16px] max-w-6xl mx-auto">
      
      {/* Section Header */}
      <div className="flex items-end justify-between mb-[16px]">
        <div className="flex flex-col items-start w-[216px]">
          <h2 className="font-bold text-[24px] text-black leading-[32px]">Laga Mendatang</h2>
          <p className="font-normal text-[16px] text-[#ef233c] leading-[24px]">
            Dukung klub kebanggaanmu langsung!
          </p>
        </div>
        <Link to="/login" className="flex flex-col items-center justify-center px-[17px]">
          <div className="font-bold text-[12px] text-[#d90429] text-center tracking-[0.6px]">
            <p className="underline leading-[16px]">LIHAT</p>
            <p className="underline leading-[16px]">SEMUA</p>
          </div>
        </Link>
      </div>

      {/* Match List */}
      <div className="flex flex-col gap-[16px] w-full">
        {briMatches.slice(0, 3).map((match) => (
          <div key={match.id} className="bg-white border border-[#e4beb6] rounded-[8px] overflow-hidden shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex flex-col w-full">

            {/* Header Colored Block */}
            <div className={`bg-gradient-to-r ${teamGradients[match.team1?.name || '']} h-[96px] w-full relative shrink-0`}>
              <div className="p-[16px] flex items-center justify-between h-full">
                <div className="flex items-center gap-[16px]">
                  <div className="w-[48px] h-[48px] bg-white rounded-[12px] flex items-center justify-center shrink-0">
                    {match.team1?.logo && (
                      <img src={match.team1.logo} alt={match.team1.name} className="w-[30px] h-[40px] object-contain" />
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="font-semibold text-[20px] text-white leading-[28px]">{match.team1?.name}</h3>
                  </div>
                </div>

                {/* Badge (HOME / AWAY) */}
                <div className="bg-black/20 px-[8px] py-[4px] rounded-[2px] flex items-center justify-center">
                  <span className="font-bold text-[12px] text-white tracking-[0.6px] leading-[16px]">
                    HOME
                  </span>
                </div>
              </div>
            </div>

            {/* Content Bottom Block */}
            <div className="bg-[#f8fafc] w-full relative shrink-0 p-[16px] flex items-center justify-between">
              <div className="flex flex-col w-[185px]">
                <span className="font-bold text-[12px] text-[#ef233c] tracking-[0.6px] leading-[16px]">
                  VS {match.team2?.name}
                </span>
                <p className="font-normal text-[16px] text-black leading-[24px] mt-[4px]">
                  {match.date} 2026 • {match.location?.split(',')[match.location.split(',').length - 1]?.trim() || match.stadium}
                </p>
              </div>

              {/* Buy Button */}
              <Link
                to="/tribun-selection"
                state={{ match }}
                className="bg-[#ef233c] hover:bg-[#d61e33] transition-colors w-[60px] h-[96px] rounded-[8px] flex items-center justify-center shrink-0"
              >
                <span className="font-bold text-[14px] text-white leading-[20px] -rotate-90 whitespace-nowrap">
                  Beli Tiket
                </span>
              </Link>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}
