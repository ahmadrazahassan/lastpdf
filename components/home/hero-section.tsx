'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import DecryptedText from '@/components/ui/decrypted-text'

function useCountUp(end: number, duration: number = 2000, suffix: string = '') {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [hasStarted, end, duration])

  return { count, ref, suffix }
}

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])


  const topTools = [
    {
      name: 'merge pdf',
      href: '/tools?tool=merge',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.878V6a2.25 2.25 0 012.25-2.25h7.5A2.25 2.25 0 0118 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 004.5 9v.878m13.5-3A2.25 2.25 0 0119.5 9v.878m0 0a2.246 2.246 0 00-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0121 12v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6c0-.98.626-1.813 1.5-2.122" />
        </svg>
      ),
    },
    {
      name: 'split pdf',
      href: '/tools?tool=split',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      name: 'compress pdf',
      href: '/tools?tool=compress',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      ),
    },
    {
      name: 'pdf to word',
      href: '/tools?tool=pdf-to-word',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>
      ),
    },
    {
      name: 'edit pdf',
      href: '/tools?tool=edit',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
      ),
    },
  ]

  const counter1 = useCountUp(100, 2000)
  const counter2 = useCountUp(24, 1500)
  const counter3 = useCountUp(1, 1000)

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" style={{ backgroundColor: '#F0E491' }}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.012]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #1a3a2e 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-[15%] left-[8%] w-32 h-32 rounded-full bg-[#a2e435]/12 blur-3xl transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} />
        <div className={`absolute bottom-[20%] right-[10%] w-48 h-48 rounded-full bg-[#1a3a2e]/5 blur-3xl transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} />
        <div className={`absolute top-[40%] right-[20%] w-24 h-24 rounded-full bg-[#a2e435]/10 blur-2xl transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative py-20">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 lg:gap-24 items-center">
          {/* Left Content */}
          <div className={`space-y-10 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#a2e435]/[0.08] border border-[#a2e435]/20">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a2e435] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a2e435]"></span>
              </div>
              <span className="text-[11px] font-semibold tracking-[0.08em] text-[#1a3a2e]/70 uppercase">
                professional toolkit
              </span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-[clamp(2.75rem,6vw,5rem)] font-bold text-[#1a3a2e] tracking-[-0.03em] leading-[1.1]">
                <span className="block whitespace-nowrap">The <span className="text-[#a2e435]">Last</span> PDF tool</span>
                <span className="block text-[#1a3a2e]/35 font-light whitespace-nowrap">you ever need.</span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-[#1a3a2e]/55 leading-relaxed font-light max-w-xl">
              Enterprise-grade document processing with client-side security. Your files never leave your browser.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link 
                href="/tools"
                className="group relative inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-semibold text-white bg-[#1a3a2e] rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(26,58,46,0.25)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="relative z-10">
                  <DecryptedText
                    text="Start for free"
                    speed={80}
                    maxIterations={20}
                    sequential={true}
                    revealDirection="start"
                    className="text-white"
                    encryptedClassName="opacity-50"
                  />
                </span>
                <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
              
              <Link 
                href="#how-it-works" 
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-[15px] font-medium text-[#1a3a2e]/80 bg-white/50 backdrop-blur-sm rounded-full border border-[#1a3a2e]/10 hover:border-[#1a3a2e]/20 hover:bg-white/70 transition-all duration-300 hover:shadow-sm"
              >
                <span>
                  <DecryptedText
                    text="See how it works"
                    speed={80}
                    maxIterations={20}
                    sequential={true}
                    revealDirection="start"
                    encryptedClassName="opacity-50"
                  />
                </span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
              </Link>
            </div>

            {/* Trust Indicators - Minimal */}
            <div className="flex items-center gap-8 pt-6 border-t border-[#1a3a2e]/[0.06]">
              <div ref={counter1.ref} className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#1a3a2e] tabular-nums tracking-tight">{counter1.count}%</span>
                <span className="text-[10px] text-[#1a3a2e]/35 uppercase tracking-wider font-medium">private</span>
              </div>
              <div ref={counter2.ref} className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#1a3a2e] tabular-nums tracking-tight">{counter2.count}h</span>
                <span className="text-[10px] text-[#1a3a2e]/35 uppercase tracking-wider font-medium">auto-delete</span>
              </div>
              <div ref={counter3.ref} className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold text-[#1a3a2e] tabular-nums tracking-tight">&lt;{counter3.count}s</span>
                <span className="text-[10px] text-[#1a3a2e]/35 uppercase tracking-wider font-medium">processing</span>
              </div>
            </div>
          </div>

          {/* Right Side - Tool Pills */}
          <div className={`hidden lg:block transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute -inset-8 rounded-full border border-[#1a3a2e]/[0.04]" />
              <div className="absolute -inset-16 rounded-full border border-[#1a3a2e]/[0.02]" />
              
              {/* Tool grid */}
              <div className="relative grid grid-cols-2 gap-4 p-2">
                {topTools.map((tool, index) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className={`group relative bg-primary rounded-[20px] p-6 border border-[#1a3a2e]/[0.08] hover:border-primary/30 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(162,228,53,0.25)] hover:-translate-y-1 hover:scale-[1.02]`}
                    style={{ transitionDelay: `${index * 75}ms` }}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="text-[#1a3a2e]/70 group-hover:text-[#1a3a2e] transition-all duration-300">
                        {tool.icon}
                      </div>
                      <span className="text-[15px] font-medium text-[#1a3a2e]/80 group-hover:text-[#1a3a2e] transition-colors">
                        {tool.name}
                      </span>
                    </div>
                  </Link>
                ))}
                
                {/* View all link */}
                <Link
                  href="/tools"
                  className="group col-span-2 bg-[#1a3a2e] rounded-[20px] p-6 transition-all duration-500 hover:shadow-[0_20px_50px_-12px_rgba(26,58,46,0.3)] hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-medium text-white/90 capitalize">
                      View all tools
                    </span>
                    <svg className="w-4 h-4 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                    </svg>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Tools */}
        <div className={`lg:hidden mt-16 transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex flex-wrap justify-center gap-3">
            {topTools.slice(0, 4).map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group bg-primary rounded-full px-5 py-3 border border-[#1a3a2e]/[0.08] hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(162,228,53,0.25)] hover:scale-[1.02]"
              >
                <div className="flex items-center gap-2">
                  <div className="text-[#1a3a2e]/70 group-hover:text-[#1a3a2e] transition-colors">
                    {tool.icon}
                  </div>
                  <span className="text-[13px] font-medium text-[#1a3a2e]/80 group-hover:text-[#1a3a2e] transition-colors">
                    {tool.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
