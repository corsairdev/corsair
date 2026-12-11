// Literal Samsara wire tests: method, URL, headers and bodies written out by
// hand from Samsara's API reference (developers.samsara.com/reference), never
// rebuilt from the manifest (rule 1). Answers are the reference's own examples.
import { ApiError } from 'corsair/http';
import { createSamsaraOperation } from './endpoints';
import type { SamsaraContext } from './index';

const TOKEN = 'samsara-test-token-3c9e17';

type Sent = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: unknown;
};
let sent: Sent[] = [];

function answers(
	...list: {
		status: number;
		body?: unknown;
		headers?: Record<string, string>;
	}[]
) {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const item of list) {
		spy.mockImplementationOnce(async (input, init) => {
			const headers: Record<string, string> = {};
			new Headers(init?.headers).forEach((value, key) => {
				headers[key] = value;
			});
			sent.push({
				url: String(input),
				method: init?.method ?? 'GET',
				headers,
				body: init?.body,
			});
			return new Response(
				item.body === undefined ? null : JSON.stringify(item.body),
				{
					status: item.status,
					headers: {
						...(item.body === undefined
							? {}
							: { 'content-type': 'application/json' }),
						...(item.headers ?? {}),
					},
				},
			);
		});
	}
}

function context(
	stored: { region?: string } = {},
	options: Record<string, string> = {},
	tenantId = 'default',
): SamsaraContext {
	return {
		key: TOKEN,
		tenantId,
		options,
		keys: { get_region: async () => stored.region ?? null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SamsaraContext;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// List all addresses: the reference's 200 example (abridged to one address).
const ADDRESSES = {
	data: [
		{
			addressTypes: ['yard'],
			createdAtTime: '2019-05-18T20:27:35Z',
			formattedAddress: '350 Rhode Island St, San Francisco, CA',
			id: '22408',
			name: 'Samsara HQ',
		},
	],
	pagination: { endCursor: 'MjkY', hasNextPage: true },
};

describe('Samsara wire', () => {
	it('lists addresses with a cursor and comma-joined tag ids', async () => {
		answers({ status: 200, body: ADDRESSES });
		const result = await createSamsaraOperation('addresses.list')(context(), {
			limit: 50,
			after: 'MjkY',
			tagIds: ['1234', '5678'],
		});
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://api.samsara.com/addresses?limit=50&after=MjkY&tagIds=1234%2C5678',
		);
		expect(sent[0]?.headers.authorization).toBe(`Bearer ${TOKEN}`);
		expect(result.pagination?.endCursor).toBe('MjkY');
		expect(result.data?.[0]?.name).toBe('Samsara HQ');
	});

	it('creates an address with the JSON body as sent', async () => {
		answers({
			status: 200,
			body: { data: { id: '22408', name: 'Samsara HQ' } },
		});
		await createSamsaraOperation('addresses.create')(context(), {
			formattedAddress: '350 Rhode Island St, San Francisco, CA',
			geofence: { circle: { radiusMeters: 25 } },
			name: 'Samsara HQ',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://api.samsara.com/addresses');
		expect(sent[0]?.headers['content-type']).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			formattedAddress: '350 Rhode Island St, San Francisco, CA',
			geofence: { circle: { radiusMeters: 25 } },
			name: 'Samsara HQ',
		});
	});

	it('deletes an address (204)', async () => {
		answers({ status: 204 });
		const result = await createSamsaraOperation('addresses.delete')(context(), {
			id: '22408',
		});
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe('https://api.samsara.com/addresses/22408');
		expect(result).toEqual({ success: true });
	});

	it("uses the account's stored region for a named tenant, not the option", async () => {
		answers({ status: 200, body: { data: { id: '112' } } });
		await createSamsaraOperation('vehicles.get')(
			context({ region: 'eu' }, { region: 'ca' }, 'acme'),
			{ id: '112' },
		);
		expect(sent[0]?.url).toBe('https://api.eu.samsara.com/fleet/vehicles/112');
	});

	it("uses the option's region for the default tenant, and for every OAuth tenant over a stored one", async () => {
		answers(
			{ status: 200, body: { data: { id: '112' } } },
			{ status: 200, body: { data: { id: '112' } } },
		);
		await createSamsaraOperation('vehicles.get')(
			context({}, { region: 'ca' }),
			{ id: '112' },
		);
		await createSamsaraOperation('vehicles.get')(
			context({ region: 'eu' }, { region: 'ca', authType: 'oauth_2' }, 'acme'),
			{ id: '112' },
		);
		expect(sent[0]?.url).toBe('https://api.ca.samsara.com/fleet/vehicles/112');
		expect(sent[1]?.url).toBe('https://api.ca.samsara.com/fleet/vehicles/112');
	});

	it('keeps a named API-token tenant without a stored region on us, ignoring the option', async () => {
		answers({ status: 200, body: { data: { id: '112' } } });
		await createSamsaraOperation('vehicles.get')(
			context({}, { region: 'eu' }, 'acme'),
			{ id: '112' },
		);
		expect(sent[0]?.url).toBe('https://api.samsara.com/fleet/vehicles/112');
	});

	it("drops a webhook's secretKey and masks its custom headers and URL path", async () => {
		answers({
			status: 200,
			body: {
				data: [
					{
						customHeaders: [{ key: 'format', value: 'xcmol-532' }],
						eventTypes: ['AddressCreated', 'AddressUpdated', 'DriverCreated'],
						id: '23918',
						name: 'Webhook-123',
						secretKey: '11121-31231-1231212',
						url: 'https://www.webhook-123.com/webhook/listener',
						version: '2018-01-01',
					},
				],
				pagination: { endCursor: '', hasNextPage: false },
			},
		});
		const result = await createSamsaraOperation('webhooks.list')(context(), {});
		const text = JSON.stringify(result);
		expect(text).not.toContain('11121-31231-1231212');
		expect(text).not.toContain('xcmol-532');
		expect(text).not.toContain('/webhook/listener');
		expect(result.data?.[0]?.url).toBe(
			'https://www.webhook-123.com/[REDACTED]',
		);
	});
});

describe('Samsara rate limits (Y72)', () => {
	it('waits a fractional Retry-After (0.40235 s) and retries', async () => {
		answers(
			{
				status: 429,
				body: { message: 'Exceeded rate limit.', requestId: '8916e1c1' },
				headers: { 'Retry-After': '0.40235' },
			},
			{ status: 200, body: ADDRESSES },
		);
		const started = Date.now();
		await createSamsaraOperation('addresses.list')(context(), {});
		expect(sent).toHaveLength(2);
		expect(Date.now() - started).toBeGreaterThanOrEqual(390);
	}, 10_000);

	it('gives up when the waits of one call would pass a minute', async () => {
		answers({
			status: 429,
			body: { message: 'Exceeded rate limit.', requestId: '8916e1c1' },
			headers: { 'Retry-After': '75' },
		});
		const error = await createSamsaraOperation('addresses.list')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect((error as ApiError).message).toBe(
			'Samsara 429: Exceeded rate limit.',
		);
		expect(sent).toHaveLength(1);
	});
});
