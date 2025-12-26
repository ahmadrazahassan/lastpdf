import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'Merge PDF - Combine Multiple PDFs | PDF Toolkit',
  description: 'Combine multiple PDF files into a single document. Drag and drop to reorder pages.',
}

export default function MergePDFPage() {
  return (
    <ToolPageLayout
      title="Merge PDF"
      description="Combine multiple PDF files into a single document"
      icon="📄"
    >
      <ToolWorkspace
        toolType="merge"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
        maxFiles={10}
        settingsPanel={
          <div className="space-y-4">
            <div>
              <label className="font-ui text-sm font-medium text-deep-green block mb-2">
                Output filename
              </label>
              <input
                type="text"
                defaultValue="merged.pdf"
                className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="font-ui text-xs text-text-secondary">
                💡 Tip: Drag files to reorder them before merging
              </p>
            </div>
          </div>
        }
      />
    </ToolPageLayout>
  )
}
