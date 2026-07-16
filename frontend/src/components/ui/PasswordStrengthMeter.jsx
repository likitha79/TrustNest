import { FiCheck, FiX } from 'react-icons/fi';
import { evaluatePassword, passwordScore, strengthLabel, PASSWORD_RULES } from '../../utils/password.js';
import { cn } from '../../utils/cn.js';

const BAR_COLORS = ['bg-red-400', 'bg-red-400', 'bg-amber-400', 'bg-amber-400', 'bg-secondary', 'bg-secondary'];

/**
 * Live password strength meter + requirement checklist. Derives everything from
 * the shared password policy so it stays in sync with validation.
 */
export default function PasswordStrengthMeter({ value = '' }) {
  const rules = evaluatePassword(value);
  const score = passwordScore(value);
  const percent = (score / PASSWORD_RULES.length) * 100;

  return (
    <div className="mt-2">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={cn('h-full rounded-full transition-all duration-300', BAR_COLORS[score])}
          style={{ width: `${percent}%` }}
        />
      </div>
      {value && (
        <p className="mt-1 text-xs font-medium text-slate-500">
          Strength: <span className="text-slate-700">{strengthLabel(value)}</span>
        </p>
      )}
      <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
        {rules.map((rule) => (
          <li
            key={rule.id}
            className={cn(
              'flex items-center gap-1.5 text-xs',
              rule.passed ? 'text-secondary-dark' : 'text-slate-400'
            )}
          >
            {rule.passed ? <FiCheck size={13} /> : <FiX size={13} />}
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
