import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
import { cleanName } from '../utils/sanitize.js';

/**
 * Domain logic for the `users` collection. Keeps Mongoose usage out of
 * controllers and centralizes the mapping from Firebase identity to app users.
 */

const splitDisplayName = (displayName = '') => {
  const [firstName, ...rest] = displayName.trim().split(/\s+/);
  return { firstName: firstName ?? '', lastName: rest.join(' ') };
};

/**
 * Creates or updates the local user for a verified Firebase identity.
 *
 * @param {object} decoded  Decoded Firebase ID token.
 * @param {object} [overrides]  Client-supplied profile fields (e.g. signup form).
 */
export const upsertFromFirebase = async (decoded, overrides = {}) => {
  const provider = decoded.firebase?.sign_in_provider ?? 'password';
  const fromName = splitDisplayName(decoded.name);

  const firstName = cleanName(overrides.firstName || fromName.firstName);
  const lastName = cleanName(overrides.lastName ?? fromName.lastName);

  if (!decoded.email) {
    throw ApiError.badRequest('The authentication provider did not return an email address.');
  }

  const existing = await User.findOne({ firebaseUID: decoded.uid });

  if (existing) {
    existing.email = decoded.email.toLowerCase();
    existing.emailVerified = Boolean(decoded.email_verified);
    existing.photoURL = decoded.picture ?? existing.photoURL;
    existing.provider = provider;
    if (overrides.firstName) existing.firstName = firstName;
    if (overrides.lastName !== undefined) existing.lastName = lastName;
    existing.lastLogin = new Date();
    if (existing.status === 'deleted') existing.status = 'active';
    await existing.save();
    return existing;
  }

  // Guard against a different Firebase account reusing an existing email.
  const emailTaken = await User.findOne({ email: decoded.email.toLowerCase() });
  if (emailTaken) {
    throw ApiError.conflict('An account with this email already exists.');
  }

  return User.create({
    firebaseUID: decoded.uid,
    firstName: firstName || 'Member',
    lastName,
    email: decoded.email.toLowerCase(),
    photoURL: decoded.picture ?? '',
    provider,
    emailVerified: Boolean(decoded.email_verified),
    lastLogin: new Date(),
  });
};

export const getById = async (id) => {
  const user = await User.findById(id);
  if (!user || user.status === 'deleted') {
    throw ApiError.notFound('User not found.');
  }
  return user;
};

export const updateProfile = async (id, updates) => {
  const user = await getById(id);
  if (updates.firstName !== undefined) user.firstName = cleanName(updates.firstName);
  if (updates.lastName !== undefined) user.lastName = cleanName(updates.lastName);
  if (updates.photoURL !== undefined) user.photoURL = updates.photoURL;
  await user.save();
  return user;
};

/**
 * Soft-deletes the local record (preserves referential history) and reports the
 * Firebase UID so the caller can remove the identity provider account too.
 */
export const softDelete = async (id) => {
  const user = await getById(id);
  const { firebaseUID } = user;
  user.status = 'deleted';
  await user.save();
  return firebaseUID;
};

export const touchLastLogin = async (id) => {
  await User.findByIdAndUpdate(id, { lastLogin: new Date() });
};
