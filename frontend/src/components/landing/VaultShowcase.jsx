import { motion } from 'framer-motion';
import { FiLock, FiBell, FiUsers, FiLifeBuoy, FiHeart, FiPieChart } from 'react-icons/fi';
import { TbScan } from 'react-icons/tb';

/**
 * Right-side hero illustration (marketing, not a dashboard): a glowing central
 * Secure Vault surrounded by six glassmorphism feature cards linked with
 * elegant curved connectors. Cards show only an icon + a single title — no
 * numbers, balances, counts, charts or user data. Everything is positioned in
 * percentages inside a square stage so it scales cleanly across breakpoints.
 */
const features = [
  { label: 'Smart Document Scan', icon: TbScan, x: 26, y: 17, path: 'M50 50 Q 32 38 26 17' },
  { label: 'Financial Assets', icon: FiPieChart, x: 74, y: 17, path: 'M50 50 Q 68 38 74 17' },
  { label: 'Trusted Nominees', icon: FiUsers, x: 15, y: 50, path: 'M50 50 Q 33 47 15 50' },
  { label: 'Renewal Reminders', icon: FiBell, x: 85, y: 50, path: 'M50 50 Q 67 47 85 50' },
  { label: 'Claim Guidance', icon: FiLifeBuoy, x: 26, y: 83, path: 'M50 50 Q 32 62 26 83' },
  { label: 'Legacy Readiness', icon: FiHeart, x: 74, y: 83, path: 'M50 50 Q 68 62 74 83' },
];

const floatTransition = (delay) => ({
  duration: 6,
  repeat: Infinity,
  ease: 'easeInOut',
  delay,
});

export default function VaultShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="relative aspect-square w-full">
        {/* Curved connector lines */}
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vault-line" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="55%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>
          {features.map((feature) => (
            <motion.path
              key={feature.label}
              d={feature.path}
              stroke="url(#vault-line)"
              strokeWidth="0.6"
              strokeLinecap="round"
              strokeDasharray="1.5 2.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55, strokeDashoffset: [0, -8] }}
              transition={{
                opacity: { duration: 0.8 },
                strokeDashoffset: { duration: 3, repeat: Infinity, ease: 'linear' },
              }}
            />
          ))}
        </svg>

        {/* Soft ambient glow behind the stage */}
        <div className="absolute left-1/2 top-1/2 -z-10 h-2/3 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-secondary/20 via-teal-300/20 to-primary/20 blur-3xl" />

        {/* Central Secure Vault */}
        <motion.div
          className="absolute left-1/2 top-1/2 flex w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="relative flex aspect-square w-full items-center justify-center rounded-[28%] bg-gradient-to-br from-primary via-primary to-teal-600 text-white shadow-[0_20px_45px_-15px_rgba(30,58,138,0.6)]"
            animate={{
              boxShadow: [
                '0 20px 45px -15px rgba(16,185,129,0.35)',
                '0 24px 60px -12px rgba(20,184,166,0.55)',
                '0 20px 45px -15px rgba(16,185,129,0.35)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="absolute inset-[14%] rounded-[26%] border border-white/25" />
            <FiLock className="h-[42%] w-[42%]" strokeWidth={1.75} />
          </motion.div>
          <span className="mt-3 whitespace-nowrap text-sm font-semibold text-slate-800">
            Secure Vault
          </span>
        </motion.div>

        {/* Floating feature cards */}
        {features.map((feature, i) => (
          <motion.div
            key={feature.label}
            className="absolute w-[32%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${feature.x}%`, top: `${feature.y}%` }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={floatTransition(i * 0.4)}
              whileHover={{ y: -8, scale: 1.04 }}
              className="group flex flex-col items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-3 py-4 text-center shadow-[0_14px_35px_-20px_rgba(15,23,42,0.45)] backdrop-blur-md transition-shadow hover:shadow-[0_18px_45px_-18px_rgba(20,184,166,0.5)]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/15 via-teal-400/15 to-primary/15 text-secondary-dark">
                <feature.icon className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold leading-tight text-slate-700 sm:text-xs">
                {feature.label}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
