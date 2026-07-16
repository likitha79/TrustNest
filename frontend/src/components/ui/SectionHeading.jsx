import { motion } from 'framer-motion';
import { fadeInUp, viewportOnce } from '../../animations/variants.js';

/**
 * Consistent section header: eyebrow label, title and optional subtitle,
 * centered by default. Animates into view on scroll.
 */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto';

  return (
    <motion.div
      className={`max-w-2xl ${alignment}`}
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-600">{subtitle}</p>}
    </motion.div>
  );
}
