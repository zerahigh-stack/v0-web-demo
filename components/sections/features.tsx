'use client'

import { Zap, Shield, Clock, Award, Heart, Sparkles } from 'lucide-react'
import { GlassCard } from '@/components/shared/glass-card'
import { SectionHeader } from '@/components/shared/section-header'
import { StaggerContainer, StaggerItem } from '@/components/shared/animated-element'

const features = [
  {
    icon: Zap,
    title: 'Advanced Technology',
    description:
      'State-of-the-art FDA-approved laser systems designed for all skin types with maximum efficacy.',
  },
  {
    icon: Shield,
    title: 'Medical Expertise',
    description:
      'Board-certified specialists with over 15 years of experience in aesthetic medicine.',
  },
  {
    icon: Clock,
    title: 'Quick Sessions',
    description:
      'Most treatments completed in under 30 minutes. Perfect for your busy schedule.',
  },
  {
    icon: Award,
    title: 'Proven Results',
    description:
      'Up to 90% permanent hair reduction after completing your personalized treatment plan.',
  },
  {
    icon: Heart,
    title: 'Comfort First',
    description:
      'Advanced cooling technology and gentle techniques for a virtually pain-free experience.',
  },
  {
    icon: Sparkles,
    title: 'Luxury Experience',
    description:
      'Relax in our spa-like environment where clinical excellence meets five-star hospitality.',
  },
]

export function Features() {
  return (
    <section id="features" className="section-padding">
      <div className="content-width">
        <SectionHeader
          subtitle="Why Choose Us"
          title="The Radiance Difference"
          description="We combine cutting-edge technology with personalized care to deliver exceptional results you can see and feel."
        />

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <GlassCard className="h-full">
                <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-accent/10">
                  <feature.icon className="size-6 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
