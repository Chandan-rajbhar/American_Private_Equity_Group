import React from 'react';
import { motion } from 'framer-motion';

const PARTICLES = [
  { id: 1, x: -72, y: -58, delay: 0.15, size: 4 },
  { id: 2, x: 76, y: -48, delay: 0.3, size: 5 },
  { id: 3, x: -64, y: 62, delay: 0.45, size: 3.5 },
  { id: 4, x: 68, y: 58, delay: 0.25, size: 4 },
  { id: 5, x: 0, y: -88, delay: 0.35, size: 4.5 },
  { id: 6, x: -90, y: 6, delay: 0.4, size: 3 },
  { id: 7, x: 92, y: -4, delay: 0.2, size: 3.5 },
];

/**
 * Lotus-inspired zooming animation motif strictly for the Splash Screen.
 * Gradually zooms in with layered petal opacity/scale before fading to reveal the APEG logo.
 */
export function LotusSplashMotif({ phase }) {
  const isFadingOut = phase === 'brand';

  return (
    <div className="relative flex h-56 w-56 items-center justify-center">
      {/* Subtle corporate blue radial aura */}
      <motion.div
        initial={{ scale: 0.45, opacity: 0 }}
        animate={{
          scale: isFadingOut ? 1.55 : [0.55, 1.08, 1.22],
          opacity: isFadingOut ? 0 : [0, 0.55, 0.38],
        }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        className="absolute h-44 w-44 rounded-full bg-[#3A7CA5]/30 blur-2xl"
      />

      {/* Ambient light particles */}
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: isFadingOut ? 0 : [0, 0.75, 0],
            scale: isFadingOut ? 0 : [0.4, 1.1, 0.5],
          }}
          transition={{
            duration: 1.9,
            delay: p.delay,
            ease: 'easeOut',
          }}
          style={{ width: p.size, height: p.size }}
          className="absolute rounded-full bg-[#BAC6D1] shadow-[0_0_8px_rgba(186,198,209,0.85)]"
        />
      ))}

      {/* Zooming geometric lotus motif */}
      <motion.svg
        viewBox="0 0 200 200"
        className="h-44 w-44"
        initial={{ scale: 0.38, opacity: 0, rotate: -8 }}
        animate={{
          scale: isFadingOut ? 1.45 : 1.08,
          opacity: isFadingOut ? 0 : 1,
          rotate: 0,
        }}
        transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <linearGradient id="lotusOuter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#EBF2F7" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#3A7CA5" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="lotusInner" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#BAC6D1" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        {/* Outer halo ring */}
        <motion.circle
          cx="100"
          cy="108"
          r="64"
          fill="none"
          stroke="#BAC6D1"
          strokeOpacity="0.22"
          strokeWidth="1"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.15 }}
        />

        {/* Far left & right outer petals */}
        <motion.path
          d="M100 144 C70 138, 40 112, 34 78 C64 82, 86 106, 100 144 Z"
          fill="url(#lotusOuter)"
          initial={{ scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.72 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          style={{ transformOrigin: '100px 144px' }}
        />
        <motion.path
          d="M100 144 C130 138, 160 112, 166 78 C136 82, 114 106, 100 144 Z"
          fill="url(#lotusOuter)"
          initial={{ scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.72 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          style={{ transformOrigin: '100px 144px' }}
        />

        {/* Mid left & right petals */}
        <motion.path
          d="M100 146 C68 128, 54 90, 62 52 C84 70, 96 104, 100 146 Z"
          fill="url(#lotusOuter)"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.88 }}
          transition={{ duration: 1.05, delay: 0.12 }}
          style={{ transformOrigin: '100px 146px' }}
        />
        <motion.path
          d="M100 146 C132 128, 146 90, 138 52 C116 70, 104 104, 100 146 Z"
          fill="url(#lotusOuter)"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.88 }}
          transition={{ duration: 1.05, delay: 0.12 }}
          style={{ transformOrigin: '100px 146px' }}
        />

        {/* Central luminous petal */}
        <motion.path
          d="M100 148 C78 118, 80 70, 100 36 C120 70, 122 118, 100 148 Z"
          fill="url(#lotusInner)"
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.95 }}
          style={{ transformOrigin: '100px 148px' }}
        />

        {/* Delicate base arc */}
        <path
          d="M62 152 Q100 162 138 152"
          fill="none"
          stroke="#EBF2F7"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </motion.svg>
    </div>
  );
}
