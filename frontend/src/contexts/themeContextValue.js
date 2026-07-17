import { createContext } from 'react';

/**
 * The theme context object, kept in its own module so provider components and
 * the consuming hook can import it without tripping React Fast Refresh rules.
 */
export const ThemeContext = createContext(undefined);

export const THEME_STORAGE_KEY = 'trustnest-theme';
