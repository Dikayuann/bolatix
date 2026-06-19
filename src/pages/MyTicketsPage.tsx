import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import BottomNav from '../components/BottomNav'

// ─── Ticket thumbnail: FIFA Matchday ────────────────────────────────────────
function FifaThumb() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#F1F3F5" />
      {/* Red ribbon top */}
      <rect x="0" y="0" width="64" height="10" rx="0" fill="#EF3E42" />
      <rect x="0" y="0" width="64" height="10" rx="12" fill="#EF3E42" />
      {/* Center emblem circle */}
      <circle cx="32" cy="36" r="14" fill="#D0D5DD" />
      <circle cx="32" cy="36" r="10" fill="#fff" />
      {/* Soccer ball lines */}
      <circle cx="32" cy="36" r="6" fill="#1a1a1a" />
      <polygon points="32,30 34.9,32.2 33.8,35.6 30.2,35.6 29.1,32.2" fill="white" />
      <polygon points="26,33.5 29.1,32.2 30.2,35.6 27.8,37.8 25,36" fill="white" />
      <polygon points="38,33.5 34.9,32.2 33.8,35.6 36.2,37.8 39,36" fill="white" />
      {/* Date text */}
      <rect x="14" y="52" width="36" height="5" rx="2.5" fill="#E4E7EC" />
    </svg>
  )
}

// ─── Ticket thumbnail: ASEAN U19 ─────────────────────────────────────────────
function AseanThumb() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="12" fill="#F59E0B" />
      {/* Top stripe */}
      <rect x="0" y="0" width="64" height="10" rx="12" fill="#EF3E42" />
      {/* Stars row */}
      <text x="32" y="30" textAnchor="middle" fontSize="16" fill="#fff">⭐</text>
      {/* Bottom label */}
      <rect x="8" y="44" width="48" height="6" rx="3" fill="#fff" opacity="0.5" />
      <rect x="14" y="53" width="36" height="5" rx="2.5" fill="#fff" opacity="0.3" />
    </svg>
  )
}

const tickets = [
  {
    id: 1,
    title: 'FIFA Matchday : Indonesia vs Mozambik',
    date: 'Selasa, 9 Juni 2026',
    thumb: <FifaThumb />,
  },
  {
    id: 2,
    title: 'ASEAN U19 BOYS CHAMPIONSHIP : Indonesia vs Vietnam',
    date: 'Rabu, 10 Juni 2026',
    thumb: <AseanThumb />,
  },
]

export default function MyTicketsPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      {/* ── HEADER ── */}
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition"
        >
          <ArrowLeft size={18} className="text-gray-800" />
        </button>
        <h1 className="flex-1 text-center font-bold text-base text-gray-900 pr-9">
          Tiket Saya
        </h1>
      </header>

      {/* ── CONTENT ── */}
      <div className="px-4 mt-2">
        <h2 className="font-bold text-sm text-gray-900 mb-4">Terbaru</h2>

        <div className="space-y-3">
          {tickets.map((ticket) => (
            <Link
              key={ticket.id}
              to="/ticket-detail"
              className="flex items-center gap-3 border border-gray-200 rounded-2xl p-3 bg-white shadow-sm hover:border-[#EF3E42] hover:shadow-md transition-all duration-200 active:scale-[0.98]"
            >
              {/* Thumbnail */}
              <div className="flex-shrink-0 rounded-xl overflow-hidden">
                {ticket.thumb}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[13px] text-gray-900 leading-snug line-clamp-2">
                  {ticket.title}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">{ticket.date}</p>
              </div>

              {/* Arrow indicator */}
              <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-gray-300">
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none">
                  <path d="M1 1l5 5-5 5" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
