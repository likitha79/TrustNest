import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

/**
 * A trusted person nominated to receive access/guidance for the owner's assets.
 */
const beneficiarySchema = new Schema(
  {
    ownerId: { type: String, required: true, index: true },
    fullName: { type: String, required: true, trim: true },
    relationship: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    allocationPercentage: { type: Number, min: 0, max: 100, default: 0 },
    isPrimary: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Beneficiary = models.Beneficiary ?? model('Beneficiary', beneficiarySchema);
