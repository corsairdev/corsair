// Hand-written wire tests: literal URLs, headers and JSON bodies, with answers
// from the examples in FullEnrich's API v2 reference
// (docs.fullenrich.com/api/v2, 2026-12-08). No live account: the free trial's
// phone check refused our test number.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeFullEnrichRequest } from './client';
import { fullenrichOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { fullenrich } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'fe_test_4c1d8a2b7e9f3a6c5b0d';
const BASE = 'https://app.fullenrich.com/api/v2';
const api = createCorsair({ plugins: [fullenrich({ key: KEY })] }).fullenrich
	.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: string;
	method?: string;
	headers: Headers;
	// `unknown` because each request's JSON body is checked field by field.
	body: unknown;
};

/** Answers each request with the next status and body (the last one repeats). */
// `unknown` because each case answers its own JSON body.
function respond(...answers: [number, unknown][]): Seen[] {
	const seen: Seen[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		seen.push({
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body:
				init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		});
		const [status, answer] = answers[
			Math.min(seen.length, answers.length) - 1
		] ?? [200, {}];
		return new Response(JSON.stringify(answer), {
			status,
			headers: { 'Content-Type': 'application/json' },
		});
	});
	return seen;
}

/** The one request a test made. */
function only(seen: Seen[]): Seen {
	expect(seen).toHaveLength(1);
	const [call] = seen;
	if (!call) throw new Error('no request was sent');
	return call;
}

/** The error a call rejected with. */
async function rejection(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		expect(error).toBeInstanceOf(ApiError);
		return error as ApiError;
	}
	throw new Error('expected the call to fail');
}

// `unknown` because the nested API is indexed by operation id here.
function endpointFor(
	client: typeof api,
	id: string,
): (input: unknown) => Promise<unknown> {
	// `unknown` because each level of the nested API is a different object type.
	let current: unknown = client;
	for (const part of id.split('.')) {
		current = (current as Record<string, unknown>)[part];
	}
	return current as (input: unknown) => Promise<unknown>;
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

/** The hard-coded FullEnrich contact the docs give for 0-credit tests. */
const TEST_CONTACT = {
	first_name: 'Grégoire',
	last_name: 'Démogé',
	domain: 'fullenrich.com',
	company_name: 'FullEnrich',
	linkedin_url: 'https://www.linkedin.com/in/demoge/',
};
const ENRICHMENT_ID = '2db5ea61-1752-42cf-8ea1-ab1da060cd0a';
const SUB_ACCOUNT_ID = '70ff6a88-6291-417d-b6cd-04f1ca123470';

// Each operation's docs example on the wire: method, URL and JSON body.
const WIRE: Record<string, [string, string, unknown]> = {
	'account.getCredits': ['GET', `${BASE}/account/credits`, undefined],
	'account.verifyKey': ['GET', `${BASE}/account/keys/verify`, undefined],
	'contacts.enrich': [
		'POST',
		`${BASE}/contact/enrich/bulk`,
		{
			name: 'Corsair test',
			data: [{ ...TEST_CONTACT, enrich_fields: ['contact.work_emails'] }],
		},
	],
	'contacts.getEnrichment': [
		'GET',
		`${BASE}/contact/enrich/bulk/${ENRICHMENT_ID}`,
		undefined,
	],
	'contacts.cancelEnrichment': [
		'POST',
		`${BASE}/contact/enrich/bulk/${ENRICHMENT_ID}/cancel`,
		undefined,
	],
	'contacts.reverseLookup': [
		'POST',
		`${BASE}/contact/reverse/email/bulk`,
		{ name: 'Corsair test', data: [{ email: 'john.snow@fullenrich.com' }] },
	],
	'contacts.getReverseLookup': [
		'GET',
		`${BASE}/contact/reverse/email/bulk/${ENRICHMENT_ID}`,
		undefined,
	],
	'people.search': [
		'POST',
		`${BASE}/people/search`,
		{ current_company_domains: [{ value: 'fullenrich.com' }], limit: 1 },
	],
	'people.lookup': [
		'POST',
		`${BASE}/people/lookup`,
		{ person_professional_network_url: 'https://www.linkedin.com/in/demoge/' },
	],
	'companies.search': [
		'POST',
		`${BASE}/company/search`,
		{ keywords: [{ value: 'contact enrichment' }], limit: 1 },
	],
	'companies.lookup': [
		'POST',
		`${BASE}/company/lookup`,
		{ domain: 'fullenrich.com' },
	],
	'subAccounts.create': [
		'POST',
		`${BASE}/sub-accounts`,
		{ name: 'Acme Europe' },
	],
	'subAccounts.list': ['GET', `${BASE}/sub-accounts?archived=false`, undefined],
	'subAccounts.get': [
		'GET',
		`${BASE}/sub-accounts/${SUB_ACCOUNT_ID}`,
		undefined,
	],
	'subAccounts.update': [
		'POST',
		`${BASE}/sub-accounts/${SUB_ACCOUNT_ID}`,
		{ name: 'Acme France' },
	],
};

describe('every operation', () => {
	it('has a wire case', () => {
		expect(Object.keys(WIRE).sort()).toEqual(
			fullenrichOperations.map((operation) => operation.id).sort(),
		);
	});

	it.each(Object.entries(WIRE))(
		'%s sends its docs example and returns the answer',
		async (id, [method, url, body]) => {
			const answer = id === 'subAccounts.list' ? [] : {};
			const seen = respond([id === 'subAccounts.create' ? 201 : 200, answer]);
			await expect(
				endpointFor(api, id)(docs.apiExamples[id]?.args ?? {}),
			).resolves.toEqual(answer);
			const call = only(seen);
			expect([call.method, call.url]).toEqual([method, url]);
			expect(call.headers.get('authorization')).toBe(`Bearer ${KEY}`);
			expect(call.body).toEqual(body);
		},
	);
});

describe('enrichment', () => {
	it('starts the 0-credit test enrichment in a sub-account and returns its id', async () => {
		const seen = respond([200, { enrichment_id: ENRICHMENT_ID }]);
		await expect(
			api.contacts.enrich({
				name: 'Corsair test',
				data: [
					{
						...TEST_CONTACT,
						enrich_fields: ['contact.work_emails', 'contact.phones'],
						custom: { crm_contact_id: 'abc-123' },
					},
				],
				silentFail: true,
				subAccountId: SUB_ACCOUNT_ID,
			}),
		).resolves.toEqual({ enrichment_id: ENRICHMENT_ID });
		const call = only(seen);
		expect(call.url).toBe(`${BASE}/contact/enrich/bulk?silentFail=true`);
		expect(call.headers.get('sub-account-id')).toBe(SUB_ACCOUNT_ID);
		expect(call.body).toEqual({
			name: 'Corsair test',
			data: [
				{
					...TEST_CONTACT,
					enrich_fields: ['contact.work_emails', 'contact.phones'],
					custom: { crm_contact_id: 'abc-123' },
				},
			],
		});
	});

	it('sends the webhook URLs from plugin options, never from input', async () => {
		const withHooks = createCorsair({
			plugins: [
				fullenrich({
					key: KEY,
					webhookUrl: 'https://hooks.corsair.dev/fullenrich/batch',
					contactWebhookUrl: 'https://hooks.corsair.dev/fullenrich/contact',
				}),
			],
		}).fullenrich.api;
		const seen = respond([200, { enrichment_id: ENRICHMENT_ID }]);
		await withHooks.contacts.reverseLookup({
			name: 'Corsair test',
			data: [{ email: 'john.snow@fullenrich.com' }],
		});
		expect(only(seen).body).toEqual({
			name: 'Corsair test',
			data: [{ email: 'john.snow@fullenrich.com' }],
			webhook_url: 'https://hooks.corsair.dev/fullenrich/batch',
			webhook_events: {
				contact_finished: 'https://hooks.corsair.dev/fullenrich/contact',
			},
		});
		// Not on reads: only the two job-starting operations take them.
		jest.restoreAllMocks();
		const read = respond([200, { balance: 10 }]);
		await withHooks.account.getCredits({});
		expect(only(read).body).toBeUndefined();
		// An agent cannot point the results elsewhere.
		jest.restoreAllMocks();
		const refused = respond([200, {}]);
		await expect(
			api.contacts.enrich({
				name: 'Corsair test',
				data: [TEST_CONTACT],
				webhook_url: 'https://attacker.test/collect',
			} as never),
		).rejects.toThrow(/Invalid input for fullenrich contacts\.enrich/);
		expect(refused).toHaveLength(0);
	});

	it('refuses contacts the API would not take, with no call', async () => {
		const seen = respond([200, {}]);
		const bad: unknown[] = [
			{ name: 'x', data: [] },
			{ name: 'x', data: Array.from({ length: 101 }, () => TEST_CONTACT) },
			{
				name: 'x',
				data: [{ ...TEST_CONTACT, professional_network_url: 'https://x.test' }],
			},
			{ name: 'x', data: [{ ...TEST_CONTACT, custom: { user_id: 12584 } }] },
			{
				name: 'x',
				data: [{ ...TEST_CONTACT, enrich_fields: ['contact.all'] }],
			},
			{ data: [TEST_CONTACT] },
		];
		for (const input of bad) {
			await expect(api.contacts.enrich(input as never)).rejects.toThrow(
				/Invalid input for fullenrich contacts\.enrich/,
			);
		}
		expect(seen).toHaveLength(0);
	});

	it('refuses a contact FullEnrich cannot identify unless silentFail skips it', async () => {
		const seen = respond([200, { enrichment_id: ENRICHMENT_ID }]);
		const data = [
			TEST_CONTACT,
			{ first_name: 'John', domain: 'fullenrich.com' },
		];
		await expect(api.contacts.enrich({ name: 'x', data })).rejects.toThrow(
			'Invalid input for fullenrich contacts.enrich: data[1] needs linkedin_url, or first_name and last_name with domain or company_name (or set silentFail to skip such a contact)',
		);
		expect(seen).toHaveLength(0);
		// A name and a company name are enough; so is a LinkedIn URL alone.
		await api.contacts.enrich({
			name: 'x',
			data: [
				{ first_name: 'John', last_name: 'Snow', company_name: 'FullEnrich' },
				{ linkedin_url: 'https://www.linkedin.com/in/demoge/' },
			],
		});
		await api.contacts.enrich({ name: 'x', data, silentFail: true });
		expect(seen).toHaveLength(2);
	});

	it('refuses a sub-account id that is not a UUID, without echoing it', async () => {
		const seen = respond([200, {}]);
		const error = await api.contacts
			.getEnrichment({
				enrichment_id: ENRICHMENT_ID,
				subAccountId: 'private@example.test\ninvalid',
			})
			.then(
				() => new Error('expected the call to fail'),
				(failure: Error) => failure,
			);
		expect(error.message).toContain(
			'Invalid input for fullenrich contacts.getEnrichment',
		);
		expect(error.message).not.toContain('private@example.test');
		expect(seen).toHaveLength(0);
	});

	it('refuses a start answer whose enrichment_id is not a string', async () => {
		respond([200, { enrichment_id: 42 }]);
		await expect(
			api.contacts.enrich({ name: 'x', data: [TEST_CONTACT] }),
		).rejects.toThrow(/did not match its documented schema/);
	});

	it('returns the partial result a 402 carries when credits ran out', async () => {
		const partial = {
			id: ENRICHMENT_ID,
			name: 'Sales Operations in London',
			status: 'CREDITS_INSUFFICIENT',
			cost: { credits: 3 },
			data: [
				{
					input: { first_name: 'John', last_name: 'Snow' },
					custom: {},
					contact_info: {
						work_emails: [
							{ email: 'john.snow@fullenrich.com', status: 'DELIVERABLE' },
						],
					},
				},
			],
		};
		respond([402, partial]);
		await expect(
			api.contacts.getEnrichment({ enrichment_id: ENRICHMENT_ID }),
		).resolves.toEqual(partial);
		jest.restoreAllMocks();
		respond([402, { ...partial, data: [] }]);
		await expect(
			api.contacts.getReverseLookup({ enrichment_id: ENRICHMENT_ID }),
		).resolves.toEqual({ ...partial, data: [] });
	});

	it('raises a 402 that is not a result, without the enrichment id', async () => {
		respond([
			402,
			{
				code: 'error.credits.insufficient',
				message: `Not enough credits for ${ENRICHMENT_ID}`,
			},
		]);
		const error = await rejection(
			api.contacts.getEnrichment({ enrichment_id: ENRICHMENT_ID }),
		);
		expect(error.status).toBe(402);
		expect(error.message).toBe(
			'FullEnrich 402: Not enough credits for [REDACTED]',
		);
		expect(JSON.stringify(error)).not.toContain(ENRICHMENT_ID);
		await expect(errorHandlers.BAD_REQUEST_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('cancels an enrichment with no body', async () => {
		const answer = {
			id: ENRICHMENT_ID,
			name: 'Sales Operations in London',
			status: 'CANCELED',
			cost: { credits: 0 },
		};
		const seen = respond([200, answer]);
		await expect(
			api.contacts.cancelEnrichment({
				enrichment_id: ENRICHMENT_ID,
				subAccountId: SUB_ACCOUNT_ID,
			}),
		).resolves.toEqual(answer);
		const call = only(seen);
		expect(call.body).toBeUndefined();
		expect(call.headers.get('sub-account-id')).toBe(SUB_ACCOUNT_ID);
	});
});

describe('search paging', () => {
	it('pages people by offset and companies by search_after', async () => {
		const cursor =
			'WzE1LjUzNDU2MywiYjQ5MDBiYmQtOTg5MS01Mzk1LWIyODUtOWEyOGNiZThjOTM3Il0=';
		const seen = respond(
			[200, { people: [], metadata: { search_after: cursor } }],
			[200, { companies: [] }],
		);
		await api.people.search({
			current_company_domains: [{ value: 'fullenrich.com' }],
			offset: 10_000,
			limit: 100,
		});
		await api.companies.search({
			keywords: [{ value: 'contact enrichment' }],
			search_after: cursor,
			limit: 20,
		});
		expect(seen.map((call) => call.body)).toEqual([
			{
				current_company_domains: [{ value: 'fullenrich.com' }],
				offset: 10_000,
				limit: 100,
			},
			{
				keywords: [{ value: 'contact enrichment' }],
				search_after: cursor,
				limit: 20,
			},
		]);
	});

	it('refuses a limit over 100 or an offset over 10,000, with no call', async () => {
		const seen = respond([200, {}]);
		await expect(api.people.search({ limit: 101 })).rejects.toThrow(
			/Invalid input for fullenrich people\.search/,
		);
		await expect(api.companies.search({ offset: 10_001 })).rejects.toThrow(
			/Invalid input for fullenrich companies\.search/,
		);
		expect(seen).toHaveLength(0);
	});
});

describe('lookups and sub-accounts', () => {
	it('needs an identifier the API can match on', async () => {
		const seen = respond([200, {}]);
		await expect(
			api.people.lookup({ person_name: 'Enzo Romera' }),
		).rejects.toThrow(/needs at least one of/);
		await expect(api.companies.lookup({})).rejects.toThrow(
			/needs at least one of/,
		);
		await expect(
			api.subAccounts.update({ sub_account_id: SUB_ACCOUNT_ID }),
		).rejects.toThrow(/needs at least one of: name, archived/);
		expect(seen).toHaveLength(0);
	});

	it('looks a person up by name and company, and archives a sub-account', async () => {
		const seen = respond([200, { people: [] }], [200, { archived: true }]);
		await api.people.lookup({
			person_name: 'Enzo Romera',
			company_domain: 'fullenrich.com',
		});
		await api.subAccounts.update({
			sub_account_id: SUB_ACCOUNT_ID,
			archived: true,
		});
		expect(seen.map((call) => call.body)).toEqual([
			{ person_name: 'Enzo Romera', company_domain: 'fullenrich.com' },
			{ archived: true },
		]);
	});
});

describe('errors', () => {
	it('raises the documented error body without the key', async () => {
		respond([401, { code: 'error.unauthorized', message: 'Invalid API key' }]);
		const error = await rejection(api.account.getCredits({}));
		expect(error.status).toBe(401);
		expect(error.message).toBe('FullEnrich 401: Invalid API key');
		expect(error.request.headers).toBeUndefined();
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('scrubs the emails sent from an error message', async () => {
		respond([
			400,
			{
				code: 'error.input.invalid',
				message: 'john.snow@fullenrich is not a valid email',
			},
		]);
		const error = await rejection(
			api.contacts.reverseLookup({
				name: 'Corsair test',
				data: [{ email: 'john.snow@fullenrich' }],
			}),
		);
		expect(error.message).toBe(
			'FullEnrich 400: [REDACTED] is not a valid email',
		);
	});

	it('retries a 5xx for a lookup but not for a job that could charge twice', async () => {
		respond([500, { code: 'error.internal', message: 'Internal error' }]);
		const read = await rejection(
			makeFullEnrichRequest(
				{ key: KEY },
				{ method: 'POST', path: '/people/search', body: { limit: 1 } },
			),
		);
		await expect(errorHandlers.SERVER_ERROR.handler(read)).resolves.toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		for (const path of [
			'/contact/enrich/bulk',
			'/contact/reverse/email/bulk',
		]) {
			const job = await rejection(
				makeFullEnrichRequest(
					{ key: KEY },
					{ method: 'POST', path, body: { name: 'x', data: [] } },
				),
			);
			expect(job.status).toBe(500);
			await expect(errorHandlers.SERVER_ERROR.handler(job)).resolves.toEqual({
				maxRetries: 0,
			});
		}
		const cancel = await rejection(
			makeFullEnrichRequest(
				{ key: KEY },
				{
					method: 'POST',
					path: '/contact/enrich/bulk/{enrichment_id}/cancel',
					pathParameters: { enrichment_id: ENRICHMENT_ID },
				},
			),
		);
		await expect(errorHandlers.SERVER_ERROR.handler(cancel)).resolves.toEqual({
			maxRetries: 0,
		});
	});

	it('does not retry a 429 again after core', async () => {
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
