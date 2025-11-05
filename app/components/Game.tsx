'use client'

import { Canvas } from '@react-three/fiber'
import { Sky, PointerLockControls } from '@react-three/drei'
import { Physics } from '@react-three/cannon'
import { Suspense, useState } from 'react'
import Player from './Player'
import World from './World'
import HUD from './HUD'

export default function Game() {
  const [activeBlock, setActiveBlock] = useState(0)

  return (
    <>
      <HUD activeBlock={activeBlock} setActiveBlock={setActiveBlock} />
      <Canvas
        shadows
        camera={{ fov: 75 }}
        style={{ height: '100vh', width: '100vw' }}
      >
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.6} />
        <directionalLight
          castShadow
          position={[50, 50, 25]}
          intensity={1}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={100}
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-top={50}
          shadow-camera-bottom={-50}
        />
        <Suspense fallback={null}>
          <Physics gravity={[0, -20, 0]}>
            <Player />
            <World activeBlock={activeBlock} />
          </Physics>
        </Suspense>
        <PointerLockControls />
      </Canvas>
    </>
  )
}
