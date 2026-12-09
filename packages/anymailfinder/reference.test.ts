// Hand-written wire tests: literal URLs, the raw-key Authorization header and
// JSON bodies, with answers in the shapes of Anymail Finder's API docs
// (anymailfinder.com/email-finder-api/docs, API 5.1, read 2026-12-08) and of
// live answers that day.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeAnymailFinderRequest } from './client';
import { anymailfinderOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { anymailfinder } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'amfTestKey7d2c9e4b1a8f6c3e';
const BASE = 'https://api.anymailfinder.com/v5.1';
const api = createCorsair({ plugins: [anymailfinder({ key: KEY })] })
	.anymailfinder.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: URL;
	method?: string;
	headers: Headers;
	// `unknown` because a JSON body is checked field by field.
	body: unknown;
};

// `unknown` because each case answers its own JSON body.
type Answer = [number, unknown];

/** Answers each request with the next answer (the last one repeats). */
function respond(...answers: Answer[]): Seen[] {
	const seen: Seen[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		seen.push({
			url: new URL(String(input)),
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
			headers: { 'Content-Type': 'application/json; charset=utf-8' },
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

const SEARCH = {
	counts: {
		failed: 0,
		found_unknown: 0,
		found_valid: 0,
		not_found: 0,
		total: 2,
	},
	created_at: '2026-12-08T22:35:40.000Z',
	credits_needed: 0,
	decision_maker_category: null,
	file_name: 'tech_ceos',
	id: 'blk_123a4b5c',
	paid: true,
	started_running_at: null,
	status: 'queued',
};
const GEO_SEARCH = {
	counts: {
		failed: 0,
		found_unknown: 0,
		found_valid: 0,
		not_found: 0,
		total: 0,
	},
	created_at: '2026-12-08T22:40:00.000Z',
	credits_needed: 0,
	file_name: 'restaurants_in_new_york',
	find_company_emails: true,
	find_decision_maker_categories: ['ceo'],
	id: 'blk_9x8y7z6w',
	latitude: 40.7127753,
	longitude: -74.0059728,
	paid: false,
	query: 'restaurants',
	radius_km: 1,
	result_limit: 10,
	started_running_at: null,
	status: 'extraction_queued',
};
// A json_obj download as it came live (2026-12-08), the address replaced.
const ROWS = [
	{ email_type: 'invalid', valid_email_only: '', email: 'support@example.com' },
];
const PERSON = {
	credits_charged: 1,
	email: 'john.doe@microsoft.com',
	email_status: 'valid',
	input: { domain: 'microsoft.com', full_name: 'John Doe' },
	mx_domain: 'outlook.com',
	mx_host: 'microsoft-com.mail.protection.outlook.com',
	person_company_name: null,
	person_full_name: null,
	person_job_title: null,
	valid_email: 'john.doe@microsoft.com',
};

// Each operation's docs example on the wire: method, URL, query and answer.
const WIRE: Record<string, [string, string, Record<string, string>, Answer]> = {
	'account.getCredits': [
		'GET',
		`${BASE}/account`,
		{},
		[200, { credits_left: 8698, email: 'owner@example.com' }],
	],
	'emails.findPerson': ['POST', `${BASE}/find-email/person`, {}, [200, PERSON]],
	'emails.findCompany': [
		'POST',
		`${BASE}/find-email/company`,
		{},
		[
			200,
			{
				credits_charged: 1,
				email_status: 'valid',
				emails: ['info@microsoft.com'],
				input: { domain: 'microsoft.com', email_type: 'generic' },
				mx_domain: 'outlook.com',
				mx_host: 'microsoft-com.mail.protection.outlook.com',
				valid_emails: ['info@microsoft.com'],
			},
		],
	],
	'emails.findDecisionMaker': [
		'POST',
		`${BASE}/find-email/decision-maker`,
		{},
		[
			200,
			{
				credits_charged: 2,
				decision_maker_category: 'ceo',
				email: 'satyan@microsoft.com',
				email_status: 'valid',
				input: { domain: 'microsoft.com', decision_maker_category: ['ceo'] },
				mx_domain: 'outlook.com',
				mx_host: 'microsoft-com.mail.protection.outlook.com',
				person_first_name: 'Satya',
				person_full_name: 'Satya Nadella',
				person_job_title: 'Chairman and CEO',
				person_last_name: 'Nadella',
				person_linkedin_url: 'https://www.linkedin.com/in/satyanadella/',
				valid_email: 'satyan@microsoft.com',
			},
		],
	],
	'emails.verify': [
		'POST',
		`${BASE}/verify-email`,
		{},
		[
			200,
			{
				credits_charged: 0.2,
				email_status: 'valid',
				input: { email: 'john.doe@microsoft.com' },
				mx_domain: 'google.com',
				mx_host: 'aspmx.l.google.com',
			},
		],
	],
	'emails.reverseLookup': [
		'POST',
		`${BASE}/reverse-email-lookup`,
		{},
		[
			200,
			{
				credits_charged: 2,
				input: { email: 'satyan@microsoft.com' },
				person_company_name: 'Microsoft',
				person_full_name: 'Satya Nadella',
				person_job_title: 'Chairman and CEO',
				person_linkedin_url: 'https://www.linkedin.com/in/satyanadella',
				person_status: 'found',
			},
		],
	],
	'emails.reportBad': [
		'POST',
		`${BASE}/report/bad-email`,
		{},
		[200, { input: { email: 'john.doe@microsoft.com' } }],
	],
	'bulkSearches.create': ['POST', `${BASE}/bulk/json`, {}, [200, SEARCH]],
	'bulkSearches.get': [
		'GET',
		`${BASE}/bulk/blk_123a4b5c`,
		{},
		[200, { ...SEARCH, status: 'completed' }],
	],
	'bulkSearches.download': [
		'GET',
		`${BASE}/bulk/blk_123a4b5c/download`,
		{ download_as: 'json_obj', preview_only: 'true' },
		[200, ROWS],
	],
	'geoLeads.create': ['POST', `${BASE}/geo-lead`, {}, [200, GEO_SEARCH]],
	'geoLeads.get': [
		'GET',
		`${BASE}/geo-lead/blk_9x8y7z6w`,
		{},
		[200, { ...GEO_SEARCH, status: 'completed' }],
	],
	'geoLeads.download': [
		'GET',
		`${BASE}/geo-lead/blk_9x8y7z6w/download`,
		{ download_as: 'json_obj', preview_only: 'true' },
		[200, ROWS],
	],
};

describe('every operation', () => {
	it('has a wire case', () => {
		expect(Object.keys(WIRE).sort()).toEqual(
			anymailfinderOperations.map((operation) => operation.id).sort(),
		);
	});

	it.each(Object.entries(WIRE))(
		'%s sends its docs example with the raw key in Authorization',
		async (id, [method, url, query, answer]) => {
			const seen = respond(answer);
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(api, id)(args);
			const call = only(seen);
			expect([call.method, `${call.url.origin}${call.url.pathname}`]).toEqual([
				method,
				url,
			]);
			expect(call.headers.get('authorization')).toBe(KEY);
			expect(Object.fromEntries(call.url.searchParams)).toEqual(query);
			expect(call.body).toEqual(method === 'POST' ? args : undefined);
			expect(result).toEqual(answer[1]);
		},
	);

	it('waits up to 180 seconds for the real-time searches only', () => {
		const waits = Object.fromEntries(
			anymailfinderOperations
				.filter((operation) => operation.timeoutMs !== undefined)
				.map((operation) => [operation.id, operation.timeoutMs]),
		);
		expect(waits).toEqual({
			'emails.findCompany': 180_000,
			'emails.findDecisionMaker': 180_000,
			'emails.findPerson': 180_000,
			'emails.reverseLookup': 180_000,
			'emails.verify': 180_000,
		});
	});
});

describe('find person', () => {
	it('takes a LinkedIn URL alone, or a name with a company', async () => {
		const seen = respond([200, PERSON]);
		await api.emails.findPerson({
			linkedin_url: 'https://www.linkedin.com/in/satyanadella/',
		});
		await api.emails.findPerson({
			first_name: 'John',
			last_name: 'Doe',
			company_name: 'Microsoft',
		});
		expect(seen.map((call) => call.body)).toEqual([
			{ linkedin_url: 'https://www.linkedin.com/in/satyanadella/' },
			{ first_name: 'John', last_name: 'Doe', company_name: 'Microsoft' },
		]);
	});

	it.each([
		[{ full_name: 'John Doe' }, 'pass linkedin_url, or a name'],
		[{ domain: 'microsoft.com' }, 'pass linkedin_url, or a name'],
		[
			{ first_name: 'John', domain: 'microsoft.com' },
			'pass first_name and last_name together',
		],
		[{}, 'pass linkedin_url, or a name'],
	])('refuses %j with no call', async (input, reason) => {
		const seen = respond([200, PERSON]);
		await expect(api.emails.findPerson(input)).rejects.toThrow(
			`Invalid input for anymailfinder emails.findPerson: ${reason}`,
		);
		expect(seen).toHaveLength(0);
	});

	it('takes full_name with a lone first_name (the pairing applies without full_name)', async () => {
		const seen = respond([200, PERSON]);
		const input = {
			full_name: 'John Doe',
			first_name: 'John',
			domain: 'microsoft.com',
		};
		await api.emails.findPerson(input);
		expect(only(seen).body).toEqual(input);
	});

	it('returns a miss as a result with null fields', async () => {
		const miss = {
			...PERSON,
			credits_charged: 0,
			email: null,
			email_status: 'not_found',
			mx_domain: null,
			mx_host: null,
			valid_email: null,
		};
		respond([200, miss]);
		await expect(
			api.emails.findPerson({ full_name: 'John Doe', domain: 'microsoft.com' }),
		).resolves.toEqual(miss);
	});
});

describe('closed inputs', () => {
	it.each([
		[
			'emails.verify',
			{ email: 'a@microsoft.com', webhook_url: 'https://x.test' },
		],
		['emails.findCompany', { domain: 'microsoft.com', bogus: 1 }],
		['emails.findCompany', {}],
		[
			'emails.findDecisionMaker',
			{ domain: 'microsoft.com', decision_maker_category: [] },
		],
		['emails.findDecisionMaker', { decision_maker_category: ['ceo'] }],
		['emails.verify', { email: 'not-an-email' }],
		['emails.reportBad', { email: 'a@microsoft.com' }],
		[
			'geoLeads.create',
			{ ...(docs.apiExamples['geoLeads.create']?.args ?? {}), radius_km: 26 },
		],
		['bulkSearches.get', { searchId: '../account' }],
		['bulkSearches.download', { searchId: 'blk_1', download_as: 'xlsx' }],
	])('%s refuses %j with no call', async (id, input) => {
		const seen = respond([200, {}]);
		await expect(endpointFor(api, id)(input)).rejects.toThrow(
			`Invalid input for anymailfinder ${id}`,
		);
		expect(seen).toHaveLength(0);
	});
});

describe('bulk searches', () => {
	const DATA = [
		['domain', 'first', 'last', 'email'],
		['microsoft.com', 'Bill', 'Gates', 'b@microsoft.com'],
	];

	it.each([
		[{ email_field_index: 3 }],
		[{ domain_field_index: 0 }],
		[{ domain_field_index: 0, decision_maker_category: ['finance', 'ceo'] }],
		[
			{
				domain_field_index: 0,
				first_name_field_index: 1,
				last_name_field_index: 2,
			},
		],
		[{ linkedin_url_field_index: 0, has_header: false }],
	])('starts a search that maps %j', async (mapping) => {
		const seen = respond([200, SEARCH]);
		await api.bulkSearches.create({ data: DATA, ...mapping });
		expect(only(seen).body).toEqual({ data: DATA, ...mapping });
	});

	it.each([
		[{}, 'map the columns to search'],
		[
			{ email_field_index: 3, domain_field_index: 0 },
			'a verification bulk maps email_field_index only',
		],
		[
			{ email_field_index: 3, decision_maker_category: ['ceo'] },
			'a verification bulk maps email_field_index only',
		],
		[
			{ full_name_field_index: 1, decision_maker_category: ['ceo'] },
			'decision_maker_category needs domain_field_index',
		],
		[
			{ first_name_field_index: 1, last_name_field_index: 2 },
			'a name column needs domain_field_index',
		],
		[
			{ domain_field_index: 0, first_name_field_index: 1 },
			'map first_name_field_index and last_name_field_index together',
		],
		[
			{ domain_field_index: 4 },
			'domain_field_index is past the last column of the first row (4 columns)',
		],
	])('refuses the mapping %j with no call', async (mapping, reason) => {
		const seen = respond([200, SEARCH]);
		await expect(
			api.bulkSearches.create({ data: DATA, ...mapping }),
		).rejects.toThrow(
			`Invalid input for anymailfinder bulkSearches.create: ${reason}`,
		);
		expect(seen).toHaveLength(0);
	});

	it('refuses a table without a header row past 100,000 rows, with no call', async () => {
		const seen = respond([200, SEARCH]);
		const data = Array.from({ length: 100_001 }, () => ['microsoft.com']);
		await expect(
			api.bulkSearches.create({
				data,
				has_header: false,
				domain_field_index: 0,
			}),
		).rejects.toThrow(
			'Invalid input for anymailfinder bulkSearches.create: a table without a header row can have at most 100,000 rows',
		);
		expect(seen).toHaveLength(0);
	});

	it('refuses download rows that are not objects (json_obj) or lists of cells (json_arr)', async () => {
		respond([200, [1, 2]]);
		await expect(
			api.bulkSearches.download({ searchId: 'blk_123a4b5c' }),
		).rejects.toThrow('answered with row 0 that is not an object');
		jest.restoreAllMocks();
		respond([200, ROWS]);
		await expect(
			api.geoLeads.download({
				searchId: 'blk_9x8y7z6w',
				download_as: 'json_arr',
			}),
		).rejects.toThrow('answered with row 0 that is not a list of cells');
		jest.restoreAllMocks();
		respond([200, []]);
		await expect(
			api.bulkSearches.download({ searchId: 'blk_123a4b5c' }),
		).resolves.toEqual([]);
	});

	it('downloads JSON objects by default, lists on request, with the row filters', async () => {
		const lists = [
			['email_type', 'valid_email_only', 'email'],
			['invalid', '', 'support@example.com'],
		];
		const seen = respond([200, ROWS], [200, lists]);
		await expect(
			api.bulkSearches.download({ searchId: 'blk_123a4b5c' }),
		).resolves.toEqual(ROWS);
		await expect(
			api.bulkSearches.download({
				searchId: 'blk_123a4b5c',
				download_as: 'json_arr',
				not_found: '0',
				partially_verified: '0',
				format: 'company-one-email-per-line',
				file_name_column_name: 'list',
			}),
		).resolves.toEqual(lists);
		expect(
			seen.map((call) => Object.fromEntries(call.url.searchParams)),
		).toEqual([
			{ download_as: 'json_obj' },
			{
				download_as: 'json_arr',
				not_found: '0',
				partially_verified: '0',
				format: 'company-one-email-per-line',
				file_name_column_name: 'list',
			},
		]);
	});

	it('raises a not-yet-paid verification download as a 400 with its reason', async () => {
		// Live 2026-12-08: a verification bulk refuses preview_only this way.
		respond([
			400,
			{
				error: 'bad_request',
				input: {},
				message: 'Pay for this verification to download the results.',
			},
		]);
		const error = await rejection(
			api.bulkSearches.download({
				searchId: 'blk_rvdk80or',
				preview_only: 'true',
			}),
		);
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Anymail Finder 400: Pay for this verification to download the results.',
		);
	});
});

describe('errors', () => {
	it.each([
		[
			401,
			{
				error: 'unauthorized',
				message:
					'Invalid API key. Copy it again from https://app.anymailfinder.com/settings/api (if you regenerated it, use the new one).',
			},
		],
		[
			402,
			{
				error: 'upgrade_needed',
				message:
					'Your account does not have enough credits. Purchase more at https://app.anymailfinder.com/purchase.',
			},
		],
		[
			404,
			{
				error: 'not_found',
				message: 'The requested resource could not be found.',
			},
		],
	])(
		'raises a %s with its message and without the key',
		async (status, answer) => {
			respond([status, answer]);
			const error = await rejection(
				api.bulkSearches.get({ searchId: 'blk_123a4b5c' }),
			);
			expect(error.status).toBe(status);
			expect(error.message).toBe(`Anymail Finder ${status}: ${answer.message}`);
			expect(error.request.headers).toBeUndefined();
			expect(JSON.stringify(error)).not.toContain(KEY);
		},
	);

	it('scrubs the sent email from a 400 that echoes the input', async () => {
		respond([
			400,
			{
				error: 'bad_request',
				input: { email: 'lead.person@microsoft.com' },
				message: 'Could not verify lead.person@microsoft.com.',
			},
		]);
		const error = await rejection(
			api.emails.verify({ email: 'lead.person@microsoft.com' }),
		);
		expect(error.message).toBe(
			'Anymail Finder 400: Could not verify [REDACTED].',
		);
		expect(JSON.stringify(error)).not.toContain('lead.person@microsoft.com');
	});

	it('scrubs a one-character name and the exact coordinates sent', async () => {
		respond([
			400,
			{ error: 'bad_request', message: 'No person named Q at microsoft.com' },
		]);
		const person = await rejection(
			api.emails.findPerson({ full_name: 'Q', domain: 'microsoft.com' }),
		);
		expect(person.message).toBe(
			'Anymail Finder 400: No person named [REDACTED] at [REDACTED]',
		);
		jest.restoreAllMocks();
		respond([
			400,
			{
				error: 'bad_request',
				message: 'No places near 40.7127753, -74.0059728',
			},
		]);
		const geo = await rejection(
			endpointFor(
				api,
				'geoLeads.create',
			)(docs.apiExamples['geoLeads.create']?.args ?? {}),
		);
		expect(geo.message).toBe(
			'Anymail Finder 400: No places near [REDACTED], [REDACTED]',
		);
		expect(JSON.stringify(geo)).not.toContain('40.7127753');
	});

	it('scrubs sent coordinates echoed as JSON numbers, keeping other numbers', async () => {
		respond([
			400,
			{
				error: 'bad_request',
				message: 'No places found',
				// `input` is dropped whole; another field echoing them still loses them.
				details: { latitude: 40.7127753, longitude: -74.0059728, radius_km: 1 },
			},
		]);
		const error = await rejection(
			endpointFor(
				api,
				'geoLeads.create',
			)(docs.apiExamples['geoLeads.create']?.args ?? {}),
		);
		expect(error.body).toMatchObject({
			details: {
				latitude: '[REDACTED]',
				longitude: '[REDACTED]',
				radius_km: 1,
			},
		});
	});

	it('keeps the status when a validation location is not text', async () => {
		respond([
			422,
			{
				detail: [
					{ loc: ['body', { toString: 'not a function' }], msg: 'is invalid' },
				],
			},
		]);
		const error = await rejection(api.account.getCredits({}));
		expect(error.status).toBe(422);
		expect(error.message).toBe('Anymail Finder 422: [REDACTED]: is invalid');
	});

	it('refuses a key a header cannot carry, without quoting it', async () => {
		const seen = respond([200, {}]);
		const broken = createCorsair({
			plugins: [anymailfinder({ key: `${KEY}\nX-Other: 1` })],
		}).anymailfinder.api;
		const failure = broken.account
			.getCredits({})
			.catch((error: Error) => error);
		const error = await failure;
		expect(error).toBeInstanceOf(Error);
		expect((error as Error).message).toBe(
			'Anymail Finder api_key has a space, line break or non-ASCII character; copy the key again from app.anymailfinder.com/settings/api.',
		);
		expect(seen).toHaveLength(0);
	});
});

describe('retries', () => {
	it('retries a 5xx for searches and reads, never for a search start or a report', async () => {
		respond([503, { error: 'unavailable', message: 'Service unavailable' }]);
		for (const [method, path, retried] of [
			['GET', '/account', true],
			['POST', '/find-email/person', true],
			['POST', '/verify-email', true],
			['POST', '/bulk/json', false],
			['POST', '/geo-lead', false],
			['POST', '/report/bad-email', false],
		] as const) {
			const error = await rejection(
				makeAnymailFinderRequest(
					{ key: KEY },
					{ method, path, ...(method === 'POST' ? { body: {} } : {}) },
				),
			);
			expect(error.status).toBe(503);
			await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual(
				retried
					? { maxRetries: 2, retryStrategy: 'exponential_backoff' }
					: { maxRetries: 0 },
			);
		}
	});

	it('does not retry a 429 again after core', async () => {
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
