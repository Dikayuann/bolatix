
import { ShieldCheck, Wallet, Ticket } from 'lucide-react'

export default function ValuePropsSection() {
  return (
    <section className="px-[16px] pb-[48px] pt-[20px] bg-[#fff8f6] relative z-10 max-w-6xl mx-auto">
      <div className="flex flex-col gap-[16px]">
        
        {/* Tiket Aman & Resmi */}
        <div className="bg-[#fff0ee] border border-[#e4beb6]/50 p-[25px] rounded-[8px] flex flex-col items-start gap-[12px] shadow-sm hover:shadow-md transition-shadow">
          <div className="w-[30px] h-[30px] bg-[#ef233c] rounded-[6px] flex items-center justify-center text-white mb-1 shadow-sm">
            <ShieldCheck size={18} strokeWidth={2.5} />
          </div>
          <h3 className="font-semibold text-[20px] text-black leading-tight">
            Tiket Aman & Resmi
          </h3>
          <p className="font-normal text-[16px] text-[#ef233c] leading-[24px]">
            Kemitraan langsung dengan PSSI dan Operator Liga untuk menjamin keaslian tiket Anda.
          </p>
        </div>

        {/* Pembayaran Lengkap */}
        <div className="bg-[#fff0ee] border border-[#e4beb6]/50 p-[25px] rounded-[8px] flex flex-col items-start gap-[12px] shadow-sm hover:shadow-md transition-shadow">
          <div className="w-[30px] h-[30px] bg-[#ef233c] rounded-[6px] flex items-center justify-center text-white mb-1 shadow-sm">
            <Wallet size={18} strokeWidth={2.5} />
          </div>
          <h3 className="font-semibold text-[20px] text-black leading-tight">
            Pembayaran Lengkap
          </h3>
          <p className="font-normal text-[16px] text-[#ef233c] leading-[24px]">
            QRIS, Transfer Bank, hingga E-Wallet. Proses instan dan aman untuk semua transaksi.
          </p>
        </div>

        {/* Akses Masuk Cepat */}
        <div className="bg-[#fff0ee] border border-[#e4beb6]/50 p-[25px] rounded-[8px] flex flex-col items-start gap-[12px] shadow-sm hover:shadow-md transition-shadow">
          <div className="w-[30px] h-[30px] bg-[#ef233c] rounded-[6px] flex items-center justify-center text-white mb-1 shadow-sm">
            <Ticket size={18} strokeWidth={2.5} />
          </div>
          <h3 className="font-semibold text-[20px] text-black leading-tight">
            Akses Masuk Cepat
          </h3>
          <p className="font-normal text-[16px] text-[#ef233c] leading-[24px]">
            Gunakan E-Ticket langsung dari smartphone tanpa perlu cetak fisik di stadion.
          </p>
        </div>

      </div>
    </section>
  )
}
