import { motion } from 'framer-motion';
import { FiArrowRight, FiShield } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import VaultShowcase from './VaultShowcase.jsx';
import { trustBadges } from '../../data/landingContent.js';
import { fadeInUp, staggerContainer } from '../../animations/variants.js';

/**
 * Hero section: the core value proposition, primary CTAs, capability trust
 * chips, and a premium secure-vault illustration. No statistics or money are
 * shown, so it reads well for first-time users with no data.
 */
export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="top" className="relative overflow-hidden bg-hero-radial pt-28 pb-24 sm:pt-32 sm:pb-28">
      <div className="section-container grid items-center gap-16 lg:grid-cols-2">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-slate-600"
          >
            <FiShield className="h-3.5 w-3.5 text-secondary-dark" />
            India&apos;s financial readiness platform
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Secure your financial life.{' '}
            <span className="text-primary">Protect your family&apos;s future.</span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Store important financial documents, organise assets, receive reminders, manage nominees
            and help your family stay prepared during emergencies.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              className="px-6 py-3 text-base"
              onClick={() => navigate('/signup')}
            >
              Get Started <FiArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" href="#how-it-works" className="px-6 py-3 text-base">
              See how it works
            </Button>
          </motion.div>

          <motion.ul
            variants={fadeInUp}
            className="mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-2"
          >
            {trustBadges.map((badge) => (
              <li key={badge.label} className="flex items-center gap-2.5 text-sm text-slate-600">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 text-primary">
                  <badge.icon className="h-4 w-4" />
                </span>
                {badge.label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <VaultShowcase />
      </div>
    </section>
  );
}
