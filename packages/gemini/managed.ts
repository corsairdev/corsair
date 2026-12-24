import type { GeminiContext } from '.';
import { GeminiAPIError } from './client';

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
