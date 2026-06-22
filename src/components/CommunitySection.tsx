import { Link } from 'react-router-dom'

export default function CommunitySection() {
  return (
    <section className="bg-[#d90429] rounded-[24px] p-[24px] flex flex-col items-center justify-center relative overflow-hidden text-center mx-auto max-w-6xl shadow-sm mb-[48px]">
      
      {/* Decorative background paw / circles (simulated) */}
      <div className="absolute -top-[46px] -right-[46px] w-[194px] h-[125px] rotate-12 bg-white/5 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-[20px] left-[-30px] w-[150px] h-[150px] bg-white/5 rounded-full blur-xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-[16px] w-full">
        
        {/* Texts */}
        <div className="flex flex-col items-center">
          <h2 className="font-bold text-[24px] text-white leading-[32px] text-center mb-[8px]">
            Gabung Komunitas<br />Bolatix
          </h2>
          <p className="font-normal text-[16px] text-[#ffccd5] leading-[24px] text-center max-w-[280px]">
            Dapatkan info eksklusif, jadwal terbaru, dan promo tiket khusus hanya untuk anggota terdaftar.
          </p>
        </div>

        {/* Form area */}
        <div className="w-full max-w-[300px] flex flex-col gap-[12px]">
          <input
            type="email"
            placeholder="Masukkan Email Anda"
            className="w-full bg-white text-black placeholder-gray-400 font-normal text-[15px] rounded-[30px] px-[24px] py-[14px] outline-none shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1)]"
          />
          <Link
            to="/register"
            className="w-full bg-white text-[#ef233c] font-bold text-[15px] rounded-[30px] px-[24px] py-[14px] text-center shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1)] hover:bg-gray-50 transition-colors"
          >
            Daftar Sekarang
          </Link>
        </div>

      </div>
    </section>
  )
}
