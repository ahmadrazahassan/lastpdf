'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/logo'
import DecryptedText from '@/components/ui/decrypted-text'

interface CapsuleRailHeaderProps {
  isAuthenticated?: boolean
  userName?: string
}

export function CapsuleRailHeader({ isAuthenticated = false, userName }: CapsuleRailHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Update scrolled state for styling
      setIsScrolled(currentScrollY > 20)
      
      // Only show header at the very top
      if (currentScrollY < 10) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
        setIsMobileMenuOpen(false) // Close mobile menu when hiding
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const navLinks = [
    { href: '/tools', label: 'tools' },
    { href: '/pricing', label: 'pricing' },
    { href: '/security', label: 'security' },
    { href: '/help', label: 'help' },
  ]

  return (
    <header
      className={cn(
        'fixed left-0 right-0 z-50 transition-all duration-500 ease-out',
        isScrolled ? 'top-3' : 'top-6',
        !isVisible && '-translate-y-full opacity-0'
      )}
    >
      {/* Floating Rounded Rectangular Container */}
      <div className="container mx-auto px-4 max-w-[1400px]">
        <div
          className={cn(
            'relative overflow-hidden backdrop-blur-xl bg-[#0a0a0a]/80 border transition-all duration-500 ease-out group/header',
            isScrolled
              ? 'rounded-[18px] border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
              : 'rounded-[22px] border-white/8 shadow-[0_4px_24px_rgba(0,0,0,0.3)]'
          )}
        >
          {/* Animated Top Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#a2e435]/20 to-transparent overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#a2e435]/40 to-transparent animate-slide" />
          </div>

          {/* Subtle Corner Accents */}
          <div className="absolute top-2 left-2 w-8 h-8 border-l border-t border-white/5 rounded-tl-lg transition-opacity duration-500 opacity-0 group-hover/header:opacity-100" />
          <div className="absolute bottom-2 right-2 w-8 h-8 border-r border-b border-white/5 rounded-br-lg transition-opacity duration-500 opacity-0 group-hover/header:opacity-100" />

          {/* Content */}
          <nav className="relative px-8 py-4" aria-label="Main navigation">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Logo variant="light" />

              {/* Desktop Navigation - Enhanced Segmented Control */}
              <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] rounded-[14px] px-1 py-1 border border-white/5 relative overflow-hidden">
                {/* Subtle inner glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />
                
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative group"
                  >
                    <div
                      className={cn(
                        'px-5 py-1.5 rounded-[10px] font-brand text-[13px] transition-all duration-300 tracking-tight relative z-10',
                        pathname === link.href
                          ? 'text-[#0a0a0a] font-medium'
                          : 'text-white/60 hover:text-white/90 font-normal'
                      )}
                    >
                      {/* Active Background with subtle animation */}
                      {pathname === link.href && (
                        <div className="absolute inset-0 bg-primary rounded-[10px] shadow-[0_2px_8px_rgba(162,228,53,0.25)] -z-10 animate-in fade-in duration-300" />
                      )}
                      {/* Hover effect */}
                      {pathname !== link.href && (
                        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.06] rounded-[10px] -z-10 transition-all duration-300" />
                      )}
                      <DecryptedText
                        text={link.label}
                        speed={80}
                        maxIterations={20}
                        sequential={true}
                        revealDirection="start"
                        className={pathname === link.href ? 'text-[#0a0a0a]' : ''}
                        encryptedClassName="opacity-50"
                      />
                    </div>
                  </Link>
                ))}
              </div>

              {/* CTA Section - Enhanced with Magnetic Effect */}
              <div className="hidden lg:flex items-center gap-3">
                {isAuthenticated ? (
                  <>
                    <Link href="/workspace">
                      <button className="relative px-4 py-1.5 font-brand text-[13px] text-white/70 hover:text-white transition-all duration-300 tracking-tight group/btn">
                        <span className="relative z-10">
                          <DecryptedText
                            text={userName || 'workspace'}
                            speed={80}
                            maxIterations={20}
                            sequential={true}
                            revealDirection="start"
                            encryptedClassName="opacity-50"
                          />
                        </span>
                        <div className="absolute inset-0 bg-white/0 group-hover/btn:bg-white/[0.06] rounded-[8px] transition-all duration-300" />
                      </button>
                    </Link>
                    <Link href="/api/auth/signout">
                      <button className="relative px-5 py-1.5 rounded-[10px] font-brand text-[13px] bg-primary text-[#0a0a0a] hover:bg-primary/90 transition-all duration-300 tracking-tight font-medium shadow-[0_2px_12px_rgba(162,228,53,0.2)] hover:shadow-[0_6px_20px_rgba(162,228,53,0.4)] hover:-translate-y-[2px] hover:scale-[1.02] overflow-hidden group/cta">
                        <span className="relative z-10">
                          <DecryptedText
                            text="sign out"
                            speed={80}
                            maxIterations={20}
                            sequential={true}
                            revealDirection="start"
                            className="text-[#0a0a0a]"
                            encryptedClassName="opacity-50"
                          />
                        </span>
                        {/* Shine effect on hover */}
                        <div className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                      </button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/auth/signin">
                      <button className="relative px-4 py-1.5 font-brand text-[13px] text-white/70 hover:text-white transition-all duration-300 tracking-tight group/btn">
                        <span className="relative z-10">
                          <DecryptedText
                            text="sign in"
                            speed={80}
                            maxIterations={20}
                            sequential={true}
                            revealDirection="start"
                            encryptedClassName="opacity-50"
                          />
                        </span>
                        <div className="absolute inset-0 bg-white/0 group-hover/btn:bg-white/[0.06] rounded-[8px] transition-all duration-300" />
                      </button>
                    </Link>
                    <Link href="/auth/signup">
                      <button className="relative px-5 py-1.5 rounded-[10px] font-brand text-[13px] bg-primary text-[#0a0a0a] hover:bg-primary/90 transition-all duration-300 tracking-tight font-medium shadow-[0_2px_12px_rgba(162,228,53,0.2)] hover:shadow-[0_6px_20px_rgba(162,228,53,0.4)] hover:-translate-y-[2px] hover:scale-[1.02] overflow-hidden group/cta">
                        <span className="relative z-10">
                          <DecryptedText
                            text="get started"
                            speed={80}
                            maxIterations={20}
                            sequential={true}
                            revealDirection="start"
                            className="text-[#0a0a0a]"
                            encryptedClassName="opacity-50"
                          />
                        </span>
                        {/* Shine effect on hover */}
                        <div className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                      </button>
                    </Link>
                  </>
                )}
              </div>

              {/* Mobile Menu Button - Refined */}
              <button
                className={cn(
                  'lg:hidden p-2 rounded-[8px] transition-all duration-300 border',
                  isMobileMenuOpen
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/[0.03] border-white/5 text-white/70 hover:text-white hover:bg-white/[0.06]'
                )}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMobileMenuOpen}
              >
                <div className="w-5 h-4 flex flex-col justify-between">
                  <span
                    className={cn(
                      'w-full h-[1.5px] bg-current transition-all duration-300 rounded-full',
                      isMobileMenuOpen && 'rotate-45 translate-y-[5px]'
                    )}
                  />
                  <span
                    className={cn(
                      'w-full h-[1.5px] bg-current transition-all duration-300 rounded-full',
                      isMobileMenuOpen && 'opacity-0'
                    )}
                  />
                  <span
                    className={cn(
                      'w-full h-[1.5px] bg-current transition-all duration-300 rounded-full',
                      isMobileMenuOpen && '-rotate-45 -translate-y-[5px]'
                    )}
                  />
                </div>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile Menu - Floating Style */}
      <div
        className={cn(
          'lg:hidden mx-4 mt-2 overflow-hidden transition-all duration-500 ease-out',
          isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="rounded-[18px] backdrop-blur-xl bg-[#0a0a0a]/80 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden">
          <div className="p-5 space-y-2">
            {/* Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block px-4 py-2.5 rounded-[10px] font-brand text-[13px] transition-all duration-300 tracking-tight',
                  pathname === link.href
                    ? 'bg-primary text-[#0a0a0a] font-medium shadow-[0_2px_8px_rgba(162,228,53,0.25)]'
                    : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Divider */}
            <div className="h-[1px] bg-white/5 my-3" />

            {/* Auth Buttons */}
            <div className="space-y-2">
              {isAuthenticated ? (
                <>
                  <Link href="/workspace" onClick={() => setIsMobileMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-2.5 rounded-[10px] font-brand text-[13px] text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-300 tracking-tight">
                      {userName || 'workspace'}
                    </button>
                  </Link>
                  <Link href="/api/auth/signout" onClick={() => setIsMobileMenuOpen(false)}>
                    <button className="w-full px-4 py-2.5 rounded-[10px] font-brand text-[13px] bg-primary text-[#0a0a0a] hover:bg-primary/90 transition-all duration-300 tracking-tight font-medium shadow-[0_2px_12px_rgba(162,228,53,0.2)]">
                      sign out
                    </button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/auth/signin" onClick={() => setIsMobileMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-2.5 rounded-[10px] font-brand text-[13px] text-white/70 hover:text-white hover:bg-white/[0.06] transition-all duration-300 tracking-tight">
                      sign in
                    </button>
                  </Link>
                  <Link href="/auth/signup" onClick={() => setIsMobileMenuOpen(false)}>
                    <button className="w-full px-4 py-2.5 rounded-[10px] font-brand text-[13px] bg-primary text-[#0a0a0a] hover:bg-primary/90 transition-all duration-300 tracking-tight font-medium shadow-[0_2px_12px_rgba(162,228,53,0.2)]">
                      get started
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
