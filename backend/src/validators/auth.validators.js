import { body } from 'express-validator';

/**
 * Validation chains for the auth endpoints. Password strength is enforced on
 * the client and by Firebase; the server validates the fields it persists.
 */
export const idTokenValidator = [
  body('idToken').isString().trim().notEmpty().withMessage('A Firebase ID token is required.'),
];

export const signupValidator = [
  ...idTokenValidator,
  body('firstName')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('First name is required.')
    .isLength({ max: 100 })
    .withMessage('First name is too long.'),
  body('lastName')
    .optional({ nullable: true })
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Last name is too long.'),
];

export const updateProfileValidator = [
  body('firstName')
    .optional()
    .isString()
    .trim()
    .notEmpty()
    .withMessage('First name cannot be empty.')
    .isLength({ max: 100 })
    .withMessage('First name is too long.'),
  body('lastName')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Last name is too long.'),
  body('photoURL')
    .optional({ checkFalsy: true })
    .isURL()
    .withMessage('Photo URL must be a valid URL.'),
];

export const refreshValidator = [
  body('refreshToken').isString().trim().notEmpty().withMessage('A refresh token is required.'),
];
