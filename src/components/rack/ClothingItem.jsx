import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { garmentGeometry } from './garmentGeometry.js';
import { RACK_Y } from './constants.js';

// Where the selected garment sits, in front of the rack and facing the camera
const FOCUS = { x: 0, y: 0.15, z: 2.4, scale: 1.1 };

const HANGER_POINTS = [
  new THREE.Vector3(-0.42, -0.22, 0),
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0.42, -0.22, 0),
];

export default function ClothingItem({ product, rackX, colour, isSelected, zoom, onSelect }) {
  const outer = useRef(null); // position, rotation and scale driven by GSAP
  const inner = useRef(null); // zoom driven by useFrame
  const material = useRef(null);
  const drag = useRef(null);
  const [hovered, setHovered] = useState(false);

  const { geometry, height } = useMemo(() => garmentGeometry(product.shape), [product.shape]);
  const hangerCurve = useMemo(() => new THREE.CatmullRomCurve3(HANGER_POINTS), []);
  const targetColour = useMemo(() => new THREE.Color(colour), [colour]);

  // Start on the rail
  useEffect(() => {
    outer.current?.position.set(rackX, RACK_Y, 0);
  }, [rackX]);

  // Extract to the centre and spin once, or return to the rail
  useEffect(() => {
    const g = outer.current;
    if (!g) return;
    const tweens = [g.position, g.rotation, g.scale];
    gsap.killTweensOf(tweens);

    if (isSelected) {
      gsap
        .timeline()
        .to(g.position, { x: FOCUS.x, y: FOCUS.y, z: FOCUS.z, duration: 0.9, ease: 'power3.inOut' }, 0)
        .to(g.scale, { x: FOCUS.scale, y: FOCUS.scale, z: FOCUS.scale, duration: 0.9, ease: 'power3.inOut' }, 0)
        .to(g.rotation, { y: g.rotation.y + Math.PI * 2, duration: 1.5, ease: 'power2.out' }, 0.8);
    } else {
      gsap
        .timeline()
        .to(g.position, { x: rackX, y: RACK_Y, z: 0, duration: 0.8, ease: 'power3.inOut' }, 0)
        .to(g.scale, { x: 1, y: 1, z: 1, duration: 0.8, ease: 'power3.inOut' }, 0)
        .to(g.rotation, { y: 0, duration: 0.8, ease: 'power2.inOut' }, 0);
    }

    return () => gsap.killTweensOf(tweens);
  }, [isSelected, rackX]);

  useEffect(() => {
    return () => {
      if (outer.current) document.body.style.cursor = '';
    };
  }, []);

  useFrame((state, dt) => {
    const mat = material.current;
    if (mat) {
      mat.color.lerp(targetColour, Math.min(1, dt * 6));
      const glow = hovered && !isSelected ? 0.12 : 0;
      mat.emissiveIntensity += (glow - mat.emissiveIntensity) * Math.min(1, dt * 8);
    }
    if (inner.current) {
      const z = isSelected ? zoom : 1;
      const s = inner.current.scale.x + (z - inner.current.scale.x) * Math.min(1, dt * 6);
      inner.current.scale.setScalar(s);
    }
    if (outer.current) {
      // Gentle sway while hanging, straightening out when selected
      const sway = isSelected ? 0 : Math.sin(state.clock.elapsedTime * 0.9 + rackX) * 0.025;
      outer.current.rotation.z += (sway - outer.current.rotation.z) * Math.min(1, dt * 4);
    }
  });

  // Drag to turn the selected garment
  const handlePointerDown = (e) => {
    if (!isSelected) return;
    e.stopPropagation();
    gsap.killTweensOf(outer.current.rotation);
    drag.current = e.clientX;

    const move = (ev) => {
      if (drag.current == null) return;
      outer.current.rotation.y += (ev.clientX - drag.current) * 0.01;
      drag.current = ev.clientX;
    };
    const up = () => {
      drag.current = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <group ref={outer}>
      <group ref={inner}>
        {/* Hanger */}
        <mesh position={[0, 0.02, 0]}>
          <torusGeometry args={[0.07, 0.012, 8, 24, Math.PI * 1.4]} />
          <meshStandardMaterial color="#9b9b9b" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh>
          <tubeGeometry args={[hangerCurve, 40, 0.012, 8, false]} />
          <meshStandardMaterial color="#9b9b9b" metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Garment */}
        <mesh
          geometry={geometry}
          position={[0, -0.2 - height / 2, 0]}
          castShadow
          onPointerDown={handlePointerDown}
          onClick={(e) => {
            e.stopPropagation();
            if (!isSelected) onSelect(product.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = isSelected ? 'grab' : 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = '';
          }}
        >
          <meshStandardMaterial
            ref={material}
            color={colour}
            emissive={colour}
            emissiveIntensity={0}
            roughness={0.75}
            metalness={0.05}
          />
        </mesh>
      </group>
    </group>
  );
}
