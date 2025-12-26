'use client'

import { useState } from 'react'
import { PillButton } from '@/components/ui/pill-button'
import { cn } from '@/lib/utils'

export function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')

  const tiers = [
    {
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Try our tools with basic limits',
      features: [
        '2 conversions per session',
        '10MB file size limit',
        '24-hour file retention',
        'All 12 tools',
        'Basic support',
      ],
      cta: 'Start Free',
      href: '/auth/signup',
      popular: false,
    },
    {
      name: 'Pro',
      price: { monthly: 12, yearly: 120 },
      description: 'For individuals and professionals',
      features: [
        'Unlimited conversions',
        '100MB file size limit',
        '7-day file retention',
        'All 12 tools',
        'Priority support',
        'Batch processing',
        'No ads',
      ],
      cta: 'Start Pro',
      href: '/auth/signup?tier=pro',
      popular: true,
    },
    {
      name: 'Team',
      price: { monthly: 39, yearly: 390 },
      description: 'For teams and organizations',
      features: [
        'Unlimited conversions',
        '500MB file size limit',
        '30-day file retention',
        'All 12 tools',
        'Priority support',
        'Batch processing',
        'Team management',
        'API access',
        'Custom branding',
      ],
      cta: 'Start Team',
      href: '/auth/signup?tier=team',
      popular: false,
    },
  ]

  return (
    <section className="container mx-auto px-4 max-w-container py-16 md:py-24">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-green">
            Simple, Transparent Pricing
          </h2>
          <p className="font-ui text-lg text-text-secondary max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full bg-white/50 p-1 border border-border-light">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={cn(
                'px-6 py-2 rounded-full font-ui text-sm font-medium transition-all duration-base',
                billingPeriod === 'monthly'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={cn(
                'px-6 py-2 rounded-full font-ui text-sm font-medium transition-all duration-base',
                billingPeriod === 'yearly'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              Yearly
              <span className="ml-2 px-2 py-0.5 rounded-full bg-secondary text-white text-xs">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                'relative p-8 rounded-2xl border transition-all duration-base',
                tier.popular
                  ? 'bg-white/60 border-primary shadow-lg scale-105'
                  : 'bg-white/40 border-border-light hover:border-border-hover hover:shadow-md'
              )}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white font-ui text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className="space-y-6">
                {/* Tier Name */}
                <div>
                  <h3 className="font-heading text-2xl font-bold text-deep-green">{tier.name}</h3>
                  <p className="font-ui text-sm text-text-secondary mt-1">{tier.description}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl text-deep-green">
                    ${tier.price[billingPeriod]}
                  </span>
                  <span className="font-ui text-text-secondary">
                    /{billingPeriod === 'monthly' ? 'mo' : 'yr'}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="font-ui text-sm text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <PillButton
                  variant={tier.popular ? 'primary' : 'ghost'}
                  size="md"
                  className="w-full"
                  onClick={() => (window.location.href = tier.href)}
                >
                  {tier.cta}
                </PillButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
