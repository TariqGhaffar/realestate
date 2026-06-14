"use client";

import { useRef, useState, MouseEvent } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  strength?: number;
  as?: "button" | "a";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  type = "button",
  strength = 0.35,
  as: Tag = "button",
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const aRef = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = Tag === "a" ? aRef.current : btnRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * strength;
    const y = (e.clientY - (top + height / 2)) * strength;
    setPos({ x, y });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const sharedMotion = {
    animate: { x: pos.x, y: pos.y },
    transition: { type: "spring" as const, stiffness: 300, damping: 20, mass: 0.5 },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    className,
  };

  if (Tag === "a") {
    return (
      <motion.a
        ref={aRef}
        href={href}
        {...sharedMotion}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={btnRef}
      type={type}
      onClick={onClick}
      {...sharedMotion}
    >
      {children}
    </motion.button>
  );
}
