import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'Split PDF - Extract Pages | PDF Toolkit',
  description: 'Split PDF into separate files or extract specific pages.',
}

export default function SplitPDFPage() {
  return (
    <ToolPageLayout
      title="Split PDF"
      description="Extract pages or split by range"
      icon="✂️"
    >
      <ToolWorkspace
        toolType="split"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
        settingsPanel={
          <div className="space-y-4">
            <div>
              <label className="font-ui text-sm font-medium text-deep-green block mb-2">
                Split mode
              </label>
              <select className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Extract pages</option>
                <option>Split by range</option>
              </select>
            </div>
            <div>
              <label className="font-ui text-sm font-medium text-deep-green block mb-2">
                Page range
              </label>
              <input
                type="text"
                placeholder="e.g., 1-3, 5, 7-9"
                className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        }
      />
    </ToolPageLayout>
  )
}
