import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import fixtures from './fixtures.json';
import { clickfunnels } from './index';

const key = 'unit-clickfunnels-key';
const subdomain = 'example-workspace';
const client = () =>
	createCorsair({ plugins: [clickfunnels({ key, subdomain })] }).clickfunnels
		.api;
let fetchMock: jest.SpyInstance<
	ReturnType<typeof fetch>,
	Parameters<typeof fetch>
>;

beforeEach(() => {
	fetchMock = jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

it.each(fixtures)(
	'$op follows the published method, route, and input contract',
	async ({ op, url, method, args, answer, status, paginated }) => {
		fetchMock.mockResolvedValueOnce(
			answer === null
				? new Response(null, { status })
				: Response.json(answer, { status }),
		);
		const [group = '', action = ''] = op.split('.');
		const api = client() as unknown as Record<
			string,
			Record<string, (value: unknown) => Promise<unknown>>
		>;
		const actual = await api[group]![action]!(args);
		if (answer === null) expect(actual).toEqual({ ok: true, status });
		else if (paginated) expect(actual).toEqual({ data: answer });
		else expect(actual).toEqual(answer);
		const [request, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(request)).toBe(url);
		expect(init?.method).toBe(method);
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Bearer ${key}`,
		);
		expect(new Headers(init?.headers).get('User-Agent')).toBe(
			'Corsair-ClickFunnels',
		);
		expect(init?.body).toBe(
			'body' in args ? JSON.stringify(args.body) : undefined,
		);
	},
);

it('sends Rails bracket filters and returns the provider pagination cursor', async () => {
	fetchMock.mockResolvedValueOnce(
		Response.json([{ id: 42 }], { headers: { 'Pagination-Next': '42' } }),
	);
	await expect(
		client().contact.list({
			workspace_id: '123',
			after: '20',
			expand: ['email_engagement'],
			filter: { email_address: 'sample@example.com' },
		}),
	).resolves.toEqual({ data: [{ id: 42 }], nextCursor: '42' });
	const query = new URL(String(fetchMock.mock.calls[0]?.[0])).searchParams;
	expect(query.get('filter[email_address]')).toBe('sample@example.com');
	expect(query.getAll('expand[]')).toEqual(['email_engagement']);
	expect(query.get('after')).toBe('20');
});

it('keeps an otherwise useful validation error when the sent name has no letters or digits', async () => {
	for (const first_name of ['', ' ', '-']) {
		fetchMock.mockResolvedValueOnce(
			Response.json(
				{ errors: { first_name: ['Use a valid name.'] } },
				{ status: 422 },
			),
		);
		await expect(
			client().contact.create({
				workspace_id: '42',
				body: { contact: { first_name } },
			}),
		).rejects.toMatchObject({
			status: 422,
			message: 'ClickFunnels HTTP 422: first_name: Use a valid name.',
		});
	}
});

it('preserves successful empty list and mutation responses', async () => {
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	fetchMock.mockResolvedValueOnce(new Response(null, { status: 201 }));
	await expect(client().team.list({})).resolves.toEqual({
		ok: true,
		status: 200,
	});
	await expect(
		client().contact.create({
			workspace_id: '42',
			body: { contact: { email_address: 'sample@example.com' } },
		}),
	).resolves.toEqual({ ok: true, status: 201 });
});

it('uses encrypted API keys and workspace settings before default options', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'clickfunnels', 'default');
		const app = createCorsair({
			plugins: [clickfunnels({ key, subdomain })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.clickfunnels.issue_new_dek();
		await app.clickfunnels.keys.issue_new_dek();
		fetchMock.mockImplementation(async () => Response.json([]));
		await app.clickfunnels.api.contact.list({ workspace_id: '42' });
		await app.clickfunnels.keys.set_api_key('unit-stored');
		await app.clickfunnels.api.contact.list({ workspace_id: '42' });
		await app.clickfunnels.keys.set_subdomain('stored-workspace');
		await app.clickfunnels.api.contact.list({ workspace_id: '42' });
		expect(
			fetchMock.mock.calls.map(([url, init]) => [
				new URL(String(url)).hostname,
				new Headers(init?.headers).get('Authorization'),
			]),
		).toEqual([
			['example-workspace.myclickfunnels.com', 'Bearer unit-clickfunnels-key'],
			['example-workspace.myclickfunnels.com', 'Bearer unit-stored'],
			['stored-workspace.myclickfunnels.com', 'Bearer unit-stored'],
		]);
	} finally {
		db.cleanup();
	}
});

it('redacts dynamic record keys in input validation and retains schema field names', async () => {
	await expect(
		client().contact.create({
			workspace_id: '42',
			body: { contact: { custom_attributes: { 'private-customer-key': 42 } } },
		} as never),
	).rejects.toThrow(/body\.contact\.custom_attributes\.\*.*expected string/);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('preserves a date-based retry hint beyond the read retry budget', async () => {
	const until = new Date(Date.now() + 120_000);
	fetchMock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Slow down' },
			{ status: 429, headers: { 'Retry-After': until.toUTCString() } },
		),
	);
	await expect(client().team.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: expect.any(Number),
	});
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('selects the exact workspace host from a provider OAuth response', async () => {
	const resolver = clickfunnels().oauthWebhookTenantLinkResolver!;
	await expect(
		Promise.resolve(
			resolver({
				access_token: key,
				workspace_url: 'https://example-workspace.myclickfunnels.com',
			}),
		),
	).resolves.toEqual({
		linkType: 'subdomain',
		externalId: 'example-workspace',
	});
	await expect(
		Promise.resolve(
			resolver({
				access_token: key,
				workspace_url:
					'https://example-workspace.myclickfunnels.com.example.com',
			}),
		),
	).resolves.toBeNull();
});
