'use client'

import { useEffect } from 'react'

const BLOCK_TYPES = [
  { name: 'Grass', color: '#5f9e4d' },
  { name: 'Dirt', color: '#8b5a3c' },
  { name: 'Stone', color: '#808080' },
  { name: 'Wood', color: '#8b7355' },
  { name: 'Sand', color: '#f4a460' },
]

interface HUDProps {
  activeBlock: number
  setActiveBlock: (block: number) => void
}

export default function HUD({ activeBlock, setActiveBlock }: HUDProps) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= BLOCK_TYPES.length) {
        setActiveBlock(num - 1)
      }
    }

    document.addEventListener('keypress', handleKeyPress)
    return () => document.removeEventListener('keypress', handleKeyPress)
  }, [setActiveBlock])

  return (
    <>
      <div className="hud">
        <div>Minecraft 3D</div>
        <div>FPS: ~60</div>
      </div>

      <div className="crosshair" />

      <div className="instructions">
        <div>WASD - Move</div>
        <div>Space - Jump</div>
        <div>Mouse - Look</div>
        <div>Left Click - Break</div>
        <div>Right Click - Place</div>
        <div>1-5 - Select Block</div>
      </div>

      <div className="toolbar">
        {BLOCK_TYPES.map((block, index) => (
          <div
            key={index}
            className={`toolbar-slot ${activeBlock === index ? 'active' : ''}`}
            style={{ backgroundColor: block.color }}
            onClick={() => setActiveBlock(index)}
          >
            {block.name}
          </div>
        ))}
      </div>
    </>
  )
}
