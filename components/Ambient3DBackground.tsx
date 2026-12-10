"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface PointerScrollState {
  pointerX: number;
  pointerY: number;
  scrollProgress: number;
}

function NotchSpaceScene({ stateRef }: { stateRef: React.RefObject<PointerScrollState> }) {
  const waveGroupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const satARef = useRef<THREE.Mesh>(null);
  const satBRef = useRef<THREE.Mesh>(null);
  const cursorLightRef = useRef<THREE.PointLight>(null);
  const starsRef = useRef<THREE.Points>(null);

  // Reusable color helpers (zero GC pressure inside useFrame)
  const colorLow = useMemo(() => new THREE.Color("#0f172a"), []);
  const colorMid = useMemo(() => new THREE.Color("#38bdf8"), []);
  const colorHigh = useMemo(() => new THREE.Color("#30d158"), []);
  const colorWarm = useMemo(() => new THREE.Color("#ff9f0a"), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const dynamicPeak = useMemo(() => new THREE.Color(), []);

  // 1. Dynamic vertex-colored acoustic wave terrain
  const { waveGeo, baseZ } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(28, 16, 64, 36);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const count = pos.count;
    const initialZ = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      initialZ[i] = pos.getZ(i);
      colors[i * 3] = 0.2;
      colors[i * 3 + 1] = 0.5;
      colors[i * 3 + 2] = 0.7;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { waveGeo: geo, baseZ: initialZ };
  }, []);

  // 2. Deep-space starfield particles with per-vertex colors
  const starGeo = useMemo(() => {
    const count = 340;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#e4e4e7"),
      new THREE.Color("#64d2ff"),
      new THREE.Color("#30d158"),
      new THREE.Color("#a5b4fc"),
    ];

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 37.719) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      positions[i * 3] = (r1 - 0.5) * 26;
      positions[i * 3 + 1] = (r2 - 0.5) * 18;
      positions[i * 3 + 2] = -1.5 - r3 * 11;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      waveGeo.dispose();
      starGeo.dispose();
    };
  }, [waveGeo, starGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const { pointerX, pointerY, scrollProgress } = stateRef.current;
    const damp = 1 - Math.exp(-3.4 * delta);

    // Subtle palette shift as user scrolls toward Thermal/Fan section
    const warmMix = Math.max(0, Math.sin(scrollProgress * Math.PI) * 0.45);
    dynamicPeak.copy(colorHigh).lerp(colorWarm, warmMix);

    // 1. Update wave vertices + vertex colors + subtle cursor ripple
    const pos = waveGeo.attributes.position as THREE.BufferAttribute;
    const col = waveGeo.attributes.color as THREE.BufferAttribute;
    const cursorWorldX = pointerX * 8;
    const cursorWorldY = -pointerY * 4.5;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);

      const w1 = Math.sin(x * 0.42 + t * 0.72) * 0.46;
      const w2 = Math.cos(y * 0.56 - t * 0.52) * 0.34;
      const w3 = Math.sin((x - y) * 0.3 + t * 0.4) * 0.22;

      // Soft radial lift near cursor
      const dx = x - cursorWorldX;
      const dy = y - cursorWorldY;
      const distSq = dx * dx + dy * dy;
      const pointerBoost = Math.exp(-distSq * 0.08) * 0.65;

      const height = w1 + w2 + w3 + pointerBoost;
      pos.setZ(i, baseZ[i] + height);

      // Map normalized height [-1, 1.5] -> obsidian -> cyan -> emerald/amber
      const norm = THREE.MathUtils.clamp((height + 0.95) / 2.2, 0, 1);
      if (norm < 0.55) {
        tempColor.copy(colorLow).lerp(colorMid, norm / 0.55);
      } else {
        tempColor.copy(colorMid).lerp(dynamicPeak, (norm - 0.55) / 0.45);
      }
      col.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;

    // 2. Smoothly steer camera with pointer + scroll journey
    const targetCamX = pointerX * 0.55 + Math.sin(scrollProgress * Math.PI * 1.5) * 0.85;
    const targetCamY = 0.25 - pointerY * 0.38 - scrollProgress * 0.75;
    const targetCamZ = 5.4 - scrollProgress * 1.15;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, damp);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, damp);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, damp);
    state.camera.lookAt(0, -0.25 - scrollProgress * 0.35, -3.5);

    // 3. Cursor-tracking 3D light
    if (cursorLightRef.current) {
      cursorLightRef.current.position.x = THREE.MathUtils.lerp(
        cursorLightRef.current.position.x,
        pointerX * 6.5,
        damp * 1.4
      );
      cursorLightRef.current.position.y = THREE.MathUtils.lerp(
        cursorLightRef.current.position.y,
        -pointerY * 3.8,
        damp * 1.4
      );
    }

    // 4. Wave rig gentle tilt on scroll
    if (waveGroupRef.current) {
      waveGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        waveGroupRef.current.rotation.x,
        -0.66 - scrollProgress * 0.24,
        damp
      );
      waveGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        waveGroupRef.current.rotation.z,
        pointerX * 0.08 + scrollProgress * 0.14,
        damp
      );
      waveGroupRef.current.position.y = THREE.MathUtils.lerp(
        waveGroupRef.current.position.y,
        -2.05 + scrollProgress * 1.45,
        damp
      );
    }

    // 5. Gyroscopic orbital rings & glowing signal satellites
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.16;
      ringARef.current.rotation.x = 0.55 + Math.sin(t * 0.35) * 0.12 + pointerY * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.12;
      ringBRef.current.rotation.y = -0.45 + Math.cos(t * 0.28) * 0.15 + pointerX * 0.22;
    }
    if (satARef.current) {
      const a = t * 0.7;
      satARef.current.position.set(
        2.6 + Math.cos(a) * 3.3,
        0.7 + Math.sin(a) * 2.3,
        -6.2 + Math.sin(a) * 1.4
      );
    }
    if (satBRef.current) {
      const b = -t * 0.55 + 1.2;
      satBRef.current.position.set(
        -2.8 + Math.cos(b) * 3.9,
        -0.5 + Math.sin(b) * 2.6,
        -7.2 + Math.cos(b) * 1.5
      );
    }

    // 6. Slow starfield drift
    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.018 + pointerX * 0.04;
      starsRef.current.rotation.x = scrollProgress * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[0, 7, 5]} intensity={1.1} color="#f5f5f7" />
      <pointLight position={[-6, 3.5, 2]} intensity={3.2} color="#38BDF8" distance={24} />
      <pointLight position={[6, -1.5, 2]} intensity={2.8} color="#30D158" distance={22} />

      {/* Interactive Pointer-Tracking 3D Light */}
      <pointLight
        ref={cursorLightRef}
        position={[0, 0, 2.5]}
        intensity={4.2}
        color="#64D2FF"
        distance={14}
      />

      {/* 1. Dynamic Vertex-Colored 3D Acoustic Wave Horizon */}
      <group ref={waveGroupRef} position={[0, -2.05, -2.4]} rotation={[-0.66, 0, 0]}>
        <mesh geometry={waveGeo}>
          <meshBasicMaterial
            vertexColors
            wireframe
            transparent
            opacity={0.22}
            depthWrite={false}
          />
        </mesh>
        <points geometry={waveGeo}>
          <pointsMaterial
            vertexColors
            size={0.048}
            sizeAttenuation
            transparent
            opacity={0.72}
            depthWrite={false}
          />
        </points>
      </group>

      {/* 2. Gyroscopic Orbital Rings & Signal Satellites */}
      <mesh ref={ringARef} position={[2.6, 0.7, -6.2]}>
        <torusGeometry args={[3.3, 0.012, 12, 128]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <mesh ref={satARef} position={[5.9, 0.7, -6.2]}>
        <sphereGeometry args={[0.065, 14, 14]} />
        <meshBasicMaterial color="#38BDF8" />
      </mesh>

      <mesh ref={ringBRef} position={[-2.8, -0.5, -7.2]}>
        <torusGeometry args={[3.9, 0.01, 12, 128]} />
        <meshBasicMaterial color="#30D158" transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <mesh ref={satBRef} position={[-6.7, -0.5, -7.2]}>
        <sphereGeometry args={[0.065, 14, 14]} />
        <meshBasicMaterial color="#30D158" />
      </mesh>

      {/* 3. Deep Space Multi-Tint Micro-Particles */}
      <points ref={starsRef} geometry={starGeo}>
        <pointsMaterial
          vertexColors
          size={0.04}
          sizeAttenuation
          transparent
          opacity={0.55}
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
        camera={{ position: [0, 0.25, 5.4], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <NotchSpaceScene stateRef={stateRef} />
      </Canvas>

      {/* Balanced edge vignette so foreground text stays razor-sharp */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.72)_92%)]" />
    </div>
  );
}
