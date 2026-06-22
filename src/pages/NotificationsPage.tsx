import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ceklistImg from '../assets/ceklist.png'
import idnvsvietImg from '../assets/idnvsviet.png'
import idnvsmozImg from '../assets/idnvsmoz.png'

const notifications = [
  {
    id: 1,
    title: 'Pembayaran Berhasil',
    desc: 'Tiket Indonesia vs Vietnam U19 Boys Championship berhasil dibeli. Cek Transaksi Saya.',
    icon: <img src={ceklistImg} alt="Success" className="w-[36px] h-[36px] object-contain" />,
  },
  {
    id: 2,
    title: 'Pertandingan Segera Dimulai',
    desc: 'Indonesia vs Vietnam U19 Boys Championship | kick-off 20:00 WIB. Jangan terlambat!',
    icon: <img src={idnvsvietImg} alt="Match" className="w-[36px] h-[36px] object-cover rounded-[8px]" />,
  },
  {
    id: 3,
    title: 'Pembayaran Berhasil',
    desc: 'Tiket FIFA Matchday : Indonesia vs Mozambik berhasil dibeli. Cek Transaksi Saya.',
    icon: <img src={ceklistImg} alt="Success" className="w-[36px] h-[36px] object-contain" />,
  },
  {
    id: 4,
    title: 'Pertandingan Segera Dimulai',
    desc: 'Match FIFA Matchday : Indonesia vs Mozambik | kick-off 20:00 WIB. Jangan terlambat!',
    icon: <img src={idnvsmozImg} alt="Match" className="w-[36px] h-[36px] object-cover rounded-[8px] border border-gray-100" />,
  },
]

export default function NotificationsPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif]">
      {/* Container - responsive width */}
      <div className="w-full max-w-md mx-auto relative h-full min-h-screen bg-white pb-[40px] shadow-2xl">
        
        {/* ── HEADER ── */}
        <header className="relative flex items-center px-[24px] pt-[16px] pb-[16px] w-full">
          <button
            onClick={() => navigate(-1)}
            className="w-[40px] h-[40px] bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm active:scale-95 transition-all"
          >
            <ArrowLeft size={20} className="text-black" />
          </button>
          <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">
            Notifikasi
          </h1>
        </header>

        {/* ── CONTENT ── */}
        <div className="px-[24px] mt-[10px]">
          <h2 className="font-bold text-[16px] text-black mb-[16px] tracking-tight">Terbaru</h2>
          
          <div className="flex flex-col gap-[16px]">
            {notifications.map((notif) => (
              <div key={notif.id} className="border border-gray-200 rounded-[16px] p-[16px] flex gap-[16px] shadow-sm bg-white hover:border-[#C1121F] transition-all">
                <div className="flex-shrink-0 flex items-start">
                  {notif.icon}
                </div>
                <div className="flex flex-col gap-[4px] pt-[2px]">
                  <h3 className="font-bold text-[14px] text-black tracking-tight leading-tight">{notif.title}</h3>
                  <p className="text-[12px] text-gray-700 leading-snug">
                    {notif.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
