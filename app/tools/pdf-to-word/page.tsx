import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'PDF to Word - Convert PDF to DOCX | PDF Toolkit',
  description: 'Convert PDF to editable Word document.',
}

export default function PDFToWordPage() {
  return (
    <ToolPageLayout
      title="PDF to Word"
      description="Convert PDF to editable Word document"
      icon="📝"
    >
      <ToolWorkspace
        toolType="pdf-to-word"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
      />
    </ToolPageLayout>
  )
}
