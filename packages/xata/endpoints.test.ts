import type { ApiError } from 'corsair/http';
import { xata } from './index';

const key = 'secretToken123';

function calls() {
	const built = xata({ key });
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

describe('xata endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the key as a bearer token', async () => {
		global.fetch = jest.fn(async () =>
			json({ id: 'org_1', name: 'Acme' }),
		) as never;
		await calls().organizations.get({ organization_id: 'org_1' }, ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://api.xata.tech/organizations/org_1');
		expect(new Headers(init.headers).get('authorization')).toBe(
			`Bearer ${key}`,
		);
	});

	it('lists key names without previews', async () => {
		global.fetch = jest.fn(async () =>
			json({
				keys: [{ id: 'key_1', name: 'ci', preview: 'xata_secret' }],
			}),
		) as never;
		await expect(
			calls().organizations.keys({ organization_id: 'org_1' }, ctx()),
		).resolves.toEqual({
			keys: [{ id: 'key_1', name: 'ci' }],
		});
	});

	it('strips the key from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().catalog.regions({ organization_id: 'org_1' }, ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('Xata HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
