import type { ApiError } from 'corsair/http';
import { oksign } from './index';

const key = '100693;463204-5BC1F362-85AD-34A3-9DB5-DC891D20979E;marketing';
const doc = '670816-483B7F54-8591-DDF9-FA77-9042AED3E8FD';

function calls() {
	const built = oksign({ key });
	if (!built.endpoints) throw new Error('plugin is incomplete');
	return built.endpoints;
}

function ctx() {
	return { key, options: { key } } as never;
}

function json(body: unknown): Response {
	return new Response(JSON.stringify(body), {
		status: 200,
		headers: { 'content-type': 'application/json' },
	});
}

describe('oksign endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('rejects a key that is not account;token;org', async () => {
		await expect(
			calls().credits.retrieve({
				key: 'not-a-key',
				options: {},
			} as never),
		).rejects.toThrow('OKSign key is invalid');
	});

	it('sends the authorization header and leaves bearer unset', async () => {
		global.fetch = jest.fn(async () => json({ quantity: 4 })) as never;
		await calls().credits.retrieve(ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		const headers = new Headers(init.headers);
		expect(url).toBe('https://www.oksign.be/services/rest/v1/credits/retrieve');
		expect(headers.get('x-oksign-authorization')).toBe(key);
		expect(headers.get('authorization')).toBeNull();
	});

	it('drops contact emails', async () => {
		global.fetch = jest.fn(async () =>
			json({
				status: 'OK',
				reason: [
					{
						name: 'Ada',
						email: 'ada@example.com',
						mobile: '+1',
						group: 'legal',
					},
				],
			}),
		) as never;
		await expect(calls().contacts.retrieve(ctx())).resolves.toEqual({
			contacts: [{ name: 'Ada', group: 'legal' }],
		});
	});

	it('hides a failed vendor reason', async () => {
		global.fetch = jest.fn(async () =>
			json({ status: 'FAILED', reason: 'secret vendor detail' }),
		) as never;
		await expect(
			calls().documents.exists({ document_id: doc }, ctx()),
		).resolves.toEqual({
			exists: false,
		});
	});

	it('strips the key from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().credits.retrieve(ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('OKSign HTTP 401');
			expect(JSON.stringify(api.request)).not.toContain(key);
			expect(api.url).not.toContain(key);
		}
	});
});
