import { cn } from '../../utils/cn.js';

const initialsOf = (firstName = '', lastName = '') =>
  `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || 'U';

/**
 * User avatar. Renders the photo when available, otherwise the user's initials
 * on the brand gradient.
 */
export default function Avatar({ user, size = 40, className }) {
  const dimension = { width: size, height: size };

  if (user?.photoURL) {
    return (
      <img
        src={user.photoURL}
        alt={`${user.firstName ?? 'User'} avatar`}
        style={dimension}
        className={cn('rounded-full object-cover', className)}
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <span
      style={dimension}
      className={cn(
        'flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary font-semibold text-white',
        className
      )}
    >
      {initialsOf(user?.firstName, user?.lastName)}
    </span>
  );
}
