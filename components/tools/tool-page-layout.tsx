'use client'

import { ReactNode } from 'react'
import { CapsuleRailHeader } from '@/components/layout/capsule-rail-header'
import { StackedUtilityFooter } from '@/components/layout/stacked-utility-footer'

interface ToolPageLayoutProps {
  title: string
  description: string
  icon: string
  children: ReactNode
}

export function ToolPageLayout({ title, description, icon, children }: ToolPageLayoutProps) {
  return (
    <div className="min-h-screen">
      <CapsuleRailHeader />
      <main className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-container">
          {/* Tool Header */}
          <div className="text-center space-y-4 mb-12">
            <div className="text-6xl">{icon}</div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-deep-green">
              {title}
            </h1>
            <p className="font-ui text-lg text-text-secondary max-w-2xl mx-auto">
              {description}
            </p>
          </div>

          {/* Tool Content */}
          {children}
        </div>
      </main>
      <StackedUtilityFooter />
    </div>
  )
}
