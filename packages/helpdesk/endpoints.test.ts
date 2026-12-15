import type { ApiError } from 'corsair/http';
import { helpdesk } from './index';

const key = '1001:pat_secret';
const agentId = 'ff623067-ba81-4613-bfa8-1c558e3a58f0';

function calls() {
	const built = helpdesk({ key });
	if (!built.endpoints) throw new Error('plugin is incomplete');
	return built.endpoints;
}

function ctx() {
	return { key, options: { key } } as never;
}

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
		global.fetch = jest.fn(async () => json([])) as never;
		await calls().agents.list({}, ctx());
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
		const built = helpdesk({ key: encoded });
		if (!built.endpoints) throw new Error('plugin is incomplete');
		global.fetch = jest.fn(async () => json([])) as never;
		await built.endpoints.licenses.list({}, {
			key: encoded,
			options: { key: encoded },
		} as never);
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
		) as never;
		const result = await calls().agents.list({}, ctx());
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
					shortID: 'HD-1',
					status: 'open',
					priority: 10,
					subject: 'reset my password',
					requester: { email: 'guest@example.com' },
					events: [{ message: { text: 'secret body' } }],
				},
			]),
		) as never;
		const result = await calls().tickets.list(
			{ status: 'open', limit: 20 },
			ctx(),
		);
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
		) as never;
		const result = await calls().webhooks.list({}, ctx());
		expect(result).toEqual({
			webhooks: [{ id: 'wh_1', name: 'created', event: 'tickets.create' }],
		});
		expect(JSON.stringify(result)).not.toContain('hooks.example');
	});

	it('redacts the key from an auth error', async () => {
		global.fetch = jest.fn(async () => json({ error: key }, 401)) as never;
		const thrown = calls().licenses.list({}, ctx());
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
