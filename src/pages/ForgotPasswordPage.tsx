import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      navigate('/otp', { state: { from: 'forgot-password' } })
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full max-w-[393px] mx-auto px-[32px] pt-[24px] pb-[155px] flex flex-col relative h-full min-h-screen">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-[rgba(0,0,0,0.1)] hover:bg-gray-50 transition-colors mb-[84px]"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>

        {/* Title Group */}
        <div className="flex flex-col items-center text-center mb-[31px]">
          <h1 className="text-[24px] font-bold text-black mb-[17px]">
            Masukkan Email
          </h1>
          <p className="text-[#666] text-[14px] font-medium tracking-[-0.28px] w-[202px]">
            Silahkan masukkan email untuk mendapatkan kode OTP
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-grow relative">
          <div className="mb-8">
            <label className="text-[15px] font-medium text-black mb-[8px] block">
              Email
            </label>
            <div className="bg-[rgba(224,224,224,0.6)] h-[42px] rounded-[10px] flex items-center px-[14px]">
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-full bg-transparent text-[15px] font-light text-[rgba(0,0,0,0.8)] focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="mt-auto w-full">
            <button
              type="submit"
              disabled={!email}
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
