import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { simplybook, simplybookEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof simplybookEndpointSchemas;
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
const options = {
	key: 'api_user_key_fixture',
	companyLogin: 'mycompany',
	userLogin: 'sam',
	baseUrl: 'https://user-api-v2.simplybook.it',
};
const plugin = simplybook({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).simplybook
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
// The plugin signs in once and keeps the session, so the tests below see only their own request.
beforeAll(async () => {
	mock
		.mockResolvedValueOnce(Response.json({ token: 'session' }))
		.mockResolvedValueOnce(Response.json({ login: 'mycompany' }));
	await call('company.get', {});
	expect(mock.mock.calls.map(([url]) => String(url))).toEqual([
		'https://user-api-v2.simplybook.it/admin/auth',
		'https://user-api-v2.simplybook.it/admin/company/info',
	]);
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		company: 'mycompany',
		login: 'sam',
		password: 'api_user_key_fixture',
	});
});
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
		`https://user-api-v2.simplybook.it${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		'X-Company-Login': 'mycompany',
		'X-Token': 'session',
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
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('sends no argument that is undefined', async () => {
	for (const c of wire) {
		const inputs = Object.keys(
			(simplybookEndpointSchemas[c.id].input as { shape?: object }).shape ?? {},
		);
		const optional = Object.fromEntries(
			inputs.filter((n) => !(n in c.args)).map((n) => [n, undefined]),
		);
		mock.mockReset().mockImplementation(async () => Response.json(c.response));
		// Only the request counts here.
		await call(c.id, { ...optional, ...c.args }).catch(() => undefined);
		const [address, init] = mock.mock.calls[0]!;
		expect(decodeURIComponent(String(address))).not.toContain('undefined');
		if (init?.body instanceof URLSearchParams || typeof init?.body === 'string')
			expect(String(init.body)).not.toContain('undefined');
	}
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(simplybookEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = simplybookEndpointSchemas[example.id][io];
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
		const named = call(c.id, { ...c.args, 'ann@example.com': 1 });
		await expect(named).rejects.toThrow('there is no field');
		await expect(named).rejects.not.toThrow('ann@');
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

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '{"id":1}', '[]', 'true', '"done"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
		] as const) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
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
		keys: { get_api_key: async () => 'stored' },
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
	'bookings.get': ['id'],
	'bookings.update': ['id'],
	'bookings.cancel': ['id'],
	'bookings.approve': ['id'],
	'bookings.decline': ['id'],
	'bookings.setStatus': ['id'],
	'bookings.getLinks': ['id'],
	'bookings.setComment': ['id'],
	'bookings.getHostMeetingLink': ['id'],
	'bookings.getMeetingLink': ['id'],
	'reports.get': ['id'],
	'bookings.setTestResult': ['id'],
	'clients.get': ['id'],
	'clients.update': ['id'],
	'clients.delete': ['id'],
	'clients.block': ['id'],
	'clients.unblock': ['id'],
	'clients.getFields': ['id'],
	'clients.setFields': ['id'],
	'services.get': ['id'],
	'services.update': ['id'],
	'services.delete': ['id'],
	'providers.get': ['id'],
	'providers.update': ['id'],
	'providers.delete': ['id'],
	'locations.get': ['id'],
	'locations.update': ['id'],
	'locations.delete': ['id'],
	'products.get': ['id'],
	'notes.get': ['id'],
	'notes.update': ['id'],
	'notes.delete': ['id'],
	'invoices.get': ['id'],
	'invoices.getLink': ['id'],
	'invoices.acceptPayment': ['id'],
	'invoices.getPaymentLink': ['id'],
	'invoices.sendPaymentLink': ['id'],
	'invoices.applyPromoCode': ['id'],
	'invoices.removePromoCode': ['id', 'instanceId'],
	'invoices.addTip': ['id'],
	'invoices.removeTip': ['id'],
	'invoices.chargeTerminal': ['id'],
	'invoices.applyPackage': ['id'],
	'invoices.removePackage': ['id', 'instanceId'],
	'clients.listPaymentMethods': ['id'],
	'tickets.get': ['code'],
	'tickets.checkIn': ['code'],
	'memberships.cancel': ['id'],
	'webhooks.delete': ['id'],
};
const LISTS: readonly Id[] = [
	'bookings.list',
	'calendar.get',
	'clients.list',
	'clients.listMemberships',
	'clients.getFields',
	'services.list',
	'services.listCategories',
	'providers.list',
	'locations.list',
	'bookings.listFields',
	'products.list',
	'notes.list',
	'invoices.list',
	'promotions.list',
	'promotions.listGiftCards',
	'promotions.listCoupons',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
