import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'PDF to PowerPoint - Convert PDF to PPTX | PDF Toolkit',
  description: 'Convert PDF pages to PowerPoint slides.',
}

export default function PDFToPPTPage() {
  return (
    <ToolPageLayout
      title="PDF to PowerPoint"
      description="Convert PDF pages to slides"
      icon="📊"
    >
      <ToolWorkspace
        toolType="pdf-to-ppt"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
      />
    </ToolPageLayout>
  )
}
