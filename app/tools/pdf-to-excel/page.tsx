import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'PDF to Excel - Convert PDF to XLSX | PDF Toolkit',
  description: 'Extract tables from PDF to Excel spreadsheets.',
}

export default function PDFToExcelPage() {
  return (
    <ToolPageLayout
      title="PDF to Excel"
      description="Extract tables to spreadsheets"
      icon="📈"
    >
      <ToolWorkspace
        toolType="pdf-to-excel"
        accept={['.pdf']}
        maxSize={FILE_SIZE_LIMITS.free}
      />
    </ToolPageLayout>
  )
}
