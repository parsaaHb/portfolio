import { useMemo } from 'react'
import * as THREE from 'three'

type WallNumberProps = {
  value: number
  position: [number, number, number]
  rotation?: [number, number, number]
}

export default function WallNumber({
  value,
  position,
  rotation = [0, 0, 0],
}: WallNumberProps) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const context = canvas.getContext('2d')
    if (!context) return null

    context.fillStyle = '#555555'
    context.font = 'bold 180px Arial, sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(String(value), 128, 128)

    const map = new THREE.CanvasTexture(canvas)
    map.colorSpace = THREE.SRGBColorSpace
    return map
  }, [value])

  if (!texture) return null

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[0.42, 0.48]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} />
    </mesh>
  )
}
