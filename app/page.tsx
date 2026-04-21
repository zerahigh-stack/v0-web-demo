'use client'

import { useState, lazy, Suspense } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { BackToTop } from '@/components/layout/back-to-top'
import { MobileStickyCTA } from '@/components/layout/mobile-sticky-cta'
import { Hero } from '@/components/sections/hero'
import { TrustBar } from '@/components/sections/trust-bar'
import { BookingModal } from '@/components/shared/booking-modal'

// Dynamic imports for below-fold sections - improves initial load time
const Features = lazy(() =>
  import('@/components/sections/features').then((mod) => ({ default: mod.Features }))
)
const CTASection = lazy(() =>
  import('@/components/sections/cta-section').then((mod) => ({ default: mod.CTASection }))
)
const Services = lazy(() =>
  import('@/components/sections/services').then((mod) => ({ default: mod.Services }))
)
const BeforeAfter = lazy(() =>
  import('@/components/sections/before-after').then((mod) => ({ default: mod.BeforeAfter }))
)
const Testimonials = lazy(() =>
  import('@/components/sections/testimonials').then((mod) => ({ default: mod.Testimonials }))
)
const FAQ = lazy(() =>
  import('@/components/sections/faq').then((mod) => ({ default: mod.FAQ }))
)

// Loading fallback for lazy-loaded sections
function SectionSkeleton() {
  return (
    <div className="section-padding">
      <div className="content-width">
        <div className="mx-auto max-w-2xl animate-pulse space-y-4 text-center">
          <div className="mx-auto h-4 w-24 rounded bg-muted" />
          <div className="mx-auto h-8 w-64 rounded bg-muted" />
          <div className="mx-auto h-4 w-96 rounded bg-muted" />
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const openBooking = () => setIsBookingOpen(true)
  const closeBooking = () => setIsBookingOpen(false)

  return (
    <>
      <Header onBookingClick={openBooking} />

      <main>
        {/* Hero Section with CTA #1 - Critical, loaded immediately */}
        <Hero onBookingClick={openBooking} />

        {/* Trust Bar - Social Proof - Critical, loaded immediately */}
        <TrustBar />

        {/* Below-fold sections - Lazy loaded for performance */}
        <Suspense fallback={<SectionSkeleton />}>
          <Features />
        </Suspense>

        {/* CTA #2 - After Features */}
        <Suspense fallback={null}>
          <CTASection onBookingClick={openBooking} variant="compact" />
        </Suspense>

        {/* Services/Pricing with CTA #3 on each card */}
        <Suspense fallback={<SectionSkeleton />}>
          <Services onBookingClick={openBooking} />
        </Suspense>

        {/* Before/After Results */}
        <Suspense fallback={<SectionSkeleton />}>
          <BeforeAfter />
        </Suspense>

        {/* Testimonials */}
        <Suspense fallback={<SectionSkeleton />}>
          <Testimonials />
        </Suspense>

        {/* CTA #4 - After Testimonials */}
        <Suspense fallback={null}>
          <CTASection onBookingClick={openBooking} />
        </Suspense>

        {/* FAQ */}
        <Suspense fallback={<SectionSkeleton />}>
          <FAQ />
        </Suspense>
      </main>

      <Footer />

      {/* Mobile Sticky CTA - CTA #5 */}
      <MobileStickyCTA onBookingClick={openBooking} />

      {/* Back to Top Button */}
      <BackToTop />

      {/* Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
    </>
  )
}
