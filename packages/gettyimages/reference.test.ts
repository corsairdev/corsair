import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { GettyImagesOperationId } from './index';
import { gettyimages, gettyimagesEndpointSchemas } from './index';
import fixtures from './reference-fixtures.json';

const database = createTestDatabase();
const oauth = createCorsair({
	plugins: [gettyimages({ authType: 'oauth_2' })],
	database: database.db,
	multiTenancy: true,
	kek: '0123456789abcdef0123456789abcdef',
});
beforeAll(async () => {
	await createIntegrationAndAccount(database.db, 'gettyimages', 'reviewer');
	await oauth.keys.gettyimages.issue_new_dek();
	await oauth.keys.gettyimages.set_client_id('mock-key');
	await oauth.keys.gettyimages.set_client_secret('mock-secret');
	const { keys } = oauth.withTenant('reviewer').gettyimages;
	await keys.issue_new_dek();
	await keys.set_access_token('mock-bearer');
});
afterAll(async () => database.cleanup());

it.each(fixtures)(
	'sends the v3 wire request for $id',
	async ({ id, args, httpMethod, path, query, bearerUser, body }) => {
		const schemas = gettyimagesEndpointSchemas[id as GettyImagesOperationId];
		expect(schemas.input.safeParse(args).success).toBe(true);
		const bound = bearerUser
			? oauth.withTenant('reviewer').gettyimages
			: createCorsair({
					plugins: [gettyimages({ key: 'mock-key', apiSecret: 'mock-secret' })],
				}).gettyimages;
		const api = bound.api as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		const [group, verb] = id.split('.');
		const call = api[group ?? '']?.[verb ?? ''];
		expect(call).toBeDefined();
		if (!bearerUser)
			jest
				.mocked(fetch)
				.mockResolvedValueOnce(
					Response.json({ access_token: 'mock-bearer', expires_in: 1800 }),
				);
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(call?.(args)).resolves.toEqual({ ok: true, status: 204 });
		const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(String(url).split('?')[0]).toBe(
			'https://api.gettyimages.com' + path,
		);
		expect(Object.fromEntries(new URL(String(url)).searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(query).map(([name, value]) => [name, String(value)]),
			),
		);
		expect(init?.method).toBe(httpMethod);
		expect(new Headers(init?.headers).get('Api-Key')).toBe('mock-key');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Bearer mock-bearer',
		);
		if (body === null) expect(init?.body).toBeUndefined();
		else expect(JSON.parse(String(init?.body))).toEqual(body);
	},
);
