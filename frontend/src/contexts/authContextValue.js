import { createContext } from 'react';

/**
 * Shared auth context object. Kept in its own module (no component exports) so
 * the provider file stays Fast-Refresh friendly.
 */
export const AuthContext = createContext(undefined);
