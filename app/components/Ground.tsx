'use client'

import { usePlane } from '@react-three/cannon'
import { RepeatWrapping, TextureLoader } from 'three'

export default function Ground() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    type: 'Static',
  }))

  return (
    <mesh ref={ref as any} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#5f9e4d" />
    </mesh>
  )
}
