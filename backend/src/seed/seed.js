import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { Asset } from '../models/asset.model.js';
import { Beneficiary } from '../models/beneficiary.model.js';
import { Document } from '../models/document.model.js';
import { logger } from '../utils/logger.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sampleDataDir = path.resolve(__dirname, '../../../sample_data');

const loadJson = async (file) => {
  const raw = await readFile(path.join(sampleDataDir, file), 'utf-8');
  return JSON.parse(raw);
};

/**
 * Seeds the database with fictional sample data for demos. Idempotent: it
 * clears the sample owner's records first so repeated runs stay consistent.
 * Reads from /sample_data so nothing is hardcoded in the script.
 */
const seed = async () => {
  const connected = await connectDatabase();
  if (!connected) {
    logger.error('Cannot seed: database connection unavailable. Set MONGODB_URI.');
    process.exitCode = 1;
    return;
  }

  const [beneficiaries, assets, documents] = await Promise.all([
    loadJson('beneficiaries.json'),
    loadJson('assets.json'),
    loadJson('documents.json'),
  ]);

  const ownerIds = [...new Set(assets.map((a) => a.ownerId))];

  await Promise.all([
    Beneficiary.deleteMany({ ownerId: { $in: ownerIds } }),
    Asset.deleteMany({ ownerId: { $in: ownerIds } }),
    Document.deleteMany({ ownerId: { $in: ownerIds } }),
  ]);

  const [insertedBeneficiaries, insertedDocuments] = await Promise.all([
    Beneficiary.insertMany(beneficiaries),
    Document.insertMany(documents),
  ]);
  const insertedAssets = await Asset.insertMany(assets);

  logger.info('Seed complete.', {
    beneficiaries: insertedBeneficiaries.length,
    documents: insertedDocuments.length,
    assets: insertedAssets.length,
  });

  await disconnectDatabase();
};

seed().catch(async (error) => {
  logger.error('Seed failed.', { error: error.message });
  await disconnectDatabase();
  process.exitCode = 1;
});
