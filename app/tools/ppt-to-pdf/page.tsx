import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'PowerPoint to PDF - Convert PPTX to PDF | PDF Toolkit',
  description: 'Convert PowerPoint presentations to PDF.',
}

export default function PPTToPDFPage() {
  return (
    <ToolPageLayout
      title="PowerPoint to PDF"
      description="Convert presentations to PDF"
      icon="📄"
    >
      <ToolWorkspace
        toolType="ppt-to-pdf"
        accept={['.ppt', '.pptx']}
        maxSize={FILE_SIZE_LIMITS.free}
      />
    </ToolPageLayout>
  )
}
