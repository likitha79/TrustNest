import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading.jsx';
import { steps } from '../../data/landingContent.js';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants.js';

/**
 * A four-step explanation of the TrustNest journey.
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative bg-slate-50 py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="How It Works"
          title="Set up once. Protected for life."
          subtitle="Four simple steps to organize your legacy and support the people who matter."
        />

        <motion.div
          className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {steps.map((step) => (
            <motion.div key={step.number} variants={fadeInUp} className="relative glass-card p-6">
              <span className="text-4xl font-extrabold text-transparent [-webkit-text-stroke:1px_theme(colors.primary.DEFAULT)]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
