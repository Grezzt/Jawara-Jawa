// @/components/KrissModel.tsx
import * as THREE from "three";
import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { GLTF } from "three-stdlib";
import { JSX } from "react";

type GLTFResult = GLTF & {
  nodes: {
    geometry_0: THREE.Mesh;
  };
  materials: {};
};

const KrissModel = (props: JSX.IntrinsicElements["group"]) => {
  const { nodes, materials } = useGLTF(
    "/kriss-transformed.glb",
  ) as unknown as GLTFResult;
  const meshRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Oscillating rotation - smaller range and slower speed
      meshRef.current.rotation.y = Math.sin(time * 0.5) * Math.PI * 0.2; // Oscillates between -18° and +18°
    }
  });

  return (
    <group {...props} dispose={null} ref={meshRef}>
      <mesh
        geometry={nodes.geometry_0.geometry}
        material={nodes.geometry_0.material}
      />
    </group>
  );
};

export default KrissModel;

useGLTF.preload("/kriss-transformed.glb");
