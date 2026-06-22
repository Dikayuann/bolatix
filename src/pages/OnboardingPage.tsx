import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import onboarding1 from '../assets/onboarding_1.png'
import onboarding2 from '../assets/onboarding_2.png'
import onboarding3 from '../assets/onboarding_3.png'

const slides = [
  {
    illustration: onboarding1,
    title: 'Pesan Tiket Sepak Bola\nLebih Mudah',
    subtitle: 'Temukan pertandingan favoritmu,\nkapan pun dan di mana pun.',
  },
  {
    illustration: onboarding2,
    title: 'Pilih Tempat Duduk\nSesukamu',
    subtitle: 'Lihat peta stadion dan tentukan\ntempat strategis untuk nonton.',
  },
  {
    illustration: onboarding3,
    title: 'Pembayaran\nAman & Praktis',
    subtitle: 'Transaksi cepat dengan berbagai\nmetode pembayaran yang aman.',
  },
]

export default function OnboardingPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const navigate = useNavigate()

  const nextSlide = () => {
    if (currentSlide < 2) setCurrentSlide(currentSlide + 1)
    else navigate('/login')
  }

  const slide = slides[currentSlide]

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full relative min-h-[852px] h-screen bg-white overflow-y-auto flex flex-col items-center py-[100px]">
        
        {/* Images */}
        <div className="w-full max-w-[327px] aspect-square flex-shrink-0 mb-[24px]">
          <img 
            key={currentSlide}
            src={slide.illustration} 
            alt="Onboarding" 
            className="w-full h-full object-contain animate-scale-in"
          />
        </div>

        {/* Texts & Pagination Container */}
        <div className="w-full px-[32px] max-w-[500px] flex flex-col items-center mb-[40px]">
          <h2 className="text-[24px] font-bold text-black text-center leading-[32px] tracking-[-0.24px] mb-[7px] whitespace-pre-line animate-fade-in-up">
            {slide.title}
          </h2>
          <p className="text-[14px] text-[#666] text-center font-medium leading-[20px] tracking-[-0.28px] mb-[24px] whitespace-pre-line animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            {slide.subtitle}
          </p>
          
          {/* Slider Pagination */}
          <div className="flex justify-center gap-[8px] animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                className={`h-[8px] rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'w-[24px] bg-[#ef233c]' : 'w-[8px] bg-[#E0E0E0]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="w-full max-w-[329px] px-[16px] animate-fade-in-up mt-auto" style={{ animationDelay: '300ms' }}>
          {currentSlide === 2 ? (
            <button 
              onClick={nextSlide}
              className="w-full h-[48px] bg-[#ef233c] hover:bg-[#d61e33] text-white font-bold text-[16px] rounded-[8px] transition-colors shadow-lg active:scale-95"
            >
              Mulai Sekarang
            </button>
          ) : (
            <div className="flex flex-col gap-[16px]">
              <button 
                onClick={nextSlide}
                className="w-full h-[48px] bg-[#ef233c] hover:bg-[#d61e33] text-white font-bold text-[16px] rounded-[8px] transition-colors shadow-lg active:scale-95"
              >
                Berikutnya
              </button>
              <button 
                onClick={() => navigate('/login')}
                className="w-full h-[48px] bg-white text-black font-bold text-[16px] rounded-[8px] transition-colors hover:bg-gray-50 active:scale-95"
              >
                Lewati
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
