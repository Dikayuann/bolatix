import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function OTPPage() {
  const [otp, setOtp] = useState(['', '', '', ''])
  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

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
    navigate('/verification-loading', { state: { from } })
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full px-[32px] pt-[24px] pb-[155px] flex flex-col relative h-full min-h-screen">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[rgba(0,0,0,0.1)] hover:bg-gray-50 transition-colors mb-[98px]"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>

        {/* Title Group */}
        <div className="flex flex-col items-center text-center mb-[34px]">
          <h1 className="text-[24px] font-bold text-black mb-[17px]">
            Masukkan Kode Verifikasi
          </h1>
          <p className="text-[#666] text-[14px] font-medium tracking-[-0.28px] w-[238px]">
            Silahkan masukkan 4 digit kode yang dikirimkan ke <span className="font-bold">example@gmail.com</span>
          </p>
        </div>

        {/* OTP Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-grow relative">
          
          <div className="flex justify-center gap-[24px] mb-[44px]">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={inputRefs[index]}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-[54px] h-[54px] bg-[#f4f4f4] rounded-[10px] text-center text-[24px] font-bold text-black focus:outline-none focus:ring-2 focus:ring-[#ef233c] focus:bg-white transition-all shadow-[0_2px_4px_rgba(0,0,0,0.05)]"
              />
            ))}
          </div>

          <div className="text-center flex flex-col items-center gap-[12px] mb-8">
            <p className="text-[14px] text-[#666] font-medium">Belum mendapatkan kode OTP?</p>
            <button type="button" className="text-[#1877F2] text-[14px] font-bold hover:underline">
              Kirimkan kode ulang
            </button>
          </div>

          {/* Submit Button */}
          <div className="mt-auto w-full">
            <button
              type="submit"
              disabled={otp.some(d => d === '')}
              className="w-full bg-[#ef233c] h-[43px] flex items-center justify-center rounded-[30px] hover:bg-[#d61e33] transition-colors disabled:opacity-50"
            >
              <span className="text-[18px] font-bold text-white tracking-[-0.18px]">
                Berikut
              </span>
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}

