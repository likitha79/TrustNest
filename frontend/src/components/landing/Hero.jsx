import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiActivity } from 'react-icons/fi';
import toast from 'react-hot-toast';
import Button from '../ui/Button.jsx';
import { siteConfig } from '../../config/siteConfig.js';
import { trustStats } from '../../data/landingContent.js';
import { fetchHealth } from '../../services/healthService.js';
import { fadeInUp, staggerContainer } from '../../animations/variants.js';

/**
 * Hero section: value proposition, primary CTAs, and a floating glass preview
 * card. The card shows a live "backend reachable" status so the deliverable's
 * frontend↔backend connection is visible without exposing a dashboard.
 */
export default function Hero() {
  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    let active = true;
    fetchHealth()
      .then(() => active && setApiOnline(true))
      .catch(() => active && setApiOnline(false));
    return () => {
      active = false;
    };
  }, []);

  const notifyComingSoon = () => toast('Onboarding arrives in the next phase.', { icon: '🔒' });

  return (
    <section id="top" className="relative overflow-hidden bg-hero-radial pt-28 pb-20 sm:pt-32">
      <div className="section-container grid items-center gap-12 lg:grid-cols-2">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary-dark"
          >
            <FiActivity className="h-3.5 w-3.5" /> AI-powered financial legacy vault
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
          >
            Protect Today.{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Support Tomorrow.
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            {siteConfig.description}
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap items-center gap-4">
            <Button variant="primary" className="px-6 py-3 text-base" onClick={notifyComingSoon}>
              Get Started <FiArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              href="#how-it-works"
              className="px-6 py-3 text-base"
            >
              See how it works
            </Button>
          </motion.div>

          <motion.dl variants={fadeInUp} className="mt-12 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
            {trustStats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-bold text-slate-900">{stat.value}</dt>
                <dd className="text-sm text-slate-500">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="glass-card animate-float p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Vault overview</p>
                <p className="text-xl font-bold text-slate-900">Whitfield Family</p>
              </div>
              <StatusPill online={apiOnline} />
            </div>

            <div className="mt-6 space-y-3">
              {[
                { label: 'Bank & wallets', value: '$19,090' },
                { label: 'Investments', value: '$132,900' },
                { label: 'Insurance cover', value: '$500,000' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl bg-white/70 px-4 py-3 shadow-sm"
                >
                  <span className="text-sm text-slate-600">{row.label}</span>
                  <span className="text-sm font-semibold text-slate-900">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-secondary/10 px-4 py-3 text-sm text-secondary-dark">
              <FiCheckCircle className="h-4 w-4" />
              2 beneficiaries nominated · 3 documents secured
            </div>
            <p className="mt-4 text-center text-xs text-slate-400">
              Illustrative sample data — not real financial information.
            </p>
          </div>

          <div className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 -z-10 h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}

function StatusPill({ online }) {
  const config =
    online === null
      ? { text: 'Checking API…', dot: 'bg-slate-400', tone: 'text-slate-500 bg-slate-100' }
      : online
        ? { text: 'API connected', dot: 'bg-secondary', tone: 'text-secondary-dark bg-secondary/10' }
        : { text: 'API offline', dot: 'bg-accent', tone: 'text-accent-dark bg-accent/10' };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${config.tone}`}
    >
      <span className={`h-2 w-2 rounded-full ${config.dot}`} />
      {config.text}
    </span>
  );
}
