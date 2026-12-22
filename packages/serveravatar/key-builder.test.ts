import { AuthMissingError } from 'corsair/core';
import type {
	ServeravatarKeyBuilderContext,
	ServeravatarPluginOptions,
} from './index';
import { serveravatar } from './index';

const key = 'sa_secret_key';

// The resolver reads only these fields. The SDK supplies the other context services.
function context(
	hasExplicitAccount = false,
	stored?: string,
	tenantId = 'default',
) {
	return {
		tenantId,
		hasExplicitAccount,
		keys: { get_api_key: async () => stored },
	} as ServeravatarKeyBuilderContext;
}

describe('serveravatar key builder', () => {
	it('uses the option key', async () => {
		await expect(
			serveravatar<ServeravatarPluginOptions>({
				key: `  ${key}  `,
			}).keyBuilder?.(context(), 'endpoint'),
		).resolves.toBe(key);
	});

	it('uses a stored key', async () => {
		await expect(
			serveravatar<ServeravatarPluginOptions>().keyBuilder?.(
				context(false, key),
				'endpoint',
			),
		).resolves.toBe(key);
	});

	it('returns an empty key outside an endpoint', async () => {
		await expect(
			serveravatar<ServeravatarPluginOptions>({ key }).keyBuilder?.(
				context(),
				'webhook',
			),
		).resolves.toBe('');
	});

	it('throws when no key is available', async () => {
		await expect(
			serveravatar<ServeravatarPluginOptions>().keyBuilder?.(
				context(),
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('uses only the selected account credential', async () => {
		const resolve = serveravatar<ServeravatarPluginOptions>({ key }).keyBuilder;
		await expect(
			resolve?.(context(true, 'selected_key'), 'endpoint'),
		).resolves.toBe('selected_key');
		await expect(resolve?.(context(true), 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});
	it('never shares the default key across tenants', async () => {
		const resolve = serveravatar<ServeravatarPluginOptions>({ key }).keyBuilder;
		await expect(
			resolve?.(context(false, undefined, 'other'), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			resolve?.(context(false, 'stored_key', 'other'), 'endpoint'),
		).resolves.toBe('stored_key');
		await expect(
			resolve?.(context(false, 'stored_key'), 'endpoint'),
		).resolves.toBe('stored_key');
	});
});
