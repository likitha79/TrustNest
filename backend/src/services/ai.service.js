import { getGeminiModel } from '../config/gemini.js';
import { logger } from '../utils/logger.js';

/**
 * AI-assisted claim guidance. Given a described asset, returns human-friendly
 * steps a beneficiary can follow to file a claim. Falls back to a deterministic
 * template when the Gemini client is not configured so callers never break.
 */
export const generateClaimGuidance = async ({ category, institution }) => {
  const model = getGeminiModel();

  if (!model) {
    logger.warn('generateClaimGuidance called without Gemini configured — using fallback.');
    return {
      source: 'fallback',
      steps: buildFallbackSteps({ category, institution }),
    };
  }

  const prompt = [
    'You are TrustNest, an assistant that helps grieving families claim a',
    'deceased relative\'s financial assets. Provide clear, empathetic,',
    `step-by-step guidance for claiming a "${category}" held at "${institution}".`,
    'Return concise numbered steps only.',
  ].join(' ');

  const result = await model.generateContent(prompt);
  return {
    source: 'gemini',
    steps: result.response.text(),
  };
};

const buildFallbackSteps = ({ category, institution }) => [
  `Gather the death certificate and your proof of identity and relationship.`,
  `Contact ${institution} and ask for their bereavement or claims department.`,
  `Request the claim form specific to a ${category.replace(/_/g, ' ')}.`,
  `Submit the completed form with all supporting documents.`,
  `Track the claim reference number and follow up until settlement.`,
];
