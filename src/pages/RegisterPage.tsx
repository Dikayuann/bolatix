import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); navigate('/otp') }, 1200)
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Container aligned to widths and paddings matching Login Page */}
      <div className="w-full max-w-[393px] mx-auto px-[32px] pt-[150px] pb-10 flex flex-col relative h-full min-h-screen">
        
        {/* Title */}
        <h1 className="text-[24px] font-semibold text-black text-center mb-[13px]">
          Buat Akun
        </h1>
        
        {/* Subtitles */}
        <p className="text-[#666] text-[14px] font-medium tracking-[-0.28px] text-center mb-[36px] whitespace-pre-line">
          isi informasi Anda di bawah ini{'\n'}atau daftar dengan akun sosial Anda
        </p>

        {/* Form */}
        <form onSubmit={handleRegister} className="flex flex-col flex-grow">
          <div className="mb-[17px]">
            <label className="text-[15px] font-medium text-black mb-[8px] block">
              Nama
            </label>
            <div className="bg-[rgba(224,224,224,0.6)] h-[42px] rounded-[10px] flex items-center px-[14px]">
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Reza Maulana"
                className="w-full bg-transparent text-[15px] font-light text-[rgba(0,0,0,0.8)] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="mb-[17px]">
            <label className="text-[15px] font-medium text-black mb-[8px] block">
              Email
            </label>
            <div className="bg-[rgba(224,224,224,0.6)] h-[42px] rounded-[10px] flex items-center px-[14px]">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="rezamaulana3@gmail.com"
                className="w-full bg-transparent text-[15px] font-light text-[rgba(0,0,0,0.8)] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="mb-[36px]">
            <label className="text-[15px] font-medium text-black mb-[8px] block">
              Kata Sandi
            </label>
            <div className="bg-[rgba(224,224,224,0.6)] h-[42px] rounded-[10px] flex items-center px-[14px] relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="***************"
                className="w-full bg-transparent text-[15px] font-light text-[rgba(0,0,0,0.8)] focus:outline-none pr-8"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-[14px] top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#ef233c] h-[43px] flex items-center justify-center rounded-[30px] hover:bg-[#d61e33] transition-colors"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span className="text-[18px] font-bold text-white tracking-[-0.18px]">
                Daftar
              </span>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-[19px] mt-[46px] mb-[36px]">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-[14px] font-medium text-black">Atau</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* Social Login */}
        <div className="flex justify-between gap-[16px] mb-[46px]">
          <button 
            type="button" 
            onClick={() => navigate('/login/facebook')}
            className="flex-1 h-[40px] bg-[#e0e0e0] rounded-[15px] flex items-center justify-center gap-[8px] hover:bg-[#d4d4d4] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span className="text-[13px] font-bold text-[#102c1e]">Facebook</span>
          </button>
          
          <button 
            type="button" 
            onClick={() => navigate('/login/google')}
            className="flex-1 h-[40px] bg-[#e0e0e0] rounded-[15px] flex items-center justify-center gap-[8px] hover:bg-[#d4d4d4] transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-[13px] font-bold text-[#102c1e]">Google</span>
          </button>
        </div>

          {/* Login link */}
          <div className="flex items-center justify-center gap-1 mt-auto pb-[36px]">
            <span className="text-[13px] font-normal text-black">
              Sudah mempunyai akun?
            </span>
            <Link to="/login" className="text-[13px] font-bold text-black hover:underline">
              Masuk
            </Link>
          </div>
        </form>

      </div>
    </div>
  )
}
