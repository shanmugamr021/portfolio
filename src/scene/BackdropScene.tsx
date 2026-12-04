import { Canvas } from '@react-three/fiber';
import { Evolution } from './evolution/Evolution';
import { Lights } from './Lights';

// Fixed layer behind the text: one object that moves and evolves from scene to scene.
export default function BackdropScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      aria-hidden="true"
    >
      <Lights />
      <pointLight position={[0, 0, 6]} intensity={30} color="#fff4d6" />
      <directionalLight position={[-3, 2, -4]} intensity={2.4} />
      <Evolution />
    </Canvas>
  );
}
