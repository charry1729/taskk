import { useState } from 'react';
import { Check, X, Shield, CreditCard, ArrowRight } from 'lucide-react';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Free',
      description: 'Perfect for getting started',
      price: 0,
      period: 'forever',
      features: [
        { included: true, text: '50 practice problems' },
        { included: true, text: 'Basic execution metrics' },
        { included: true, text: 'Community support' },
        { included: false, text: 'Full problem solutions' },
        { included: false, text: 'AI Assistant' },
        { included: false, text: 'Mock interviews' },
        { included: false, text: 'Certificates' },
      ],
      cta: 'Start Free',
      highlighted: false,
    },
    {
      name: 'Pro',
      description: 'For serious interview preparation',
      price: isAnnual ? 15 : 19,
      period: 'month',
      features: [
        { included: true, text: '1,200+ practice problems' },
        { included: true, text: 'Detailed execution plans' },
        { included: true, text: 'Priority support' },
        { included: true, text: 'Full problem solutions' },
        { included: true, text: 'AI Assistant (unlimited)' },
        { included: true, text: 'Mock interviews' },
        { included: true, text: 'Certificates of completion' },
        { included: true, text: 'Progress analytics' },
        { included: true, text: 'Company-tagged problems' },
      ],
      cta: 'Start Pro Trial',
      highlighted: true,
      badge: 'Most Popular',
    },
    {
      name: 'Enterprise',
      description: 'For teams and organizations',
      price: null,
      period: 'custom',
      features: [
        { included: true, text: 'Everything in Pro' },
        { included: true, text: 'Hiring dashboard' },
        { included: true, text: 'Candidate ranking' },
        { included: true, text: 'API access' },
        { included: true, text: 'Custom assessments' },
        { included: true, text: 'SSO integration' },
        { included: true, text: 'Dedicated support' },
        { included: true, text: 'Custom contracts' },
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
            Choose the plan that fits your career goals. All plans include access to our core
            platform.
          </p>

          <div className="inline-flex items-center space-x-3 bg-white rounded-lg p-1 border border-neutral-200">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                !isAnnual
                  ? 'bg-neutral-900 text-white'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                isAnnual
                  ? 'bg-neutral-900 text-white'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Annual
              <span className="ml-2 text-xs text-green-600">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-xl border-2 overflow-hidden ${
                plan.highlighted
                  ? 'border-orange-500 shadow-xl scale-105'
                  : 'border-neutral-200'
              }`}
            >
              {plan.badge && (
                <div className="bg-orange-500 text-white text-center py-2 text-sm font-medium">
                  {plan.badge}
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">{plan.name}</h3>
                <p className="text-neutral-600 text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  {plan.price !== null ? (
                    <>
                      <div className="flex items-baseline">
                        <span className="text-5xl font-bold text-neutral-900">
                          ${plan.price}
                        </span>
                        <span className="text-neutral-600 ml-2">/{plan.period}</span>
                      </div>
                      {isAnnual && plan.price > 0 && (
                        <div className="text-sm text-green-600 mt-1">
                          Billed annually (${plan.price * 12})
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-3xl font-bold text-neutral-900">Custom</div>
                  )}
                </div>

                <button
                  className={`w-full py-3 rounded-lg font-medium transition-colors mb-6 ${
                    plan.highlighted
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200'
                  }`}
                >
                  {plan.cta}
                </button>

                <div className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex items-start space-x-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-neutral-300 flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included ? 'text-neutral-700' : 'text-neutral-400'
                        }`}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              Secure Payments
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              All transactions are encrypted and secure. We never store your payment information.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              Cancel Anytime
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              No long-term contracts. Cancel your subscription at any time with one click.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
              <ArrowRight className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">
              Money Back Guarantee
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Try risk-free for 14 days. If you're not satisfied, get a full refund.
            </p>
          </div>
        </div>

        <div className="bg-neutral-900 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 text-left mt-8">
            {[
              {
                q: 'Can I switch plans later?',
                a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.',
              },
              {
                q: 'Do you offer student discounts?',
                a: 'Yes, we offer a 50% discount for students with a valid .edu email address.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and wire transfers for Enterprise plans.',
              },
              {
                q: 'Is there a free trial for Pro?',
                a: 'Yes, all Pro plans come with a 14-day free trial. No credit card required.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-neutral-800 rounded-lg p-6">
                <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
                <p className="text-neutral-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-neutral-600 mb-4">
            Still have questions? We're here to help.
          </p>
          <button className="px-6 py-3 bg-white border border-neutral-300 rounded-lg text-neutral-900 hover:bg-neutral-50 transition-colors font-medium">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
