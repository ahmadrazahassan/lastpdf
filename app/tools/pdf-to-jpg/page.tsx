import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'PDF to JPG - Convert PDF to Images | PDF Toolkit',
  description: 'Convert PDF pages to JPG images.',
}

export default function PDFToJPGPage() {
  return (
    <ToolPageLayout
      title="PDF to JPG"
      description="Convert PDF pages to images"
      icon="🖼️"
    >
      <ToolWorkspace
        toolType="pdf-to-jpg"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
        settingsPanel={
          <div className="space-y-4">
            <div>
              <label className="font-ui text-sm font-medium text-deep-green block mb-2">
                Quality
              </label>
              <input
                type="range"
                min="60"
                max="100"
                defaultValue="85"
                className="w-full"
              />
              <div className="flex justify-between font-ui text-xs text-text-muted mt-1">
                <span>60</span>
                <span>85</span>
                <span>100</span>
              </div>
            </div>
            <div>
              <label className="font-ui text-sm font-medium text-deep-green block mb-2">
                Pages
              </label>
              <select className="w-full px-4 py-2 rounded-full border border-border-light bg-white/50 font-ui text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option>All pages</option>
                <option>Specific pages</option>
              </select>
            </div>
          </div>
        }
      />
    </ToolPageLayout>
  )
}
