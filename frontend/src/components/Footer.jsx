import Logo from './ui/Logo.jsx';
import { siteConfig } from '../config/siteConfig.js';

/**
 * Site footer with brand, navigation columns and legal line.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-slate-300">
      <div className="section-container py-14">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Logo light />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{siteConfig.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{siteConfig.description}</p>
          </div>

          {siteConfig.footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-secondary-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {year} {siteConfig.name}. Sample data only — for demonstration.
          </p>
          <ul className="flex gap-5">
            {siteConfig.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-xs text-slate-400 transition-colors hover:text-secondary-light"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
