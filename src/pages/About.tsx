import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { Sparkles, ShieldCheck, MessageSquareText, Wrench, Gauge } from 'lucide-react';

const VALUES = [
  {
    icon: Sparkles,
    title: 'Simplicity First',
    description: "The best interface is the one you stop noticing. If a feature adds a decision, it's cut.",
  },
  {
    icon: Gauge,
    title: 'Reliability Over Flash',
    description: 'Every millisecond of latency and every dropped packet erodes trust — audio quality is never the corner we cut.',
  },
  {
    icon: ShieldCheck,
    title: 'Respectful Engineering',
    description: "We route around OS-level call restrictions rather than defeat them. Users' privacy and carrier trust are not growth hacks.",
  },
  {
    icon: MessageSquareText,
    title: 'Radical Honesty',
    description: 'We say what the product does and what it doesn\u2019t. No inflated claims about "magic" call capture.',
  },
  {
    icon: Wrench,
    title: 'Craft in the Small Things',
    description: 'Solving a small, real irritation well matters more than chasing a flashy, unproven one.',
  },
];

export default function About() {
  return (
    <div className="px-5 sm:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">Our story</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink">
            A small, constant friction — solved properly
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12"
        >
          <GlassCard padding="lg">
            <div className="space-y-5 text-slate leading-relaxed">
              <p>
                It starts with a small, familiar annoyance: earphones plugged into a
                laptop, a phone ringing across the desk, and that same tired reach to
                unplug, switch, replug — every single time, several times a day.
              </p>
              <p>
                OneEar exists because that friction is solvable, not something to
                just live with. The product treats the problem honestly rather than
                cleverly: media audio (music, video, calls-you-control like WhatsApp
                or Meet) can be bridged directly and instantly, while true telephony
                calls are respectfully routed through the channels the phone's
                operating system already trusts, like Bluetooth's hands-free
                profile. No hacks, no privacy shortcuts — just the shortest real
                path between a sound and your ear.
              </p>
              <p>
                That's the whole brand, really: a quiet, dependable fix for a small
                daily friction, built by people who cared enough to solve it
                properly instead of papering over it.
              </p>
            </div>
          </GlassCard>
        </motion.div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard hover className="h-full">
              <h2 className="font-display text-xl font-semibold text-ink">Mission</h2>
              <p className="mt-3 text-slate leading-relaxed">
                To eliminate the friction of switching audio sources by building a
                seamless, always-on bridge between the devices people already carry
                — so their ears never have to choose.
              </p>
            </GlassCard>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard hover className="h-full">
              <h2 className="font-display text-xl font-semibold text-ink">Vision</h2>
              <p className="mt-3 text-slate leading-relaxed">
                A world where audio simply follows you — across every device you own,
                without switching, without a second thought.
              </p>
            </GlassCard>
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">What we stand for</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink">Core values</h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {VALUES.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <GlassCard hover className="h-full flex gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                  <value.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{value.title}</h3>
                  <p className="mt-1.5 text-sm text-slate leading-relaxed">{value.description}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
