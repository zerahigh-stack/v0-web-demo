import { cn } from '@/lib/utils'
import { AnimatedElement } from './animated-element'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = 'center',
  className,
}: SectionHeaderProps) {
  return (
    <AnimatedElement className={cn('mb-12 md:mb-16', className)}>
      <div
        className={cn(
          'flex flex-col gap-3',
          align === 'center' && 'items-center text-center'
        )}
      >
        {subtitle && (
          <span className="text-sm font-medium uppercase tracking-widest text-accent">
            {subtitle}
          </span>
        )}
        <h2 className="max-w-3xl text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-pretty text-base text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
      </div>
    </AnimatedElement>
  )
}
