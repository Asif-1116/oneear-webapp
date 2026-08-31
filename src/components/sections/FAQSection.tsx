import { motion } from 'framer-motion';
import { Accordion } from '../ui/Accordion';

const FAQS = [
  {
    question: 'Does this work with iPhone?',
    answer:
      "Media streaming currently targets Android (10+) because it relies on the AudioPlaybackCapture API. iOS support is on our roadmap, though Apple's stricter audio-capture restrictions mean the approach will differ.",
  },
  {
    question: 'Do you record my calls?',
    answer:
      "No. We never capture or record telephony call audio. Calls are routed through channels your operating system already trusts — like Bluetooth's hands-free profile — the same path a car kit or Bluetooth headset would use.",
  },
  {
    question: "What's the latency like?",
    answer:
      'As low as 35–70ms when streaming over USB, and 50–150ms over WiFi. USB is recommended if you want tighter audio-visual sync.',
  },
  {
    question: 'Do I need Bluetooth?',
    answer:
      'No — OneEar is built around your existing wired earphones. Bluetooth is only used as the trusted routing path for phone calls specifically, not for your everyday media audio.',
  },
  {
    question: 'Is there a free plan?',
    answer:
      'Yes. The Free plan includes media streaming for one device pair at no cost. Paid plans add call-routing setup assistance, unlimited device pairs, and priority support.',
  },
];

export function FAQSection() {
  return (
    <section className="px-5 sm:px-8 py-20">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-violet">Questions</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink">Frequently asked</h2>
        </motion.div>
        <Accordion items={FAQS} />
      </div>
    </section>
  );
}
