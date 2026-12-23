import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cloro } from './index';

// A call on Corsair's key, through the path customers use: createCorsair with
// Hub configured. Core asks Hub for the key itself and never runs the plugin's
// keyBuilder, so this checks what Hub is asked, what cloro receives, and what
// usage goes back to Hub for a per-credit price.

const HUB_URL = 'https://hub.test';
const PROVIDER = 'https://api.cloro.dev/';

// cloro's rows of Hub's job table: a task is charged once, when a read sees it
// end, and read only by the customer who started it.
const KINDS = [
	{
		plugin: 'cloro',
		operation: 'tasks.create',
		role: 'start',
		id_path: 'task.id',
		status_operation: 'tasks.get',
	},
	{
		plugin: 'cloro',
		operation: 'tasks.get',
		role: 'status',
		id_arg: 'taskId',
		status_path: 'task.status',
		usage_path: 'credits.creditsCharged',
	},
];

// `unknown` because request bodies are parsed JSON, read with matchers.
type Sent = { url: string; body: Record<string, unknown>; headers: Headers };

const answer = {
	success: true,
	result: {
		text: 'Stripe is a financial infrastructure platform.',
		sources: [{ position: 1, url: 'https://stripe.com/', label: 'Stripe' }],
		model: 'gpt-5-3',
	},
};

// `unknown` because each test answers the provider call with its own JSON shape.
function mockNetwork(
	providerReply: unknown,
	providerHeaders: Record<string, string>,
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
		let body: unknown = {};
		let headers: Record<string, string> = {};
		if (url.endsWith('/managed-pricing/credentials')) {
			body = { api_key: 'cloro-hub-minted-key', expires_in: 300, ...hubExtra };
		} else if (url.endsWith('/managed-pricing/job-kinds')) {
			body = { kinds: KINDS };
		} else if (url.startsWith(PROVIDER)) {
			body = providerReply;
			headers = providerHeaders;
		}
		return new Response(JSON.stringify(body), {
			status: 200,
			headers: { 'content-type': 'application/json', ...headers },
		});
	});
	return {
		toHub: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/credentials')),
		jobStarts: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/jobs')),
		jobReports: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/jobs/report')),
		outcomes: () =>
			sent.filter((s) => s.url.endsWith('/managed-pricing/usage/outcome')),
		toProvider: () => sent.filter((s) => s.url.startsWith(PROVIDER)),
	};
}

async function createClient() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'cloro', 'default');
	const corsair = createCorsair({
		plugins: [cloro({ authType: 'managed_pricing' })],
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

beforeEach(() => {
	jest.spyOn(console, 'log').mockImplementation(() => undefined);
	// Hub config starts core's connect loop, which warns about workflows.
	jest.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('cloro on managed pricing', () => {
	it('asks Hub for a key for the operation and sends that key to cloro', async () => {
		const net = mockNetwork(answer, { 'X-Credits-Charged': '7' });
		const { corsair, testDb } = await createClient();
		try {
			const result = await corsair.cloro.api.monitor.chatgpt({
				prompt: 'What does Stripe do?',
				country: 'US',
			});
			expect(result.creditsCharged).toBe(7);
			const hub = net.toHub();
			expect(hub).toHaveLength(1);
			expect(hub[0]?.body).toEqual(
				expect.objectContaining({
					plugin: 'cloro',
					operation: 'monitor.chatgpt',
				}),
			);
			const calls = net.toProvider();
			expect(calls).toHaveLength(1);
			expect(calls[0]?.headers.get('authorization')).toBe(
				'Bearer cloro-hub-minted-key',
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports the credits cloro charged when Hub prices per credit', async () => {
		const net = mockNetwork(
			answer,
			{ 'X-Credits-Charged': '9' },
			{ usage_path: 'creditsCharged' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.cloro.api.monitor.chatgpt({
				prompt: 'What does Stripe do?',
				country: 'US',
				state: 'CA',
			});
			const outcomes = net.outcomes();
			expect(outcomes).toHaveLength(1);
			expect(outcomes[0]?.body).toEqual(
				expect.objectContaining({
					outcome: 'succeeded',
					usage: { units: 9 },
				}),
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('reports a malformed reply as failed, so Hub gives the charge back', async () => {
		const net = mockNetwork({ success: false }, {});
		const { corsair, testDb } = await createClient();
		try {
			await expect(
				corsair.cloro.api.monitor.googleNews({
					query: 'Stripe',
					country: 'US',
				}),
			).rejects.toThrow();
			expect(net.outcomes()[0]?.body).toEqual(
				expect.objectContaining({ outcome: 'failed' }),
			);
		} finally {
			testDb.cleanup();
		}
	});

	const task = {
		id: 'b27a21e1-7c39-4aa2-a347-23e828c426f9',
		taskType: 'CHATGPT',
		status: 'QUEUED',
	};

	it('tells Hub which task a customer started', async () => {
		const net = mockNetwork(
			{
				success: true,
				task,
				credits: { creditsToCharge: 5, creditsCharged: null },
			},
			{},
			{ usage_path: 'creditsCharged' },
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.cloro.api.tasks.create({
				taskType: 'CHATGPT',
				payload: { prompt: 'What does Stripe do?', country: 'US' },
			});
			expect(net.jobStarts()).toHaveLength(1);
			expect(net.jobStarts()[0]?.body).toMatchObject({
				plugin: 'cloro',
				operation: 'tasks.create',
				providerJobId: task.id,
			});
			// The charge waits for the task to end.
			expect(net.outcomes().filter((o) => o.body.usage)).toHaveLength(0);
		} finally {
			testDb.cleanup();
		}
	});

	it("asks Hub for the task's key by its id, and reports what it cost", async () => {
		const net = mockNetwork(
			{
				task: { ...task, status: 'COMPLETED' },
				credits: { creditsToCharge: 5, creditsCharged: 7 },
				response: answer.result,
			},
			{},
		);
		const { corsair, testDb } = await createClient();
		try {
			await corsair.cloro.api.tasks.get({ taskId: task.id });
			expect(net.toHub()[0]?.body).toMatchObject({
				operation: 'tasks.get',
				jobId: task.id,
			});
			expect(net.jobReports()[0]?.body).toMatchObject({
				operation: 'tasks.get',
				providerJobId: task.id,
				providerStatus: 'COMPLETED',
				units: 7,
			});
		} finally {
			testDb.cleanup();
		}
	});

	it('refuses an explicit key together with managed_pricing', () => {
		expect(() =>
			cloro({ authType: 'managed_pricing', key: 'own-key' }),
		).toThrow(/managed_pricing/);
	});
});
