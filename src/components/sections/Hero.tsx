import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Music, Laptop, Smartphone } from 'lucide-react';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-brand-gradient-soft"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-teal/20 blur-3xl animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet/20 blur-3xl animate-pulse-slow"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-4xl text-center"
      >
        <motion.div variants={item} className="mb-6 inline-flex">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-violet">
            <span className="h-2 w-2 rounded-full bg-teal animate-pulse" />
            Unified audio bridge for wired earphones
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink"
        >
          One Ear. <span className="text-gradient">Every Device.</span>
        </motion.h1>

        <motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-slate leading-relaxed">
          Your wired earphones. Now for both your phone and your laptop — no
          unplugging required.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register" className="btn-primary w-full sm:w-auto text-base">
            Join the Waitlist
            <ArrowRight className="h-5 w-5" />
          </Link>
          <a href="#how-it-works" className="btn-secondary w-full sm:w-auto text-base">
            See how it works
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mx-auto mt-16 max-w-2xl"
      >
        <div className="glass rounded-3xl p-8 sm:p-12">
          <div className="flex items-center justify-between">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-20 w-14 sm:h-24 sm:w-16 flex-col items-center justify-center rounded-2xl bg-white shadow-glass border-2 border-ink/10"
            >
              <Music className="h-6 w-6 text-violet" />
              <Smartphone className="mt-2 h-4 w-4 text-slate" />
            </motion.div>

            <div className="flex-1 relative h-1 mx-3 sm:mx-6">
              <svg viewBox="0 0 200 20" className="w-full h-5 overflow-visible" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="hero-line" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#5B2EFF" />
                    <stop offset="100%" stopColor="#00D4B8" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M 0 10 Q 50 -5, 100 10 T 200 10"
                  fill="none"
                  stroke="url(#hero-line)"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  animate={{ strokeDashoffset: [0, -24] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                />
                <circle cx="100" cy="7" r="6" fill="#5B2EFF" />
              </svg>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              className="flex h-16 w-24 sm:h-20 sm:w-28 items-center justify-center rounded-2xl bg-white shadow-glass border-2 border-ink/10"
            >
              <Laptop className="h-7 w-7 text-teal-600" />
            </motion.div>
          </div>
          <p className="mt-6 text-center text-sm text-slate">
            Music, video, and calls — streaming straight from your phone into
            the earphones already plugged into your laptop.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
