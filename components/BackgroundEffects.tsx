"use client";
import React, { useRef, useEffect } from "react";

// Magnetizing Lines Background - inspired by Framer's Magnetizing Lines
export function MagnetizingLinesBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = Array.from(container.querySelectorAll("span")) as HTMLElement[];
    const thickness = 1;
    const length = 5;
    const baseAngle = -15;
    const shrinkRadius = 200;

    const onPointerMove = (e: PointerEvent | MouseEvent) => {
      const px = "clientX" in e ? e.clientX : (e as any).x;
      const py = "clientY" in e ? e.clientY : (e as any).y;

      for (const item of items) {
        const rect = item.getBoundingClientRect();
        const cx = rect.x + rect.width / 2;
        const cy = rect.y + rect.height / 2;
        const dx = px - cx;
        const dy = py - cy;
        const dist = Math.hypot(dx, dy);
        const c = Math.sqrt(dx * dx + dy * dy) || 1;

        const r = (Math.acos(dx / c) * 180) / Math.PI * (py > cy ? 1 : -1);
        item.style.setProperty("--rotate", `${r}deg`);

        const t = Math.max(0, Math.min(1, dist / shrinkRadius));
        const k = 1 - Math.pow(1 - t, 3);
        const w = 0.2 + (thickness - 0.2) * k;
        const h = 0.5 + (length - 0.5) * k;

        item.style.setProperty("--thickness", `${w}vmin`);
        item.style.setProperty("--height", `${h}vmin`);
      }
    };

    for (const item of items) {
      item.style.setProperty("--rotate", `${baseAngle}deg`);
      item.style.setProperty("--thickness", `${thickness}vmin`);
      item.style.setProperty("--height", `${length}vmin`);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
        gridTemplateColumns: "repeat(12, 1fr)",
        gridTemplateRows: "repeat(12, 1fr)",
        gap: "0px",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      {Array.from({ length: 144 }, (_, i) => (
        <span
          key={i}
          style={{
            display: "block",
            width: "var(--thickness, 1vmin)",
            height: "var(--height, 5vmin)",
            backgroundColor: "rgba(59, 130, 246, 0.25)",
            transform: "rotate(var(--rotate, -15deg))",
            willChange: "transform, width, height",
            borderRadius: "3px",
          }}
        />
      ))}
    </div>
  );
}

// XOrbit Background - spinning orbit animation
export function XOrbitBackground() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.20,
        }}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <style>{`
            @keyframes orbit1 {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes orbit2 {
              from { transform: rotate(0deg); }
              to { transform: rotate(-360deg); }
            }
            @keyframes orbit3 {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .orbit1 { animation: orbit1 25s linear infinite; transform-origin: 500px 500px; }
            .orbit2 { animation: orbit2 35s linear infinite; transform-origin: 500px 500px; }
            .orbit3 { animation: orbit3 45s linear infinite; transform-origin: 500px 500px; }
          `}</style>
        </defs>
        
        <circle cx="500" cy="500" r="150" fill="none" stroke="#3B82F6" strokeWidth="1.5" className="orbit1" />
        <circle cx="500" cy="500" r="250" fill="none" stroke="#60A5FA" strokeWidth="1.5" className="orbit2" />
        <circle cx="500" cy="500" r="350" fill="none" stroke="#93C5FD" strokeWidth="1.5" className="orbit3" />
        
        <circle cx="500" cy="500" r="150" fill="none" stroke="#0EA5E9" strokeWidth="1" opacity="0.5" className="orbit1" />
        <circle cx="500" cy="500" r="250" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.5" className="orbit2" />
        <circle cx="500" cy="500" r="350" fill="none" stroke="#7DD3FC" strokeWidth="1" opacity="0.5" className="orbit3" />
        
        <circle cx="650" cy="500" r="12" fill="#3B82F6" className="orbit1" />
        <circle cx="750" cy="500" r="10" fill="#60A5FA" className="orbit2" />
        <circle cx="500" cy="750" r="8" fill="#93C5FD" className="orbit3" />
        <circle cx="350" cy="500" r="10" fill="#0EA5E9" className="orbit1" />
      </svg>
    </div>
  );
}

// Combined Background Component
export function BackgroundEffects({ type = "magnetizing" }: { type?: "magnetizing" | "orbit" | "both" }) {
  return (
    <>
      {(type === "magnetizing" || type === "both") && <MagnetizingLinesBackground />}
      {(type === "orbit" || type === "both") && <XOrbitBackground />}
    </>
  );
}
