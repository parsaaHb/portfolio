
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

export default function CameraRig() {
  const camera = useThree((state) => state.camera)

  useEffect(() => {
    // Camera position
    camera.position.set(2.05, 2.25, 2.5)

    // Where the camera looks
    camera.lookAt(0, 0.8, 0)

    camera.updateProjectionMatrix()
  }, [camera])

  return null
}
