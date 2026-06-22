import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, MapPin, Send } from 'lucide-react'

export default function ContactPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif]">
      {/* ── HEADER ── */}
      <header className="relative flex items-center px-[24px] pt-[16px] pb-[16px] w-full border-b border-gray-100 shadow-sm sticky top-0 bg-white z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] rounded-full flex items-center justify-center bg-white border border-gray-200 shadow-sm active:scale-95 transition-all"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">
          Hubungi Kami
        </h1>
      </header>

      {/* ── CONTENT ── */}
      <div className="px-[24px] py-[24px] pb-[40px]">
        <h2 className="font-black text-[22px] tracking-tight text-black mb-[4px]">Pusat Bantuan</h2>
        <p className="text-[13px] text-gray-500 mb-[32px]">Hubungi kami melalui salah satu saluran di bawah ini. Tim kami akan segera merespon pesan Anda.</p>

        {/* Contact Methods */}
        <div className="space-y-[16px] mb-[32px]">
          <div className="flex items-center gap-[16px] p-[16px] border border-gray-200 rounded-[16px] shadow-sm bg-white">
            <div className="w-[40px] h-[40px] rounded-full bg-red-50 text-[#C1121F] flex items-center justify-center shrink-0">
              <Phone size={20} />
            </div>
            <div>
              <p className="text-[12px] text-gray-500 font-medium">Telepon / WhatsApp</p>
              <p className="font-bold text-[14px] text-black">+62 811 2345 6789</p>
            </div>
          </div>
          
          <div className="flex items-center gap-[16px] p-[16px] border border-gray-200 rounded-[16px] shadow-sm bg-white">
            <div className="w-[40px] h-[40px] rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Mail size={20} />
            </div>
            <div>
              <p className="text-[12px] text-gray-500 font-medium">Email Support</p>
              <p className="font-bold text-[14px] text-black">support@bolatix.id</p>
            </div>
          </div>
          
          <div className="flex items-center gap-[16px] p-[16px] border border-gray-200 rounded-[16px] shadow-sm bg-white">
            <div className="w-[40px] h-[40px] rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-[12px] text-gray-500 font-medium">Kantor Pusat</p>
              <p className="font-bold text-[14px] text-black line-clamp-1">Gedung Olahraga Lt.3, Jakarta Selatan</p>
            </div>
          </div>
        </div>

        {/* Direct Message Form */}
        <div className="bg-gray-50 p-[20px] rounded-[20px] border border-gray-100">
          <h3 className="font-bold text-[15px] text-black mb-[16px]">Kirim Pesan Langsung</h3>
          
          <form className="space-y-[16px]" onSubmit={(e) => { e.preventDefault(); alert('Pesan berhasil terkirim!'); }}>
            <div>
              <label className="block text-[12px] font-bold text-gray-700 mb-[6px]">Nama Lengkap</label>
              <input 
                type="text" 
                placeholder="Masukkan nama Anda"
                className="w-full border border-gray-200 rounded-[12px] px-[16px] py-[12px] text-[14px] focus:outline-none focus:border-[#C1121F] bg-white shadow-sm"
                required
              />
            </div>
            
            <div>
              <label className="block text-[12px] font-bold text-gray-700 mb-[6px]">Pesan atau Kendala</label>
              <textarea 
                placeholder="Ceritakan detail kendala yang Anda alami..."
                rows={4}
                className="w-full border border-gray-200 rounded-[12px] px-[16px] py-[12px] text-[14px] focus:outline-none focus:border-[#C1121F] bg-white shadow-sm resize-none"
                required
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="w-full bg-[#C1121F] text-white font-bold text-[15px] py-[14px] rounded-full shadow-md flex items-center justify-center gap-[8px] hover:bg-red-800 transition-colors active:scale-[0.98]"
            >
              Kirim Pesan
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
