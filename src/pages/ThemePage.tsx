import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Moon } from 'lucide-react'

export default function ThemePage() {
  const navigate = useNavigate()
  const [isDarkMode, setIsDarkMode] = useState(false)

  return (
    <div className={`flex flex-col min-h-screen font-['Inter',sans-serif] transition-colors duration-300 ${isDarkMode ? 'bg-[#1A1A1A]' : 'bg-white'}`}>
      
      {/* ── HEADER ── */}
      <header className="relative flex items-center px-[24px] pt-[16px] pb-[16px] w-full">
        <button
          onClick={() => navigate(-1)}
          className={`w-[40px] h-[40px] rounded-full flex items-center justify-center shadow-sm active:scale-95 transition-all ${isDarkMode ? 'bg-transparent border border-gray-600' : 'bg-white border border-gray-200'}`}
        >
          <ArrowLeft size={20} className={isDarkMode ? 'text-white' : 'text-black'} />
        </button>
        <h1 className={`flex-1 text-center font-bold text-[18px] pr-[40px] ${isDarkMode ? 'text-white' : 'text-black'}`}>
          Tema
        </h1>
      </header>

      {/* ── CONTENT ── */}
      <div className="px-[24px] mt-[20px]">
        
        <div className={`w-full border rounded-[16px] shadow-sm p-[16px] flex items-center justify-between transition-colors duration-300 ${isDarkMode ? 'bg-[#222222] border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center gap-[16px]">
            <Moon size={22} className={isDarkMode ? 'text-[#C1121F]' : 'text-black'} fill={isDarkMode ? '#C1121F' : 'none'} strokeWidth={2.5} />
            <span className={`font-medium text-[15px] tracking-tight ${isDarkMode ? 'text-white' : 'text-black'}`}>Dark Mode</span>
          </div>
          
          {/* Toggle Switch */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`w-[50px] h-[28px] rounded-full p-[2px] transition-colors duration-300 ease-in-out flex items-center ${isDarkMode ? 'bg-[#C1121F] justify-end' : 'bg-white border-[2px] border-gray-200 justify-start'}`}
          >
            <div className={`w-[24px] h-[24px] rounded-full shadow-sm transition-transform duration-300 ease-in-out ${isDarkMode ? 'bg-white' : 'bg-black'}`}></div>
          </button>
        </div>

      </div>
    </div>
  )
}
