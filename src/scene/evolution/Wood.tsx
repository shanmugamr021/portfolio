import { useEffect, useMemo } from 'react';
import { CatmullRomCurve3, TubeGeometry, Vector3, type Material } from 'three';

export type Point = [number, number, number];

type Props = { points: Point[]; from: number; to: number; material: Material };

// A curved, tapering piece of wood: trunk, branch, twig or root.
export function Wood({ points, from, to, material }: Props) {
  const geometry = useMemo(() => {
    const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
    const rings = 48;
    const sides = 20;
    const tube = new TubeGeometry(curve, rings, 1, sides, false);
    const position = tube.attributes.position;
    const centre = new Vector3();
    const v = new Vector3();
    for (let i = 0; i <= rings; i++) {
      curve.getPointAt(i / rings, centre);
      const radius = from + (to - from) * (i / rings);
      for (let j = 0; j <= sides; j++) {
        const n = i * (sides + 1) + j;
        // A little unevenness reads as bark.
        // Whole waves around the tube, so the seam stays closed.
        const around = (j / sides) * Math.PI * 2;
        const bark = 1 + 0.09 * Math.sin(around * 7 + i * 0.35) + 0.04 * Math.sin(around * 3 - i * 0.8);
        v.fromBufferAttribute(position, n).sub(centre).multiplyScalar(radius * bark).add(centre);
        position.setXYZ(n, v.x, v.y, v.z);
      }
    }
    tube.computeVertexNormals();
    return tube;
  }, [points, from, to]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} material={material} />;
}
