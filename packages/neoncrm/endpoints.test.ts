import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { neoncrm, neoncrmEndpointSchemas } from './index';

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
const options = { key: 'fixture', ...{ orgId: 'company' } };
const plugin = neoncrm({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// The fixture harness exercises heterogeneous operation types and malformed payloads.
const api = app.neoncrm.api as unknown as Record<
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
	const reply = await call(c.id, c.args);
	expect(reply).toBeDefined();
	expect(mock).toHaveBeenCalledTimes(1);
	const [u, init] = mock.mock.calls[0]!;
	const url = new URL(String(u));
	expect(url.origin + url.pathname).toBe('https://api.neoncrm.com/v2' + c.path);
	expect([...url.searchParams].sort()).toEqual([...c.query].sort());
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries({
		Authorization: 'Basic Y29tcGFueTpmaXh0dXJl',
		'NEON-API-VERSION': '2.12',
	}))
		expect(h.get(k)).toBe(v);
	expect(h.get('Accept')).toBe(c.accept);
	expect(h.get('Content-Type') ?? '').toBe(c.contentType);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(
		endpointMeta[c.id as keyof typeof neoncrmEndpointSchemas].riskLevel,
	).toBe(c.risk);
});
it('parses vendor examples', () => {
	for (const v of examples as {
		id: keyof typeof neoncrmEndpointSchemas;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		input?: unknown;
		// The fixture harness exercises heterogeneous operation types and malformed payloads.
		output?: unknown;
	}[]) {
		const io = 'input' in v ? 'input' : 'output';
		const selected = neoncrmEndpointSchemas[v.id] as {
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
	const c = wire.find((v) => v.id === 'properties.currentSystemUser')!;
	mock.mockResolvedValueOnce(new Response('private message', { status: 403 }));
	await expect(call(c.id, c.args)).rejects.toMatchObject({ status: 403 });
});
it('removes credentials without scanning the customer’s custom fields', async () => {
	const accountCustomFields = [{ name: 'secret', value: 'unchanged' }];
	mock.mockResolvedValueOnce(
		Response.json({
			individualAccount: { login: { password: 'hidden' }, accountCustomFields },
		}),
	);
	const result = await call('accounts.get', { id: 12 });
	expect(result).toEqual({
		individualAccount: { login: {}, accountCustomFields },
	});
});
it('accepts a trial account and strips saved webhook credentials', async () => {
	const trial = createCorsair({
		plugins: [neoncrm({ ...options, trial: true })],
	});
	mock.mockResolvedValueOnce(
		Response.json([
			{
				id: 4,
				httpBasic: { password: 'private' },
				customParameters: { token: 'private' },
			},
		]),
	);
	expect(await trial.neoncrm.api.webhooks.list({})).toEqual([{ id: 4 }]);
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://trial.neoncrm.com/v2/webhooks',
	);
});

it('rejects a missing result for accounts.searchFields', () => {
	expect(
		neoncrmEndpointSchemas['accounts.searchFields'].output.safeParse({})
			.success,
	).toBe(false);
});

it('rejects a missing result for activities.searchFields', () => {
	expect(
		neoncrmEndpointSchemas['activities.searchFields'].output.safeParse({})
			.success,
	).toBe(false);
});

it('rejects a missing result for donations.searchFields', () => {
	expect(
		neoncrmEndpointSchemas['donations.searchFields'].output.safeParse({})
			.success,
	).toBe(false);
});

it('rejects a missing result for events.searchFields', () => {
	expect(
		neoncrmEndpointSchemas['events.searchFields'].output.safeParse({}).success,
	).toBe(false);
});

it('rejects a missing result for grants.searchFields', () => {
	expect(
		neoncrmEndpointSchemas['grants.searchFields'].output.safeParse({}).success,
	).toBe(false);
});

it('rejects a missing result for orders.searchFields', () => {
	expect(
		neoncrmEndpointSchemas['orders.searchFields'].output.safeParse({}).success,
	).toBe(false);
});

it('rejects a missing result for prospects.searchFields', () => {
	expect(
		neoncrmEndpointSchemas['prospects.searchFields'].output.safeParse({})
			.success,
	).toBe(false);
});

it('rejects a missing result for customObjectRelations.listRelations', () => {
	expect(
		neoncrmEndpointSchemas[
			'customObjectRelations.listRelations'
		].output.safeParse({}).success,
	).toBe(false);
});

it('retains the vendor code without the response message', async () => {
	mock.mockResolvedValueOnce(
		Response.json([{ code: '14', message: 'OrgId is invalid.' }], {
			status: 422,
		}),
	);
	await expect(call('properties.currentSystemUser', {})).rejects.toThrow('14');
});

it('accepts field names, custom IDs and range filters for donor searches', async () => {
	const body = {
		outputFields: ['Account ID', 33],
		searchFields: [
			{ field: 'Account ID', operator: 'IN_RANGE', valueList: ['1', 100] },
		],
	};
	expect(
		neoncrmEndpointSchemas['accounts.search'].input.parse({ body }),
	).toEqual({ body });
	expect(
		neoncrmEndpointSchemas['volunteerGroups.create'].input.safeParse({
			body: { id: 1, name: 'Old' },
		}).success,
	).toBe(false);
	mock.mockResolvedValueOnce(
		Response.json({ id: '7', url: 'https://agent:private@example.org/hook' }),
	);
	expect(await call('webhooks.get', { id: 7 })).toEqual({
		id: '7',
		url: 'https://agent:***@example.org/hook',
	});
	await expect(
		call('webhooks.update', {
			id: 7,
			body: { url: 'https://agent:***@example.org/hook' },
		}),
	).rejects.toThrow('actual webhook password');
	const stored = await build({
		hasExplicitAccount: false,
		keys: { get_trial: async () => 'Yes' },
	});
	expect(JSON.parse(stored).trial).toBe(true);
});

it('validates one changed field at a time on every PATCH route', () => {
	const rows = wire.filter((c) => c.method === 'PATCH');
	expect(rows).toHaveLength(28);
	for (const c of rows) {
		const schema = neoncrmEndpointSchemas[
			c.id as keyof typeof neoncrmEndpointSchemas
		].input as import('zod').ZodType;
		for (const [name, value] of Object.entries(c.body as object))
			expect(
				schema.safeParse({ ...c.args, body: { [name]: value } }).success,
			).toBe(true);
	}
});
it('allows numeric filter IDs in all seven searches and preserves referenced campaign statuses', () => {
	const searches = wire.filter((c) => c.id.endsWith('.search'));
	expect(searches).toHaveLength(7);
	for (const row of searches) {
		const schema = neoncrmEndpointSchemas[
			row.id as keyof typeof neoncrmEndpointSchemas
		].input as import('zod').ZodType;
		expect(
			schema.safeParse({
				body: {
					outputFields: ['Account ID'],
					searchFields: [{ field: 33, operator: 'EQUAL', value: 'yes' }],
				},
			}).success,
		).toBe(true);
	}
	const input = neoncrmEndpointSchemas['campaigns.createCampaign'].input.parse({
		body: {
			name: 'Spring drive',
			fund: { id: '12', status: 'ACTIVE' },
			purpose: { id: '1' },
		},
	});
	expect(input.body).toEqual({
		name: 'Spring drive',
		status: 'INACTIVE',
		fund: { id: '12', status: 'ACTIVE' },
		purpose: { id: '1' },
	});
});
