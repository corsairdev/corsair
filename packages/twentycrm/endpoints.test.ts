import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { twentycrmEndpointsNested } from './endpoints/catalog';
import { getTwentyCrmOutputSchema } from './endpoints/openapi-schema';
import type { TwentyCrmContext } from './index';
import { twentycrm } from './index';
import fixtures from './reference-fixtures.json';

const key = 'unit-twenty-access';
const ctx = {
	key: JSON.stringify({ token: key }),
	options: {},
} as TwentyCrmContext;

function endpoint(id: string) {
	let node: unknown = twentycrmEndpointsNested;
	for (const part of id.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function') throw new Error('No endpoint ' + id);
	return node as (context: TwentyCrmContext, args: unknown) => Promise<unknown>;
}

function answer(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

it.each(fixtures)(
	'$id sends the documented request and parses its response envelope',
	async (fixture) => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(fixture.result, fixture.status));
		const output = await endpoint(fixture.id)(ctx, fixture.args);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe(fixture.url);
		expect(init?.method).toBe(fixture.method);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer ' + key,
		);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			fixture.body,
		);
		expect(getTwentyCrmOutputSchema(fixture.id).safeParse(output).success).toBe(
			true,
		);
		expect(output).toEqual(fixture.result);
	},
);

it('reads the endCursor and sends starting_after for the next page', async () => {
	const api = createCorsair({ plugins: [twentycrm({ key })] }).twentycrm.api;
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			answer({
				data: { people: [{ id: '20202020-4976-4bcf-9e4c-20defa760001' }] },
				pageInfo: { endCursor: 'MjA=', hasNextPage: true },
			}),
		)
		.mockResolvedValueOnce(
			answer({
				data: { people: [] },
				pageInfo: { endCursor: null, hasNextPage: false },
			}),
		);
	const first = await api.people.list({ limit: 1 });
	expect(first.pageInfo?.endCursor).toBe('MjA=');
	const second = await api.people.list({ starting_after: 'MjA=' });
	expect(second).toHaveProperty('data.people', []);
	expect(String(fetchMock.mock.calls[1]?.[0])).toBe(
		'https://api.twenty.com/rest/people?starting_after=MjA%3D',
	);
});

it('validates writable fields at every depth before touching the API', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoint('people.create')(ctx, {
			name: { lastName: 'Doe', last_name: 'Doe' },
		}),
	).rejects.toThrow(/name.*unknown field/);
	expect(fetchMock).not.toHaveBeenCalled();
});

it.each(['', ' '])(
	'preserves the vendor reason when a name and filter are blank (%j)',
	async (value) => {
		const error = {
			statusCode: 400,
			message: ['Invalid filter. Expected a valid field.'],
			error: 'Bad Request',
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(error, 400))
			.mockResolvedValueOnce(answer(error, 400));
		for (const [op, args] of [
			['people.create', { name: { firstName: value } }],
			['people.list', { filter: value }],
		] as const) {
			await expect(endpoint(op)(ctx, args)).rejects.toThrow(
				'Invalid filter. Expected a valid field.',
			);
		}
	},
);

it('redacts secrets from successful records and raw write responses', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			answer({
				data: {
					person: { name: { firstName: 'Jane' }, privateKey: 'private' },
				},
			}),
		)
		.mockResolvedValueOnce(
			answer([{ accessToken: 'private', name: 'Company' }], 201),
		);
	await expect(
		endpoint('people.get')(ctx, { id: '20202020-4976-4bcf-9e4c-20defa760001' }),
	).resolves.toEqual({ data: { person: { name: { firstName: 'Jane' } } } });
	await expect(
		endpoint('companies.create')(ctx, { name: 'Company' }),
	).resolves.toEqual({ ok: true, raw: [{ name: 'Company' }] });
	expect(fetchMock).toHaveBeenCalledTimes(2);
});

it('uses the inline key for an empty default account and prefers its stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'twentycrm', 'default');
		const corsair = createCorsair({
			plugins: [
				twentycrm({
					key: 'mock-inline',
					baseUrl: 'https://override.example.com',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		await corsair.keys.twentycrm.issue_new_dek();
		const account = corsair.twentycrm;
		await account.keys.issue_new_dek();

		expect(await account.keys.get_api_key()).toBeNull();
		expect(await account.keys.get_base_url()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ data: { people: [] } }));
		await account.api.people.list({});
		await account.keys.set_api_key('mock-stored');
		await account.api.people.list({});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-inline', 'Bearer mock-stored']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual(['https://override.example.com', 'https://override.example.com']);
	} finally {
		db.cleanup();
	}
});
