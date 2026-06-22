import { useNavigate } from 'react-router-dom'
import { ArrowLeft, EyeOff, Pencil } from 'lucide-react'
import indonesiaFlag from '../assets/indonesia.png'

export default function EditProfileFormPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] relative overflow-hidden">
      
      {/* ── RED ARC BACKGROUND ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[220px] bg-[#C1121F] rounded-b-[100%] z-0"></div>

      {/* ── HEADER ── */}
      <header className="relative z-10 flex items-center px-[24px] pt-[16px] pb-[16px] w-full">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] bg-white rounded-full flex items-center justify-center shadow-sm active:scale-95 transition-transform"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-white pr-[40px]">
          Edit Profil
        </h1>
      </header>

      {/* ── AVATAR & INFO ── */}
      <div className="relative z-10 flex flex-col items-center mt-[10px]">
        <div className="relative">
          <div className="w-[100px] h-[100px] rounded-full border-[5px] border-white overflow-hidden shadow-sm bg-gray-200">
            <img src="https://i.pravatar.cc/150?img=11" alt="Reza Maulana" className="w-full h-full object-cover" />
          </div>
          {/* Blue Pencil Edit Icon Overlay */}
          <button className="absolute bottom-0 right-0 w-[30px] h-[30px] bg-[#1661D6] rounded-full flex items-center justify-center border-[2.5px] border-white shadow-sm hover:bg-blue-700 transition">
            <Pencil size={14} className="text-white" strokeWidth={2.5} />
          </button>
        </div>
        <h2 className="font-bold text-[18px] text-black mt-[12px] tracking-tight">Reza Maulana</h2>
        <p className="text-[12px] text-gray-700 font-medium mt-[2px]">rezamaulana3@gmail.com</p>
      </div>

      {/* ── FORM FIELDS ── */}
      <div className="relative z-10 px-[24px] mt-[30px] flex flex-col gap-[16px] pb-[40px]">
        
        {/* Username */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[13px] font-bold text-black tracking-tight">Username</label>
          <div className="relative w-full">
            <input 
              type="text" 
              placeholder="Belum ada" 
              className="w-full border border-gray-200 rounded-[20px] px-[20px] py-[12px] text-[13px] text-black placeholder:text-gray-500 focus:outline-none focus:border-[#C1121F] bg-white shadow-sm transition"
            />
          </div>
        </div>

        {/* Nama Lengkap */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[13px] font-bold text-black tracking-tight">Nama Lengkap</label>
          <div className="relative w-full">
            <input 
              type="text" 
              defaultValue="Reza Maulana" 
              className="w-full border border-gray-200 rounded-[20px] px-[20px] py-[12px] text-[13px] text-black focus:outline-none focus:border-[#C1121F] bg-white shadow-sm transition"
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[13px] font-bold text-black tracking-tight">Email</label>
          <div className="relative w-full">
            <input 
              type="text" 
              defaultValue="rezamaulana3@gmail.com" 
              className="w-full border border-gray-200 rounded-[20px] px-[20px] py-[12px] text-[13px] text-black focus:outline-none focus:border-[#C1121F] bg-white shadow-sm transition"
            />
          </div>
        </div>

        {/* Nomor Telepon */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[13px] font-bold text-black tracking-tight">Nomor Telepon</label>
          <div className="relative w-full flex items-center border border-gray-200 rounded-[20px] bg-white shadow-sm overflow-hidden px-[20px] py-[12px] focus-within:border-[#C1121F] transition">
            <img src={indonesiaFlag} alt="ID" className="w-[24px] h-auto object-contain rounded-sm mr-[12px]" />
            <input 
              type="text" 
              placeholder="Belum ada" 
              className="w-full text-[13px] text-black placeholder:text-gray-500 focus:outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Kata Sandi */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[13px] font-bold text-black tracking-tight">Kata Sandi</label>
          <div className="relative w-full">
            <input 
              type="password" 
              defaultValue="****************" 
              className="w-full border border-gray-200 rounded-[20px] px-[20px] py-[12px] text-[13px] text-black focus:outline-none focus:border-[#C1121F] bg-white shadow-sm transition"
            />
            <button className="absolute right-[20px] top-1/2 -translate-y-1/2 text-black hover:text-gray-600 transition">
              <EyeOff size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Simpan Button */}
        <div className="mt-[24px]">
          <button 
            onClick={() => {
              alert('Profil berhasil diperbarui!');
              navigate('/edit-profile');
            }}
            className="w-full bg-[#EF3E42] text-white font-bold text-[15px] py-[14px] rounded-full shadow-md hover:bg-red-600 active:scale-[0.98] transition-all"
          >
            Simpan Perubahan
          </button>
        </div>

      </div>

    </div>
  )
}
