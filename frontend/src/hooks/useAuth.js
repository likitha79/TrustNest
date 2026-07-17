import { useContext } from 'react';
import { AuthContext } from '../contexts/authContextValue.js';

/**
 * Access the authentication state and actions. Must be used within AuthProvider.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
