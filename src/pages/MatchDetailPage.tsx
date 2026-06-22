import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import heroStadium from '../assets/hero_stadium.png'
import bannerImg from '../assets/banner2.png'
import type { MatchData } from '../data/matches'

const NOTES = [
  '1 tiket berlaku untuk 1 akun Garuda ID yang terverifikasi. Data di tiket harus sesuai dengan kartu identitas asli (KTP/Paspor) saat pengecekan di pintu masuk.',
  'Anak-anak di atas usia 3 tahun atau memiliki tinggi badan lebih dari 120 cm wajib memiliki tiket sendiri dan didampingi oleh orang dewasa.',
  'E-ticket resmi akan muncul di menu "Tiket Saya" sesuai jadwal dari penyelenggara. Dilarang keras membagikan barcode/QR Code tiket kepada siapa pun.',
  'Suporter dilarang keras membawa senjata, zat ilegal, minuman beralkohol, rokok/vape, serta petasan/flare ke dalam area stadion.',
]

export default function MatchDetailPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = location.state?.match as MatchData | undefined

  if (!match) {
    return (
      <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] items-center justify-center p-[24px]">
        <p className="text-black mb-[16px]">Pertandingan tidak ditemukan.</p>
        <button onClick={() => navigate('/home')} className="bg-[#EF3E42] text-white px-[20px] py-[10px] rounded-full font-bold">Kembali ke Beranda</button>
      </div>
    )
  }

  // Determine banner image
  let matchBanner = match.graphic || bannerImg
  // For club matches with no graphic, we could construct a visual banner, but let's just use a placeholder for now
  if (match.type === 'club') {
    matchBanner = heroStadium // fallback
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-[100px]">
      
      {/* ── HEADER ── */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 font-bold text-[18px] text-black text-center pr-[40px]">
          Detail
        </h1>
      </header>

      {/* ── HERO SECTION ── */}
      <div className="relative w-full h-[320px]">
        {/* Background Image that fades to white at bottom */}
        <div className="absolute inset-0">
          <img src={heroStadium} alt="Stadium Background" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white" />
        </div>

        {/* Content over background */}
        <div className="relative z-10 flex flex-col items-center pt-[24px] px-[24px]">
          {match.type === 'club' ? (
            <div className="w-full bg-white/90 backdrop-blur-sm rounded-[16px] shadow-lg mb-[24px] p-[16px] border-[2px] border-[#0E56A8] flex items-center justify-center gap-[16px]" style={{ minHeight: '160px' }}>
              <img src={match.team1?.logo} alt={match.team1?.name} className="w-[60px] h-[60px] object-contain" />
              <span className="font-black text-[24px] text-[#0E56A8] italic">VS</span>
              <img src={match.team2?.logo} alt={match.team2?.name} className="w-[60px] h-[60px] object-contain" />
            </div>
          ) : (
            <>
              {match.graphic ? (
                <img
                  src={matchBanner}
                  alt="Match Banner"
                  className="w-full rounded-[16px] object-cover shadow-sm mb-[24px]"
                  style={{ maxHeight: '160px' }}
                />
              ) : (
                <div className="w-full bg-white/90 backdrop-blur-sm rounded-[16px] shadow-lg mb-[24px] p-[16px] border-[2px] border-[#E61C38] flex items-center justify-center gap-[16px]" style={{ minHeight: '160px' }}>
                  {match.team1?.logo ? (
                    <img src={match.team1.logo} alt={match.team1?.name} className="w-[60px] h-[60px] object-contain" />
                  ) : (
                    <span className="text-[64px]">{match.team1?.code}</span>
                  )}
                  <span className="font-black text-[24px] text-[#E61C38] italic">VS</span>
                  {match.team2?.logo ? (
                    <img src={match.team2.logo} alt={match.team2?.name} className="w-[60px] h-[60px] object-contain" />
                  ) : (
                    <span className="text-[64px]">{match.team2?.code}</span>
                  )}
                </div>
              )}
            </>
          )}

          <div className="w-full text-left">
            <h2 className="text-[22px] font-bold text-black leading-snug">
              {match.title}
            </h2>
            <p className="text-[13px] text-gray-700 mt-[8px]">Match {match.time} WIB | {match.title}</p>
          </div>
        </div>
      </div>

      <div className="px-[24px] mt-[16px]">
        {/* Divider */}
        <hr className="border-t border-black mb-[24px]" />

        {/* ── DETAILS ── */}
        <div className="space-y-[20px]">
          <div>
            <h3 className="font-bold text-[15px] text-black">Tanggal</h3>
            <p className="text-[14px] text-black mt-[4px]">{match.date}</p>
          </div>

          <div>
            <h3 className="font-bold text-[15px] text-black">Stadion</h3>
            <p className="text-[14px] text-black mt-[4px]">{match.stadium}</p>
          </div>

          {/* Map Iframe */}
          <div className="w-full h-[160px] rounded-[12px] overflow-hidden bg-gray-100 shadow-sm">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(match.stadium + ', Indonesia')}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Status Kuota Tribun */}
          <div>
            <h3 className="font-bold text-[15px] text-black mb-[8px]">Status Kuota Tribun</h3>
            <ul className="list-disc pl-[20px] space-y-[4px]">
              <li className="text-[14px] text-black">Tribun Barat : Tersedia</li>
              <li className="text-[14px] text-black">Tribun Utara : Sisa 40 Kursi</li>
              <li className="text-[14px] text-black">Tribun Timur : Sisa 65 Kursi</li>
              <li className="text-[14px] text-black">Tribun Selatan : Hampir Habis</li>
            </ul>
          </div>

          {/* Genre */}
          <div>
            <h3 className="font-bold text-[15px] text-black mb-[12px]">Genre</h3>
            <div className="flex gap-[12px]">
              <span className="text-[12px] border border-gray-300 text-black rounded-full px-[20px] py-[6px] font-medium">Football</span>
              <span className="text-[12px] border border-gray-300 text-black rounded-full px-[20px] py-[6px] font-medium">{match.tag || 'Senior'}</span>
            </div>
          </div>

          {/* Catatan Penting */}
          <div>
            <h3 className="font-bold text-[15px] text-black mb-[8px]">Catatan Penting</h3>
            <ol className="list-decimal pl-[20px] space-y-[6px]">
              {NOTES.map((note, index) => (
                <li key={index} className="text-[13px] text-black leading-relaxed">
                  {note}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* ── FOOTER BUTTON ── */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white px-[24px] py-[20px] border-t border-gray-100 z-50 pb-safe">
        <button
          onClick={() => navigate('/tribun-selection', { state: { match } })}
          className="w-full bg-[#EF3E42] text-white font-bold py-[16px] rounded-[24px] text-[16px] hover:bg-[#d63437] transition shadow-lg active:scale-95"
        >
          Pesan
        </button>
      </div>

    </div>
  )
}
