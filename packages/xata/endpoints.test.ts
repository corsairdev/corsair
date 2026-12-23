import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { xata } from './index';

const key = 'xata_secret_key';
const api = createCorsair({ plugins: [xata({ key })] }).xata.api;
const original = global.fetch;
afterEach(() => {
	global.fetch = original;
});

// The fetch mock accepts both valid vendor payloads and deliberately invalid responses.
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
	expect(String(url)).toBe('https://api.xata.tech' + path);
	expect(new Headers(init?.headers).get('authorization')).toBe(`Bearer ${key}`);
	expect(init?.method).toBe(method);
	return init;
}

it('reads an organization through createCorsair', async () => {
	const mock = respond({
		id: 'org_123',
		name: 'Acme',
		status: { status: 'enabled' },
	});
	await expect(
		api.organizations.get({ organization_id: 'org_123' }),
	).resolves.toMatchObject({ id: 'org_123', name: 'Acme' });
	verify(mock, '/organizations/org_123');
});

it('lists key ids and preserves the masked preview', async () => {
	const mock = respond({
		keys: [{ id: 'key_1', name: 'ci', preview: 'xata_preview' }],
	});
	await expect(
		api.organizations.keys({ organization_id: 'org_123' }),
	).resolves.toEqual({
		keys: [{ id: 'key_1', name: 'ci', preview: 'xata_preview' }],
	});
	verify(mock, '/organizations/org_123/api-keys');
});

it('renames an organization', async () => {
	const mock = respond({ id: 'org_123', name: 'Acme' });
	await expect(
		api.organizations.update({ organization_id: 'org_123', name: 'Acme' }),
	).resolves.toMatchObject({ id: 'org_123', name: 'Acme' });
	const init = verify(mock, '/organizations/org_123', 'PUT');
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Acme' });
});

it('removes the key from HTTP errors', async () => {
	respond({ message: key }, 401);
	const request = api.organizations.get({ organization_id: 'org_123' });
	await expect(request).rejects.toMatchObject({ status: 401 });
	try {
		await request;
	} catch (error) {
		if (!(error instanceof ApiError)) throw error;
		expect(error.message).toContain('401');
		expect(JSON.stringify(error) + error.message).not.toContain(key);
	}
});
