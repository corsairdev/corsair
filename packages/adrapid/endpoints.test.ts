import type { ApiError } from 'corsair/http';
import { adrapid } from './index';

const key = 'secretToken123';

function calls() {
	const built = adrapid({ key });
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

describe('adrapid endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the key as a bearer token', async () => {
		global.fetch = jest.fn(async () => json({ version: '1.5.0' })) as never;
		await calls().system.info({}, ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://api.adrapid.com/v1/api/');
		expect(new Headers(init.headers).get('authorization')).toBe(
			`Bearer ${key}`,
		);
	});

	it('returns the user id without emails', async () => {
		global.fetch = jest.fn(async () =>
			json({
				backendVersion: '2.0.0',
				apiVersion: 'v1',
				user: {
					id: 'usr_123',
					username: 'owner@example.com',
					emails: ['owner@example.com'],
				},
			}),
		) as never;
		const result = await calls().system.me({}, ctx());
		expect(result).toEqual({
			id: 'usr_123',
			api_version: 'v1',
			backend_version: '2.0.0',
		});
		expect(JSON.stringify(result)).not.toContain('owner@example.com');
	});

	it('lists banner ids without file paths', async () => {
		global.fetch = jest.fn(async () =>
			json({
				count: 1,
				rows: [
					{
						id: 'ban_1',
						status: 'ready',
						files: [
							{ path: 'path/to/file.png', url: 'https://cdn.example/a.png' },
						],
					},
				],
			}),
		) as never;
		const result = await calls().banners.list({ status: 'ready' }, ctx());
		expect(result).toEqual({ banners: [{ id: 'ban_1', status: 'ready' }] });
		expect(JSON.stringify(result)).not.toContain('file.png');
		const [url] = (global.fetch as jest.Mock).mock.calls[0] as [string];
		expect(url).toContain('status=ready');
	});

	it('strips the key from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().system.info({}, ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('Adrapid HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
