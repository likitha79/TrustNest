import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading.jsx';
import { testimonials } from '../../data/landingContent.js';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants.js';

/**
 * Fictional testimonials to convey social proof.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by families and advisors"
          subtitle="Fictional stories that show how TrustNest brings clarity and peace of mind."
        />

        <motion.div
          className="mt-14 grid gap-6 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {testimonials.map((t) => (
            <motion.figure key={t.name} variants={fadeInUp} className="glass-card flex h-full flex-col p-6">
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-900">{t.name}</span>
                  <span className="block text-xs text-slate-500">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
