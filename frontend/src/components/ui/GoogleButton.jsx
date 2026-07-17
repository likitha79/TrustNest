import { FcGoogle } from 'react-icons/fc';
import { cn } from '../../utils/cn.js';
import Spinner from './Spinner.jsx';

/**
 * "Continue with Google" button with a built-in loading state.
 */
export default function GoogleButton({ label = 'Continue with Google', loading = false, className, ...props }) {
  return (
    <button
      type="button"
      className={cn('btn-outline w-full', className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <Spinner size={18} /> : <FcGoogle size={20} />}
      {label}
    </button>
  );
}
