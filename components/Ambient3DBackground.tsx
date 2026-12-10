"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PointerScrollState {
  pointerX: number;
  pointerY: number;
  scrollProgress: number;
}

function KineticWaveField({ stateRef }: { stateRef: React.RefObject<PointerScrollState> }) {
  const rigRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const pillRef = useRef<THREE.Mesh>(null);

  const { planeGeo, baseZ } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(24, 15, 56, 34);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const initialZ = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      initialZ[i] = pos.getZ(i);
    }
    return { planeGeo: geo, baseZ: initialZ };
  }, []);

  const { starGeo } = useMemo(() => {
    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration/reproducibility
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 37.719) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      positions[i * 3] = (r1 - 0.5) * 22;
      positions[i * 3 + 1] = (r2 - 0.5) * 14;
      positions[i * 3 + 2] = -2 - r3 * 9;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return { starGeo: geo };
  }, []);

  useEffect(() => {
    return () => {
      planeGeo.dispose();
      starGeo.dispose();
    };
  }, [planeGeo, starGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const { pointerX, pointerY, scrollProgress } = stateRef.current;

    // 1. Undulate precision wave mesh
    const pos = planeGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const wave1 = Math.sin(x * 0.42 + t * 0.48) * 0.36;
      const wave2 = Math.cos(y * 0.55 - t * 0.34) * 0.28;
      const ripple = Math.sin((x + y) * 0.28 + t * 0.25) * 0.16;
      pos.setZ(i, baseZ[i] + wave1 + wave2 + ripple);
    }
    pos.needsUpdate = true;

    // 2. Smooth pointer parallax + scroll depth drift
    if (rigRef.current) {
      const targetRotX = -0.58 + pointerY * 0.08 - scrollProgress * 0.22;
      const targetRotY = pointerX * 0.12 + scrollProgress * 0.18;
      const targetY = -1.6 + scrollProgress * 2.1;
      const targetZ = -2.2 - scrollProgress * 1.4;

      const damp = 1 - Math.exp(-3.2 * delta);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, damp);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, damp);
      rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, targetY, damp);
      rigRef.current.position.z = THREE.MathUtils.lerp(rigRef.current.position.z, targetZ, damp);
    }

    // 3. Subtle architectural rings & abstract notch capsule drift
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.06;
      ring1Ref.current.rotation.x = 0.45 + Math.sin(t * 0.22) * 0.08 + pointerY * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.045;
      ring2Ref.current.rotation.y = -0.35 + Math.cos(t * 0.18) * 0.1 + pointerX * 0.18;
    }
    if (pillRef.current) {
      pillRef.current.rotation.y = Math.sin(t * 0.28) * 0.25 + pointerX * 0.3;
      pillRef.current.rotation.x = Math.cos(t * 0.2) * 0.1 + pointerY * 0.15;
      pillRef.current.position.y = 1.65 + Math.sin(t * 0.5) * 0.14 - scrollProgress * 1.6;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[-6, 4, 4]} intensity={1.8} color="#64D2FF" distance={22} />
      <pointLight position={[6, -2, 3]} intensity={1.5} color="#30D158" distance={20} />
      <directionalLight position={[0, 6, 6]} intensity={0.75} color="#f5f5f7" />

      {/* Precision Kinetic Wave Grid (Wireframe + Micro-Points) */}
      <group ref={rigRef} position={[0, -1.6, -2.2]} rotation={[-0.58, 0, 0]}>
        <mesh geometry={planeGeo}>
          <meshBasicMaterial
            color="#d4d4d8"
            wireframe
            transparent
            opacity={0.075}
            depthWrite={false}
          />
        </mesh>
        <points geometry={planeGeo}>
          <pointsMaterial
            color="#30D158"
            size={0.032}
            sizeAttenuation
            transparent
            opacity={0.34}
            depthWrite={false}
          />
        </points>
      </group>

      {/* Distant Architectural Orbital Rings */}
      <mesh ref={ring1Ref} position={[2.8, 0.9, -6.5]}>
        <torusGeometry args={[3.4, 0.008, 12, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.11} depthWrite={false} />
      </mesh>
      <mesh ref={ring2Ref} position={[-3.2, -0.6, -7.8]}>
        <torusGeometry args={[4.2, 0.007, 12, 120]} />
        <meshBasicMaterial color="#64D2FF" transparent opacity={0.12} depthWrite={false} />
      </mesh>

      {/* Subtle Abstract Floating Notch Capsule Silhouette */}
      <mesh ref={pillRef} position={[0, 1.65, -4.8]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.38, 1.9, 12, 24]} />
        <meshStandardMaterial
          color="#0f1014"
          metalness={0.88}
          roughness={0.22}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Deep Space Ambient Micro-Particles */}
      <points geometry={starGeo}>
        <pointsMaterial
          color="#a1a1aa"
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </points>
    </>
  );
}

export function Ambient3DBackground() {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const stateRef = useRef<PointerScrollState>({
    pointerX: 0,
    pointerY: 0,
    scrollProgress: 0,
  });

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onPointerMove = (e: PointerEvent) => {
      stateRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      stateRef.current.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      stateRef.current.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    onScroll();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!mounted || reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.2, 5.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <KineticWaveField stateRef={stateRef} />
      </Canvas>

      {/* Soft edge vignette to preserve crisp typography contrast */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_15%,rgba(0,0,0,0.72)_88%)]" />
    </div>
  );
}
