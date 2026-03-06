"use client";

import * as THREE from "three";
import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF, useAnimations, AdaptiveDpr, AdaptiveEvents } from "@react-three/drei";

const Petruk3D = () => {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF("/models/petruk_animated.glb");
  const { actions, mixer } = useAnimations(animations, scene);

  useEffect(() => {
    if (!actions || !mixer) return;
    
    const actionNames = Object.keys(actions);
    if (actionNames.length === 0) return;
    
    // Use first animation
    const firstActionName = actionNames[0];
    const selectedAction = actions[firstActionName];

    if (!selectedAction) return;

    // --- WALK IN PLACE FIX (from ScrollAnimatedCharacter) ---
    const clip = selectedAction.getClip();
    const hasPositionTracks = clip.tracks.some(t => t.name.endsWith('.position'));

    let actionToPlay = selectedAction;

    if (hasPositionTracks) {
      clip.tracks = clip.tracks.filter(t => !t.name.endsWith('.position'));
      mixer.uncacheClip(clip);
      actionToPlay = mixer.clipAction(clip);
    }

    actionToPlay.reset().fadeIn(0.5).play();

    return () => {
      actionToPlay.fadeOut(0.5);
    };
  }, [actions, mixer]);

  return (
    <group ref={group} dispose={null} position={[0, -2, 0]} scale={3.5}>
      <primitive object={scene} />
    </group>
  );
};

export default function Hero3D() {
  return (
    <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen relative z-0 cursor-rotate-horizontal">
      <Canvas 
        dpr={[1, 2]} 
        gl={{ powerPreference: "high-performance", antialias: true, preserveDrawingBuffer: true }}
        camera={{ position: [0, 0, 5], fov: 45 }}
        performance={{ min: 0.5 }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Environment preset="sunset" />
        <Petruk3D />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          minPolarAngle={Math.PI / 2} 
          maxPolarAngle={Math.PI / 2} 
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/petruk_animated.glb");
