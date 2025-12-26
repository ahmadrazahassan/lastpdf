'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ArrowUpRight } from 'lucide-react'
import BlurText from '@/components/ui/blur-text'

interface FAQItem {
  question: string
  answer: string
  tag?: string
}

const faqs: FAQItem[] = [
  {
    question: 'What are the file size limits?',
    answer:
      'Free users can upload files up to 10MB. Pro users have a 100MB limit, and Team users can upload files up to 500MB per file.',
    tag: 'Limits',
  },
  {
    question: 'How long are my files stored?',
    answer:
      'All files are automatically deleted after 24 hours for security and privacy. Pro users can extend retention up to 7 days, and Team users up to 30 days.',
    tag: 'Security',
  },
  {
    question: 'What file formats are supported?',
    answer:
      'We support PDF, Word (DOC, DOCX), PowerPoint (PPT, PPTX), Excel (XLS, XLSX), and image formats (JPG, PNG). All conversions maintain high fidelity.',
    tag: 'Features',
  },
  {
    question: 'Is my data secure and private?',
    answer:
      'Yes. All processing happens client-side when possible, and server-processed files are encrypted in transit and at rest. Files are automatically deleted after the retention period.',
    tag: 'Security',
  },
  {
    question: 'Do you offer refunds?',
    answer:
      'Yes, we offer a 30-day money-back guarantee for all paid plans. If you\'re not satisfied, contact support for a full refund.',
    tag: 'Billing',
  },
  {
    question: 'How does team billing work?',
    answer:
      'Team plans are billed monthly or yearly based on the number of seats. You can add or remove team members at any time, and billing adjusts automatically.',
    tag: 'Billing',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
        <div className="grid lg:grid-cols-[400px_1fr] gap-16 lg:gap-24">
          {/* Left Column - Sticky Header */}
          <div className="lg:sticky lg:top-32 lg:self-start space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/40 backdrop-blur-sm border border-[#1a3a2e]/10">
                <div className="w-1.5 h-1.5 rounded-full bg-[#BBC863]" />
                <span className="text-xs font-semibold tracking-wide text-[#1a3a2e]/70 uppercase">
                  Support
                </span>
              </div>

              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1a3a2e] tracking-tight leading-[1.05] lowercase">
                <BlurText
                  text="Frequently asked questions"
                  delay={60}
                  animateBy="words"
                  direction="bottom"
                />
              </h2>

              <p className="text-xl md:text-2xl text-[#1a3a2e]/60 leading-relaxed font-light">
                Can&apos;t find what you&apos;re looking for? Reach out to our support team.
              </p>
            </div>

            {/* CTA Card */}
            <div className="hidden lg:block">
              <div className="relative group rounded-[28px] p-10 bg-white/50 backdrop-blur-sm border border-[#1a3a2e]/[0.08] hover:border-[#1a3a2e]/20 transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] hover:bg-white/70 overflow-hidden">
                <div className="relative space-y-5">
                  <h3 className="text-[22px] font-semibold text-[#1a3a2e] tracking-tight leading-tight">
                    Still have questions?
                  </h3>
                  <p className="text-[15px] text-[#1a3a2e]/60 leading-relaxed">
                    Our support team is available 24/7 to help you with any questions.
                  </p>
                  <a
                    href="/support"
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-[#1a3a2e] hover:text-[#BBC863] transition-colors group/link"
                  >
                    <span>Contact support</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - FAQ List */}
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index
              const isHovered = hoveredIndex === index
              
              return (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={cn(
                    'group relative rounded-[28px] border transition-all duration-700',
                    isOpen
                      ? 'bg-[#E8DC7A]/40 border-[#1a3a2e]/20 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]'
                      : 'bg-[#E8DC7A]/25 border-[#1a3a2e]/[0.08] hover:bg-[#E8DC7A]/40 hover:border-[#1a3a2e]/20 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]'
                  )}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left p-6 md:p-8"
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="flex-1 space-y-3">
                        {/* Tag */}
                        {faq.tag && (
                          <div
                            className={cn(
                              'inline-block px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] transition-colors duration-200',
                              isOpen
                                ? 'bg-[#BBC863]/20 text-[#1a3a2e]'
                                : 'bg-[#1a3a2e]/[0.04] text-[#1a3a2e]/40'
                            )}
                          >
                            {faq.tag}
                          </div>
                        )}

                        {/* Question */}
                        <h3
                          className={cn(
                            'text-[20px] md:text-[22px] font-semibold transition-colors duration-200 tracking-tight leading-tight lowercase',
                            isOpen ? 'text-[#1a3a2e]' : 'text-[#1a3a2e]/80 group-hover:text-[#1a3a2e]'
                          )}
                        >
                          {faq.question}
                        </h3>

                        {/* Answer */}
                        <div
                          className={cn(
                            'overflow-hidden transition-all duration-300 ease-out',
                            isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
                          )}
                        >
                          <p className="text-[15px] text-[#1a3a2e]/60 leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>

                      {/* Icon */}
                      <div
                        className={cn(
                          'flex-shrink-0 w-10 h-10 rounded-[14px] flex items-center justify-center transition-all duration-500',
                          isOpen
                            ? 'bg-[#1a3a2e] text-white rotate-45 scale-105'
                            : isHovered
                            ? 'bg-[#BBC863]/15 text-[#1a3a2e] scale-105'
                            : 'bg-[#1a3a2e]/[0.04] text-[#1a3a2e]'
                        )}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  {/* Active indicator */}
                  <div
                    className={cn(
                      'absolute left-2 top-1/2 -translate-y-1/2 w-1 h-12 bg-[#BBC863] rounded-full transition-all duration-500',
                      isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    )}
                  />

                  {/* Number Badge */}
                  <div
                    className={cn(
                      'absolute -left-4 top-8 w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold transition-all duration-500',
                      isOpen
                        ? 'bg-[#1a3a2e] text-white scale-110'
                        : 'bg-[#E8DC7A]/60 border border-[#1a3a2e]/10 text-[#1a3a2e]/40 group-hover:border-[#1a3a2e]/20'
                    )}
                  >
                    {index + 1}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="lg:hidden mt-12">
          <div className="relative group rounded-[28px] p-10 bg-white/50 backdrop-blur-sm border border-[#1a3a2e]/[0.08] hover:border-[#1a3a2e]/20 transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] hover:bg-white/70">
            <div className="space-y-5">
              <h3 className="text-[22px] font-semibold text-[#1a3a2e] tracking-tight leading-tight">
                Still have questions?
              </h3>
              <p className="text-[15px] text-[#1a3a2e]/60 leading-relaxed">
                Our support team is available 24/7 to help you with any questions.
              </p>
              <a
                href="/support"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-[#1a3a2e] hover:text-[#BBC863] transition-colors group/link"
              >
                <span>Contact support</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
