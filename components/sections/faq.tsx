'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { SectionHeader } from '@/components/shared/section-header'
import { AnimatedElement } from '@/components/shared/animated-element'

const faqs = [
  {
    question: 'How many sessions will I need?',
    answer:
      'Most clients see optimal results with 6-8 sessions, spaced 4-6 weeks apart. The exact number depends on your hair type, skin tone, and treatment area. During your free consultation, our specialists will create a personalized treatment plan tailored to your specific needs.',
  },
  {
    question: 'Does laser hair removal hurt?',
    answer:
      'Most clients describe the sensation as a light snap, similar to a rubber band. Our advanced cooling technology significantly minimizes any discomfort. Many clients are surprised at how comfortable the treatment is compared to waxing.',
  },
  {
    question: 'Is laser hair removal safe for all skin types?',
    answer:
      'Yes! Our FDA-approved technology is designed to safely and effectively treat all skin types, including darker skin tones. Our board-certified specialists are trained to customize settings for your unique skin type.',
  },
  {
    question: 'How should I prepare for my appointment?',
    answer:
      'Please shave the treatment area 24 hours before your appointment. Avoid sun exposure, tanning, and self-tanners for 2 weeks prior. Do not wax or pluck for 4 weeks before treatment, as the hair follicle needs to be intact.',
  },
  {
    question: 'What results can I expect?',
    answer:
      'Most clients experience up to 90% permanent hair reduction after completing their treatment plan. You will notice significant reduction after just 2-3 sessions. Results are long-lasting, with most clients only needing occasional maintenance treatments.',
  },
  {
    question: 'Are there any side effects?',
    answer:
      'Side effects are minimal and temporary. You may experience slight redness or warmth in the treated area, similar to mild sunburn, which typically subsides within a few hours. Our aftercare protocol ensures your skin heals beautifully.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'We understand schedules change. We ask for 24-hour notice for cancellations or rescheduling. Late cancellations may be subject to a fee. We offer flexible scheduling to accommodate your busy lifestyle.',
  },
  {
    question: 'Do you offer payment plans?',
    answer:
      'Absolutely! We believe everyone deserves to feel confident. We offer flexible payment plans with 0% financing available for qualified applicants. Our team will help you find a payment option that works for your budget.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="section-padding">
      <div className="content-width">
        <SectionHeader
          subtitle="FAQ"
          title="Common Questions"
          description="Everything you need to know about laser hair removal at Radiance."
        />

        <AnimatedElement className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedElement>
      </div>
    </section>
  )
}
