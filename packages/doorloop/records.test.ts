import { endpoints } from './endpoints';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';

// Contexts in these tests hold the key alone, which is all the client reads.
const ctx = { key: 'mock' } as Parameters<typeof endpoints.tenants.update>[0];
const mock = () => jest.spyOn(globalThis, 'fetch');
const body = (spy: ReturnType<typeof mock>) =>
	JSON.parse(String(spy.mock.calls.at(-1)![1]?.body));
const tenant = {
	id: 't1',
	type: 'LEASE_TENANT',
	name: 'Jane Doe',
	notes: 'Old',
	jobTitle: 'Nurse',
	prospectInfo: { status: 'NEW', maxRent: 2000 },
	portalInfo: { allowAccess: true, loginEmail: 'jane@example.org' },
};

it('reads a record before every change that replaces it', () => {
	const all: Record<string, Route> = routes;
	const puts = Object.entries(all).filter(
		([, r]) => r.method === 'PUT' && !r.path.endsWith('/pictures'),
	);
	expect(puts.length).toBeGreaterThan(9);
	for (const [id, { merge, path }] of puts)
		expect([id, merge && all[merge.from]]).toEqual([
			id,
			expect.objectContaining({ method: 'GET', path }),
		]);
});
it('keeps the rest of a record', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(tenant))
		.mockResolvedValueOnce(Response.json(tenant));
	await endpoints.tenants.update(ctx, {
		tenant_id: 't1',
		body: {
			notes: 'New',
			jobTitle: null,
			prospectInfo: { status: 'CONTACT_MADE' },
		},
	});
	const { jobTitle: _, ...rest } = tenant;
	expect(body(spy)).toEqual({
		...rest,
		notes: 'New',
		prospectInfo: { status: 'CONTACT_MADE', maxRent: 2000 },
	});
	expect(
		spy.mock.calls.map(([url, init]) => [String(url), init?.method]),
	).toEqual([
		['https://app.doorloop.com/api/tenants/t1', 'GET'],
		['https://app.doorloop.com/api/tenants/t1', 'PUT'],
	]);
});
it.each([
	{},
	[],
	{ id: 't1', name: 'Jane' },
	{ ...tenant, id: 't2' },
	{ total: 0, data: [] },
	{ data: [tenant, tenant] },
])('changes nothing when the record reads as %j', async (reply) => {
	const spy = mock().mockResolvedValueOnce(Response.json(reply));
	await expect(
		endpoints.tenants.update(ctx, { tenant_id: 't1', body: { notes: 'New' } }),
	).rejects.toThrow('Nothing was changed');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('leaves a field alone that is given as undefined', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json(tenant))
		.mockResolvedValueOnce(Response.json(tenant));
	const change = {
		notes: 'New',
		jobTitle: undefined,
		prospectInfo: { maxRent: undefined },
	};
	await endpoints.tenants.update(ctx, { tenant_id: 't1', body: change });
	expect(body(spy)).toEqual({ ...tenant, notes: 'New' });
});
it('changes no payment that DoorLoop processed', async () => {
	const payment = {
		id: 'y1',
		lease: 'l1',
		amountReceived: 5,
		paymentMethod: 'EPAY',
		ePayInfo: { method: 'CARD' },
	};
	const spy = mock().mockResolvedValueOnce(Response.json(payment));
	await expect(
		endpoints.leasePayments.update(ctx, {
			lease_payment_id: 'y1',
			body: { reference: '2' },
		}),
	).rejects.toThrow('processed this payment. Nothing was changed');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('writes a list in a filter the way DoorLoop reads it', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ total: 0, data: [] }),
	);
	await endpoints.leaseCharges.list(ctx, { filter_accounts: ['a1', 'a2'] });
	expect([...new URL(String(spy.mock.calls[0]![0])).searchParams]).toEqual([
		['filter_accounts[]', 'a1'],
		['filter_accounts[]', 'a2'],
	]);
});
it('reads an account with and without a list around it', async () => {
	const account = {
		id: 'a1',
		name: 'Rent',
		type: 'REVENUE_INCOME',
		active: true,
	};
	for (const reply of [account, { total: 1, data: [account] }]) {
		const spy = mock()
			.mockResolvedValueOnce(Response.json(reply))
			.mockResolvedValueOnce(Response.json(account));
		await endpoints.accounts.update(ctx, {
			account_id: 'a1',
			body: { name: 'Rents' },
		});
		expect(body(spy)).toEqual({ ...account, name: 'Rents' });
	}
});
it('keeps access, publishing and notifications out of the plain operations', async () => {
	const spy = mock();
	const { tenants, units, tasks, owners, leasePayments } = endpoints;
	// never, because the input types already refuse these fields.
	type Operation = (context: typeof ctx, args: never) => Promise<unknown>;
	const task = { type: 'INTERNAL_TASK', subject: 'a', status: 'NOT_STARTED' };
	const payment = {
		lease: 'l',
		amountReceived: 5,
		depositToAccount: 'a',
		autoApplyPaymentOnCharges: true,
	};
	const refused: [Operation, object, string][] = [
		[
			tenants.update,
			{ tenant_id: 't', body: { portalInfo: { allowAccess: true } } },
			'take portalInfo',
		],
		[
			tenants.update,
			{ tenant_id: 't', body: { type: 'PROSPECT_TENANT' } },
			'take type',
		],
		[
			units.update,
			{ unit_id: 'u', body: { listing: { activeListing: true } } },
			'take listing',
		],
		[units.update, { unit_id: 'u', body: { active: false } }, 'take active'],
		[
			tasks.create,
			{ body: { ...task, notifyTenants: true } },
			'take notifyTenants',
		],
		[tasks.create, { body: { ...task, type: 'WORK_ORDER' } }, 'body.type'],
		[
			tasks.update,
			{ task_id: 't', body: { notifyAssignees: true } },
			'take notifyAssignees',
		],
		[owners.update, { owner_id: 'o', body: { active: false } }, 'take active'],
		[
			leasePayments.create,
			{ body: { ...payment, paymentMethod: 'EPAY' } },
			'body.paymentMethod',
		],
	];
	for (const [run, args, text] of refused)
		await expect(run(ctx, args as never)).rejects.toThrow(text);
	expect(spy).not.toHaveBeenCalled();
});
it('tells nobody about a plain task', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json({ id: 'k1' }));
	await endpoints.tasks.update(ctx, {
		task_id: 'k1',
		body: { status: 'COMPLETED' },
	});
	expect(body(spy)).toEqual({
		notifyTenants: false,
		notifyAssignees: false,
		status: 'COMPLETED',
	});
});
it('reads one row of the rent roll and many', async () => {
	const row = { unitId: 'u1', unitName: '12', marketRent: 1000 };
	const spy = mock()
		.mockResolvedValueOnce(Response.json(row))
		.mockResolvedValueOnce(Response.json([row, row]));
	expect(await endpoints.reports.rentRoll(ctx, {})).toEqual(row);
	expect(await endpoints.reports.rentRoll(ctx, {})).toEqual([row, row]);
	expect(spy).toHaveBeenCalledTimes(2);
});
it('explains a key without the right to something', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ message: 'private' }, { status: 405 }),
	);
	await expect(endpoints.accounts.list(ctx, {})).rejects.toThrow(
		'The user behind this API key has no right',
	);
});
