
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

export default function CameraRig() {
  const camera = useThree((state) => state.camera)

  useEffect(() => {
    // Camera position
    camera.position.set(2.382, 1.567, 2.937)

    // Where the camera looks
    camera.lookAt(-1.85, 1.368, -3.039)
    camera.rotateX(-0.05)

    camera.updateProjectionMatrix()
  }, [camera])

  return null
}
