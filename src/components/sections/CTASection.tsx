import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="px-5 sm:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl rounded-[2.5rem] bg-brand-gradient px-8 py-14 sm:px-16 sm:py-20 text-center relative overflow-hidden"
      >
        <div aria-hidden="true" className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white relative">
          Two devices. One pair of ears. Zero switching.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/80 relative">
          Join the waitlist and be first to bridge your audio the moment we launch.
        </p>
        <Link
          to="/register"
          className="relative mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 font-semibold text-violet transition-transform hover:scale-105 shadow-xl"
        >
          Get Early Access
          <ArrowRight className="h-5 w-5" />
        </Link>
      </motion.div>
    </section>
  );
}
