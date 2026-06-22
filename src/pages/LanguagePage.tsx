import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import indonesiaFlag from '../assets/indonesia.png'

export default function LanguagePage() {
  const navigate = useNavigate()
  const [selectedLanguage, setSelectedLanguage] = useState('id')

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif]">
      
      {/* ── HEADER ── */}
      <header className="relative flex items-center px-[24px] pt-[16px] pb-[16px] w-full">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm active:scale-95 transition-all"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">
          Pilih Bahasa
        </h1>
      </header>

      {/* ── CONTENT ── */}
      <div className="px-[24px] mt-[20px] flex flex-col gap-[16px]">
        
        {/* Indonesian */}
        <button 
          onClick={() => setSelectedLanguage('id')}
          className={`w-full bg-white border rounded-[16px] shadow-sm p-[16px] flex items-center justify-between transition-all ${selectedLanguage === 'id' ? 'border-[#C1121F]' : 'border-gray-200 hover:border-gray-300'}`}
        >
          <div className="flex items-center gap-[16px]">
            <div className="w-[32px] h-[24px] rounded-[4px] overflow-hidden border border-gray-100 flex items-center justify-center bg-gray-50 shrink-0">
              <img src={indonesiaFlag} alt="ID" className="w-full h-full object-cover" />
            </div>
            <span className="font-medium text-[14px] text-black tracking-tight">Bahasa Indonesia (ID)</span>
          </div>
          <div className={`w-[20px] h-[20px] rounded-full border-[2px] flex items-center justify-center transition-colors ${selectedLanguage === 'id' ? 'border-[#C1121F]' : 'border-gray-400'}`}>
            {selectedLanguage === 'id' && <div className="w-[10px] h-[10px] rounded-full bg-[#C1121F]"></div>}
          </div>
        </button>

        {/* English */}
        <button 
          onClick={() => setSelectedLanguage('en')}
          className={`w-full bg-white border rounded-[16px] shadow-sm p-[16px] flex items-center justify-between transition-all ${selectedLanguage === 'en' ? 'border-[#C1121F]' : 'border-gray-200 hover:border-gray-300'}`}
        >
          <div className="flex items-center gap-[16px]">
            <div className="w-[32px] h-[24px] rounded-[4px] overflow-hidden border border-gray-100 flex items-center justify-center bg-gray-50 shrink-0 text-[20px] leading-none">
              🇺🇸
            </div>
            <span className="font-medium text-[14px] text-black tracking-tight">English (EN)</span>
          </div>
          <div className={`w-[20px] h-[20px] rounded-full border-[2px] flex items-center justify-center transition-colors ${selectedLanguage === 'en' ? 'border-[#C1121F]' : 'border-gray-400'}`}>
            {selectedLanguage === 'en' && <div className="w-[10px] h-[10px] rounded-full bg-[#C1121F]"></div>}
          </div>
        </button>

      </div>
    </div>
  )
}
