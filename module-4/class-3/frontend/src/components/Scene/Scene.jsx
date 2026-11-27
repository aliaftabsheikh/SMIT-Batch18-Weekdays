import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sparkles, Stars } from '@react-three/drei'
import { useReducedMotion } from 'motion/react'
import * as THREE from 'three'

// The orb is violet when nothing is done and turns green as todos get done.
const VIOLET = new THREE.Color('#7c3aed')
const GREEN = new THREE.Color('#10b981')
const targetColor = new THREE.Color()

// The big wobbly orb. `progress` goes from 0 (nothing done) to 1 (all done).
function Orb({ progress, still }) {
  const material = useRef()
  const { viewport } = useThree()
  const scale = Math.min(1, viewport.width / 8) // smaller on phones

  useFrame((state, delta) => {
    // Blend a little toward the target colour every frame, so it fades smoothly
    targetColor.copy(VIOLET).lerp(GREEN, progress)
    material.current.color.lerp(targetColor, delta * 2)
    material.current.emissive.lerp(targetColor, delta * 2)
  })

  return (
    <Float speed={still ? 0 : 1.4} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh position={[viewport.width * 0.33, 0.4, -1.5]} scale={scale}>
        <sphereGeometry args={[1.5, 96, 96]} />
        <MeshDistortMaterial
          ref={material}
          color="#7c3aed"
          emissive="#7c3aed"
          emissiveIntensity={0.6}
          roughness={0.35}
          metalness={0.1}
          distort={0.38}
          speed={still ? 0 : 1.8}
        />
      </mesh>
      <Sparkles count={40} scale={4} size={3} speed={still ? 0 : 0.4} color="#c4b5fd" />
    </Float>
  )
}

// A small floating shape. Used three times with different geometry.
// `x` is a share of the screen width, so shapes stay near the edges on any screen.
function Shape({ x, y, z, color, speed, children }) {
  const { viewport } = useThree()
  const scale = Math.min(1, viewport.width / 8) // smaller on phones, so text stays readable
  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2}>
      <mesh position={[x * viewport.width, y, z]} scale={scale}>
        {children}
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.6} flatShading />
      </mesh>
    </Float>
  )
}

// Moves the camera slightly toward the mouse. This parallax is what makes it feel 3D.
function CameraRig() {
  useFrame((state, delta) => {
    const { camera, pointer } = state
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.8, 3, delta)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.5, 3, delta)
    camera.lookAt(0, 0, 0)
  })
  return null
}

const Scene = ({ progress }) => {
  const still = useReducedMotion() // respect "reduce motion" in the OS settings
  const speed = still ? 0 : 1

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      dpr={[1, 1.5]} // cap the pixel ratio so laptops stay cool
      eventSource={document.getElementById('root')} // track the mouse over the whole page
      eventPrefix="client"
    >
      <color attach="background" args={['#070714']} />
      <fog attach="fog" args={['#070714', 7, 20]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <pointLight position={[-5, -2, 2]} intensity={15} color="#67e8f9" />

      <Stars radius={60} depth={40} count={2500} factor={4} saturation={0} fade speed={still ? 0 : 0.6} />

      <Orb progress={progress} still={still} />

      <Shape x={-0.36} y={1.9} z={-2} color="#67e8f9" speed={1.2 * speed}>
        <torusKnotGeometry args={[0.45, 0.16, 120, 16]} />
      </Shape>
      <Shape x={-0.4} y={-2.2} z={-1} color="#a78bfa" speed={1.6 * speed}>
        <icosahedronGeometry args={[0.55, 0]} />
      </Shape>
      <Shape x={0.38} y={-2.5} z={-3} color="#f0abfc" speed={1 * speed}>
        <octahedronGeometry args={[0.5, 0]} />
      </Shape>

      {!still && <CameraRig />}
    </Canvas>
  )
}

export default Scene
