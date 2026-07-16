import { forwardRef } from 'react';
import { cn } from '../../utils/cn.js';

/**
 * Labeled text input with error display. Works with React Hook Form via
 * ref-forwarding (spread `register(...)` onto it).
 */
const TextField = forwardRef(function TextField(
  { id, label, error, className, containerClassName, ...props },
  ref
) {
  return (
    <div className={containerClassName}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        className={cn('input-field', error && 'input-field-error', className)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="input-hint-error">
          {error}
        </p>
      )}
    </div>
  );
});

export default TextField;
