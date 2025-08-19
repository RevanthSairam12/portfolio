import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function AngryBird(props) {
  const groupRef = useRef();
  const leftWingRef = useRef();
  const rightWingRef = useRef();
  const eyesRef = useRef();
  const tailRef = useRef();

  // Flying animation with wing flapping
  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      // Smooth flying motion - figure-8 pattern
      groupRef.current.position.x = Math.sin(time * 0.5) * 0.3;
      groupRef.current.position.y = Math.sin(time * 0.8) * 0.4 + Math.cos(time * 0.3) * 0.2;
      groupRef.current.position.z = Math.cos(time * 0.4) * 0.2;

      // Banking motion while flying
      groupRef.current.rotation.z = Math.sin(time * 0.5) * 0.2;
      groupRef.current.rotation.y = Math.sin(time * 0.3) * 0.1;
    }

    // Wing flapping animation
    if (leftWingRef.current && rightWingRef.current) {
      const wingFlap = Math.sin(time * 8) * 0.8; // Fast wing flapping
      leftWingRef.current.rotation.z = wingFlap + 0.3;
      rightWingRef.current.rotation.z = -wingFlap - 0.3;

      // Wing up/down motion
      const wingBeat = Math.sin(time * 8) * 0.1;
      leftWingRef.current.position.y = wingBeat;
      rightWingRef.current.position.y = wingBeat;
    }

    // Tail movement for steering
    if (tailRef.current) {
      tailRef.current.rotation.y = Math.sin(time * 2) * 0.2;
      tailRef.current.rotation.x = Math.cos(time * 1.5) * 0.1;
    }

    // Eye blinking animation
    if (eyesRef.current) {
      const blinkTime = Math.sin(time * 3);
      if (blinkTime > 0.95) {
        eyesRef.current.scale.y = 0.1;
      } else {
        eyesRef.current.scale.y = 1;
      }
    }
  });

  return (
    <group ref={groupRef} {...props} dispose={null}>
      {/* Main body - blue bird body */}
      <mesh position={[0, 0, 0]} scale={[1.2, 1, 1.4]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Belly - lighter blue */}
      <mesh position={[0, -0.2, 0.6]} scale={[0.7, 0.6, 0.4]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial color="#60a5fa" />
      </mesh>

      {/* Head - slightly larger */}
      <mesh position={[0, 0.3, 0.8]} scale={[0.8, 0.8, 0.8]}>
        <sphereGeometry args={[0.6, 24, 24]} />
        <meshStandardMaterial color="#1d4ed8" />
      </mesh>

      {/* Eyes group */}
      <group ref={eyesRef} position={[0, 0.5, 1.2]}>
        {/* Left eye white */}
        <mesh position={[-0.2, 0, 0]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Right eye white */}
        <mesh position={[0.2, 0, 0]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        {/* Left pupil */}
        <mesh position={[-0.2, 0, 0.12]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>

        {/* Right pupil */}
        <mesh position={[0.2, 0, 0.12]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </group>

      {/* Left Wing */}
      <group ref={leftWingRef} position={[-0.8, 0.2, 0]}>
        <mesh rotation={[0, 0, 0.3]} scale={[1.5, 0.8, 0.2]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#1e40af" />
        </mesh>
        {/* Wing tip */}
        <mesh position={[-0.6, 0, 0]} rotation={[0, 0, 0.5]} scale={[1, 0.6, 0.15]}>
          <sphereGeometry args={[0.4, 12, 12]} />
          <meshStandardMaterial color="#1e3a8a" />
        </mesh>
      </group>

      {/* Right Wing */}
      <group ref={rightWingRef} position={[0.8, 0.2, 0]}>
        <mesh rotation={[0, 0, -0.3]} scale={[1.5, 0.8, 0.2]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#1e40af" />
        </mesh>
        {/* Wing tip */}
        <mesh position={[0.6, 0, 0]} rotation={[0, 0, -0.5]} scale={[1, 0.6, 0.15]}>
          <sphereGeometry args={[0.4, 12, 12]} />
          <meshStandardMaterial color="#1e3a8a" />
        </mesh>
      </group>

      {/* Beak */}
      <mesh position={[0, 0.3, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>

      {/* Tail feathers */}
      <group ref={tailRef} position={[0, 0, -1.2]}>
        <mesh position={[-0.15, 0.2, 0]} rotation={[0, 0, 0.2]} scale={[0.8, 1.2, 0.1]}>
          <sphereGeometry args={[0.3, 12, 12]} />
          <meshStandardMaterial color="#1e40af" />
        </mesh>

        <mesh position={[0, 0.3, 0]} scale={[0.6, 1.5, 0.1]}>
          <sphereGeometry args={[0.3, 12, 12]} />
          <meshStandardMaterial color="#2563eb" />
        </mesh>

        <mesh position={[0.15, 0.2, 0]} rotation={[0, 0, -0.2]} scale={[0.8, 1.2, 0.1]}>
          <sphereGeometry args={[0.3, 12, 12]} />
          <meshStandardMaterial color="#1e40af" />
        </mesh>
      </group>

      {/* Top feather crest */}
      <mesh position={[0, 0.9, 0.6]} rotation={[0.3, 0, 0]} scale={[0.4, 1, 0.1]}>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial color="#1e3a8a" />
      </mesh>
    </group>
  );
}

export default AngryBird;
