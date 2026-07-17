/**
 * Tiny className combiner — joins truthy class fragments with a space.
 * Keeps conditional class logic readable without a heavy dependency.
 */
export const cn = (...classes) => classes.filter(Boolean).join(' ');
