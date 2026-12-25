import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { parse } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { workizEndpointSchemas } from './index';
import { workiz } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof workizEndpointSchemas;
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
const plugin = workiz({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.workiz.api as unknown as Record<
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
	expect(
		[
			...wire.map((c) => c.id),
			'jobs.attachFile',
			'leads.attachFile',
			'invoices.attachFile',
			'estimates.attachFile',
		].sort(),
	).toEqual(Object.keys(endpointMeta).sort()));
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
	const broken = workiz({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it.each([
	['jobs', 'JOB-1'],
	['leads', 'LD-1'],
	['invoices', 'INV-1'],
	['estimates', 'EST-1'],
])(
	'uploads a file to %s as multipart without a JSON content type',
	async (group, id) => {
		mock.mockResolvedValueOnce(
			Response.json(
				[{ id: 'FLE-1', name: 'a.txt', fileUrl: 'https://example.com/a.txt' }],
				{ status: 201 },
			),
		);
		expect(
			await call(group + '.attachFile', {
				id,
				file: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
			}),
		).toEqual([
			{ id: 'FLE-1', name: 'a.txt', fileUrl: 'https://example.com/a.txt' },
		]);
		const [url, init] = mock.mock.calls[0]!;
		expect(String(url)).toBe(
			'https://api.workiz.com/crm/api/v2/' + group + '/' + id + '/attachments',
		);
		expect(init!.method).toBe('POST');
		expect(
			endpointMeta[(group + '.attachFile') as keyof typeof endpointMeta]
				.riskLevel,
		).toBe('write');
		expect(new Headers(init!.headers).get('content-type')).toBeNull();
		const file = (init!.body as FormData).get('files') as File;
		expect([file.name, await file.text()]).toEqual(['a.txt', 'hello']);
	},
);
it('keeps the risky choices out of the plain updates', async () => {
	for (const [id, args] of [
		['jobs.update', { id: 'JOB-1', body: { tags: [] } }],
		['estimates.update', { id: 'EST-1', body: { status: 'Won' } }],
		['items.update', { id: 'ITM-1', body: { clearStock: true } }],
	] as const)
		await expect(call(id, args)).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
});
it('says what a refused token means and hides the reply', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ statusCode: 403, message: 'private words', error: 'Forbidden' },
			{ status: 403 },
		),
	);
	const e = await call('jobs.list', {}).catch((x: Error) => x);
	expect(e).toMatchObject({ status: 403 });
	expect(String(e)).toMatch(/add-on/);
	expect(String(e)).not.toContain('private words');
});
it('takes a lead status of your own', async () => {
	const c = wire.find((w) => w.id === 'leads.update')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call('leads.update', { ...c.args, body: { status: 'Submitted' } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual({
		status: 'Submitted',
	});
});
it('warns about automations wherever Workiz documents an event for them', () => {
	for (const id of [
		'jobs.create',
		'leads.create',
		'leads.reactivate',
		'invoices.create',
		'estimates.create',
		'tasks.create',
		'tasks.update',
		'jobs.addPayment',
		'invoices.addPayment',
		'estimates.addPayment',
	] as const)
		expect(endpointMeta[id].description).toMatch(/may message the customer/);
	expect(endpointMeta['clients.update'].description).toContain(
		'updateOpenJobs',
	);
});
it('clears a link with an empty string, and never takes an empty id in the address', async () => {
	for (const [id, body] of [
		['leads.update', { jobTypeId: '' }],
		['leads.update', { adGroupId: '' }],
		['jobs.update', { adGroupId: '' }],
		['clients.update', { adGroupId: 0 }],
		['clients.update', { parentClientId: null }],
	] as const) {
		const c = wire.find((w) => w.id === id)!;
		mock.mockReset().mockResolvedValueOnce(Response.json(c.response));
		await call(id, { ...c.args, body });
		expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual(body);
	}
	mock.mockReset();
	await expect(
		call('leads.update', { id: '', body: { adGroupId: '' } }),
	).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
});
it('reads an error body as a refusal with any status', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			statusCode: 422,
			message: 'private words',
			error: 'Unprocessable',
		}),
	);
	await expect(
		call('jobs.update', wire.find((w) => w.id === 'jobs.update')!.args),
	).rejects.toMatchObject({ status: 400 });
});
it('takes a file link only over https', async () => {
	await expect(
		call('jobs.attachFile', { id: 'JOB-1', file: 'http://example.com/a.txt' }),
	).rejects.toThrow(/https/);
	expect(mock).not.toHaveBeenCalled();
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
it('does not turn a finished change into an error when no reply is documented', async () => {
	const c = wire.find((w) => w.id === 'jobTypes.disable')!;
	for (const body of ['{"status":0,"message":"OK"}', '{}', 'true', ' ', '']) {
		mock.mockResolvedValueOnce(new Response(body));
		expect(await call(c.id, c.args)).toBeNull();
	}
	for (const body of ['<html></html>', '{"status":']) {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(call(c.id, c.args)).rejects.toThrow(/accepted the change/);
	}
});
