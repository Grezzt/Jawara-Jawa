"use client";

import * as THREE from "three";
import React, { useRef, useEffect, useState, Suspense } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface ScrollAnimatedCharacterProps extends React.ComponentProps<'group'> {
  modelPath: string;
  scrollTrigger?: boolean;
  scrollSpeed?: number;
  animationIndex?: number; // Select which animation to play (0 or 1)
}

function Model({ 
  modelPath, 
  groupRef, 
  scrollTrigger, 
  scrollSpeed, 
  scrollProgress,
  animationIndex 
}: { 
  modelPath: string;
  groupRef: React.MutableRefObject<THREE.Group>;
  scrollTrigger: boolean;
  scrollSpeed: number;
  scrollProgress: number;
  animationIndex: number;
}) {
  // Load GLB model
  const { scene, animations } = useGLTF(modelPath);
  
  // Setup animations - use scene as root to ensure mixer is initialized correctly
  const { actions, mixer } = useAnimations(animations, scene);

  // Initialize animation and handle "walk in place"
  useEffect(() => {
    if (!mixer || !actions) return;

    const actionNames = Object.keys(actions);
    if (actionNames.length === 0) return;

    // Use selected animation index
    const selectedIndex = Math.min(animationIndex, actionNames.length - 1);
    const selectedAction = actions[actionNames[selectedIndex]];
    
    if (!selectedAction) return;

    // Stop all other actions first
    actionNames.forEach(name => {
      if (actions[name] && name !== actionNames[selectedIndex]) {
        actions[name]?.stop();
      }
    });

    // --- WALK IN PLACE FIX ---
    // Remove position tracks to prevent root motion (character moving forward)
    const clip = selectedAction.getClip();
    const hasPositionTracks = clip.tracks.some(t => t.name.endsWith('.position'));

    let actionToPlay = selectedAction;

    if (hasPositionTracks) {
      // Filter out position tracks
      clip.tracks = clip.tracks.filter(t => !t.name.endsWith('.position'));
      
      // Uncache the clip to force mixer to re-compile it
      mixer.uncacheClip(clip);
      
      // Get a fresh action for the modified clip
      actionToPlay = mixer.clipAction(clip);
    }

    // Reset and prepare action
    actionToPlay.stop();
    actionToPlay.reset();
    actionToPlay.setEffectiveTimeScale(0); // Set to 0 to manually control time
    actionToPlay.setEffectiveWeight(1);
    actionToPlay.play();
    
    return () => {
      actionToPlay.stop();
    };
  }, [actions, mixer, animationIndex]);

  // Update animation time based on scroll - IN EVERY FRAME
  useFrame((state, delta) => {
    if (!mixer || !animations || animations.length === 0 || !scrollTrigger) return;

    const selectedIndex = Math.min(animationIndex, animations.length - 1);
    const clip = animations[selectedIndex];
    
    if (!clip) return;

    const selectedAction = mixer.clipAction(clip);
    
    if (!selectedAction) return;

    // Calculate time from scroll
    const duration = clip.duration;
    const newTime = scrollProgress * duration * scrollSpeed;
    const clampedTime = Math.max(0, Math.min(newTime, duration));
    
    // Set time directly on the action
    selectedAction.time = clampedTime;
    
    // Force mixer update to apply changes immediately
    mixer.update(0);
  });

  // Apply shadows and material settings to the original scene
  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        
        // Ensure material is visible
        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach(mat => {
              mat.side = THREE.DoubleSide;
            });
          } else {
            mesh.material.side = THREE.DoubleSide;
          }
        }
      }
    });
  }, [scene]);

  return <primitive object={scene} />;
}

const ScrollAnimatedCharacter = ({
  modelPath,
  scrollTrigger = true,
  scrollSpeed = 1,
  animationIndex = 0,
  ...props
}: ScrollAnimatedCharacterProps) => {
  const groupRef = useRef<THREE.Group>(null!);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Handle scroll
  useEffect(() => {
    if (!scrollTrigger) return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollTop / docHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollTrigger]);

  return (
    <group ref={groupRef} {...props}>
      <Suspense fallback={
        <mesh>
          <boxGeometry args={[1, 2, 0.5]} />
          <meshStandardMaterial color="#ff6b35" />
        </mesh>
      }>
        <Model 
          modelPath={modelPath}
          groupRef={groupRef}
          scrollTrigger={scrollTrigger}
          scrollSpeed={scrollSpeed}
          scrollProgress={scrollProgress}
          animationIndex={animationIndex}
        />
      </Suspense>
    </group>
  );
};

// Preload function
export function preloadModel(modelPath: string) {
  useGLTF.preload(modelPath);
}

export default ScrollAnimatedCharacter;
