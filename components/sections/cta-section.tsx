'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AnimatedElement } from '@/components/shared/animated-element'

interface CTASectionProps {
  onBookingClick: () => void
  variant?: 'default' | 'compact'
}

export function CTASection({
  onBookingClick,
  variant = 'default',
}: CTASectionProps) {
  if (variant === 'compact') {
    return (
      <section className="section-padding-compact bg-gradient-to-r from-primary to-primary/90">
        <div className="content-width">
          <AnimatedElement className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-semibold text-primary-foreground md:text-3xl">
                Ready to Get Started?
              </h2>
              <p className="mt-2 text-primary-foreground/80">
                Book your free consultation today.
              </p>
            </div>
            <Button
              onClick={onBookingClick}
              size="lg"
              className="btn-gold h-14 shrink-0 rounded-full px-8"
            >
              Book Now
              <ArrowRight className="ml-2 size-5" />
            </Button>
          </AnimatedElement>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />

      <div className="content-width relative z-10">
        <AnimatedElement className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-semibold text-primary-foreground md:text-4xl lg:text-5xl">
            Your Journey to{' '}
            <span className="text-accent">Confidence</span> Starts Here
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-primary-foreground/80">
            Join thousands who have transformed their skin and their confidence.
            Schedule your complimentary consultation today.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              onClick={onBookingClick}
              size="lg"
              className="btn-gold h-14 w-full rounded-full px-8 text-base sm:w-auto"
            >
              Reserve Your Treatment
              <ArrowRight className="ml-2 size-5" />
            </Button>
            <p className="text-sm text-primary-foreground/60">
              Free consultation included
            </p>
          </div>
        </AnimatedElement>
      </div>
    </section>
  )
}
