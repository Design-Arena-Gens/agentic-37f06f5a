'use client'

import { useBox } from '@react-three/cannon'
import * as THREE from 'three'

interface BlockProps {
  id: string
  position: [number, number, number]
  color: string
}

export default function Block({ id, position, color }: BlockProps) {
  const [ref] = useBox(() => ({
    type: 'Static',
    position,
    args: [1, 1, 1],
  }))

  return (
    <mesh ref={ref as any} castShadow receiveShadow userData={{ blockId: id }}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}
