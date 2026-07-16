import { Link } from 'react-router-dom';
import { FiShield } from 'react-icons/fi';
import { cn } from '../../utils/cn.js';
import { siteConfig } from '../../config/siteConfig.js';

/**
 * Brand mark: a shield glyph plus the wordmark. `light` renders white text for
 * use on dark backgrounds (e.g. the footer). `to` renders a router link (used
 * off the landing page); by default it anchors to the top of the current page.
 */
export default function Logo({ light = false, to, className }) {
  const content = (
    <>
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
    </>
  );

  const classes = cn('flex items-center gap-2', className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href="#top" className={classes}>
      {content}
    </a>
  );
}
