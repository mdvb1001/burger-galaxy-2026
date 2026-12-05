"use client";

import { useEffect } from "react";

const SVG_NS = "http://www.w3.org/2000/svg";
// Same four-point star as the logo sparkle.
const STAR_PATH =
  "M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z";
const STAR_COUNT = 7;
const DURATION_MS = 800;

function spawnStar(x: number, y: number, angle: number) {
  const size = 8 + Math.random() * 6;
  const distance = 30 + Math.random() * 25;
  const dx = Math.cos(angle) * distance;
  const dy = Math.sin(angle) * distance;
  const spin = (Math.random() - 0.5) * 180;

  const star = document.createElementNS(SVG_NS, "svg");
  star.setAttribute("viewBox", "0 0 24 24");
  star.setAttribute("aria-hidden", "true");
  Object.assign(star.style, {
    position: "fixed",
    left: `${x}px`,
    top: `${y}px`,
    width: `${size}px`,
    height: `${size}px`,
    color: "#2dd4bf",
    fill: "currentColor",
    pointerEvents: "none",
    zIndex: "9999",
  });
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", STAR_PATH);
  star.append(path);
  document.body.append(star);

  const animation = star.animate(
    [
      { transform: "translate(-50%, -50%) scale(0.3) rotate(0deg)", opacity: 1 },
      {
        transform: `translate(calc(-50% + ${dx * 0.75}px), calc(-50% + ${dy * 0.75}px)) scale(1) rotate(${spin / 2}deg)`,
        opacity: 1,
        offset: 0.35,
      },
      {
        transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0) rotate(${spin}deg)`,
        opacity: 0,
      },
    ],
    { duration: DURATION_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
  );
  animation.onfinish = () => star.remove();
  animation.oncancel = () => star.remove();
}

/**
 * Decorative burst of stars at the pointer on every click. Stars are plain DOM
 * nodes (no React state, so clicks never re-render the app), ignore the pointer,
 * and are skipped when the user prefers reduced motion.
 */
export function StarBurst() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function handlePointerDown(event: PointerEvent) {
      if (event.button !== 0 || reducedMotion.matches) return;
      const offset = Math.random() * Math.PI * 2;
      for (let i = 0; i < STAR_COUNT; i++) {
        const jitter = (Math.random() - 0.5) * 0.5;
        spawnStar(
          event.clientX,
          event.clientY,
          offset + (i / STAR_COUNT) * Math.PI * 2 + jitter,
        );
      }
    }

    document.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return null;
}
