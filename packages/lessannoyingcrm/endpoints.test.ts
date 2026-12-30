import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { lessannoyingcrmEndpointSchemas } from './index';
import { lessannoyingcrm } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof lessannoyingcrmEndpointSchemas;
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
const plugin = lessannoyingcrm({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.lessannoyingcrm.api as unknown as Record<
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
		[...wire.map((c) => c.id), 'files.upload', 'files.download'].sort(),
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
	const broken = lessannoyingcrm({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('never runs an automation from a plain change, even through the open custom fields', async () => {
	await expect(
		call('pipelineItems.update', {
			PipelineItemId: '1',
			RunStatusAutomation: true,
		}),
	).rejects.toThrow(/RunStatusAutomation/);
	mock.mockResolvedValueOnce(new Response(null));
	await call('pipelineItems.update', {
		PipelineItemId: '1',
		StatusId: '2',
		'Deal size': 500,
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual({
		Function: 'EditPipelineItem',
		Parameters: {
			PipelineItemId: '1',
			StatusId: '2',
			'Deal size': 500,
			RunStatusAutomation: false,
		},
	});
});
it('keeps custom fields and empties one with null', async () => {
	mock.mockResolvedValueOnce(new Response(null));
	await call('contacts.update', {
		ContactId: '1',
		'Job Title': null,
		'Favorite color': 'Blue',
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body)).Parameters).toEqual({
		ContactId: '1',
		'Job Title': null,
		'Favorite color': 'Blue',
	});
});
it.each([
	['Invalid API key.', 401, /API key is wrong/],
	[
		'You do not have permission to edit this contact Jane Doe',
		403,
		/may not do that/,
	],
	['Contact not found', 404, /No record/],
	['Name is required', 400, /refused the request/],
])(
	'explains "%s" without repeating it',
	async (ErrorDescription, status, text) => {
		mock.mockResolvedValueOnce(
			Response.json(
				{ ErrorCode: '4178t6namw3vx9s6', ErrorDescription },
				{ status: 400 },
			),
		);
		const e = await call('contacts.get', { ContactId: '1' }).catch(
			(x: Error) => x,
		);
		expect(e).toMatchObject({ status });
		expect(String(e)).toMatch(text);
		expect(String(e)).toContain('4178t6namw3vx9s6');
		expect(String(e)).not.toContain('Jane');
	},
);
it('sends a file the documented way', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ FileId: '4146238436028500093113665818859' }),
	);
	expect(
		await call('files.upload', {
			ContactId: '1',
			File: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
		}),
	).toEqual({ FileId: '4146238436028500093113665818859' });
	const [, init] = mock.mock.calls[0]!;
	const form = init!.body as FormData;
	expect(new Headers(init!.headers).get('content-type')).toBeNull();
	expect([
		form.get('Function'),
		form.get('Parameters'),
		(form.get('File') as File).name,
	]).toEqual(['CreateFile', '{"ContactId":"1"}', 'a.txt']);
});
it('reports a file without a link', async () => {
	mock.mockResolvedValueOnce(Response.json({ FileId: '1' }));
	await expect(call('files.download', { FileId: '1' })).rejects.toThrow(
		/unreadable/,
	);
});
it('wants both dates of an email filter', async () => {
	const c = wire.find((w) => w.id === 'emails.list')!;
	await expect(
		call('emails.list', { ...c.args, DateFilterStart: '2026-12-01' }),
	).rejects.toThrow(/Invalid/);
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call('emails.list', {
		...c.args,
		DateFilterStart: '2026-12-01',
		DateFilterEnd: '2026-12-31',
	});
	expect(
		JSON.parse(String(mock.mock.calls[0]![1]!.body)).Parameters,
	).toMatchObject({
		DateFilterStart: '2026-12-01',
		DateFilterEnd: '2026-12-31',
	});
});
it('keeps a long decimal in a custom field readable', async () => {
	const c = wire.find((w) => w.id === 'contacts.get')!;
	mock.mockResolvedValueOnce(
		new Response(
			JSON.stringify(c.response).replace(
				/}$/,
				',"Score":0.12345678901234567,"Big":9007199254740993}',
			),
		),
	);
	expect(await call('contacts.get', c.args)).toMatchObject({
		Score: 0.12345678901234567,
		Big: '9007199254740993',
	});
});
it('knows a wrong key from a refused request', async () => {
	// The answer to a request without a key.
	mock.mockResolvedValueOnce(
		Response.json(
			{
				ErrorCode: 'x1',
				ErrorDescription:
					'Invalid credentials. Please make sure your authentication is correct.',
			},
			{ status: 400 },
		),
	);
	await expect(call('users.current', {})).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(
		Response.json(
			{
				ErrorCode: 'x2',
				ErrorDescription:
					'Two-factor authentication is not a field of this contact',
			},
			{ status: 400 },
		),
	);
	await expect(call('users.current', {})).rejects.toMatchObject({
		status: 400,
	});
});
it('reads any error code as a refusal, and an empty reply as done', async () => {
	const c = wire.find((w) => w.id === 'contacts.update')!;
	for (const ErrorCode of [5, 'not a safe code!']) {
		mock.mockResolvedValueOnce(
			Response.json({ ErrorCode, ErrorDescription: 'private words' }),
		);
		const e = await call(c.id, c.args).catch((x: Error) => x);
		expect(e).toMatchObject({ status: 400 });
		expect(String(e)).not.toContain('private words');
	}
	for (const body of ['{}', 'true', '']) {
		mock.mockResolvedValueOnce(new Response(body));
		expect(await call(c.id, c.args)).toBeNull();
	}
	for (const body of ['<html></html>', '{"a":']) {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(call(c.id, c.args)).rejects.toThrow(/accepted the change/);
	}
});
it('takes a file link only over https', async () => {
	await expect(
		call('files.upload', { ContactId: '1', File: 'http://example.com/a.txt' }),
	).rejects.toThrow(/https/);
	expect(mock).not.toHaveBeenCalled();
});
