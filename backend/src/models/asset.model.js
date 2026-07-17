import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

/**
 * A financial asset a user records in their vault (bank account, investment,
 * insurance policy, loan, digital wallet, subscription, …). Values here are
 * illustrative categories only — no data is hardcoded into the schema.
 */
const assetSchema = new Schema(
  {
    ownerId: { type: String, required: true, index: true },
    category: {
      type: String,
      required: true,
      enum: [
        'bank_account',
        'investment',
        'insurance',
        'loan',
        'digital_wallet',
        'subscription',
        'other',
      ],
    },
    institution: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    identifierMasked: { type: String, trim: true },
    estimatedValue: { type: Number, min: 0, default: 0 },
    currency: { type: String, default: 'USD', uppercase: true, trim: true },
    notes: { type: String, trim: true },
    documentIds: [{ type: Schema.Types.ObjectId, ref: 'Document' }],
    beneficiaryIds: [{ type: Schema.Types.ObjectId, ref: 'Beneficiary' }],
  },
  { timestamps: true }
);

export const Asset = models.Asset ?? model('Asset', assetSchema);
