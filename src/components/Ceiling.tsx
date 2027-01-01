
import WallNumber from './WallNumber'

export default function Ceiling() {
  return (
    <>
      <mesh
        position={[0, 3, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[5, 6]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
      <WallNumber value={6} position={[0, 2.985, 0]} rotation={[Math.PI / 2, 0, 0]} />
    </>
  )
}
