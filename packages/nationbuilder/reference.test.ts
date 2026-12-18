import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { nationOrigin } from './client';
import { nationbuilderEndpointsNested } from './endpoints/catalog';
import type { NationBuilderContext } from './index';
import { nationbuilder } from './index';

const token = 'unit-nation-token';
const ctx = {
	key: JSON.stringify({ token, baseUrl: 'https://harbor.nationbuilder.com' }),
	options: {},
} as NationBuilderContext;
function endpoint(name: string) {
	let node: unknown = nationbuilderEndpointsNested;
	for (const part of name.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function')
		throw new Error('Unknown NationBuilder operation ' + name);
	return node as (
		context: NationBuilderContext,
		args: unknown,
	) => Promise<unknown>;
}
function response(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === null ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});
}

it('uses the bracketed JSON:API page parameters on two successive requests', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				data: [
					{ type: 'signups', id: '1', attributes: { first_name: 'Jane' } },
				],
				links: {
					next: 'https://harbor.nationbuilder.com/api/v2/signups?page%5Bnumber%5D=2',
				},
			}),
		)
		.mockResolvedValueOnce(
			response({
				data: [{ type: 'signups', id: '2', attributes: { first_name: 'Jo' } }],
			}),
		);
	const list = endpoint('signups.list');
	expect(
		await list(ctx, { 'page[number]': '1', 'page[size]': '1' }),
	).toHaveProperty('data.0.id', '1');
	expect(
		await list(ctx, { 'page[number]': '2', 'page[size]': '1' }),
	).toHaveProperty('data.0.id', '2');
	const [first, second] = mock.mock.calls;
	expect(new URL(String(first?.[0])).searchParams.get('page[number]')).toBe(
		'1',
	);
	expect(new URL(String(second?.[0])).searchParams.get('page[number]')).toBe(
		'2',
	);
	expect(new Headers(first?.[1]?.headers).get('authorization')).toBe(
		'Bearer ' + token,
	);
});

it('sends the literal JSON:API envelope for tag creation', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				data: {
					id: '1',
					type: 'signup_tags',
					attributes: { name: 'supporter' },
				},
			},
			201,
		),
	);
	const payload = {
		data: { type: 'signup_tags', attributes: { name: 'supporter' } },
	};
	await expect(
		endpoint('signupTags.create')(ctx, payload),
	).resolves.toHaveProperty('data.id', '1');
	const [url, init] = mock.mock.calls[0] ?? [];
	expect(String(url).split('?')[0]).toBe(
		'https://harbor.nationbuilder.com/api/v2/signup_tags',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(payload);
});

it('deletes the selected tag and accepts the empty response', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(null, 204));
	await expect(
		endpoint('signupTags.delete')(ctx, { id: '1' }),
	).resolves.toMatchObject({ ok: true });
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		'https://harbor.nationbuilder.com/api/v2/signup_tags/1',
	);
	expect(mock.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it.each(['', ' '])(
	'keeps the complete vendor validation reason with blank values (%j)',
	async (value) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			response(
				{
					errors: [
						{
							status: '422',
							code: 'VALIDATION_ERROR',
							title: 'Validation Error',
							detail: 'Name cannot be blank.',
							source: { pointer: '/data/attributes/name' },
						},
					],
				},
				422,
			),
		);
		await expect(
			endpoint('signupTags.create')(ctx, {
				data: { type: 'signup_tags', attributes: { name: value } },
				include: value,
			}),
		).rejects.toThrow(
			'NationBuilder 422: /data/attributes/name Name cannot be blank. (VALIDATION_ERROR)',
		);
	},
);

it('returns an async id for the tag job and removes actual credentials', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ token: 'async-job-1', access_token: 'unit-hidden' }, 202),
		);
	const payload = {
		id: '1',
		data: { id: '1', type: 'lists', tag: 'supporter' },
	};
	await expect(endpoint('lists.tag')(ctx, payload)).resolves.toEqual({
		token: 'async-job-1',
	});
	expect(mock.mock.calls[0]?.[1]?.method).toBe('PATCH');
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		data: payload.data,
	});
});

it('rejects unknown keys in the nested resource before sending', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoint('signupTags.create')(ctx, {
			data: {
				type: 'signup_tags',
				attributes: { name: 'supporter', typo: true },
			},
		}),
	).rejects.toThrow(/attributes/);
	expect(mock).not.toHaveBeenCalled();
});

it('uses the stored nation for a named tenant, ahead of the default nation', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'nationbuilder', 'harbor');
		const corsair = createCorsair({
			plugins: [
				nationbuilder({ key: 'unit-default', nationSlug: 'default-nation' }),
			],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const tenant = corsair.withTenant('harbor').nationbuilder;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_api_key(token);
		await tenant.keys.set_nation_slug('harbor');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ data: [] }));
		await tenant.api.sites.list({});
		expect(new URL(String(mock.mock.calls[0]?.[0])).hostname).toBe(
			'harbor.nationbuilder.com',
		);
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer ' + token);
	} finally {
		db.cleanup();
	}
});

it.each([
	'harbor',
	' Harbor ',
	'harbor.nationbuilder.com',
	'harbor.nationbuilder.com/admin',
	'https://harbor.nationbuilder.com',
	'https://harbor.nationbuilder.com/admin?tab=people',
])('calls the nation when its stored slug is %j', async (stored) => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'nationbuilder', 'harbor');
		const corsair = createCorsair({
			plugins: [nationbuilder()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const tenant = corsair.withTenant('harbor').nationbuilder;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_api_key(token);
		await tenant.keys.set_nation_slug(stored);
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ data: [] }));
		await tenant.api.sites.list({});
		expect(new URL(String(mock.mock.calls[0]?.[0])).origin).toBe(
			'https://harbor.nationbuilder.com',
		);
	} finally {
		db.cleanup();
	}
});

it.each([
	'',
	'www.harbor.org',
	'https://harbor/',
	'https://harbor.nationbuilder.com:port',
	'https://evil.example/harbor.nationbuilder.com',
	'https://harbor.nationbuilder.com.evil.example',
	'https://harbor.nationbuilder.com@evil.example',
	'evil.example#.nationbuilder.com',
	'harbor.other.nationbuilder.com',
])('refuses %j as a nation and says what to enter', (value) => {
	expect(() => nationOrigin(value)).toThrow(
		/use the part before \.nationbuilder\.com/,
	);
});

it('parses vendor JSON:API media type with the same list response contract', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				data: [
					{ id: '2', type: 'signups', attributes: { first_name: 'Taylor' } },
				],
			},
			200,
			{ 'Content-Type': 'application/vnd.api+json' },
		),
	);
	await expect(endpoint('signups.list')(ctx, {})).resolves.toHaveProperty(
		'data.0.id',
		'2',
	);
});

it('refreshes a rejected OAuth credential once for a write with an explicit 401', async () => {
	const refresh = jest.fn(async () =>
		JSON.stringify({
			token: 'unit-new',
			baseUrl: 'https://harbor.nationbuilder.com',
		}),
	);
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ errors: [{ detail: 'Unauthorized' }] }, 401),
		)
		.mockResolvedValueOnce(
			response(
				{
					data: {
						id: '1',
						type: 'signup_tags',
						attributes: { name: 'supporter' },
					},
				},
				201,
			),
		);
	await expect(
		endpoint('signupTags.create')(
			{ ...ctx, _refreshAuth: refresh } as NationBuilderContext,
			{ data: { type: 'signup_tags', attributes: { name: 'supporter' } } },
		),
	).resolves.toHaveProperty('data.id', '1');
	expect(mock).toHaveBeenCalledTimes(2);
	expect(refresh).toHaveBeenCalledTimes(1);
	expect(
		new Headers(mock.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer unit-new');
});

it('uses the inline key for an empty default account and prefers its stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'nationbuilder', 'default');
		const corsair = createCorsair({
			plugins: [
				nationbuilder({ key: 'mock-inline', nationSlug: 'unit-nation' }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		await corsair.keys.nationbuilder.issue_new_dek();
		const account = corsair.nationbuilder;
		await account.keys.issue_new_dek();

		expect(await account.keys.get_api_key()).toBeNull();
		expect(await account.keys.get_nation_slug()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ data: [] }));
		await account.api.sites.list({});
		await account.keys.set_api_key('mock-stored');
		await account.api.sites.list({});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-inline', 'Bearer mock-stored']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual([
			'https://unit-nation.nationbuilder.com',
			'https://unit-nation.nationbuilder.com',
		]);
	} finally {
		db.cleanup();
	}
});
