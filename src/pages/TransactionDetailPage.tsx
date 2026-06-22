import { useNavigate, useLocation } from 'react-router-dom'
import { X, HelpCircle, Calendar, ChevronRight, CheckCircle2, RotateCcw, SplitSquareHorizontal } from 'lucide-react'
import gopayIcon from '../assets/gopay.png'
import danaIcon from '../assets/dana.png'
import shopeeIcon from '../assets/shopee.png'
import qrisIcon from '../assets/qris.png'
import bniIcon from '../assets/bni.png'

export default function TransactionDetailPage() {
  const navigate = useNavigate()
  const location = useLocation()
  
  const statePayload = location.state || {}
  const match = statePayload.match
  const method = statePayload.method || 'gopay'
  const total = statePayload.total || 176615

  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number).replace('Rp', 'Rp. ')
  }

  let methodConfig = { icon: gopayIcon, name: 'GoPay', rounded: 'rounded-full' }
  if (method === 'dana') methodConfig = { icon: danaIcon, name: 'DANA', rounded: 'rounded-full' }
  if (method === 'shopee') methodConfig = { icon: shopeeIcon, name: 'Shopee Pay', rounded: 'rounded-[4px]' }
  if (method === 'qris') methodConfig = { icon: qrisIcon, name: 'QRIS', rounded: '' }
  if (method === 'bni') methodConfig = { icon: bniIcon, name: 'BNI Virtual Account', rounded: '' }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-[40px]">
      {/* ── HEADER ── */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate('/home')}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <X size={20} className="text-black" />
        </button>
        <h1 className="flex-1 font-bold text-[18px] text-black pl-[16px]">
          Detail Transaksi
        </h1>
        <button className="w-[32px] h-[32px] bg-black text-white rounded-full flex items-center justify-center shadow-sm">
           <HelpCircle size={18} />
        </button>
      </header>

      <div className="px-[24px] mt-[16px] space-y-[24px]">
        {/* Receipt Card */}
        <div className="border border-gray-200 rounded-[24px] p-[24px] shadow-sm relative overflow-hidden">
           {/* CM Logo */}
           <div className="flex justify-center mb-[16px]">
             <div className="w-[56px] h-[40px] bg-[#E0E0E0] rounded-[8px] flex items-center justify-center shadow-sm">
               <span className="font-bold text-[16px] text-black">CM</span>
             </div>
           </div>
           
           {/* Total and Merchant */}
           <div className="text-center mb-[24px]">
             <h2 className="font-bold text-[22px] text-black mb-[4px]">{formatRupiah(total)}</h2>
             <p className="text-[13px] text-gray-800">Dibayar ke PT. Creative Minds</p>
             <p className="text-[13px] text-gray-600 mt-[2px]">CM81739283819</p>
           </div>

           {/* Details Table */}
           <div>
             <h3 className="font-bold text-[15px] text-black mb-[16px]">Rincian Trasaksi</h3>
             
             <div className="space-y-[12px] mb-[24px]">
               <div className="flex justify-between items-center">
                 <span className="text-[13px] text-gray-700">Status</span>
                 <span className="text-[13px] font-bold text-[#209F59]">Berhasil</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[13px] text-gray-700">Nomor Tujuan</span>
                 <span className="text-[13px] text-black">086382738112</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[13px] text-gray-700">Tanggal</span>
                 <span className="text-[13px] text-black">5 Juni 2026, 17:00</span>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[13px] text-gray-700">Nomor Serial</span>
                 <span className="text-[13px] text-black">20100703812531</span>
               </div>
             </div>

             <div className="space-y-[12px] pt-[20px] border-t border-dashed border-gray-300">
               <div className="flex justify-between items-center">
                 <span className="text-[13px] text-gray-700">Metode Pembayaran</span>
                 <div className="flex items-center gap-[6px]">
                   <img src={methodConfig.icon} alt={methodConfig.name} className={`h-[18px] object-contain ${methodConfig.rounded}`} />
                   <span className="text-[13px] text-black font-medium">{methodConfig.name}</span>
                 </div>
               </div>
               <div className="flex justify-between items-center">
                 <span className="text-[13px] text-gray-700">Jumlah</span>
                 <span className="text-[13px] text-black">{formatRupiah(total)}</span>
               </div>
             </div>

             <div className="flex justify-between items-center pt-[20px] mt-[12px]">
                <span className="font-bold text-[16px] text-black">Total</span>
                <span className="font-bold text-[16px] text-black">{formatRupiah(total)}</span>
             </div>
           </div>

           {/* Action Buttons */}
           <div className="mt-[24px] flex gap-[12px]">
             <button 
               onClick={() => navigate('/ticket-detail', { state: { match } })}
               className="w-full bg-[#EF3E42] text-white font-bold py-[14px] rounded-full text-[15px] hover:bg-red-600 transition shadow-sm"
             >
               Lihat Tiket
             </button>
             <button className="w-full border-2 border-[#53B984] text-[#53B984] font-bold py-[14px] rounded-full text-[15px] hover:bg-green-50 transition">
               Kirim Bukti
             </button>
           </div>
        </div>

        {/* Pengingat Aktif Card */}
        <div className="border border-gray-200 rounded-[20px] p-[20px] shadow-sm">
           <div className="flex items-start gap-[16px] mb-[16px]">
              <div className="w-[40px] h-[40px] bg-[#EEF2F6] rounded-full flex items-center justify-center flex-shrink-0 relative">
                 <Calendar size={20} className="text-[#EF3E42]" />
                 <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                   <div className="w-[12px] h-[12px] bg-[#3B82F6] rounded-full flex items-center justify-center">
                      <span className="text-white text-[8px] font-bold">↻</span>
                   </div>
                 </div>
              </div>
              <div>
                <h4 className="font-bold text-[14px] text-black mb-[4px]">Pengingat Aktif</h4>
                <p className="text-[11px] text-gray-600 leading-tight pr-[20px]">
                  Kamu akan terima notifikasi sesuai tanggal kadaluarsa yang tersimpan mulai tanggal 3.
                </p>
              </div>
           </div>
           
           <div className="border border-gray-200 rounded-full py-[12px] px-[16px] flex items-center justify-between hover:bg-gray-50 cursor-pointer transition">
              <div className="flex items-center gap-[8px]">
                 <Calendar size={16} className="text-[#53B984]" />
                 <span className="text-[12px] font-medium text-gray-700">Mau ganti frekuensi? Klik di sini</span>
              </div>
              <ChevronRight size={16} className="text-[#53B984]" />
           </div>
        </div>

        {/* Status Timeline */}
        <div className="border border-gray-200 rounded-[20px] p-[24px] shadow-sm">
           <div className="relative">
             {/* Vertical Line */}
             <div className="absolute left-[11px] top-[14px] bottom-[14px] w-[2px] bg-black"></div>
             
             <div className="space-y-[24px]">
               <div className="flex items-center gap-[16px] relative z-10">
                 <CheckCircle2 size={24} className="text-[#53B984] bg-white" fill="#53B984" stroke="white" />
                 <span className="font-bold text-[14px] text-black">Transaksi sudah diproses</span>
               </div>
               <div className="flex items-center gap-[16px] relative z-10">
                 <CheckCircle2 size={24} className="text-[#53B984] bg-white" fill="#53B984" stroke="white" />
                 <span className="font-bold text-[14px] text-black">Transaksi diterima layanan</span>
               </div>
               <div className="flex items-center gap-[16px] relative z-10">
                 <CheckCircle2 size={24} className="text-[#53B984] bg-white" fill="#53B984" stroke="white" />
                 <span className="font-bold text-[14px] text-black">Transaksi Berhasil</span>
               </div>
             </div>
           </div>
        </div>

        {/* Shortcuts */}
        <div>
          <h3 className="font-bold text-[16px] text-black mb-[16px]">Shortcuts</h3>
          <div className="border border-gray-200 rounded-[20px] p-[8px] shadow-sm">
             <div className="flex items-center justify-between p-[16px] border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition rounded-t-[12px]">
               <div className="flex items-start gap-[16px]">
                  <RotateCcw size={24} className="text-black mt-[2px]" />
                  <div>
                    <h4 className="font-bold text-[14px] text-black leading-tight">Ulangin</h4>
                    <p className="text-[11px] text-gray-500 mt-[4px]">Bayar lagi untuk transaksi serupa</p>
                  </div>
               </div>
               <ChevronRight size={20} className="text-black" />
             </div>
             
             <div className="flex items-center justify-between p-[16px] hover:bg-gray-50 cursor-pointer transition rounded-b-[12px]">
               <div className="flex items-start gap-[16px]">
                  <SplitSquareHorizontal size={24} className="text-black mt-[2px]" />
                  <div>
                    <h4 className="font-bold text-[14px] text-black leading-tight">Split Bill</h4>
                    <p className="text-[11px] text-gray-500 mt-[4px]">Bagi - bagi pembayaran buat transaksi ini bareng temen - temenmu.</p>
                  </div>
               </div>
               <ChevronRight size={20} className="text-black" />
             </div>
          </div>
        </div>

      </div>
    </div>
  )
}
