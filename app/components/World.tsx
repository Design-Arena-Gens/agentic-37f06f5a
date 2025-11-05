'use client'

import { useEffect, useState } from 'react'
import { useThree } from '@react-three/fiber'
import Block from './Block'
import Ground from './Ground'
import * as THREE from 'three'

interface BlockData {
  id: string
  position: [number, number, number]
  type: number
}

const BLOCK_TYPES = [
  { name: 'Grass', color: '#5f9e4d' },
  { name: 'Dirt', color: '#8b5a3c' },
  { name: 'Stone', color: '#808080' },
  { name: 'Wood', color: '#8b7355' },
  { name: 'Sand', color: '#f4a460' },
]

export default function World({ activeBlock }: { activeBlock: number }) {
  const { camera, scene } = useThree()
  const [blocks, setBlocks] = useState<BlockData[]>([])

  useEffect(() => {
    const raycaster = new THREE.Raycaster()
    raycaster.far = 10

    const handleClick = (e: MouseEvent) => {
      if (document.pointerLockElement !== document.body) return

      raycaster.setFromCamera(new THREE.Vector2(0, 0), camera)
      const intersects = raycaster.intersectObjects(scene.children, true)

      if (intersects.length > 0) {
        const intersect = intersects[0]

        if (e.button === 0) {
          // Left click - remove block
          const blockId = intersect.object.userData.blockId
          if (blockId) {
            setBlocks((prev) => prev.filter((b) => b.id !== blockId))
          }
        } else if (e.button === 2) {
          // Right click - add block
          if (intersect.face) {
            const newPos: [number, number, number] = [
              Math.floor(intersect.point.x + intersect.face.normal.x * 0.5),
              Math.floor(intersect.point.y + intersect.face.normal.y * 0.5),
              Math.floor(intersect.point.z + intersect.face.normal.z * 0.5),
            ]

            // Don't place blocks at player position
            if (newPos[1] < 0.5) return

            const id = `${newPos[0]}-${newPos[1]}-${newPos[2]}`
            if (!blocks.find((b) => b.id === id)) {
              setBlocks((prev) => [
                ...prev,
                { id, position: newPos, type: activeBlock },
              ])
            }
          }
        }
      }
    }

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
    }

    document.addEventListener('click', handleClick)
    document.addEventListener('contextmenu', handleContextMenu)

    return () => {
      document.removeEventListener('click', handleClick)
      document.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [camera, scene, blocks, activeBlock])

  return (
    <>
      <Ground />
      {blocks.map((block) => (
        <Block
          key={block.id}
          id={block.id}
          position={block.position}
          color={BLOCK_TYPES[block.type].color}
        />
      ))}
    </>
  )
}
