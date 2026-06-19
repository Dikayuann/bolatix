import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function OTPPage() {
  const [otp, setOtp] = useState(['', '', '', ''])
  const [loading, setLoading] = useState(false)
  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]
  const navigate = useNavigate()

  useEffect(() => {
    inputRefs[0].current?.focus()
  }, [])

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value !== '' && index < 3) {
      inputRefs[index + 1].current?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/verification-success')
    }, 1500)
  }

  return (
    <div className="flex flex-col min-h-screen bg-white px-6 pt-12 pb-10">
      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition mb-8">
        <ArrowLeft size={16} className="text-gray-700" />
      </button>

      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-xl font-black text-gray-900 mb-2">Masukkan Kode Verifikasi</h1>
        <p className="text-gray-400 text-xs px-4 leading-relaxed">
          Silakan masukkan 4 digit kode yang<br/>
          dikirimkan ke <span className="text-[#1877F2]">rezamaulana@gmail.com</span>
        </p>
      </div>

      {/* OTP Inputs */}
      <form onSubmit={handleSubmit} className="flex flex-col flex-1">
        <div className="flex justify-center gap-3 mb-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 bg-gray-200 rounded-lg text-center text-xl font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#EF3E42] focus:bg-white transition-all"
            />
          ))}
        </div>

        <div className="text-center mb-auto">
          <p className="text-xs text-gray-400 mb-1">Belum menerima kode OTP?</p>
          <button type="button" className="text-[#1877F2] text-xs font-bold hover:underline">
            Kirim kembali kode
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || otp.some(d => d === '')}
          className="w-full bg-[#EF3E42] text-white font-bold py-3.5 rounded-full text-sm hover:bg-[#d63437] transition shadow-md disabled:opacity-50 mt-8"
        >
          {loading ? 'Memverifikasi...' : 'Kirim'}
        </button>
      </form>

      {/* Bottom indicator line */}
      <div className="w-32 h-1 bg-gray-900 rounded-full mx-auto mt-6" />
    </div>
  )
}
