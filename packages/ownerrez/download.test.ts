import { createCorsair } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import { ownerrez } from './index';

// It reads public addresses over its own connection, so the tests see what it is given.
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	resolveFileInput: jest.fn(),
}));
const opened = jest.mocked(resolveFileInput);
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	opened.mockReset();
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { files } = createCorsair({
	plugins: [ownerrez({ key: 'pt_fixture', email: 'sam@example.org' })],
}).ownerrez.api;
const signed = 'https://files.example.org/map.png?signature=private';
const redirect = () =>
	mock.mockResolvedValueOnce(
		new Response(null, { status: 302, headers: { Location: signed } }),
	);

test('opens the address it is sent to, without the credentials', async () => {
	redirect();
	const bytes = Buffer.from('Hello');
	opened.mockResolvedValueOnce({
		bytes,
		contentType: 'image/png',
		filename: 'map.png',
		file: new File([bytes], 'map.png', { type: 'image/png' }),
	} as Awaited<ReturnType<typeof resolveFileInput>>);
	expect(await files.download({ id: 551 })).toMatchObject({
		filename: 'map.png',
		byteLength: 5,
		contentType: 'image/png',
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.ownerrez.com/v2/files/551/content',
	);
	expect(mock.mock.calls[0]![1]?.redirect).toBe('manual');
	expect(mock).toHaveBeenCalledTimes(1);
	expect(opened).toHaveBeenCalledWith(
		{ url: signed },
		expect.objectContaining({ httpsOnly: true }),
	);
});

test('names no signed address when it cannot be opened', async () => {
	redirect();
	opened.mockRejectedValueOnce(new Error(`Could not read ${signed}`));
	const failed = files.download({ id: 551 });
	await expect(failed).rejects.toThrow('could not be downloaded');
	await expect(failed).rejects.not.toThrow('private');
});

test('says that there is no such file', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ code: 'not_found', messages: ['no'] }, { status: 404 }),
	);
	await expect(files.download({ id: 1 })).rejects.toMatchObject({
		status: 404,
	});
	expect(opened).not.toHaveBeenCalled();
});
