import { AuthMissingError } from 'corsair/core';
import {
	fraudLabsProEndpointMeta,
	fraudLabsProEndpointSchemas,
	fraudlabspro,
} from './index';

const operations = [
	'orders.screen',
	'orders.getResult',
	'orders.feedback',
	'payments.feedback',
	'users.screen',
	'users.getResult',
	'users.feedback',
	'verification.send',
	'verification.getResult',
] as const;

const reads = [
	'orders.getResult',
	'users.getResult',
	'verification.getResult',
] as const;

const writes = [
	'orders.screen',
	'orders.feedback',
	'payments.feedback',
	'users.screen',
	'users.feedback',
] as const;

// keyBuilder only reads authType and get_api_key.
function keyContext(apiKey: string | null) {
	return {
		authType: 'api_key' as const,
		options: {},
		tenantId: 'default',
		keys: {
			get_api_key: jest.fn().mockResolvedValue(apiKey),
		},
	};
}

async function buildKey(
	plugin: ReturnType<typeof fraudlabspro>,
	ctx: ReturnType<typeof keyContext>,
	source: 'endpoint' | 'webhook',
) {
	const keyBuilder = plugin.keyBuilder;
	if (!keyBuilder) throw new Error('missing keyBuilder');
	return keyBuilder(ctx as never, source);
}

describe('fraudlabspro plugin', () => {
	const plugin = fraudlabspro();

	it('registers as fraudlabspro with api_key auth and no webhooks', () => {
		expect(plugin.id).toBe('fraudlabspro');
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.webhooks).toEqual({});
		expect(typeof plugin.pluginWebhookMatcher).toBe('function');
		expect(
			plugin.pluginWebhookMatcher?.({
				headers: {},
				body: {},
			}),
		).toBe(false);
	});

	it('registers all 9 operations across 4 groups', () => {
		const endpoints = plugin.endpoints;
		if (!endpoints) throw new Error('missing endpoints');

		expect(Object.keys(endpoints).sort()).toEqual([
			'orders',
			'payments',
			'users',
			'verification',
		]);
		expect(Object.keys(endpoints.orders).sort()).toEqual([
			'feedback',
			'getResult',
			'screen',
		]);
		expect(Object.keys(endpoints.payments)).toEqual(['feedback']);
		expect(Object.keys(endpoints.users).sort()).toEqual([
			'feedback',
			'getResult',
			'screen',
		]);
		expect(Object.keys(endpoints.verification).sort()).toEqual([
			'getResult',
			'send',
		]);

		const fns = [
			endpoints.orders.screen,
			endpoints.orders.getResult,
			endpoints.orders.feedback,
			endpoints.payments.feedback,
			endpoints.users.screen,
			endpoints.users.getResult,
			endpoints.users.feedback,
			endpoints.verification.send,
			endpoints.verification.getResult,
		];
		expect(fns).toHaveLength(9);
		for (const fn of fns) {
			expect(typeof fn).toBe('function');
		}
	});

	it('declares input and output schemas for every operation', () => {
		expect(plugin.endpointSchemas).toBe(fraudLabsProEndpointSchemas);
		expect(Object.keys(fraudLabsProEndpointSchemas).sort()).toEqual(
			[...operations].sort(),
		);
		for (const name of operations) {
			const schemas = fraudLabsProEndpointSchemas[name];
			expect(typeof schemas.input.safeParse).toBe('function');
			expect(typeof schemas.output.safeParse).toBe('function');
		}
	});

	it('declares descriptions and exact risk levels', () => {
		expect(plugin.endpointMeta).toBe(fraudLabsProEndpointMeta);
		expect(Object.keys(fraudLabsProEndpointMeta).sort()).toEqual(
			[...operations].sort(),
		);

		for (const name of operations) {
			expect(fraudLabsProEndpointMeta[name].description.length).toBeGreaterThan(
				0,
			);
		}
		for (const name of reads) {
			expect(fraudLabsProEndpointMeta[name].riskLevel).toBe('read');
		}
		for (const name of writes) {
			expect(fraudLabsProEndpointMeta[name].riskLevel).toBe('write');
		}
		expect(fraudLabsProEndpointMeta['verification.send'].riskLevel).toBe(
			'destructive',
		);
		expect(fraudLabsProEndpointMeta['verification.send'].irreversible).toBe(
			true,
		);
	});
});

describe('fraudlabspro keyBuilder', () => {
	it('prefers an inline key over the stored key', async () => {
		const ctx = keyContext('stored-key');
		await expect(
			buildKey(fraudlabspro({ key: 'inline-key' }), ctx, 'endpoint'),
		).resolves.toBe('inline-key');
		expect(ctx.keys.get_api_key).not.toHaveBeenCalled();
	});

	it('uses the stored key when no inline key is given', async () => {
		const ctx = keyContext('stored-key');
		await expect(buildKey(fraudlabspro(), ctx, 'endpoint')).resolves.toBe(
			'stored-key',
		);
		expect(ctx.keys.get_api_key).toHaveBeenCalledTimes(1);
	});

	it('throws AuthMissingError when neither key exists', async () => {
		await expect(
			buildKey(fraudlabspro(), keyContext(null), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('throws AuthMissingError when the source is webhook', async () => {
		await expect(
			buildKey(
				fraudlabspro({ key: 'inline-key' }),
				keyContext('stored-key'),
				'webhook',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
