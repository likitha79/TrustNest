import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

/**
 * Metadata for a document stored in Cloudinary. The binary itself lives in
 * Cloudinary; only the secure URL and descriptors are persisted here.
 */
const documentSchema = new Schema(
  {
    ownerId: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      required: true,
      enum: ['statement', 'policy', 'will', 'id_proof', 'nominee_form', 'other'],
      default: 'other',
    },
    storageProvider: { type: String, default: 'cloudinary' },
    fileUrl: { type: String, required: true, trim: true },
    fileFormat: { type: String, trim: true },
    fileSizeBytes: { type: Number, min: 0 },
    assetId: { type: Schema.Types.ObjectId, ref: 'Asset' },
  },
  { timestamps: true }
);

export const Document = models.Document ?? model('Document', documentSchema);
