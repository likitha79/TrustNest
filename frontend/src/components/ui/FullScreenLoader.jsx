import Spinner from './Spinner.jsx';

/**
 * Full-viewport loading state used while auth/session is resolving.
 */
export default function FullScreenLoader({ label = 'Loading…' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 text-primary">
      <Spinner size={36} />
      <p className="text-sm font-medium text-slate-500">{label}</p>
    </div>
  );
}
