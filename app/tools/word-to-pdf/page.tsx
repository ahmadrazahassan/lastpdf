import { ToolPageLayout } from '@/components/tools/tool-page-layout'
import { ToolWorkspace } from '@/components/tools/tool-workspace'
import { FILE_SIZE_LIMITS } from '@/lib/constants'

export const metadata = {
  title: 'Word to PDF - Convert DOCX to PDF | PDF Toolkit',
  description: 'Convert Word documents to PDF.',
}

export default function WordToPDFPage() {
  return (
    <ToolPageLayout
      title="Word to PDF"
      description="Convert Word documents to PDF"
      icon="📄"
    >
      <ToolWorkspace
        toolType="word-to-pdf"
        accept={['.doc', '.docx']}
        maxSize={FILE_SIZE_LIMITS.free}
      />
    </ToolPageLayout>
  )
}
