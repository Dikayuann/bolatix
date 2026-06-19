import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, AlertCircle, Ticket } from 'lucide-react'
import BottomNav from '../components/BottomNav'

const notifications = [
  {
    id: 1,
    type: 'success',
    title: 'Pembayaran Berhasil',
    desc: 'Tiket Indonesia vs Vietnam U19 Boys Championship berhasil dibeli. Cek Transaksi Saya.',
    icon: <CheckCircle2 size={20} className="text-[#2ECC71]" />,
    iconBg: 'bg-[#E8F8F0]',
  },
  {
    id: 2,
    type: 'warning',
    title: 'Pertandingan Segera Dimulai',
    desc: 'Indonesia vs Vietnam U19 Boys Championship | kick-off 20:00 WIB. Jangan terlambat!',
    icon: <div className="w-5 h-5 bg-[#F39C12] rounded flex items-center justify-center"><div className="w-2 h-1 bg-white rounded-full"></div></div>,
    iconBg: 'bg-[#FEF5E7]',
  },
  {
    id: 3,
    type: 'success',
    title: 'Pembayaran Berhasil',
    desc: 'Tiket FIFA Matchday : Indonesia vs Mozambik berhasil dibeli. Cek Transaksi Saya.',
    icon: <CheckCircle2 size={20} className="text-[#2ECC71]" />,
    iconBg: 'bg-[#E8F8F0]',
  },
  {
    id: 4,
    type: 'info',
    title: 'Pertandingan Segera Dimulai',
    desc: 'Match FIFA Matchday : Indonesia vs Mozambik | kick-off 20:00 WIB. Jangan terlambat!',
    icon: <Ticket size={20} className="text-gray-500" />,
    iconBg: 'bg-gray-100',
  },
]

export default function NotificationsPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white pb-20">
      {/* ── HEADER ── */}
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40">
        <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition">
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900 pr-9">
          Notifikasi
        </h1>
      </header>

      <div className="px-4 mt-2">
        <h2 className="font-bold text-gray-900 mb-4">Terbaru</h2>
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div key={notif.id} className="border border-gray-200 rounded-2xl p-4 flex gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notif.iconBg}`}>
                {notif.icon}
              </div>
              <div>
                <h3 className="font-bold text-xs text-gray-900 mb-1">{notif.title}</h3>
                <p className="text-[10px] text-gray-500 leading-relaxed pr-2">
                  {notif.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
