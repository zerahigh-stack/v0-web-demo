'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/shared/section-header'
import { AnimatedElement } from '@/components/shared/animated-element'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Marketing Director',
    image: '/images/testimonial-1.jpg',
    rating: 5,
    quote:
      "I've tried everything, but nothing compares to Radiance. After just three sessions, I'm finally confident in sleeveless tops. The team made me feel so comfortable throughout the entire process.",
    treatment: 'Underarm Laser Treatment',
  },
  {
    id: 2,
    name: 'Jennifer Lopez',
    role: 'Attorney',
    image: '/images/testimonial-2.jpg',
    rating: 5,
    quote:
      "The team made me feel so comfortable. No more razor bumps, no more waxing appointments. This is freedom. I only wish I'd started sooner!",
    treatment: 'Full Leg Treatment',
  },
  {
    id: 3,
    name: 'Amanda Chen',
    role: 'Entrepreneur',
    image: '/images/testimonial-3.jpg',
    rating: 5,
    quote:
      'Worth every penny. I only wish I had done this sooner. The results speak for themselves, and the luxury experience is unmatched. Highly recommend!',
    treatment: 'Full Body Package',
  },
  {
    id: 4,
    name: 'Emily Rodriguez',
    role: 'Physician',
    image: '/images/testimonial-4.jpg',
    rating: 5,
    quote:
      'As a doctor, I was skeptical at first. But the technology and expertise at Radiance exceeded my expectations. Professional, effective, and truly painless.',
    treatment: 'Facial Treatment',
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const nextSlide = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prevSlide = useCallback(() => {
    setDirection(-1)
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    )
  }, [])

  // Intersection Observer - pause auto-advance when not visible
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // Auto-advance only when in view
  useEffect(() => {
    if (!isInView) return
    const timer = setInterval(nextSlide, 6000)
    return () => clearInterval(timer)
  }, [nextSlide, isInView])

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 200 : -200,
      opacity: 0,
    }),
  }

  return (
    <section ref={sectionRef} id="testimonials" className="section-padding bg-secondary/30">
      <div className="content-width">
        <SectionHeader
          subtitle="Testimonials"
          title="What Our Clients Say"
          description="Join thousands of satisfied clients who have transformed their confidence with Radiance."
        />

        <AnimatedElement className="relative mx-auto max-w-4xl">
          {/* Quote Icon */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2">
            <div className="flex size-12 items-center justify-center rounded-full bg-accent/10">
              <Quote className="size-6 text-accent" />
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="glass-card overflow-hidden rounded-2xl p-8 pt-12 md:p-12 md:pt-16">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
              >
                {/* Stars */}
                <div className="mb-6 flex justify-center gap-1">
                  {Array.from({ length: testimonials[currentIndex].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="size-5 fill-accent text-accent"
                      />
                    )
                  )}
                </div>

                {/* Quote */}
                <blockquote className="mb-8 text-center text-lg leading-relaxed text-foreground md:text-xl">
                  &ldquo;{testimonials[currentIndex].quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative size-16 overflow-hidden rounded-full ring-2 ring-accent/20">
                    <Image
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      fill
                      className="object-cover"
                      loading="lazy"
                      sizes="64px"
                    />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-foreground">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="mt-1 text-xs text-accent">
                      {testimonials[currentIndex].treatment}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                className="size-10 rounded-full"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="size-5" />
              </Button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentIndex ? 1 : -1)
                      setCurrentIndex(index)
                    }}
                    className={cn(
                      'h-2 rounded-full transition-all',
                      index === currentIndex
                        ? 'w-6 bg-accent'
                        : 'w-2 bg-muted hover:bg-muted-foreground/50'
                    )}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                className="size-10 rounded-full"
                aria-label="Next testimonial"
              >
                <ChevronRight className="size-5" />
              </Button>
            </div>
          </div>
        </AnimatedElement>
      </div>
    </section>
  )
}
