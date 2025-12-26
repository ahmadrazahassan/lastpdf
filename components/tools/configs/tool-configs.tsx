import { SegmentedControl, Toggle, Slider } from '../tool-settings'
import { MergePDFList } from '../merge-pdf-list'

export interface ToolConfigType {
  accept: string[]
  maxFiles: number
  settingsPanel: (props: any) => React.ReactNode
  customFileList?: (props: any) => React.ReactNode
}

export const compressConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 10,
  settingsPanel: ({ compressQuality, setCompressQuality }) => (
    <SegmentedControl
      options={[
        { value: 'best-quality', label: 'Best Quality', description: 'Minimal compression' },
        { value: 'balanced', label: 'Balanced', description: 'Recommended' },
        { value: 'smallest', label: 'Smallest', description: 'Maximum compression' },
      ]}
      value={compressQuality}
      onChange={setCompressQuality}
    />
  ),
}

export const mergeConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 20,
  settingsPanel: () => (
    <div className="p-4 rounded-2xl bg-white/40 border border-[#1a3a2e]/5">
      <div className="flex items-start gap-3">
        <svg className="w-4 h-4 text-[#1a3a2e]/60 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-sm text-[#1a3a2e]/70 leading-relaxed">Drag files to reorder before merging</p>
      </div>
    </div>
  ),
  customFileList: ({ files, onReorder, onRemove, onAddMore, maxFiles }) => (
    <MergePDFList 
      files={files} 
      onReorder={onReorder} 
      onRemove={onRemove}
      onAddMore={onAddMore}
      maxFiles={maxFiles}
    />
  ),
}

export const splitConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 1,
  settingsPanel: ({ splitMode, setSplitMode }) => (
    <SegmentedControl
      options={[
        { value: 'extract', label: 'Extract Pages', description: 'Select specific pages' },
        { value: 'range', label: 'Split by Range', description: 'Define page ranges' },
        { value: 'all', label: 'Split All', description: 'One file per page' },
      ]}
      value={splitMode}
      onChange={setSplitMode}
    />
  ),
}

export const pdfToWordConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 5,
  settingsPanel: ({ preserveFormatting, setPreserveFormatting, useOCR, setUseOCR }) => (
    <div className="space-y-1.5">
      <Toggle label="Preserve Formatting" description="Maintain original layout" checked={preserveFormatting} onChange={setPreserveFormatting} />
      <Toggle label="OCR (Scanned PDFs)" description="Extract text from images" checked={useOCR} onChange={setUseOCR} />
    </div>
  ),
}

export const wordToPdfConfig: ToolConfigType = {
  accept: ['.doc', '.docx'],
  maxFiles: 5,
  settingsPanel: () => (
    <div className="p-4 rounded-2xl bg-white/40 border border-[#1a3a2e]/5">
      <div className="flex items-start gap-3">
        <svg className="w-4 h-4 text-[#1a3a2e]/60 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        <p className="text-sm text-[#1a3a2e]/70 leading-relaxed">Formatting will be preserved</p>
      </div>
    </div>
  ),
}

export const pdfToPptConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 5,
  settingsPanel: () => (
    <SegmentedControl options={[{ value: '1', label: 'One Page per Slide' }, { value: '2', label: 'Two Pages per Slide' }]} value="1" onChange={() => {}} />
  ),
}

export const pptToPdfConfig: ToolConfigType = {
  accept: ['.ppt', '.pptx'],
  maxFiles: 5,
  settingsPanel: () => (
    <div className="p-4 rounded-2xl bg-white/40 border border-[#1a3a2e]/5">
      <div className="flex items-start gap-3">
        <svg className="w-4 h-4 text-[#1a3a2e]/60 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        <p className="text-sm text-[#1a3a2e]/70 leading-relaxed">High-quality conversion</p>
      </div>
    </div>
  ),
}

export const pdfToExcelConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 5,
  settingsPanel: ({ detectTables, setDetectTables }) => (
    <Toggle label="Auto-detect Tables" description="Automatically find tables" checked={detectTables} onChange={setDetectTables} />
  ),
}

export const excelToPdfConfig: ToolConfigType = {
  accept: ['.xls', '.xlsx'],
  maxFiles: 5,
  settingsPanel: () => (
    <SegmentedControl options={[{ value: 'a4', label: 'A4 Paper' }, { value: 'letter', label: 'Letter Paper' }]} value="a4" onChange={() => {}} />
  ),
}

export const editConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 1,
  settingsPanel: () => (
    <div className="p-4 rounded-2xl bg-white/40 border border-[#1a3a2e]/5">
      <div className="flex items-start gap-3">
        <svg className="w-4 h-4 text-[#1a3a2e]/60 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        <p className="text-sm text-[#1a3a2e]/70 leading-relaxed">Reorder, rotate, and annotate pages</p>
      </div>
    </div>
  ),
}

export const pdfToJpgConfig: ToolConfigType = {
  accept: ['.pdf'],
  maxFiles: 5,
  settingsPanel: ({ imageQuality, setImageQuality }) => (
    <Slider label="Image Quality (DPI)" value={imageQuality} onChange={setImageQuality} min={72} max={600} unit=" DPI" />
  ),
}

export const jpgToPdfConfig: ToolConfigType = {
  accept: ['.jpg', '.jpeg', '.png'],
  maxFiles: 50,
  settingsPanel: () => (
    <SegmentedControl options={[{ value: 'original', label: 'Original Size' }, { value: 'a4', label: 'Fit to A4' }]} value="original" onChange={() => {}} />
  ),
}
