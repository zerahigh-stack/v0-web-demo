'use client'

import { useState, useEffect } from 'react'
import { Calendar } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface MobileStickyCTAProps {
  onBookingClick: () => void
}

export function MobileStickyCTA({ onBookingClick }: MobileStickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero section (roughly 80vh)
      setIsVisible(window.scrollY > window.innerHeight * 0.8)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-4 backdrop-blur-lg lg:hidden"
        >
          <Button
            onClick={onBookingClick}
            className="btn-gold w-full py-6 text-base"
          >
            <Calendar className="mr-2 size-5" />
            Book Your Consultation
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
