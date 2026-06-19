import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const slides = [
  {
    id: 1,
    illustration: (
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div className="absolute inset-0 bg-gray-100 rounded-[40%] rotate-12" />
        {/* Stars */}
        <span className="absolute top-2 left-4 text-yellow-400 text-2xl">⭐</span>
        <span className="absolute top-0 right-8 text-yellow-400 text-xl">⭐</span>
        <span className="absolute bottom-4 left-8 text-yellow-400 text-xl">⭐</span>
        <span className="absolute bottom-2 right-4 text-yellow-400 text-2xl">⭐</span>
        {/* Tickets */}
        <div className="relative z-10 flex items-center">
          <div className="w-20 h-28 bg-[#EF3E42] rounded-2xl rotate-[-15deg] shadow-lg flex items-center justify-center">
            <div className="w-5 h-5 bg-white rounded-full opacity-60" />
          </div>
          <div className="w-20 h-28 bg-black rounded-2xl rotate-[10deg] -ml-8 shadow-lg flex items-center justify-center">
            <div className="w-5 h-5 bg-white rounded-full opacity-30" />
          </div>
        </div>
      </div>
    ),
    title: 'Pesan Tiket Sepak Bola Lebih Mudah',
    desc: 'Temukan pertandingan favoritmu, kapan pun dan di mana pun.',
  },
  {
    id: 2,
    illustration: (
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div className="absolute inset-0 bg-gray-100 rounded-[40%]" />
        {/* Ticket card */}
        <div className="relative z-10">
          <div className="w-28 h-36 bg-[#EF3E42] rounded-2xl shadow-xl flex items-center justify-center relative">
            <span className="text-white text-5xl">🎟️</span>
            {/* Green check badge */}
            <div className="absolute -top-3 -right-3 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">✓</span>
            </div>
          </div>
          {/* Seat icon */}
          <div className="absolute -bottom-2 -right-6 w-14 h-14 bg-gray-800 rounded-xl flex items-center justify-center">
            <span className="text-white text-2xl">💺</span>
          </div>
        </div>
      </div>
    ),
    title: 'Pilih Tempat Duduk Sesukamu',
    desc: 'Lihat peta stadion dan tentukan tempat strategis untuk nonton.',
  },
  {
    id: 3,
    illustration: (
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div className="absolute inset-0 bg-gray-100 rounded-[40%] -rotate-6" />
        <div className="relative z-10 flex items-end gap-2">
          {/* Money/cash */}
          <div className="relative">
            <div className="w-24 h-16 bg-[#EF3E42] rounded-xl shadow-lg flex items-center justify-center rotate-[-10deg]">
              <span className="text-white text-3xl font-black">💵</span>
            </div>
          </div>
          {/* Shield */}
          <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center shadow-xl -mb-2">
            <span className="text-white text-2xl font-bold">✓</span>
          </div>
        </div>
      </div>
    ),
    title: 'Pembayaran Aman & Praktis',
    desc: 'Transaksi cepat dengan berbagai metode pembayaran yang aman.',
  },
]

export default function OnboardingPage() {
  const [current, setCurrent] = useState(0)
  const navigate = useNavigate()

  const handleNext = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1)
    } else {
      navigate('/home')
    }
  }

  return (
    <div className="flex flex-col h-screen bg-white px-6 pb-10 pt-16">
      {/* Illustration */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div key={current} className="animate-scale-in mb-10">
          {slides[current].illustration}
        </div>

        {/* Dots */}
        <div className="flex gap-2 mb-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-6 bg-[#EF3E42]' : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Text */}
        <div key={`text-${current}`} className="text-center animate-slide-up">
          <h1 className="text-2xl font-black text-gray-900 mb-3 leading-snug">
            {slides[current].title}
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            {slides[current].desc}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button onClick={handleNext} className="btn-primary">
          {current === slides.length - 1 ? 'Mulai Sekarang' : 'Berikutnya'}
        </button>
        <button
          onClick={() => navigate('/home')}
          className="btn-ghost w-full"
        >
          Lewati
        </button>
      </div>
    </div>
  )
}
