import { Canvas } from '@react-three/fiber';
import { Lights } from './Lights';
import { Sculpture } from './Sculpture';

// Fixed layer behind the text: one sculpture that moves to a new place in each scene.
export default function BackdropScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      aria-hidden="true"
    >
      <Lights />
      <pointLight position={[0, 0, 6]} intensity={30} color="#fff4d6" />
      <Sculpture />
    </Canvas>
  );
}
