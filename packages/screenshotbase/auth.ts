import { AuthMissingError } from 'corsair/core';
import { storedValue } from './client';

// A legacy runtime may omit the key manager or the account-selection flag.
// Only a confirmed default scope can fall back to a configured API key.
type CredentialScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key?: () => Promise<string | null | undefined>;
		get_webhook_secret?: () => Promise<string | null | undefined>;
	};
};
export function createKeyBuilder(configured?: string) {
	return async (ctx: CredentialScope, source: 'endpoint' | 'webhook') => {
		if (source === 'webhook')
			return (await storedValue(() => ctx.keys?.get_webhook_secret?.())) ?? '';
		if (source !== 'endpoint') return '';
		const saved = await storedValue(() => ctx.keys?.get_api_key?.());
		// A partially configured account must never inherit the factory API key.
		if (!saved && (await storedValue(() => ctx.keys?.get_webhook_secret?.())))
			throw new AuthMissingError('screenshotbase', 'api_key');
		const key =
			saved ??
			(ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false
				? configured
				: undefined);
		if (!key || !key.trim() || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('screenshotbase', 'api_key');
		return key;
	};
}
