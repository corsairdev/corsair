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
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	body: unknown;
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	response: unknown;
	status: number;
	risk: string;
	accept: string;
	contentType: string;
}[] = JSON.parse(readFileSync(join(__dirname, 'wire.json'), 'utf8'));
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const examples: unknown = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
// Fixtures are snapshots from the API reference, independent of runtime routing.
const options = { key: 'fixture', ...{} };
const plugin = bloomerang({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.bloomerang.api as unknown as Record<
	string,
	// The fixture harness exercises heterogeneous operation types and malformed payloads.
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The fixture harness exercises heterogeneous operation types and malformed payloads.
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
	const fn =
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		(
			plugin.endpoints as unknown as Record<
				string,
				// The fixture harness exercises heterogeneous operation types and malformed payloads.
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
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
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

it('retains the vendor code without the response message', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ ErrorCode: 2001, Message: 'private' }, { status: 422 }),
	);
	await expect(call('users.current', {})).rejects.toThrow('2001');
});

it('pipes both explicit and description-only array filters', async () => {
	mock.mockResolvedValueOnce(Response.json({ Results: [] }));
	await call('transactions.list', {
		accountId: [11, 12],
		type: ['Donation', 'Pledge'],
	});
	expect(new URL(String(mock.mock.calls[0]![0])).search).toBe(
		'?accountId=11%7C12&type=Donation%7CPledge',
	);
	mock.mockResolvedValueOnce(Response.json({ Results: [] }));
	await call('funds.list', { id: [11, 12] });
	expect(new URL(String(mock.mock.calls[1]![0])).search).toBe('?id=11%7C12');
	expect(
		bloomerangEndpointSchemas['tasks.create'].input.safeParse({
			sendNotifications: true,
			body: wire.find((c) => c.id === 'tasks.create')!.body,
		}).success,
	).toBe(false);
});

it('types user and transaction rows and preserves the page metadata', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			Results: [{ Id: 7, Name: 'Lee', Email: null, Extra: 1 }],
			Total: 1,
		}),
	);
	const page = await app.bloomerang.api.users.list({});
	const names: (string | null | undefined)[] = page.Results.map(
		(user) => user.Name,
	);
	expect(names).toEqual(['Lee']);
	expect(page.Results[0]?.Extra).toBe(1);
	expect(page.Total).toBe(1);
	expect(
		bloomerangEndpointSchemas['transactions.list'].output.safeParse({
			Results: [{ Id: {} }],
		}).success,
	).toBe(false);
	expect(
		bloomerangEndpointSchemas['users.list'].output.safeParse({
			Results: [false],
		}).success,
	).toBe(false);
});
