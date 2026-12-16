import { createCorsair } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import { helpdesk } from './index';

const key = '1001:pat_secret';
const agentId = 'ff623067-ba81-4613-bfa8-1c558e3a58f0';

function calls(token = key) {
	return createCorsair({ plugins: [helpdesk({ key: token })] }).helpdesk.api;
}

// Fixtures are any JSON value, including malformed provider replies, so the
// body stays unknown; JSON.stringify accepts every value.
function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

describe('helpdesk endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends accountId:token as basic auth', async () => {
		global.fetch = jest.fn(async () => json([]));
		await calls().agents.list({});
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://api.helpdesk.com/v1/agents');
		expect(new Headers(init.headers).get('authorization')).toBe(
			`Basic ${Buffer.from(key, 'utf8').toString('base64')}`,
		);
	});

	it('sends an already encoded secret without encoding it again', async () => {
		const encoded = Buffer.from(key, 'utf8').toString('base64');
		global.fetch = jest.fn(async () => json([]));
		await calls(encoded).licenses.list({});
		const [, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(new Headers(init.headers).get('authorization')).toBe(
			`Basic ${encoded}`,
		);
	});

	it('lists agents without email addresses', async () => {
		global.fetch = jest.fn(async () =>
			json([
				{
					ID: agentId,
					name: 'Ada',
					status: 'accepting',
					email: 'ada@example.com',
					signature: 'ada@example.com',
				},
			]),
		);
		const result = await calls().agents.list({});
		expect(result).toEqual({
			agents: [{ id: agentId, name: 'Ada', status: 'accepting' }],
		});
		expect(JSON.stringify(result)).not.toContain('ada@example.com');
	});

	it('lists tickets without messages or requesters', async () => {
		global.fetch = jest.fn(async () =>
			json([
				{
					ID: 'cb7a8b56-bc41-4e2a-b88a-6615a2ef45d9',
					createdAt: '2024-10-15T10:00:00Z',
					shortID: 'HD-1',
					status: 'open',
					priority: 10,
					subject: 'reset my password',
					requester: { email: 'guest@example.com' },
					events: [{ message: { text: 'secret body' } }],
				},
			]),
		);
		const result = await calls().tickets.list({ status: 'open', limit: 20 });
		const [url] = (global.fetch as jest.Mock).mock.calls[0] as [string];
		expect(url).toContain('pageSize=20');
		expect(url).toContain('status=open');
		expect(result.tickets).toEqual([
			{
				id: 'cb7a8b56-bc41-4e2a-b88a-6615a2ef45d9',
				short_id: 'HD-1',
				status: 'open',
				priority: 10,
			},
		]);
		expect(JSON.stringify(result)).not.toContain('guest@example.com');
		expect(JSON.stringify(result)).not.toContain('secret body');
	});

	it('lists webhooks without callback urls', async () => {
		global.fetch = jest.fn(async () =>
			json([
				{
					ID: 'wh_1',
					name: 'created',
					eventType: 'tickets.create',
					url: 'https://hooks.example/secret-token',
				},
			]),
		);
		const result = await calls().webhooks.list({});
		expect(result).toEqual({
			webhooks: [{ id: 'wh_1', name: 'created', event: 'tickets.create' }],
		});
		expect(JSON.stringify(result)).not.toContain('hooks.example');
	});

	it('redacts the key from an auth error', async () => {
		global.fetch = jest.fn(async () => json({ error: key }, 401));
		const thrown = calls().licenses.list({});
		await expect(thrown).rejects.toMatchObject({ status: 401 });
		try {
			await thrown;
		} catch (error) {
			const api = error as ApiError;
			const token = Buffer.from(key, 'utf8').toString('base64');
			expect(api.message).toBe('HelpDesk HTTP 401');
			expect(api.url).not.toContain(key);
			expect(api.url).not.toContain(token);
			expect(JSON.stringify(api.request)).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(token);
		}
	});
});

describe('HelpDesk read operations', () => {
	const original = global.fetch;
	afterEach(() => {
		global.fetch = original;
	});
	// One helper drives every read operation: the fixture, the call's result
	// and the expected value differ per operation, so they stay unknown and
	// toEqual compares them structurally.
	const read = async (
		path: string,
		response: unknown,
		call: () => Promise<unknown>,
		expected: unknown,
	) => {
		const fetch = jest.fn(async (_url: string | URL | Request) =>
			json(response),
		);
		global.fetch = fetch;
		expect(await call()).toEqual(expected);
		expect(fetch.mock.calls[0]?.[0]).toBe(
			'https://api.helpdesk.com/v1/' + path,
		);
	};
	it('projects each provider record and calls its documented path', async () => {
		const api = calls();
		const id = agentId,
			ID = id,
			name = 'Support',
			email = 'support@example.test',
			status = 'active',
			shortcuts = ['hi'];
		await read(
			'agents/' + id,
			{ ID, name, status },
			() => api.agents.get({ id }),
			{ id, name, status },
		);
		await read(
			'cannedResponses',
			[{ ID, shortcuts }],
			() => api.responses.list({}),
			{ responses: [{ id, shortcuts }] },
		);
		await read(
			'customFields',
			[{ ID, displayName: name, type: 'text', status }],
			() => api.fields.list({}),
			{ fields: [{ id, name, type: 'text', status }] },
		);
		await read(
			'emailDomains',
			[{ ID, name, status }],
			() => api.domains.list({}),
			{ domains: [{ id, name, status }] },
		);
		await read('licenses', [{ ID: 123 }], () => api.licenses.list({}), {
			licenses: [{ id: '123' }],
		});
		await read(
			'replyAddresses',
			[{ ID, email, verified: true }],
			() => api.addresses.list({}),
			{ addresses: [{ id, email, verified: true }] },
		);
		await read(
			'rules',
			[{ ID, name, active: false }],
			() => api.rules.list({}),
			{ rules: [{ id, name, active: false }] },
		);
		await read(
			'subscriptions',
			[{ subscriptionID: ID, state: 'active', planCode: 'team' }],
			() => api.subscriptions.list({}),
			{ subscriptions: [{ id, state: 'active', plan: 'team' }] },
		);
		await read('teams', [{ ID, name }], () => api.teams.list({}), {
			teams: [{ id, name }],
		});
		await read('trustedEmails', [{ ID, email }], () => api.trusted.list({}), {
			trusted: [{ id, email }],
		});
		await read('views', [{ ID, name }], () => api.views.list({}), {
			views: [{ id, name }],
		});
	});
	it('preserves full ticket pages and sends the last timestamp and ID', async () => {
		const value = '2024-10-15T10:00:00Z';
		const rows = Array.from({ length: 100 }, (_, i) => ({
			ID: agentId,
			createdAt: value,
			shortID: String(i),
			priority: 0,
			status: 'open',
		}));
		const fetch = jest.fn(async (_url: string | URL | Request) => json(rows));
		global.fetch = fetch;
		const api = calls();
		const page = await api.tickets.list({ limit: 100 });
		expect(page.tickets).toHaveLength(100);
		expect(page.next).toEqual({ ID: agentId, value });
		await api.tickets.list({ next: page.next, limit: 100 });
		const query = new URL(String(fetch.mock.calls[1]?.[0])).searchParams;
		expect(query.get('next.ID')).toBe(agentId);
		expect(query.get('next.value')).toBe(value);
	});
	it('rejects invalid inputs before HTTP and malformed provider rows', async () => {
		global.fetch = jest.fn(async () => json([{ name: 'missing ID' }]));
		await expect(calls().agents.get({ id: 'bad' })).rejects.toThrow();
		await expect(calls().tickets.list({ limit: 101 })).rejects.toThrow();
		expect(global.fetch).not.toHaveBeenCalled();
		await expect(calls().agents.list({})).rejects.toThrow(
			'Invalid HelpDesk response',
		);
	});
});
