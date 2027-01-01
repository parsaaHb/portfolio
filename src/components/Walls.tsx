import WallNumber from './WallNumber'

export default function Walls() {
  return (
    <>
      <mesh position={[0, 1.5, -3]} receiveShadow>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.95} />
      </mesh>
      <WallNumber value={1} position={[0, 1.8, -2.985]} />
      <mesh position={[0, 1.5, 3]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.95} />
      </mesh>
      <WallNumber value={2} position={[0, 1.8, 2.985]} rotation={[0, Math.PI, 0]} />
      <mesh position={[-2.5, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6, 3]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.95} />
      </mesh>
      <WallNumber value={3} position={[-2.485, 1.8, 0]} rotation={[0, Math.PI / 2, 0]} />
      <mesh position={[2.5, 1.5, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6, 3]} />
        <meshStandardMaterial color="#f5f5f5" roughness={0.95} />
      </mesh>
      <WallNumber value={4} position={[2.485, 1.8, 0]} rotation={[0, -Math.PI / 2, 0]} />
    </>
  )
}
