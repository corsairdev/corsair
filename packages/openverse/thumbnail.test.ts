import { createCorsair } from 'corsair/core';
import { openverse } from './index';

const id = 'c9506407-6291-47b6-9faf-30906bd41a87';
const { api } = createCorsair({ plugins: [openverse()] }).openverse;
const transport = jest.spyOn(globalThis, 'fetch');
const image = (type = 'image/jpeg') =>
	new Response(Buffer.from('picture'), { headers: { 'Content-Type': type } });

beforeEach(() => {
	transport.mockReset();
	transport.mockRejectedValue(new Error('Unexpected network access'));
});
afterAll(() => transport.mockRestore());

it.each(['images', 'audio'] as const)(
	'%s.thumbnail returns the file Openverse serves',
	async (medium) => {
		transport.mockResolvedValueOnce(image());
		expect(await api[medium].thumbnail({ id })).toEqual({
			contentBase64: Buffer.from('picture').toString('base64'),
			contentType: 'image/jpeg',
			byteLength: 7,
			filename: `${id}.jpeg`,
		});
		expect(transport).toHaveBeenCalledWith(
			`https://api.openverse.org/v1/${medium}/${id}/thumb/`,
			expect.objectContaining({ method: 'GET', redirect: 'manual' }),
		);
		const headers = new Headers(transport.mock.calls[0]?.[1]?.headers);
		expect(headers.get('accept')).toBe('*/*');
		expect(headers.has('authorization')).toBe(false);
	},
);

it('asks for the full size and names a file by its type', async () => {
	transport.mockResolvedValueOnce(image('image/svg+xml; charset=utf-8'));
	const file = await api.images.thumbnail({ id, full_size: true });
	expect(file).toMatchObject({
		contentType: 'image/svg+xml',
		filename: `${id}.svg`,
	});
	expect(file.contentBase64).toBeDefined();
	expect(String(transport.mock.calls[0]?.[0])).toMatch(
		/\/thumb\/\?full_size=true$/,
	);
});

it('refuses an answer that is not an image, and an image over 25 MB', async () => {
	transport.mockResolvedValueOnce(image('text/html'));
	await expect(api.images.thumbnail({ id })).rejects.toThrow(/an image/);
	transport.mockResolvedValueOnce(
		new Response(Buffer.alloc(25 * 1024 * 1024 + 1), {
			headers: { 'Content-Type': 'image/png' },
		}),
	);
	await expect(api.images.thumbnail({ id })).rejects.toThrow(/oversized/);
});

it('passes on a 404 for a recording without artwork', async () => {
	transport.mockResolvedValueOnce(new Response('{}', { status: 404 }));
	await expect(api.audio.thumbnail({ id })).rejects.toMatchObject({
		status: 404,
	});
});
