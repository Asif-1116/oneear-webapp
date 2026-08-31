import { motion } from 'framer-motion';

interface StatCardProps {
  value: string;
  label: string;
  delay?: number;
}

export function StatCard({ value, label, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <p className="font-display text-4xl sm:text-5xl font-bold text-white">{value}</p>
      <p className="mt-2 text-sm text-white/70 max-w-[16rem] mx-auto">{label}</p>
    </motion.div>
  );
}
