import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { sidetracker } from './index';

const key = 'st_secret_key';
const api = createCorsair({ plugins: [sidetracker({ key })] }).sidetracker.api;
const original = global.fetch;
afterEach(() => {
	global.fetch = original;
});

function respond(body: unknown, status = 200) {
	const fetchMock = jest.fn(
		async (_url: Parameters<typeof fetch>[0], _init?: RequestInit) =>
			Response.json(body, { status, headers: { 'Retry-After': '0' } }),
	);
	global.fetch = fetchMock;
	return fetchMock;
}

function verify(
	mock: ReturnType<typeof respond>,
	path: string,
	method = 'GET',
) {
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://app.sidetracker.io' + path);
	expect(new Headers(init?.headers).get('authorization')).toBe(`Token ${key}`);
	expect(init?.method).toBe(method);
}

it('lists lists with the token header', async () => {
	const mock = respond({ results: [{ name: 'Leads' }] });
	await expect(api.lists.list({ page: 1, page_size: 10 })).resolves.toEqual({
		results: [{ name: 'Leads' }],
	});
	verify(mock, '/api/lists?page=1&page_size=10');
});

it('gets one list', async () => {
	const mock = respond({ results: [{ name: 'Leads' }] });
	await expect(api.lists.get({ unique_id: 'list_1' })).resolves.toEqual({
		results: [{ name: 'Leads' }],
	});
	verify(mock, '/api/lists/list_1');
});

it('creates a qr code', async () => {
	const mock = respond({ url: 'https://example.org/code.png' });
	await expect(api.qrcodes.create({})).resolves.toEqual({
		url: 'https://example.org/code.png',
	});
	verify(mock, '/api/generate_qrcode', 'POST');
});

it('removes the key from HTTP errors', async () => {
	respond({ message: key }, 401);
	const request = api.lists.list({});
	await expect(request).rejects.toMatchObject({ status: 401 });
	try {
		await request;
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		expect(error.message).toContain('401');
		expect(JSON.stringify(error) + error.message).not.toContain(key);
	}
});

it('accepts an empty write receipt but rejects an absent list envelope', async () => {
	respond({});
	await expect(
		api.notes.add({ session_id: 's1', body: { note: 'Reviewed' } }),
	).resolves.toEqual({});
	await expect(api.lists.list({})).rejects.toThrow('Invalid or empty');
});
