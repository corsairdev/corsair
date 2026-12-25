import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { jumpseller, jumpsellerEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof jumpsellerEndpointSchemas;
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
	/** A type the route wants although it has no body. */
	contentType?: string;
	accept: string;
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
const examples: { id: Id; input?: unknown; output?: unknown; vendor?: true }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
const options = {
	login: 'fixture-login',
	key: 'fixture-token',
};
const plugin = jumpseller({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).jumpseller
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
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(
		`https://api.jumpseller.com/v1${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: `Basic ${Buffer.from('fixture-login:fixture-token').toString('base64')}`,
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.contentType ?? (c.encode === 'json' ? 'application/json' : null),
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
		Object.keys(jumpsellerEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	// The vendor's own requests are in the list, not only the ones from our docs.
	expect(
		examples.filter((e) => e.vendor && 'input' in e).length,
	).toBeGreaterThanOrEqual(70);
	const refused: string[] = [];
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = jumpsellerEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			refused.push(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
	expect(refused).toEqual([]);
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		const named = call(c.id, { ...c.args, 'ann@example.com': 1 });
		await expect(named).rejects.toThrow('there is no field');
		await expect(named).rejects.not.toThrow('ann@');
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
				'a b',
				'a?b',
				'a#b',
				'%2e%2e',
				'a%2Fb',
				'a%252Fb',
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
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('does not take a bare false, 0 or word for a finished change', async () => {
	const changes = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			c.accept === 'application/json' &&
			!SCALAR.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes)
		for (const body of ['false', '0', '"Failed"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('takes an answer without the saved record for unclear, not for done', async () => {
	const changes = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			c.accept === 'application/json' &&
			![...SCALAR, ...UNCLEAR].includes(c.id),
	);
	for (const c of changes)
		for (const body of ['{"status":"rejected"}', '{"message":"private"}']) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error(`${c.id} took ${body} for done`),
				(e) => e,
			);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
});

it('tells a refused change from a record whose own status is "failed"', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && c.accept === 'application/json',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		for (const status of ['error', 'failed'])
			for (const more of [{}, { request_id: 'r1' }, { id: null }]) {
				mock.mockResolvedValueOnce(Response.json({ status, ...more }));
				await expect(call(c.id, c.args)).rejects.toThrow(
					'the answer reports an error',
				);
			}
		mock.mockResolvedValueOnce(Response.json({ id: 7, status: 'failed' }));
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect(words).not.toContain('the answer reports an error');
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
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
			get_login: async () => 'stored',
			get_api_key: async () => 'secret',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({
		login: 'stored',
		key: 'secret',
	});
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
	'webhooks.get': ['id'],
	'webhooks.update': ['id'],
	'webhooks.delete': ['id'],
	'scripts.listByApp': ['id'],
	'scripts.delete': ['id'],
	'products.listAfter': ['id'],
	'products.listByStatus': ['status'],
	'products.listByCategory': ['category_id'],
	'products.countByStatus': ['status'],
	'products.countByCategory': ['category_id'],
	'reviews.listByProduct': ['product_id'],
	'products.listTimeslots': ['product_id'],
	'reviews.get': ['review_id'],
	'products.get': ['id'],
	'products.update': ['id'],
	'products.setSelling': ['id'],
	'products.delete': ['id'],
	'options.list': ['product_id'],
	'options.create': ['product_id'],
	'options.count': ['product_id'],
	'options.get': ['product_id', 'option_id'],
	'options.update': ['product_id', 'option_id'],
	'options.delete': ['product_id', 'option_id'],
	'optionValues.list': ['product_id', 'option_id'],
	'optionValues.create': ['product_id', 'option_id'],
	'optionValues.count': ['product_id', 'option_id'],
	'optionValues.get': ['product_id', 'option_id', 'value_id'],
	'optionValues.update': ['product_id', 'option_id', 'value_id'],
	'optionValues.delete': ['product_id', 'option_id', 'value_id'],
	'variants.get': ['product_id', 'variant_id'],
	'variants.update': ['product_id', 'variant_id'],
	'variants.list': ['product_id'],
	'variants.create': ['product_id'],
	'variants.count': ['product_id'],
	'images.list': ['product_id'],
	'images.create': ['product_id'],
	'images.count': ['product_id'],
	'images.get': ['product_id', 'image_id'],
	'images.setPosition': ['product_id', 'image_id'],
	'images.delete': ['product_id', 'image_id'],
	'attachments.list': ['product_id'],
	'attachments.create': ['product_id'],
	'attachments.count': ['product_id'],
	'attachments.get': ['product_id', 'attachment_id'],
	'attachments.delete': ['product_id', 'attachment_id'],
	'digitalFiles.list': ['product_id'],
	'digitalFiles.create': ['product_id'],
	'digitalFiles.count': ['product_id'],
	'digitalFiles.get': ['product_id', 'digital_product_id'],
	'digitalFiles.delete': ['product_id', 'digital_product_id'],
	'productFields.list': ['product_id'],
	'productFields.add': ['product_id'],
	'productFields.count': ['product_id'],
	'categories.get': ['id'],
	'categories.update': ['id'],
	'categories.setDisplay': ['id'],
	'categories.delete': ['id'],
	'orders.listByStatus': ['status'],
	'orders.get': ['id'],
	'orders.getLinks': ['id'],
	'orders.update': ['id'],
	'orders.setStatus': ['id'],
	'orders.setShipment': ['id'],
	'appointments.get': ['id'],
	'appointments.update': ['id'],
	'orders.listAfter': ['id'],
	'orders.listHistory': ['order_id'],
	'orders.addHistory': ['order_id'],
	'documents.listByOrder': ['order_id'],
	'documents.create': ['order_id'],
	'documents.update': ['order_id', 'document_public_id'],
	'documents.delete': ['order_id', 'document_public_id'],
	'fulfillments.getLabel': ['fulfillment_id'],
	'fulfillments.get': ['id'],
	'fulfillments.update': ['id'],
	'fulfillments.listByOrder': ['order_id'],
	'menus.get': ['code'],
	'menus.update': ['code'],
	'pages.get': ['id'],
	'pages.update': ['id'],
	'pages.setDisplay': ['id'],
	'pages.delete': ['id'],
	'pageImages.list': ['page_id'],
	'pageImages.create': ['page_id'],
	'pageImages.count': ['page_id'],
	'pageImages.get': ['page_id', 'image_id'],
	'pageImages.update': ['page_id', 'image_id'],
	'pageImages.delete': ['page_id', 'image_id'],
	'customers.getByEmail': ['email'],
	'orders.listByCustomer': ['customer_id'],
	'orders.listByCustomerAndStatus': ['customer_id', 'status'],
	'customers.get': ['id'],
	'customers.update': ['id'],
	'customers.setAccount': ['id'],
	'customers.delete': ['id'],
	'customerCategories.get': ['id'],
	'customerCategories.rename': ['id'],
	'customerCategories.delete': ['id'],
	'customerCategories.listCustomers': ['customer_category_id'],
	'customerCategories.addCustomers': ['customer_category_id'],
	'customerCategories.removeCustomer': ['customer_category_id', 'customer_id'],
	'priceLists.get': ['id'],
	'priceLists.update': ['id'],
	'priceLists.delete': ['id'],
	'priceLists.listPrices': ['price_list_id'],
	'customerFields.list': ['customer_id'],
	'customerFields.add': ['customer_id'],
	'customerFields.get': ['customer_id', 'field_id'],
	'customerFields.update': ['customer_id', 'field_id'],
	'customerFields.delete': ['customer_id', 'field_id'],
	'promotions.get': ['id'],
	'promotions.replace': ['id'],
	'promotions.delete': ['id'],
	'paymentMethods.get': ['id'],
	'paymentMethods.update': ['id'],
	'shippingMethods.get': ['id'],
	'shippingMethods.update': ['id'],
	'shippingMethods.delete': ['id'],
	'locations.get': ['id'],
	'locations.replace': ['id'],
	'locations.delete': ['id'],
	'customFields.get': ['id'],
	'customFields.replace': ['id'],
	'customFields.delete': ['id'],
	'customFieldOptions.list': ['custom_field_id'],
	'customFieldOptions.create': ['custom_field_id'],
	'customFieldOptions.get': [
		'custom_field_id',
		'custom_field_select_option_id',
	],
	'customFieldOptions.rename': [
		'custom_field_id',
		'custom_field_select_option_id',
	],
	'customFieldOptions.delete': [
		'custom_field_id',
		'custom_field_select_option_id',
	],
	'checkoutFields.get': ['id'],
	'checkoutFields.update': ['id'],
	'checkoutFields.delete': ['id'],
	'countries.get': ['country_code'],
	'countries.listRegions': ['country_code'],
	'countries.listMunicipalities': ['country_code', 'region_code'],
	'countries.getRegion': ['country_code', 'region_code'],
	'taxes.get': ['id'],
	'taxes.update': ['id'],
	'taxes.delete': ['id'],
	'carts.get': ['id'],
	'orders.getByPaymentNotification': ['payment_notification_id'],
	'productFields.update': ['product_id', 'field_id'],
	'productFields.delete': ['product_id', 'field_id'],
	'customerFields.count': ['customer_id'],
};
const LISTS: readonly Id[] = [
	'store.listLanguages',
	'productFields.list',
	'orders.search',
	'customers.search',
	'customFields.list',
	'customFieldOptions.list',
	'fulfillments.search',
];
// Changes whose documented reply is a word or a number.
const SCALAR: readonly string[] = [];
// Changes whose reply the API reference does not show.
const UNCLEAR: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = [
	'products.update',
	'pages.update',
	'customerCategories.delete',
];
