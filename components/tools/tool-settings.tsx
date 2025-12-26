'use client'

import { cn } from '@/lib/utils'

// Modern settings components
export function SegmentedControl({ options, value, onChange }: { 
  options: { value: string; label: string; description?: string }[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="space-y-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'group w-full px-4 py-3.5 rounded-2xl text-left transition-all duration-200 relative',
            value === opt.value
              ? 'bg-[#1a3a2e] text-white'
              : 'bg-white/40 text-[#1a3a2e] hover:bg-white/60 border border-[#1a3a2e]/5'
          )}
        >
          <div className="flex items-start gap-3 relative z-10">
            <div className={cn(
              'w-1 h-full absolute left-0 top-0 bottom-0 rounded-l-2xl transition-all',
              value === opt.value ? 'bg-[#a2e435]' : 'bg-transparent'
            )} />
            <div className="flex-1 pl-3">
              <div className={cn(
                'font-medium text-sm',
                value === opt.value ? 'text-white' : 'text-[#1a3a2e]'
              )}>
                {opt.label}
              </div>
              {opt.description && (
                <div className={cn(
                  'text-xs mt-0.5',
                  value === opt.value ? 'text-white/60' : 'text-[#1a3a2e]/40'
                )}>
                  {opt.description}
                </div>
              )}
            </div>
            {value === opt.value && (
              <div className="w-1.5 h-1.5 rounded-full bg-[#a2e435] flex-shrink-0 mt-1.5" />
            )}
          </div>
        </button>
      ))}
    </div>
  )
}

export function Toggle({ label, description, checked, onChange }: { 
  label: string; description?: string; checked: boolean; onChange: (v: boolean) => void 
}) {
  return (
    <button 
      onClick={() => onChange(!checked)} 
      className={cn(
        'w-full px-4 py-3.5 rounded-2xl text-left transition-all duration-200 group relative',
        checked 
          ? 'bg-[#1a3a2e] text-white' 
          : 'bg-white/40 text-[#1a3a2e] hover:bg-white/60 border border-[#1a3a2e]/5'
      )}
    >
      <div className={cn(
        'w-1 h-full absolute left-0 top-0 bottom-0 rounded-l-2xl transition-all',
        checked ? 'bg-[#a2e435]' : 'bg-transparent'
      )} />
      <div className="flex items-center justify-between gap-4 pl-3">
        <div className="flex-1 min-w-0">
          <div className={cn(
            'font-medium text-sm',
            checked ? 'text-white' : 'text-[#1a3a2e]'
          )}>
            {label}
          </div>
          {description && (
            <div className={cn(
              'text-xs mt-0.5',
              checked ? 'text-white/60' : 'text-[#1a3a2e]/40'
            )}>
              {description}
            </div>
          )}
        </div>
        <div className={cn(
          'relative w-10 h-5 rounded-full transition-all duration-200 flex-shrink-0',
          checked ? 'bg-[#a2e435]' : 'bg-[#1a3a2e]/10'
        )}>
          <div className={cn(
            'absolute top-0.5 w-4 h-4 rounded-full transition-all duration-200',
            checked 
              ? 'right-0.5 bg-[#1a3a2e]' 
              : 'left-0.5 bg-white'
          )} />
        </div>
      </div>
    </button>
  )
}

export function Slider({ label, value, onChange, min = 0, max = 100, unit = '' }: {
  label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; unit?: string
}) {
  const percentage = ((value - min) / (max - min)) * 100
  
  return (
    <div className="space-y-3 p-4 rounded-2xl bg-white/40 border border-[#1a3a2e]/5">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-[#1a3a2e]">{label}</span>
        <div className="px-2.5 py-1 rounded-full bg-[#1a3a2e] text-white text-xs font-semibold">
          {value}{unit}
        </div>
      </div>
      <div className="relative pt-1">
        <input 
          type="range" 
          min={min} 
          max={max} 
          value={value} 
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 bg-[#1a3a2e]/10 rounded-full appearance-none cursor-pointer slider-thumb"
          style={{ 
            background: `linear-gradient(to right, #1a3a2e ${percentage}%, rgba(26,58,46,0.1) ${percentage}%)` 
          }}
        />
      </div>
    </div>
  )
}
