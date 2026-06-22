import { Link } from 'react-router-dom'
import { Flag, Trophy, Target } from 'lucide-react'
import heroImg from '../assets/hero_stadium.png'

export default function HeroSection() {
  return (
    <section className="relative flex flex-col z-0">
      {/* Stadium Background */}
      <div className="relative h-[65vh] md:h-[75vh] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="Stadium background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        {/* Hero Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end pb-[60px] px-[24px] max-w-6xl mx-auto w-full">
          
          {/* Match Badge */}
          <div className="flex items-center mb-[8px]">
            <span className="px-[16px] py-[4px] rounded-[12px] bg-[#1877f2] text-white text-[12px] font-bold tracking-[0.6px] uppercase">
              GARUDA CHAMPIONSHIP SERIES
            </span>
          </div>

          {/* Match Title */}
          <div className="mb-[4px]">
            <h1 className="text-[24px] md:text-[36px] font-bold text-white leading-tight">
              INDONESIA vs MOZAMBIK
            </h1>
          </div>

          {/* Match Date & Venue */}
          <div className="mb-[16px] max-w-[448px]">
            <p className="text-[16px] text-white/90 leading-[24px]">
              Stadion Utama Gelora Bung Karno, Jakarta.<br />
              09 Juni 2026 - 20:00 WIB.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-[16px] w-full max-w-[448px]">
            <Link
              to="/register"
              className="flex-1 bg-[#d90429] hover:bg-red-700 text-white font-semibold text-[20px] py-[14px] rounded-[8px] flex items-center justify-center transition-all shadow-[0_4px_6px_-4px_rgba(0,0,0,0.1)] active:scale-[0.98]"
            >
              <div className="text-center leading-[22px]">
                <div>Pesan</div>
                <div>Sekarang</div>
              </div>
            </Link>
            <Link to="/login" className="flex-1 bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 text-white font-semibold text-[20px] py-[14px] rounded-[8px] flex items-center justify-center transition-all active:scale-[0.98]">
              <div className="text-center leading-[22px]">
                <div>Detail</div>
                <div>Laga</div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Filters (Floating over the transition) */}
      <div className="w-full max-w-6xl mx-auto px-[16px] -mt-[35px] pb-[24px] relative z-20">
        <div className="flex justify-between gap-[10px]">
          
          {/* Timnas */}
          <button className="flex-1 bg-white border border-[#e4beb6]/50 rounded-[8px] py-[16px] flex flex-col items-center justify-center shadow-md hover:shadow-lg transition-all group">
            <div className="w-[24px] h-[24px] mb-[8px] flex items-center justify-center text-[#d90429] group-hover:scale-110 transition-transform">
              <Flag size={24} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[12px] text-black tracking-[0.6px]">TIMNAS</span>
          </button>

          {/* Liga 1 */}
          <button className="flex-1 bg-white border border-[#e4beb6]/50 rounded-[8px] py-[16px] flex flex-col items-center justify-center shadow-md hover:shadow-lg transition-all group">
            <div className="w-[24px] h-[24px] mb-[8px] flex items-center justify-center text-[#d90429] group-hover:scale-110 transition-transform">
              <Target size={24} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[12px] text-black tracking-[0.6px]">LIGA 1</span>
          </button>

          {/* AFC Champions */}
          <button className="flex-1 bg-white border border-[#e4beb6]/50 rounded-[8px] py-[16px] flex flex-col items-center justify-center shadow-md hover:shadow-lg transition-all group">
            <div className="w-[24px] h-[24px] mb-[8px] flex items-center justify-center text-[#d90429] group-hover:scale-110 transition-transform">
              <Trophy size={24} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-[12px] text-black tracking-[0.6px] text-center px-1 leading-tight">AFC<br/>CHAMPIONS</span>
          </button>

        </div>
      </div>
    </section>
  )
}
