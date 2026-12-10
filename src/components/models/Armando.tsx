import { useGLTF } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import { assetsPaths } from "../../constants";

type GroupProps = ThreeElements["group"];

/** Armando, the potted pothos. The base of the pot sits at the origin. */
export function Armando(props: GroupProps) {
  const { scene } = useGLTF(assetsPaths.models.hero.armando);

  return (
    <group {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(assetsPaths.models.hero.armando);
