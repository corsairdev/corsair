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
it('takes a deleted message that never arrived for deleted', async () => {
	const gone = {
		id: 'c1',
		type: 'EMAIL',
		subject: 'Not delivered',
		status: 'FAILED',
	};
	const remove = () =>
		endpoints.communications.delete(ctx, { communication_id: 'c1' });
	for (const status of ['FAILED', 'BOUNCED', 'SENT']) {
		mock().mockResolvedValueOnce(Response.json({ ...gone, status }));
		await expect(remove()).resolves.toMatchObject({ id: 'c1', status });
	}
	// The status of another record, or without one, is about the request.
	for (const reply of [
		{ status: 'FAILED' },
		{ ...gone, id: 'c2' },
		{ status: 'error', message: 'Saved', success: true },
	]) {
		mock().mockResolvedValueOnce(Response.json(reply));
		await expect(remove()).rejects.toThrow('communications.delete');
	}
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
it.each([
	['leasePayments', 'delete', { lease_payment_id: 'y1' }],
	['returnedPayments', 'delete', { lease_reversed_payment_id: 'r1' }],
	['expenses', 'delete', { expense_id: 'y1' }],
	[
		'returnedPayments',
		'create',
		{
			body: {
				leasePayment: 'y1',
				lease: 'l1',
				date: '2027-01-05',
				lines: [{ amount: 5, account: 'a1' }],
			},
		},
	],
] as const)(
	'%s.%s leaves a payment alone that DoorLoop processed',
	async (group, action, args) => {
		// The names come from the table above, so the input and the reply of each operation are
		// only known at run time.
		const tree = endpoints as unknown as Record<
			string,
			Record<string, (context: typeof ctx, args: object) => Promise<unknown>>
		>;
		const saved = (paymentMethod?: string) => ({
			id: 'y1',
			leasePayment: 'y1',
			lease: 'l1',
			paymentMethod,
		});
		for (const [method, text] of [
			['EPAY', 'processed this payment. Nothing was changed'],
			[undefined, 'could not be read. Nothing was changed'],
		] as const) {
			const spy = mock().mockImplementation(async () =>
				Response.json(saved(method)),
			);
			await expect(tree[group]![action]!(ctx, args)).rejects.toThrow(text);
			expect(spy.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
				true,
			);
		}
	},
);
const street = {
	street1: '9 Bay St',
	street2: null,
	city: 'Tampa',
	state: 'FL',
	zip: '33602',
	country: 'US',
};
it('replaces an address as a whole', async () => {
	const old = {
		...tenant,
		primaryAddress: {
			street1: '1 Main St',
			street2: 'apt 4',
			zip: '33101',
			lat: 25.7,
		},
	};
	const spy = mock()
		.mockResolvedValueOnce(Response.json(old))
		.mockResolvedValueOnce(Response.json(tenant));
	await endpoints.tenants.update(ctx, {
		tenant_id: 't1',
		body: { primaryAddress: street },
	});
	const { street2: _, ...sent } = street;
	expect(body(spy).primaryAddress).toEqual(sent);
	// Half an address, which the input type already refuses.
	const part = { primaryAddress: { city: 'Tampa' } } as unknown as {
		primaryAddress: typeof street;
	};
	await expect(
		endpoints.owners.update(ctx, { owner_id: 'o1', body: part }),
	).rejects.toThrow('input at body.primaryAddress.street1.');
});
it('leaves the listing of an active unit to DoorLoop, and asks whose address it is', async () => {
	const unit = {
		id: 'u1',
		name: '2B',
		property: 'p1',
		active: true,
		listing: { activeListing: true },
		rentalApplicationListing: { activeListing: true },
	};
	const spy = mock()
		.mockResolvedValueOnce(Response.json(unit))
		.mockResolvedValueOnce(Response.json(unit))
		.mockResolvedValueOnce(
			Response.json({ ...unit, address: { street1: '1 Main St' } }),
		);
	const change = () =>
		endpoints.units.update(ctx, {
			unit_id: 'u1',
			body: { description: 'Corner' },
		});
	await change();
	expect(body(spy)).toEqual({
		id: 'u1',
		name: '2B',
		property: 'p1',
		active: true,
		description: 'Corner',
	});
	await expect(change()).rejects.toThrow(
		'whether it is its own. Nothing was changed',
	);
});
it('says so when another amount was saved', async () => {
	const args = {
		body: {
			lease: 'l1',
			date: '2027-01-05',
			lines: [
				{ amount: 70.1, account: 'a1' },
				{ amount: 5, account: 'a2' },
			],
		},
	};
	const create = (lines: object[]) => {
		mock().mockResolvedValueOnce(Response.json({ lease: 'l1', lines }));
		return endpoints.leaseCharges.create(ctx, args);
	};
	for (const lines of [
		[{ amount: 5 }, { amount: 70.1 }],
		[{ amount: '5.00' }, { amount: '70.10' }],
	]) {
		await expect(create(lines)).resolves.toBeTruthy();
		await expect(create(lines.slice(1))).rejects.toThrow(
			'add up to 70.1 and not to 75.1',
		);
	}
});
it('explains a key that stopped working', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ message: 'Unauthorized' }, { status: 401 }),
	);
	await expect(endpoints.accounts.list(ctx, {})).rejects.toThrow(
		'DoorLoop keys last 90 days',
	);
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
	// never, because the input types already refuse these fields. unknown, because each
	// operation has a reply of its own, and none of these calls gets one.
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
