import { createFreshsalesOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { FreshsalesContext } from './index';

const ctx = {
	key: 'fixture-key',
	options: { companyDomain: 'example-company' },
	$getAccountId: async () => '',
} as FreshsalesContext;
const base = 'https://example-company.myfreshworks.com/crm/sales';
afterEach(() => jest.restoreAllMocks());

it('uses the documented Token token= authorization on the tenant host', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ filters: [{ id: 1, name: 'My Contacts' }] }),
		);
	await createFreshsalesOperation('contacts.listViews')(ctx, {});
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/contacts/filters`,
		expect.objectContaining({ method: 'GET' }),
	);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Token token=fixture-key');
});

it('requests the next numbered page of a contact view', async () => {
	const first = {
		contacts: [
			{
				id: 2000003516,
				display_name: 'James Sampleton (sample)',
				partial: true,
			},
		],
		meta: { total: 1 },
	};
	const next = { contacts: [], meta: { total: 1 } };
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(first))
		.mockResolvedValueOnce(Response.json(next));
	const list = createFreshsalesOperation('contacts.listByView');
	expect(await list(ctx, { view_id: 1, page: 1 })).toEqual(first);
	expect(await list(ctx, { view_id: 1, page: 2 })).toEqual(next);
	expect(fetcher).toHaveBeenNthCalledWith(
		1,
		`${base}/api/contacts/view/1?page=1`,
		expect.objectContaining({ method: 'GET' }),
	);
	expect(fetcher).toHaveBeenNthCalledWith(
		2,
		`${base}/api/contacts/view/1?page=2`,
		expect.objectContaining({ method: 'GET' }),
	);
});

it('sends a wrapped contact create body', async () => {
	const input = {
		contact: {
			first_name: 'James',
			last_name: 'Sampleton (sample)',
			mobile_number: '+12025550110',
		},
	};
	const response = {
		contact: { id: 1, first_name: 'James', last_name: 'Sampleton (sample)' },
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(response));
	expect(
		await createFreshsalesOperation('contacts.create')(ctx, input),
	).toEqual(response);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/contacts`,
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('deletes the contact and reads the documented boolean response', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json(true));
	expect(
		await createFreshsalesOperation('contacts.delete')(ctx, { id: 1 }),
	).toBe(true);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/contacts/1`,
		expect.objectContaining({ method: 'DELETE' }),
	);
	expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
});

it('maps the documented access-denied reason without returning the request data', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			Response.json({ message: 'Access Denied' }, { status: 403 }),
		);
	const failure = await createFreshsalesOperation('contacts.get')(ctx, {
		id: 1,
	}).catch((error: unknown) => error);
	expect(fetcher).toHaveBeenCalledWith(
		`${base}/api/contacts/1`,
		expect.objectContaining({ method: 'GET' }),
	);
	expect(failure).toMatchObject({
		status: 403,
		message: 'Access Denied (Freshsales HTTP 403)',
		body: {},
	});
	expect(errorHandlers.AUTH_ERROR.match(failure as Error)).toBe(true);
});
