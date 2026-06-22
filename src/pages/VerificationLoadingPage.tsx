import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import logo1 from '../assets/logo1.png'

export default function VerificationLoadingPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/verification-success', { state: { from } })
    }, 2000)
    return () => clearTimeout(timer)
  }, [navigate, from])

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full flex flex-col items-center justify-center relative h-full min-h-screen">
        
        {/* Logo Loading Animation */}
        <div className="relative mb-[52px]">
          <div className="absolute inset-0 bg-red-600/20 rounded-full animate-ping" />
          <div className="w-[120px] h-[120px] bg-white rounded-full flex items-center justify-center shadow-lg relative z-10 p-[20px]">
            <img src={logo1} alt="Bolatix" className="w-full h-auto object-contain animate-pulse" />
          </div>
        </div>

        {/* Text */}
        <h1 className="text-[24px] font-bold text-black tracking-[-0.24px]">
          Proses Verifikasi
        </h1>

      </div>
    </div>
  )
}
