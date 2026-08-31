import { StatCard } from '../ui/StatCard';

const STATS = [
  { value: '35–70ms', label: 'Latency via USB forwarding' },
  { value: '50–150ms', label: 'Latency via WiFi streaming' },
  { value: 'Android 10+', label: 'Minimum OS required' },
  { value: '~13–14%', label: 'Devices already on Android 11/13 today' },
];

export function StatsSection() {
  return (
    <section className="relative px-5 sm:px-8 py-20 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-brand-gradient" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/10" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/70">By the numbers</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
            Numbers that shape the build
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
