import type { ApiError } from 'corsair/http';
import { procfu } from './index';

const key = 'secretToken123';

function calls() {
	const built = procfu({ key });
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

describe('procfu endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the token as basic authorization', async () => {
		global.fetch = jest.fn(async () => json(['a'])) as never;
		await calls().arrays.diffNew({ left: ['a'], right: ['b'] }, ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		const headers = new Headers(init.headers);
		expect(url).toBe('https://procfu.com/exe/array_diff_new.pf');
		expect(headers.get('authorization')).toBe(`Basic ${key}`);
		expect(String(init.body)).toContain('json_array_a');
	});

	it('returns column names without cell values', async () => {
		global.fetch = jest.fn(async () =>
			json([{ name: 'Ada', email: 'ada@example.com' }]),
		) as never;
		await expect(
			calls().sheets.get(
				{
					sheet_id: 'sheet1234',
					tab: 'People',
				},
				ctx(),
			),
		).resolves.toEqual({ rows: 1, columns: ['name', 'email'] });
	});

	it('does not return generated image data', async () => {
		global.fetch = jest.fn(async () => json('aGVsbG8td29ybGQ=')) as never;
		await expect(
			calls().gpt.image(
				{
					prompt: 'a red square',
					orientation: 'square',
				},
				ctx(),
			),
		).resolves.toEqual({ ok: true });
	});

	it('strips the token from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().data.dummy({ type: 'word' }, ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('ProcFu HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
