"use client";

import { useEffect, useRef, useState } from "react";

type CursorVariant = "default" | "interactive" | "preview";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [pressed, setPressed] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let rafId = 0;

    const handleMove = (event: MouseEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);

      const element = event.target as HTMLElement | null;
      if (!element) return;

      if (element.closest("[data-cursor='preview']")) {
        setVariant("preview");
      } else if (
        element.closest("a, button, input, textarea, [data-cursor='interactive']")
      ) {
        setVariant("interactive");
      } else {
        setVariant("default");
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const animate = () => {
      current.x += (target.x - current.x) * 0.22;
      current.y += (target.y - current.y) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const ringSize =
    variant === "preview"
      ? "h-12 w-12 border-secondary bg-secondary/10"
      : variant === "interactive"
        ? "h-10 w-10 border-primary bg-primary/10"
        : "h-7 w-7 border-primary/55 bg-transparent";

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] hidden rounded-full border transition-[width,height,border-color,background-color,opacity] duration-150 ease-out md:block ${ringSize} ${
          visible ? "opacity-100" : "opacity-0"
        } ${pressed ? "scale-90" : "scale-100"}`}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[91] hidden h-1.5 w-1.5 rounded-full bg-primary transition-opacity duration-150 md:block ${
          visible ? "opacity-90" : "opacity-0"
        }`}
      />
    </>
  );
}
