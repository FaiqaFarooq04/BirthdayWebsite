"use client";

import { motion } from "framer-motion";

type BalloonProps = {
  color: string;
  left: string;
  delay: number;
  duration: number;
  size?: number;
};

export default function Balloon({
  color,
  left,
  delay,
  duration,
  size = 90,
}: BalloonProps) {
  return (
    <motion.div
      initial={{
        y: "110vh",
        opacity: 0,
      }}
      animate={{
        y: "-130vh",
        opacity: [0, 1, 1, 0],
        x: [0, -20, 20, -10, 10],
        rotate: [-6, 6, -4, 4],
      }}
      transition={{
        repeat: Infinity,
        duration,
        delay,
        ease: "linear",
      }}
      className="absolute pointer-events-none"
      style={{
        left,
        width: size,
      }}
    >
      {/* Balloon */}
      <div
        className="relative rounded-full"
        style={{
          width: size,
          height: size * 1.25,
          background: `radial-gradient(circle at 30% 25%, #ffffff 0%, ${color} 35%, ${color} 80%)`,
          boxShadow: `0 15px 30px ${color}55`,
        }}
      >
        {/* Shine */}
        <div className="absolute left-5 top-5 h-8 w-4 rounded-full bg-white/60 blur-sm" />

        {/* Knot */}
        <div
          className="absolute bottom-[-5px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45"
          style={{
            backgroundColor: color,
          }}
        />
      </div>

      {/* String */}
      <svg
        width={size}
        height="120"
      >
        <path
          d="M45 0 C35 20 55 40 45 60 C35 80 55 100 45 120"
          stroke="#777"
          strokeWidth="1.8"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}