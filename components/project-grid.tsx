import type { ReactNode } from 'react'

export function ProjectGrid({ children }: { children: ReactNode }) {
  return (
    <div className="portfolio-mosaic-grid grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  )
}
