import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { invoiceninja, invoiceninjaEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof invoiceninjaEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	accept: string;
	/** The type of the reply, where the plugin checks it. */
	type?: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const options = { baseUrl: 'https://billing.example.org/', key: 'fixture' };
const plugin = invoiceninja({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).invoiceninja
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

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.type ?? c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(
		`https://billing.example.org${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		'x-api-token': 'fixture',
		'x-requested-with': 'XMLHttpRequest',
	}))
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
		expect(reply).toMatchObject({
			byteLength: 5,
			contentType: c.type ?? c.accept,
		});
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(invoiceninjaEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = invoiceninjaEndpointSchemas[example.id][io];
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
			for (const bad of ['..', '.', 'a/b', 'a\\b', '', 'a\nb'])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[403, 'do not allow'],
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
	'activities.getDocument': ['activity_id'],
	'bankIntegrations.get': ['id'],
	'bankTransactions.get': ['id'],
	'bankTransactions.update': ['id'],
	'bankTransactionRules.get': ['id'],
	'bankTransactionRules.update': ['id'],
	'companyGateways.get': ['id'],
	'designs.get': ['id'],
	'designs.update': ['id'],
	'expenseCategories.get': ['id'],
	'expenseCategories.update': ['id'],
	'expenses.get': ['id'],
	'expenses.update': ['id'],
	'groupSettings.get': ['id'],
	'groupSettings.update': ['id'],
	'paymentTerms.get': ['id'],
	'paymentTerms.update': ['id'],
	'recurringExpenses.get': ['id'],
	'recurringExpenses.update': ['id'],
	'reports.getRows': ['hash'],
	'reports.getFile': ['hash'],
	'subscriptions.get': ['id'],
	'subscriptions.update': ['id'],
	'schedules.get': ['id'],
	'schedules.update': ['id'],
	'taskStatuses.get': ['id'],
	'taskStatuses.update': ['id'],
	'taxRates.get': ['id'],
	'taxRates.update': ['id'],
	'webhooks.get': ['id'],
	'webhooks.update': ['id'],
	'webhooks.retry': ['webhook'],
	'documents.download': ['document'],
	'credits.get': ['id'],
	'credits.update': ['id'],
	'credits.updateSent': ['id'],
	'documents.get': ['document'],
	'documents.update': ['document'],
	'documents.setPublic': ['document'],
	'tags.get': ['id'],
	'tags.update': ['id'],
	'locations.get': ['id'],
	'locations.update': ['id'],
	'recurringInvoices.get': ['id'],
	'recurringInvoices.update': ['id'],
	'recurringInvoices.setAutoBill': ['id'],
	'tasks.get': ['id'],
	'tasks.update': ['id'],
	'tasks.addTime': ['id'],
	'quotes.get': ['id'],
	'quotes.update': ['id'],
	'quotes.updateSent': ['id'],
	'invoices.get': ['id'],
	'invoices.update': ['id'],
	'invoices.updateSent': ['id'],
	'invoices.setAutoBill': ['id'],
	'invoices.getDeliveryNote': ['id'],
	'invoices.createPaymentSchedule': ['invoice'],
	'invoices.deletePaymentSchedule': ['invoice'],
	'projects.get': ['id'],
	'projects.update': ['id'],
	'vendors.get': ['id'],
	'vendors.update': ['id'],
	'vendors.setContacts': ['id'],
	'payments.get': ['id'],
	'payments.update': ['id'],
	'payments.apply': ['id'],
	'emails.listForClient': ['client'],
	'clients.get': ['id'],
	'clients.update': ['id'],
	'clients.setContacts': ['id'],
	'clients.listDocuments': ['client'],
	'purchaseOrders.get': ['id'],
	'purchaseOrders.update': ['id'],
	'purchaseOrders.updateSent': ['id'],
	'charts.getProject': ['project'],
	'charts.getProjectBurnup': ['project'],
	'products.get': ['id'],
	'products.update': ['id'],
	'products.setStock': ['id'],
	'reports.start': ['report'],
	'documents.upload': ['entity', 'id'],
};
const LISTS: readonly Id[] = [
	'activities.list',
	'activities.listForRecord',
	'bankIntegrations.list',
	'bankTransactions.list',
	'bankTransactionRules.list',
	'companyGateways.list',
	'designs.list',
	'documents.list',
	'expenseCategories.list',
	'expenses.list',
	'groupSettings.list',
	'paymentTerms.list',
	'recurringExpenses.list',
	'subscriptions.list',
	'schedules.list',
	'taskStatuses.list',
	'taxRates.list',
	'users.list',
	'webhooks.list',
	'credits.list',
	'tags.list',
	'locations.list',
	'recurringInvoices.list',
	'tasks.list',
	'quotes.list',
	'invoices.list',
	'projects.list',
	'vendors.list',
	'payments.list',
	'clients.list',
	'clients.listDocuments',
	'purchaseOrders.list',
	'products.list',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [
	'recurringInvoices.sendNow',
	'payments.refund',
	'payments.update',
	'payments.apply',
	'credits.restore',
	'invoices.createPaymentSchedule',
	'recurringInvoices.setAutoBill',
	'vendors.setContacts',
	'clients.update',
	'clients.setContacts',
	'recurringInvoices.update',
	'products.update',
	'products.setStock',
	'expenses.update',
	'recurringExpenses.update',
	'bankTransactions.update',
	'bankTransactionRules.update',
	'locations.update',
	'subscriptions.update',
	'schedules.update',
	'webhooks.update',
	'groupSettings.update',
	'designs.update',
	'tasks.update',
	'tasks.addTime',
	'invoices.update',
	'quotes.update',
	'credits.update',
	'purchaseOrders.update',
	'statics.get',
	'documents.upload',
];
