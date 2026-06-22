import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import logoMain from '../assets/Logo.png'

export default function SplashPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => navigate('/onboarding'), 2500)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden flex flex-col items-center justify-center">
      {/* Background Shapes based on Screenshot */}
      {/* Top Left Red Polygon */}
      <div className="absolute top-0 left-0 w-full h-full" style={{ clipPath: 'polygon(0 0, 50% 0, 0 45%)', backgroundColor: '#ef233c' }} />
      {/* Top Left Black Polygon */}
      <div className="absolute top-0 left-0 w-full h-[45%]" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 20%, 0 45%)', backgroundColor: '#000' }} />
      {/* Top Right Red Circle */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#ef233c] rounded-full" />
      
      {/* Bottom Right Black Circle */}
      <div className="absolute -bottom-24 -right-12 w-80 h-80 bg-black rounded-full" />
      {/* Bottom Right Red Circle overlapping black */}
      <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-[#ef233c] rounded-full" />
      {/* Bottom Left Red Polygon */}
      <div className="absolute bottom-0 left-0 w-full h-[40%]" style={{ clipPath: 'polygon(0 40%, 60% 100%, 0 100%)', backgroundColor: '#ef233c' }} />
      {/* Bottom Left Black Circle */}
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-black rounded-full" />

      {/* Logo center */}
      <div className="relative z-10 animate-scale-in flex items-center justify-center">
        <img
          src={logoMain}
          alt="Bolatix"
          style={{ width: '200px' }}
          className="object-contain"
        />
      </div>

      {/* Bottom tagline */}
      <p className="absolute bottom-12 text-white text-[13px] font-medium z-10 animate-fade-in text-center w-full" style={{ animationDelay: '0.5s' }}>
        PT. Creative Minds
      </p>
    </div>
  )
}
