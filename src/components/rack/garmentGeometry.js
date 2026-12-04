import * as THREE from 'three';
import { PATHS } from '../Garment.jsx';

// Turns the simple M / L / Q / Z path commands used by the silhouettes into a THREE.Shape.
// SVG y grows downward, so y is flipped to make the garment stand upright in 3D.
export function parsePathToShape(d, scale = 0.016) {
  const shape = new THREE.Shape();
  const tokens = d.match(/[MLQZ]|-?\d*\.?\d+/g) ?? [];
  let i = 0;
  let cmd = null;

  const point = () => {
    const x = Number(tokens[i++]) * scale;
    const y = -Number(tokens[i++]) * scale;
    return [x, y];
  };

  while (i < tokens.length) {
    const token = tokens[i];
    if (/[MLQZ]/.test(token)) {
      cmd = token;
      i++;
      if (cmd === 'Z') {
        shape.closePath();
        cmd = null;
      }
      continue;
    }
    if (cmd === 'M') {
      const [x, y] = point();
      shape.moveTo(x, y);
      cmd = 'L';
    } else if (cmd === 'L') {
      const [x, y] = point();
      shape.lineTo(x, y);
    } else if (cmd === 'Q') {
      const [cx, cy] = point();
      const [x, y] = point();
      shape.quadraticCurveTo(cx, cy, x, y);
    } else {
      i++; // skip anything we don't understand so the loop always moves forward
    }
  }
  return shape;
}

// Builds a solid, bevelled garment from a silhouette. Returns the geometry and its height.
export function garmentGeometry(shapeKey, depth = 0.12, scale = 0.016) {
  const d = PATHS[shapeKey] ?? PATHS.tee;
  const geometry = new THREE.ExtrudeGeometry(parsePathToShape(d, scale), {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geometry.computeBoundingBox();
  const height = geometry.boundingBox.max.y - geometry.boundingBox.min.y;
  geometry.center();
  return { geometry, height };
}
