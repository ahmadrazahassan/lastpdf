import { Suspense } from 'react'
import { CapsuleRailHeader } from '@/components/layout/capsule-rail-header'
import { UnifiedToolsWorkspace } from '@/components/tools/unified-tools-workspace'

export const metadata = {
  title: 'All PDF Tools - PDF Toolkit',
  description: 'Browse all 12 professional PDF tools for merging, splitting, converting, and editing PDFs.',
}

function ToolsLoading() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-12 h-12 border-4 border-[#a2e435] border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export default function ToolsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0E491' }}>
      <CapsuleRailHeader />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Suspense fallback={<ToolsLoading />}>
            <UnifiedToolsWorkspace />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
