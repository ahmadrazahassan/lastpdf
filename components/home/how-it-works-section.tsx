'use client'

import BlurText from '@/components/ui/blur-text'

export function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Upload',
      description:
        'Drag and drop your files or click to browse. Support for PDF, Word, Excel, PowerPoint, and images.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
      ),
      detail: 'Instant upload',
    },
    {
      number: '02',
      title: 'Select Tool',
      description:
        'Choose from merge, split, compress, convert, or edit. Configure settings like quality and page ranges.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75"
          />
        </svg>
      ),
      detail: 'Customize options',
    },
    {
      number: '03',
      title: 'Process',
      description:
        'Fast, secure processing in your browser. No uploads to servers for maximum privacy and speed.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M17.94 17.083l-.75-1.299M7.312 6.216l-.75-1.299m13.683 7.73l-1.41-.513M3.95 10.96l-1.41-.513m15.537 5.206l-1.149-.964m-11.49-9.642l-1.15-.964M19.795 7.501l-1.3.75m-12.99 7.5l-1.3.75m16.658 2.437l-1.477-.26M4.614 10.698l-1.477-.26m17.726 0l-1.477.26M6.216 17.312l-1.299.75m7.73-13.683l-.513 1.41M10.96 3.95l-.513 1.41m5.206 15.537l-.964-1.149m-9.642-11.49l-.964-1.15"
          />
        </svg>
      ),
      detail: 'Secure & fast',
    },
    {
      number: '04',
      title: 'Download',
      description:
        'Save files directly to your device. High-quality output, perfectly formatted, ready to use.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
          />
        </svg>
      ),
      detail: 'Ready to use',
    },
  ]

  return (
    <section
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
      style={{ backgroundColor: '#F0E491' }}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #1a3a2e 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        {/* Header */}
        <div className="max-w-3xl mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#a2e435]/[0.08] backdrop-blur-sm border border-[#a2e435]/20 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[#a2e435]" />
            <span className="text-xs font-semibold tracking-wide text-[#1a3a2e]/70 uppercase">
              Simple process
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1a3a2e] mb-8 tracking-tight leading-[1.05]">
            <BlurText
              text="How it works"
              delay={60}
              animateBy="words"
              direction="bottom"
            />
          </h2>

          <p className="text-xl md:text-2xl text-[#1a3a2e]/60 leading-relaxed font-light">
            Four simple steps to process your documents. No sign-up required, no learning curve.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative bg-white/50 backdrop-blur-sm rounded-[28px] p-10 border border-[#1a3a2e]/[0.08] hover:border-[#1a3a2e]/20 transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] hover:bg-white/70"
            >
              {/* Large Number Watermark */}
              <div className="absolute top-6 right-8 text-[120px] font-bold leading-none select-none text-[#1a3a2e]/[0.03] tracking-tighter">
                {step.number}
              </div>

              <div className="relative">
                {/* Icon */}
                <div className="flex-shrink-0 w-14 h-14 rounded-[18px] bg-[#1a3a2e]/[0.04] flex items-center justify-center text-[#1a3a2e] group-hover:bg-primary/15 group-hover:scale-105 transition-all duration-500 mb-6">
                  {step.icon}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-[22px] font-semibold text-[#1a3a2e] tracking-tight leading-tight">
                        {step.title}
                      </h3>
                      <span className="text-[11px] font-bold text-[#1a3a2e]/30 uppercase tracking-[0.08em]">
                        {step.detail}
                      </span>
                    </div>
                  </div>

                  <p className="text-[15px] text-[#1a3a2e]/60 leading-relaxed">{step.description}</p>
                </div>

                {/* Step indicator */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-[42px] top-1/2 -translate-y-1/2 w-8 h-[2px] bg-[#1a3a2e]/10">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#a2e435]" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-[13px] text-[#1a3a2e]/35 max-w-2xl mx-auto leading-relaxed">
            All processing happens in your browser. Your files never leave your device, ensuring
            complete privacy and security.
          </p>
        </div>
      </div>
    </section>
  )
}
