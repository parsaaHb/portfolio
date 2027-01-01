import { Canvas } from '@react-three/fiber'
import Room from './Room'
import './App.css'

export default function App() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#e5e5e5',
        overflow: 'hidden',
      }}
    >
      <Canvas
        shadows
        camera={{
          position: [2.05, 2.25, 2.5],
          fov: 70,
          near: 0.1,
          far: 100,
        }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Room />
      </Canvas>
    </div>
  )
}
