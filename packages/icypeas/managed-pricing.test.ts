import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { icypeas } from './index';

// A call on Corsair's Icypeas account, through the path customers use:
// createCorsair with Hub configured. Core asks Hub for the key itself and never
// runs the plugin's keyBuilder, so this checks what Hub is asked, what Icypeas
// receives, and what Hub is told when a lookup finds nothing.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://app.icypeas.com/api/';

// The job kinds proposed for Hub: an email search starts a job whose id is
// item._id, and results.list with that id reads it back.
const KINDS = [
	{
		plugin: 'icypeas',
		operation: 'emails.search',
		role: 'start',
		id_path: 'item._id',
		status_operation: 'results.list',
	},
	{
		plugin: 'icypeas',
		operation: 'results.list',
		role: 'status',
		id_arg: 'id',
		status_path: 'items.0.status',
	},
];

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

// `unknown` because each test answers the provider calls with its own JSON.
function mockNetwork(
	providerReply: (path: string) => unknown,
	hubExtra: Record<string, unknown> = {},
) {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input instanceof Request ? input.url : input);
		const raw = init?.body;
		sent.push({
			url,
			body: typeof raw === 'string' && raw ? JSON.parse(raw) : {},
			headers: new Headers(init?.headers),
		});
		// `unknown` because each route answers its own JSON shape.
		let body: unknown = { job: { id: 'mpj_1', status: 'running' } };
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'icy-hub-minted-key', expires_in: 300, ...hubExtra };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: KINDS };
		} else if (url.startsWith(PROVIDER)) {
			body = providerReply(url.slice(PROVIDER.length - 1).split('?')[0] ?? '');
		}
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json' },
		});
	});
	const to = (suffix: string) => sent.filter((s) => s.url.endsWith(suffix));
	return {
		toHub: () => to('/managed-pricing/credentials'),
		outcomes: () => to('/managed-pricing/usage/outcome'),
		jobStarts: () => to('/managed-pricing/jobs'),
		jobReports: () => to('/managed-pricing/jobs/report'),
		toProvider: () => sent.filter((s) => s.url.startsWith(PROVIDER)),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'icypeas', 'default');
	const corsair = createCorsair({
		plugins: [icypeas({ authType: 'managed_pricing' })],
		database: testDb.db,
		kek: process.env.CORSAIR_KEK ?? '0123456789abcdef0123456789abcdef',
		hub: {
			projectApiKey: 'ck_dev_test',
			signingSecret: 'signing-secret',
			apiUrl: HUB_URL,
			// A ck_dev_ key would otherwise start the dev tunnel, whose
			// background retries outlive the test.
			tunnel: false,
		},
	});
	return { corsair, testDb };
}

// What Icypeas answers a phone search that finds no one (seen live
// 2026-12-12): HTTP 200 with status NOT_FOUND. Icypeas charges nothing for it.
const PHONE_MISS = {
	success: true,
	status: 'NOT_FOUND',
	phones: [],
	searchId: 'hG5maqIBqeDEFxzXma-U',
};

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('icypeas on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to Icypeas', async () => {
		const net = mockNetwork(() => PHONE_MISS);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.icypeas.api.phones.search({ email: 'jane@acme.test' });
			expect(net.toHub()[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'icypeas',
					operation: 'phones.search',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.url).toBe(`${PROVIDER}sync/phone-search`);
			expect(calls[0]?.headers.get('authorization')).toBe('icy-hub-minted-key');
		} finally {
			testDb.cleanup();
		}
	});

	it('keeps the status a miss answers with, so Hub can give the charge back', async () => {
		const net = mockNetwork(() => PHONE_MISS, {
			failed_when: { path: 'status', equals: 'NOT_FOUND' },
		});
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.icypeas.api.phones.search({
				email: 'jane@acme.test',
			});
			expect(result).toEqual(expect.objectContaining({ status: 'NOT_FOUND' }));
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('gives the charge back for an empty lead-database page', async () => {
		const net = mockNetwork(() => ({ success: true, leads: [], total: 0 }), {
			failed_when: { path: 'leads', empty: true },
		});
		const { corsair, testDb } = await createClient();
		try {
			await corsair.icypeas.api.people.find({ query: {} });
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('sends a page size of 50 when a lead-database call leaves it out', async () => {
		// Left out, Icypeas returns 100 rows (2 credits), seen live 2026-12-12.
		const net = mockNetwork(() => ({ success: true, leads: [], total: 0 }));
		const { corsair, testDb } = await createClient();
		try {
			await corsair.icypeas.api.people.find({ query: {} });
			await corsair.icypeas.api.companies.find({
				query: {},
				pagination: { token: 'next-page' },
			});
			await corsair.icypeas.api.people.find({
				query: {},
				pagination: { token: 'next-page', size: 20 },
			});
			const sent = net.toProvider().map((call) => call.body.pagination);
			expect(sent).toEqual([
				{ size: 50 },
				{ token: 'next-page', size: 50 },
				{ token: 'next-page', size: 20 },
			]);
		} finally {
			testDb.cleanup();
		}
	});

	it('treats an out-of-credits answer as a failure, so it is refunded', async () => {
		const net = mockNetwork(() => ({
			success: true,
			status: 'INSUFFICIENT_FUNDS',
			phones: [],
		}));
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.icypeas.api.phones.search({ email: 'jane@acme.test' }),
			).rejects.toThrow(/out of credits/);
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('records an email search as a job and reads it back by id', async () => {
		const net = mockNetwork((path) =>
			path === '/email-search'
				? {
						success: true,
						item: { _id: 'edhcaqIBMJ6yNOJywgbw', status: 'NONE' },
					}
				: {
						success: true,
						items: [
							{
								name: '__icypeas__individual',
								results: { emails: [] },
								status: 'NOT_FOUND',
								_id: 'edhcaqIBMJ6yNOJywgbw',
							},
						],
						total: 1,
					},
		);
		const { corsair, testDb } = await createClient();
		try {
			const started = await corsair.icypeas.api.emails.search({
				firstname: 'Jane',
				lastname: 'Doe',
				domainOrCompany: 'acme.test',
			});
			expect(net.jobStarts()[0]?.body).toEqual(
				expect.objectContaining({
					operation: 'emails.search',
					providerJobId: 'edhcaqIBMJ6yNOJywgbw',
				}),
			);
			await corsair.icypeas.api.results.list({
				id: started.item?._id ?? '',
				limit: 100,
				next: true,
			});
			expect(net.toProvider()[1]?.body).toEqual({
				id: started.item?._id,
				mode: 'single',
			});
			const read = net.toHub().find((h) => h.body.operation === 'results.list');
			expect(read?.body).toEqual(
				expect.objectContaining({ jobId: 'edhcaqIBMJ6yNOJywgbw' }),
			);
			expect(net.jobReports()[0]?.body).toEqual(
				expect.objectContaining({
					providerJobId: 'edhcaqIBMJ6yNOJywgbw',
					providerStatus: 'NOT_FOUND',
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('does not return or report results from a different search', async () => {
		const net = mockNetwork(() => ({
			success: true,
			items: [{ _id: 'other', status: 'FOUND' }],
		}));
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.icypeas.api.results.list({ id: 'requested' }),
			).rejects.toThrow(/requested search/);
			expect(net.jobReports()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses what can't run on a shared account, before Icypeas is called", async () => {
		const net = mockNetwork(() => ({ success: true }));
		const { corsair, testDb } = await createClient();
		try {
			const api = corsair.icypeas.api;
			await expect(
				api.account.getSubscription({ email: 'me@acme.test' }),
			).rejects.toThrow(/managed_pricing/);
			await expect(api.bulkJobs.listProgress({})).rejects.toThrow(
				/managed_pricing/,
			);
			await expect(api.results.list({})).rejects.toThrow(/`id`/);
			await expect(api.results.list({ id: '  ' })).rejects.toThrow(/`id`/);
			await expect(api.results.list({ id: 'x', mode: 'bulk' })).rejects.toThrow(
				/single/,
			);
			await expect(
				api.results.list({ id: 'x', file: 'some-bulk' }),
			).rejects.toThrow(/file/);
			await expect(
				api.phones.searchMany({
					type: 'phone-search',
					data: ['jane@acme.test'],
				}),
			).rejects.toThrow(/managed_pricing/);
			await expect(
				api.people.find({ query: {}, pagination: { token: '', size: 200 } }),
			).rejects.toThrow(/pagination.size/);
			expect(net.toProvider()).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key or baseUrl together with managed_pricing', () => {
		expect(() => icypeas({ authType: 'managed_pricing', key: 'own' })).toThrow(
			/managed_pricing/,
		);
		expect(() =>
			icypeas({
				authType: 'managed_pricing',
				baseUrl: 'https://proxy.example',
			}),
		).toThrow(/managed_pricing/);
	});
});
