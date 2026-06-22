import { useNavigate } from 'react-router-dom'
import { ArrowLeft, UserCircle2 } from 'lucide-react'

export default function GoogleLoginPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full max-w-[393px] mx-auto bg-white min-h-screen shadow-2xl flex flex-col relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center p-4 border-b border-gray-200">
          <button onClick={() => navigate(-1)} className="text-gray-500 mr-4">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="text-[#5f6368] text-sm">Sign in with Google</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col px-6 pt-8 pb-4">
          
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-[#fff0f0] rounded-lg flex items-center justify-center text-xl">
              ✌
            </div>
          </div>

          <h1 className="text-2xl font-normal text-center text-[#202124] mb-2">
            Choose an account
          </h1>
          <p className="text-[16px] text-center text-[#202124] mb-8">
            to continue to <span className="text-[#1a73e8] font-medium">Bolatix</span>
          </p>

          <div className="border border-[#dadce0] rounded-lg overflow-hidden mb-8">
            {/* Account 1 */}
            <button 
              onClick={() => navigate('/verification-loading', { state: { from: 'login' } })}
              className="w-full flex items-center gap-3 p-4 border-b border-[#dadce0] hover:bg-gray-50 text-left transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#1a73e8] text-white flex items-center justify-center font-medium">
                A
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-[14px] font-medium text-[#3c4043]">Andi Pratama</span>
                <span className="text-[12px] text-[#5f6368]">andi.pratama@gmail.com</span>
              </div>
            </button>

            {/* Use another account */}
            <button className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 text-left transition-colors">
              <div className="w-8 h-8 flex items-center justify-center text-[#5f6368]">
                <UserCircle2 size={24} />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-[14px] font-medium text-[#3c4043]">Use another account</span>
              </div>
            </button>
          </div>

          <p className="text-[14px] text-[#5f6368] leading-relaxed mb-8">
            To continue, Google will share your name, email address, language preference, and profile picture with Bolatix. Before using this app, you can review Bolatix's <span className="text-[#1a73e8] font-medium">privacy policy</span> and <span className="text-[#1a73e8] font-medium">terms of service</span>.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-auto flex justify-between items-center p-6 bg-white">
          <select className="text-[12px] text-[#202124] bg-transparent border-none outline-none cursor-pointer">
            <option>English (United States)</option>
            <option>Bahasa Indonesia</option>
          </select>

          <div className="flex gap-4">
            <button className="text-[12px] text-[#757575] font-medium">Help</button>
            <button className="text-[12px] text-[#757575] font-medium">Privacy</button>
            <button className="text-[12px] text-[#757575] font-medium">Terms</button>
          </div>
        </div>

      </div>
    </div>
  )
}
