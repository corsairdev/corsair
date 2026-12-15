import type { ApiError } from 'corsair/http';
import { lmnt } from './index';

const key = 'secretToken123';

function calls() {
	const built = lmnt({ key });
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

describe('lmnt endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the key in the api header', async () => {
		global.fetch = jest.fn(async () =>
			json([{ id: 'leah', name: 'Leah', state: 'ready' }]),
		) as never;
		await calls().voices.list({}, ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://api.lmnt.com/v1/ai/voice/list');
		expect(new Headers(init.headers).get('x-api-key')).toBe(key);
	});

	it('drops preview urls from a voice', async () => {
		global.fetch = jest.fn(async () =>
			json({
				id: 'leah',
				name: 'Leah',
				state: 'ready',
				preview_url: 'https://api.lmnt.com/v1/ai/leah/preview',
			}),
		) as never;
		await expect(
			calls().voices.get({ voice_id: 'leah' }, ctx()),
		).resolves.toEqual({
			id: 'leah',
			name: 'Leah',
			state: 'ready',
		});
	});

	it('does not return synthesized audio', async () => {
		global.fetch = jest.fn(async () =>
			json({
				audio: 'aGVsbG8td29ybGQ=',
				seed: 7,
				durations: [{ text: 'hello' }],
			}),
		) as never;
		await expect(
			calls().speech.detailed(
				{
					voice_id: 'leah',
					text: 'hello',
				},
				ctx(),
			),
		).resolves.toEqual({ seed: 7, durations: 1 });
	});

	it('strips the key from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().account.get({}, ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('LMNT HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
