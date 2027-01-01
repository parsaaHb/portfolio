import { useTexture } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'
import type { ColorSpace } from 'three'
import plasterTextureUrl from '../assets/weathered-beige-plaster.png'
import WallNumber from './WallNumber'

export default function Walls() {
  const plasterSource = useTexture(plasterTextureUrl)
  const maps = useMemo(() => {
    const tile = (
      repeatX: number,
      repeatY: number,
      colorSpace: ColorSpace,
    ) => {
      const texture = plasterSource.clone()
      texture.wrapS = THREE.RepeatWrapping
      texture.wrapT = THREE.RepeatWrapping
      texture.repeat.set(repeatX, repeatY)
      texture.colorSpace = colorSpace
      texture.anisotropy = 8
      texture.needsUpdate = true
      return texture
    }

    return {
      back: {
        map: tile(2.5, 1.5, THREE.SRGBColorSpace),
        bump: tile(2.5, 1.5, THREE.NoColorSpace),
        roughness: tile(2.5, 1.5, THREE.NoColorSpace),
      },
      left: {
        map: tile(3.25, 1.5, THREE.SRGBColorSpace),
        bump: tile(3.25, 1.5, THREE.NoColorSpace),
        roughness: tile(3.25, 1.5, THREE.NoColorSpace),
      },
      right: tile(3.25, 1.5, THREE.SRGBColorSpace),
    }
  }, [plasterSource])

  return (
    <>
      <mesh position={[0, 1.5, -3.5]} receiveShadow>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial
          color="#a89e92"
          map={maps.back.map}
          bumpMap={maps.back.bump}
          roughnessMap={maps.back.roughness}
          roughness={0.85}
          bumpScale={0.03}
        />
      </mesh>
      <WallNumber value={1} position={[0, 1.8, -3.485]} />
      <mesh position={[0, 1.5, 3]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.95} />
      </mesh>
      <WallNumber value={2} position={[0, 1.8, 2.985]} rotation={[0, Math.PI, 0]} />
      <mesh position={[-2.5, 1.5, -0.25]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.5, 3]} />
        <meshStandardMaterial
          color="#a89e92"
          map={maps.left.map}
          bumpMap={maps.left.bump}
          roughnessMap={maps.left.roughness}
          roughness={0.85}
          bumpScale={0.03}
        />
      </mesh>
      <WallNumber value={3} position={[-2.485, 1.8, -0.25]} rotation={[0, Math.PI / 2, 0]} />
      <mesh position={[2.5, 1.5, -0.25]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.5, 3]} />
        <meshStandardMaterial
          color="#443E38"
          map={maps.right}
          bumpMap={maps.right}
          bumpScale={0.025}
          roughness={0.85}
        />
      </mesh>
      <WallNumber value={4} position={[2.485, 1.8, -0.25]} rotation={[0, -Math.PI / 2, 0]} />
    </>
  )
}
