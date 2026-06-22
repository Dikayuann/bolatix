import { Link, useLocation } from 'react-router-dom'
import { Home, Ticket, BarChart2, User } from 'lucide-react'

export default function BottomNav() {
  const location = useLocation()
  
  const navItems = [
    { path: '/home', label: 'Beranda', icon: Home },
    { path: '/my-tickets', label: 'Tiket Saya', icon: Ticket },
    { path: '/statistics', label: 'Pertandingan', icon: BarChart2 },
    { path: '/profile', label: 'Profil Saya', icon: User },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center py-2 px-4 pb-safe z-50 max-w-[430px] mx-auto shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = location.pathname.startsWith(item.path)
        
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 min-w-[64px] ${
              isActive ? 'text-[#EF3E42]' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <div className="relative">
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && (
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-6 h-1 bg-[#EF3E42] rounded-t-full" />
              )}
            </div>
            <span className={`text-[10px] mt-1 ${isActive ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </Link>
        )
      })}
    </div>
  )
}
