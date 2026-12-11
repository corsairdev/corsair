import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import fixtures from './fixtures.json';
import { youcanbookme } from './index';

const key = 'ak_unit-test';
const accountId = 'unit-account';
const client = () =>
	createCorsair({ plugins: [youcanbookme({ key, accountId })] }).youcanbookme
		.api;
let mockFetch: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;
beforeEach(() => {
	mockFetch = jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

it.each(fixtures)(
	'$operation sends the documented YouCanBookMe request',
	async ({ operation, method, url, status, args, response }) => {
		mockFetch.mockResolvedValueOnce(
			response === null
				? new Response(null, { status })
				: Response.json(response, { status }),
		);
		const [group = '', action = ''] = operation.split('.');
		const api = client() as unknown as Record<
			string,
			Record<string, (value: unknown) => Promise<unknown>>
		>;
		await expect(api[group]![action]!(args)).resolves.toEqual(
			response === null
				? { ok: true, status }
				: operation === 'bookings.list' || operation === 'bookings.query'
					? { data: response }
					: response,
		);
		const [request, init] = mockFetch.mock.calls[0] ?? [];
		expect(String(request)).toBe(url);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Basic ' + Buffer.from(`${accountId}:${key}`).toString('base64'),
		);
		expect(
			typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
		).toEqual('body' in args ? args.body : undefined);
	},
);

it('returns only same-resource paging links for bookings', async () => {
	const next =
		'https://api.youcanbook.me/v1/unit-account/bookings?boundaryId=bk-example&direction=forwards';
	mockFetch.mockResolvedValueOnce(
		Response.json([{ id: 'bk-example' }], {
			headers: {
				Link: `<${next}>; rel="next", <https://example.com/different>; rel="prev"`,
			},
		}),
	);
	await expect(
		client().bookings.list({ direction: 'forwards' }),
	).resolves.toEqual({ data: [{ id: 'bk-example' }], next });
});

it('preserves the vendor error for empty or punctuation-only profile names', async () => {
	for (const title of ['', ' ', '-']) {
		mockFetch.mockResolvedValueOnce(
			Response.json({ message: 'Select a valid title.' }, { status: 422 }),
		);
		await expect(
			client().profiles.update({
				profileId: 'profile-example',
				body: { title },
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'YouCanBookMe HTTP 422: Select a valid title.',
		});
	}
});

it('masks booking access codes and custom webhook headers in profiles', async () => {
	mockFetch.mockResolvedValueOnce(
		Response.json({
			id: 'profile-example',
			title: 'Sample',
			accessCode: 'sample-code',
			actions: [{ type: 'WEBHOOK', headers: { 'X-Webhook-Secret': 'hidden' } }],
		}),
	);
	await expect(
		client().profiles.get({ profileId: 'profile-example' }),
	).resolves.toEqual({
		id: 'profile-example',
		title: 'Sample',
		actions: [{ type: 'WEBHOOK' }],
	});
});

it('uses option credentials and account ID until encrypted values are stored', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'youcanbookme', 'default');
		const app = createCorsair({
			plugins: [youcanbookme({ key, accountId })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.youcanbookme.issue_new_dek();
		await app.youcanbookme.keys.issue_new_dek();
		mockFetch.mockImplementation(async () => Response.json([]));
		await app.youcanbookme.api.bookings.list({});
		await app.youcanbookme.keys.set_api_key('ak_stored-test');
		await app.youcanbookme.api.bookings.list({});
		await app.youcanbookme.keys.set_account_id('stored-account');
		await app.youcanbookme.api.bookings.list({});
		expect(
			mockFetch.mock.calls.map(([url, init]) => [
				new URL(String(url)).pathname,
				Buffer.from(
					new Headers(init?.headers).get('Authorization')!.slice(6),
					'base64',
				).toString(),
			]),
		).toEqual([
			['/v1/unit-account/bookings', 'unit-account:ak_unit-test'],
			['/v1/unit-account/bookings', 'unit-account:ak_stored-test'],
			['/v1/stored-account/bookings', 'stored-account:ak_stored-test'],
		]);
	} finally {
		db.cleanup();
	}
});

it('uses the documented creation-time query selectors and account link on a team member', async () => {
	mockFetch.mockResolvedValueOnce(Response.json([]));
	await client().bookings.query({
		from: '2026-12-01T00:00:00Z',
		searchTimeRangeCriteria: 'createdAt',
		sortBy: 'createdAt',
	});
	const query = new URL(String(mockFetch.mock.calls[0]?.[0])).searchParams;
	expect(query.get('searchTimeRangeCriteria')).toBe('createdAt');
	expect(query.get('sortBy')).toBe('createdAt');
	mockFetch.mockResolvedValueOnce(Response.json({}));
	await client().teamMembers.create({
		profileId: 'example-profile',
		body: { name: 'Sample', account: 'member-account' },
	});
	expect(JSON.parse(String(mockFetch.mock.calls[1]?.[1]?.body))).toMatchObject({
		account: 'member-account',
	});
});

it('rejects embedded separators inside a batch permission identifier', async () => {
	await expect(
		client().permissions.sendMany({
			permissionIds: ['prm-example,prm-other'],
			body: { requestedAction: 'pushRequest' },
		}),
	).rejects.toThrow('Invalid YouCanBookMe input');
	expect(mockFetch).not.toHaveBeenCalled();
});
