import { json } from './client';

const limit = 16 * 1024 * 1024;
afterEach(() => jest.restoreAllMocks());

it('accepts exactly 16 MiB including a UTF-8 character split across chunks', async () => {
	const bytes = new TextEncoder().encode('"€"');
	const body = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.enqueue(bytes.slice(0, 2));
			controller.enqueue(bytes.slice(2));
			controller.enqueue(new Uint8Array(limit - bytes.length).fill(32));
			controller.close();
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(body));
	await expect(json('/data')).resolves.toBe('€');
});
it('cancels an open stream as soon as its decoded size exceeds 16 MiB', async () => {
	const cancel = jest.fn();
	const body = new ReadableStream<Uint8Array>({
		start(controller) {
			controller.enqueue(new Uint8Array(limit).fill(32));
			controller.enqueue(new Uint8Array([49]));
		},
		cancel,
	});
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body, { headers: { 'Content-Length': '8' } }),
		);
	await expect(json('/data')).rejects.toThrow(/size limit/);
	expect(cancel).toHaveBeenCalledTimes(1);
	expect(body.locked).toBe(false);
});
