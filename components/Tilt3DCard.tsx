"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
  perspective?: number;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 5.5,
  glareOpacity = 0.14,
  perspective = 1100,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const hovered = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 26, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 26, mass: 0.5 });
  const smoothHover = useSpring(hovered, { stiffness: 200, damping: 28 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const glareAlpha = useTransform(smoothHover, [0, 1], [0, glareOpacity]);
  const borderAlpha = useTransform(smoothHover, [0, 1], [0, 0.22]);

  const glareBackground = useMotionTemplate`radial-gradient(520px circle at ${glareX} ${glareY}, rgba(255, 255, 255, ${glareAlpha}), transparent 65%)`;
  const borderGlow = useMotionTemplate`radial-gradient(360px circle at ${glareX} ${glareY}, rgba(255, 255, 255, ${borderAlpha}), transparent 60%)`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setEnabled(!reduced && !coarse);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!enabled || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      mouseX.set(x);
      mouseY.set(y);
      hovered.set(1);
    },
    [enabled, hovered, mouseX, mouseY]
  );

  const handlePointerLeave = useCallback(() => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    hovered.set(0);
  }, [hovered, mouseX, mouseY]);

  return (
    <div style={enabled ? { perspective } : undefined} className="relative">
      <motion.div
        ref={cardRef}
        onPointerMove={enabled ? handlePointerMove : undefined}
        onPointerLeave={enabled ? handlePointerLeave : undefined}
        style={
          enabled
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
            : undefined
        }
        className={`relative ${enabled ? "will-change-transform" : ""} ${className}`}
      >
        {children}

        {enabled && (
          <>
            {/* Specular surface glare tracking pointer */}
            <motion.div
              aria-hidden="true"
              style={{ background: glareBackground }}
              className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
            />

            {/* Subtle rim specular highlight */}
            <motion.div
              aria-hidden="true"
              style={{
                background: borderGlow,
                mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                maskComposite: "exclude",
                WebkitMaskComposite: "xor",
                padding: "1px",
              }}
              className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
            />
          </>
        )}
      </motion.div>
    </div>
  );
}
