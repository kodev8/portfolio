/*
Author: Hellby (https://sketchfab.com/Hellby)
License: CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)
Source: https://sketchfab.com/3d-models/stylized-lego-fifa-world-cup-trophy-3d-model-de2dafaf85c44cbb8440c6a6a6520e2a
Title: Stylized LEGO FIFA World Cup Trophy 3D Model
*/

import { useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { assetsPaths } from "../../constants";

type GroupProps = ThreeElements["group"];

// The export is centred on the trophy; lift it so the base sits at the origin.
const BASE_OFFSET = 0.9;
// Brightness of the reflections.
const ENV_INTENSITY = 1;

export function Trophy(props: GroupProps) {
  const { scene } = useGLTF(assetsPaths.models.hero.trophy);
  const gl = useThree((state) => state.gl);

  // Metal shows only what it reflects, and the room has no environment map.
  // Give the trophy a neutral one of its own, so the room's lighting is unchanged.
  const envTarget = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const environment = new RoomEnvironment();
    const target = pmrem.fromScene(environment, 0.04);
    environment.dispose();
    pmrem.dispose();
    return target;
  }, [gl]);
  useEffect(() => () => envTarget.dispose(), [envTarget]);

  // The file also holds a stray flat mesh, the only user of "Material.001".
  const meshes = useMemo(() => {
    const found: THREE.Mesh[] = [];
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      if ((mesh.material as THREE.Material).name !== "Material.001") found.push(mesh);
    });
    return found;
  }, [scene]);

  const material = useMemo(() => {
    const gold = (meshes[0].material as THREE.MeshStandardMaterial).clone();
    gold.envMap = envTarget.texture;
    gold.envMapIntensity = ENV_INTENSITY;
    return gold;
  }, [meshes, envTarget]);

  return (
    <group {...props} dispose={null}>
      <group position={[0, BASE_OFFSET, 0]}>
        {meshes.map((mesh) => (
          <mesh
            key={mesh.uuid}
            geometry={mesh.geometry}
            material={material}
            raycast={() => null}
          />
        ))}
        {/* Catches clicks, sparing a hit test against ~1.9M triangles. */}
        <mesh visible={false} position={[0, 0.05, 0]}>
          <boxGeometry args={[0.73, 1.9, 0.73]} />
        </mesh>
      </group>
    </group>
  );
}

useGLTF.preload(assetsPaths.models.hero.trophy);
