import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { Accordion } from '../components/ui/Accordion';

const PLANS = [
  {
    name: 'Free',
    monthly: 0,
    description: 'Try the core bridge experience.',
    features: ['Media streaming only', '1 device pair', 'Community support', '50-150ms WiFi latency'],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    monthly: 6,
    description: 'For daily hybrid work.',
    features: [
      'Everything in Free',
      'Call routing setup assistance',
      'Unlimited device pairs',
      'Priority low-latency mode',
      'Email support',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Team',
    monthly: 15,
    perSeat: true,
    description: 'For teams standardizing their setup.',
    features: [
      'Everything in Pro',
      'Team device management dashboard',
      'Shared settings profiles',
      'Priority support',
    ],
    cta: 'Start Team Trial',
    highlighted: false,
  },
];

const BILLING_FAQS = [
  {
    question: 'Can I switch plans later?',
    answer: 'Yes — upgrade, downgrade, or cancel at any time from your account settings. Changes apply at your next billing cycle.',
  },
  {
    question: 'Is there a free trial for Pro or Team?',
    answer: 'Yes, both paid plans include a 14-day trial. No credit card required to start.',
  },
  {
    question: 'What happens if I exceed my Free plan device limit?',
    answer: "You'll be prompted to upgrade to Pro for unlimited device pairs — your existing connection keeps working either way.",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="px-5 sm:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-xl mx-auto"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">Pricing</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink">
            Simple pricing, no surprises
          </h1>
          <p className="mt-4 text-slate">Start free. Upgrade only when you need call routing and unlimited devices.</p>
        </motion.div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <span className={`text-sm font-medium ${!annual ? 'text-ink' : 'text-slate'}`}>Monthly</span>
          <button
            role="switch"
            aria-checked={annual}
            onClick={() => setAnnual((v) => !v)}
            className={`relative h-7 w-12 rounded-full transition-colors ${annual ? 'bg-brand-gradient' : 'bg-ink/15'}`}
          >
            <motion.span
              layout
              className="absolute top-1 h-5 w-5 rounded-full bg-white shadow"
              animate={{ left: annual ? '1.625rem' : '0.25rem' }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`text-sm font-medium ${annual ? 'text-ink' : 'text-slate'}`}>
            Annual <span className="text-teal-600">(save 20%)</span>
          </span>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 items-start">
          {PLANS.map((plan, i) => {
            const price = plan.monthly === 0 ? 0 : annual ? Math.round(plan.monthly * 0.8) : plan.monthly;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard
                  padding="lg"
                  className={`h-full relative ${plan.highlighted ? 'ring-2 ring-violet shadow-glass-lg lg:-translate-y-3' : ''}`}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-4 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                  )}
                  <h2 className="font-display text-xl font-semibold text-ink">{plan.name}</h2>
                  <p className="mt-1 text-sm text-slate">{plan.description}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-ink">${price}</span>
                    <span className="text-slate text-sm">
                      /mo{plan.perSeat ? ' per seat' : ''}
                    </span>
                  </div>
                  <Link
                    to="/register"
                    className={`mt-6 block text-center ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} w-full`}
                  >
                    {plan.cta}
                  </Link>
                  <ul className="mt-7 flex flex-col gap-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-slate">
                        <Check className="h-4 w-4 flex-shrink-0 text-teal-600 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 max-w-2xl mx-auto">
          <h2 className="text-center font-display text-2xl font-bold text-ink mb-8">Billing questions</h2>
          <Accordion items={BILLING_FAQS} />
        </div>
      </div>
    </div>
  );
}
