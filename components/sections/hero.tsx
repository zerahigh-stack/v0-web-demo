'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Shield, Star, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GradientMesh } from '@/components/shared/gradient-mesh'

interface HeroProps {
  onBookingClick: () => void
}

export function Hero({ onBookingClick }: HeroProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16 md:pt-20">
      {/* Animated Gradient Mesh Background */}
      <GradientMesh />

      <div className="content-width relative z-10 px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent"
          >
            <Star className="size-4 fill-accent" />
            <span>Trusted by 10,000+ clients</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl xl:text-7xl"
          >
            Silky Smooth Skin,{' '}
            <span className="text-gradient-gold">Permanently</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl"
          >
            Medical-grade precision meets spa-level comfort. Experience
            FDA-approved laser treatments delivered by board-certified
            specialists in a luxurious setting.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              onClick={onBookingClick}
              size="lg"
              className="btn-gold h-14 w-full rounded-full px-8 text-base sm:w-auto"
            >
              Reserve Your Treatment
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-14 w-full rounded-full px-8 text-base sm:w-auto"
              asChild
            >
              <a href="#services">View Services</a>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10"
          >
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="size-5 text-accent" />
              <span>FDA Approved</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Award className="size-5 text-accent" />
              <span>Board Certified</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="size-5 text-accent" />
              <span>5-Star Rated</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-muted-foreground/30 p-1"
        >
          <div className="h-2 w-1 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}
