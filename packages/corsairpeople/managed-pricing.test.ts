import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { corsairpeople } from './index';

// Calls through the path customers use: createCorsair with Hub configured. Core asks Hub for Corsair's key,
// so this checks what Hub is asked, what the provider receives, what the caller gets back and the usage Hub
// is told. Provider replies follow the provider's documented responses.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.blitz-api.ai/';

const fairUsage = {
	records_used: 1,
	records_remaining: 9913547,
	next_reset_at: '2026-09-29T10:25:23.155Z',
	rate_limit: { requests_per_second: 10, remaining_this_second: 9 },
	request_id: '019bae09-0055-7441-b2ea-16086e499219',
};

const personReply = {
	found: true,
	person: {
		first_name: 'Jane',
		last_name: 'Doe',
		full_name: 'Jane Doe',
		headline: 'Head of Sales Development | @Example Corp',
		about_me: null,
		location: {
			city: null,
			state_code: 'NY',
			country_code: 'US',
			continent: 'North America',
			postal_code: null,
			street_address: null,
		},
		linkedin_url: 'https://www.linkedin.com/in/jane-doe',
		connections_count: 500,
		profile_picture_url: null,
		experiences: [
			{
				company_name: 'Example Corp',
				job_title: 'Head of Sales Development',
				company_linkedin_url: 'https://www.linkedin.com/company/example-corp',
				company_linkedin_id: '123456',
				company_domain: 'example.com',
				job_description: null,
				job_start_date: '2025-05-01',
				job_end_date: null,
				job_is_current: true,
				job_duration_months: 19,
				job_contract_type: null,
				job_work_arrangement: null,
				job_location: { city: null, state_code: null, country_code: null },
			},
		],
		education: [],
		skills: [],
		certifications: [],
	},
	fair_usage: fairUsage,
};

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider call with its own JSON shape.
function mockNetwork(
	providerReply: unknown,
	hubExtra: Record<string, unknown> = {},
	providerStatus = 200,
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(
			input instanceof Request
				? input.url
				: input instanceof URL
					? input
					: input,
		);
		const raw = init?.body;
		sent.push({
			url,
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
			headers: new Headers(init?.headers),
		});
		// `unknown` because each route answers its own JSON shape.
		let body: unknown = {};
		let status = 200;
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'hub-minted-key', expires_in: 300, ...hubExtra };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: [] };
		} else if (url.startsWith(PROVIDER)) {
			body = providerReply;
			status = providerStatus;
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
	return {
		toHub: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/credentials')),
		outcomes: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/usage/outcome')),
		toProvider: () => sent.filter((s) => s.url.startsWith(PROVIDER)),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'corsairpeople', 'default');
	const corsair = createCorsair({
		plugins: [corsairpeople()],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB_URL,
			// A ck_dev_ key would otherwise start the dev tunnel, whose background retries outlive the test.
			tunnel: false,
		},
	});
	return { corsair, testDb };
}

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('corsairpeople', () => {
	it('asks Hub for a key for the operation and sends the lookup with it', async () => {
		const net = mockNetwork(personReply);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.corsairpeople.api.people.enrich({
				linkedin_url: 'https://www.linkedin.com/in/jane-doe',
			});
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'corsairpeople',
					operation: 'people.enrich',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe(`${PROVIDER}v2/enrichment/person`);
			expect(calls[0]?.headers.get('x-api-key')).toBe('hub-minted-key');
			expect(calls[0]?.body).toEqual({
				person_linkedin_url: 'https://www.linkedin.com/in/jane-doe',
			});
		} finally {
			testDb.cleanup();
		}
	});

	it('returns the person with the records used, and none of the provider account', async () => {
		mockNetwork(personReply);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairpeople.api.people.findByEmail({
				email: 'jane.doe@example.com',
			});
			expect(result.found).toBe(true);
			expect(result.person?.full_name).toBe('Jane Doe');
			expect(result.usage).toEqual({ records: 1 });
			const text = JSON.stringify(result);
			expect(text).not.toMatch(/fair_usage|records_remaining|request_id/);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the records used, so a hit is billed and a miss is free', async () => {
		const net = mockNetwork(
			{ found: false, fair_usage: { ...fairUsage, records_used: 0 } },
			{ usage_path: 'usage.records' },
		);
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairpeople.api.people.enrich({
				linkedin_url: 'https://www.linkedin.com/in/nobody',
			});
			expect(result).toEqual({
				found: false,
				person: null,
				usage: { records: 0 },
			});
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'succeeded', usage: { units: 0 } }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('finds a work email and leaves out the mail servers', async () => {
		mockNetwork({
			found: true,
			email: 'jane@example.com',
			mx: [{ priority: 1, host: 'aspmx.l.google.com' }],
			all_emails: [
				{
					email: 'jane@example.com',
					job_order_in_profile: 1,
					company_linkedin_url: 'https://www.linkedin.com/company/example-corp',
					email_domain: 'example.com',
					mx: [{ priority: 1, host: 'aspmx.l.google.com' }],
				},
			],
			fair_usage: fairUsage,
		});
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairpeople.api.people.findWorkEmail({
				linkedin_url: 'https://www.linkedin.com/in/jane-doe',
			});
			expect(result).toEqual({
				found: true,
				email: 'jane@example.com',
				all_emails: [
					{
						email: 'jane@example.com',
						company_linkedin_url:
							'https://www.linkedin.com/company/example-corp',
						email_domain: 'example.com',
					},
				],
				usage: { records: 1 },
			});
		} finally {
			testDb.cleanup();
		}
	});

	it('enriches a company without its mail servers', async () => {
		const net = mockNetwork({
			found: true,
			company: {
				linkedin_url: 'https://www.linkedin.com/company/example-corp',
				name: 'Example Corp',
				industry: 'Software',
				size: '11-50',
				domain: 'example.com',
				mx: [{ priority: 1, host: 'aspmx.l.google.com' }],
			},
			fair_usage: fairUsage,
		});
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairpeople.api.companies.enrich({
				linkedin_url: 'https://www.linkedin.com/company/example-corp',
			});
			expect(net.toProvider()[0]?.body).toEqual({
				company_linkedin_url: 'https://www.linkedin.com/company/example-corp',
			});
			expect(result.company).toEqual(
				expect.objectContaining({
					name: 'Example Corp',
					domain: 'example.com',
				}),
			);
			expect(result.company).not.toHaveProperty('mx');
		} finally {
			testDb.cleanup();
		}
	});

	it('lists employees a page at a time, sending only the filters given', async () => {
		const net = mockNetwork({
			company_linkedin_url: 'https://www.linkedin.com/company/example-corp',
			max_results: 10,
			results_length: 1,
			page: 2,
			total_pages: 4,
			results: [personReply.person],
			fair_usage: fairUsage,
		});
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.corsairpeople.api.companies.listEmployees({
				company_linkedin_url: 'https://www.linkedin.com/company/example-corp',
				job_level: ['VP'],
				page: 2,
			});
			expect(net.toProvider()[0]?.body).toEqual({
				company_linkedin_url: 'https://www.linkedin.com/company/example-corp',
				job_level: ['VP'],
				max_results: 10,
				page: 2,
			});
			expect(result).toEqual(
				expect.objectContaining({
					page: 2,
					total_pages: 4,
					usage: { records: 1 },
				}),
			);
			expect(result.results).toHaveLength(1);
		} finally {
			testDb.cleanup();
		}
	});

	it("speaks as Corsair People in errors, without the provider's name or host", async () => {
		mockNetwork(
			{
				success: false,
				message: 'BlitzAPI: Fair Use limit reached.',
				fair_usage: fairUsage,
			},
			{},
			402,
		);
		const { corsair, testDb } = await createClient();
		try {
			const error = (await corsair.corsairpeople.api.people
				.enrich({ linkedin_url: 'https://www.linkedin.com/in/jane-doe' })
				.catch((e: unknown) => e)) as Error & { url?: string };
			expect(error.message).toMatch(/^Corsair People HTTP 402/);
			expect(
				JSON.stringify({ message: error.message, url: error.url }),
			).not.toMatch(/blitz/i);
		} finally {
			testDb.cleanup();
		}
	});
});
