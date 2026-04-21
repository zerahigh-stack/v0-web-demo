'use client'

import Link from 'next/link'
import { ArrowLeft, MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { GlassCard } from '@/components/shared/glass-card'
import { AnimatedElement } from '@/components/shared/animated-element'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['123 Wellness Blvd', 'Beverly Hills, CA 90210'],
    action: {
      label: 'Get Directions',
      href: 'https://maps.google.com',
    },
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['(555) RADIANT', '(555) 723-4268'],
    action: {
      label: 'Call Now',
      href: 'tel:+15557234268',
    },
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['hello@radiancespa.com', 'bookings@radiancespa.com'],
    action: {
      label: 'Send Email',
      href: 'mailto:hello@radiancespa.com',
    },
  },
  {
    icon: Clock,
    title: 'Hours',
    details: ['Mon-Fri: 9AM - 7PM', 'Saturday: 10AM - 5PM', 'Sunday: Closed'],
  },
]

export function ContactPageContent() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission would be handled here
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="content-width flex h-16 items-center justify-between px-4 md:h-20 md:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
          <Link
            href="/"
            className="text-xl font-semibold text-gradient-gold md:text-2xl"
          >
            RADIANCE
          </Link>
          <div className="w-24" />
        </div>
      </header>

      <div className="section-padding">
        <div className="content-width">
          {/* Page Title */}
          <AnimatedElement className="mb-12 text-center md:mb-16">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
              Get in Touch
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground md:text-lg">
              Have questions or ready to start your journey? We&apos;d love to
              hear from you. Reach out and our team will respond within 24
              hours.
            </p>
          </AnimatedElement>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <AnimatedElement delay={0.1}>
              <GlassCard className="p-8">
                <h2 className="mb-6 text-xl font-semibold text-foreground">
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Jane" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="jane@example.com"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(555) 000-0000"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      required
                    />
                  </div>

                  <Button type="submit" className="btn-gold w-full py-6">
                    Send Message
                  </Button>
                </form>
              </GlassCard>
            </AnimatedElement>

            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <AnimatedElement key={item.title} delay={0.1 + index * 0.05}>
                  <GlassCard>
                    <div className="flex gap-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                        <item.icon className="size-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {item.title}
                        </h3>
                        {item.details.map((detail) => (
                          <p
                            key={detail}
                            className="text-sm text-muted-foreground"
                          >
                            {detail}
                          </p>
                        ))}
                        {item.action && (
                          <a
                            href={item.action.href}
                            className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
                            target={
                              item.action.href.startsWith('http')
                                ? '_blank'
                                : undefined
                            }
                            rel={
                              item.action.href.startsWith('http')
                                ? 'noopener noreferrer'
                                : undefined
                            }
                          >
                            {item.action.label}
                          </a>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                </AnimatedElement>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <AnimatedElement delay={0.3} className="mt-12">
            <div className="aspect-[21/9] overflow-hidden rounded-2xl bg-muted">
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 size-8" />
                  <p>Map integration placeholder</p>
                  <p className="text-sm">123 Wellness Blvd, Beverly Hills</p>
                </div>
              </div>
            </div>
          </AnimatedElement>
        </div>
      </div>
    </main>
  )
}
