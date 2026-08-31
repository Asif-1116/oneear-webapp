import { motion } from 'framer-motion';
import { Smartphone, Radio, Headphones } from 'lucide-react';

const STEPS = [
  {
    icon: Smartphone,
    title: 'Your phone captures audio',
    description: 'Music, video, or call audio is captured the moment it plays on your phone.',
  },
  {
    icon: Radio,
    title: 'It streams to your laptop',
    description: 'Sent instantly over WiFi or USB, whichever gives you the connection you need.',
  },
  {
    icon: Headphones,
    title: 'It plays through your earphones',
    description: 'The ones already plugged into your laptop. No unplugging, no switching.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-5 sm:px-8 py-20 scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-xl text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">The flow</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink">How it works</h2>
        </div>

        <div className="relative grid gap-10 sm:grid-cols-3">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute top-9 left-[16.5%] right-[16.5%] h-0.5 bg-gradient-to-r from-violet via-teal to-violet opacity-30"
          />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-brand-gradient text-white shadow-glass-lg relative z-10">
                <step.icon className="h-7 w-7" />
              </div>
              <span className="mt-4 text-xs font-bold uppercase tracking-wider text-violet">
                Step {i + 1}
              </span>
              <h3 className="mt-2 font-display font-semibold text-lg text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-slate leading-relaxed max-w-[16rem]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
