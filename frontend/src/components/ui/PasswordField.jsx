import { forwardRef, useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { cn } from '../../utils/cn.js';

/**
 * Password input with a show/hide toggle. Ref-forwarded for React Hook Form.
 */
const PasswordField = forwardRef(function PasswordField(
  { id, label, error, className, containerClassName, ...props },
  ref
) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={containerClassName}>
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          ref={ref}
          type={visible ? 'text' : 'password'}
          className={cn('input-field pr-11', error && 'input-field-error', className)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 transition-colors hover:text-slate-600"
          aria-label={visible ? 'Hide password' : 'Show password'}
          tabIndex={-1}
        >
          {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className="input-hint-error">
          {error}
        </p>
      )}
    </div>
  );
});

export default PasswordField;
