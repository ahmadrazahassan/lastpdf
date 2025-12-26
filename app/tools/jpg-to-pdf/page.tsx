import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'JPG to PDF - Convert Images to PDF | PDF Toolkit',
  description: 'Convert JPG images to PDF document.',
}

export default function JPGToPDFPage() {
  return (
    <ToolPageLayout
      title="JPG to PDF"
      description="Convert images to PDF"
      icon="📄"
    >
      <ToolWorkspace
        toolType="jpg-to-pdf"
        accept={['.jpg', '.jpeg', '.png']}
        maxSize={FILE_SIZE_LIMITS.free}
        maxFiles={20}
        settingsPanel={
          <div className="space-y-4">
            <div>
              <label className="font-ui text-sm font-medium text-deep-green block mb-2">
                Page size
              </label>
              <select className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option>Original</option>
                <option>A4</option>
                <option>Letter</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="preserve-aspect" defaultChecked className="rounded" />
              <label htmlFor="preserve-aspect" className="font-ui text-sm text-deep-green">
                Preserve aspect ratio
              </label>
            </div>
          </div>
        }
      />
    </ToolPageLayout>
  )
}
