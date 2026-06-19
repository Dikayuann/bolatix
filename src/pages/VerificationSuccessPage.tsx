import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'

export default function VerificationSuccessPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home')
    }, 3000)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden flex flex-col items-center justify-center">
      {/* Top-left red diagonal */}
      <div className="absolute -top-16 -left-16 w-48 h-48 bg-[#EF3E42] rotate-45 transform origin-bottom-right" />
      {/* Top-right black shape */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-black -rotate-45 transform origin-top-left translate-x-12 -translate-y-12" />
      {/* Top-right red circle */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#EF3E42] rounded-full" />

      {/* Bottom-left black circle */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-black rounded-full" />
      {/* Bottom-right red shape */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#EF3E42] transform origin-bottom-right rotate-12 translate-y-24" />

      {/* Success Icon Center */}
      <div className="relative z-10 flex flex-col items-center animate-scale-in">
        <div className="relative mb-6">
          {/* Main red circle */}
          <div className="w-24 h-24 bg-[#EF3E42] rounded-full flex items-center justify-center shadow-lg">
            <Check size={48} strokeWidth={4} className="text-white" />
          </div>
          {/* Stars */}
          <span className="absolute -top-4 -left-6 text-yellow-400 text-2xl animate-pulse">✨</span>
          <span className="absolute top-2 -right-8 text-yellow-400 text-xl animate-pulse delay-75">✨</span>
          <span className="absolute bottom-0 -right-6 text-yellow-400 text-2xl animate-pulse delay-150">✨</span>
        </div>

        <h1 className="text-xl font-black text-gray-900">Verifikasi Berhasil!</h1>
      </div>

      {/* Bottom indicator line */}
      <div className="absolute bottom-2 w-32 h-1 bg-white rounded-full z-10" />
    </div>
  )
}
