/**
 * Maps Firebase Auth error codes to friendly, user-facing messages so raw SDK
 * codes never surface in the UI.
 */
const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled.',
  'auth/weak-password': 'Password is too weak. Please choose a stronger one.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'No account found with these credentials.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/popup-closed-by-user': 'Sign-in was cancelled.',
  'auth/cancelled-popup-request': 'Sign-in was cancelled.',
  'auth/popup-blocked': 'Popup blocked by the browser. Please allow popups and retry.',
  'auth/network-request-failed': 'Network error. Please check your connection.',
  'auth/requires-recent-login': 'Please log in again to complete this action.',
};

export const mapFirebaseError = (error) => {
  const code = error?.code;
  if (code && MESSAGES[code]) return MESSAGES[code];
  return error?.message ?? 'Something went wrong. Please try again.';
};
