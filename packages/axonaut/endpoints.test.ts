import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { axonaut, axonautEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = axonaut({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.axonaut.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
// Some operations fix a field, such as no invoices by themselves.
function sent(t: Sample) {
	const route = routes[t.id];
	return 'preset' in route
		? { ...(t.args.body as object), ...route.preset }
		: t.args.body;
}
// Downloads have their own test.
it.each(wire.filter((t) => !('file' in routes[t.id])))(
	'$id sends the documented request',
	async (t) => {
		const mock = intercept();
		mock.mockResolvedValueOnce(
			t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
		);
		const result = await call(t.id, t.args);
		expect(result).toEqual(t.response);
		expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(t.url);
		expect(init).toMatchObject({ method: t.method, redirect: 'error' });
		const headers = new Headers(init?.headers);
		expect(headers.get('accept')).toBe('application/json');
		expect(headers.get('content-type')).toBe(
			t.args.body === undefined ? null : 'application/json',
		);
		expect(headers.get('userapikey')).toBe('fixture');
		expect(headers.get('authorization')).toBeNull();
		expect(headers.get('page')).toBe(
			t.args.page === undefined ? null : String(t.args.page),
		);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			sent(t),
		);
	},
);
const first = wire.find((t) => t.id === 'account.get')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'slow_down', error: { message: 'private', status_code: 429 } },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	// A rejection can be anything, so it stays unknown until the check that follows.
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = { get_api_key: async () => 'stored' };
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});
const reply = (...responses: Response[]) => {
	const mock = intercept();
	for (const r of responses) mock.mockResolvedValueOnce(r);
	return mock;
};
it('sends the page as a header, not in the address', async () => {
	const mock = reply(Response.json([]));
	expect(
		await app.axonaut.api.companies.list({
			page: 3,
			custom_fields: { 'Code région': '31' },
		}),
	).toEqual([]);
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://axonaut.com/api/v2/companies?custom_fields%5BCode+r%C3%A9gion%5D=31',
	);
	expect(new Headers(init?.headers).get('page')).toBe('3');
});
it('tells a wrong key from a missing right', async () => {
	// Both answers are HTTP 403
	for (const [message, status] of [
		['The provided API key is invalid.', 401],
		['Forbidden access', 403],
	] as const) {
		const mock = reply(
			Response.json({ error: { message, status_code: 403 } }, { status: 403 }),
		);
		await expect(app.axonaut.api.companies.list({})).rejects.toMatchObject({
			status,
		});
		mock.mockRestore();
	}
});
it('never returns the key of the account', async () => {
	reply(
		Response.json({
			id: 1,
			email: 'a@example.org',
			user_api_key: 'secret',
			account: [],
		}),
	);
	expect(await app.axonaut.api.account.get({})).toEqual({
		id: 1,
		email: 'a@example.org',
		account: [],
	});
});
it('downloads each document as a file with its own type', async () => {
	for (const [id, path] of [
		['invoices.download', 'invoices/55/download'],
		['orderForms.download', 'order-forms/55/download'],
		['documents.download', 'documents/55/download?alt=media'],
		['deliveryNotes.download', 'delivery-forms/55/download?alt=media'],
	] as const) {
		const mock = reply(
			new Response('%PDF-1.7', {
				headers: {
					'Content-Type': 'application/pdf',
					'Content-Disposition': 'attachment; filename="FAC1.pdf"',
				},
			}),
		);
		expect(await call(id, wire.find((t) => t.id === id)!.args)).toMatchObject({
			contentType: 'application/pdf',
			filename: 'FAC1.pdf',
			byteLength: 8,
		});
		expect(String(mock.mock.calls[0]![0])).toBe(
			'https://axonaut.com/api/v2/' + path,
		);
		expect(new Headers(mock.mock.calls[0]![1]?.headers).get('accept')).toBe(
			'*/*',
		);
		mock.mockRestore();
	}
	reply(
		Response.json(
			{ error: { message: 'private', status_code: 404 } },
			{ status: 404 },
		),
	);
	await expect(
		app.axonaut.api.invoices.download({ invoiceId: 1 }),
	).rejects.toMatchObject({ status: 404 });
});
it('saves an order with invoices and direct debit switched off', async () => {
	// Left out, Axonaut may turn direct debit on by itself
	const mock = reply(Response.json({ id: 1 }));
	await app.axonaut.api.orders.create({
		body: { company_id: 1, name: 'Order' },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		company_id: 1,
		name: 'Order',
		generate_and_send_recurring_invoices: 0,
		preauthorized_debit: false,
	});
});
it('keeps bank details, billing, prices and replaced lists out of the plain writes', () => {
	const refused: [Id, object][] = [
		...['iban', 'bic'].flatMap(
			(k) =>
				[
					['companies.create', { body: { name: 'a', [k]: 'x' } }],
					['companies.update', { companyId: 1, body: { [k]: 'x' } }],
				] as [Id, object][],
		),
		...['siret', 'currency', 'intracommunity_number'].map(
			(k) =>
				['companies.update', { companyId: 1, body: { [k]: 'EUR' } }] as [
					Id,
					object,
				],
		),
		[
			'companies.update',
			{ companyId: 1, body: { categories: [], categories_mode: 'replace' } },
		],
		[
			'companies.create',
			{
				body: {
					name: 'a',
					employees: [{ firstname: 'b', is_billing_contact: true }],
				},
			},
		],
		['contacts.create', { body: { company_id: 1, is_billing_contact: true } }],
		['contacts.update', { employeeId: 1, body: { email: 'new@example.org' } }],
		...['name', 'address_street', 'address_city'].map(
			(k) =>
				['companies.update', { companyId: 1, body: { [k]: 'a' } }] as [
					Id,
					object,
				],
		),
		// An invoice and an expense stay for good
		['invoices.create', { body: { products: [] } }],
		['invoices.create', { body: { company_id: 1, products: [] } }],
		[
			'invoices.create',
			{ body: { company_id: null, products: [{ name: 'a', price: 1 }] } },
		],
		['expenses.create', { body: {} }],
		['expenses.create', { body: { title: 'a' } }],
		['supplierOrders.create', { body: { title: 'a' } }],
		[
			'supplierDeliveries.receive',
			{ supplierDeliveryId: 1, body: { products: [] } },
		],
		['contacts.update', { employeeId: 1, body: { is_billing_contact: true } }],
		...['generate_and_send_recurring_invoices', 'preauthorized_debit'].flatMap(
			(k) =>
				[
					['orders.create', { body: { company_id: 1, [k]: 1 } }],
					['orders.update', { contractId: 1, body: { [k]: true } }],
				] as [Id, object][],
		),
		['orders.update', { contractId: 1, body: { end_date: null } }],
		['quotes.create', { body: { company_id: 1, online_payment: true } }],
		...['price', 'tax_rate', 'disabled'].map(
			(k) =>
				['products.update', { productId: 1, body: { [k]: 1 } }] as [Id, object],
		),
		['tickets.update', { ticketId: 1, body: { tags: [] } }],
		['tickets.update', { ticketId: 1, body: {} }],
	];
	for (const [id, args] of refused)
		expect([id, schemas[id].input.safeParse(args).success]).toEqual([
			id,
			false,
		]);
});
it('checks each date in the form that filter uses', () => {
	const ok = (id: Id, args: object) =>
		schemas[id].input.safeParse(args).success;
	expect(ok('invoices.list', { date_after: '31/12/2026' })).toBe(true);
	for (const date_after of ['12/31/2026', '31/02/2026', '2026-12-31'])
		expect(ok('invoices.list', { date_after })).toBe(false);
	expect(
		ok('tasks.create', { body: { title: 'a', start_date: '25/04/2026' } }),
	).toBe(true);
	expect(
		ok('tasks.create', { body: { title: 'a', start_date: '04/25/2026' } }),
	).toBe(false);
	expect(
		ok('timeEntries.create', {
			body: {
				workforce_id: 1,
				hours: 2,
				startDate: '2026-05-28T12:05:35Z',
				endDate: '28/05/2026 14:05:35',
			},
		}),
	).toBe(false);
	for (const [date, good] of [
		['2026-12-31', true],
		['2026-12-31T10:00:00Z', true],
		['31/12/2026', false],
	] as const)
		expect(ok('quotes.update', { quotationId: 1, body: { date } })).toBe(good);
	expect(ok('quotes.list', { date_after: '2026-12-31' })).toBe(true);
	expect(ok('quotes.list', { date_after: '31/12/2026' })).toBe(false);
	for (const [date, good] of [
		['2026-05-28T18:05:35+02:00', true],
		['2026-02-30T18:05:35+02:00', false],
		['2026-05-28', false],
	] as const)
		expect(ok('events.create', { body: { company_id: 1, date } })).toBe(good);
});
it('says what Axonaut does by itself, before someone approves it', () => {
	const said: [Id, RegExp][] = [
		['quotes.update', /send it to the customer again/],
		['quotes.accept', /makes the order by itself.*orderForecasts\.create/],
		['orders.create', /Accepting a quote already makes its order/],
		['orders.createRecurring', /Accepting a quote already makes its order/],
		['orderForecasts.create', /Every call makes a new one/],
		['orders.remove', /quotes go back to pending/],
		['invoices.create', /makes a new product/],
		['contacts.setEmail', /gets the invoices/],
	];
	for (const [id, text] of said)
		expect(endpointMeta[id].description).toMatch(text);
	expect(endpointMeta['contacts.setEmail'].riskLevel).toBe('destructive');
});
it('reads custom fields of any name and type, also when there are none', () => {
	for (const custom_fields of [
		{
			Newsletter: true,
			Tags: ['a', 1],
			myCustomField: false,
			customFieldName: ['x'],
			Deep: { a: null },
		},
		[],
		null,
	]) {
		expect(
			schemas['companies.get'].output.safeParse({ id: 1, custom_fields })
				.success,
		).toBe(true);
		expect(
			schemas['orders.list'].output.safeParse([{ id: 1, custom_fields }])
				.success,
		).toBe(true);
	}
});
it('describes before and after the right way round, and clears a discount with null', () => {
	for (const id of ['orders.list', 'orders.listByCompany'] as const) {
		const shape = schemas[id].input.shape;
		if (!('updated_before' in shape)) continue;
		expect([
			shape.updated_before.description,
			shape.updated_after.description,
		]).toEqual([
			expect.stringMatching(/before/),
			expect.stringMatching(/after/),
		]);
	}
	expect(
		schemas['orderForecasts.update'].input.safeParse({
			contractId: 1,
			forecastId: 2,
			body: { global_discount_amount: null },
		}).success,
	).toBe(true);
});
it('does not pass an error page or nothing off as a document', async () => {
	reply(Response.json({ error: 'Not ready' }));
	await expect(
		call(
			'invoices.download',
			wire.find((t) => t.id === 'invoices.download')!.args,
		),
	).rejects.toThrow();
	for (const id of ['invoices.download', 'documents.download'] as Id[])
		for (const answer of [
			() =>
				new Response('<html>Sign in</html>', {
					headers: { 'content-type': 'text/html' },
				}),
			() => new Response(''),
		]) {
			const mock = reply(answer());
			await expect(
				call(id, wire.find((t) => t.id === id)!.args),
			).rejects.toThrow();
			mock.mockRestore();
		}
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'account.get')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message: 'The provided API key is invalid.',
					status_code: 403,
				},
			},
			{ status: 403 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});
it('names an unexpected field in an error, but never an address or a sentence', async () => {
	const check = wire.find((t) => t.id === 'account.get')!;
	const said = (extra: object) =>
		call(check.id, { ...check.args, ...extra }).then(
			() => '',
			(e: Error) => e.message,
		);
	expect(await said({ pageCount: 1 })).toContain('pageCount');
	expect(await said({ 'jane@example.org': 1 })).toMatch(/^Invalid /);
	for (const key of ['jane@example.org', 'Call Jane Doe'])
		expect(await said({ [key]: 1 })).not.toContain(key);
});

it('treats an undefined field as left out, everywhere', async () => {
	for (const t of wire.filter(
		(t) =>
			t.risk !== 'read' &&
			t.args.body &&
			typeof t.args.body === 'object' &&
			!Array.isArray(t.args.body),
	)) {
		const plain = schemas[t.id].input.safeParse(t.args);
		const mock = intercept();
		mock.mockResolvedValue(new Response('', { status: 500 }));
		await call(t.id, {
			...t.args,
			nothing: undefined,
			body: { ...(t.args.body as object), nothing: undefined },
		}).catch(() => {});
		expect([t.id, plain.success, mock.mock.calls.length]).toEqual([
			t.id,
			true,
			1,
		]);
		expect(
			String(mock.mock.calls[0]![0]) + String(mock.mock.calls[0]![1]?.body),
		).not.toContain('nothing');
		mock.mockRestore();
	}
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			![
				'companies.remove',
				'addresses.remove',
				'contacts.remove',
				'orders.remove',
				'orderForecasts.remove',
				'supplierDeliveries.removeReceipt',
				'projects.remove',
				'tasks.remove',
				'opportunities.remove',
				'events.send',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'companies.remove',
			'addresses.remove',
			'contacts.remove',
			'orders.remove',
			'orderForecasts.remove',
			'supplierDeliveries.removeReceipt',
			'projects.remove',
			'tasks.remove',
			'opportunities.remove',
			'events.send',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
	// Outseta-style: a blank reply is fine, and JSON is passed on.
	for (const t of writes.filter((t) =>
		['supplierOrders.create', 'supplierDeliveries.receive'].includes(t.id),
	))
		expect(await reply(t, '')).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'companies.remove')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});
