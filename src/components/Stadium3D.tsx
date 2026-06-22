import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

// ─── Data & Config ───────────────────────────────────────────────────────────
export const BASES: Record<string, number> = {
  timur: 0,
  utara: Math.PI / 2,
  barat: Math.PI,
  selatan: 3 * Math.PI / 2
}

export const ZONES = [
  { id: 'vvip_barat',          label: 'VVIP Barat',         price: 'Rp 1.500.000', priceNum: 1500000, status: 'Tersedia',       base: 'barat',   ring: 'inner', color: '#EA580C' },
  { id: 'vip_barat',           label: 'VIP Barat',          price: 'Rp 500.000',   priceNum: 500000,  status: 'Sisa 28 Kursi',  base: 'barat',   ring: 'outer', color: '#EAB308' },
  { id: 'cat1_timur',          label: 'CAT 1 Timur',        price: 'Rp 350.000',   priceNum: 350000,  status: 'Tersedia',       base: 'timur',   ring: 'inner', color: '#2563EB' },
  { id: 'behind_goals_utara',  label: 'Behind Goals Utara', price: 'Rp 150.000',   priceNum: 150000,  status: 'Hampir Habis',   base: 'utara',   ring: 'inner', color: '#DC2626' },
  { id: 'behind_goals_selatan',label: 'Behind Goals Selatan',price: 'Rp 150.000',  priceNum: 150000,  status: 'Sisa 40 Kursi',  base: 'selatan', ring: 'inner', color: '#DC2626' },
  { id: 'tribun_timur',        label: 'Tribun Timur',       price: 'Rp 200.000',   priceNum: 200000,  status: 'Tersedia',       base: 'timur',   ring: 'outer', color: '#0EA5E9' },
  { id: 'tribun_utara',        label: 'Tribun Utara',       price: 'Rp 200.000',   priceNum: 200000,  status: 'Tersedia',       base: 'utara',   ring: 'outer', color: '#10B981' },
  { id: 'tribun_selatan',      label: 'Tribun Selatan',     price: 'Rp 200.000',   priceNum: 200000,  status: 'Sisa 65 Kursi',  base: 'selatan', ring: 'outer', color: '#10B981' },
]

export const SHORT_NAMES: Record<string, string> = {
  vvip_barat: 'VVIP',
  vip_barat: 'VIP BARAT',
  cat1_timur: 'CAT 1',
  behind_goals_utara: 'UTARA',
  behind_goals_selatan: 'SELATAN',
  tribun_timur: 'TIMUR',
  tribun_utara: 'TRIBUN',
  tribun_selatan: 'TRIBUN'
}

// ─── 3D Components ────────────────────────────────────────────────────────────
function Stand({ zone, isSelected, onClick, interactive = true }: any) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const [hovered, setHovered] = useState(false)
  
  const innerR = zone.ring === 'inner' ? 6 : 9.8
  const outerR = zone.ring === 'inner' ? 9.3 : 15
  const depth = zone.ring === 'inner' ? 1.5 : 3.5
  const yPos = zone.ring === 'inner' ? 0.2 : 2.2
  
  const baseAngle = BASES[zone.base]
  const gap = 0.04
  const startAngle = baseAngle - Math.PI/4 + gap
  const length = Math.PI/2 - 2*gap
  
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.absarc(0, 0, outerR, startAngle, startAngle + length, false)
    s.lineTo(Math.cos(startAngle + length) * innerR, Math.sin(startAngle + length) * innerR)
    s.absarc(0, 0, innerR, startAngle + length, startAngle, true)
    s.lineTo(Math.cos(startAngle) * outerR, Math.sin(startAngle) * outerR)
    return s
  }, [innerR, outerR, startAngle, length])

  useFrame((_state, delta) => {
    if (!meshRef.current) return
    const targetY = isSelected ? yPos + 0.8 : (hovered && interactive) ? yPos + 0.3 : yPos
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 12 * delta)
    
    const mat = meshRef.current.material as THREE.MeshStandardMaterial
    mat.emissiveIntensity = THREE.MathUtils.lerp(
      mat.emissiveIntensity,
      isSelected ? 0.5 : (hovered && interactive) ? 0.2 : 0,
      12 * delta
    )
  })

  const midAngle = startAngle + length / 2
  const midRad = (innerR + outerR) / 2
  const labelX = Math.cos(midAngle) * midRad
  const labelY = Math.sin(midAngle) * midRad

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, yPos, 0]}
      onClick={(e) => { 
        if (!interactive || !onClick) return;
        e.stopPropagation(); 
        onClick(zone.id) 
      }}
      onPointerOver={(e) => { 
        if (!interactive) return;
        e.stopPropagation(); 
        setHovered(true); 
        document.body.style.cursor = 'pointer' 
      }}
      onPointerOut={() => { 
        if (!interactive) return;
        setHovered(false); 
        document.body.style.cursor = 'auto' 
      }}
      castShadow
      receiveShadow
    >
      <extrudeGeometry args={[shape, { depth, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.2, bevelSegments: 3, curveSegments: 32 }]} />
      <meshStandardMaterial 
        color={zone.color} 
        emissive={zone.color}
        emissiveIntensity={0}
        roughness={0.4}
        metalness={0.1}
      />
      <Html position={[labelX, labelY, depth + 0.5]} center style={{ pointerEvents: 'none' }} zIndexRange={[10, 0]}>
        <div 
          className={`font-black text-white whitespace-nowrap transition-transform duration-300 ${isSelected ? 'scale-125' : 'scale-100'}`}
          style={{ 
            fontSize: zone.ring === 'inner' ? '9px' : '11px',
            textShadow: '0 2px 6px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.5)',
            letterSpacing: '1px'
          }}
        >
          {SHORT_NAMES[zone.id]}
        </div>
      </Html>
    </mesh>
  )
}

function Pitch() {
  return (
    <group position={[0, 0.1, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[11, 11]} />
        <meshStandardMaterial color="#15803D" roughness={0.8} />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -5.3]}><planeGeometry args={[10.6, 0.08]} /><meshBasicMaterial color="#ffffff" opacity={0.8} transparent /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 5.3]}><planeGeometry args={[10.6, 0.08]} /><meshBasicMaterial color="#ffffff" opacity={0.8} transparent /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5.3, 0.03, 0]}><planeGeometry args={[0.08, 10.6]} /><meshBasicMaterial color="#ffffff" opacity={0.8} transparent /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.3, 0.03, 0]}><planeGeometry args={[0.08, 10.6]} /><meshBasicMaterial color="#ffffff" opacity={0.8} transparent /></mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
         <planeGeometry args={[10.6, 0.08]} />
         <meshBasicMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
         <ringGeometry args={[1.5, 1.58, 32]} />
         <meshBasicMaterial color="#ffffff" opacity={0.8} transparent />
      </mesh>
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -4.6]}>
         <planeGeometry args={[5, 1.4]} />
         <meshBasicMaterial color="#ffffff" opacity={0.15} transparent />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 4.6]}>
         <planeGeometry args={[5, 1.4]} />
         <meshBasicMaterial color="#ffffff" opacity={0.15} transparent />
      </mesh>
    </group>
  )
}

export function Stadium({ selected, onSelect, interactive = true }: any) {
  return (
    <group scale={[1, 1, 1.35]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#F0F9FF" />
      </mesh>
      
      <Pitch />
      
      {ZONES.map(z => (
        <Stand 
          key={z.id} 
          zone={z} 
          isSelected={selected === z.id} 
          onClick={onSelect}
          interactive={interactive}
        />
      ))}
    </group>
  )
}
