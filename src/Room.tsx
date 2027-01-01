import { Suspense } from 'react'
import CameraRig from './components/CameraRig'
import Ceiling from './components/Ceiling'
import Floor from './components/Floor'
import Lighting from './components/Lighting'
import Walls from './components/Walls'

export default function Room() {
  return (
    <>
      <Floor />
      <Suspense fallback={null}>
        <Walls />
      </Suspense>
      <Suspense fallback={null}>
        <Ceiling />
      </Suspense>
      <Lighting />
      <CameraRig />
    </>
  )
}
