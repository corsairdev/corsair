// Literal Checkr wire tests: method, URL, headers and bodies written out by hand from Checkr's API
// reference (docs.checkr.com/apis/reference), never rebuilt from the manifest.
import { ApiError } from 'corsair/http';
import { createCheckrOperation } from './endpoints';
import type { CheckrContext } from './index';

const KEY = 'checkr-test-key-91f3c2';
const BASIC = `Basic ${Buffer.from(`${KEY}:`).toString('base64')}`;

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

function context(options: Record<string, string> = {}): CheckrContext {
	return {
		key: KEY,
		options,
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CheckrContext;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

describe('Checkr wire', () => {
	it('lists candidates with HTTP Basic (the key as username) and page params', async () => {
		answers({
			status: 200,
			body: {
				data: [{ id: 'e44aa283528e6fde7d542194', object: 'candidate' }],
				object: 'list',
				next_href: null,
				previous_href: null,
				count: 1,
			},
		});
		const page = await createCheckrOperation('candidates.list')(context(), {
			email: 'john.smith@gmail.com',
			page: 1,
			per_page: 25,
		});
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			'https://api.checkr.com/v1/candidates?email=john.smith%40gmail.com&page=1&per_page=25',
		);
		expect(sent[0]?.headers.authorization).toBe(BASIC);
		expect(page.count).toBe(1);
	});

	it('creates a candidate with a JSON body and an Idempotency-Key', async () => {
		answers({
			status: 201,
			body: { id: 'e44aa283528e6fde7d542194', object: 'candidate' },
		});
		await createCheckrOperation('candidates.create')(context(), {
			email: 'john.smith@gmail.com',
			first_name: 'John',
			last_name: 'Smith',
			zipcode: '90401',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe('https://api.checkr.com/v1/candidates');
		expect(sent[0]?.headers['idempotency-key']).toMatch(
			/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			email: 'john.smith@gmail.com',
			first_name: 'John',
			last_name: 'Smith',
			zipcode: '90401',
		});
	});

	it('uses the staging host for the staging environment, and /v2 for Forms I-9', async () => {
		answers(
			{
				status: 200,
				body: {
					data: [],
					object: 'list',
					next_href: null,
					previous_href: null,
					count: 0,
				},
			},
			{
				status: 200,
				body: {
					data: [],
					object: 'list',
					next_href: null,
					previous_href: null,
					count: 0,
				},
			},
		);
		await createCheckrOperation('packages.list')(
			context({ environment: 'staging' }),
			{},
		);
		await createCheckrOperation('formsI9.list')(context(), {});
		expect(sent[0]?.url).toBe('https://api.checkr-staging.com/v1/packages');
		expect(sent[1]?.url).toBe('https://api.checkr.com/v2/i9/forms_i9');
	});

	it('masks credentials and the path in a webhook URL', async () => {
		answers({
			status: 200,
			body: {
				data: [
					{
						id: 'f1b3',
						object: 'webhook',
						webhook_url:
							'https://ops:hunter22@notify.harbor-staffing.test/checkr/hook',
						include_object: true,
					},
				],
				object: 'list',
				next_href: null,
				previous_href: null,
				count: 1,
			},
		});
		const result = await createCheckrOperation('webhooks.list')(context(), {});
		expect(JSON.stringify(result)).not.toContain('hunter22');
		expect(JSON.stringify(result)).toContain(
			'https://notify.harbor-staffing.test/[REDACTED]',
		);
	});
});

describe('Checkr rate limits', () => {
	it('waits until X-Ratelimit-Reset and resends a POST with the same Idempotency-Key', async () => {
		const reset = String(Math.ceil(Date.now() / 1000) + 1);
		answers(
			{
				status: 429,
				body: { error: 'Rate limit exceeded' },
				headers: { 'X-Ratelimit-Reset': reset, 'X-Ratelimit-Remaining': '0' },
			},
			{
				status: 201,
				body: {
					id: '4722c07dd9a10c3985ae432a',
					object: 'report',
					status: 'pending',
				},
			},
		);
		await createCheckrOperation('reports.create')(context(), {
			candidate_id: 'e44aa283528e6fde7d542194',
			package: 'driver_pro',
			consent_document_ids: ['b73f89e14b393979857806f9'],
		});
		expect(sent).toHaveLength(2);
		expect(sent[1]?.headers['idempotency-key']).toBe(
			sent[0]?.headers['idempotency-key'],
		);
	}, 10_000);

	it('gives up when the reset is more than a minute away', async () => {
		answers({
			status: 429,
			body: { error: 'Rate limit exceeded' },
			headers: {
				'X-Ratelimit-Reset': String(Math.ceil(Date.now() / 1000) + 300),
			},
		});
		const error = await createCheckrOperation('packages.list')(
			context(),
			{},
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe('Checkr 429: Rate limit exceeded');
		expect(sent).toHaveLength(1);
	});
});
