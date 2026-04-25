import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// Procedural simple cartoon character without external models
export default function CartoonCharacter({ animationName }: { animationName: string }) {
  const group = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    
    if (!group.current || !leftArm.current || !rightArm.current || !leftLeg.current || !rightLeg.current || !torso.current) return;

    // Default pose
    leftArm.current.rotation.x = 0;
    rightArm.current.rotation.x = 0;
    leftLeg.current.rotation.x = 0;
    rightLeg.current.rotation.x = 0;
    torso.current.position.y = 0;

    // Animations based on exercise
    if (animationName.toLowerCase().includes('curl') || animationName.toLowerCase().includes('bicep')) {
      // Bicep curl: arms go up and down
      const angle = Math.sin(t * 3) * -1.5; // -1.5 to 0 approx (if we center sine)
      leftArm.current.rotation.x = Math.max(-2, Math.min(0, angle));
      rightArm.current.rotation.x = Math.max(-2, Math.min(0, angle));
    } else if (animationName.toLowerCase().includes('squat') || animationName.toLowerCase().includes('leg')) {
      // Squat: bend knees up and down
      const squat = Math.sin(t * 3) * 0.5 + 0.5; // 0 to 1
      torso.current.position.y = -squat * 0.5;
      leftLeg.current.position.y = -0.5 - squat * 0.2;
      rightLeg.current.position.y = -0.5 - squat * 0.2;
    } else if (animationName.toLowerCase().includes('push') || animationName.toLowerCase().includes('press') && !animationName.toLowerCase().includes('shoulder')) {
      // Push up
      const push = Math.sin(t * 3) * 0.5 + 0.5;
      torso.current.position.y = -push * 0.5;
      torso.current.rotation.x = 0.5; // bend forward a bit
      leftArm.current.rotation.x = -1.5 + push * 0.5;
      rightArm.current.rotation.x = -1.5 + push * 0.5;
    } else if (animationName.toLowerCase().includes('shoulder') || animationName.toLowerCase().includes('overhead')) {
      // Shoulder press: arms go up above head
      const press = Math.sin(t * 3) * 0.5 + 0.5; // 0 to 1
      leftArm.current.rotation.z = 1.5 - press * 1.5;
      rightArm.current.rotation.z = -1.5 + press * 1.5;
      leftArm.current.rotation.x = Math.PI; // pointing up when z is 0
      rightArm.current.rotation.x = Math.PI;
    }
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <group ref={torso}>
        {/* Head */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial color="#fcd5ce" />
        </mesh>
        
        {/* Body (Green Shirt) */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 1.0, 32]} />
          <meshStandardMaterial color="#00ff88" />
        </mesh>

        {/* Pelvis (Black Shorts) */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 32]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        {/* Arms */}
        <group position={[-0.5, 0.8, 0]} ref={rightArm}>
           {/* Shifting origin so it rotates from shoulder */}
           <mesh position={[0, -0.4, 0]}>
             <cylinderGeometry args={[0.1, 0.1, 0.8, 16]} />
             <meshStandardMaterial color="#fcd5ce" />
           </mesh>
        </group>

        <group position={[0.5, 0.8, 0]} ref={leftArm}>
           <mesh position={[0, -0.4, 0]}>
             <cylinderGeometry args={[0.1, 0.1, 0.8, 16]} />
             <meshStandardMaterial color="#fcd5ce" />
           </mesh>
        </group>
      </group>

      {/* Legs */}
      <group position={[-0.2, -0.5, 0]} ref={rightLeg}>
         <mesh position={[0, -0.5, 0]}>
           <cylinderGeometry args={[0.15, 0.1, 1.0, 16]} />
           <meshStandardMaterial color="#fcd5ce" />
         </mesh>
      </group>

      <group position={[0.2, -0.5, 0]} ref={leftLeg}>
         <mesh position={[0, -0.5, 0]}>
           <cylinderGeometry args={[0.15, 0.1, 1.0, 16]} />
           <meshStandardMaterial color="#fcd5ce" />
         </mesh>
      </group>
    </group>
  );
}
