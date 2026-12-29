import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { UnsplashOperationId } from './index';
import { unsplash, unsplashEndpointSchemas } from './index';
import fixtures from './reference-fixtures.json';

const database = createTestDatabase();
const corsair = createCorsair({
	plugins: [unsplash({ authType: 'oauth_2' })],
	database: database.db,
	kek: '0123456789abcdef0123456789abcdef',
	multiTenancy: true,
});
beforeAll(async () => {
	await createIntegrationAndAccount(database.db, 'unsplash', 'reader');
	const { keys } = corsair.withTenant('reader').unsplash;
	await keys.issue_new_dek();
	await keys.set_access_token('mock-reader');
});
afterAll(async () => database.cleanup());

it.each(fixtures)(
	'matches the public v1 wire route and examples for $name',
	async ({ name, method, expected, args, query, examples }) => {
		const schema = unsplashEndpointSchemas[name as UnsplashOperationId];
		expect(schema.input.safeParse(args).success).toBe(true);
		for (const data of examples)
			expect(schema.output.safeParse({ data, rateLimit: {} }).success).toBe(
				true,
			);
		const instance = corsair.withTenant('reader').unsplash;
		const api = instance.api as unknown as Record<
			string,
			Record<string, (args: unknown) => Promise<unknown>>
		>;
		const [group, verb] = name.split('.');
		const action = api[group ?? '']?.[verb ?? ''];
		expect(action).toBeDefined();
		const data = examples[0];
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				data === undefined
					? new Response(null, { status: 204 })
					: Response.json(data),
			);
		const result = await action?.(args);
		if (data === undefined) expect(result).toEqual({ ok: true, status: 204 });
		else expect(result).toMatchObject({ data });
		const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(String(url).split('?')[0]).toBe(
			'https://api.unsplash.com' + expected,
		);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Bearer mock-reader',
		);
		const params = new URL(String(url)).searchParams;
		expect(Object.fromEntries(params)).toEqual(
			Object.fromEntries(Object.entries(query).map(([k, v]) => [k, String(v)])),
		);
	},
);
