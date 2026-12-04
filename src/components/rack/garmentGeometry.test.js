import { describe, it, expect } from 'vitest';
import { parsePathToShape, garmentGeometry } from './garmentGeometry.js';

describe('parsePathToShape', () => {
  it('flips the y axis so garments stand upright', () => {
    const shape = parsePathToShape('M0 0 L10 0 L10 10 Z', 0.1);
    const points = shape.getPoints();
    expect(points.length).toBeGreaterThan(0);
    expect(points.some((p) => p.y < 0)).toBe(true);
  });
});

describe('garmentGeometry', () => {
  it('builds geometry for every silhouette', () => {
    for (const shape of ['tee', 'hoodie', 'shirt', 'sweatshirt', 'jacket', 'trouser']) {
      const { geometry, height } = garmentGeometry(shape);
      expect(geometry.attributes.position.count).toBeGreaterThan(0);
      expect(height).toBeGreaterThan(0);
    }
  });
});
