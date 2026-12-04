import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import ClothingRack from './ClothingRack.jsx';
import ClothingItem from './ClothingItem.jsx';
import { xForIndex } from './constants.js';

// Keeps the whole rail in view on narrow screens and nudges the camera in when a garment is selected
function CameraRig({ selectedId }) {
  const { camera } = useThree();
  useFrame((state, dt) => {
    const aspect = state.size.width / state.size.height;
    const base = Math.max(6.8, 8.8 / aspect);
    const target = selectedId ? base - 0.6 : base;
    camera.position.z += (target - camera.position.z) * Math.min(1, dt * 3);
    camera.lookAt(0, 0.1, 0);
  });
  return null;
}

export default function RackScene({ products, colours, selectedId, zoom, onSelect }) {
  const count = products.length;

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.4, 6.8], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <CameraRig selectedId={selectedId} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-5, 3, -2]} intensity={0.4} color="#fff3e6" />

      <ClothingRack />
      {products.map((product, i) => (
        <ClothingItem
          key={product.id}
          product={product}
          rackX={xForIndex(i, count)}
          colour={colours[product.id]}
          isSelected={selectedId === product.id}
          zoom={zoom}
          onSelect={onSelect}
        />
      ))}

      <ContactShadows position={[0, -1.5, 0]} opacity={0.35} scale={12} blur={2.4} far={4} />
    </Canvas>
  );
}
