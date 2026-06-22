import { useState, Suspense } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { Stadium, ZONES } from '../components/Stadium3D'
import type { MatchData } from '../data/matches'

export default function TribunSelectionPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const match = location.state?.match as MatchData | undefined
  const [selectedZone, setSelectedZone] = useState('tribun_utara')
  const [showModal, setShowModal] = useState(false)

  const handleLanjut = () => {
    navigate('/select-seat', { state: { match, zoneId: selectedZone } })
  }

  if (!match) {
    return (
      <div className="flex flex-col min-h-screen bg-white items-center justify-center p-[24px]">
        <p className="mb-4">Pertandingan tidak ditemukan.</p>
        <button onClick={() => navigate('/home')} className="bg-[#EF3E42] text-white px-4 py-2 rounded-full">Kembali</button>
      </div>
    )
  }

  const selectedZoneData = ZONES.find(z => z.id === selectedZone)

  return (
    <div className="flex flex-col min-h-screen bg-white font-['Inter',sans-serif] pb-[220px]">
      {/* Header */}
      <header className="flex items-center px-[24px] pt-[16px] pb-[16px] bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-[40px] h-[40px] flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition shadow-sm"
        >
          <ArrowLeft size={20} className="text-black" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[18px] text-black pr-[40px]">Pilih Tribun</h1>
      </header>

      {/* 3D Stadium Map */}
      <div className="w-full h-[380px] relative">
        <div className="w-full h-full overflow-hidden bg-gradient-to-b from-sky-100 to-white relative shadow-[inset_0_-10px_20px_rgba(0,0,0,0.02)]">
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
              <Stadium selected={selectedZone} onSelect={setSelectedZone} />
              <ContactShadows position={[0, -0.05, 0]} opacity={0.7} scale={50} blur={2.5} far={15} />
            </Suspense>
            <OrbitControls enableZoom={true} enablePan={true} maxPolarAngle={Math.PI / 2.2} minPolarAngle={0} />
          </Canvas>
          {/* Label overlay to hint it's interactive */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[11px] font-bold text-gray-700 pointer-events-none shadow-md border border-gray-100">
            Putar & Perbesar Peta
          </div>
        </div>
      </div>

      {/* Info Section matching the design */}
      <div className="px-[24px] mt-[24px]">
        <h2 className="text-[20px] font-black text-black leading-snug tracking-tight">
          {match.title}
        </h2>
        <p className="text-[13px] text-gray-600 mt-[8px] font-medium">Match {match.time} WIB | {match.title}</p>
        
        <hr className="my-[20px] border-gray-900" />
        
        <div className="space-y-[20px]">
          <div>
            <h3 className="text-[14px] font-bold text-black">Tanggal</h3>
            <p className="text-[14px] text-gray-800 mt-[4px]">{match.date}</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-black">Stadion</h3>
            <p className="text-[14px] text-gray-800 mt-[4px]">{match.stadium}</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-black mb-[8px]">Genre</h3>
            <div className="flex gap-[12px]">
              <span className="text-[12px] border border-gray-200 text-black rounded-full px-[16px] py-[6px] font-medium shadow-sm">Football</span>
              <span className="text-[12px] border border-gray-200 text-black rounded-full px-[16px] py-[6px] font-medium shadow-sm">{match.tag || 'Senior'}</span>
            </div>
          </div>
          
        </div>
      </div>

      {/* Bottom Sticky Section */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white px-[24px] pt-[16px] pb-[20px] border-t border-gray-100 shadow-[0_-8px_20px_rgba(0,0,0,0.04)] z-50">
        <h3 className="text-[15px] font-bold text-black mb-[12px]">Pilih Tribun</h3>
        <div className="flex items-center justify-between mb-[16px]">
          <div className="flex flex-col">
            <div className="flex items-center gap-[8px] mb-[4px]">
              <span className="text-[14px] text-black font-medium">{selectedZoneData?.label || 'Pilih Tribun'}</span>
              <div className="w-[14px] h-[14px] rounded-full border border-gray-100 shadow-sm" style={{ backgroundColor: selectedZoneData?.color || '#00D4FF' }}></div>
            </div>
            <span className="text-[#EF3E42] font-black text-[15px]">{selectedZoneData?.price || 'Rp 0'}</span>
          </div>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-white border border-gray-200 text-black text-[13px] font-bold px-[16px] py-[8px] rounded-[8px] shadow-sm hover:bg-gray-50 active:scale-95 transition-transform"
          >
            Ubah
          </button>
        </div>

        <button
          onClick={handleLanjut}
          className="w-full py-[16px] rounded-full font-bold text-[16px] transition-all flex items-center justify-center bg-[#EF3E42] text-white hover:bg-red-600 shadow-lg active:scale-[0.98]"
        >
          Lanjut
        </button>
      </div>

      {/* Select Zone Modal / Bottom Sheet */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex justify-center bg-black/60 backdrop-blur-sm items-end pb-0 sm:items-center sm:p-[24px]">
          <div 
            className="w-full max-w-[430px] bg-white rounded-t-[24px] sm:rounded-[24px] shadow-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: '85vh' }}
          >
            <div className="p-[20px] border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
              <h3 className="font-black text-[18px] text-black tracking-tight">Pilih Kategori Tiket</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="w-[32px] h-[32px] flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition text-gray-600 font-bold"
              >
                ✕
              </button>
            </div>
            
            <div className="overflow-y-auto p-[20px] space-y-[12px] pb-[40px]">
              {ZONES.map((zone) => {
                const isSelected = selectedZone === zone.id;
                return (
                  <button
                    key={zone.id}
                    onClick={() => {
                      setSelectedZone(zone.id);
                      setShowModal(false);
                    }}
                    className={`w-full text-left p-[16px] rounded-[16px] border-[2px] transition-all flex flex-col gap-[8px] ${
                      isSelected 
                        ? 'border-[#0E56A8] bg-[#0E56A8]/5 shadow-md' 
                        : 'border-gray-100 hover:border-gray-200 bg-white shadow-sm'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <div className="flex items-center gap-[8px]">
                        <div className="w-[12px] h-[12px] rounded-full" style={{ backgroundColor: zone.color }}></div>
                        <span className="font-bold text-black text-[15px]">{zone.label}</span>
                      </div>
                      <span className={`text-[11px] font-bold px-[8px] py-[4px] rounded-full ${
                        zone.status === 'Tersedia' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {zone.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-end w-full mt-[4px]">
                      <span className="text-[#EF3E42] font-black text-[16px]">{zone.price}</span>
                      {isSelected && (
                        <div className="w-[24px] h-[24px] rounded-full bg-[#0E56A8] text-white flex items-center justify-center">
                          <span className="text-[12px]">✓</span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
