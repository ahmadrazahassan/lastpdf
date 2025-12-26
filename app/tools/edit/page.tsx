import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'Edit PDF - Reorder, Rotate, Annotate | PDF Toolkit',
  description: 'Edit PDF pages with reorder, rotate, and annotation tools.',
}

export default function EditPDFPage() {
  return (
    <ToolPageLayout
      title="Edit PDF"
      description="Reorder, rotate, and annotate pages"
      icon="✏️"
    >
      <ToolWorkspace
        toolType="edit"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
        settingsPanel={
          <div className="space-y-4">
            <div className="space-y-2">
              <button className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm hover:bg-white/70 transition-colors text-left">
                🔄 Rotate pages
              </button>
              <button className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm hover:bg-white/70 transition-colors text-left">
                🗑️ Delete pages
              </button>
              <button className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm hover:bg-white/70 transition-colors text-left">
                📝 Add text
              </button>
              <button className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm hover:bg-white/70 transition-colors text-left">
                💧 Add watermark
              </button>
            </div>
          </div>
        }
      />
    </ToolPageLayout>
  )
}
