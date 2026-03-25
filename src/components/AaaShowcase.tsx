"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  SoftShadows,
  Sparkles,
  Stars,
  Text,
} from "@react-three/drei";
import {
  Bloom,
  DepthOfField,
  EffectComposer,
  ToneMapping,
} from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import * as THREE from "three";

function CyberCharacter({
  position,
  suitColor,
}: {
  position: [number, number, number];
  suitColor: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const eyeLeftRef = useRef<THREE.Mesh>(null);
  const eyeRightRef = useRef<THREE.Mesh>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const px = state.pointer.x * 0.18;
    const py = state.pointer.y * 0.08;

    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 1.8) * 0.03;
      groupRef.current.rotation.y = Math.sin(t * 0.7) * 0.08;
    }
    if (eyeLeftRef.current) {
      eyeLeftRef.current.position.x = -0.055 + px;
      eyeLeftRef.current.position.y = 0.26 + py;
    }
    if (eyeRightRef.current) {
      eyeRightRef.current.position.x = 0.055 + px;
      eyeRightRef.current.position.y = 0.26 + py;
    }
    if (armRef.current) {
      armRef.current.rotation.z = Math.sin(t * 2.8) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial color="#f3c7a8" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.04, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.34, 6, 12]} />
        <meshStandardMaterial
          color={suitColor}
          emissive={suitColor}
          emissiveIntensity={0.15}
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>
      <mesh ref={eyeLeftRef} position={[-0.055, 0.26, 0.085]}>
        <sphereGeometry args={[0.016, 12, 12]} />
        <meshStandardMaterial
          color="#6de7ff"
          emissive="#51d8ff"
          emissiveIntensity={1}
        />
      </mesh>
      <mesh ref={eyeRightRef} position={[0.055, 0.26, 0.085]}>
        <sphereGeometry args={[0.016, 12, 12]} />
        <meshStandardMaterial
          color="#6de7ff"
          emissive="#51d8ff"
          emissiveIntensity={1}
        />
      </mesh>
      <group ref={armRef} position={[0.14, 0.09, 0]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.026, 0.18, 4, 8]} />
          <meshStandardMaterial color="#f3c7a8" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function WorkshopCore() {
  const worldRef = useRef<THREE.Group>(null);
  const holoRef = useRef<THREE.Group>(null);
  const keyboardRef = useRef<THREE.Group>(null);
  const iconsRef = useRef<THREE.Group>(null);
  const carRef = useRef<THREE.Group>(null);

  const smallKeys = useMemo(
    () => [
      [-0.46, 0.12, 0.35],
      [-0.36, 0.12, 0.35],
      [-0.26, 0.12, 0.35],
      [-0.16, 0.12, 0.35],
      [-0.06, 0.12, 0.35],
      [0.04, 0.12, 0.35],
      [0.14, 0.12, 0.35],
      [0.24, 0.12, 0.35],
      [0.34, 0.12, 0.35],
      [0.44, 0.12, 0.35],
    ],
    [],
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (worldRef.current) {
      worldRef.current.rotation.y = t * 0.15;
      worldRef.current.position.y = Math.sin(t * 0.65) * 0.03;
    }
    if (holoRef.current) {
      holoRef.current.rotation.y = -t * 0.45;
      holoRef.current.position.y = 0.72 + Math.sin(t * 1.2) * 0.04;
    }
    if (keyboardRef.current) {
      keyboardRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity =
          0.1 + Math.abs(Math.sin(t * 2.1 + idx * 0.18)) * 0.9;
      });
    }
    if (iconsRef.current) {
      iconsRef.current.rotation.y = t * 0.25;
    }
    if (carRef.current) {
      const a = t * 0.8 + 0.5;
      const r = 1.24;
      carRef.current.position.x = Math.cos(a) * r;
      carRef.current.position.z = Math.sin(a) * r;
      carRef.current.position.y = -0.07;
      carRef.current.rotation.y = -a + Math.PI / 2;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.35}>
      <group ref={worldRef}>
        <mesh position={[0, -0.24, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.35, 2.5, 0.35, 56]} />
          <meshStandardMaterial color="#141822" metalness={0.42} roughness={0.52} />
        </mesh>
        <mesh position={[0, -0.02, 0]} receiveShadow>
          <cylinderGeometry args={[2.2, 2.3, 0.14, 56]} />
          <meshStandardMaterial color="#1a2130" metalness={0.3} roughness={0.6} />
        </mesh>

        <mesh position={[0, 0.12, 0.05]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.08, 0.75]} />
          <meshStandardMaterial color="#1f2937" metalness={0.65} roughness={0.25} />
        </mesh>

        <group ref={keyboardRef}>
          {smallKeys.map((k, idx) => (
            <mesh key={`key-${idx}`} position={k as [number, number, number]}>
              <boxGeometry args={[0.07, 0.03, 0.05]} />
              <meshStandardMaterial
                color="#1d4ed8"
                emissive="#3b82f6"
                emissiveIntensity={0.2}
                metalness={0.2}
                roughness={0.25}
              />
            </mesh>
          ))}
        </group>

        <mesh position={[0.64, 0.11, 0.22]}>
          <cylinderGeometry args={[0.11, 0.11, 0.02, 24]} />
          <meshStandardMaterial color="#111827" metalness={0.3} roughness={0.48} />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0.35, 0]} position={[0, -0.03, 0]}>
          <torusGeometry args={[1.24, 0.11, 20, 130]} />
          <meshStandardMaterial color="#0a0d14" roughness={0.82} metalness={0.08} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.35, 0]} position={[0, -0.015, 0]}>
          <torusGeometry args={[1.24, 0.03, 12, 130]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.7} metalness={0.06} />
        </mesh>

        <group ref={holoRef} position={[0, 0.72, 0]}>
          <mesh>
            <torusGeometry args={[0.44, 0.01, 16, 120]} />
            <meshStandardMaterial
              color="#67e8f9"
              emissive="#22d3ee"
              emissiveIntensity={1.2}
              transparent
              opacity={0.75}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.16, 0.28, 64]} />
            <meshStandardMaterial
              color="#a78bfa"
              emissive="#8b5cf6"
              emissiveIntensity={1}
              transparent
              opacity={0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
          <Text
            position={[0, 0.17, 0]}
            fontSize={0.065}
            color="#cffafe"
            anchorX="center"
            anchorY="middle"
          >
            KAIZEN / PROJECT 01
          </Text>
          <Text
            position={[0, 0.08, 0]}
            fontSize={0.045}
            color="#93c5fd"
            anchorX="center"
            anchorY="middle"
          >
            BUILD v4.2
          </Text>
          <mesh position={[0, -0.02, 0]} castShadow>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color="#dbeafe"
              emissive="#93c5fd"
              emissiveIntensity={0.8}
              roughness={0.35}
              metalness={0.1}
            />
          </mesh>
        </group>

        <CyberCharacter position={[-0.95, 0.02, -0.52]} suitColor="#ec4899" />
        <CyberCharacter position={[0.95, 0.02, -0.48]} suitColor="#6366f1" />

        <group ref={iconsRef} position={[0, 0.15, 0]}>
          <group position={[-1.05, 0.18, 0.92]} rotation={[0.2, 0.4, -0.25]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.15, 0.26, 6, 12]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.22} />
            </mesh>
            <mesh position={[-0.06, 0.02, 0.16]}>
              <boxGeometry args={[0.03, 0.03, 0.03]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#22d3ee"
                emissiveIntensity={0.9}
              />
            </mesh>
            <mesh position={[0.08, -0.02, 0.16]}>
              <sphereGeometry args={[0.02, 10, 10]} />
              <meshStandardMaterial
                color="#f43f5e"
                emissive="#f43f5e"
                emissiveIntensity={0.8}
              />
            </mesh>
          </group>

          <group position={[0.08, 0.24, 1.18]} rotation={[0.7, 0.1, 0.45]}>
            <mesh castShadow>
              <torusGeometry args={[0.18, 0.04, 22, 80]} />
              <meshStandardMaterial
                color="#67e8f9"
                emissive="#0891b2"
                emissiveIntensity={0.45}
                metalness={0.35}
                roughness={0.15}
                transparent
                opacity={0.85}
              />
            </mesh>
          </group>

          <group position={[1.03, 0.2, 0.84]} rotation={[0.1, -0.5, 0.15]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.08, 0.15, 0.28, 5]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.62} roughness={0.28} />
            </mesh>
            <mesh position={[0.11, 0.03, 0]} castShadow>
              <boxGeometry args={[0.03, 0.28, 0.03]} />
              <meshStandardMaterial color="#f1f5f9" metalness={0.68} roughness={0.22} />
            </mesh>
          </group>
        </group>

        <group ref={carRef}>
          <mesh castShadow>
            <boxGeometry args={[0.24, 0.08, 0.12]} />
            <meshStandardMaterial color="#ef4444" roughness={0.3} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.06, 0]} castShadow>
            <boxGeometry args={[0.13, 0.06, 0.1]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.25} metalness={0.1} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function AaaShowcase({ title }: { title: string }) {
  return (
    <div className="relative my-12 h-[640px] w-full overflow-hidden rounded-3xl border border-zinc-800 bg-[#08080a] shadow-2xl">
      <div className="absolute left-6 top-6 z-10 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white/85">
        {title}
      </div>

      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.45, 4.4], fov: 46 }}
        gl={{ antialias: true }}
      >
        <SoftShadows size={18} samples={18} focus={0.4} />
        <color attach="background" args={["#070709"]} />
        <fog attach="fog" args={["#070709", 7, 16]} />

        <ambientLight intensity={0.12} />
        <spotLight
          position={[5, 6, 3]}
          angle={0.42}
          penumbra={0.9}
          intensity={1.85}
          castShadow
          color="#ffd59f"
        />
        <pointLight position={[-3.8, 1.2, -2.5]} intensity={1.15} color="#57a5ff" />
        <pointLight position={[3.8, 0.7, 2.5]} intensity={0.65} color="#ff2b58" />

        <Stars radius={65} depth={55} count={2600} factor={3} saturation={0} fade speed={0.65} />
        <Environment preset="studio" blur={0.5} />
        <Sparkles count={95} scale={[6, 3, 6]} size={2} speed={0.2} color="#dbeafe" />
        <WorkshopCore />

        <Text position={[0, -1.85, 0]} color="#d4d4d8" fontSize={0.19} letterSpacing={0.08}>
          KAIZEN / CYBERPUNK WORKSHOP
        </Text>

        <ContactShadows position={[0, -0.42, 0]} opacity={0.55} scale={8} blur={1.7} far={2.1} />

        <EffectComposer>
          <Bloom intensity={0.6} luminanceThreshold={0.35} luminanceSmoothing={0.55} />
          <DepthOfField focusDistance={0.014} focalLength={0.02} bokehScale={1.35} />
          <ToneMapping mode={ToneMappingMode.REINHARD2} />
        </EffectComposer>

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 0]} receiveShadow>
          <circleGeometry args={[2.6, 72]} />
          <meshStandardMaterial color="#080b11" roughness={0.95} metalness={0.05} />
        </mesh>

        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={2.4}
          maxDistance={7.5}
          minPolarAngle={Math.PI / 3.9}
          maxPolarAngle={Math.PI / 1.75}
          autoRotate
          autoRotateSpeed={0.45}
        />
      </Canvas>
    </div>
  );
}

