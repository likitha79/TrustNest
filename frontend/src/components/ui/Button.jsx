import { cn } from '../../utils/cn.js';

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  ghost: 'btn-ghost',
};

/**
 * Reusable button that renders as a <button> or an <a> (when `href` is set),
 * keeping styling consistent across the app.
 */
export default function Button({
  as,
  href,
  variant = 'primary',
  className,
  children,
  ...props
}) {
  const classes = cn(VARIANTS[variant] ?? VARIANTS.primary, className);
  const Component = as ?? (href ? 'a' : 'button');

  return (
    <Component className={classes} href={href} {...props}>
      {children}
    </Component>
  );
}
