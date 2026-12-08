import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import type {
	WorkOSContext,
	WorkOSKeyBuilderContext,
	WorkOSPluginOptions,
} from './index';
import { createWorkOSOperation, workos } from './index';

const ctx = {
	key: 'workos-key-fixture',
	options: {},
	$getAccountId: async () => 'test-account',
} as WorkOSContext;
const fetchMock = () => jest.spyOn(globalThis, 'fetch');
const organization = {
	object: 'organization',
	id: 'org_01EHWNCE74X7JSDV0X3SZ3KJNY',
	name: 'Acme Inc.',
	domains: [],
	metadata: { tier: 'diamond' },
	external_id: '2fe01467-f7ea-4dd2-8b79-c2b4f56d0191',
	created_at: '2026-01-15T12:00:00.000Z',
	updated_at: '2026-01-15T12:00:00.000Z',
};

afterEach(() => jest.restoreAllMocks());

// WorkOS Organization reference: List Organizations.
it('passes the after cursor from the first page on the next request', async () => {
	const first = {
		object: 'list',
		data: [organization],
		list_metadata: {
			before: 'org_01HXYZ123456789ABCDEFGHIJ',
			after: 'org_01HXYZ987654321KJIHGFEDCBA',
		},
	};
	const second = {
		object: 'list',
		data: [],
		list_metadata: { before: first.list_metadata.after, after: null },
	};
	const fetch = fetchMock()
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(second));
	const list = createWorkOSOperation('organizations.list');
	const page = await list(ctx, { limit: 1 });
	expect(page).toEqual(first);
	await expect(
		list(ctx, { limit: 1, after: page?.list_metadata?.after ?? undefined }),
	).resolves.toEqual(second);
	expect(fetch).toHaveBeenNthCalledWith(
		1,
		'https://api.workos.com/organizations?limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetch).toHaveBeenNthCalledWith(
		2,
		'https://api.workos.com/organizations?after=org_01HXYZ987654321KJIHGFEDCBA&limit=1',
		expect.objectContaining({ method: 'GET' }),
	);
});

it('keeps and classifies the documented 404 error body', async () => {
	const body = { message: 'Request could not be processed.' };
	const fetch = fetchMock().mockResolvedValue(
		Response.json(body, { status: 404 }),
	);
	const outcome = await createWorkOSOperation('organizations.get')(ctx, {
		id: organization.id,
	}).catch((error: unknown) => error);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.workos.com/organizations/org_01EHWNCE74X7JSDV0X3SZ3KJNY',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 404,
		message: 'WorkOS 404: Request could not be processed.',
		body,
	});
	expect(errorHandlers.NOT_FOUND_ERROR.match(outcome as Error)).toBe(true);
});

it('sends the documented organization create body', async () => {
	const result = { ...organization, name: 'Foo Corp' };
	const fetch = fetchMock().mockResolvedValue(
		Response.json(result, { status: 201 }),
	);
	await expect(
		createWorkOSOperation('organizations.create')(ctx, {
			name: 'Foo Corp',
			domain_data: [{ domain: 'foo-corp.com', state: 'pending' }],
			external_id: '2fe01467-f7ea-4dd2-8b79-c2b4f56d0191',
			metadata: { tier: 'diamond' },
		}),
	).resolves.toEqual(result);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.workos.com/organizations',
		expect.objectContaining({
			method: 'POST',
			body: '{"name":"Foo Corp","domain_data":[{"domain":"foo-corp.com","state":"pending"}],"metadata":{"tier":"diamond"},"external_id":"2fe01467-f7ea-4dd2-8b79-c2b4f56d0191"}',
		}),
	);
});

it('deletes the organization and accepts its empty success response', async () => {
	const fetch = fetchMock().mockResolvedValue(
		new Response(null, { status: 200 }),
	);
	await expect(
		createWorkOSOperation('organizations.delete')(ctx, { id: organization.id }),
	).resolves.toEqual({ success: true });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.workos.com/organizations/org_01EHWNCE74X7JSDV0X3SZ3KJNY',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('sends the account API key as a bearer header', async () => {
	const fetch = fetchMock().mockResolvedValue(Response.json(organization));
	const keyBuilder = workos<WorkOSPluginOptions>().keyBuilder!;
	const key = await keyBuilder(
		{
			tenantId: 'test',
			keys: { get_api_key: async () => 'bound-workos-key' },
		} as WorkOSKeyBuilderContext,
		'endpoint',
	);
	await expect(
		createWorkOSOperation('organizations.get')(
			{ ...ctx, key },
			{ id: organization.id },
		),
	).resolves.toEqual(organization);
	expect(fetch).toHaveBeenCalledWith(
		'https://api.workos.com/organizations/org_01EHWNCE74X7JSDV0X3SZ3KJNY',
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer bound-workos-key');
});

it('keeps newly issued authentication state out of the returned API error', async () => {
	const pendingToken = 'workos-pending-test-fixture';
	const body = {
		code: 'organization_selection_required',
		message: `Select an organization before continuing with ${pendingToken}.`,
		pending_authentication_token: pendingToken,
		user: { id: 'user-fixture', email: 'account@example.com' },
	};
	fetchMock().mockResolvedValue(Response.json(body, { status: 401 }));
	const outcome = await createWorkOSOperation('organizations.get')(ctx, {
		id: organization.id,
	}).catch((error: unknown) => error);
	expect(outcome).toBeInstanceOf(ApiError);
	expect(outcome).toMatchObject({
		status: 401,
		body: {
			code: 'organization_selection_required',
			message: 'Select an organization before continuing with [REDACTED].',
		},
	});
	expect(JSON.stringify(outcome)).not.toContain(pendingToken);
	expect(JSON.stringify(outcome)).not.toContain('account@example.com');
});
