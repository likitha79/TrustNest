import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

/**
 * Application user. Identity is owned by Firebase Authentication; this record
 * mirrors the essential profile plus app-specific fields (role, status). The
 * Firebase UID is the stable link between the two systems.
 */
const userSchema = new Schema(
  {
    firebaseUID: { type: String, required: true, unique: true, index: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, trim: true, default: '' },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    photoURL: { type: String, trim: true, default: '' },
    provider: {
      type: String,
      enum: ['password', 'google.com'],
      default: 'password',
    },
    emailVerified: { type: Boolean, default: false },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    status: {
      type: String,
      enum: ['active', 'suspended', 'deleted'],
      default: 'active',
    },
    lastLogin: { type: Date },
  },
  { timestamps: true }
);

/**
 * Public representation returned by the API — never leaks internal fields.
 */
userSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    firebaseUID: this.firebaseUID,
    firstName: this.firstName,
    lastName: this.lastName,
    email: this.email,
    photoURL: this.photoURL,
    provider: this.provider,
    emailVerified: this.emailVerified,
    role: this.role,
    status: this.status,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
    lastLogin: this.lastLogin,
  };
};

export const User = models.User ?? model('User', userSchema);
