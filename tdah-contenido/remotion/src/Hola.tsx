import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import "./fuentes";

export type Estilo = "papel" | "neon" | "minimal" | "comic";
const PALABRA = "HOLA";

export const Hola: React.FC<{ estilo: Estilo }> = ({ estilo }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const letra = (i: number, cfg = { damping: 11, stiffness: 140 }) =>
    spring({ frame: frame - 6 - i * 5, fps, config: cfg });

  if (estilo === "papel") {
    // stop-motion: el tiempo avanza en saltos de 2 fotogramas
    const f2 = Math.floor(frame / 2) * 2;
    const jx = Math.sin(f2 * 12.9898) * 1.5, jy = Math.cos(f2 * 78.233) * 1.5;
    return (
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%,#2a6f76,#1F5C63 40%,#123A3F)", alignItems: "center", justifyContent: "center", transform: `translate(${jx}px,${jy}px)` }}>
        <div style={{ display: "flex", perspective: 900 }}>
          {[...PALABRA].map((c, i) => {
            const p = Math.round(spring({ frame: f2 - 6 - i * 5, fps, config: { damping: 11, stiffness: 140 } }) * 12) / 12;
            return (
              <span key={i} style={{ fontFamily: "Archivo", fontSize: 300, color: i % 2 ? "#E8A33D" : "#F3E9D8", display: "inline-block", transformOrigin: "50% 100%", transform: `rotateX(${(1 - p) * -95}deg)`, opacity: p > 0.02 ? 1 : 0,
                textShadow: "0 2px 0 #b9a888,0 4px 0 #b9a888,0 6px 0 #a49373,0 8px 0 #a49373,0 10px 0 #8d7c5e,0 26px 30px rgba(0,0,0,.45)" }}>{c}</span>
            );
          })}
        </div>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at center,transparent 45%,rgba(10,8,6,.55))" }} />
      </AbsoluteFill>
    );
  }
  if (estilo === "neon") {
    const flick = frame % 23 === 0 ? 0.6 : 1;
    return (
      <AbsoluteFill style={{ background: "#0B0F1A", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", opacity: flick }}>
          {[...PALABRA].map((c, i) => {
            const p = letra(i);
            return (
              <span key={i} style={{ fontFamily: "Bebas", fontSize: 360, color: i % 2 ? "#00E5D4" : "#FF2E88", transform: `scale(${0.3 + 0.7 * p})`, opacity: p,
                textShadow: `0 0 ${20 + 40 * p}px currentColor, 0 0 90px currentColor` }}>{c}</span>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }
  if (estilo === "minimal") {
    return (
      <AbsoluteFill style={{ background: "#F3EEE6", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex" }}>
          {[...PALABRA].map((c, i) => {
            const o = interpolate(frame, [8 + i * 4, 26 + i * 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <span key={i} style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 260, color: "#1E1A17", letterSpacing: -6, opacity: o, transform: `translateY(${(1 - o) * 40}px)` }}>{c}</span>;
          })}
        </div>
      </AbsoluteFill>
    );
  }
  // cómic
  const rayos = interpolate(frame, [0, 90], [0, 40]);
  return (
    <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${rayos}deg,#FFD23F 0 10deg,#FFB627 10deg 20deg)`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex" }}>
        {[...PALABRA].map((c, i) => {
          const p = letra(i, { damping: 6, stiffness: 180 });
          return (
            <span key={i} style={{ fontFamily: "Archivo", fontSize: 300, color: ["#E63946", "#1D8DE0", "#2BB673", "#7B2CBF"][i], WebkitTextStroke: "12px #111", paintOrder: "stroke fill",
              transform: `scale(${p}) rotate(${(i % 2 ? 6 : -6) * p}deg)`, textShadow: "12px 12px 0 #111" }}>{c}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
