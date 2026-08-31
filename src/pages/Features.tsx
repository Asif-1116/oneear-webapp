import { motion } from 'framer-motion';
import { GlassCard } from '../components/ui/GlassCard';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { Radio, ShieldCheck, Check, X } from 'lucide-react';

const TRACK_A_ITEMS = [
  'Streams over WiFi (RTP/WebRTC) or USB for near-zero jitter',
  'Plays automatically through your laptop\u2019s default output',
  'Works with Android 10+ for capture, 11+ for native forwarding',
  'Auto-reconnect if your WiFi connection drops',
];

const TRACK_B_ITEMS = [
  "Routed through Bluetooth's Hands-Free Profile (HFP)",
  'Or via the native desktop client for VoIP calls (WhatsApp, Teams, Meet)',
  'No call-audio capture, no OS security bypass',
  'Respects carrier and platform privacy guarantees',
];

const COMPARISON = [
  { label: 'Zero manual switching', oneear: true, bluetooth: false, cable: false },
  { label: 'Works with wired earphones', oneear: true, bluetooth: false, cable: true },
  { label: 'Low, consistent latency', oneear: true, bluetooth: false, cable: true },
  { label: 'Respects OS call privacy', oneear: true, bluetooth: true, cable: true },
  { label: 'One connection for both devices', oneear: true, bluetooth: false, cable: false },
];

export default function Features() {
  return (
    <div className="px-5 sm:px-8 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">Two build tracks</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink">
            Not one app trying to do everything
          </h1>
          <p className="mt-4 text-slate leading-relaxed">
            Media audio and phone calls behave completely differently at the OS
            level, so OneEar treats them as two separate, purpose-built paths.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard padding="lg" className="h-full">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                  <Radio className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-violet">Track A</p>
                  <h2 className="font-display font-semibold text-lg text-ink">Media Streaming</h2>
                </div>
              </div>
              <ul className="mt-6 flex flex-col gap-3">
                {TRACK_A_ITEMS.map((text) => (
                  <li key={text} className="flex gap-3 text-sm text-slate">
                    <Check className="h-4 w-4 flex-shrink-0 text-teal-600 mt-0.5" />
                    {text}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard padding="lg" className="h-full">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-violet">Track B</p>
                  <h2 className="font-display font-semibold text-lg text-ink">Calls, Done Right</h2>
                </div>
              </div>
              <ul className="mt-6 flex flex-col gap-3">
                {TRACK_B_ITEMS.map((text) => (
                  <li key={text} className="flex gap-3 text-sm text-slate">
                    <Check className="h-4 w-4 flex-shrink-0 text-teal-600 mt-0.5" />
                    {text}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      <HowItWorksSection />

      <div className="mx-auto max-w-4xl mt-8">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">Comparison</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink">OneEar vs. the alternatives</h2>
        </div>

        <GlassCard padding="lg" className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="text-left border-b border-ink/10">
                <th className="pb-4 font-medium text-slate">Capability</th>
                <th className="pb-4 font-semibold text-violet text-center">OneEar</th>
                <th className="pb-4 font-medium text-slate text-center">Bluetooth switching</th>
                <th className="pb-4 font-medium text-slate text-center">Manual cable swap</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label} className="border-b border-ink/5 last:border-0">
                  <td className="py-3.5 text-ink">{row.label}</td>
                  <td className="py-3.5 text-center">
                    {row.oneear ? (
                      <Check className="h-5 w-5 text-teal-600 inline" />
                    ) : (
                      <X className="h-5 w-5 text-slate/40 inline" />
                    )}
                  </td>
                  <td className="py-3.5 text-center">
                    {row.bluetooth ? (
                      <Check className="h-5 w-5 text-teal-600 inline" />
                    ) : (
                      <X className="h-5 w-5 text-slate/40 inline" />
                    )}
                  </td>
                  <td className="py-3.5 text-center">
                    {row.cable ? (
                      <Check className="h-5 w-5 text-teal-600 inline" />
                    ) : (
                      <X className="h-5 w-5 text-slate/40 inline" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>
    </div>
  );
}
