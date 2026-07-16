import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading.jsx';
import { features } from '../../data/landingContent.js';
import { fadeInUp, staggerContainer, viewportOnce } from '../../animations/variants.js';

/**
 * Feature grid highlighting the core value TrustNest provides.
 */
export default function Features() {
  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="section-container">
        <SectionHeading
          eyebrow="Features"
          title="Everything your family needs, in one secure place"
          subtitle="TrustNest turns scattered financial information into an organized, protected and shareable legacy."
        />

        <motion.div
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {features.map(({ icon: Icon, title, description }) => (
            <motion.article
              key={title}
              variants={fadeInUp}
              className="group glass-card p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary transition-colors group-hover:from-primary group-hover:to-secondary group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
