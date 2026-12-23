import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { buildium, buildiumEndpointSchemas } from './index';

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
const options = { key: 'fixture', ...{ clientId: 'client-fixture' } };
const plugin = buildium({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
const api = app.buildium.api as unknown as Record<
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
	const reply = await call(c.id, c.args);
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe('https://api.buildium.com' + c.path);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({
		'x-buildium-client-id': 'client-fixture',
		'x-buildium-client-secret': 'fixture',
	}))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof buildiumEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof buildiumEndpointSchemas;
		input?: unknown;
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const selected = buildiumEndpointSchemas[v.id] as {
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
	const c = wire.find((v) => v.id === 'account.get')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('keeps the vendor count with a repeated rental type filter', async () => {
	mock.mockResolvedValueOnce(
		Response.json([{ Id: 14, Name: 'Office' }], {
			headers: { 'X-Total-Count': '372' },
		}),
	);
	expect(
		await call('rentalProperties.list', {
			offset: 0,
			limit: 1,
			types: ['Residential', 'Commercial'],
		}),
	).toEqual({ items: [{ Id: 14, Name: 'Office' }], total: 372 });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('types'),
	).toEqual(['Residential', 'Commercial']);
});
it('does not retry a payment on a dropped connection', async () => {
	const payment = wire.find((c) => c.id === 'bills.createPayment')!;
	mock.mockRejectedValueOnce(new Error('network reset'));
	await expect(call(payment.id, payment.args)).rejects.toThrow(
		'Check the outcome',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('keeps the total when architectural request files arrive as a page', async () => {
	mock.mockResolvedValueOnce(
		Response.json([{ Id: 12, Title: 'Plan' }], {
			headers: { 'X-Total-Count': '75' },
		}),
	);
	expect(
		await call('architecturalRequests.getFilesHistoryPaged', {
			architecturalRequestId: 7,
			limit: 1,
			offset: 50,
		}),
	).toEqual({ items: [{ Id: 12, Title: 'Plan' }], total: 75 });
});

it('rejects a missing result for architecturalRequests.getFilesHistoryPaged', () => {
	expect(
		buildiumEndpointSchemas[
			'architecturalRequests.getFilesHistoryPaged'
		].output.safeParse({}).success,
	).toBe(false);
});
