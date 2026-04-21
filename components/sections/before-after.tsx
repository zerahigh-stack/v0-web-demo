'use client'

import Image from 'next/image'
import { SectionHeader } from '@/components/shared/section-header'
import {
  StaggerContainer,
  StaggerItem,
} from '@/components/shared/animated-element'
import { ImageComparison } from '@/components/shared/image-comparison'

const results = [
  {
    id: 1,
    title: 'Underarm Treatment',
    sessions: '4 sessions',
    beforeImage: '/images/before-after-1-before.jpg',
    afterImage: '/images/before-after-1-after.jpg',
  },
  {
    id: 2,
    title: 'Leg Treatment',
    sessions: '6 sessions',
    beforeImage: '/images/before-after-2-before.jpg',
    afterImage: '/images/before-after-2-after.jpg',
  },
  {
    id: 3,
    title: 'Facial Treatment',
    sessions: '3 sessions',
    beforeImage: '/images/before-after-3-before.jpg',
    afterImage: '/images/before-after-3-after.jpg',
  },
]

export function BeforeAfter() {
  return (
    <section id="results" className="section-padding">
      <div className="content-width">
        <SectionHeader
          subtitle="Real Results"
          title="See the Transformation"
          description="Actual results from our clients. Individual results may vary based on treatment area and skin type."
        />

        <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {results.map((result) => (
            <StaggerItem key={result.id}>
              <div className="group overflow-hidden rounded-xl bg-card shadow-sm">
                <ImageComparison
                  beforeImage={result.beforeImage}
                  afterImage={result.afterImage}
                  beforeAlt={`${result.title} before treatment`}
                  afterAlt={`${result.title} after treatment`}
                />
                <div className="p-4">
                  <h3 className="font-semibold text-foreground">
                    {result.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {result.sessions}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Photos are of actual patients. Results may vary.
        </p>
      </div>
    </section>
  )
}
