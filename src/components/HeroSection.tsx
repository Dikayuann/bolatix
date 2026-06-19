import { Link } from 'react-router-dom'
import { ChevronRight, Play, Star } from 'lucide-react'
import heroImg from '../assets/hero_stadium.png'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Stadium Background */}
      <div className="relative flex-1 flex flex-col">
        <div className="relative h-[55vh] md:h-[70vh] overflow-hidden">
          <img
            src={heroImg}
            alt="Stadium background"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />

          {/* Hero Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-end pb-8 px-4 md:px-8 max-w-6xl mx-auto w-full">
            {/* Match Badge */}
            <div className="flex items-center gap-2 mb-3 animate-slide-up">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/90 text-white text-xs font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                Live Preview
              </span>
              <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur text-white text-xs font-semibold">
                TIMNAS CUP 2025
              </span>
            </div>

            {/* Match Title */}
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-1">
                INDONESIA
                <span className="text-red-400"> vs </span>
                THAILAND
              </h1>
              <p className="text-white/80 text-sm md:text-base mb-4">
                Stadion GBK Jakarta • 25 Maret 2025 • 19:30 WIB
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link
                to="/register"
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-red hover:-translate-y-0.5"
              >
                Pesan Sekarang
                <ChevronRight size={16} />
              </Link>
              <button className="flex items-center gap-2 bg-white/20 backdrop-blur hover:bg-white/30 text-white font-semibold px-5 py-3 rounded-xl transition-all border border-white/30">
                <Play size={14} fill="white" />
                Detail Laga
              </button>
            </div>
          </div>
        </div>

        {/* Match Tabs & Info Cards */}
        <div className="bg-white -mt-4 rounded-t-3xl pt-6 px-4 md:px-8 max-w-6xl mx-auto w-full">
          {/* Tab Navigation */}
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {['TIMNAS', 'LOKAL', 'AFC CUP', 'PIALA FA', 'LIGA 1'].map((tab, i) => (
              <button
                key={tab}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  i === 0
                    ? 'bg-red-600 text-white shadow-red'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-3 gap-3 pb-2">
            {[
              {
                emoji: '🛡️',
                title: 'Tiket Aman & Resmi',
                desc: 'Harga tiket ab Rp20 rb. Dijamin resmi, tanpa risiko tiket palsu.',
                color: 'text-green-600',
                bg: 'bg-green-50',
              },
              {
                emoji: '💳',
                title: 'Pembayaran Lengkap',
                desc: 'Transfer bank, e-wallet, kartu kredit & lebih banyak metode.',
                color: 'text-blue-600',
                bg: 'bg-blue-50',
              },
              {
                emoji: '⚡',
                title: 'Akses Masuk Cepat',
                desc: 'Scan QR di pintu masuk. Mudah & tanpa antre lama.',
                color: 'text-orange-600',
                bg: 'bg-orange-50',
              },
            ].map((f) => (
              <div key={f.title} className="card p-3 md:p-4">
                <div className={`w-8 h-8 ${f.bg} rounded-lg flex items-center justify-center mb-2 text-sm`}>
                  {f.emoji}
                </div>
                <h3 className={`text-xs font-bold ${f.color} mb-1 leading-tight`}>{f.title}</h3>
                <p className="text-[10px] text-gray-500 leading-relaxed hidden md:block">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Rating bar */}
        <div className="bg-white px-4 md:px-8 max-w-6xl mx-auto w-full">
          <div className="flex items-center gap-3 py-3 border-t border-gray-100">
            <div className="flex">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-xs font-semibold text-gray-700">4.9/5</span>
            <span className="text-xs text-gray-400">dari 12.800+ pengguna</span>
            <div className="ml-auto flex -space-x-2">
              {['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-purple-400'].map((c, i) => (
                <div key={i} className={`w-6 h-6 rounded-full ${c} border-2 border-white`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
