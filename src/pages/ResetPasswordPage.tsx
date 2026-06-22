import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'

export default function ResetPasswordPage() {
  const [showPassword1, setShowPassword1] = useState(false)
  const [showPassword2, setShowPassword2] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { 
      setLoading(false)
      // Setelah reset berhasil, kembali ke halaman login
      navigate('/login') 
    }, 1200)
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full max-w-[393px] mx-auto px-[32px] pt-[24px] pb-10 flex flex-col relative h-full min-h-screen">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[rgba(0,0,0,0.1)] hover:bg-gray-50 transition-colors mb-[50px]"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>

        {/* Title Group */}
        <div className="flex flex-col items-center text-center mb-[40px]">
          <h1 className="text-[24px] font-bold text-black mb-[13px]">
            Buat Sandi Baru
          </h1>
          <p className="text-[#666] text-[14px] font-medium tracking-[-0.28px] w-[250px]">
            Sandi baru Anda harus berbeda dari kata sandi sebelumnya.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-grow">
          <div className="mb-[24px]">
            <label className="text-[15px] font-medium text-black mb-[8px] block">
              Kata Sandi Baru
            </label>
            <div className="bg-[rgba(224,224,224,0.6)] h-[42px] rounded-[10px] flex items-center px-[14px] relative">
              <input
                type={showPassword1 ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="***************"
                className="w-full bg-transparent text-[15px] font-light text-[rgba(0,0,0,0.8)] focus:outline-none pr-8"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword1(!showPassword1)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword1 ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="mb-[40px]">
            <label className="text-[15px] font-medium text-black mb-[8px] block">
              Konfirmasi Kata Sandi Baru
            </label>
            <div className="bg-[rgba(224,224,224,0.6)] h-[42px] rounded-[10px] flex items-center px-[14px] relative">
              <input
                type={showPassword2 ? 'text' : 'password'}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="***************"
                className="w-full bg-transparent text-[15px] font-light text-[rgba(0,0,0,0.8)] focus:outline-none pr-8"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword2(!showPassword2)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword2 ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !password || password !== confirmPassword}
            className="w-full bg-[#ef233c] h-[43px] flex items-center justify-center rounded-[30px] hover:bg-[#d61e33] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span className="text-[18px] font-bold text-white tracking-[-0.18px]">
                Simpan
              </span>
            )}
          </button>
        </form>

      </div>
    </div>
  )
}
