// Commerce Layer specifics: the JSON:API envelope and media type, `filter[q]`, page and sparse
// fieldset parameters, has-many relationships, secret attributes left out of answers, the
// export/import downloads and the cleanup filter check (Y92). Bodies follow the Core API docs
// (docs.commercelayer.io/core); build-only, no live organization answered these.
import { gzipSync } from 'node:zlib';
import {
	clearCommercelayerTokens,
	commercelayerStorage,
	withoutSecretFields,
} from './client';
import { createCommercelayerOperation } from './endpoints';
import { commercelayerEndpointMeta } from './endpoints/catalog';
import type { CommercelayerContext } from './index';

const KEY = `eyJhbGciOiJSUzUxMiJ9.${Buffer.from(
	JSON.stringify({ organization: { id: 'WXlEOFrjnr', slug: 'trailhead' } }),
).toString('base64url')}.c2lnbmF0dXJl`;
const BASE = 'https://trailhead.commercelayer.io/api/2026-05';

const context = {
	key: KEY,
	options: {},
	keys: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as CommercelayerContext;

type Sent = { url: string; method: string; body: string };
let sent: Sent[] = [];

// `unknown` because each case answers its own JSON:API document.
function answers(...replies: [number, unknown][]) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: init?.method ?? 'GET',
			body: String(init?.body),
		});
		const [status, body] = replies[
			Math.min(sent.length, replies.length) - 1
		] ?? [500, {}];
		return new Response(body === undefined ? null : JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/vnd.api+json' },
		});
	});
}

// `unknown` because the inputs differ per operation.
function run(id: string, input: unknown): Promise<unknown> {
	return createCommercelayerOperation(
		id as Parameters<typeof createCommercelayerOperation>[0],
	)(context, input as never);
}

beforeEach(() => {
	sent = [];
	clearCommercelayerTokens();
});
afterEach(() => jest.restoreAllMocks());

describe('JSON:API requests', () => {
	it('wraps a create in the envelope and parses the vnd.api+json answer', async () => {
		const created = {
			data: {
				id: 'xYZkjABcde',
				type: 'customers',
				links: { self: `${BASE}/customers/xYZkjABcde` },
				attributes: {
					email: 'dana.reyes@trailhead-outfitters.com',
					status: 'prospect',
					metadata: { loyalty_tier: 'gold' },
				},
				meta: { mode: 'test', organization_id: 'WXlEOFrjnr' },
			},
		};
		answers([201, created]);
		const result = await run('customers.create', {
			attributes: {
				email: 'dana.reyes@trailhead-outfitters.com',
				metadata: { loyalty_tier: 'gold' },
			},
			relationships: {
				customer_group: { data: { type: 'customer_groups', id: 'GrpAbCdEfG' } },
			},
		});
		expect(result).toEqual(created);
		expect(sent[0]?.url).toBe(`${BASE}/customers`);
		expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
			data: {
				type: 'customers',
				attributes: {
					email: 'dana.reyes@trailhead-outfitters.com',
					metadata: { loyalty_tier: 'gold' },
				},
				relationships: {
					customer_group: {
						data: { type: 'customer_groups', id: 'GrpAbCdEfG' },
					},
				},
			},
		});
	});

	it('sets a has-many relationship as a list, and [] clears it', async () => {
		answers([
			200,
			{ data: { id: 'skuAbCdEfG', type: 'skus', attributes: {} } },
		]);
		await run('skus.update', {
			skuId: 'skuAbCdEfG',
			relationships: {
				tags: {
					data: [
						{ type: 'tags', id: 'tagAbCdEfG' },
						{ type: 'tags', id: 'tagHiJkLmN' },
					],
				},
			},
		});
		expect(
			JSON.parse(sent[0]?.body ?? '{}').data.relationships.tags.data,
		).toEqual([
			{ type: 'tags', id: 'tagAbCdEfG' },
			{ type: 'tags', id: 'tagHiJkLmN' },
		]);
		await run('skus.update', {
			skuId: 'skuAbCdEfG',
			relationships: { tags: { data: [] } },
		});
		expect(JSON.parse(sent[1]?.body ?? '{}').data).toEqual({
			type: 'skus',
			id: 'skuAbCdEfG',
			relationships: { tags: { data: [] } },
		});
	});

	it('sends filter[q], sort, include, fields and page as Commerce Layer reads them', async () => {
		answers([200, { data: [], meta: { record_count: 0, page_count: 0 } }]);
		await run('orders.list', {
			filter: {
				status_in: ['placed', 'approved'],
				market_code_eq: 'us',
				created_at_or_updated_at_gt: '2026-11-01',
			},
			sort: '-placed_at',
			include: 'customer,line_items',
			fields: { orders: 'number,status', customers: 'email' },
			pageNumber: 2,
			pageSize: 25,
		});
		const url = new URL(sent[0]?.url ?? '');
		expect(url.pathname).toBe('/api/2026-05/orders');
		expect([...url.searchParams.entries()].sort()).toEqual(
			[
				['filter[q][status_in]', 'placed,approved'],
				['filter[q][market_code_eq]', 'us'],
				['filter[q][created_at_or_updated_at_gt]', '2026-11-01'],
				['sort', '-placed_at'],
				['include', 'customer,line_items'],
				['fields[orders]', 'number,status'],
				['fields[customers]', 'email'],
				['page[number]', '2'],
				['page[size]', '25'],
			].sort(),
		);
	});
});

describe('secrets in answers', () => {
	it('drops signing secrets, payment secrets and storage links from data and included', async () => {
		answers([
			200,
			{
				data: {
					id: 'whkAbCdEfG',
					type: 'webhooks',
					attributes: {
						topic: 'orders.place',
						callback_url:
							'https://hooks.trailhead-outfitters.com/commercelayer',
						shared_secret: '1c0994cc4e996e8c6ee56a2198f66f3c',
					},
				},
				included: [
					{
						id: 'spAbCdEfGh',
						type: 'stripe_payments',
						attributes: {
							client_secret: 'pi_3Pz_secret_9Q2',
							publishable_key: 'pk_test_51Abc',
						},
					},
					{
						id: 'expAbCdEfG',
						type: 'exports',
						attributes: {
							status: 'completed',
							attachment_url:
								'https://cl-exports.s3.amazonaws.com/x.json.gz?X-Amz-Signature=abc',
						},
					},
				],
			},
		]);
		const result = JSON.stringify(
			await run('webhooks.get', { webhookId: 'whkAbCdEfG', include: 'x' }),
		);
		expect(result).not.toContain('1c0994cc4e996e8c6ee56a2198f66f3c');
		expect(result).not.toContain('pi_3Pz_secret_9Q2');
		expect(result).not.toContain('X-Amz-Signature');
		expect(result).toContain('pk_test_51Abc');
		expect(result).toContain('orders.place');
	});

	it('leaves other resources alone', () => {
		const value = {
			data: { id: 'a', type: 'orders', attributes: { shared_secret: 'kept?' } },
		};
		// Only the listed types lose attributes: an order has no shared secret to lose.
		expect(withoutSecretFields(value)).toEqual(value);
	});
});

describe('export and import downloads', () => {
	const completed = (attributes: Record<string, unknown>) => ({
		data: {
			id: 'expAbCdEfG',
			type: 'exports',
			attributes: {
				resource_type: 'orders',
				format: 'json',
				status: 'completed',
				attachment_url:
					'https://cl-exports.s3.eu-west-1.amazonaws.com/x.json.gz?X-Amz-Signature=f00d',
				...attributes,
			},
		},
	});

	it('reads the export, fetches its gzipped file on the server and returns the text', async () => {
		const text = JSON.stringify([{ id: 'ordAbCdEfG', number: 1001 }]);
		const download = jest
			.spyOn(commercelayerStorage, 'download')
			.mockResolvedValue({
				bytes: gzipSync(text),
				contentType: 'application/gzip',
				url: 'https://cl-exports.s3.eu-west-1.amazonaws.com/x.json.gz',
			});
		answers([200, completed({})]);
		await expect(
			run('exports.download', { exportId: 'expAbCdEfG' }),
		).resolves.toEqual({
			format: 'json',
			contentType: 'application/json',
			size: Buffer.byteLength(text),
			content: text,
		});
		expect(sent[0]?.url).toBe(`${BASE}/exports/expAbCdEfG`);
		expect(download).toHaveBeenCalledWith(
			'https://cl-exports.s3.eu-west-1.amazonaws.com/x.json.gz?X-Amz-Signature=f00d',
			{ maxBytes: 5 * 1024 * 1024 },
		);
	});

	it('returns a CSV import file', async () => {
		jest.spyOn(commercelayerStorage, 'download').mockResolvedValue({
			bytes: gzipSync('code,name\nTRAIL-TENT-2P,Trailhead 2P Tent\n'),
			contentType: 'binary/octet-stream',
			url: 'https://cl-imports.s3.amazonaws.com/y.csv.gz',
		});
		answers([
			200,
			{
				data: {
					id: 'impAbCdEfG',
					type: 'imports',
					attributes: {
						format: 'csv',
						status: 'completed',
						attachment_url:
							'https://cl-imports.s3.amazonaws.com/y.csv.gz?sig=1',
					},
				},
			},
		]);
		await expect(
			run('imports.download', { importId: 'impAbCdEfG' }),
		).resolves.toMatchObject({
			format: 'csv',
			contentType: 'text/csv',
			content: 'code,name\nTRAIL-TENT-2P,Trailhead 2P Tent\n',
		});
		expect(sent[0]?.url).toBe(`${BASE}/imports/impAbCdEfG`);
	});

	it('refuses an export that is not completed', async () => {
		const download = jest.spyOn(commercelayerStorage, 'download');
		answers([200, completed({ status: 'in_progress', attachment_url: null })]);
		await expect(
			run('exports.download', { exportId: 'expAbCdEfG' }),
		).rejects.toThrow(
			'The Commerce Layer export is in_progress: its file is there once the status is completed',
		);
		expect(download).not.toHaveBeenCalled();
	});

	it('refuses a file over 5 MB uncompressed', async () => {
		jest.spyOn(commercelayerStorage, 'download').mockResolvedValue({
			bytes: gzipSync(Buffer.alloc(5 * 1024 * 1024 + 1, 'a')),
			contentType: 'application/gzip',
			url: 'https://cl-exports.s3.amazonaws.com/x.json.gz',
		});
		answers([200, completed({})]);
		await expect(
			run('exports.download', { exportId: 'expAbCdEfG' }),
		).rejects.toThrow('larger than 5 MB uncompressed');
	});

	it('keeps the storage link out of a failed download', async () => {
		jest
			.spyOn(commercelayerStorage, 'download')
			.mockRejectedValue(
				new Error(
					'Could not download the file (403) from https://cl-exports.s3.eu-west-1.amazonaws.com/x.json.gz?X-Amz-Signature=f00d.',
				),
			);
		answers([200, completed({})]);
		const error = await run('exports.download', {
			exportId: 'expAbCdEfG',
		}).catch((caught: unknown) => caught);
		expect(String(error)).toContain('[storage link]');
		expect(String(error)).not.toContain('X-Amz-Signature');
	});
});

describe('cleanups (Y92)', () => {
	it.each([
		[{ resource_type: 'skus' }, 'needs filters'],
		[{ resource_type: 'skus', filters: {} }, 'needs filters'],
		[
			{ resource_type: 'skus', filters: { code_strat: 'SHIRT' } },
			'1 filter is not a predicate on skus',
		],
		[
			{
				resource_type: 'skus',
				filters: { colour_eq: 'red', code_start: 'SHIRT', size: 'M' },
			},
			'2 filters are not a predicate on skus',
		],
	])('refuses %j before anything is sent', async (attributes, message) => {
		answers([201, {}]);
		await expect(run('cleanups.create', { attributes })).rejects.toThrow(
			message,
		);
		expect(sent).toHaveLength(0);
	});

	it('sends predicates on attributes, relationships and `_or_` joins', async () => {
		answers([
			201,
			{
				data: {
					id: 'clnAbCdEfG',
					type: 'cleanups',
					attributes: {
						resource_type: 'skus',
						status: 'pending',
						records_count: 2,
					},
				},
			},
		]);
		await run('cleanups.create', {
			attributes: {
				resource_type: 'skus',
				filters: {
					code_start: 'SHIRT',
					name_or_code_cont: 'tent',
					shipping_category_name_eq: 'Merchandising',
					id_in: ['skuAbCdEfG', 'skuHiJkLmN'],
					created_at_lt: '2026-01-01',
				},
			},
		});
		expect(JSON.parse(sent[0]?.body ?? '{}').data.attributes.filters).toEqual({
			code_start: 'SHIRT',
			name_or_code_cont: 'tent',
			shipping_category_name_eq: 'Merchandising',
			id_in: ['skuAbCdEfG', 'skuHiJkLmN'],
			created_at_lt: '2026-01-01',
		});
	});
});

describe('review 7', () => {
	// An event store as the Event stores page shows one: each changed attribute
	// with its values before (`from`) and after (`to`).
	const store = (
		id: string,
		resource: string,
		payload: Record<string, unknown>,
	) => ({
		id,
		type: 'event_stores',
		attributes: {
			resource_type: resource,
			resource_id: 'whkAbCdEfG',
			event: 'update',
			payload,
			who: {},
			created_at: '2026-12-08T10:00:00.000+00:00',
			updated_at: '2026-12-08T10:00:00.000+00:00',
		},
	});

	it("hides a secret attribute's before and after values in event store changes, listed or included (class 2)", async () => {
		answers(
			[
				200,
				{
					data: [
						store('1765188000000-0', 'webhooks', {
							shared_secret: {
								from: '1c0994cc4e996e8c',
								to: '7f3a9b2e5d1c8a40',
							},
							updated_at: {
								from: '2026-12-01T09:00:00.000Z',
								to: '2026-12-08T10:00:00.000Z',
							},
						}),
					],
					meta: {},
					links: {},
				},
			],
			[
				200,
				{
					data: {
						id: 'stpAbCdEfG',
						type: 'stripe_payments',
						attributes: { publishable_key: 'pk_test_51Abc' },
					},
					included: [
						store('1765188000001-0', 'stripe_payments', {
							client_secret: { from: null, to: 'pi_3Pz_secret_9Q2' },
						}),
						store('1765188000002-0', 'customer_password_resets', {
							reset_password_token: { from: null, to: 'rpt_6Hb2kQx9' },
						}),
					],
				},
			],
		);
		const listed = await run('webhooks.listEventStores', {
			webhookId: 'whkAbCdEfG',
		});
		expect(listed).toMatchObject({
			data: [
				{
					attributes: {
						payload: {
							shared_secret: '[REDACTED]',
							updated_at: {
								from: '2026-12-01T09:00:00.000Z',
								to: '2026-12-08T10:00:00.000Z',
							},
						},
					},
				},
			],
		});
		const included = JSON.stringify(
			await run('stripePayments.get', {
				stripePaymentId: 'stpAbCdEfG',
				include: 'event_stores',
			}),
		);
		expect(included).not.toContain('pi_3Pz_secret_9Q2');
		expect(included).not.toContain('rpt_6Hb2kQx9');
		expect(included).toContain('"client_secret":"[REDACTED]"');
		expect(included).toContain('pk_test_51Abc');
	});

	it('rates the updates that cancel a wallet or complete an authorization destructive (class 3)', () => {
		expect(commercelayerEndpointMeta['paymentWallets.update']).toMatchObject({
			riskLevel: 'destructive',
			irreversible: true,
		});
		expect(
			commercelayerEndpointMeta['paymentAuthorizations.update'].riskLevel,
		).toBe('destructive');
	});
});
