import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { quicknodeEndpointMeta } from './endpoints/catalog';
import { getQuickNodeInputSchema } from './endpoints/openapi-schema';
import type { QuickNodeContext } from './index';
import { createQuickNodeOperation } from './index';

// Hand-written wire cases with literal URLs, bodies and answers from
// QuickNode's docs (https://www.quicknode.com/docs/admin-api, /docs/streams,
// /docs/webhooks, /docs/key-value-store, /docs/sql-explorer, /docs/ipfs),
// ids replaced.

const KEY = 'QN_fixture-not-a-real-key';
const BASE = 'https://api.quicknode.com';
const SECRET = 'whsec-4f8a1c9e2b7d3a6f0e5c8b1d4a7f2e9c';
const STREAM = 'f6ad6459-b5ad-4183-b370-1c1388e47e83';
const WALLET = '0xd8da6bf26964af9d7eed9e03e53415d37aa96045';

const ctx = (
	options: Record<string, unknown> = {},
	extra: Record<string, unknown> = {},
) =>
	({
		key: KEY,
		options,
		$getAccountId: async () => 'test-account',
		...extra,
	}) as unknown as QuickNodeContext;

const urlOf = (fetch: jest.SpyInstance, n = 0) =>
	String(fetch.mock.calls[n]?.[0]);
const initOf = (fetch: jest.SpyInstance, n = 0) =>
	fetch.mock.calls[n]?.[1] as RequestInit | undefined;
const headersOf = (fetch: jest.SpyInstance, n = 0) =>
	new Headers(initOf(fetch, n)?.headers);
const bodyOf = (fetch: jest.SpyInstance, n = 0) =>
	JSON.parse(String(initOf(fetch, n)?.body));

afterEach(() => {
	jest.restoreAllMocks();
});

describe('authentication', () => {
	it('sends the API key in x-api-key to api.quicknode.com', async () => {
		const account = {
			data: {
				id: 48151,
				name: 'Acme Corp',
				created_at: '2026-01-14T09:30:00Z',
				billing_version: '2',
				subscription: {
					plan_name: 'Build',
					status: 'active',
					interval: 'monthly',
				},
			},
			error: null,
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(account));
		const result = await createQuickNodeOperation('account.get')(ctx(), {});
		expect(result).toEqual(account);
		expect(urlOf(fetch)).toBe(`${BASE}/v0/account/info`);
		expect(headersOf(fetch).get('x-api-key')).toBe(KEY);
	});
});

describe('paging', () => {
	it('pages Key-Value Store values with limit and the cursor from the last answer', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				code: 200,
				msg: '',
				data: [{ key: 'threshold', value: '42' }],
				cursor: 'eyJrZXkiOiJ0aHJlc2hvbGQifQ',
			}),
		);
		await createQuickNodeOperation('kv.values.list')(ctx(), {
			limit: 1,
			cursor: 'eyJrZXkiOiJ0aHJlc2hvbGQifQ',
		});
		expect(urlOf(fetch)).toBe(
			`${BASE}/kv/rest/v1/values?limit=1&cursor=eyJrZXkiOiJ0aHJlc2hvbGQifQ`,
		);
	});

	it('pages Streams with limit and offset', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json({
				data: [],
				pageInfo: { limit: 20, offset: 40, total: 41 },
			}),
		);
		await createQuickNodeOperation('streams.list')(ctx(), {
			limit: 20,
			offset: 40,
		});
		expect(urlOf(fetch)).toBe(
			`${BASE}/streams/rest/v1/streams?limit=20&offset=40`,
		);
	});

	it('sends the summary range and grouping in the query of a POST read', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ data: { rows: [], next_cursor: null }, error: null }),
			);
		await createQuickNodeOperation('metrics.getErrorSummary')(ctx(), {
			last: '1h',
			kind: 'rpc',
			'group_by[]': ['method'],
		});
		expect(initOf(fetch)?.method).toBe('POST');
		const url = new URL(urlOf(fetch));
		expect(url.pathname).toBe('/v0/metrics/errors/summary');
		expect(url.searchParams.get('last')).toBe('1h');
		expect(url.searchParams.get('kind')).toBe('rpc');
		expect(url.searchParams.getAll('group_by[]')).toEqual(['method']);
	});
});

describe('errors', () => {
	it("keeps QuickNode's reason and drops the key and the values sent", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			Response.json(
				{
					data: null,
					error: `List watched-wallets not found for key ${KEY}`,
				},
				{ status: 404 },
			),
		);
		const error = await createQuickNodeOperation('kv.lists.get')(ctx(), {
			key: 'watched-wallets',
		}).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		const text = `${(error as ApiError).message} ${JSON.stringify((error as ApiError).body)}`;
		expect((error as ApiError).status).toBe(404);
		expect(text).toContain('not found');
		expect(text).not.toContain(KEY);
		expect(text).not.toContain('watched-wallets');
	});
});

describe('Streams and Webhooks writes send the stored webhook secret (X65)', () => {
	it("signs a stream's webhook destinations with the stored secret, leaving the caller's input alone", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ id: STREAM, status: 'active' }, { status: 201 }),
			);
		const destination = {
			url: 'https://hooks.acme-corp.test/quicknode',
			compression: 'none',
			max_retry: 3,
			retry_interval_sec: 1,
			post_timeout_sec: 10,
		};
		const archive = {
			destination: 's3',
			destination_attributes: {
				endpoint: 's3.amazonaws.com',
				bucket: 'acme-blocks',
			},
		};
		const input = {
			name: 'corsair-plugin-test',
			network: 'ethereum-mainnet',
			dataset: 'block',
			region: 'usa_east',
			dataset_batch_size: 1,
			elastic_batch_enabled: true,
			destination: 'webhook',
			destination_attributes: destination,
			status: 'paused',
			extra_destinations: [
				{
					destination: 'webhook',
					destination_attributes: { url: 'https://backup.acme-corp.test/qn' },
				},
				archive,
			],
		};
		await createQuickNodeOperation('streams.create')(
			ctx(
				{},
				{
					keys: {
						get_webhook_signature: async () => `${SECRET} whsec-older-0000`,
					},
				},
			),
			input as never,
		);
		expect(urlOf(fetch)).toBe(`${BASE}/streams/rest/v1/streams`);
		const sent = bodyOf(fetch);
		expect(sent.destination_attributes).toEqual({
			...destination,
			security_token: SECRET,
		});
		expect(
			sent.extra_destinations[0].destination_attributes.security_token,
		).toBe(SECRET);
		// S3, Azure and Postgres destinations are not signed.
		expect(sent.extra_destinations[1]).toEqual(archive);
		expect(destination).not.toHaveProperty('security_token');
		expect(
			input.extra_destinations[0]?.destination_attributes,
		).not.toHaveProperty('security_token');
	});

	it('creates a stream that writes to S3 without a stored secret', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ id: STREAM }, { status: 201 }));
		await createQuickNodeOperation('streams.create')(ctx(), {
			name: 'corsair-plugin-test',
			network: 'ethereum-mainnet',
			dataset: 'block',
			region: 'usa_east',
			dataset_batch_size: 1,
			elastic_batch_enabled: true,
			destination: 's3',
			destination_attributes: {
				endpoint: 's3.amazonaws.com',
				bucket: 'acme-blocks',
			},
			status: 'paused',
		} as never);
		expect(bodyOf(fetch).destination_attributes).not.toHaveProperty(
			'security_token',
		);
	});

	it('refuses to create a template webhook before a secret is stored, without calling QuickNode', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const error = await createQuickNodeOperation('webhooks.createFromTemplate')(
			ctx(),
			{
				templateId: 'evmWalletFilter',
				name: 'corsair-plugin-test',
				network: 'ethereum-mainnet',
				destination_attributes: {
					url: 'https://hooks.acme-corp.test/quicknode',
					compression: 'none',
				},
				templateArgs: { wallets: [WALLET] },
			} as never,
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	});

	it("signs a named tenant's webhook with its stored secret, not the factory option", async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ id: STREAM, status: 'paused' }));
		await createQuickNodeOperation('webhooks.update')(
			ctx(
				// The factory options belong to the default tenant only.
				{ webhookSecret: 'whsec-default-tenant-0000000000000000' },
				{
					tenantId: 'acme',
					keys: { get_webhook_signature: async () => SECRET },
				},
			),
			{
				id: STREAM,
				destination_attributes: { url: 'https://hooks.acme-corp.test/v2' },
			} as never,
		);
		expect(initOf(fetch)?.method).toBe('PATCH');
		expect(urlOf(fetch)).toBe(`${BASE}/webhooks/rest/v1/webhooks/${STREAM}`);
		expect(bodyOf(fetch).destination_attributes).toEqual({
			url: 'https://hooks.acme-corp.test/v2',
			security_token: SECRET,
		});
	});

	it('sends the stored secret over a security_token the caller passes', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ id: STREAM, status: 'paused' }));
		await createQuickNodeOperation('webhooks.update')(
			ctx({ webhookSecret: SECRET }),
			{
				id: STREAM,
				destination_attributes: {
					url: 'https://hooks.acme-corp.test/v2',
					security_token: 'from-the-agent',
				},
			} as never,
		);
		expect(bodyOf(fetch).destination_attributes.security_token).toBe(SECRET);
	});

	it('has no security_token input on webhook writes', () => {
		for (const id of [
			'webhooks.createFromTemplate',
			'webhooks.update',
			'webhooks.updateTemplate',
		] as const) {
			const shape = getQuickNodeInputSchema(id).toJSONSchema() as unknown as {
				properties: {
					destination_attributes: { properties: Record<string, unknown> };
				};
			};
			expect(
				Object.keys(shape.properties.destination_attributes.properties),
			).toEqual(['url', 'compression']);
		}
	});

	it.each([
		[
			'a partial stream update that names no destination or url',
			{
				id: STREAM,
				destination_attributes: {
					max_retry: 5,
					security_token: 'from-the-agent',
				},
			},
		],
		[
			'an S3 stream update',
			{
				id: STREAM,
				destination: 's3',
				destination_attributes: {
					bucket: 'acme-blocks',
					security_token: 'from-the-agent',
				},
			},
		],
		[
			'an S3 extra destination',
			{
				id: STREAM,
				extra_destinations: [
					{
						destination: 's3',
						destination_attributes: {
							bucket: 'acme-blocks',
							security_token: 'from-the-agent',
						},
					},
				],
			},
		],
	])(
		'refuses a caller security_token on %s, without calling QuickNode',
		async (_case, input) => {
			const fetch = jest.spyOn(globalThis, 'fetch');
			const error = await createQuickNodeOperation('streams.update')(
				ctx({ webhookSecret: SECRET }),
				input as never,
			).catch((caught: unknown) => caught);
			expect(error).toBeInstanceOf(Error);
			expect(String((error as Error).message)).toContain('security_token');
			expect(String((error as Error).message)).not.toContain('from-the-agent');
			expect(fetch).not.toHaveBeenCalled();
		},
	);

	it('sends a settings-only stream update as is, with no secret stored', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ id: STREAM, status: 'paused' }));
		await createQuickNodeOperation('streams.update')(ctx(), {
			id: STREAM,
			destination_attributes: { max_retry: 5 },
		} as never);
		expect(bodyOf(fetch)).toEqual({ destination_attributes: { max_retry: 5 } });
	});
});

describe('inputs and answers as QuickNode documents them', () => {
	it('sends null to remove a stream external_id', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ id: STREAM, status: 'paused' }));
		await createQuickNodeOperation('streams.update')(ctx(), {
			id: STREAM,
			external_id: null,
		});
		expect(initOf(fetch)?.method).toBe('PATCH');
		expect(bodyOf(fetch)).toEqual({ external_id: null });
	});

	it('takes tag_ids as one integer or an array of integers', () => {
		const schema = getQuickNodeInputSchema('endpoints.list');
		expect(schema.safeParse({ tag_ids: 42 }).success).toBe(true);
		expect(schema.safeParse({ tag_ids: [42, 7] }).success).toBe(true);
		expect(schema.safeParse({ tag_ids: [true] }).success).toBe(false);
		expect(schema.safeParse({ tag_ids: ['42'] }).success).toBe(false);
	});

	it('returns multichain URLs keyed by network', async () => {
		const answer = {
			data: {
				http_url: 'https://example.quiknode.pro/token/',
				wss_url: 'wss://example.quiknode.pro/token/',
				multichain_urls: {
					'avalanche-mainnet': {
						http_url:
							'https://example.avalanche-mainnet.quiknode.pro/token/ext/bc/C/rpc/',
						wss_url:
							'wss://example.avalanche-mainnet.quiknode.pro/token/ext/bc/C/ws',
					},
				},
			},
			error: null,
		};
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(answer));
		const result = await createQuickNodeOperation('endpoints.getUrls')(ctx(), {
			id: '7d3a9c1e-2b4f-4e8a-9c6d-1f5e3a7b9c2d',
		});
		const avalanche = result.data?.multichain_urls?.['avalanche-mainnet'];
		expect(avalanche?.http_url).toBe(
			answer.data.multichain_urls['avalanche-mainnet'].http_url,
		);
	});
});

describe('writes and deletes', () => {
	it('adds an item to a Key-Value Store list', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ code: 200, msg: '', data: null }));
		await createQuickNodeOperation('kv.lists.addItem')(ctx(), {
			key: 'watched-wallets',
			item: WALLET,
		});
		expect(initOf(fetch)?.method).toBe('POST');
		expect(urlOf(fetch)).toBe(`${BASE}/kv/rest/v1/lists/watched-wallets/items`);
		expect(bodyOf(fetch)).toEqual({ item: WALLET });
	});

	it('deletes a Key-Value Store value by key', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json({ code: 200, msg: '', data: null }));
		await createQuickNodeOperation('kv.values.delete')(ctx(), {
			key: 'threshold',
		});
		expect(initOf(fetch)?.method).toBe('DELETE');
		expect(urlOf(fetch)).toBe(`${BASE}/kv/rest/v1/values/threshold`);
	});

	it('activates a webhook from the chain tip; QuickNode answers 201 with no body', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(null, { status: 201 }));
		await createQuickNodeOperation('webhooks.activate')(ctx(), {
			id: STREAM,
			startFrom: 'latest',
		});
		expect(urlOf(fetch)).toBe(
			`${BASE}/webhooks/rest/v1/webhooks/${STREAM}/activate`,
		);
		expect(bodyOf(fetch)).toEqual({ startFrom: 'latest' });
	});

	it('runs a SQL Explorer query on a dataset', async () => {
		const answer = {
			meta: [{ name: 'time', type: 'DateTime' }],
			data: [{ time: '2026-12-08 10:00:00' }],
			rows: 1,
			statistics: { elapsed: 0.01, rows_read: 1200, bytes_read: 48230 },
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(answer));
		const query =
			'SELECT toDateTime(block_time) AS time FROM hyperliquid_system_actions LIMIT 1';
		const result = await createQuickNodeOperation('sql.query')(ctx(), {
			query,
			clusterId: 'hyperliquid-core-mainnet',
		});
		expect(result).toEqual(answer);
		expect(urlOf(fetch)).toBe(`${BASE}/sql/rest/v1/query`);
		expect(bodyOf(fetch)).toEqual({
			query,
			clusterId: 'hyperliquid-core-mainnet',
		});
	});

	it('uploads a file to IPFS as multipart Body, Key and ContentType', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ requestId: 'c1d2e3f4', status: 'pinning' }),
			);
		await createQuickNodeOperation('ipfs.objects.upload')(ctx(), {
			Body: {
				base64: Buffer.from('gm').toString('base64'),
				filename: 'gm.txt',
				contentType: 'text/plain',
			},
			Key: 'gm.txt',
			ContentType: 'text/plain',
		} as never);
		expect(urlOf(fetch)).toBe(`${BASE}/ipfs/rest/v1/s3/put-object`);
		const form = initOf(fetch)?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(form.get('Key')).toBe('gm.txt');
		expect(form.get('ContentType')).toBe('text/plain');
		const file = form.get('Body') as File;
		expect(file.size).toBe(2);
	});
});

describe('IPFS answers as the live API sends them', () => {
	it('lists dedicated gateways as a bare array', async () => {
		const gateways = [
			{
				id: 7,
				uuid: '0c8b1f7e-2a4d-4e6b-9c1a-5d3f7e9b2a40',
				createdAt: '2026-11-02T10:00:00.000Z',
				updatedAt: '2026-11-02T10:00:00.000Z',
				qnAccountId: 'acct-1',
				name: 'acme-gateway',
				domain: 'acme-gateway.quicknode-ipfs.com',
				status: 'active',
				isEnabled: true,
				isPrivate: false,
			},
		];
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(gateways));
		await expect(
			createQuickNodeOperation('ipfs.gateways.list')(ctx(), {}),
		).resolves.toEqual(gateways);
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json([]));
		await expect(
			createQuickNodeOperation('ipfs.gateways.list')(ctx(), {}),
		).resolves.toEqual([]);
	});

	it('returns daily usage as an array, bandwidth null on quiet days', async () => {
		const days = [
			{ date: '2026-12-07', storageBytes: 0, bandwidthBytes: null },
			{ date: '2026-12-08', storageBytes: 2048, bandwidthBytes: 512 },
		];
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(days));
		await expect(
			createQuickNodeOperation('ipfs.getDailyUsage')(ctx(), {}),
		).resolves.toEqual(days);
		expect(urlOf(fetch)).toBe(`${BASE}/ipfs/rest/v1/account/daily-usage`);
	});

	it('sends the usage window as dates and takes null storage and per-gateway bandwidth', async () => {
		const usage = {
			interval: 'day',
			startTime: '2026-12-01 00:00:00',
			endTime: '2026-12-09 00:00:00',
			storageBytes: null,
			gateways: {},
		};
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(usage));
		await expect(
			createQuickNodeOperation('ipfs.getUsage')(ctx(), {
				startDate: '2026-12-01',
				endDate: '2026-12-09',
				interval: 'day',
			}),
		).resolves.toEqual(usage);
		const url = new URL(urlOf(fetch));
		expect(url.pathname).toBe('/ipfs/rest/v1/account/usage');
		expect(url.searchParams.get('startDate')).toBe('2026-12-01');
		expect(url.searchParams.get('endDate')).toBe('2026-12-09');
		expect(url.searchParams.get('interval')).toBe('day');
	});

	it('rejects an interval the API does not take', () => {
		const schema = getQuickNodeInputSchema('ipfs.getUsage');
		expect(
			schema.safeParse({
				startDate: '2026-12-01',
				endDate: '2026-12-09',
				interval: 'week',
			}).success,
		).toBe(false);
	});
});

describe('streams.testFilter returns what the filter returned', () => {
	it.each([
		['an array of blocks', [{ number: '0x1406f40', hash: '0xabc' }]],
		['an object', { matches: 2 }],
		['null when nothing matched', null],
	])('takes %s', async (_label, result) => {
		const answer = { logs: ['matched 2 transfers'], result };
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(answer, { status: 201 }));
		await expect(
			createQuickNodeOperation('streams.testFilter')(ctx(), {
				network: 'ethereum-mainnet',
				dataset: 'block',
				filter_function:
					'ZnVuY3Rpb24gbWFpbihzdHJlYW0pIHsgcmV0dXJuIHN0cmVhbS5kYXRhOyB9',
				block: '21000000',
			}),
		).resolves.toEqual(answer);
		expect(urlOf(fetch)).toBe(`${BASE}/streams/rest/v1/streams/test_filter`);
	});
});

describe('stream and webhook deletes answer 200 with no body', () => {
	it.each([
		['streams.delete', `/streams/rest/v1/streams/${STREAM}`, { id: STREAM }],
		['webhooks.delete', `/webhooks/rest/v1/webhooks/${STREAM}`, { id: STREAM }],
		['streams.deleteAll', '/streams/rest/v1/streams', {}],
		['webhooks.deleteAll', '/webhooks/rest/v1/webhooks', {}],
	] as const)('%s', async (id, path, input) => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response('', {
				status: 200,
				headers: { 'content-type': 'text/html; charset=utf-8' },
			}),
		);
		await expect(
			createQuickNodeOperation(id)(ctx(), input as never),
		).resolves.toEqual({ success: true });
		expect(urlOf(fetch)).toBe(`${BASE}${path}`);
		expect(initOf(fetch)?.method).toBe('DELETE');
	});

	it('still takes the documented JSON answer', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json({ code: 200, msg: 'Stream deleted', data: null }),
			);
		await expect(
			createQuickNodeOperation('streams.delete')(ctx(), { id: STREAM }),
		).resolves.toEqual({ success: true });
	});
});

describe('risk', () => {
	it.each([
		['endpoints.list', 'destructive'],
		['endpoints.getUrls', 'destructive'],
		['endpoints.listLogs', 'destructive'],
		['streams.list', 'destructive'],
		['webhooks.get', 'destructive'],
		['toolingAccess.createToken', 'destructive'],
		['streams.create', 'destructive'],
		['webhooks.activate', 'destructive'],
		['ipfs.objects.upload', 'destructive'],
		// REVIEW-X8: unpausing re-opens an endpoint; the IP header and multichain change who and where its token
		// works; pins are public on every gateway; a log's request can carry the token.
		['endpoints.setStatus', 'destructive'],
		['endpoints.bulkSetStatus', 'destructive'],
		['endpoints.setIpHeader', 'destructive'],
		['endpoints.enableMultichain', 'destructive'],
		['ipfs.pins.create', 'destructive'],
		['ipfs.pins.update', 'destructive'],
		['endpoints.getLogDetails', 'destructive'],
		['kv.values.list', 'read'],
		['sql.query', 'read'],
		['streams.testFilter', 'read'],
		['usage.getRpcSummary', 'read'],
		['streams.pause', 'write'],
	] as const)('rates %s %s', (id, level) => {
		expect(quicknodeEndpointMeta[id].riskLevel).toBe(level);
	});
});
