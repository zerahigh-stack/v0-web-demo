'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface GradientMeshProps {
  className?: string
}

export function GradientMesh({ className }: GradientMeshProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-background/80 to-background" />
      
      {/* Animated mesh blobs */}
      <motion.div
        className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, oklch(0.769 0.124 85.806 / 0.3) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -30, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute -left-24 top-1/4 h-[400px] w-[400px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, oklch(0.85 0.08 85 / 0.25) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -25, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.9, 1.05, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, oklch(0.929 0.006 264.531 / 0.4) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -25, 35, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-1/3 h-[300px] w-[300px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, oklch(0.769 0.124 85.806 / 0.2) 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -35, 25, 0],
          y: [0, 30, -40, 0],
          scale: [1, 0.85, 1.1, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />
      
      {/* Subtle noise overlay for texture */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}
