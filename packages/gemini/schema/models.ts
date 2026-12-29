import { z } from 'zod';

// Defaults, and the ids the descriptions suggest. Any other id is passed to
// Google as it is, so a new model works without a plugin release.
export const GEMINI_TEXT_MODELS = [
	// Google's own replacement for gemini-2.5-flash, the default until 0.1.4.
	'gemini-3.5-flash-lite',
	'gemini-3.8-flash',
	'gemini-helium',
	'gemini-4-hydrogen',
	'gemini-4-neon',
	'gemini-4-carbon',
] as const;

export const GEMINI_DECISION_MODELS = [
	'gemini-decision-2',
	'gemini-decision-1',
] as const;

export const GEMINI_EMBEDDING_MODELS = [
	// Stays the default: vectors from gemini-embedding-2 can't be compared with
	// ones already stored from this model.
	'gemini-embedding-001',
	'gemini-embedding-2',
] as const;

export const GEMINI_IMAGE_MODELS = [
	'gemini-nano-banana-3',
	'gemini-nano-banana-2.1',
	'gemini-3.1-flash-lite-image',
	'gemini-3-pro-image',
] as const;

export const GEMINI_VIDEO_MODELS = ['gemini-omni-1.2-flash'] as const;

export const GEMINI_SPEECH_MODELS = [
	'gemini-3.8-flash-lite-tts',
	'gemini-3.8-flash-tts',
] as const;

/** A model id in a path, with or without the `models/` listModels puts before it. */
export const ModelIdSchema = z.string().regex(/^(models\/)?[\w.-]+$/, {
	message: 'A model id such as gemini-3.8-flash',
});

export const ModelSchema = z
	.object({
		name: z.string(),
		baseModelId: z.string().optional(),
		version: z.string().optional(),
		displayName: z.string().optional(),
		description: z.string().optional(),
		inputTokenLimit: z.number().optional(),
		outputTokenLimit: z.number().optional(),
		supportedGenerationMethods: z.array(z.string()).optional(),
		thinking: z.boolean().optional(),
		temperature: z.number().optional(),
		maxTemperature: z.number().optional(),
		topP: z.number().optional(),
		topK: z.number().optional(),
	})
	// Google adds new model capability fields independently of this plugin.
	.catchall(z.unknown());
export type Model = z.infer<typeof ModelSchema>;
