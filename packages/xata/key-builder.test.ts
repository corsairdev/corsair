import { AuthMissingError } from 'corsair/core';
import type { XataKeyBuilderContext, XataPluginOptions } from './index';
import { xata } from './index';

const key = 'xata_secret_key';

function context(
	hasExplicitAccount = false,
	stored?: string,
	tenantId = 'default',
) {
	return {
		tenantId,
		hasExplicitAccount,
		keys: { get_api_key: async () => stored },
	} as XataKeyBuilderContext;
}

describe('xata key builder', () => {
	it('uses the option key', async () => {
		await expect(
			xata<XataPluginOptions>({ key: `  ${key}  ` }).keyBuilder?.(
				context(),
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			xata<XataPluginOptions>().keyBuilder?.(context(false, key), 'endpoint'),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			xata<XataPluginOptions>({ key }).keyBuilder?.(context(), 'webhook'),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			xata<XataPluginOptions>().keyBuilder?.(context(), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('uses only the selected account credential', async () => {
		const resolve = xata<XataPluginOptions>({ key }).keyBuilder;
		await expect(
			resolve?.(context(true, 'selected_key'), 'endpoint'),
		).resolves.toBe('selected_key');
		await expect(resolve?.(context(true), 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('never shares the default key across tenants', async () => {
		const resolve = xata<XataPluginOptions>({ key }).keyBuilder;
		await expect(
			resolve?.(context(false, undefined, 'other'), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			resolve?.(context(false, 'stored_key', 'other'), 'endpoint'),
		).resolves.toBe('stored_key');
	});
});
