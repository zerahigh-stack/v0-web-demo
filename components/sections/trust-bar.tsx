'use client'

import { Shield, Award, Users, Heart } from 'lucide-react'
import { AnimatedElement } from '@/components/shared/animated-element'

const stats = [
  {
    icon: Shield,
    value: 'FDA',
    label: 'Approved Technology',
  },
  {
    icon: Award,
    value: '15+',
    label: 'Years Experience',
  },
  {
    icon: Users,
    value: '10,000+',
    label: 'Happy Clients',
  },
  {
    icon: Heart,
    value: '98%',
    label: 'Satisfaction Rate',
  },
]

export function TrustBar() {
  return (
    <section className="border-y bg-card/50 py-12 md:py-16">
      <div className="content-width px-4 md:px-6 lg:px-8">
        <AnimatedElement>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-accent/10">
                  <stat.icon className="size-6 text-accent" />
                </div>
                <p className="text-2xl font-bold text-foreground md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </AnimatedElement>
      </div>
    </section>
  )
}
