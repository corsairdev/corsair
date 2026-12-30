import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { parse } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { fieldpulseEndpointSchemas } from './index';
import { fieldpulse } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof fieldpulseEndpointSchemas;
	args: object;
	response: unknown;
	url: string;
	method: string;
	headers: Record<string, string>;
	risk: string;
	// The request body depends on the operation.
	body: unknown;
	status?: number;
	// What the caller gets, where it differs from the raw reply. Its shape depends on the operation too.
	result?: unknown;
};
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const options = { key: 'fixture' };
const plugin = fieldpulse({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.fieldpulse.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: string, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
it.each(wire)('$id $method', async (c) => {
	mock.mockResolvedValueOnce(
		new Response(c.response === null ? null : JSON.stringify(c.response), {
			status: c.status ?? 200,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
	expect(await call(c.id, c.args)).toEqual(
		Object.hasOwn(c, 'result') ? c.result : c.response,
	);
	expect(mock).toHaveBeenCalledTimes(1);
	const [url, init] = mock.mock.calls[0]!;
	expect(String(url)).toBe(c.url);
	expect(init?.redirect).toBe('error');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries(c.headers)) expect(h.get(k)).toBe(v);
	expect(h.get('content-type')).toBe(c.headers['Content-Type'] ?? null);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});
it('covers every published operation', () =>
	expect([...wire.map((c) => c.id)].sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
const readCase = wire.find((c) => c.risk === 'read')!;
const change = wire.find((c) => c.risk !== 'read')!;
it('rejects malformed replies and never replays an ambiguous change', async () => {
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(readCase.id, readCase.args)).rejects.toThrow();
	await expect(call(change.id, change.args)).rejects.toThrow(
		/check the outcome/i,
	);
	expect(mock).toHaveBeenCalledTimes(2);
});
it.each(['<html>Gateway</html>', '{"id":'])(
	'says that a change went through when only its reply %j is unreadable',
	async (body) => {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(call(change.id, change.args)).rejects.toThrow(
			/accepted the change, but its reply couldn't be read\. Check the outcome/,
		);
		mock.mockResolvedValueOnce(new Response(body));
		const e = await call(readCase.id, readCase.args).catch((x: Error) => x);
		expect(e).toBeInstanceOf(Error);
		expect(String(e)).not.toContain('accepted the change');
	},
);
it.each([readCase, change])(
	'keeps status and Retry-After on $id without exposing request data',
	async (c) => {
		mock.mockResolvedValueOnce(
			new Response('private details', {
				status: 429,
				headers: { 'Retry-After': '61' },
			}),
		);
		const e = await call(c.id, c.args).catch((error: Error) => error);
		expect(e).toBeInstanceOf(ApiError);
		expect(e).toMatchObject({ status: 429, retryAfter: 61000 });
		expect(JSON.stringify(e)).not.toContain('private details');
		expect(await errorHandlers.RATE_LIMIT.handler(e as Error)).toMatchObject({
			maxRetries: 0,
		});
	},
);
it('refuses credentials for other accounts, tenants and older SDKs', async () => {
	for (const ctx of [
		{ tenantId: 'other', hasExplicitAccount: false },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'default' },
	])
		await expect(
			plugin.keyBuilder!(ctx as never, 'endpoint'),
		).rejects.toThrow();
	const broken = fieldpulse({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('emails nobody from a plain update', async () => {
	await expect(
		call('invoices.update', {
			invoiceId: 1,
			body: { tax_rate: '7', emaildata: { to_email: 'ana@example.com' } },
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		call('invoices.updateAndEmail', { invoiceId: 1, body: { tax_rate: '7' } }),
	).rejects.toThrow(/emaildata/);
	expect(mock).not.toHaveBeenCalled();
});
it('reads failures sent with status 200', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ code: 'api_access_disabled', message: 'private words' }),
	);
	const e = await call('users.get', { id: 1 }).catch((x: Error) => x);
	expect(e).toMatchObject({ status: 403 });
	expect(String(e)).toMatch(/Developer Platform/);
	expect(String(e)).not.toContain('private words');
	for (const error of [true, 'true', 'Not allowed', 1]) {
		mock.mockResolvedValueOnce(
			Response.json({ error, response: 'private words' }),
		);
		await expect(call('jobs.get', { jobId: 1 })).rejects.toMatchObject({
			status: 400,
		});
	}
});
it('waits until the time in RateLimit-Reset', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Too Many Requests' },
			{
				status: 429,
				headers: {
					'RateLimit-Reset': String(Math.floor(Date.now() / 1000) + 90),
				},
			},
		),
	);
	const e = (await call('jobs.get', { jobId: 1 }).catch(
		(x: Error) => x,
	)) as ApiError;
	expect(e.retryAfter).toBeGreaterThan(80000);
	expect(e.retryAfter).toBeLessThanOrEqual(90000);
});
it('keeps fields it does not know and values of another type', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			error: false,
			response: {
				id: 1,
				status: 'In Progress',
				customer: { id: 2 },
				notes: ['a'],
			},
		}),
	);
	expect(await call('jobs.get', { jobId: 1 })).toMatchObject({
		response: { id: 1, status: 'In Progress', customer: { id: 2 } },
	});
});
it('accepts the empty record FieldPulse documents for a finished change', async () => {
	for (const id of ['customers.create', 'customers.update']) {
		mock.mockResolvedValueOnce(Response.json({ error: false, response: {} }));
		expect(await call(id, wire.find((w) => w.id === id)!.args)).toEqual({
			error: false,
			response: {},
		});
	}
	mock.mockResolvedValueOnce(Response.json({ error: false, response: {} }));
	await expect(call('jobs.get', { jobId: 1 })).rejects.toThrow();
});
it('asks for a status on a new job and a view on agreements', async () => {
	const { args } = wire.find((w) => w.id === 'jobs.create')! as {
		args: { body: { status?: number } };
	};
	const { status: _, ...body } = args.body;
	for (const extra of [{}, { status_id: 4 }])
		await expect(
			call('jobs.create', { body: { ...body, ...extra } }),
		).rejects.toThrow(/Invalid/);
	await expect(
		call('projects.create', { body: { customer_id: 1, name: 'Roof' } }),
	).rejects.toThrow(/Invalid/);
	await expect(call('maintenanceAgreements.list', {})).rejects.toThrow(/view/);
	expect(mock).not.toHaveBeenCalled();
});
it('sends pages, searches and switches in the address', async () => {
	mock.mockResolvedValueOnce(
		Response.json(wire.find((w) => w.id === 'customers.list')!.response),
	);
	await call('customers.list', {
		page: 2,
		limit: 50,
		search: 'A & B',
		calculate_count: false,
	});
	expect(
		Object.fromEntries(new URL(String(mock.mock.calls[0]![0])).searchParams),
	).toEqual({
		page: '2',
		limit: '50',
		search: 'A & B',
		calculate_count: 'false',
	});
});
it('knows a wrong key from a missing permission', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ message: 'Invalid API key' }, { status: 403 }),
	);
	await expect(call('jobs.list', {})).rejects.toMatchObject({ status: 401 });
	mock.mockResolvedValueOnce(
		Response.json({ message: 'Forbidden' }, { status: 403 }),
	);
	await expect(call('jobs.list', {})).rejects.toMatchObject({ status: 403 });
});
it('keeps lines, status, notices and vendor orders out of plain writes', async () => {
	const args = (id: string) =>
		wire.find((w) => w.id === id)!.args as { body: object };
	for (const [id, extra] of [
		['invoices.update', { line_items: [] }],
		['invoices.update', { status: 6 }],
		['estimates.update', { estimate_status: 2 }],
		['estimates.update', { line_items: [] }],
		['customers.update', { notify_self_assigned: true }],
		[
			'purchaseOrders.create',
			{ vendor_type: 'integrated', vendor_name: 'reece', status: 'ordered' },
		],
		[
			'purchaseOrders.update',
			{ vendor_type: 'integrated', vendor_name: 'reece' },
		],
	] as const)
		await expect(
			call(id, { ...args(id), body: { ...args(id).body, ...extra } }),
		).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
	for (const id of [
		'maintenanceAgreements.create',
		'maintenanceAgreements.update',
		'invoices.updateLinesAndStatus',
		'estimates.updateLinesAndStatus',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it('says that automatic messages can still go out', () => {
	for (const id of [
		'jobs.create',
		'jobs.update',
		'estimates.create',
		'invoices.create',
		'payments.create',
	] as const)
		expect(endpointMeta[id].description).toMatch(
			/Automatic messages set up in FieldPulse can still go/,
		);
});
it('reads long decimals and long ids in one reply', () => {
	const note = 'a "9007199254740993" \\ 1';
	expect(
		parse(
			'{"lat":0.123456789012345678,"far":-1.5e300,"id":9007199254740993,"note":' +
				JSON.stringify(note) +
				'}',
		),
	).toEqual({
		lat: 0.123456789012345678,
		far: -1.5e300,
		id: '9007199254740993',
		note,
	});
});
