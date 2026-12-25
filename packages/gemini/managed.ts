import type { GeminiContext } from '.';
import { GeminiAPIError } from './client';
import { GEMINI_DECISION_MODELS, GEMINI_VIDEO_MODELS } from './schema/models';

export const isManaged = (ctx: Pick<GeminiContext, 'options'>): boolean =>
	ctx.options?.authType === 'managed_pricing';

/**
 * Refuses what can't be offered on Corsair's shared Gemini project. Everything
 * Google stores there (interactions, files) is in one place for all customers,
 * and Google has no way to say whose it is.
 */
export function ownKeyOnly(
	ctx: Pick<GeminiContext, 'options'>,
	what: string,
): void {
	if (!isManaged(ctx)) return;
	throw new GeminiAPIError(
		`gemini: ${what} needs your own Gemini key. Corsair's key runs decisions, images and new videos.`,
		'OWN_KEY_ONLY',
	);
}

/**
 * The models Corsair's key runs, by operation. Hub prices an operation, not a
 * model, so each list holds only models that cost the same. gemini-3-pro-image
 * is left out: an image from it costs four times as much.
 */
const MANAGED_MODELS = {
	'decisions.create': GEMINI_DECISION_MODELS,
	'images.generateImage': [
		'gemini-nano-banana-3',
		'gemini-nano-banana-2.1',
		'gemini-3.1-flash-lite-image',
	],
	'videos.generateVideos': GEMINI_VIDEO_MODELS,
} as const;

/** Refuses a model Corsair's key has no price for. Any model runs on your own key. */
export function checkManagedModel(
	ctx: Pick<GeminiContext, 'options'>,
	operation: keyof typeof MANAGED_MODELS,
	model: string,
): void {
	const allowed: readonly string[] = MANAGED_MODELS[operation];
	if (!isManaged(ctx) || allowed.includes(model.replace(/^models\//, '')))
		return;
	throw new GeminiAPIError(
		`gemini: ${model} needs your own Gemini key. On Corsair's key, ${operation} runs ${allowed.join(', ')}.`,
		'OWN_KEY_ONLY',
	);
}
