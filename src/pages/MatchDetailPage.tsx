import { useState, Suspense } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, ChevronDown, ChevronUp, Info } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { Stadium, ZONES, SHORT_NAMES } from '../components/Stadium3D'
import heroStadium from '../assets/hero_stadium.png'

// ─── Catatan penting data ─────────────────────────────────────────────────────
const NOTES = [
  '1 tiket berlaku untuk 1 akun Garuda ID yang terverifikasi. Data di tiket harus sesuai dengan kartu identitas asli (KTP/Paspor) saat pengecekan di pintu masuk.',
  'Anak-anak di atas usia 3 tahun atau memiliki tinggi badan lebih dari 120 cm wajib memiliki tiket sendiri dan didampingi oleh orang dewasa.',
  'E-ticket resmi akan muncul di menu "Tiket Saya" sesuai jadwal dari penyelenggara. Dilarang keras membagikan barcode/QR Code tiket kepada siapa pun.',
  'Suporter dilarang keras membawa senjata, zat ilegal, minuman beralkohol, rokok/vape, serta petasan/flare ke dalam area stadion.',
]

export default function MatchDetailPage() {
  const navigate = useNavigate()
  const [showNotes, setShowNotes] = useState(false)

  return (
    <div className="flex flex-col min-h-screen bg-white pb-32">

      {/* Header */}
      <header className="flex items-center px-4 pt-12 pb-3 bg-white sticky top-0 z-40 border-b border-gray-100">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition"
        >
          <ArrowLeft size={18} className="text-gray-800" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[15px] text-gray-900 pr-9">Detail</h1>
      </header>

      {/* Hero banner */}
      <div className="relative mx-4 mt-4 rounded-2xl overflow-hidden" style={{ height: 156 }}>
        <img src={heroStadium} alt="Stadium" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80" />

        <div className="absolute inset-0 flex flex-col items-end justify-end p-4 gap-2">
          <p className="text-[9px] font-semibold tracking-widest text-white/60 uppercase self-start">
            GARUDA CHAMPIONSHIP SERIES
          </p>
          <div className="flex items-center gap-3 self-start">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇮🇩</span>
              <span className="text-white text-[11px] font-black">INDONESIA</span>
            </div>
            <span className="text-white/60 text-xs font-bold">VS</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇲🇿</span>
              <span className="text-white text-[11px] font-black">MOZAMBIQUE</span>
            </div>
          </div>
          <p className="text-white/50 text-[10px] self-start">5 &amp; 9 Juni 2026 • GBK Jakarta</p>
        </div>
      </div>

      {/* Title block */}
      <div className="px-5 pt-4 pb-4 border-b border-gray-100">
        <h2 className="text-[17px] font-black text-gray-900 leading-snug">
          FIFA Matchday : Indonesia vs Mozambik
        </h2>
        <p className="text-[11px] text-gray-400 mt-1">Match 20:00 WIB | Indonesia vs Mozambik</p>
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-[#EF3E42]" />
            <span className="text-[11px] text-gray-600">09 Juni 2026</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={12} className="text-[#EF3E42]" />
            <span className="text-[11px] text-gray-600">GBK, Jakarta</span>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-6">

        {/* Stadion Info */}
        <div>
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Stadion</p>
          <p className="text-[13px] font-semibold text-gray-800">
            Stadion Gelora Bung Karno, Jakarta, Indonesia.
          </p>
        </div>

        {/* Stadium 3D preview */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-bold text-gray-900">Denah Tribun</p>
            <Link
              to="/select-tribun"
              className="text-[11px] font-semibold text-[#EF3E42]"
            >
              Pilih →
            </Link>
          </div>
          
          <div className="bg-[#F0F9FF] rounded-2xl overflow-hidden border border-gray-200 shadow-inner relative" style={{ height: 180 }}>
            <Canvas shadows camera={{ position: [0, 26, 32], fov: 42 }}>
              <ambientLight intensity={0.5} />
              <directionalLight 
                position={[15, 40, 25]} 
                intensity={1.2} 
                castShadow 
                shadow-mapSize={[1024, 1024]}
                shadow-camera-left={-20}
                shadow-camera-right={20}
                shadow-camera-top={20}
                shadow-camera-bottom={-20}
              />
              <Suspense fallback={null}>
                <Environment preset="city" />
                <Stadium interactive={false} />
                <ContactShadows position={[0, -0.05, 0]} opacity={0.7} scale={50} blur={2.5} far={15} />
              </Suspense>
            </Canvas>
          </div>
        </div>

        {/* Genre */}
        <div>
          <p className="text-[13px] font-bold text-gray-900 mb-2">Genre</p>
          <div className="flex gap-2">
            {['Football', 'Senior'].map(g => (
              <span key={g} className="text-[11px] border border-gray-200 text-gray-600 rounded-full px-3 py-1">
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* Status kuota */}
        <div>
          <p className="text-[13px] font-bold text-gray-900 mb-2">Status Kuota Tribun</p>
          <div className="space-y-1.5">
            {[
              { name: 'Tribun Barat',   status: 'Tersedia',      dot: '#22C55E' },
              { name: 'Tribun Utara',   status: 'Sisa 40 Kursi', dot: '#F59E0B' },
              { name: 'Tribun Timur',   status: 'Sisa 65 Kursi', dot: '#F59E0B' },
              { name: 'Tribun Selatan', status: 'Hampir Habis',  dot: '#EF4444' },
            ].map(t => (
              <div key={t.name} className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: t.dot }} />
                 <p className="text-[12px] text-gray-700">
                   <span className="font-medium">{t.name}</span>
                   <span className="text-gray-400"> · {t.status}</span>
                 </p>
              </div>
            ))}
          </div>
        </div>

        {/* Catatan penting */}
        <div className="rounded-2xl border border-gray-100 overflow-hidden">
          <button
            onClick={() => setShowNotes(v => !v)}
            className="w-full flex items-center justify-between px-4 py-3.5 bg-gray-50 hover:bg-gray-100 transition"
          >
            <div className="flex items-center gap-2">
              <Info size={14} className="text-[#EF3E42]" />
              <span className="text-[13px] font-bold text-gray-900">Catatan Penting</span>
            </div>
            {showNotes
              ? <ChevronUp size={15} className="text-gray-400" />
              : <ChevronDown size={15} className="text-gray-400" />
            }
          </button>
          {showNotes && (
            <ol className="px-5 pt-3 pb-4 space-y-2.5 list-decimal list-outside pl-8">
              {NOTES.map((note, i) => (
                <li key={i} className="text-[11px] text-gray-600 leading-relaxed">{note}</li>
              ))}
            </ol>
          )}
        </div>

      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-gray-100 px-5 py-4">
        <Link
          to="/select-tribun"
          className="block w-full bg-[#EF3E42] text-white font-bold text-[15px] py-4 rounded-full text-center active:scale-[0.98] transition-transform"
        >
          Pesan Tiket
        </Link>
      </div>
    </div>
  )
}
