import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'Excel to PDF - Convert XLSX to PDF | PDF Toolkit',
  description: 'Convert Excel spreadsheets to PDF.',
}

export default function ExcelToPDFPage() {
  return (
    <ToolPageLayout
      title="Excel to PDF"
      description="Convert spreadsheets to PDF"
      icon="📄"
    >
      <ToolWorkspace
        toolType="excel-to-pdf"
        accept={['.xls', '.xlsx']}
        maxSize={FILE_SIZE_LIMITS.free}
      />
    </ToolPageLayout>
  )
}
