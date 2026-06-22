import iconLogout from '../assets/iconlogout.png'

interface CancelTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function CancelTransactionModal({ isOpen, onClose, onConfirm }: CancelTransactionModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-[24px] bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-[340px] rounded-[32px] p-[32px] relative overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        
        {/* Background Decorators */}
        {/* Top Left Red Shape */}
        <div className="absolute -top-[40px] -left-[60px] w-[200px] h-[80px] bg-[#E61C38] rotate-[-20deg] z-0"></div>
        
        {/* Top Right Black Ring */}
        <div className="absolute -top-[50px] -right-[40px] w-[100px] h-[100px] rounded-full border-[24px] border-black z-0"></div>
        
        {/* Bottom Left Black Ring */}
        <div className="absolute -bottom-[50px] -left-[50px] w-[120px] h-[120px] rounded-full border-[28px] border-black z-0"></div>
        
        {/* Bottom Right Red Shape */}
        <div className="absolute -bottom-[60px] -right-[50px] w-[180px] h-[120px] bg-[#E61C38] rotate-[45deg] z-0"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center mt-[16px]">
          {/* Icon Box */}
          <div className="mb-[24px]">
             <img src={iconLogout} alt="Icon" className="w-[64px] h-[64px] object-contain drop-shadow-md" />
          </div>

          <h3 className="font-bold text-[18px] text-black leading-snug mb-[32px] px-[8px]">
            Apakah Anda yakin ingin membatalkan transaksi ini?
          </h3>

          <div className="w-full flex items-center gap-[12px]">
            <button 
              onClick={onConfirm}
              className="flex-1 bg-[#E61C38] text-white font-bold py-[14px] rounded-full text-[15px] hover:bg-[#d90429] transition active:scale-95 shadow-md"
            >
              Ya
            </button>
            <button 
              onClick={onClose}
              className="flex-1 bg-white border-[2px] border-[#E61C38] text-black font-bold py-[14px] rounded-full text-[15px] hover:bg-red-50 transition active:scale-95"
            >
              Tidak
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
