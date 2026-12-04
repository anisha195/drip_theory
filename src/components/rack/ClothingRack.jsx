import { RACK_WIDTH, RACK_Y } from './constants.js';

export default function ClothingRack() {
  const metal = <meshStandardMaterial color="#8c8a88" metalness={0.8} roughness={0.3} />;

  return (
    <group>
      <mesh position={[0, RACK_Y, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, RACK_WIDTH, 16]} />
        {metal}
      </mesh>

      {[-RACK_WIDTH / 2, RACK_WIDTH / 2].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, (RACK_Y - 1.4) / 2, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, RACK_Y + 1.4, 16]} />
            {metal}
          </mesh>
          <mesh position={[0, -1.45, 0]} receiveShadow>
            <boxGeometry args={[0.8, 0.08, 0.8]} />
            {metal}
          </mesh>
        </group>
      ))}
    </group>
  );
}
