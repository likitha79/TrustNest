import { body } from 'express-validator';

/**
 * Reusable validation chains for asset payloads. Consumed by asset routes in a
 * later phase together with the shared `validate` middleware.
 */
export const createAssetValidator = [
  body('category')
    .isIn([
      'bank_account',
      'investment',
      'insurance',
      'loan',
      'digital_wallet',
      'subscription',
      'other',
    ])
    .withMessage('Invalid asset category.'),
  body('institution').trim().notEmpty().withMessage('Institution is required.'),
  body('label').trim().notEmpty().withMessage('Label is required.'),
  body('estimatedValue')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Estimated value must be a positive number.'),
  body('currency').optional().isLength({ min: 3, max: 3 }).withMessage('Use a 3-letter currency code.'),
];
