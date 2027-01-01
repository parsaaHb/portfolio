import { useEffect, useState } from 'react'
import * as THREE from 'three'
import woodTextureUrl from '../assets/dark-worn-wood.png'
import WallNumber from './WallNumber'

export default function Floor() {
  const [woodMap, setWoodMap] = useState<THREE.Texture>(() => createBrownFallback())

  useEffect(() => {
    new THREE.TextureLoader().load(woodTextureUrl, (source) => {
      const texture = source.clone()
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(2.5, 3.25)
      texture.colorSpace = THREE.SRGBColorSpace
      texture.anisotropy = 8
      texture.needsUpdate = true
      setWoodMap(texture)
    })
  }, [])

  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -0.25]}
        receiveShadow
      >
        <planeGeometry args={[5, 6.5]} />
        <meshStandardMaterial
          map={woodMap}
          roughness={0.85}
          metalness={0}
        />
      </mesh>
      <WallNumber value={5} position={[0, 0.015, -0.25]} rotation={[-Math.PI / 2, 0, 0]} />
    </>
  )
}

function createBrownFallback() {
  const color = new Uint8Array([0x2a, 0x1e, 0x16, 255])
  const texture = new THREE.DataTexture(color, 1, 1, THREE.RGBAFormat)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}
