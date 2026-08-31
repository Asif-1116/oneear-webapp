import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const BENEFITS = [
  {
    title: 'Manual switching friction, gone',
    description: 'Stop unplugging and re-plugging your earphones every time your phone rings.',
  },
  {
    title: 'One consistent audio experience',
    description: 'The same earphones, the same sound quality, no matter which device the audio comes from.',
  },
  {
    title: 'Privacy-respecting by design',
    description: "We never bypass your OS's call-audio protections — everything routes through trusted channels.",
  },
  {
    title: 'Built for people who live across two devices',
    description: 'Hybrid work, remote study, streaming setups — OneEar fits the way you actually work.',
  },
];

export function BenefitsSection() {
  return (
    <section className="px-5 sm:px-8 py-20">
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">Why OneEar</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink">
            Small friction, removed properly
          </h2>
          <p className="mt-4 text-slate leading-relaxed">
            We didn't just patch over the cable-switching problem — we rebuilt the
            path audio takes between your devices, respecting exactly how each
            operating system wants to handle it.
          </p>
        </motion.div>

        <div className="flex flex-col gap-5">
          {BENEFITS.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-4"
            >
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-600 mt-0.5">
                <Check className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-semibold text-ink">{benefit.title}</h3>
                <p className="mt-1 text-sm text-slate leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
