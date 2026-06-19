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
    <div className="flex flex-col min-h-screen bg-white px-6 pt-16 pb-10">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-black text-gray-900 mb-2">Buat Akun</h1>
        <p className="text-gray-400 text-xs px-4 leading-relaxed">
          Isi form di bawah ini atau daftar dengan akun sosial Anda
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleRegister} className="space-y-4 mb-6">
        <div>
          <label className="text-[10px] font-bold text-gray-900 mb-1.5 block">Nama</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Reza Maulana"
            className="input-field py-3 text-xs bg-gray-100 border-transparent rounded-lg"
            required
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-gray-900 mb-1.5 block">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="rezamaulana@gmail.com"
            className="input-field py-3 text-xs bg-gray-100 border-transparent rounded-lg"
            required
          />
        </div>
        <div>
          <label className="text-[10px] font-bold text-gray-900 mb-1.5 block">Kata Sandi</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="input-field py-3 text-xs bg-gray-100 border-transparent rounded-lg pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#EF3E42] text-white font-bold py-3.5 rounded-full text-sm hover:bg-[#d63437] transition shadow-md"
          >
            {loading ? 'Memproses...' : 'Daftar'}
          </button>
        </div>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3 mb-6 px-4">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-[10px] text-gray-400 font-bold">Atau</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Social Buttons */}
      <div className="flex gap-3 mb-8">
        <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-full transition-all text-xs">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#1877F2">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Facebook
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-full transition-all text-xs">
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google
        </button>
      </div>

      {/* Login link */}
      <p className="text-center text-xs text-gray-500 mt-auto">
        Sudah punya akun?{' '}
        <Link to="/login" className="text-gray-900 font-bold hover:underline">
          Masuk
        </Link>
      </p>

      {/* Bottom indicator line */}
      <div className="w-32 h-1 bg-gray-900 rounded-full mx-auto mt-6" />
    </div>
  )
}
