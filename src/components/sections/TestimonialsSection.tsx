import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

/**
 * NOTE: These are illustrative sample quotes based on OneEar's target
 * personas — NOT real customer testimonials. Genuine user quotes cannot
 * be fabricated as authentic. Replace the entries in this array with
 * real testimonials once you have them post-launch; the rest of the
 * component requires no changes.
 */
const TESTIMONIALS = [
  {
    quote:
      "I switch between my laptop and phone probably thirty times a day. Not having to touch my earphones for half of those is a genuinely bigger deal than it sounds.",
    name: 'Sample persona',
    role: 'Hybrid Product Designer',
  },
  {
    quote:
      'The fact that call audio routes through Bluetooth HFP instead of some sketchy capture hack is what actually got me to trust it enough to install.',
    name: 'Sample persona',
    role: 'Backend Developer',
  },
  {
    quote:
      "Studying with headphones in and my phone across the room used to mean missing every call. Now I just... don't.",
    name: 'Sample persona',
    role: 'Graduate Student',
  },
];

export function TestimonialsSection() {
  return (
    <section className="px-5 sm:px-8 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">What people are saying</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink">Early feedback</h2>
          <p className="mt-3 text-xs text-slate/70 italic">
            Sample quotes reflecting our target personas — real testimonials coming soon.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-3xl p-7 flex flex-col"
            >
              <Quote className="h-7 w-7 text-violet/40" />
              <p className="mt-4 flex-1 text-ink leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-sm font-semibold text-white">
                  {t.name[0]}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-slate">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
