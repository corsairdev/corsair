import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { parse } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import { sierrainteractive, sierrainteractiveEndpointSchemas } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof sierrainteractiveEndpointSchemas;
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
const plugin = sierrainteractive({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.sierrainteractive.api as unknown as Record<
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
	const broken = sierrainteractive({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('removes password hashes from leads', async () => {
	const lead = {
		id: 1,
		firstName: 'John',
		passwordSalt: 'BDB77A',
		md5PasswordHash: '6840BB0C3BAC8AC364F4ADB61A45DE71',
	};
	mock.mockResolvedValueOnce(
		Response.json({ success: true, data: { ...lead } }),
	);
	expect(await call('leads.get', { leadIdOrEmail: '+12345678901' })).toEqual({
		success: true,
		data: { id: 1, firstName: 'John' },
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.sierrainteractivedev.com/leads/get/%2B12345678901',
	);
	mock.mockResolvedValueOnce(
		Response.json({ success: true, data: { totalRecords: 1, leads: [lead] } }),
	);
	expect(JSON.stringify(await call('leads.find', {}))).not.toMatch(
		/BDB77A|6840BB/,
	);
});
it('sends lists the two ways the API reads them', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({ success: true, data: { leads: [] } }),
		)
		.mockResolvedValueOnce(
			Response.json({ success: true, data: { records: [] } }),
		);
	await call('leads.find', { tags: ['Tag-1', 'Tag-2'] });
	await call('leads.listTags', { tagIds: [6843, 6869] });
	expect(mock.mock.calls.map((c) => new URL(String(c[0])).search)).toEqual([
		'?tags=Tag-1&tags=Tag-2',
		'?tagIds=6843%2C6869',
	]);
});
it('treats success false as a failure and hides the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ success: false, errorMessage: 'private words' }),
	);
	const e = await call('leads.create', {
		body: { email: 'a@example.com', password: 'x' },
	}).catch((x: Error) => x);
	expect(e).toMatchObject({ status: 400 });
	expect(String(e)).not.toContain('private words');
});
it('emails nobody from the plain calls', async () => {
	await expect(
		call('leads.addNote', {
			leadIdOrEmail: '1',
			body: { message: 'Hi', shouldNotify: true },
		}),
	).rejects.toThrow(/Invalid/);
	mock.mockResolvedValueOnce(Response.json({ success: true, data: { id: 1 } }));
	await call('leads.addNote', { leadIdOrEmail: '1', body: { message: 'Hi' } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual({
		message: 'Hi',
		shouldNotify: false,
	});
});
it('asks for the details that identify a lead', async () => {
	const mlsNumber = '21280733';
	for (const id of [
		'leads.logPropertyView',
		'leads.requestInfo',
		'leads.requestShowing',
		'leads.requestInfoAndReply',
		'leads.requestShowingAndReply',
	])
		await expect(call(id, { body: { mlsNumber } })).rejects.toThrow(/Invalid/);
	await expect(
		call('leads.requestInfo', {
			body: { mlsNumber, email: 'ana@example.com' },
		}),
	).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ success: true }));
	await call('leads.logPropertyView', {
		body: { mlsNumber, email: 'ana@example.com' },
	});
});
it('wants contents only for a task of type Other', async () => {
	const c = wire.find((w) => w.id === 'tasks.create')!,
		u = wire.find((w) => w.id === 'tasks.update')!;
	const body = { toUserId: 1, dueOn: '2026-12-28T15:00:00Z' },
		who = { leadIdOrEmail: '1' };
	for (const extra of [{}, { taskType: 'Other' }])
		await expect(
			call('tasks.create', { ...who, body: { ...body, ...extra } }),
		).rejects.toThrow(/Invalid/);
	await expect(
		call('tasks.update', { taskId: '1', body: { taskType: 'Other' } }),
	).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
	mock
		.mockResolvedValueOnce(Response.json(c.response))
		.mockResolvedValueOnce(Response.json(u.response));
	await call('tasks.create', {
		...who,
		body: { ...body, taskType: 'PhoneCall' },
	});
	await call('tasks.update', { taskId: '1', body: { isFavorite: true } });
});
it('sends lead events only to an https address', async () => {
	await expect(
		call('webhookSubscriptions.create', {
			body: { eventTypes: ['LeadCreated'], url: 'http://example.com/hook' },
		}),
	).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
});
it('knows a wrong key from a refused request', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ success: false, errorMessage: 'Unauthorized request' },
			{ status: 400 },
		),
	);
	const e = await call('users.list', {}).catch((x: Error) => x);
	expect(e).toMatchObject({ status: 401 });
	expect(String(e)).toMatch(/Connect Sierra Interactive again/);
	mock.mockResolvedValueOnce(
		Response.json(
			{ success: false, errorMessage: 'Invalid request' },
			{ status: 400 },
		),
	);
	await expect(call('users.list', {})).rejects.toMatchObject({ status: 400 });
});
it('deletes a task at the address that exists', async () => {
	mock.mockResolvedValueOnce(
		Response.json(wire.find((w) => w.id === 'tasks.delete')!.response),
	);
	await call('tasks.delete', { taskId: '123456' });
	expect([
		mock.mock.calls[0]![1]!.method,
		String(mock.mock.calls[0]![0]),
	]).toEqual([
		'DELETE',
		'https://api.sierrainteractivedev.com/lead-task/123456',
	]);
});
it('warns about automations on every call that adds or changes a lead', () => {
	for (const id of [
		'leads.create',
		'leads.update',
		'leads.requestInfo',
		'leads.requestShowing',
	] as const)
		expect(endpointMeta[id].description).toMatch(/may then message the lead/);
});
it('types the action plans of a lead, whatever their ids', () => {
	const lead = sierrainteractiveEndpointSchemas['leads.get'].output.parse({
		success: true,
		data: {
			id: 1,
			activeActionPlans: { '987': { planId: 987, state: 'InProgress' } },
		},
	});
	expect(lead.data?.activeActionPlans?.['987']?.planId).toBe(987);
});
it('reads a refusal in any of the forms Sierra uses', async () => {
	for (const reply of [
		{ success: false },
		{ success: 'false' },
		{ errorMessage: 'private words' },
	]) {
		mock.mockResolvedValueOnce(Response.json(reply));
		const e = await call(
			'leads.update',
			wire.find((w) => w.id === 'leads.update')!.args,
		).catch((x: Error) => x);
		expect(e).toMatchObject({ status: 400 });
		expect(String(e)).not.toContain('private words');
	}
});
it('says that a change went through when its reply has another shape', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: {} }));
	await expect(
		call('leads.update', wire.find((w) => w.id === 'leads.update')!.args),
	).rejects.toThrow(
		/accepted the change, but its reply was not the documented one\. Check the outcome/,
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
