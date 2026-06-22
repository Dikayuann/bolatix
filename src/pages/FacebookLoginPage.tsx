import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function FacebookLoginPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-[#f0f2f5]">
      <div className="w-full max-w-[393px] mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
          <button onClick={() => navigate(-1)} className="text-gray-600">
            <ArrowLeft size={24} />
          </button>
          <div className="font-bold text-[#1877f2] text-xl">facebook</div>
          <div className="w-6" /> {/* Spacer */}
        </div>

        {/* Content */}
        <div className="flex flex-col px-4 pt-10">
          
          <div className="flex flex-col gap-4 mb-6">
            <input 
              type="text" 
              placeholder="Mobile number or email address" 
              className="w-full px-4 py-3 bg-[#f5f6f7] border border-[#ccd0d5] rounded-[6px] text-[15px] focus:outline-none focus:border-[#1877f2]"
            />
            <input 
              type="password" 
              placeholder="Password" 
              className="w-full px-4 py-3 bg-[#f5f6f7] border border-[#ccd0d5] rounded-[6px] text-[15px] focus:outline-none focus:border-[#1877f2]"
            />
          </div>

          <button 
            onClick={() => {
              // Dummy login
              navigate('/verification-loading', { state: { from: 'login' } })
            }}
            className="w-full bg-[#1877f2] text-white font-bold text-[17px] py-3 rounded-[6px] mb-4"
          >
            Log in
          </button>

          <button className="text-[#1877f2] text-[14px] font-medium text-center mb-8">
            Forgotten password?
          </button>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-[#ccd0d5]"></div>
            <div className="text-[#4b4f56] text-[13px]">or</div>
            <div className="flex-1 h-px bg-[#ccd0d5]"></div>
          </div>

          <div className="flex justify-center mb-8">
            <button className="bg-[#42b72a] text-white font-bold text-[15px] px-8 py-3 rounded-[6px]">
              Create New Account
            </button>
          </div>

        </div>
        
        {/* Footer */}
        <div className="mt-auto flex flex-col items-center justify-center p-4">
          <div className="flex gap-4 text-[#90949c] text-[12px] mb-2">
            <span>English (UK)</span>
            <span>Bahasa Indonesia</span>
            <span>Jawa</span>
          </div>
          <div className="text-[#90949c] text-[12px]">
            Meta © 2025
          </div>
        </div>

      </div>
    </div>
  )
}
