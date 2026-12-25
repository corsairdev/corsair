import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { dolibarr, dolibarrEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof dolibarrEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	url: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
	/** Answers to what the plugin reads before it sends this. */
	// Reply bodies differ per operation.
	first?: { status: number; body: unknown }[];
	/** Answers to what it reads afterwards. */
	// Reply bodies differ per operation.
	after?: { status: number; body: unknown }[];
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { baseUrl: 'https://erp.example.org', key: 'fixture-key' };
const plugin = dolibarr({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).dolibarr
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

/** Queues the answers to what an operation reads first. */
const before = (c: Case) => {
	for (const { status, body } of c.first ?? [])
		mock.mockResolvedValueOnce(Response.json(body, { status }));
};

/** Queues the answers to what an operation reads afterwards. */
const after = (c: Case) => {
	for (const { status, body } of c.after ?? [])
		mock.mockResolvedValueOnce(Response.json(body, { status }));
};

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $url', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	before(c);
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	after(c);
	const reply = await call(c.id, c.args);
	const main = c.first?.length ?? 0;
	expect(mock).toHaveBeenCalledTimes(main + 1 + (c.after?.length ?? 0));
	const [address, init] = mock.mock.calls[main]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(c.url);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({ DOLAPIKEY: 'fixture-key' }))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.encode === 'json' ? 'application/json' : null,
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(dolibarrEndpointSchemas).sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = dolibarrEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			throw new Error(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'%2e%2e',
				'a%2Fb',
				'a%252Fb',
				'a?b',
				'a#b',
				'a b',
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		before(c);
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
});

it('takes no other answer to a change for done', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && !LOOSE.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	const wrong: string[] = [];
	for (const c of changes)
		for (const body of [
			false,
			0,
			'Failed',
			[],
			['error'],
			{ success: 'false' },
			{ status: 'rejected' },
			{ message: 'Not saved' },
			{ detail: 'nope' },
			{ result: 'failed' },
		]) {
			before(c);
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('taken for done'),
				(e) => e,
			);
			if (
				!error.message.includes('Check the outcome before retrying.') ||
				/Not saved|nope/.test(error.message)
			)
				wrong.push(`${c.id} ${JSON.stringify(body)}: ${error.message}`);
			mock.mockReset().mockRejectedValue(new Error('offline'));
		}
	expect(wrong).toEqual([]);
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read' && !v.first) ?? wire[0]!;
	for (const [status, words] of [
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			before(c);
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		before(c);
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: {
			get_base_url: async () => 'https://a.example',
			get_api_key: async () => 'stored',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'users.get': ['id'],
	'groups.get': ['id'],
	'setup.listDictionary': ['dictionary'],
	'thirdparties.get': ['id'],
	'thirdparties.update': ['id'],
	'thirdparties.delete': ['id'],
	'thirdparties.merge': ['id', 'idtodelete'],
	'thirdparties.listRepresentatives': ['id'],
	'thirdparties.addRepresentative': ['id', 'representative_id'],
	'thirdparties.removeRepresentative': ['id', 'representative_id'],
	'thirdparties.getOutstanding': ['id', 'kind'],
	'contacts.get': ['id'],
	'contacts.update': ['id'],
	'contacts.updateEmail': ['id'],
	'contacts.delete': ['id'],
	'products.get': ['id'],
	'products.update': ['id'],
	'products.delete': ['id'],
	'products.getStock': ['id'],
	'products.listComponents': ['id'],
	'products.addComponent': ['id'],
	'products.removeComponent': ['id', 'subproduct_id'],
	'products.listPurchasePrices': ['id'],
	'products.setPurchasePrice': ['id'],
	'products.deletePurchasePrice': ['id', 'priceid'],
	'warehouses.get': ['id'],
	'warehouses.update': ['id'],
	'warehouses.delete': ['id'],
	'warehouses.listProducts': ['id'],
	'stockMovements.get': ['id'],
	'proposals.get': ['id'],
	'proposals.update': ['id'],
	'proposals.delete': ['id'],
	'proposals.addLine': ['id'],
	'proposals.updateLine': ['id', 'lineid'],
	'proposals.deleteLine': ['id', 'lineid'],
	'proposals.validate': ['id'],
	'proposals.setToDraft': ['id'],
	'proposals.close': ['id'],
	'proposals.setInvoiced': ['id'],
	'orders.get': ['id'],
	'orders.update': ['id'],
	'orders.delete': ['id'],
	'orders.addLine': ['id'],
	'orders.updateLine': ['id', 'lineid'],
	'orders.deleteLine': ['id', 'lineid'],
	'orders.createFromProposal': ['proposalid'],
	'orders.validate': ['id'],
	'orders.setToDraft': ['id'],
	'orders.close': ['id'],
	'orders.reopen': ['id'],
	'orders.setInvoiced': ['id'],
	'invoices.get': ['id'],
	'invoices.update': ['id'],
	'invoices.delete': ['id'],
	'invoices.addLine': ['id'],
	'invoices.updateLine': ['id', 'lineid'],
	'invoices.deleteLine': ['id', 'lineid'],
	'invoices.createFromOrder': ['orderid'],
	'invoices.validate': ['id'],
	'invoices.setToDraft': ['id'],
	'invoices.markPaid': ['id'],
	'invoices.markUnpaid': ['id'],
	'invoices.listPayments': ['id'],
	'supplierInvoices.get': ['id'],
	'supplierInvoices.update': ['id'],
	'supplierInvoices.delete': ['id'],
	'supplierInvoices.addLine': ['id'],
	'supplierInvoices.updateLine': ['id', 'lineid'],
	'supplierInvoices.deleteLine': ['id', 'lineid'],
	'supplierInvoices.validate': ['id'],
	'supplierInvoices.setToDraft': ['id'],
	'supplierInvoices.markPaid': ['id'],
	'supplierInvoices.markUnpaid': ['id'],
	'supplierInvoices.listPayments': ['id'],
	'supplierInvoices.addPayment': ['id'],
	'supplierOrders.get': ['id'],
	'supplierOrders.update': ['id'],
	'supplierOrders.delete': ['id'],
	'supplierOrders.addLine': ['id'],
	'supplierOrders.validate': ['id'],
	'supplierOrders.approve': ['id'],
	'supplierOrders.markOrdered': ['id'],
	'supplierOrders.receive': ['id'],
	'shipments.get': ['id'],
	'shipments.update': ['id'],
	'shipments.delete': ['id'],
	'shipments.validate': ['id'],
	'shipments.close': ['id'],
	'contracts.get': ['id'],
	'contracts.update': ['id'],
	'contracts.delete': ['id'],
	'contracts.addLine': ['id'],
	'contracts.updateLine': ['id', 'lineid'],
	'contracts.deleteLine': ['id', 'lineid'],
	'contracts.activateLine': ['id', 'lineid'],
	'contracts.deactivateLine': ['id', 'lineid'],
	'contracts.validate': ['id'],
	'contracts.close': ['id'],
	'interventions.get': ['id'],
	'interventions.update': ['id'],
	'interventions.delete': ['id'],
	'interventions.addLine': ['id'],
	'interventions.updateLine': ['id', 'lineid'],
	'interventions.deleteLine': ['id', 'lineid'],
	'interventions.validate': ['id'],
	'interventions.setToDraft': ['id'],
	'interventions.close': ['id'],
	'projects.get': ['id'],
	'projects.update': ['id'],
	'projects.delete': ['id'],
	'projects.validate': ['id'],
	'tasks.get': ['id'],
	'tasks.update': ['id'],
	'tasks.delete': ['id'],
	'tasks.listTime': ['id'],
	'tasks.addTime': ['id'],
	'tasks.updateTime': ['id', 'timespent_id'],
	'tasks.deleteTime': ['id', 'timespent_id'],
	'recordContacts.list': ['record', 'id'],
	'recordContacts.add': ['record', 'id'],
	'recordContacts.remove': ['record', 'id'],
	'tickets.get': ['id'],
	'tickets.update': ['id'],
	'tickets.delete': ['id'],
	'events.get': ['id'],
	'events.update': ['id'],
	'events.delete': ['id'],
	'bankAccounts.get': ['id'],
	'bankAccounts.getBalance': ['id'],
	'bankAccounts.listLines': ['id'],
	'bankAccounts.addLine': ['id'],
	'expenseReports.get': ['id'],
	'expenseReports.update': ['id'],
	'expenseReports.delete': ['id'],
	'expenseReports.addLine': ['id'],
	'expenseReports.updateLine': ['id', 'lineid'],
	'expenseReports.deleteLine': ['id', 'lineid'],
	'expenseReports.validate': ['id'],
	'expenseReports.approve': ['id'],
	'expenseReports.refuse': ['id'],
	'expenseReports.setToDraft': ['id'],
	'expenseReports.cancel': ['id'],
	'expenseReports.markPaid': ['id'],
	'leave.get': ['id'],
	'leave.update': ['id'],
	'leave.delete': ['id'],
	'leave.validate': ['id'],
	'leave.approve': ['id'],
	'leave.refuse': ['id'],
	'leave.cancel': ['id'],
	'leave.reopen': ['id'],
	'members.get': ['id'],
	'members.update': ['id'],
	'members.updateLogin': ['id'],
	'members.setStatus': ['id'],
	'members.delete': ['id'],
	'members.listSubscriptions': ['id'],
	'members.addSubscription': ['id'],
	'categories.get': ['id'],
	'categories.update': ['id'],
	'categories.delete': ['id'],
	'categories.listRecords': ['id'],
	'categories.listForRecord': ['type', 'id'],
	'categories.addRecord': ['id', 'type', 'object_id'],
	'categories.removeRecord': ['id', 'type', 'object_id'],
	'articles.get': ['id'],
	'articles.update': ['id'],
	'articles.delete': ['id'],
	'articles.validate': ['id'],
	'articles.cancel': ['id'],
};
const LISTS: readonly Id[] = [
	'users.list',
	'groups.list',
	'setup.listModules',
	'setup.listDictionary',
	'setup.listCustomFields',
	'thirdparties.list',
	'thirdparties.listRepresentatives',
	'contacts.list',
	'products.list',
	'products.listComponents',
	'products.listPurchasePrices',
	'warehouses.list',
	'warehouses.listProducts',
	'stockMovements.list',
	'proposals.list',
	'orders.list',
	'invoices.list',
	'invoices.listPayments',
	'supplierInvoices.list',
	'supplierInvoices.listPayments',
	'supplierOrders.list',
	'shipments.list',
	'contracts.list',
	'interventions.list',
	'projects.list',
	'projects.listTime',
	'tasks.list',
	'tasks.listTime',
	'recordContacts.list',
	'tickets.list',
	'events.list',
	'bankAccounts.list',
	'bankAccounts.listLines',
	'expenseReports.list',
	'leave.list',
	'members.list',
	'members.listSubscriptions',
	'members.listTypes',
	'categories.list',
	'categories.listForRecord',
	'documents.list',
	'articles.list',
];
// Their documented answer is text of any kind.
const LOOSE: readonly string[] = [];
