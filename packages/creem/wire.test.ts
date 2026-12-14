import { createCorsair } from 'corsair/core';
import { creemEndpointMeta } from './endpoints';
import { creem } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [creem({ key, permissions: { mode: 'open' } })],
}).creem.api;
const readonly = createCorsair({
	plugins: [creem({ key, permissions: { mode: 'readonly' } })],
}).creem.api;
it('affiliates.createInvite sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.affiliates.createInvite>[0] = {
		body: { email: 'member@example.com', name: 'Example' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		email: 'member@example.com',
		status: 'status_1',
		created_at: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['affiliates.createInvite'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.affiliates.createInvite(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.affiliates.createInvite(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/affiliates/invites',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('affiliates.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.affiliates.get>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		email: 'member@example.com',
		status: 'status_1',
		referral_code: 'referral_code_1',
		referral_link: 'referral_link_1',
		clicks: 1,
		conversions: 1,
		earnings: 1,
		currency: 'USD',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['affiliates.get'].riskLevel).toBe('read');
	expect(await api.affiliates.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/affiliates/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('affiliates.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.affiliates.list>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['affiliates.list'].riskLevel).toBe('read');
	expect(await api.affiliates.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/affiliates');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('affiliates.listCommissions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.affiliates.listCommissions>[0] = {
		id: 'example_1',
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['affiliates.listCommissions'].riskLevel).toBe(
		'read',
	);
	expect(await api.affiliates.listCommissions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/affiliates/example_1/commissions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('affiliates.listInvites sends GET with read permissions', async () => {
	const args: Parameters<typeof api.affiliates.listInvites>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['affiliates.listInvites'].riskLevel).toBe('read');
	expect(await api.affiliates.listInvites(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/affiliates/invites',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('catalog.getCatalogRevision sends GET with read permissions', async () => {
	const args: Parameters<typeof api.catalog.getCatalogRevision>[0] = {};
	const expected = { revision: 'revision_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['catalog.getCatalogRevision'].riskLevel).toBe(
		'read',
	);
	expect(await api.catalog.getCatalogRevision(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/catalog/revision',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('catalog.promote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.catalog.promote>[0] = {
		body: { select: { meters: 'all' } },
	};
	const expected = {
		run_id: 'run_1',
		dry_run: false,
		summary: {
			created: 1,
			updated: 1,
			unchanged: 1,
			needs_key: 1,
			conflict: 1,
			failed: 1,
			blocked: 1,
			not_written: 1,
		},
		items: [],
		validation: {
			scope: 'scope_1',
			batches: 1,
			checked_batches: 1,
			passed: false,
			written: false,
		},
		next_cursor: 'next_cursor_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['catalog.promote'].riskLevel).toBe('destructive');
	await expect(readonly.catalog.promote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.catalog.promote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/catalog/promote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('catalog.validate sends POST with read permissions', async () => {
	const args: Parameters<typeof api.catalog.validate>[0] = {
		body: { items: [{ kind: 'meter', body: { id: 'item_1' } }] },
	};
	const expected = { object: 'object_1', valid: false, items: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['catalog.validate'].riskLevel).toBe('read');
	expect(await api.catalog.validate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/catalog/validate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('checkouts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.checkouts.create>[0] = {
		body: { product_id: 'product_1' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		status: 'pending',
		product: 'product_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['checkouts.create'].riskLevel).toBe('write');
	await expect(readonly.checkouts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.checkouts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/checkouts');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('checkouts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.checkouts.get>[0] = {
		checkout_id: 'checkout_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		status: 'pending',
		product: 'product_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['checkouts.get'].riskLevel).toBe('read');
	expect(await api.checkouts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/checkouts');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ checkout_id: ['checkout_1'] });
	expect(init?.body).toBeUndefined();
});
it('credits.closeAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.closeAccount>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		customer_id: 'customer_1',
		name: 'Example',
		unit_label: 'unit_label_1',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.closeAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.closeAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.closeAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/close',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('credits.createAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.createAccount>[0] = {
		body: { customer_id: 'customer_1' },
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		customer_id: 'customer_1',
		name: 'Example',
		unit_label: 'unit_label_1',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.createAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.createAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.createAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('credits.creditAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.creditAccount>[0] = {
		id: 'example_1',
		body: {
			amount: '100',
			reference: 'reference_1',
			idempotency_key: 'idempotency_key_1',
		},
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		reference: 'reference_1',
		idempotency_key: 'idempotency_key_1',
		moderation_id: 'moderation_1',
		entries: [],
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.creditAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.creditAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.creditAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/credit',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('credits.debitAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.debitAccount>[0] = {
		id: 'example_1',
		body: {
			amount: '100',
			reference: 'reference_1',
			idempotency_key: 'idempotency_key_1',
		},
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		reference: 'reference_1',
		idempotency_key: 'idempotency_key_1',
		moderation_id: 'moderation_1',
		entries: [],
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.debitAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.debitAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.debitAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/debit',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('credits.freezeAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.freezeAccount>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		customer_id: 'customer_1',
		name: 'Example',
		unit_label: 'unit_label_1',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.freezeAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.freezeAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.freezeAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/freeze',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('credits.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.credits.getAccount>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		customer_id: 'customer_1',
		name: 'Example',
		unit_label: 'unit_label_1',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.getAccount'].riskLevel).toBe('read');
	expect(await api.credits.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('credits.getAccountBalance sends GET with read permissions', async () => {
	const args: Parameters<typeof api.credits.getAccountBalance>[0] = {
		id: 'example_1',
	};
	const expected = { balance: 'balance_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.getAccountBalance'].riskLevel).toBe('read');
	expect(await api.credits.getAccountBalance(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/balance',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('credits.getTransaction sends GET with read permissions', async () => {
	const args: Parameters<typeof api.credits.getTransaction>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		reference: 'reference_1',
		idempotency_key: 'idempotency_key_1',
		moderation_id: 'moderation_1',
		entries: [],
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.getTransaction'].riskLevel).toBe('read');
	expect(await api.credits.getTransaction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/transactions/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('credits.listAccountEntries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.credits.listAccountEntries>[0] = {
		id: 'example_1',
		limit: 10,
	};
	const expected = { object: 'object_1', data: [], has_more: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.listAccountEntries'].riskLevel).toBe(
		'read',
	);
	expect(await api.credits.listAccountEntries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/entries',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('credits.listAccounts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.credits.listAccounts>[0] = { limit: 10 };
	const expected = { object: 'object_1', data: [], has_more: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.listAccounts'].riskLevel).toBe('read');
	expect(await api.credits.listAccounts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('credits.listTransactionsByReference sends GET with read permissions', async () => {
	const args: Parameters<typeof api.credits.listTransactionsByReference>[0] = {
		reference: 'reference_1',
	};
	const expected = { object: 'object_1', data: [], has_more: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(
		creemEndpointMeta['credits.listTransactionsByReference'].riskLevel,
	).toBe('read');
	expect(await api.credits.listTransactionsByReference(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/transactions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ reference: ['reference_1'] });
	expect(init?.body).toBeUndefined();
});
it('credits.postTransaction sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.postTransaction>[0] = {
		body: {
			reference: 'reference_1',
			idempotency_key: 'idempotency_key_1',
			entries: [{ account_id: 'account_1', side: 'debit', amount: '100' }],
		},
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		reference: 'reference_1',
		idempotency_key: 'idempotency_key_1',
		moderation_id: 'moderation_1',
		entries: [],
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.postTransaction'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.postTransaction(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.postTransaction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/transactions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('credits.reverseAccountTransaction sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.reverseAccountTransaction>[0] = {
		id: 'example_1',
		body: { transaction_id: 'transaction_1' },
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		reference: 'reference_1',
		idempotency_key: 'idempotency_key_1',
		moderation_id: 'moderation_1',
		entries: [],
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.reverseAccountTransaction'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.credits.reverseAccountTransaction(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.reverseAccountTransaction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/reverse',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('credits.reverseTransaction sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.reverseTransaction>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		reference: 'reference_1',
		idempotency_key: 'idempotency_key_1',
		moderation_id: 'moderation_1',
		entries: [],
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.reverseTransaction'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.reverseTransaction(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.reverseTransaction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/transactions/example_1/reverse',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('credits.unfreezeAccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.credits.unfreezeAccount>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		customer_id: 'customer_1',
		name: 'Example',
		unit_label: 'unit_label_1',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['credits.unfreezeAccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.credits.unfreezeAccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.credits.unfreezeAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customer-credits/accounts/example_1/unfreeze',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('customers.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.customers.create>[0] = {
		body: { email: 'member@example.com' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		email: 'member@example.com',
		country: 'US',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.create'].riskLevel).toBe('write');
	await expect(readonly.customers.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.customers.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/customers');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('customers.createBillingLink sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.customers.createBillingLink>[0] = {
		body: { customer_id: 'customer_1' },
	};
	const expected = { customer_portal_link: 'customer_portal_link_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.createBillingLink'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.customers.createBillingLink(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.customers.createBillingLink(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customers/billing',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('customers.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.customers.get>[0] = {
		customer_id: 'customer_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		email: 'member@example.com',
		country: 'US',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.get'].riskLevel).toBe('read');
	expect(await api.customers.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/customers');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ customer_id: ['customer_1'] });
	expect(init?.body).toBeUndefined();
});
it('customers.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.customers.list>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.list'].riskLevel).toBe('read');
	expect(await api.customers.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customers/list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('customers.listLicenses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.customers.listLicenses>[0] = {
		id: 'example_1',
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.listLicenses'].riskLevel).toBe('read');
	expect(await api.customers.listLicenses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customers/example_1/licenses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('customers.listOrders sends GET with read permissions', async () => {
	const args: Parameters<typeof api.customers.listOrders>[0] = {
		id: 'example_1',
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.listOrders'].riskLevel).toBe('read');
	expect(await api.customers.listOrders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customers/example_1/orders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('customers.listSubscriptions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.customers.listSubscriptions>[0] = {
		id: 'example_1',
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.listSubscriptions'].riskLevel).toBe(
		'read',
	);
	expect(await api.customers.listSubscriptions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/customers/example_1/subscriptions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('customers.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.customers.update>[0] = {
		body: { customer_id: 'cust_1', name: 'Robin' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		email: 'member@example.com',
		country: 'US',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['customers.update'].riskLevel).toBe('write');
	await expect(readonly.customers.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.customers.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/customers');
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('discounts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.discounts.create>[0] = {
		'Idempotency-Key': 'example-request-42',
		body: {
			name: 'Launch',
			code: 'LAUNCH',
			type: 'percentage',
			percentage: 10,
			duration: 'once',
		},
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		status: 'deleted',
		name: 'Example',
		code: '123456',
		type: 'percentage',
		external_id: 'external_1',
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['discounts.create'].riskLevel).toBe('write');
	await expect(readonly.discounts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.discounts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/discounts');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('discounts.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.discounts.delete>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		status: 'deleted',
		name: 'Example',
		code: '123456',
		type: 'percentage',
		external_id: 'external_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['discounts.delete'].riskLevel).toBe('destructive');
	await expect(readonly.discounts.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.discounts.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/discounts/example_1/delete',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('discounts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.discounts.get>[0] = {
		discount_code: 'discount_code_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		status: 'deleted',
		name: 'Example',
		code: '123456',
		type: 'percentage',
		external_id: 'external_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['discounts.get'].riskLevel).toBe('read');
	expect(await api.discounts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/discounts');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ discount_code: ['discount_code_1'] });
	expect(init?.body).toBeUndefined();
});
it('discounts.search sends GET with read permissions', async () => {
	const args: Parameters<typeof api.discounts.search>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['discounts.search'].riskLevel).toBe('read');
	expect(await api.discounts.search(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/discounts/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('discounts.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.discounts.update>[0] = {
		id: 'example_1',
		body: { name: 'Example' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		status: 'deleted',
		name: 'Example',
		code: '123456',
		type: 'percentage',
		external_id: 'external_1',
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['discounts.update'].riskLevel).toBe('destructive');
	await expect(readonly.discounts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.discounts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/discounts/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('licenses.activate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.licenses.activate>[0] = {
		body: { key: 'key_1', instance_name: 'instance_name_1' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product_id: 'product_1',
		status: 'inactive',
		activation: 1,
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['licenses.activate'].riskLevel).toBe('destructive');
	await expect(readonly.licenses.activate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.licenses.activate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/licenses/activate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('licenses.deactivate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.licenses.deactivate>[0] = {
		body: { key: 'key_1', instance_id: 'instance_1' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product_id: 'product_1',
		status: 'inactive',
		activation: 1,
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['licenses.deactivate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.licenses.deactivate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.licenses.deactivate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/licenses/deactivate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('licenses.listInstances sends GET with read permissions', async () => {
	const args: Parameters<typeof api.licenses.listInstances>[0] = {
		id: 'example_1',
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['licenses.listInstances'].riskLevel).toBe('read');
	expect(await api.licenses.listInstances(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/licenses/example_1/instances',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('licenses.validate sends POST with read permissions', async () => {
	const args: Parameters<typeof api.licenses.validate>[0] = {
		body: { key: 'key_1', instance_id: 'instance_1' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product_id: 'product_1',
		status: 'inactive',
		activation: 1,
		created_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['licenses.validate'].riskLevel).toBe('read');
	expect(await api.licenses.validate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/licenses/validate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('meters.archive sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.meters.archive>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		name: 'Example',
		event_name: 'event_name_1',
		aggregation: 'count',
		aggregation_property: 'aggregation_property_1',
		filter: { conjunction: 'and', clauses: [] },
		unit_label: 'unit_label_1',
		status: 'active',
		external_id: 'external_1',
		locked: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.archive'].riskLevel).toBe('destructive');
	await expect(readonly.meters.archive(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.meters.archive(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/meters/example_1/archive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('meters.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.meters.create>[0] = {
		'Idempotency-Key': 'example-request-42',
		body: {
			name: 'Imports',
			event_name: 'import.created',
			aggregation: 'count',
		},
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		name: 'Example',
		event_name: 'event_name_1',
		aggregation: 'count',
		aggregation_property: 'aggregation_property_1',
		filter: { conjunction: 'and', clauses: [] },
		unit_label: 'unit_label_1',
		status: 'active',
		external_id: 'external_1',
		locked: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.create'].riskLevel).toBe('write');
	await expect(readonly.meters.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.meters.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/meters');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('meters.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meters.get>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		name: 'Example',
		event_name: 'event_name_1',
		aggregation: 'count',
		aggregation_property: 'aggregation_property_1',
		filter: { conjunction: 'and', clauses: [] },
		unit_label: 'unit_label_1',
		status: 'active',
		external_id: 'external_1',
		locked: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.get'].riskLevel).toBe('read');
	expect(await api.meters.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/meters/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('meters.getMeterConsumedUnits sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meters.getMeterConsumedUnits>[0] = {
		id: 'example_1',
		customer_id: 'customer_1',
	};
	const expected = {
		meter_id: 'meter_1',
		customer_id: 'customer_1',
		units: 'units_1',
		period_start: 'period_start_1',
		period_end: 'period_end_1',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.getMeterConsumedUnits'].riskLevel).toBe(
		'read',
	);
	expect(await api.meters.getMeterConsumedUnits(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/meters/example_1/consumed',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ customer_id: ['customer_1'] });
	expect(init?.body).toBeUndefined();
});
it('meters.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.meters.list>[0] = { limit: 10 };
	const expected = { object: 'object_1', data: [], has_more: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.list'].riskLevel).toBe('read');
	expect(await api.meters.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/meters');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('meters.preview sends POST with read permissions', async () => {
	const args: Parameters<typeof api.meters.preview>[0] = {
		body: { event_name: 'event_name_1', aggregation: 'count' },
	};
	const expected = {
		matched_events: 1,
		units: 'units_1',
		distinct_customers: 1,
		daily: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.preview'].riskLevel).toBe('read');
	expect(await api.meters.preview(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/meters/preview',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('meters.previewExisting sends POST with read permissions', async () => {
	const args: Parameters<typeof api.meters.previewExisting>[0] = {
		id: 'example_1',
	};
	const expected = {
		matched_events: 1,
		units: 'units_1',
		distinct_customers: 1,
		daily: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.previewExisting'].riskLevel).toBe('read');
	expect(await api.meters.previewExisting(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/meters/example_1/preview',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('meters.unarchive sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.meters.unarchive>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		name: 'Example',
		event_name: 'event_name_1',
		aggregation: 'count',
		aggregation_property: 'aggregation_property_1',
		filter: { conjunction: 'and', clauses: [] },
		unit_label: 'unit_label_1',
		status: 'active',
		external_id: 'external_1',
		locked: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.unarchive'].riskLevel).toBe('destructive');
	await expect(readonly.meters.unarchive(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.meters.unarchive(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/meters/example_1/unarchive',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('meters.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.meters.update>[0] = {
		id: 'example_1',
		body: { name: 'Example' },
	};
	const expected = {
		id: 'example_1',
		store_id: 'store_1',
		name: 'Example',
		event_name: 'event_name_1',
		aggregation: 'count',
		aggregation_property: 'aggregation_property_1',
		filter: { conjunction: 'and', clauses: [] },
		unit_label: 'unit_label_1',
		status: 'active',
		external_id: 'external_1',
		locked: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['meters.update'].riskLevel).toBe('destructive');
	await expect(readonly.meters.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.meters.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/meters/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('moderation.screenPrompt sends POST with read permissions', async () => {
	const args: Parameters<typeof api.moderation.screenPrompt>[0] = {
		body: { prompt: 'prompt_1' },
	};
	const expected = {
		id: 'example_1',
		object: 'object_1',
		prompt: 'prompt_1',
		decision: 'allow',
		usage: { units: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['moderation.screenPrompt'].riskLevel).toBe('read');
	expect(await api.moderation.screenPrompt(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/moderation/prompt',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('productGroups.addProduct sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.productGroups.addProduct>[0] = {
		id: 'example_1',
		body: { id: 'example_1' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		external_id: 'external_1',
		products: [],
		upgrades_enabled: false,
		upgrade_behavior: 'proration-charge-immediately',
		upsells_enabled: false,
		is_active: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['productGroups.addProduct'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.productGroups.addProduct(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.productGroups.addProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/product-groups/example_1/products',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('productGroups.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.productGroups.create>[0] = {
		body: { name: 'Plans' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		external_id: 'external_1',
		products: [],
		upgrades_enabled: false,
		upgrade_behavior: 'proration-charge-immediately',
		upsells_enabled: false,
		is_active: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['productGroups.create'].riskLevel).toBe('write');
	await expect(readonly.productGroups.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.productGroups.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/product-groups',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('productGroups.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.productGroups.delete>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		external_id: 'external_1',
		products: [],
		upgrades_enabled: false,
		upgrade_behavior: 'proration-charge-immediately',
		upsells_enabled: false,
		is_active: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['productGroups.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.productGroups.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.productGroups.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/product-groups/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('productGroups.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.productGroups.get>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		external_id: 'external_1',
		products: [],
		upgrades_enabled: false,
		upgrade_behavior: 'proration-charge-immediately',
		upsells_enabled: false,
		is_active: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['productGroups.get'].riskLevel).toBe('read');
	expect(await api.productGroups.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/product-groups/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('productGroups.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.productGroups.list>[0] = { limit: 10 };
	const expected = { object: 'object_1', data: [], has_more: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['productGroups.list'].riskLevel).toBe('read');
	expect(await api.productGroups.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/product-groups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('productGroups.removeProduct sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.productGroups.removeProduct>[0] = {
		id: 'example_1',
		product_id: 'product_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		external_id: 'external_1',
		products: [],
		upgrades_enabled: false,
		upgrade_behavior: 'proration-charge-immediately',
		upsells_enabled: false,
		is_active: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['productGroups.removeProduct'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.productGroups.removeProduct(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.productGroups.removeProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/product-groups/example_1/products/product_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('productGroups.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.productGroups.update>[0] = {
		id: 'example_1',
		body: { name: 'Example' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		external_id: 'external_1',
		products: [],
		upgrades_enabled: false,
		upgrade_behavior: 'proration-charge-immediately',
		upsells_enabled: false,
		is_active: false,
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['productGroups.update'].riskLevel).toBe('write');
	await expect(readonly.productGroups.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.productGroups.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/product-groups/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('products.archive sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.products.archive>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		price: 1,
		currency: 'USD',
		billing_type: 'recurring',
		billing_period: 'every-month',
		status: 'active',
		tax_mode: 'inclusive',
		tax_category: 'saas',
		external_id: 'external_1',
		metadata: { id: 'item_1' },
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['products.archive'].riskLevel).toBe('destructive');
	await expect(readonly.products.archive(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.products.archive(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/products/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('products.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.products.create>[0] = {
		'Idempotency-Key': 'example-request-42',
		body: {
			name: 'Guide',
			description: 'Field guide',
			price: 1200,
			currency: 'USD',
			billing_type: 'onetime',
			tax_category: 'digital-goods-service',
		},
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		price: 1,
		currency: 'USD',
		billing_type: 'recurring',
		billing_period: 'every-month',
		status: 'active',
		tax_mode: 'inclusive',
		tax_category: 'saas',
		external_id: 'external_1',
		metadata: { id: 'item_1' },
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
		custom_fields: [{ type: 'text', label: 'Company', key: 'companyName' }],
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [
				{
					code: 'reference_not_found',
					path: 'usage_prices[0]',
					key: 'requests',
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['products.create'].riskLevel).toBe('destructive');
	await expect(readonly.products.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.products.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/products');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'example-request-42',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('products.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.products.get>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		price: 1,
		currency: 'USD',
		billing_type: 'recurring',
		billing_period: 'every-month',
		status: 'active',
		tax_mode: 'inclusive',
		tax_category: 'saas',
		external_id: 'external_1',
		metadata: { id: 'item_1' },
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['products.get'].riskLevel).toBe('read');
	expect(await api.products.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/products/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('products.listPrices sends GET with read permissions', async () => {
	const args: Parameters<typeof api.products.listPrices>[0] = {
		id: 'example_1',
	};
	const expected = {
		items: [],
		subscriptions_without_price_version: {
			total: 1,
			by_status: {
				active: 1,
				trialing: 1,
				past_due: 1,
				scheduled_cancel: 1,
				paused: 1,
				unpaid: 1,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['products.listPrices'].riskLevel).toBe('read');
	expect(await api.products.listPrices(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/products/example_1/prices',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('products.search sends GET with read permissions', async () => {
	const args: Parameters<typeof api.products.search>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['products.search'].riskLevel).toBe('read');
	expect(await api.products.search(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/products/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('products.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.products.update>[0] = {
		id: 'example_1',
		body: { name: 'Example', image_urls: null },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		name: 'Example',
		description: 'Example',
		price: 1,
		currency: 'USD',
		billing_type: 'recurring',
		billing_period: 'every-month',
		status: 'active',
		tax_mode: 'inclusive',
		tax_category: 'saas',
		external_id: 'external_1',
		metadata: { id: 'item_1' },
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
		custom_fields: [{ type: 'text', label: 'Company', key: 'companyName' }],
		write_result: {
			result: 'result_1',
			dry_run: false,
			changes: [],
			warnings: [
				{
					code: 'reference_not_found',
					path: 'usage_prices[0]',
					key: 'requests',
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['products.update'].riskLevel).toBe('destructive');
	await expect(readonly.products.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.products.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/products/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('refunds.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.refunds.create>[0] = {
		body: { transaction_id: 'transaction_1' },
	};
	const expected = { status: 'pending' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['refunds.create'].riskLevel).toBe('destructive');
	await expect(readonly.refunds.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.refunds.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/refunds');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('splits.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.splits.create>[0] = {
		body: {
			type: 'product',
			type_reference: 'prod_example',
			recipients: [
				{
					recipient_type: 'email',
					recipient_reference: 'partner@example.com',
					amount: 10,
				},
			],
		},
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		store_id: 'store_1',
		type: 'store',
		type_reference: 'type_reference_1',
		enabled: false,
		recipients: [],
		created_at: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['splits.create'].riskLevel).toBe('destructive');
	await expect(readonly.splits.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.splits.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/splits');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('splits.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.splits.delete>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		store_id: 'store_1',
		type: 'store',
		type_reference: 'type_reference_1',
		enabled: false,
		recipients: [],
		created_at: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['splits.delete'].riskLevel).toBe('destructive');
	await expect(readonly.splits.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.splits.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/splits/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('splits.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.splits.get>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		store_id: 'store_1',
		type: 'store',
		type_reference: 'type_reference_1',
		enabled: false,
		recipients: [],
		created_at: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['splits.get'].riskLevel).toBe('read');
	expect(await api.splits.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/splits/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('splits.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.splits.list>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['splits.list'].riskLevel).toBe('read');
	expect(await api.splits.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/splits');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('stats.getMetricsSummary sends GET with read permissions', async () => {
	const args: Parameters<typeof api.stats.getMetricsSummary>[0] = {};
	const expected = {
		store_id: 'store_1',
		totals: {
			totalProducts: 1,
			totalSubscriptions: 1,
			totalCustomers: 1,
			totalPayments: 1,
			activeSubscriptions: 1,
			totalRevenue: 1,
			totalNetRevenue: 1,
			netMonthlyRecurringRevenue: 1,
			monthlyRecurringRevenue: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['stats.getMetricsSummary'].riskLevel).toBe('read');
	expect(await api.stats.getMetricsSummary(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/stats/summary',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('subscriptions.cancel sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscriptions.cancel>[0] = {
		id: 'example_1',
		body: { mode: 'immediate' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			name: 'Example',
			description: 'Example',
			price: 1,
			currency: 'USD',
			billing_type: 'recurring',
			billing_period: 'every-month',
			status: 'active',
			tax_mode: 'inclusive',
			tax_category: 'saas',
			external_id: 'external_1',
			metadata: { id: 'item_1' },
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		customer: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			email: 'member@example.com',
			country: 'US',
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		collection_method: 'charge_automatically',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.cancel'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscriptions.cancel(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscriptions.cancel(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions/example_1/cancel',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscriptions.endTrial sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscriptions.endTrial>[0] = {
		id: 'example_1',
		body: { charge_behavior: 'charge_immediately' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			name: 'Example',
			description: 'Example',
			price: 1,
			currency: 'USD',
			billing_type: 'recurring',
			billing_period: 'every-month',
			status: 'active',
			tax_mode: 'inclusive',
			tax_category: 'saas',
			external_id: 'external_1',
			metadata: { id: 'item_1' },
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		customer: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			email: 'member@example.com',
			country: 'US',
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		collection_method: 'charge_automatically',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.endTrial'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscriptions.endTrial(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscriptions.endTrial(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions/example_1/end-trial',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscriptions.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subscriptions.get>[0] = {
		subscription_id: 'subscription_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			name: 'Example',
			description: 'Example',
			price: 1,
			currency: 'USD',
			billing_type: 'recurring',
			billing_period: 'every-month',
			status: 'active',
			tax_mode: 'inclusive',
			tax_category: 'saas',
			external_id: 'external_1',
			metadata: { id: 'item_1' },
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		customer: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			email: 'member@example.com',
			country: 'US',
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		collection_method: 'charge_automatically',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.get'].riskLevel).toBe('read');
	expect(await api.subscriptions.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ subscription_id: ['subscription_1'] });
	expect(init?.body).toBeUndefined();
});
it('subscriptions.pause sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscriptions.pause>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			name: 'Example',
			description: 'Example',
			price: 1,
			currency: 'USD',
			billing_type: 'recurring',
			billing_period: 'every-month',
			status: 'active',
			tax_mode: 'inclusive',
			tax_category: 'saas',
			external_id: 'external_1',
			metadata: { id: 'item_1' },
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		customer: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			email: 'member@example.com',
			country: 'US',
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		collection_method: 'charge_automatically',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.pause'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscriptions.pause(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscriptions.pause(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions/example_1/pause',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('subscriptions.resume sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscriptions.resume>[0] = {
		id: 'example_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			name: 'Example',
			description: 'Example',
			price: 1,
			currency: 'USD',
			billing_type: 'recurring',
			billing_period: 'every-month',
			status: 'active',
			tax_mode: 'inclusive',
			tax_category: 'saas',
			external_id: 'external_1',
			metadata: { id: 'item_1' },
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		customer: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			email: 'member@example.com',
			country: 'US',
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		collection_method: 'charge_automatically',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.resume'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscriptions.resume(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscriptions.resume(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions/example_1/resume',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('subscriptions.search sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subscriptions.search>[0] = {
		page_number: 1,
		page_size: 10,
		status: ['active', 'past_due'],
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.search'].riskLevel).toBe('read');
	expect(await api.subscriptions.search(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		page_number: ['1'],
		page_size: ['10'],
		status: ['active', 'past_due'],
	});
	expect(init?.body).toBeUndefined();
});
it('subscriptions.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscriptions.update>[0] = {
		id: 'example_1',
		body: { items: [{ id: 'sitem_1', units: 2 }] },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			name: 'Example',
			description: 'Example',
			price: 1,
			currency: 'USD',
			billing_type: 'recurring',
			billing_period: 'every-month',
			status: 'active',
			tax_mode: 'inclusive',
			tax_category: 'saas',
			external_id: 'external_1',
			metadata: { id: 'item_1' },
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		customer: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			email: 'member@example.com',
			country: 'US',
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		collection_method: 'charge_automatically',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.update'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscriptions.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscriptions.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions/example_1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('subscriptions.upgrade sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subscriptions.upgrade>[0] = {
		id: 'example_1',
		body: { product_id: 'product_1' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		product: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			name: 'Example',
			description: 'Example',
			price: 1,
			currency: 'USD',
			billing_type: 'recurring',
			billing_period: 'every-month',
			status: 'active',
			tax_mode: 'inclusive',
			tax_category: 'saas',
			external_id: 'external_1',
			metadata: { id: 'item_1' },
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		customer: {
			id: 'example_1',
			mode: 'test',
			object: 'object_1',
			email: 'member@example.com',
			country: 'US',
			created_at: '2026-01-02T00:00:00Z',
			updated_at: '2026-01-02T00:00:00Z',
		},
		collection_method: 'charge_automatically',
		status: 'active',
		created_at: '2026-01-02T00:00:00Z',
		updated_at: '2026-01-02T00:00:00Z',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['subscriptions.upgrade'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subscriptions.upgrade(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subscriptions.upgrade(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/subscriptions/example_1/upgrade',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('transactions.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.transactions.get>[0] = {
		transaction_id: 'transaction_1',
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		amount: 1,
		currency: 'USD',
		type: 'payment',
		status: 'pending',
		created_at: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['transactions.get'].riskLevel).toBe('read');
	expect(await api.transactions.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/transactions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ transaction_id: ['transaction_1'] });
	expect(init?.body).toBeUndefined();
});
it('transactions.search sends GET with read permissions', async () => {
	const args: Parameters<typeof api.transactions.search>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['transactions.search'].riskLevel).toBe('read');
	expect(await api.transactions.search(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/transactions/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('usage.ingest sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.usage.ingest>[0] = {
		body: { events: [{ name: 'Example' }] },
	};
	const expected = { accepted: 1, event_ids: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['usage.ingest'].riskLevel).toBe('destructive');
	await expect(readonly.usage.ingest(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.usage.ingest(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/events/ingest',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('usage.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.usage.list>[0] = { limit: 10 };
	const expected = { object: 'object_1', data: [], has_more: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['usage.list'].riskLevel).toBe('read');
	expect(await api.usage.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/events');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('usage.preview sends POST with read permissions', async () => {
	const args: Parameters<typeof api.usage.preview>[0] = {
		body: { events: [{ name: 'Example' }] },
	};
	const expected = { valid: false, events: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['usage.preview'].riskLevel).toBe('read');
	expect(await api.usage.preview(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/events/preview',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('webhooks.acknowledge sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.acknowledge>[0] = {
		id: 'example_1',
		event_id: 'event_1',
		body: { status_code: 200 },
	};
	const expected = { id: 'example_1', object: 'object_1', success: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['webhooks.acknowledge'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.webhooks.acknowledge(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.acknowledge(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/webhooks/example_1/events/event_1/ack',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('webhooks.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.create>[0] = {
		body: {
			url: 'https://example.com/hooks/creem',
			events: ['checkout.completed'],
			name: 'Checkouts',
		},
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		store_id: 'store_1',
		name: 'Example',
		url: 'https://example.com/updates',
		delivery_mode: 'http',
		status: 'enabled',
		events: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['webhooks.create'].riskLevel).toBe('destructive');
	await expect(readonly.webhooks.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/webhooks');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('webhooks.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.delete>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		store_id: 'store_1',
		name: 'Example',
		url: 'https://example.com/updates',
		delivery_mode: 'http',
		status: 'enabled',
		events: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['webhooks.delete'].riskLevel).toBe('destructive');
	await expect(readonly.webhooks.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/webhooks/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('webhooks.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webhooks.get>[0] = { id: 'example_1' };
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		store_id: 'store_1',
		name: 'Example',
		url: 'https://example.com/updates',
		delivery_mode: 'http',
		status: 'enabled',
		events: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['webhooks.get'].riskLevel).toBe('read');
	expect(await api.webhooks.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/webhooks/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('webhooks.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webhooks.list>[0] = {
		page_number: 1,
		page_size: 10,
	};
	const expected = {
		items: [],
		pagination: {
			total_records: 1,
			total_pages: 1,
			current_page: 1,
			next_page: 1,
			prev_page: 1,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['webhooks.list'].riskLevel).toBe('read');
	expect(await api.webhooks.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.creem.io/v1/webhooks');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ page_number: ['1'], page_size: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('webhooks.listPendingEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webhooks.listPendingEvents>[0] = {
		id: 'example_1',
		limit: 10,
	};
	const expected = { items: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['webhooks.listPendingEvents'].riskLevel).toBe(
		'read',
	);
	expect(await api.webhooks.listPendingEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/webhooks/example_1/events/pending',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['10'] });
	expect(init?.body).toBeUndefined();
});
it('webhooks.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.webhooks.update>[0] = {
		id: 'example_1',
		body: { url: 'https://example.com/hooks/creem' },
	};
	const expected = {
		id: 'example_1',
		mode: 'test',
		object: 'object_1',
		store_id: 'store_1',
		name: 'Example',
		url: 'https://example.com/updates',
		delivery_mode: 'http',
		status: 'enabled',
		events: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected));
	expect(creemEndpointMeta['webhooks.update'].riskLevel).toBe('destructive');
	await expect(readonly.webhooks.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webhooks.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.creem.io/v1/webhooks/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
