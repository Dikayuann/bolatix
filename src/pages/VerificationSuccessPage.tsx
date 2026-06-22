import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function VerificationSuccessPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from

  useEffect(() => {
    const timer = setTimeout(() => {
      if (from === 'forgot-password') {
        navigate('/reset-password')
      } else {
        navigate('/home')
      }
    }, 2000)
    return () => clearTimeout(timer)
  }, [navigate, from])

  const Sparkle = ({ className, style }: { className?: string, style?: React.CSSProperties }) => (
    <svg viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
      <path d="M18.7206 3.16555C20.3853 -1.05518 26.3587 -1.05518 28.0233 3.16555L31.6262 12.3009C32.1344 13.5895 33.1545 14.6095 34.4431 15.1177L43.5784 18.7206C47.7991 20.3853 47.7991 26.3587 43.5784 28.0233L34.4431 31.6262C33.1545 32.1344 32.1344 33.1545 31.6262 34.4431L28.0233 43.5784C26.3587 47.7991 20.3853 47.7991 18.7206 43.5784L15.1177 34.4431C14.6095 33.1545 13.5895 32.1344 12.3009 31.6262L3.16555 28.0233C-1.05518 26.3587 -1.05518 20.3853 3.16555 18.7206L12.3009 15.1177C13.5895 14.6095 14.6095 13.5895 15.1177 12.3009L18.7206 3.16555Z" fill="#FFC107"/>
    </svg>
  )

  const CheckmarkBadge = () => (
    <svg viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[132px] h-[132px] animate-scale-in">
      <path fillRule="evenodd" clipRule="evenodd" d="M132 66C132 102.452 102.452 132 66 132C29.5482 132 0 102.452 0 66C0 29.5482 29.5482 0 66 0C102.452 0 132 29.5482 132 66ZM92.598 46.002C93.525 46.9301 94.0456 48.1882 94.0456 49.5C94.0456 50.8118 93.525 52.0699 92.598 52.998L59.598 85.998C58.6699 86.925 57.4118 87.4456 56.1 87.4456C54.7882 87.4456 53.5301 86.925 52.602 85.998L39.402 72.798C38.9157 72.3448 38.5256 71.7983 38.255 71.1911C37.9845 70.584 37.839 69.9285 37.8273 69.2638C37.8156 68.5992 37.9378 67.939 38.1868 67.3226C38.4357 66.7063 38.8063 66.1464 39.2763 65.6763C39.7464 65.2063 40.3063 64.8357 40.9227 64.5868C41.539 64.3378 42.1992 64.2156 42.8638 64.2273C43.5285 64.239 44.184 64.3845 44.7912 64.655C45.3983 64.9256 45.9448 65.3157 46.398 65.802L56.1 75.504L70.851 60.753L85.602 46.002C86.5301 45.075 87.7882 44.5544 89.1 44.5544C90.4118 44.5544 91.6699 45.075 92.598 46.002Z" fill="#D90429"/>
    </svg>
  )

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="w-full relative h-full min-h-screen bg-white overflow-hidden flex flex-col items-center justify-center">
        
        {/* Exact Background Geometric Shapes from Figma */}
        <div className="absolute h-[1275px] left-[calc(50%-365px)] top-[-191px] w-[787px] z-0 pointer-events-none">
          <svg preserveAspectRatio="none" width="100%" height="100%" overflow="visible" viewBox="0 0 787.472 1274.99" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g id="Illustrator">
              <rect id="Rectangle 8" x="195.557" y="769.403" width="604.565" height="252.509" transform="rotate(27.8361 195.557 769.403)" fill="#D90429"/>
              <rect id="Rectangle 9" x="336.072" width="532.347" height="214.696" transform="rotate(32.0113 336.072 0)" fill="black"/>
              <path id="Vector 1" d="M50.582 462.403L403.582 93.4028" stroke="#D90429" strokeWidth="140"/>
              <path id="Vector 2" d="M451.493 1089.4C430.997 1012.4 463.921 858.403 759.582 858.403" stroke="black" strokeWidth="100"/>
              <path id="Vector 3" d="M198.082 973.903C233.749 976.069 302.982 1002.2 294.582 1089.4" stroke="black" strokeWidth="70"/>
              <path id="Vector 4" d="M545.796 161.403C534.356 202.865 539.298 285.099 650.582 282.335" stroke="#D90429" strokeWidth="100"/>
            </g>
          </svg>
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center mt-[-60px]">
          <div className="relative">
            {/* Sparkles */}
            <Sparkle className="absolute top-[-25px] left-[-15px] w-[64px] h-[64px] animate-pulse" />
            <Sparkle className="absolute top-[25px] left-[-50px] w-[45px] h-[45px] animate-pulse" style={{ animationDelay: '150ms' }} />
            <Sparkle className="absolute bottom-[-15px] right-[-25px] w-[52px] h-[52px] animate-pulse" style={{ animationDelay: '300ms' }} />
            <Sparkle className="absolute bottom-[25px] right-[-50px] w-[45px] h-[45px] animate-pulse" style={{ animationDelay: '450ms' }} />

            {/* Main Red Circle Checkmark (Exact Figma SVG) */}
            <div className="flex items-center justify-center">
              <CheckmarkBadge />
            </div>
          </div>

          <h1 className="text-[26px] font-semibold text-black mt-[35px] animate-fade-in-up">
            Verifikasi Berhasil!
          </h1>
        </div>

      </div>
    </div>
  )
}

