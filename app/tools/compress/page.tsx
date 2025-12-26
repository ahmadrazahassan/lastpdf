import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'Compress PDF - Reduce File Size | PDF Toolkit',
  description: 'Reduce PDF file size with quality presets.',
}

export default function CompressPDFPage() {
  return (
    <ToolPageLayout
      title="Compress PDF"
      description="Reduce file size with quality presets"
      icon="🗜️"
    >
      <ToolWorkspace
        toolType="compress"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
        settingsPanel={
          <div className="space-y-4">
            <div>
              <label className="font-ui text-sm font-medium text-deep-green block mb-3">
                Compression preset
              </label>
              <div className="space-y-2">
                {['Best Quality', 'Balanced', 'Smallest'].map((preset) => (
                  <label key={preset} className="flex items-center gap-3 p-3 rounded-xl border border-border-light bg-white/30 hover:bg-white/50 cursor-pointer transition-colors">
                    <input type="radio" name="preset" defaultChecked={preset === 'Balanced'} className="text-primary" />
                    <span className="font-ui text-sm text-deep-green">{preset}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        }
      />
    </ToolPageLayout>
  )
}
