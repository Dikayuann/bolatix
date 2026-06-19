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
      {/* Top-left red diagonal */}
      <div className="absolute -top-16 -left-16 w-48 h-48 bg-[#EF3E42] rounded-full" />
      {/* Top-right black arc */}
      <div className="absolute -top-10 right-0 w-36 h-36 bg-black rounded-full" />
      {/* Top-right small red */}
      <div className="absolute top-0 -right-8 w-20 h-20 bg-[#EF3E42] rounded-full" />

      {/* Bottom-left black arc */}
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black rounded-full" />
      {/* Bottom-right red */}
      <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-[#EF3E42] rounded-full" />
      {/* Bottom-right small black */}
      <div className="absolute bottom-20 -right-4 w-16 h-16 bg-black rounded-full" />
      {/* Bottom-left white overlay circle */}
      <div className="absolute -bottom-6 left-8 w-24 h-24 bg-white rounded-full opacity-30" />

      {/* Logo center */}
      <div className="relative z-10 animate-scale-in flex items-center justify-center">
        <img
          src={logoMain}
          alt="Bolatix"
          style={{
            width: '200px',
            imageRendering: '-webkit-optimize-contrast',
          }}
          className="object-contain"
        />
      </div>

      {/* Bottom tagline */}
      <p className="absolute bottom-10 text-gray-400 text-sm z-10 animate-fade-in" style={{ animationDelay: '0.5s' }}>
        PT. Creative Minds
      </p>
    </div>
  )
}
