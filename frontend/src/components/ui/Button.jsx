import { cn } from '../../utils/cn.js';
import Spinner from './Spinner.jsx';

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  ghost: 'btn-ghost',
  outline: 'btn-outline',
};

/**
 * Reusable button that renders as a <button> or an <a> (when `href` is set),
 * keeping styling consistent across the app. Supports a `loading` state that
 * shows a spinner and disables interaction.
 */
export default function Button({
  as,
  href,
  variant = 'primary',
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  const classes = cn(VARIANTS[variant] ?? VARIANTS.primary, className);
  const Component = as ?? (href ? 'a' : 'button');
  const isDisabled = disabled || loading;

  return (
    <Component
      className={classes}
      href={href}
      disabled={Component === 'button' ? isDisabled : undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner size={18} />}
      {children}
    </Component>
  );
}
