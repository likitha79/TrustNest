/**
 * Password policy shared by the signup form and the strength meter. Kept in one
 * place so the live requirement checklist and validation never drift apart.
 */
export const PASSWORD_RULES = [
  { id: 'length', label: 'At least 8 characters', test: (v) => v.length >= 8 },
  { id: 'uppercase', label: 'One uppercase letter', test: (v) => /[A-Z]/.test(v) },
  { id: 'lowercase', label: 'One lowercase letter', test: (v) => /[a-z]/.test(v) },
  { id: 'number', label: 'One number', test: (v) => /\d/.test(v) },
  { id: 'special', label: 'One special character', test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export const evaluatePassword = (value = '') =>
  PASSWORD_RULES.map((rule) => ({ ...rule, passed: rule.test(value) }));

export const passwordScore = (value = '') =>
  PASSWORD_RULES.reduce((score, rule) => score + (rule.test(value) ? 1 : 0), 0);

export const isPasswordStrong = (value = '') => passwordScore(value) === PASSWORD_RULES.length;

const STRENGTH_LABELS = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very strong'];

export const strengthLabel = (value = '') => STRENGTH_LABELS[passwordScore(value)];
