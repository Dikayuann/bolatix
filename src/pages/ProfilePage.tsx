import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, Bell, User, Menu as MenuIcon, Settings, Info, LogOut, ChevronRight, ChevronDown, Ticket, Moon, Globe, HelpCircle, Book, Phone } from 'lucide-react'
import BottomNav from '../components/BottomNav'
import logo1 from '../assets/logo1.png'
import bgProfile from '../assets/bgprofile.png'

export default function ProfilePage() {
  const navigate = useNavigate()
  const [openAccordion, setOpenAccordion] = useState<string | null>('menu')

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id)
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif]">
      {/* Container - responsive width */}
      <div className="w-full max-w-md mx-auto relative h-full min-h-screen bg-white pb-[90px] shadow-2xl">
        
        {/* ── HEADER ── */}
        <header className="sticky top-0 bg-white/95 backdrop-blur-sm px-[24px] pt-[16px] pb-[16px] flex items-center justify-between z-40 border-b border-gray-50/50">
          <img src={logo1} alt="Bolatix" className="h-[28px] object-contain" />
          <div className="flex items-center gap-[16px]">
            <Link to="/cart" className="text-black hover:text-gray-700 transition">
              <ShoppingCart size={22} strokeWidth={2.2} />
            </Link>
            <Link to="/notifications" className="text-black hover:text-gray-700 transition relative">
              <Bell size={22} strokeWidth={2.2} />
              <div className="absolute top-0 right-0 w-[8px] h-[8px] bg-[#d90429] rounded-full border-[1.5px] border-white" />
            </Link>
            <div className="w-[28px] h-[28px] bg-gray-200 rounded-full overflow-hidden flex items-center justify-center shadow-sm">
              <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* ── CONTENT ── */}
        <div className="px-[24px] pt-[20px] pb-[40px] flex flex-col gap-[20px]">
          
          {/* PROFILE CARD */}
          <button 
            onClick={() => navigate('/edit-profile')}
            className="w-full relative rounded-[20px] overflow-hidden border border-gray-100 shadow-sm bg-white min-h-[110px] flex items-center px-[20px] gap-[16px] text-left active:scale-[0.98] transition-transform"
          >
            <img src={bgProfile} alt="" className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none" />
            
            {/* Avatar */}
            <div className="w-[70px] h-[70px] rounded-full border-[3px] border-white z-10 overflow-hidden shadow-sm bg-gray-200 shrink-0">
              <img src="https://i.pravatar.cc/150?img=11" alt="Reza Maulana" className="w-full h-full object-cover" />
            </div>

            {/* User Info */}
            <div className="z-10 flex flex-col justify-center flex-1">
              <h2 className="font-bold text-[15px] text-black leading-tight mb-[2px]">Reza Maulana</h2>
              <p className="text-[11px] text-gray-500 font-medium">rezamaulana3@gmail.com</p>
            </div>
            
            {/* Chevron Icon for Hint */}
            <div className="z-10 w-[24px] h-[24px] bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm">
              <ChevronRight size={14} className="text-black" strokeWidth={3} />
            </div>
          </button>

          {/* MENU LIST (ACCORDION) */}
          <div className="flex flex-col gap-[16px] mt-[10px]">
            
            {/* Accordion 1: Menu */}
            <div className="w-full bg-white border border-gray-100 rounded-[16px] shadow-sm p-[20px] flex flex-col transition-all">
              {/* Header */}
              <button 
                onClick={() => toggleAccordion('menu')}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-[16px]">
                  <MenuIcon size={22} className="text-black" strokeWidth={2.5} />
                  <span className="font-medium text-[15px] text-black tracking-tight">Aktivitas Saya</span>
                </div>
                <ChevronDown 
                  size={20} 
                  className={`text-black transition-transform duration-300 ${openAccordion === 'menu' ? 'rotate-180' : ''}`} 
                  strokeWidth={2.5} 
                />
              </button>

              {/* Content */}
              {openAccordion === 'menu' && (
                <div className="mt-[16px] bg-[#F3F4F6] rounded-[16px] p-[16px] flex flex-col gap-[16px] animate-in fade-in slide-in-from-top-2 duration-200">
                  
                  {/* Item: Tiket Saya */}
                  <button onClick={() => navigate('/my-tickets')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <Ticket size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Tiket Saya</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                  {/* Item: Notifikasi */}
                  <button onClick={() => navigate('/notifications')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <Bell size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Notifikasi</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                </div>
              )}
            </div>

            {/* Accordion 2: Pengaturan */}
            <div className="w-full bg-white border border-gray-100 rounded-[16px] shadow-sm p-[20px] flex flex-col transition-all">
              {/* Header */}
              <button 
                onClick={() => toggleAccordion('pengaturan')}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-[16px]">
                  <Settings size={22} className="text-black" strokeWidth={2.5} />
                  <span className="font-medium text-[15px] text-black tracking-tight">Akun & Pengaturan</span>
                </div>
                <ChevronDown 
                  size={20} 
                  className={`text-black transition-transform duration-300 ${openAccordion === 'pengaturan' ? 'rotate-180' : ''}`} 
                  strokeWidth={2.5} 
                />
              </button>

              {/* Content */}
              {openAccordion === 'pengaturan' && (
                <div className="mt-[16px] bg-[#F3F4F6] rounded-[16px] p-[16px] flex flex-col gap-[16px] animate-in fade-in slide-in-from-top-2 duration-200">
                  
                  {/* Item: Detail Profil */}
                  <button onClick={() => navigate('/edit-profile')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <User size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Detail Profil</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                  {/* Item: Tema */}
                  <button onClick={() => navigate('/theme')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <Moon size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Tema</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                  {/* Item: Bahasa */}
                  <button onClick={() => navigate('/language')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <Globe size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Bahasa</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                </div>
              )}
            </div>

            {/* Accordion 3: Informasi */}
            <div className="w-full bg-white border border-gray-100 rounded-[16px] shadow-sm p-[20px] flex flex-col transition-all">
              {/* Header */}
              <button 
                onClick={() => toggleAccordion('informasi')}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-[16px]">
                  <Info size={22} className="text-black" strokeWidth={2.5} />
                  <span className="font-medium text-[15px] text-black tracking-tight">Informasi</span>
                </div>
                <ChevronDown 
                  size={20} 
                  className={`text-black transition-transform duration-300 ${openAccordion === 'informasi' ? 'rotate-180' : ''}`} 
                  strokeWidth={2.5} 
                />
              </button>

              {/* Content */}
              {openAccordion === 'informasi' && (
                <div className="mt-[16px] bg-[#F3F4F6] rounded-[16px] p-[16px] flex flex-col gap-[16px] animate-in fade-in slide-in-from-top-2 duration-200">
                  
                  {/* Item: Bantuan & FAQ */}
                  <button onClick={() => navigate('/help')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <HelpCircle size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Bantuan & FAQ</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                  {/* Item: Tentang */}
                  <button onClick={() => navigate('/about')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <Book size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Tentang</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                  {/* Item: Hubungi Kami */}
                  <button onClick={() => navigate('/contact')} className="flex items-center justify-between w-full hover:opacity-80 transition">
                    <div className="flex items-center gap-[16px]">
                      <Phone size={18} className="text-[#C1121F]" strokeWidth={2.5} />
                      <span className="font-medium text-[13px] text-black tracking-tight">Hubungi Kami</span>
                    </div>
                    <div className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shadow-sm">
                      <ChevronRight size={14} className="text-black" strokeWidth={3} />
                    </div>
                  </button>

                </div>
              )}
            </div>

            {/* Keluar Button */}
            <button onClick={() => navigate('/login')} className="w-full bg-white border border-gray-100 rounded-[16px] shadow-sm p-[20px] flex items-center justify-between hover:shadow-md hover:border-gray-200 transition-all active:scale-[0.98]">
              <div className="flex items-center gap-[16px]">
                <LogOut size={22} className="text-black" strokeWidth={2.5} />
                <span className="font-medium text-[15px] text-black tracking-tight">Keluar</span>
              </div>
              <ChevronRight size={20} className="text-black" strokeWidth={2.5} />
            </button>

          </div>

        </div>

      </div>
      <BottomNav />
    </div>
  )
}
