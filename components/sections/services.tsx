'use client'

import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/shared/glass-card'
import { SectionHeader } from '@/components/shared/section-header'
import {
  StaggerContainer,
  StaggerItem,
} from '@/components/shared/animated-element'

interface ServicesProps {
  onBookingClick: () => void
}

const packages = [
  {
    name: 'Introductory',
    description: 'Perfect for first-timers',
    price: { single: 149, member: 119 },
    sessions: '1 session',
    features: [
      'Single area treatment',
      'Skin consultation',
      'Patch test included',
      'Aftercare kit',
    ],
    popular: false,
  },
  {
    name: 'Signature',
    description: 'Our most popular choice',
    price: { single: 399, member: 299 },
    sessions: '3 sessions',
    features: [
      'Up to 2 areas',
      'Priority scheduling',
      'Complimentary touch-ups',
      'Dedicated specialist',
      'Premium aftercare',
    ],
    popular: true,
  },
  {
    name: 'Full Body',
    description: 'Complete transformation',
    price: { single: 899, member: 699 },
    sessions: '6 sessions',
    features: [
      'All body areas',
      'VIP scheduling',
      'Unlimited touch-ups',
      'Personal concierge',
      'Luxury spa amenities',
      'Complimentary skincare',
    ],
    popular: false,
  },
]

export function Services({ onBookingClick }: ServicesProps) {
  const [isMonthly, setIsMonthly] = useState(false)

  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="content-width">
        <SectionHeader
          subtitle="Pricing"
          title="Investment in Confidence"
          description="Transparent pricing with no hidden fees. Choose the package that fits your goals."
        />

        {/* Pricing Toggle */}
        <div className="mb-12 flex items-center justify-center gap-4">
          <span
            className={cn(
              'text-sm font-medium transition-colors',
              !isMonthly ? 'text-foreground' : 'text-muted-foreground'
            )}
          >
            Single Session
          </span>
          <button
            onClick={() => setIsMonthly(!isMonthly)}
            className="relative h-7 w-14 rounded-full bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            role="switch"
            aria-checked={isMonthly}
          >
            <motion.div
              className="absolute top-1 size-5 rounded-full bg-accent"
              animate={{ left: isMonthly ? 'calc(100% - 24px)' : '4px' }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </button>
          <span
            className={cn(
              'text-sm font-medium transition-colors',
              isMonthly ? 'text-foreground' : 'text-muted-foreground'
            )}
          >
            Member Pricing
            <span className="ml-1.5 rounded-full bg-accent/10 px-2 py-0.5 text-xs text-accent">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards */}
        <StaggerContainer className="grid gap-8 lg:grid-cols-3 lg:gap-10">
          {packages.map((pkg) => (
            <StaggerItem key={pkg.name}>
              <GlassCard
                hover={false}
                className={cn(
                  'relative flex h-full flex-col p-8',
                  pkg.popular &&
                    'border-2 border-accent shadow-lg shadow-accent/10'
                )}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                      <Sparkles className="size-3" />
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-foreground">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {pkg.description}
                  </p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      ${isMonthly ? pkg.price.member : pkg.price.single}
                    </span>
                    <span className="text-muted-foreground">
                      / {pkg.sessions}
                    </span>
                  </div>
                  {isMonthly && (
                    <p className="mt-1 text-sm text-accent">
                      Save ${pkg.price.single - pkg.price.member} with membership
                    </p>
                  )}
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={onBookingClick}
                  className={cn(
                    'w-full py-6',
                    pkg.popular ? 'btn-gold' : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  )}
                >
                  {pkg.popular ? 'Get Started' : 'Select Package'}
                </Button>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Note */}
        <p className="mt-8 text-center text-sm text-muted-foreground">
          All packages include a complimentary consultation. Payment plans
          available.
        </p>
      </div>
    </section>
  )
}
