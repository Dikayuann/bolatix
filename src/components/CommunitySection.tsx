import { Link } from 'react-router-dom'
import { Users, ArrowRight } from 'lucide-react'

export default function CommunitySection() {
  return (
    <section className="py-6 px-4 md:px-8 max-w-6xl mx-auto">
      <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-6 md:p-8 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/10 rounded-full" />
        <div className="absolute top-4 right-16 w-3 h-3 bg-white/30 rounded-full" />
        <div className="absolute bottom-8 right-8 w-2 h-2 bg-white/20 rounded-full" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Users size={18} className="text-white/80" />
            <span className="text-white/80 text-sm font-semibold">Komunitas Bolatix</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
            Gabung Komunitas<br />Bolatix Sekarang!
          </h2>
          <p className="text-white/75 text-sm mb-5 max-w-sm">
            Dapatkan notifikasi laga terbaru, promo eksklusif, dan info tiket langsung di tanganmu.
          </p>

          {/* Email input */}
          <div className="flex gap-2 mb-4">
            <input
              type="email"
              placeholder="Masukkan Email Kamu"
              className="flex-1 px-4 py-3 rounded-xl bg-white/20 backdrop-blur text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
            />
          </div>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-red-600 font-bold px-6 py-3 rounded-xl transition-all shadow-md hover:-translate-y-0.5"
          >
            Daftar Sekarang
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
