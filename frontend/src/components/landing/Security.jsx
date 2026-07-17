import { motion } from 'framer-motion';
import { FiLock, FiCheck } from 'react-icons/fi';
import { securityHighlights } from '../../data/landingContent.js';
import { fadeInUp, staggerContainer, viewportOnce, scaleIn } from '../../animations/variants.js';

/**
 * Security section on a dark surface to convey trust and seriousness.
 */
export default function Security() {
  return (
    <section id="security" className="relative overflow-hidden bg-surface-dark py-20 text-white sm:py-28">
      <div className="absolute inset-0 bg-hero-radial opacity-40" />
      <div className="section-container relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="section-eyebrow bg-secondary/20 text-secondary-light">Security</span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Trust is built into every layer
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            Your most sensitive information deserves more than a password. TrustNest applies
            bank-grade protection so your legacy stays private, secure and fully under your control.
          </p>

          <motion.ul
            className="mt-8 space-y-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {securityHighlights.map((item) => (
              <motion.li key={item.title} variants={fadeInUp} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-secondary/20 text-secondary-light">
                  <FiCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="text-sm text-slate-400">{item.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass-card-dark relative mx-auto flex aspect-square w-full max-w-sm flex-col items-center justify-center p-10 text-center"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-primary shadow-glow">
            <FiLock className="h-9 w-9 text-white" />
          </span>
          <p className="mt-6 text-lg font-semibold">End-to-end protected</p>
          <p className="mt-2 text-sm text-slate-400">
            Encrypted in transit &amp; at rest, authorized on every request.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
