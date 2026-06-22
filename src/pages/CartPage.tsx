import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, ShoppingCart } from 'lucide-react'
import type { MatchData } from '../data/matches'
import { ZONES } from '../components/Stadium3D'
import bannerImg from '../assets/banner2.png'

export default function CartPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = location.state?.match as MatchData | undefined
  const ticketCount = location.state?.ticketCount || 1
  const zoneId = location.state?.zoneId || 'tribun_utara'
  const selectedZoneData = ZONES.find(z => z.id === zoneId)
  const basePrice = selectedZoneData?.priceNum || 150000
  const subtotal = basePrice * ticketCount
  const adminFee = 16500
  const orderFee = 3340
  const insuranceFee = 4000
  const opsFee = 2775
  const total = subtotal + adminFee + orderFee + insuranceFee + opsFee

  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number).replace('Rp', 'Rp. ')
  }

  const handlePesan = () => {
    navigate('/payment-selection', { state: { match, ticketCount, zoneId, total } })
  }

  if (!match) {
    return (
      <div className="flex flex-col min-h-screen bg-white items-center justify-center p-[24px]">
        <ShoppingCart size={48} className="text-gray-300 mb-4" />
        <h2 className="text-lg font-bold text-black mb-2">Keranjang Kosong</h2>
        <p className="mb-6 text-gray-500 text-sm text-center">Belum ada tiket pertandingan yang Anda pilih.</p>
        <button onClick={() => navigate('/home')} className="bg-[#EF3E42] text-white px-6 py-3 rounded-full font-bold shadow-sm hover:bg-red-600 transition-colors">Cari Pertandingan</button>
      </div>
    )
  }

  let matchBanner = match.graphic || bannerImg
  if (match.type === 'club') {
    matchBanner = match.team1?.logo || bannerImg
  }

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-32">
      {/* Header */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">Keranjang</h1>
      </header>

      <div className="px-[24px] mt-[16px] space-y-[24px]">
        {/* Title */}
        <h2 className="text-[20px] font-black text-black leading-snug tracking-tight">
          {match.title}
        </h2>

        {/* Promo Code */}
        <div>
          <p className="text-[#EF3E42] font-medium text-[14px] mb-[8px]">Punya kode Promo?</p>
          <input 
            type="text" 
            placeholder="Masukkan Kode"
            className="w-full border border-[#EF3E42] rounded-[8px] px-[16px] py-[12px] text-[14px] text-black focus:outline-none placeholder:text-gray-500"
          />
          <p className="text-[#EF3E42] text-[12px] italic mt-[8px]">
            *Maaf, anda belum mempunyai kode promo.
          </p>
        </div>

        {/* Keranjang Belanja Details */}
        <div className="bg-[#F8F9FA] rounded-[16px] p-[20px] border border-gray-100">
          <h3 className="font-bold text-black text-[16px] mb-[16px]">Keranjang Belanja</h3>
          
          <div className="space-y-[12px]">
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-gray-700">Subtotal</span>
              <span className="text-black">{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-gray-700">Biaya Admin</span>
              <span className="text-black">{formatRupiah(adminFee)}</span>
            </div>
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-gray-700">Biaya Pemesanan</span>
              <span className="text-black">{formatRupiah(orderFee)}</span>
            </div>
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-gray-700">Biaya Asuransi</span>
              <span className="text-black">{formatRupiah(insuranceFee)}</span>
            </div>
            <div className="flex justify-between items-center text-[13px]">
              <span className="text-gray-700">Biaya Operasional</span>
              <span className="text-black">{formatRupiah(opsFee)}</span>
            </div>
            
            <div className="pt-[12px] border-t border-gray-200 mt-[12px] flex justify-between items-center">
              <span className="font-bold text-black text-[15px]">Total</span>
              <span className="font-bold text-black text-[15px]">{formatRupiah(total)}</span>
            </div>
          </div>
        </div>

        {/* Match Summary */}
        <div className="space-y-[16px]">
          <div className="flex items-center gap-[12px]">
            <div className="w-[48px] h-[48px] rounded-[8px] overflow-hidden border border-gray-100 flex-shrink-0 bg-gray-50 flex items-center justify-center">
              <img src={matchBanner} alt="Match" className={match.type === 'club' ? "w-[36px] h-[36px] object-contain" : "w-full h-full object-cover"} />
            </div>
            <div className="flex flex-col">
              <h4 className="font-bold text-[13px] text-black leading-tight mb-[4px]">{match.title}</h4>
              <p className="font-bold text-[13px] text-black">{formatRupiah(basePrice)}</p>
            </div>
          </div>

          <div className="flex justify-between items-start pt-[12px] pb-[16px]">
            <div>
              <p className="font-bold text-[14px] text-black">Tiket {selectedZoneData?.label || 'Kategori 1'}</p>
              <p className="text-[12px] text-gray-500 mt-[2px]">{ticketCount}x {formatRupiah(basePrice)}</p>
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            <div className="flex items-center gap-[12px]">
              <Calendar size={18} className="text-[#EF3E42]" strokeWidth={2.5} />
              <span className="text-[13px] text-gray-800">{match.date} - {match.time} WIB</span>
            </div>

            <div className="flex items-center gap-[12px]">
              <MapPin size={18} className="text-[#EF3E42]" strokeWidth={2.5} />
              <span className="text-[13px] text-gray-800">{match.stadium}</span>
            </div>
          </div>
        </div>

        {/* Tiket Info */}
        <div>
          <h3 className="font-bold text-black text-[15px] mb-[4px]">Tiket</h3>
          <p className="text-[13px] text-gray-700">{ticketCount}x {selectedZoneData?.label || 'Kategori 1'} {formatRupiah(basePrice)}</p>
        </div>

        {/* Pengiriman Tiket */}
        <div>
          <h3 className="font-bold text-black text-[15px] mb-[4px]">Pengiriman Tiket</h3>
          <p className="text-[13px] text-gray-700">E-Ticket - Tiket akan muncul di akun masing - masing pengguna.</p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white px-[24px] py-[20px] border-t border-gray-100 z-50">
        <button
          onClick={handlePesan}
          className="w-full py-[16px] rounded-full font-bold text-[16px] transition-all flex items-center justify-center bg-[#EF3E42] text-white hover:bg-red-600 shadow-lg active:scale-[0.98]"
        >
          Pesan
        </button>
      </div>
    </div>
  )
}
