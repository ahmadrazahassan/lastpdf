'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/logo'
import DecryptedText from '@/components/ui/decrypted-text'

export function StackedUtilityFooter() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (footerRef.current) {
      observer.observe(footerRef.current)
    }

    const handleScroll = () => {
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect()
        const windowHeight = window.innerHeight
        const footerTop = rect.top
        
        // Calculate progress as footer comes into view (0 = not visible, 1 = fully visible)
        if (footerTop < windowHeight) {
          const progress = Math.min(Math.max((windowHeight - footerTop) / (windowHeight * 0.5), 0), 1)
          setScrollProgress(progress)
        } else {
          setScrollProgress(0)
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial check
    
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const linkSections = [
    {
      title: 'tools',
      links: [
        { label: 'merge pdf', href: '/tools/merge' },
        { label: 'split pdf', href: '/tools/split' },
        { label: 'compress pdf', href: '/tools/compress' },
        { label: 'edit pdf', href: '/tools/edit' },
        { label: 'all tools', href: '/tools' },
      ],
    },
    {
      title: 'company',
      links: [
        { label: 'about', href: '/about' },
        { label: 'pricing', href: '/pricing' },
        { label: 'security', href: '/security' },
        { label: 'contact', href: '/contact' },
      ],
    },
    {
      title: 'legal',
      links: [
        { label: 'privacy', href: '/privacy' },
        { label: 'terms', href: '/terms' },
        { label: 'cookies', href: '/cookies' },
      ],
    },
    {
      title: 'resources',
      links: [
        { label: 'help center', href: '/help' },
        { label: 'faq', href: '/help#faq' },
        { label: 'documentation', href: '/docs' },
      ],
    },
  ]

  // Rounded corners only
  const borderRadius = 48 - (scrollProgress * 16) // 48px to 32px

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0a0a0a] text-white overflow-hidden shadow-2xl mt-32 rounded-t-[48px]"
    >
      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
      
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#a2e435]/30 to-transparent" />

      {/* Main Content */}
      <div className="relative container mx-auto px-6 max-w-[1400px]">
        {/* Top Section - Brand + CTA */}
        <div className="pt-16 pb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 border-b border-white/5">
          <div
            className={cn(
              'transition-all duration-700 ease-out',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            {/* Brand with Logo */}
            <div className="mb-4">
              <Logo variant="light" className="scale-[1.4] origin-left" />
            </div>
            <p className="font-ui text-base text-white/50 max-w-md">
              professional pdf tools for modern workflows
            </p>
          </div>

          <Link
            href="/auth/signup"
            className={cn(
              'transition-all duration-700 ease-out',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
            style={{ transitionDelay: '100ms' }}
          >
            <button className="group relative px-8 py-4 rounded-[12px] bg-primary text-[#0a0a0a] hover:bg-primary/90 transition-all duration-300 overflow-hidden">
              <span className="relative z-10 font-brand text-[15px] font-semibold tracking-tight">
                <DecryptedText
                  text="start for free"
                  speed={80}
                  maxIterations={20}
                  sequential={true}
                  revealDirection="start"
                  className="text-[#0a0a0a]"
                  encryptedClassName="opacity-50"
                />
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-white/20 skew-x-12" />
            </button>
          </Link>
        </div>

        {/* Links Grid - Compact */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-12">
          {linkSections.map((section, sectionIndex) => (
            <div
              key={section.title}
              className={cn(
                'transition-all duration-500 ease-out',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: `${sectionIndex * 80 + 200}ms` }}
            >
              <h3 className="font-heading text-[13px] font-bold text-[#a2e435] uppercase tracking-wide mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group font-ui text-[14px] text-white/50 hover:text-white transition-colors duration-300 inline-flex items-center gap-2"
                    >
                      <span className="w-0 h-[1px] bg-[#a2e435] group-hover:w-4 transition-all duration-300" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar - Minimal */}
        <div
          className={cn(
            'py-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-700 ease-out',
            isVisible ? 'opacity-100' : 'opacity-0'
          )}
          style={{ transitionDelay: '500ms' }}
        >
          <p className="font-ui text-[13px] text-white/30">
            © {new Date().getFullYear()} last pdf
          </p>

          {/* Social Icons - Real SVG Icons */}
          <div className="flex items-center gap-3">
            {/* Twitter/X */}
            <Link
              href="https://twitter.com"
              className="w-10 h-10 rounded-[8px] border border-white/10 hover:border-[#a2e435] hover:bg-white/5 transition-all duration-300 flex items-center justify-center group"
              aria-label="Twitter"
            >
              <svg className="w-4 h-4 text-white/50 group-hover:text-[#a2e435] transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>

            {/* GitHub */}
            <Link
              href="https://github.com"
              className="w-10 h-10 rounded-[8px] border border-white/10 hover:border-[#a2e435] hover:bg-white/5 transition-all duration-300 flex items-center justify-center group"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5 text-white/50 group-hover:text-[#a2e435] transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </Link>

            {/* LinkedIn */}
            <Link
              href="https://linkedin.com"
              className="w-10 h-10 rounded-[8px] border border-white/10 hover:border-[#a2e435] hover:bg-white/5 transition-all duration-300 flex items-center justify-center group"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 text-white/50 group-hover:text-[#a2e435] transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
