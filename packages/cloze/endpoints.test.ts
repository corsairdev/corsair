import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { parse } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import { cloze, clozeEndpointSchemas } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof clozeEndpointSchemas;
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
const plugin = cloze({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.cloze.api as unknown as Record<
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
	const broken = cloze({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('treats a non-zero errorcode as a failure, even with status 200', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ errorcode: 7, message: 'private words' }),
	);
	const e = await call(
		'people.create',
		wire.find((c) => c.id === 'people.create')!.args,
	).catch((x: Error) => x);
	expect(e).toMatchObject({ status: 400 });
	expect(String(e)).toMatch(/\(400 7\)/);
	expect(String(e)).not.toContain('private words');
});
it('accepts a count without records', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ errorcode: 0, availablecount: 6577 }),
	);
	expect(await call('people.find', { countonly: true })).toEqual({
		errorcode: 0,
		availablecount: 6577,
	});
});
it('keeps sharing and campaigns out of a plain update', async () => {
	for (const extra of [
		{ campaignId: 'x' },
		{ shareTo: 'a@example.com' },
		{ node: '/USA' },
		{ account: 'team' },
	])
		await expect(
			call('people.update', {
				body: { emails: [{ value: 'ana@example.com' }], ...extra },
			}),
		).rejects.toThrow(/Invalid/);
	await expect(
		call('people.startCampaign', { body: { name: 'Abby Vine' } }),
	).rejects.toThrow(/campaignId/);
	expect(mock).not.toHaveBeenCalled();
});
it('keeps sharing and campaigns out of linked people and companies too', async () => {
	const person = { emails: [{ value: 'ana@example.com' }] };
	for (const extra of [
		{ account: 'team' },
		{ shareTo: 'team' },
		{ shareTimeline: true },
		{ node: '/USA' },
		{ campaignId: 'x' },
	])
		for (const [id, body] of [
			['people.update', { ...person, companies: [{ name: 'Vine', ...extra }] }],
			['people.create', { ...person, companies: [{ name: 'Vine', ...extra }] }],
			[
				'projects.update',
				{ name: '12 Oak St', clientpeople: [{ ...person, ...extra }] },
			],
			[
				'projects.create',
				{
					name: '12 Oak St',
					partnerpeople: [
						{ ...person, companies: [{ name: 'Vine', ...extra }] },
					],
				},
			],
			[
				'projects.update',
				{ name: '12 Oak St', clientcompanies: [{ name: 'Vine', ...extra }] },
			],
		] as const)
			await expect(call(id, { body })).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ errorcode: 0 }));
	await call('people.update', {
		body: { ...person, companies: [{ name: 'Vine' }] },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body)).companies).toEqual([
		{ name: 'Vine' },
	]);
});
it('takes project stages and places in the hierarchy', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ errorcode: 0, availablecount: 2 }),
	);
	await call('projects.find', {
		stage: 'won',
		scope: 'hierarchy:/USA/West',
		countonly: true,
	});
	expect(String(mock.mock.calls[0]![0])).toContain('stage=won');
	await expect(call('people.find', { stage: 'won' })).rejects.toThrow(
		/Invalid/,
	);
});
it('puts nothing in another account from a plain call', async () => {
	const email = 'ana@example.com';
	for (const [id, body] of [
		['companies.update', { name: 'Vine', account: 'team' }],
		['projects.create', { name: '12 Oak St', account: 'team' }],
		['people.submitForm', { email, account: 'team' }],
		['people.submitForm', { email, routes: [{ account: 'team' }] }],
		[
			'timeline.addContent',
			{
				...(
					wire.find((w) => w.id === 'timeline.addContent')!.args as {
						body: object;
					}
				).body,
				account: 'bo@example.com',
			},
		],
	] as const)
		await expect(call(id, { body })).rejects.toThrow(/Invalid/);
	await expect(
		call('people.submitFormToAccounts', { body: { email } }),
	).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ errorcode: 0 }));
	await call('people.share', {
		body: { emails: [{ value: email }], account: 'team' },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body)).account).toBe('team');
	expect(endpointMeta['people.share'].riskLevel).toBe('destructive');
	expect(endpointMeta['people.submitFormToAccounts'].riskLevel).toBe(
		'destructive',
	);
});
it('names the fields the replies really have', async () => {
	const { output: steps } = clozeEndpointSchemas['account.listSteps'],
		{ output: list } = clozeEndpointSchemas['webhookSubscriptions.list'],
		{ output: found } = clozeEndpointSchemas['projects.find'];
	// These read declared fields, so a wrong name fails the type check too.
	expect(
		steps.parse({
			errorcode: 0,
			segments: {
				supplier: {
					current: { steps: [{ name: 'append samples', key: 's-00000' }] },
				},
			},
		}).segments?.supplier?.current?.steps?.[0]?.key,
	).toBe('s-00000');
	expect(
		list.parse({
			errorcode: 0,
			list: [{ uniqueId: 'abc', event: 'person.change' }],
		}).list?.[0]?.uniqueId,
	).toBe('abc');
	const count: number | string | null | undefined = found.parse({
		errorcode: 0,
		availablecount: 6577,
	}).availablecount;
	expect(count).toBe(6577);
});
it('refuses a malformed custom field at any depth', async () => {
	const emails = [{ value: 'ana@example.com' }];
	for (const field of [
		null,
		{},
		{ id: 'custom1' },
		{ id: 'custom1', type: 'number', value: 'abc' },
		{ id: 'custom1', type: 'text', value: 'x', shareTo: 'team' },
		{ id: 'r', type: 'record', value: [null] },
		{ id: 'r', type: 'record', value: [{ type: 'text', value: 'x' }] },
	])
		await expect(
			call('people.update', { body: { emails, customFields: [field] } }),
		).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(Response.json({ errorcode: 0 }));
	await call('people.update', {
		body: {
			emails,
			customFields: [
				{ id: 'custom1', type: 'number', value: 4 },
				{
					id: 'r',
					type: 'record',
					value: [{ id: 'a', type: 'text', value: 'x' }],
				},
			],
		},
	});
});
it('says that a change went through when its reply has another shape', async () => {
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(
		call('people.update', wire.find((w) => w.id === 'people.update')!.args),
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
