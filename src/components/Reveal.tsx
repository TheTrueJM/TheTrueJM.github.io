"use client";

import useScrollReveal from "@/hooks/useScrollReveal";


interface RevealProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
}


export default function Reveal({
  children,
  direction = "up",
  delay = 0,
}: RevealProps) {
  const { ref, isVisible } = useScrollReveal();

  const directionClass = `reveal-${direction}`;

  return (
    <div
      ref={ref}
      className={`reveal-base ${directionClass} ${isVisible ? "reveal-visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}