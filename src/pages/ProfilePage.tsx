import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import BottomNav from '../components/BottomNav'

export default function ProfilePage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white pb-20">
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40">
        <button onClick={() => navigate(-1)} className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition">
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900 pr-9">
          Profil Saya
        </h1>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
          <span className="text-4xl text-gray-500">👤</span>
        </div>
        <h2 className="font-bold text-gray-900 mb-1">Reza Maulana</h2>
        <p className="text-xs text-gray-500 mb-6">rezamaulana@gmail.com</p>
        
        <button onClick={() => navigate('/login')} className="bg-[#EF3E42] text-white text-xs font-bold px-8 py-3 rounded-full hover:bg-[#d63437] transition">
          Keluar
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
