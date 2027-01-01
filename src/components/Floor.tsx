import WallNumber from './WallNumber'

export default function Floor() {
  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[5, 6]} />
        <meshStandardMaterial
          color="#e5e5e5"
          roughness={0.8}
          metalness={0}
        />
      </mesh>
      <WallNumber value={5} position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} />
    </>
  )
}
