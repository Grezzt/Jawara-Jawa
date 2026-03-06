// @/components/BlangkonModel.tsx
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

const BlangkonModel = (props: JSX.IntrinsicElements["group"]) => {
  const { nodes, materials } = useGLTF(
    "/blangkon-transformed.glb",
  ) as unknown as GLTFResult;
  const meshRef = useRef<THREE.Group>(null!);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      meshRef.current.rotation.z = Math.sin(time * 0.3) * Math.PI * 0.25;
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

export default BlangkonModel;

useGLTF.preload("/blangkon-transformed.glb");
