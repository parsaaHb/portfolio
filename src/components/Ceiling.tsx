
import { useTexture } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import type { ColorSpace } from 'three'
import ceilingTileUrl from '../assets/stained-acoustic-ceiling.png'
import WallNumber from './WallNumber'

export default function Ceiling() {
  const ceilingTile = useTexture(ceilingTileUrl)
  const maps = useMemo(() => {
    const tile = (colorSpace: ColorSpace) => {
      const texture = ceilingTile.clone()
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(10, 13)
      texture.colorSpace = colorSpace
      texture.anisotropy = 8
      texture.needsUpdate = true
      return texture
    }

    return {
      color: tile(THREE.SRGBColorSpace),
      bump: tile(THREE.NoColorSpace),
      roughness: tile(THREE.NoColorSpace),
    }
  }, [ceilingTile])

  return (
    <>
      <mesh
        position={[0, 3, -0.25]}
        rotation={[Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[5, 6.5]} />
        <meshStandardMaterial
          color="#7d756b"
          map={maps.color}
          bumpMap={maps.bump}
          bumpScale={0.025}
          roughnessMap={maps.roughness}
          roughness={0.95}
          metalness={0.05}
        />
      </mesh>
      <WallNumber value={6} position={[0, 2.985, -0.25]} rotation={[Math.PI / 2, 0, 0]} />
    </>
  )
}
