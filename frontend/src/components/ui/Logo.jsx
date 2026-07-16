import { FiShield } from 'react-icons/fi';
import { cn } from '../../utils/cn.js';
import { siteConfig } from '../../config/siteConfig.js';

/**
 * Brand mark: a shield glyph plus the wordmark. `light` renders white text for
 * use on dark backgrounds (e.g. the footer).
 */
export default function Logo({ light = false, className }) {
  return (
    <a href="#top" className={cn('flex items-center gap-2', className)}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-soft">
        <FiShield className="h-5 w-5" />
      </span>
      <span
        className={cn(
          'text-lg font-extrabold tracking-tight',
          light ? 'text-white' : 'text-slate-900'
        )}
      >
        {siteConfig.name}
      </span>
    </a>
  );
}
