import React, { useState, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, X } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { Stadium, ZONES, SHORT_NAMES } from '../components/Stadium3D'

export default function SelectTribunPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string | null>(null)
  const [isSheetOpen, setIsSheetOpen] = useState(false)

  const selectedZone = ZONES.find(z => z.id === selected)

  return (
    <div className="flex flex-col min-h-screen bg-white pb-24">
      {/* Header */}
      <header className="flex items-center px-4 pt-12 pb-4 bg-white sticky top-0 z-40">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 transition"
        >
          <ArrowLeft size={18} className="text-gray-800" />
        </button>
        <h1 className="flex-1 text-center font-bold text-[16px] text-gray-900 pr-9">Pilih Tribun</h1>
      </header>

      {/* 3D Canvas Area (acts like the map in the design) */}
      <div className="relative w-full h-[320px] cursor-grab active:cursor-grabbing mb-4">
        <Canvas shadows camera={{ position: [0, 26, 32], fov: 42 }}>
          <color attach="background" args={['#ffffff']} />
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
            <Stadium selected={selected} onSelect={(id: string) => setSelected(id === selected ? null : id)} />
            <ContactShadows position={[0, -0.05, 0]} opacity={0.5} scale={50} blur={2.5} far={15} color="#000" />
          </Suspense>
          
          <OrbitControls 
            enablePan={false} 
            maxPolarAngle={Math.PI / 2.2} 
            minPolarAngle={Math.PI / 8}
            minDistance={20}
            maxDistance={60}
          />
        </Canvas>
      </div>

      {/* Info Section matching the design */}
      <div className="px-5">
        <h2 className="text-[18px] font-black text-gray-900 leading-snug">
          FIFA Matchday : Indonesia vs Mozambik
        </h2>
        <p className="text-[13px] text-gray-600 mt-2 font-medium">Match 20:00 WIB | Indonesia vs Mozambik</p>
        
        <hr className="my-5 border-gray-900" />
        
        <div className="space-y-5">
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">Tanggal</h3>
            <p className="text-[13px] text-gray-800 mt-1">09 Juni 2026</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900">Stadion</h3>
            <p className="text-[13px] text-gray-800 mt-1">Stadion Gelora Bung Karno, Jakarta Indonesia</p>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900 mb-2.5">Genre</h3>
            <div className="flex gap-2.5">
              <span className="text-[11px] border border-gray-200 text-gray-800 rounded-full px-4 py-1.5 font-medium">Football</span>
              <span className="text-[11px] border border-gray-200 text-gray-800 rounded-full px-4 py-1.5 font-medium">Senior</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-[14px] font-bold text-gray-900 mb-3">Pilih Tribun</h3>
            <div className="flex items-center justify-between">
              {selectedZone ? (
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] text-gray-900 font-bold">{selectedZone.label}</span>
                    <div className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ backgroundColor: selectedZone.color }} />
                  </div>
                  <span className="text-[13px] font-bold text-[#EF3E42]">{selectedZone.price}</span>
                </div>
              ) : (
                <div className="text-[13px] text-gray-400 font-medium">Belum ada tribun dipilih</div>
              )}
              <button 
                onClick={() => setIsSheetOpen(true)}
                className="bg-[#EF3E42] text-white text-[12px] font-bold px-5 py-1.5 rounded-md hover:bg-red-600 transition"
              >
                Pilih
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white px-5 py-5">
        <button
          disabled={!selected}
          onClick={() => navigate('/select-seat', { state: { zoneId: selected } })}
          className="w-full py-4 rounded-full font-bold text-[16px] transition-all flex items-center justify-center"
          style={selected
            ? { background: '#EF3E42', color: '#fff' }
            : { background: '#EF3E42', color: '#fff', opacity: 0.5, cursor: 'not-allowed' }
          }
        >
          Lanjut
        </button>
      </div>

      {/* Bottom Sheet for Zone Selection */}
      {isSheetOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/40 z-50 animate-in fade-in duration-200"
            onClick={() => setIsSheetOpen(false)}
          />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 max-h-[85vh] flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white rounded-t-3xl sticky top-0">
              <h3 className="font-bold text-[16px] text-gray-900">Daftar Zona</h3>
              <button onClick={() => setIsSheetOpen(false)} className="p-1 bg-gray-100 rounded-full hover:bg-gray-200 transition">
                <X size={18} className="text-gray-600" />
              </button>
            </div>
            
            <div className="overflow-y-auto p-5 flex flex-col gap-3 pb-8">
              {ZONES.map(z => {
                const isSel = selected === z.id
                return (
                  <button
                    key={z.id}
                    onClick={() => {
                      setSelected(isSel ? null : z.id)
                      setIsSheetOpen(false)
                    }}
                    className={`w-full flex items-center p-3.5 rounded-2xl border transition-all text-left ${
                      isSel 
                        ? 'bg-red-50/50 border-[#EF3E42]' 
                        : 'bg-white border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div 
                      className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-white shadow-inner" 
                      style={{ background: z.color }}
                    >
                      <span className="text-[9px] font-black tracking-wider">{SHORT_NAMES[z.id].slice(0, 3)}</span>
                    </div>
                    
                    <div className="ml-3 flex-1 min-w-0">
                      <p className="text-[14px] font-bold text-gray-900 truncate">{z.label}</p>
                      <p className="text-[12px] font-black text-[#EF3E42] mt-0.5">{z.price}</p>
                    </div>
                    
                    <div className="flex flex-col items-end gap-2">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide ${
                        z.status.includes('Tersedia') ? 'bg-green-100 text-green-700' :
                        z.status.includes('Habis') ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {z.status}
                      </span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isSel ? 'border-[#EF3E42] bg-[#EF3E42]' : 'border-gray-300'
                      }`}>
                        {isSel && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
