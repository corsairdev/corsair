import { createCorsair } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import { adrapid } from './index';

const key = 'secretToken123';

function calls(token = key) {
	return createCorsair({ plugins: [adrapid({ key: token })] }).adrapid.api;
}

// Fixtures are any JSON value, including malformed provider replies, so the
// body stays unknown; JSON.stringify accepts every value.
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
		global.fetch = jest.fn(async () =>
			json({ apiVersion: '1.5.0', backendVersion: '2' }),
		);
		expect(await calls().system.info({})).toEqual({ version: '1.5.0' });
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
		);
		const result = await calls().system.me({});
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
		);
		const result = await calls().banners.list({ status: 'ready' });
		expect(result).toEqual({ banners: [{ id: 'ban_1', status: 'ready' }] });
		expect(JSON.stringify(result)).not.toContain('file.png');
		const [url] = (global.fetch as jest.Mock).mock.calls[0] as [string];
		expect(url).toContain('status=ready');
	});

	it('strips the key from an HTTP error', async () => {
		global.fetch = jest.fn(async () => new Response('no', { status: 401 }));
		try {
			await calls().system.info({});
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('Adrapid HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});

	it('rejects invalid filters before HTTP', async () => {
		global.fetch = jest.fn();
		await expect(calls().banners.list({ status: 'raedy' })).rejects.toThrow();
		expect(global.fetch).not.toHaveBeenCalled();
	});
	it('rejects invalid responses without returning customer data', async () => {
		global.fetch = jest.fn(async () => json({ rows: [{ status: 'ready' }] }));
		await expect(calls().banners.list({})).rejects.toThrow(
			'Invalid Adrapid response',
		);
		await expect(calls().system.info({})).rejects.toThrow(
			'Invalid Adrapid response',
		);
		await expect(calls().system.me({})).rejects.toThrow(
			'Invalid Adrapid response',
		);
	});
	it('honors transient rate limits and strips search terms from errors', async () => {
		global.fetch = jest.fn(
			async () =>
				new Response('no', {
					status: 429,
					headers: { 'Retry-After': '1' },
				}),
		);
		await expect(
			calls().banners.list({ search: 'private@example.test' }),
		).rejects.toMatchObject({
			status: 429,
			url: 'https://api.adrapid.com/v1/api/banners',
			retryAfter: 1000,
		});
		expect(global.fetch).toHaveBeenCalledTimes(4);
	});
});
