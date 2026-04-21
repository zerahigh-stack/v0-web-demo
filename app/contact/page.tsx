import type { Metadata } from 'next'
import { ContactPageContent } from './contact-content'

export const metadata: Metadata = {
  title: 'Contact Us | Radiance Laser & Medspa',
  description:
    'Get in touch with Radiance Laser & Medspa. Visit us in Beverly Hills or contact us to schedule your free consultation.',
}

export default function ContactPage() {
  return <ContactPageContent />
}
