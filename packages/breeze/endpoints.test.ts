import type { ApiError } from 'corsair/http';
import { breeze } from './index';

const key = '6dasdg782';

function calls() {
	const built = breeze({ key });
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

describe('breeze endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('rejects a token that could change the query', async () => {
		await expect(
			calls().projects.list({ key: 'bad token', options: {} } as never),
		).rejects.toThrow('Breeze key is invalid');
	});

	it('sends the token as a query parameter', async () => {
		global.fetch = jest.fn(async () => json([])) as never;
		await calls().projects.list(ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe(`https://api.breeze.pm/projects.json?api_token=${key}`);
		expect(new Headers(init.headers).get('authorization')).toBeNull();
	});

	it('drops email addresses from project people', async () => {
		global.fetch = jest.fn(async () =>
			json([{ id: 5, email: 'ada@example.com', name: 'Ada' }]),
		) as never;
		await expect(
			calls().projects.people({ project_id: '9' }, ctx()),
		).resolves.toEqual({
			people: [{ id: 5, name: 'Ada' }],
		});
	});

	it('lists card names without descriptions', async () => {
		global.fetch = jest.fn(async () =>
			json([
				{
					id: 1,
					name: 'Todo',
					cards: [{ id: 2, name: 'Write', description: 'secret', stage_id: 1 }],
				},
			]),
		) as never;
		await expect(
			calls().cards.list({ project_id: '9' }, ctx()),
		).resolves.toEqual({
			cards: [{ id: 2, name: 'Write', stage_id: 1 }],
		});
	});

	it('strips the token from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().projects.list(ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('Breeze HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
