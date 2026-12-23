import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { bloomerang, bloomerangEndpointSchemas } from './index';

const wire: {
	id: string;
	args: object;
	method: string;
	path: string;
	query: string[][];
	body: unknown;
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
const examples: unknown = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
// Fixtures are snapshots from the API reference, independent of runtime routing.
const options = { key: 'fixture', ...{} };
const plugin = bloomerang({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
const api = app.bloomerang.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
function call(id: string, args: unknown) {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
}
const mock = jest.spyOn(globalThis, 'fetch');
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method $path', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: c.accept === 'text/csv'
					? 'column\nvalue'
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const financial = new Set<string>([
		'transactions.create',
		'transactions.update',
		'transactions.remove',
		'softCredits.create',
		'softCredits.update',
		'softCredits.remove',
		'refunds.create',
		'refunds.update',
		'refunds.remove',
	]).has(c.id);
	const [group, action] = c.id.split('.');
	const fn = (
		plugin.endpoints as unknown as Record<
			string,
			Record<string, (ctx: { key: string }, args: object) => Promise<unknown>>
		>
	)[group!]![action!]!;
	const reply = financial
		? await fn({ key: JSON.stringify({ key: 'fixture', oauth: true }) }, c.args)
		: await call(c.id, c.args);
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe(
		'https://api.bloomerang.co/v2' + c.path,
	);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries(
		financial
			? { Authorization: 'Bearer fixture' }
			: { 'X-API-KEY': 'fixture' },
	))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof bloomerangEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof bloomerangEndpointSchemas;
		input?: unknown;
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const selected = bloomerangEndpointSchemas[v.id] as {
			input: import('zod').ZodType;
			output: import('zod').ZodType;
		};
		const parsed = selected[io].safeParse(v[io]);
		if (!parsed.success)
			throw new Error(
				v.id + ' ' + io + ' ' + parsed.error.issues[0]?.path.join('.'),
			);
		expect(parsed.success).toBe(true);
	}
});
const build = async (ctx: object) =>
	plugin.keyBuilder!(
		{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
		'endpoint',
	);
it('resolves stored fields independently and isolates accounts', async () => {
	const saved = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(saved)).toMatchObject({ ...options, key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
	])
		await expect(build(scope)).rejects.toThrow();
	await expect(
		build({
			hasExplicitAccount: false,
			keys: { get_api_key: async () => 'bad\nkey' },
		}),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps HTTP status without provider text', async () => {
	const c = wire.find((v) => v.id === 'users.current')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('requires financial OAuth before a refund is sent', async () => {
	const refund = wire.find((c) => c.id === 'refunds.create')!;
	await expect(call(refund.id, refund.args)).rejects.toThrow(
		'StandardEditFinancialData',
	);
	expect(mock).not.toHaveBeenCalled();
});

it('rejects a missing result for pledges.listPayments', () => {
	expect(
		bloomerangEndpointSchemas['pledges.listPayments'].output.safeParse({})
			.success,
	).toBe(false);
});

it('accepts an empty pledges.listPayments array', () => {
	expect(
		bloomerangEndpointSchemas['pledges.listPayments'].output.parse([]),
	).toEqual([]);
});

it('rejects a missing result for pledges.listPaymentFailures', () => {
	expect(
		bloomerangEndpointSchemas['pledges.listPaymentFailures'].output.safeParse(
			{},
		).success,
	).toBe(false);
});

it('accepts an empty pledges.listPaymentFailures array', () => {
	expect(
		bloomerangEndpointSchemas['pledges.listPaymentFailures'].output.parse([]),
	).toEqual([]);
});

it('omits saved processor tokens from wallet records but preserves identifiers', async () => {
	const row = {
		Id: 5,
		PaymentMethodToken: 'private',
		CustomValues: { Token: 'own' },
	};
	mock.mockResolvedValueOnce(Response.json(row));
	expect(await call('walletItems.get', { id: 5 })).toEqual({
		Id: 5,
		CustomValues: { Token: 'own' },
	});
});
