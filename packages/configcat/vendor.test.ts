import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type { ConfigCatContext, ConfigCatKeyBuilderContext } from './index';
import {
	CONFIGCAT_WEBHOOK_CONTENT,
	clearConfigCatWebhookKeys,
	configcat,
	createConfigCatOperation,
	verifyConfigCatSignature,
} from './index';
import { configcatWebhooks, setNewest } from './webhooks';

// Hand-written wire cases with literal URLs, bodies and responses. Responses are
// real ConfigCat answers from the 12-08 live test account (emails replaced);
// the signature case is the worked example from
// https://configcat.com/docs/advanced/notifications-webhooks/#verifying-webhook-requests

const KEY = 'fixture-user:fixture-password';
const BASIC = 'Basic Zml4dHVyZS11c2VyOmZpeHR1cmUtcGFzc3dvcmQ=';
const CONFIG_ID = '08df5544-9488-400c-8792-046d83bca110';
const ENVIRONMENT_ID = '08df5544-9471-4788-8a95-2c9b8fb1b29d';
const PRODUCT_ID = '08df5544-9469-4eb0-8788-ed9c1e3a1d06';

const ctx = (key = KEY) =>
	({
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as ConfigCatContext;

afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

function sent(fetch: jest.SpyInstance, call = 0) {
	const [url, init] = fetch.mock.calls[call] ?? [];
	return {
		url,
		method: init?.method,
		headers: new Headers(init?.headers),
		body: init?.body === undefined ? undefined : JSON.parse(String(init.body)),
	};
}

it('lists the flags of a config with the Basic credential', async () => {
	const settings = SETTINGS;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(settings));
	await expect(
		createConfigCatOperation('settings.list')(ctx(), { configId: CONFIG_ID }),
	).resolves.toEqual(settings);
	const call = sent(fetch);
	expect(call.url).toBe(
		'https://api.configcat.com/v1/configs/08df5544-9488-400c-8792-046d83bca110/settings',
	);
	expect(call.method).toBe('GET');
	expect(call.headers.get('authorization')).toBe(BASIC);
});

it('creates a tag with the documented body', async () => {
	const tag = {
		product: SETTINGS_PRODUCT,
		tagId: 61542,
		name: 'corsair-plugin-test',
		color: 'panther',
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(tag));
	await expect(
		createConfigCatOperation('tags.create')(ctx(), {
			productId: PRODUCT_ID,
			name: 'corsair-plugin-test',
			color: 'panther',
		}),
	).resolves.toEqual(tag);
	const call = sent(fetch);
	expect(call.url).toBe(
		'https://api.configcat.com/v1/products/08df5544-9469-4eb0-8788-ed9c1e3a1d06/tags',
	);
	expect(call.method).toBe('POST');
	expect(call.headers.get('content-type')).toBe('application/json');
	expect(call.body).toEqual({ name: 'corsair-plugin-test', color: 'panther' });
});

it('sends a v2 flag change as a bare JSON Patch array with the reason in the query', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(FORMULA));
	await expect(
		createConfigCatOperation('settingFormulas.update')(ctx(), {
			environmentId: ENVIRONMENT_ID,
			settingId: 1019673,
			reason: 'Turn on for the test environment',
			operations: [
				{ op: 'replace', path: '/defaultValue/boolValue', value: true },
			],
		}),
	).resolves.toEqual(FORMULA);
	const call = sent(fetch);
	expect(call.url).toBe(
		'https://api.configcat.com/v2/environments/08df5544-9471-4788-8a95-2c9b8fb1b29d/settings/1019673/value?reason=Turn%20on%20for%20the%20test%20environment',
	);
	expect(call.method).toBe('PATCH');
	expect(call.body).toEqual([
		{ op: 'replace', path: '/defaultValue/boolValue', value: true },
	]);
});

it('deletes a flag and reports success on the empty 204 answer', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		createConfigCatOperation('settings.delete')(ctx(), { settingId: 1019673 }),
	).resolves.toEqual({ success: true });
	const call = sent(fetch);
	expect(call.url).toBe('https://api.configcat.com/v1/settings/1019673');
	expect(call.method).toBe('DELETE');
	expect(call.body).toBeUndefined();
});

it('pages the product audit log with pageNumber and pageSize', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(AUDIT_PAGE));
	await expect(
		createConfigCatOperation('auditLogs.list')(ctx(), {
			productId: PRODUCT_ID,
			auditLogType: 'settingValueChanged',
			pageNumber: 2,
			pageSize: 5,
		}),
	).resolves.toEqual(AUDIT_PAGE);
	expect(sent(fetch).url).toBe(
		'https://api.configcat.com/v2/products/08df5544-9469-4eb0-8788-ed9c1e3a1d06/auditlogs?auditLogType=settingValueChanged&pageNumber=2&pageSize=5',
	);
});

it('keeps the validation message from a 400 (live body) and none of the credential', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json(
				{ settingId: ['The feature flag or setting has no variations.'] },
				{ status: 400 },
			),
		);
	const outcome = await createConfigCatOperation(
		'settings.predefinedVariations.get',
	)(ctx(), { settingId: 1019673 }).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({ status: 400 });
	expect((outcome as Error).message).toBe(
		'ConfigCat 400: settingId: The feature flag or setting has no variations.',
	);
	for (const secret of [
		KEY,
		'fixture-password',
		'Zml4dHVyZS11c2VyOmZpeHR1cmUtcGFzc3dvcmQ=',
	])
		expect((outcome as Error).message).not.toContain(secret);
});

it('masks what the call sent in a reason phrase when the body has no message', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		new Response('', {
			status: 499,
			statusText: 'Rejected tag checkout-redesign-q4',
		}),
	);
	const outcome = await createConfigCatOperation('tags.create')(ctx(), {
		productId: PRODUCT_ID,
		name: 'checkout-redesign-q4',
	}).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(ApiError);
	expect((outcome as Error).message).toBe(
		'ConfigCat 499: Rejected tag [REDACTED]',
	);
	expect(JSON.stringify(outcome)).not.toContain('checkout-redesign-q4');
});

it('waits out a 429 with Retry-After before reading again', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('Too many requests', {
				status: 429,
				headers: {
					'retry-after': '0',
					'x-rate-limit-remaining': '0',
					'x-rate-limit-reset': '2026-12-08T16:20:46.1417273Z',
				},
			}),
		)
		.mockResolvedValueOnce(Response.json(SETTINGS));
	jest.useFakeTimers();
	const read = createConfigCatOperation('settings.list')(ctx(), {
		configId: CONFIG_ID,
	});
	await jest.runAllTimersAsync();
	await expect(read).resolves.toEqual(SETTINGS);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('maps an exhausted 429 to the rate-limit handler', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response('Too many requests', {
				status: 429,
				headers: { 'retry-after': '0' },
			}),
	);
	jest.useFakeTimers();
	const read = createConfigCatOperation('settings.list')(ctx(), {
		configId: CONFIG_ID,
	}).catch((error: unknown) => error);
	await jest.runAllTimersAsync();
	const outcome = await read;
	// The first call and core's three retries.
	expect(fetch).toHaveBeenCalledTimes(4);
	expect(outcome).toMatchObject({ status: 429 });
	expect(errorHandlers.RATE_LIMIT_ERROR.match(outcome as Error)).toBe(true);
});

it('refuses a key that is not user name and password joined with a colon', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		createConfigCatOperation('me.get')(
			ctx('fixture-user-without-password'),
			{},
		),
	).rejects.toBeInstanceOf(AuthMissingError);
	expect(fetch).not.toHaveBeenCalled();
});

describe("a named tenant's credentials", () => {
	const FACTORY_KEY = 'factory-user:factory-password';
	const ACME_KEY = 'acme-user:acme-password';
	const FACTORY_SIGNING_KEY = 'configcat_whsk_ZmFjdG9yeS1zaWduaW5nLWtleQ==';
	const acmeKeys = {
		get_api_key: async () => ACME_KEY,
		get_webhook_signature: async () => undefined,
	};

	it('uses the stored api_key over the factory key, and never the factory signing key', async () => {
		// The keyBuilder as core calls it (the factory's public type hides its context).
		const keyBuilder = configcat({
			key: FACTORY_KEY,
			webhookSecret: FACTORY_SIGNING_KEY,
		}).keyBuilder as unknown as (
			ctx: ConfigCatKeyBuilderContext,
			source: 'endpoint' | 'webhook',
		) => Promise<string>;
		const acme = {
			tenantId: 'acme',
			keys: acmeKeys,
		} as unknown as ConfigCatKeyBuilderContext;
		await expect(keyBuilder(acme, 'endpoint')).resolves.toBe(ACME_KEY);
		await expect(keyBuilder(acme, 'webhook')).resolves.toBe('');
		// The factory options still serve the default tenant.
		const owner = {
			tenantId: 'default',
			keys: acmeKeys,
		} as unknown as ConfigCatKeyBuilderContext;
		await expect(keyBuilder(owner, 'endpoint')).resolves.toBe(FACTORY_KEY);
		await expect(keyBuilder(owner, 'webhook')).resolves.toBe(
			FACTORY_SIGNING_KEY,
		);
	});

	it("reads a webhook's signing keys with the tenant's stored api_key, not the factory key", async () => {
		clearConfigCatWebhookKeys();
		jest.useFakeTimers({ now: 1796741126 * 1000 + 2000 });
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input) => {
				const url = String(input);
				if (url.endsWith(`/v1/configs/${CONFIG_ID}`))
					return Response.json({
						configId: CONFIG_ID,
						product: { productId: PRODUCT_ID },
					});
				if (url.endsWith(`/v1/products/${PRODUCT_ID}/webhooks`))
					return Response.json([
						{
							webhookId: 1201,
							config: { configId: CONFIG_ID },
							environment: { environmentId: ENVIRONMENT_ID },
						},
					]);
				if (url.endsWith('/v1/webhooks/1201/keys'))
					return Response.json({ key1: SIGNING_KEY, key2: null });
				return new Response('Resource not found', { status: 404 });
			});
		const acme = {
			key: '',
			options: { key: FACTORY_KEY },
			tenantId: 'acme',
			keys: acmeKeys,
			$getAccountId: async () => 'acme-account',
		} as unknown as ConfigCatContext;
		await expect(
			configcatWebhooks.configs.changed.handler(acme, {
				headers: DELIVERY_HEADERS,
				payload: JSON.parse(DELIVERY_BODY),
				rawBody: DELIVERY_BODY,
			}),
		).resolves.toMatchObject({ success: true });
		expect(fetch).toHaveBeenCalledTimes(3);
		const acmeBasic = `Basic ${Buffer.from(ACME_KEY).toString('base64')}`;
		for (const call of fetch.mock.calls.keys()) {
			expect(sent(fetch, call).headers.get('authorization')).toBe(acmeBasic);
		}
	});
});

describe('webhook signatures', () => {
	it('verifies the worked example from the ConfigCat docs', () => {
		jest.useFakeTimers({ now: 1669629035 * 1000 });
		const request = {
			headers: {
				'X-ConfigCat-Webhook-ID': 'b616ca659d154a5fb907dd8475792eeb',
				'X-ConfigCat-Webhook-Timestamp': '1669629035',
				'X-ConfigCat-Webhook-Signature-V1':
					'Ks3cYsu9Lslfo+hVxNC3oQWnsF9e5d73TI5t94D9DRA=',
			},
			payload: 'examplebody',
			rawBody: 'examplebody',
		};
		const key = 'configcat_whsk_VN3juirnVh5pNvCKd81RYRYchxUX4j3NykbZG2fAy88=';
		expect(verifyConfigCatSignature(request, key)).toBe(true);
		expect(
			verifyConfigCatSignature({ ...request, rawBody: 'examplebody2' }, key),
		).toBe(false);
		// One signature per signing key, comma-separated: either one passes.
		const both = {
			...request,
			headers: {
				...request.headers,
				'X-ConfigCat-Webhook-Signature-V1':
					'c2Vjb25kLWtleS1zaWduYXR1cmUtbm90LWEtbWF0Y2g=,Ks3cYsu9Lslfo+hVxNC3oQWnsF9e5d73TI5t94D9DRA=',
			},
		};
		expect(verifyConfigCatSignature(both, key)).toBe(true);
	});

	it('rejects the docs example once it is more than an hour old', () => {
		jest.useFakeTimers({ now: (1669629035 + 3601) * 1000 });
		expect(
			verifyConfigCatSignature(
				{
					headers: {
						'x-configcat-webhook-id': 'b616ca659d154a5fb907dd8475792eeb',
						'x-configcat-webhook-timestamp': '1669629035',
						'x-configcat-webhook-signature-v1':
							'Ks3cYsu9Lslfo+hVxNC3oQWnsF9e5d73TI5t94D9DRA=',
					},
					payload: 'examplebody',
					rawBody: 'examplebody',
				},
				'configcat_whsk_VN3juirnVh5pNvCKd81RYRYchxUX4j3NykbZG2fAy88=',
			),
		).toBe(false);
	});

	it('routes a signed live delivery to configs.changed with the stored signing key', async () => {
		jest.useFakeTimers({ now: 1796741126 * 1000 + 2000 });
		const corsair = createCorsair({
			plugins: [configcat({ webhookSecret: SIGNING_KEY })],
		});
		await expect(
			processWebhook(corsair, DELIVERY_HEADERS, DELIVERY_BODY),
		).resolves.toMatchObject({
			plugin: 'configcat',
			action: 'configs.changed',
			response: { success: true },
		});
		await expect(
			corsair.configcat.webhooks.configs.changed.handler({
				headers: DELIVERY_HEADERS,
				payload: JSON.parse(DELIVERY_BODY),
				rawBody: DELIVERY_BODY,
			}),
		).resolves.toEqual({
			success: true,
			data: {
				configId: '08df5544-9488-400c-8792-046d83bca110',
				configName: 'Main Config',
				environmentId: '08df5544-9471-4788-8a95-2c9b8fb1b29d',
				environmentName: 'Test Environment',
				url: 'https://app.configcat.com/v2/08df5544-9453-4733-8d50-d798b6034a1a/08df5544-9469-4eb0-8788-ed9c1e3a1d06/08df5544-9488-400c-8792-046d83bca110/08df5544-9471-4788-8a95-2c9b8fb1b29d',
				changeNotes: 'corsair-plugin-test webhook check',
				changedBy: 'Corsair Tests (corsair-tests@acme-corp.test)',
				changeDetails: [
					{
						settingKey: 'corsairPluginTest',
						event: 'changed',
						details: 'corsairPluginTest: false ➔ true',
					},
				],
			},
		});
	});

	it('answers 401 when the signature was made with another key', async () => {
		jest.useFakeTimers({ now: 1796741126 * 1000 + 2000 });
		const corsair = createCorsair({
			plugins: [configcat({ webhookSecret: 'configcat_whsk_another-key' })],
		});
		const result = await processWebhook(
			corsair,
			DELIVERY_HEADERS,
			DELIVERY_BODY,
		);
		expect(result).toMatchObject({
			plugin: 'configcat',
			response: { success: false, statusCode: 401 },
		});
	});

	it('caps the API lookups a flood of made-up config ids can start, then answers 429 without calling', async () => {
		clearConfigCatWebhookKeys();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(
				async () => new Response('Resource not found', { status: 404 }),
			);
		const corsair = createCorsair({ plugins: [configcat({ key: KEY })] });
		const timestamp = String(Math.floor(Date.now() / 1000));
		const forged = (n: number) => {
			const configId = `08df5544-9488-400c-8792-${String(n).padStart(12, '0')}`;
			const body = JSON.stringify({
				configId,
				configName: 'Main Config',
				environmentId: ENVIRONMENT_ID,
				environmentName: 'Test Environment',
				changeNotes: '',
				changedBy: 'nobody',
				changeDetails: [],
			});
			const id = `9b3d4e5f6a7b8c9d0e1f2a3b4c5d${String(n).padStart(4, '0')}`;
			const signature = createHmac(
				'sha256',
				'configcat_whsk_bm90LWEtcmVhbC1rZXk=',
			)
				.update(id + timestamp + body)
				.digest('base64');
			return processWebhook(
				corsair,
				{
					'content-type': 'application/json',
					'x-configcat-webhook-id': id,
					'x-configcat-webhook-timestamp': timestamp,
					'x-configcat-webhook-signature-v1': signature,
				},
				body,
			);
		};
		const statuses: unknown[] = [];
		for (let n = 0; n < 25; n++) {
			const result = await forged(n);
			statuses.push(
				(result as { response?: { statusCode?: number } }).response?.statusCode,
			);
		}
		// 20 lookups (one config read each, 404), then refused with no call.
		expect(fetch).toHaveBeenCalledTimes(20);
		expect(statuses.slice(0, 20)).toEqual(Array(20).fill(401));
		expect(statuses.slice(20)).toEqual(Array(5).fill(429));
	});

	it('drops the oldest cached entry past the cap instead of clearing the cache', () => {
		const map = new Map<string, number>();
		for (let n = 0; n < 5; n++) setNewest(map, `k${n}`, n, 3);
		expect([...map.keys()]).toEqual(['k2', 'k3', 'k4']);
		setNewest(map, 'k2', 2, 3);
		setNewest(map, 'k5', 5, 3);
		expect([...map.keys()]).toEqual(['k4', 'k2', 'k5']);
	});

	it('verifies two webhooks with different signing keys, read per config with the API key', async () => {
		clearConfigCatWebhookKeys();
		const OTHER_CONFIG_ID = '08df5544-9488-400c-8792-046d83bca2b7';
		const OTHER_ENVIRONMENT_ID = '08df5544-9471-4788-8a95-2c9b8fb1c3d8';
		const UNKNOWN_CONFIG_ID = '08df5544-9488-400c-8792-046d83bcf0e1';
		const KEY_A = 'configcat_whsk_bWFpbi1jb25maWctdGVzdC1lbnZpcm9ubWVudA==';
		const KEY_B = 'configcat_whsk_bW9iaWxlLWNvbmZpZy1wcm9kdWN0aW9u';
		const hook = (
			webhookId: number,
			configId: string,
			environmentId: string,
		) => ({
			webhookId,
			url: 'https://hub.corsair.dev/webhooks/configcat',
			httpMethod: 'post',
			content: CONFIGCAT_WEBHOOK_CONTENT,
			webHookHeaders: [],
			config: { configId, name: 'Main Config' },
			environment: { environmentId, name: 'Test Environment' },
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input) => {
				const url = String(input);
				const config = /\/v1\/configs\/([^/]+)$/.exec(url)?.[1];
				if (config === CONFIG_ID || config === OTHER_CONFIG_ID) {
					return Response.json({
						configId: config,
						name: 'Main Config',
						product: { productId: PRODUCT_ID, name: 'Checkout' },
					});
				}
				if (url.endsWith(`/v1/products/${PRODUCT_ID}/webhooks`)) {
					return Response.json([
						hook(1201, CONFIG_ID, ENVIRONMENT_ID),
						hook(1202, OTHER_CONFIG_ID, OTHER_ENVIRONMENT_ID),
					]);
				}
				if (url.endsWith('/v1/webhooks/1201/keys'))
					return Response.json({ key1: KEY_A, key2: null });
				if (url.endsWith('/v1/webhooks/1202/keys'))
					return Response.json({ key1: KEY_B, key2: null });
				return new Response('Resource not found', { status: 404 });
			});
		const corsair = createCorsair({ plugins: [configcat({ key: KEY })] });
		const timestamp = String(Math.floor(Date.now() / 1000));
		const delivery = (
			id: string,
			configId: string,
			environmentId: string,
			signingKey: string,
		) => {
			const body = JSON.stringify({
				configId,
				configName: 'Main Config',
				environmentId,
				environmentName: 'Test Environment',
				changeNotes: 'Turn on the checkout redesign',
				changedBy: 'Jordan Lee (jordan.lee@acme-corp.test)',
				changeDetails: [
					{
						settingKey: 'checkoutRedesign',
						event: 'changed',
						details: 'checkoutRedesign: false ➔ true',
					},
				],
			});
			const signature = createHmac('sha256', signingKey)
				.update(id + timestamp + body)
				.digest('base64');
			return {
				body,
				headers: {
					'content-type': 'application/json',
					'x-configcat-webhook-id': id,
					'x-configcat-webhook-timestamp': timestamp,
					'x-configcat-webhook-signature-v1': signature,
				},
			};
		};
		const send = (d: ReturnType<typeof delivery>) =>
			processWebhook(corsair, d.headers, d.body);

		const first = delivery(
			'5d9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b',
			CONFIG_ID,
			ENVIRONMENT_ID,
			KEY_A,
		);
		const second = delivery(
			'6e0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c',
			OTHER_CONFIG_ID,
			OTHER_ENVIRONMENT_ID,
			KEY_B,
		);
		// Signed with the second webhook's key but naming the first config.
		const crossed = delivery(
			'7f1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d',
			CONFIG_ID,
			ENVIRONMENT_ID,
			KEY_B,
		);
		// A config this account can't read (404).
		const stranger = delivery(
			'8a2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e',
			UNKNOWN_CONFIG_ID,
			ENVIRONMENT_ID,
			KEY_A,
		);

		await expect(send(first)).resolves.toMatchObject({
			action: 'configs.changed',
			response: { success: true },
		});
		await expect(send(second)).resolves.toMatchObject({
			action: 'configs.changed',
			response: { success: true },
		});
		await expect(send(crossed)).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(send(stranger)).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
			`https://api.configcat.com/v1/configs/${CONFIG_ID}`,
			`https://api.configcat.com/v1/products/${PRODUCT_ID}/webhooks`,
			'https://api.configcat.com/v1/webhooks/1201/keys',
			`https://api.configcat.com/v1/configs/${OTHER_CONFIG_ID}`,
			`https://api.configcat.com/v1/products/${PRODUCT_ID}/webhooks`,
			'https://api.configcat.com/v1/webhooks/1202/keys',
			`https://api.configcat.com/v1/configs/${UNKNOWN_CONFIG_ID}`,
		]);
		for (const call of fetch.mock.calls.keys()) {
			expect(sent(fetch, call).headers.get('authorization')).toBe(BASIC);
		}
	});

	it('reads webhooks past the first ten in later lookups, and skips one deleted after the list was read', async () => {
		clearConfigCatWebhookKeys();
		const ids = Array.from({ length: 12 }, (_, index) => 1301 + index);
		const keyOf = (webhookId: number) =>
			`configcat_whsk_${Buffer.from(`checkout-hook-${webhookId}`).toString('base64')}`;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input) => {
				const url = String(input);
				if (url.endsWith(`/v1/configs/${CONFIG_ID}`)) {
					return Response.json({
						configId: CONFIG_ID,
						name: 'Main Config',
						product: { productId: PRODUCT_ID, name: 'Checkout' },
					});
				}
				if (url.endsWith(`/v1/products/${PRODUCT_ID}/webhooks`)) {
					return Response.json(
						ids.map((webhookId) => ({
							webhookId,
							url: `https://hooks.acme-corp.test/configcat/${webhookId}`,
							httpMethod: 'post',
							content: CONFIGCAT_WEBHOOK_CONTENT,
							webHookHeaders: [],
							config: { configId: CONFIG_ID, name: 'Main Config' },
							environment: {
								environmentId: ENVIRONMENT_ID,
								name: 'Test Environment',
							},
						})),
					);
				}
				const webhookId = Number(/\/v1\/webhooks\/(\d+)\/keys$/.exec(url)?.[1]);
				// 1302 was deleted after the list was read.
				if (webhookId && webhookId !== 1302)
					return Response.json({ key1: keyOf(webhookId), key2: null });
				return new Response('Resource not found', { status: 404 });
			});
		const corsair = createCorsair({ plugins: [configcat({ key: KEY })] });
		const timestamp = String(Math.floor(Date.now() / 1000));
		const send = (id: string, signingKey: string) => {
			const body = JSON.stringify({
				configId: CONFIG_ID,
				configName: 'Main Config',
				environmentId: ENVIRONMENT_ID,
				environmentName: 'Test Environment',
				changeNotes: 'Turn on the checkout redesign',
				changedBy: 'Jordan Lee',
				changeDetails: [],
			});
			const signature = createHmac('sha256', signingKey)
				.update(id + timestamp + body)
				.digest('base64');
			return processWebhook(
				corsair,
				{
					'content-type': 'application/json',
					'x-configcat-webhook-id': id,
					'x-configcat-webhook-timestamp': timestamp,
					'x-configcat-webhook-signature-v1': signature,
				},
				body,
			);
		};
		const keysUrl = (webhookId: number) =>
			`https://api.configcat.com/v1/webhooks/${webhookId}/keys`;
		const lookup = [
			`https://api.configcat.com/v1/configs/${CONFIG_ID}`,
			`https://api.configcat.com/v1/products/${PRODUCT_ID}/webhooks`,
		];

		// The webhook after the deleted one still verifies.
		await expect(
			send('9b3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f', keyOf(1303)),
		).resolves.toMatchObject({
			action: 'configs.changed',
			response: { success: true },
		});
		// The twelfth is past the first lookup's ten: the next lookup reads it.
		await expect(
			send('0c4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a', keyOf(1312)),
		).resolves.toMatchObject({
			action: 'configs.changed',
			response: { success: true },
		});
		expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
			...lookup,
			...ids.slice(0, 10).map(keysUrl),
			...lookup,
			keysUrl(1311),
			keysUrl(1312),
		]);
	});

	it('drops keys older than five minutes before reading the next batch: a deleted webhook stops verifying', async () => {
		clearConfigCatWebhookKeys();
		jest.useFakeTimers({ now: 1796741126 * 1000 + 2000 });
		const ids = Array.from({ length: 12 }, (_, index) => 1401 + index);
		const deleted = new Set<number>();
		const keyOf = (webhookId: number) =>
			`configcat_whsk_${Buffer.from(`checkout-hook-${webhookId}`).toString('base64')}`;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input) => {
				const url = String(input);
				if (url.endsWith(`/v1/configs/${CONFIG_ID}`)) {
					return Response.json({
						configId: CONFIG_ID,
						name: 'Main Config',
						product: { productId: PRODUCT_ID, name: 'Checkout' },
					});
				}
				if (url.endsWith(`/v1/products/${PRODUCT_ID}/webhooks`)) {
					return Response.json(
						ids
							.filter((webhookId) => !deleted.has(webhookId))
							.map((webhookId) => ({
								webhookId,
								url: `https://hooks.acme-corp.test/configcat/${webhookId}`,
								httpMethod: 'post',
								content: CONFIGCAT_WEBHOOK_CONTENT,
								webHookHeaders: [],
								config: { configId: CONFIG_ID, name: 'Main Config' },
								environment: {
									environmentId: ENVIRONMENT_ID,
									name: 'Test Environment',
								},
							})),
					);
				}
				const webhookId = Number(/\/v1\/webhooks\/(\d+)\/keys$/.exec(url)?.[1]);
				if (webhookId && !deleted.has(webhookId))
					return Response.json({ key1: keyOf(webhookId), key2: null });
				return new Response('Resource not found', { status: 404 });
			});
		const corsair = createCorsair({ plugins: [configcat({ key: KEY })] });
		const send = (id: string, signingKey: string) => {
			const timestamp = String(Math.floor(Date.now() / 1000));
			const body = JSON.stringify({
				configId: CONFIG_ID,
				configName: 'Main Config',
				environmentId: ENVIRONMENT_ID,
				environmentName: 'Test Environment',
				changeNotes: 'Turn on the checkout redesign',
				changedBy: 'Jordan Lee',
				changeDetails: [],
			});
			const signature = createHmac('sha256', signingKey)
				.update(id + timestamp + body)
				.digest('base64');
			return processWebhook(
				corsair,
				{
					'content-type': 'application/json',
					'x-configcat-webhook-id': id,
					'x-configcat-webhook-timestamp': timestamp,
					'x-configcat-webhook-signature-v1': signature,
				},
				body,
			);
		};

		// The first lookup reads webhooks 1401-1410; 1411 and 1412 are left for later.
		await expect(
			send('1d5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b', keyOf(1401)),
		).resolves.toMatchObject({ response: { success: true } });
		// 1401 is deleted, and the keys read for it are past five minutes old.
		deleted.add(1401);
		jest.setSystemTime(Date.now() + 6 * 60_000);
		await expect(
			send('2e6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c', keyOf(1401)),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		// The webhooks past the first ten are still found.
		fetch.mockClear();
		await expect(
			send('3f7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d', keyOf(1412)),
		).resolves.toMatchObject({ response: { success: true } });
	});

	it('never reuses signing keys read with other credentials, and refuses on revoked ones', async () => {
		clearConfigCatWebhookKeys();
		jest.useFakeTimers({ now: 1796741126 * 1000 + 2000 });
		const OWNER_BASIC = `Basic ${Buffer.from(KEY).toString('base64')}`;
		const REVOKED_BASIC = `Basic ${Buffer.from('revoked-user:revoked-password').toString('base64')}`;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (input, init) => {
				// Only the owner's credentials can read this config; ConfigCat
				// refuses revoked credentials with 401.
				const authorization = new Headers(init?.headers).get('authorization');
				if (authorization === REVOKED_BASIC)
					return new Response('Unauthorized', { status: 401 });
				if (authorization !== OWNER_BASIC)
					return new Response('Resource not found', { status: 404 });
				const url = String(input);
				if (url.endsWith(`/v1/configs/${CONFIG_ID}`))
					return Response.json({
						configId: CONFIG_ID,
						product: { productId: PRODUCT_ID },
					});
				if (url.endsWith(`/v1/products/${PRODUCT_ID}/webhooks`))
					return Response.json([
						{
							webhookId: 1201,
							config: { configId: CONFIG_ID },
							environment: { environmentId: ENVIRONMENT_ID },
						},
					]);
				if (url.endsWith('/v1/webhooks/1201/keys'))
					return Response.json({ key1: SIGNING_KEY, key2: null });
				return new Response('Resource not found', { status: 404 });
			});
		const owner = createCorsair({ plugins: [configcat({ key: KEY })] });
		const other = createCorsair({
			plugins: [configcat({ key: 'other-user:other-password' })],
		});
		await expect(
			processWebhook(owner, DELIVERY_HEADERS, DELIVERY_BODY),
		).resolves.toMatchObject({ response: { success: true } });
		// Same process, same tenant id, other account: it reads with its own key (404).
		await expect(
			processWebhook(other, DELIVERY_HEADERS, DELIVERY_BODY),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		// Revoked credentials: refused, not a 500 that ConfigCat retries five times.
		const revoked = createCorsair({
			plugins: [configcat({ key: 'revoked-user:revoked-password' })],
		});
		await expect(
			processWebhook(revoked, DELIVERY_HEADERS, DELIVERY_BODY),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(fetch).toHaveBeenCalledTimes(5);
		expect(sent(fetch, 3).headers.get('authorization')).toBe(
			`Basic ${Buffer.from('other-user:other-password').toString('base64')}`,
		);
		expect(sent(fetch, 4).headers.get('authorization')).toBe(REVOKED_BASIC);
	});

	it('fails the delivery (so ConfigCat retries it) when the key lookup gets a 503', async () => {
		clearConfigCatWebhookKeys();
		jest.useFakeTimers({ now: 1796741126 * 1000 + 2000 });
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response('Service Unavailable', { status: 503 }));
		// Core logs the handler error; keep the test output clean.
		const logged = jest.spyOn(console, 'error').mockImplementation(() => {});
		const corsair = createCorsair({ plugins: [configcat({ key: KEY })] });
		const pending = processWebhook(corsair, DELIVERY_HEADERS, DELIVERY_BODY);
		await jest.runAllTimersAsync();
		const result = await pending;
		expect(result.response).toMatchObject({ success: false, statusCode: 500 });
		expect(logged).toHaveBeenCalled();
	});

	it('signs exactly the id, timestamp and raw body (the body template in CONFIGCAT_WEBHOOK_CONTENT)', () => {
		const expected = createHmac('sha256', SIGNING_KEY)
			.update(`4c1f0d2e9b8a47f6a5e3d2c1b0a99887${'1796741126'}${DELIVERY_BODY}`)
			.digest('base64');
		expect(expected).toBe(DELIVERY_HEADERS['x-configcat-webhook-signature-v1']);
		expect(
			JSON.parse(CONFIGCAT_WEBHOOK_CONTENT.replace('##ChangeDetails##', '[]')),
		).toEqual({
			configId: '##ConfigId##',
			configName: '##ConfigName##',
			environmentId: '##EnvironmentId##',
			environmentName: '##EnvironmentName##',
			url: '##URL##',
			changeNotes: '##ChangeNotes##',
			changedBy: '##ChangedBy##',
			changeDetails: [],
		});
	});
});

const SIGNING_KEY =
	'configcat_whsk_c29ydC1vZi1hLWtleS1mb3ItY29yc2Fpci10ZXN0cw==';
// The live delivery of 12-08 (body from CONFIGCAT_WEBHOOK_CONTENT), re-signed with SIGNING_KEY.
const DELIVERY_BODY =
	'{"configId":"08df5544-9488-400c-8792-046d83bca110","configName":"Main Config","environmentId":"08df5544-9471-4788-8a95-2c9b8fb1b29d","environmentName":"Test Environment","url":"https://app.configcat.com/v2/08df5544-9453-4733-8d50-d798b6034a1a/08df5544-9469-4eb0-8788-ed9c1e3a1d06/08df5544-9488-400c-8792-046d83bca110/08df5544-9471-4788-8a95-2c9b8fb1b29d","changeNotes":"corsair-plugin-test webhook check","changedBy":"Corsair Tests (corsair-tests@acme-corp.test)","changeDetails":[{"settingKey":"corsairPluginTest","event":"changed","details":"corsairPluginTest: false ➔ true"}]}';
const DELIVERY_HEADERS = {
	'content-type': 'application/json',
	'x-configcat-webhook-id': '4c1f0d2e9b8a47f6a5e3d2c1b0a99887',
	'x-configcat-webhook-timestamp': '1796741126',
	'x-configcat-webhook-signature-v1':
		'YIzyvMcuP4Jw4SOysrNqZ78rh4s8oWx2DEiznDxt5eI=',
};

const SETTINGS = [
	{
		settingId: 1019673,
		key: 'isMyFirstFeatureEnabled',
		name: 'My First Feature Flag',
		hint: 'This is your first feature flag. Automatically created to help you get started and to play around with.',
		order: 0,
		settingType: 'boolean',
		isJson: false,
		configId: '08df5544-9488-400c-8792-046d83bca110',
		configName: 'Main Config',
		createdAt: '2026-12-08T16:01:54.921704Z',
		tags: [],
		predefinedVariations: [],
	},
];
const SETTINGS_PRODUCT = {
	organization: {
		organizationId: '08df5544-9453-4733-8d50-d798b6034a1a',
		name: 'Inkboxmail',
	},
	productId: '08df5544-9469-4eb0-8788-ed9c1e3a1d06',
	name: "Inkboxmail's Product",
	description: null,
	order: 0,
	reasonRequired: false,
	approveRequired: false,
};
const FORMULA = {
	config: {
		product: {
			organization: {
				organizationId: '08df5544-9453-4733-8d50-d798b6034a1a',
				name: 'Inkboxmail',
			},
			productId: '08df5544-9469-4eb0-8788-ed9c1e3a1d06',
			name: "Inkboxmail's Product",
			description: null,
			order: 0,
			reasonRequired: false,
			approveRequired: false,
		},
		configId: '08df5544-9488-400c-8792-046d83bca110',
		name: 'Main Config',
		description: null,
		order: 0,
		migratedConfigId: null,
		evaluationVersion: 'v2',
	},
	environment: {
		product: {
			organization: {
				organizationId: '08df5544-9453-4733-8d50-d798b6034a1a',
				name: 'Inkboxmail',
			},
			productId: '08df5544-9469-4eb0-8788-ed9c1e3a1d06',
			name: "Inkboxmail's Product",
			description: null,
			order: 0,
			reasonRequired: false,
			approveRequired: false,
		},
		environmentId: '08df5544-9471-4788-8a95-2c9b8fb1b29d',
		name: 'Test Environment',
		color: null,
		description: null,
		order: 0,
		reasonRequired: false,
		approveRequired: false,
	},
	readOnly: false,
	featureFlagLimitations: {
		maxPercentageOptionCount: 4,
		maxTargetingRuleCount: 4,
		maxComparisonValueLength: 65535,
		maxComparisonValueListLength: 100,
		maxComparisonValueListItemLength: 255,
		maxStringFlagValueLength: 100000,
		maxConditionPerTargetingRuleCount: 100,
	},
	approveRequired: false,
	canBypassApproval: true,
	reasonRequired: false,
	lastVersionId: '08df5544-949d-496a-82f0-40c9794e0761',
	defaultValue: {
		boolValue: true,
		stringValue: null,
		intValue: null,
		doubleValue: null,
		predefinedVariationId: null,
	},
	targetingRules: [],
	setting: {
		settingId: 1019673,
		key: 'isMyFirstFeatureEnabled',
		name: 'My First Feature Flag',
		hint: 'This is your first feature flag. Automatically created to help you get started and to play around with.',
		settingType: 'boolean',
		isJson: false,
		order: 0,
		createdAt: '2026-12-08T16:01:54.921704Z',
		creatorEmail: 'corsair-tests@acme-corp.test',
		creatorFullName: 'Corsair Tests',
		predefinedVariations: [],
		isWatching: true,
	},
	updatedAt: '2026-12-08T16:01:54.939097Z',
	percentageEvaluationAttribute: null,
	lastUpdaterUserEmail: 'corsair-tests@acme-corp.test',
	lastUpdaterUserFullName: 'Corsair Tests',
	integrationLinks: [],
	settingTags: [],
	settingIdsWherePrerequisite: [],
	changeRequestCount: 0,
};
const AUDIT_PAGE = {
	paging: {
		currentPage: 2,
		totalPages: 4,
		pageSize: 5,
		totalCount: 20,
		hasPrevious: true,
		hasNext: true,
	},
	data: [
		{
			auditLogId: 28241356,
			auditLogDateTime: '2026-12-08T16:18:31.378783Z',
			auditLogTypeEnum: 'settingValueChanged',
			truncated: false,
			modelVersion: 1,
			auditLogType: 'Changed the value of a feature flag',
			userEmail: 'corsair-tests@acme-corp.test',
			userName: 'Corsair Tests',
			where: 'Main Config [Production Environment]',
			why: null,
			actionTarget: 'corsairPluginTestCr',
			details: 'corsairPluginTestCr: false',
		},
	],
};
