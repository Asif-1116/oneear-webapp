import { motion } from 'framer-motion';
import { Radio, ShieldCheck, Zap, LayoutGrid } from 'lucide-react';

const FEATURES = [
  {
    icon: Radio,
    title: 'Direct media streaming',
    description: 'Music and video are bridged directly from your phone over WiFi or USB — no middleman, no lag.',
  },
  {
    icon: ShieldCheck,
    title: 'Respectful call routing',
    description: "Calls are routed through channels your OS already trusts — like Bluetooth's hands-free profile. Never hacked around.",
  },
  {
    icon: Zap,
    title: 'Low-latency bridge',
    description: 'As fast as 35–70ms over USB forwarding — audio and video stay in sync.',
  },
  {
    icon: LayoutGrid,
    title: 'Live connection dashboard',
    description: 'See your paired devices, bridge status, and connection health at a glance.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="px-5 sm:px-8 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">Built for the bridge</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink">
            Everything you need, nothing you don't
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-lg text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
