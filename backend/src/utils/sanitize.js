/**
 * Lightweight input sanitizers. Validation is enforced by express-validator at
 * the route layer; these helpers provide a final normalization pass before data
 * is persisted (defense in depth).
 */
const HTML_ESCAPE = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
};

export const escapeHtml = (value) =>
  typeof value === 'string' ? value.replace(/[&<>"']/g, (char) => HTML_ESCAPE[char]) : value;

export const cleanName = (value) =>
  typeof value === 'string' ? escapeHtml(value.trim()).slice(0, 100) : '';
