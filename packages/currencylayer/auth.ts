import { AuthMissingError } from 'corsair/core';

// A legacy runtime may omit the key manager or the account-selection flag.
// Only a confirmed default scope can fall back to a configured API key.
type CredentialScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: { get_api_key?: () => Promise<string | null | undefined> };
};
export function createKeyBuilder(configured?: string) {
	return async (ctx: CredentialScope, source: 'endpoint' | 'webhook') => {
		if (source !== 'endpoint') return '';
		let saved: string | null | undefined;
		try {
			saved = await ctx.keys?.get_api_key?.();
		} catch (error) {
			if (!(error instanceof Error && /no dek found/i.test(error.message)))
				throw error;
		}
		// Older SDKs cannot confirm that an unnamed account wasn't selected.
		const key =
			saved ||
			(ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false
				? configured
				: undefined);
		if (!key?.trim() || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('currencylayer', 'api_key');
		return key;
	};
}
