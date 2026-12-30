import { AuthMissingError } from 'corsair/core';
import { rizamo, rizamoEndpointMeta } from './index';

// The key builder reads only the options and the stored keys.
function keyFrom(
	plugin: ReturnType<typeof rizamo>,
	source: 'endpoint' | 'webhook',
	stored: { apiKey?: string; signature?: string } = {},
	scope: { tenantId?: string; hasExplicitAccount?: boolean } = {},
) {
	const ctx = {
		authType: 'api_key',
		tenantId: 'default',
		hasExplicitAccount: false,
		...scope,
		keys: {
			get_api_key: async () => stored.apiKey ?? null,
			get_webhook_signature: async () => stored.signature ?? null,
		},
	};
	return plugin.keyBuilder?.(ctx as never, source);
}

describe('the key', () => {
	it('is the option, or else the stored one', async () => {
		const stored = { apiKey: 'rz_live_stored' };
		expect(await keyFrom(rizamo(), 'endpoint', stored)).toBe('rz_live_stored');
		expect(
			await keyFrom(rizamo({ key: 'rz_live_option' }), 'endpoint', stored),
		).toBe('rz_live_option');
	});

	it('is asked for when there is none', async () => {
		await expect(keyFrom(rizamo(), 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('is asked for when there is no database either', async () => {
		const ctx = { tenantId: 'default', hasExplicitAccount: false };
		await expect(
			rizamo().keyBuilder?.(ctx as never, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('is the signing secret for a webhook, never the API key', async () => {
		const stored = { apiKey: 'rz_live_stored', signature: 'whsec_c3RvcmVk' };
		expect(await keyFrom(rizamo(), 'webhook', stored)).toBe('whsec_c3RvcmVk');
		expect(
			await keyFrom(rizamo({ webhookSecret: 'whsec_b3B0' }), 'webhook', stored),
		).toBe('whsec_b3B0');
		expect(
			await keyFrom(rizamo({ key: 'rz_live_option' }), 'webhook', {}),
		).toBe('');
	});

	it.each([
		['another tenant', { tenantId: 'b' }],
		['an account named in the call', { hasExplicitAccount: true }],
		['a call that does not say', { hasExplicitAccount: undefined }],
	])('of the options is never used for %s', async (_who, scope) => {
		const plugin = rizamo({
			key: 'rz_live_option',
			webhookSecret: 'whsec_b3B0',
		});
		const stored = { apiKey: 'rz_live_stored', signature: 'whsec_c3RvcmVk' };
		expect(await keyFrom(plugin, 'endpoint', stored, scope)).toBe(
			'rz_live_stored',
		);
		expect(await keyFrom(plugin, 'webhook', stored, scope)).toBe(
			'whsec_c3RvcmVk',
		);
		await expect(keyFrom(plugin, 'endpoint', {}, scope)).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(await keyFrom(plugin, 'webhook', {}, scope)).toBe('');
	});
});

describe('risk', () => {
	const risky = (level: string) =>
		Object.entries(rizamoEndpointMeta)
			.filter(([, meta]) => meta.riskLevel === level)
			.map(([name]) => name);

	it('is destructive for all that can publish, schedule or take down a post', () => {
		expect(risky('destructive')).toEqual([
			'posts.create',
			'posts.update',
			'posts.publish',
			'posts.delete',
		]);
	});

	it('is write only for adding a file', () => {
		expect(risky('write')).toEqual(['media.create']);
	});
});
