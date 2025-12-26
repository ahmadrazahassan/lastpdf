'use client'

import BlurText from '@/components/ui/blur-text'

export function SecuritySection() {
  const features = [
    {
      title: 'End-to-end encryption',
      description: 'Military-grade AES-256 encryption protects your files during upload, processing, and download',
      detail: 'TLS 1.3 protocol ensures zero-knowledge architecture',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
      metric: '256-bit',
      metricLabel: 'Encryption',
    },
    {
      title: 'Auto-delete system',
      description: 'Files are permanently erased from all servers and backups within 24 hours',
      detail: 'Zero data retention policy with cryptographic verification',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      metric: '24hrs',
      metricLabel: 'Max retention',
    },
    {
      title: 'Isolated processing',
      description: 'Each document is processed in a sandboxed container that self-destructs after completion',
      detail: 'No cross-contamination between user sessions',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
      ),
      metric: '100%',
      metricLabel: 'Isolated',
    },
    {
      title: 'Zero data mining',
      description: 'We never access, analyze, or monetize your documents. Your privacy is absolute',
      detail: 'GDPR & CCPA compliant with regular third-party audits',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
        </svg>
      ),
      metric: '0%',
      metricLabel: 'Data access',
    },
  ]

  const certifications = [
    { name: 'SOC 2 Type II', status: 'Certified' },
    { name: 'ISO 27001', status: 'Certified' },
    { name: 'GDPR', status: 'Compliant' },
    { name: 'CCPA', status: 'Compliant' },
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
            <div className="w-1.5 h-1.5 rounded-full bg-[#a2e435] animate-pulse" />
            <span className="text-xs font-semibold tracking-wide text-[#1a3a2e]/70 uppercase">
              Enterprise-grade security
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1a3a2e] mb-8 tracking-tight leading-[1.05]">
            <BlurText
              text="Your privacy is"
              delay={60}
              animateBy="words"
              direction="bottom"
              className="block"
            />
            <BlurText
              text="non-negotiable"
              delay={60}
              animateBy="words"
              direction="bottom"
              className="block text-[#1a3a2e]/50"
            />
          </h2>

          <p className="text-xl md:text-2xl text-[#1a3a2e]/60 leading-relaxed font-light">
            Built with security-first architecture. Every layer of our infrastructure is designed
            to protect your sensitive documents.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-5 mb-5">
          {/* Feature Cards */}
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/50 backdrop-blur-sm rounded-[28px] p-10 border border-[#1a3a2e]/[0.08] hover:border-[#1a3a2e]/20 transition-all duration-700 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] hover:bg-white/70"
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="flex-shrink-0 w-14 h-14 rounded-[18px] bg-[#1a3a2e]/[0.04] flex items-center justify-center text-[#1a3a2e] group-hover:bg-primary/15 group-hover:scale-105 transition-all duration-500">
                  {feature.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-6 mb-4">
                    <h3 className="text-[22px] font-semibold text-[#1a3a2e] tracking-tight leading-tight">
                      {feature.title}
                    </h3>

                    {/* Metric Badge */}
                    <div className="flex-shrink-0 text-right">
                      <div className="text-[28px] font-bold text-[#1a3a2e] leading-none mb-1.5 tracking-tight">
                        {feature.metric}
                      </div>
                      <div className="text-[9px] font-bold text-[#1a3a2e]/30 uppercase tracking-[0.08em]">
                        {feature.metricLabel}
                      </div>
                    </div>
                  </div>

                  <p className="text-[15px] text-[#1a3a2e]/60 leading-relaxed mb-3.5">
                    {feature.description}
                  </p>

                  <p className="text-[13px] text-[#1a3a2e]/40 leading-relaxed">
                    {feature.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section - Certifications & Trust Bar */}
        <div className="grid md:grid-cols-2 gap-5">
          {/* Certifications */}
          <div className="bg-white/50 backdrop-blur-sm rounded-[28px] p-10 border border-[#1a3a2e]/[0.08]">
            <h3 className="text-[11px] font-bold text-[#1a3a2e]/40 uppercase tracking-[0.1em] mb-8">
              Compliance & Certifications
            </h3>

            <div className="grid grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-[#a2e435] mt-1.5 flex-shrink-0" />
                  <div>
                    <div className="text-[15px] font-semibold text-[#1a3a2e] leading-tight mb-1">
                      {cert.name}
                    </div>
                    <div className="text-[12px] text-[#1a3a2e]/40">{cert.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trust Statement */}
          <div className="bg-[#1a3a2e] rounded-[28px] p-10 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-[0.03]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                  backgroundSize: '32px 32px',
                }}
              />
            </div>

            <div className="relative">
              <div className="text-6xl font-bold text-white/95 mb-5 tracking-tight">24h</div>
              <p className="text-[15px] text-white/65 leading-relaxed mb-8">
                Maximum file retention period. After processing, your documents are
                cryptographically wiped from all systems.
              </p>
              <div className="inline-flex items-center gap-2.5 text-[13px] text-white/45">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Verified by third-party auditors</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-16 text-center">
          <p className="text-[13px] text-[#1a3a2e]/35 max-w-2xl mx-auto leading-relaxed">
            We undergo regular security audits and penetration testing. Our infrastructure is
            monitored 24/7 with real-time threat detection and automated incident response.
          </p>
        </div>
      </div>
    </section>
  )
}
