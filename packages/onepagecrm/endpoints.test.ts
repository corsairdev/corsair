import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { parse } from './client';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { onepagecrmEndpointSchemas } from './index';
import { onepagecrm } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof onepagecrmEndpointSchemas;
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
const options = { key: 'fixture', userId: '5417f8291da41712270a0042' };
const plugin = onepagecrm({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.onepagecrm.api as unknown as Record<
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
			'contacts.setPhoto',
			'companies.setLogo',
			'attachments.upload',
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
	const broken = onepagecrm({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('only changes the fields that were sent', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			status: 0,
			message: 'OK',
			timestamp: 1,
			data: { contact: { id: '1' } },
		}),
	);
	await call('contacts.update', {
		contact_id: '1',
		body: { job_title: 'Head of Partnerships' },
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://app.onepagecrm.com/api/v3/contacts/1?partial=true',
	);
	expect(mock.mock.calls[0]![1]!.body).toBe(
		'{"job_title":"Head of Partnerships"}',
	);
});
it('tells a rate limit from a missing permission, both sent as 403', async () => {
	mock.mockResolvedValueOnce(
		new Response('Rate Limit Exceeded', {
			status: 403,
			headers: { 'Content-Type': 'text/plain' },
		}),
	);
	expect(
		await call('contacts.create', { body: { last_name: 'Lovelace' } }).catch(
			(x: Error) => x,
		),
	).toMatchObject({ status: 429 });
	mock.mockResolvedValueOnce(
		Response.json(
			{
				status: 403,
				message: 'private words',
				error_name: 'no_permission_to_complete_action',
				error_message: 'Insufficient OAuth scope. Required: crm',
				errors: {},
			},
			{ status: 403 },
		),
	);
	const e = await call('contacts.create', {
		body: { last_name: 'Lovelace' },
	}).catch((x: Error) => x);
	expect(e).toMatchObject({ status: 403 });
	expect(String(e)).toMatch(/may not do that/);
	expect(String(e)).not.toContain('private words');
});
it('removes the API key and webhook secrets from replies', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			status: 0,
			data: {
				user_id: '1',
				auth_key: 'k3y',
				user: { user: { id: '1', auth_key: 'k3y', first_name: 'Ana' } },
			},
		}),
	);
	const settings = await call('account.getSettings', {});
	expect(JSON.stringify(settings)).not.toContain('k3y');
	expect(settings).toMatchObject({
		data: { user: { user: { first_name: 'Ana' } } },
	});
	mock.mockResolvedValueOnce(
		Response.json({
			status: 0,
			data: {
				webhooks: [
					{ webhook: { id: '1', secretkey: 's3cret' } },
					{ id: '2', secretkey: 's3cret' },
				],
			},
		}),
	);
	expect(
		JSON.stringify(await call('webhookSubscriptions.list', {})),
	).not.toContain('s3cret');
});
it('stores a file, then attaches it, and keeps the API key away from storage', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({
				status: 0,
				data: {
					url: 'https://s3-us-west-1.amazonaws.com/bucket/',
					fields: {
						key: '',
						acl: 'private',
						'x-ignore-pattern': 'x',
						policy: 'p',
					},
				},
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 201 }))
		.mockResolvedValueOnce(
			Response.json(
				{ status: 0, data: { attachment: { id: '9' } } },
				{ status: 201 },
			),
		);
	await call('attachments.upload', {
		contact_id: 'c1',
		reference_type: 'note',
		reference_id: 'n1',
		file: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
	});
	const form = mock.mock.calls[1]![1]!.body as FormData;
	expect(mock.mock.calls[1]![1]!.headers).toBeUndefined();
	expect([
		form.get('acl'),
		form.get('policy'),
		form.get('x-ignore-pattern'),
		form.get('filename'),
	]).toEqual(['private', 'p', null, 'a.txt']);
	expect(String(form.get('key'))).toMatch(/^c1\/\d+\/[0-9a-f]{8}-a\.txt$/);
	expect(JSON.parse(String(mock.mock.calls[2]![1]!.body))).toEqual({
		reference_type: 'note',
		reference_id: 'n1',
		contact_id: 'c1',
		name: 'a.txt',
		key: form.get('key'),
		size: 5,
	});
	mock.mockResolvedValueOnce(
		Response.json({
			status: 0,
			data: { url: 'https://example.org/bucket/', fields: {} },
		}),
	);
	await expect(
		call('attachments.upload', {
			contact_id: 'c1',
			reference_type: 'note',
			reference_id: 'n1',
			file: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
		}),
	).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(4);
});
it.each([
	[
		'contacts.setPhoto',
		'contact_id',
		'PUT',
		'contacts/1/contact_photo',
		'contact',
	],
	['companies.setLogo', 'company_id', 'PATCH', 'companies/1/logo', 'company'],
])('sends the image of %s as base64', async (id, key, method, path, record) => {
	mock.mockResolvedValueOnce(
		Response.json({ status: 0, data: { [record]: { id: '1' } } }),
	);
	await call(id, {
		[key]: '1',
		file: { url: 'data:image/png;base64,aGVsbG8=', filename: 'a.png' },
	});
	const [url, init] = mock.mock.calls[0]!;
	expect([String(url), init!.method, init!.body]).toEqual([
		'https://app.onepagecrm.com/api/v3/' + path,
		method,
		'{"image":"aGVsbG8="}',
	]);
});
it('pages through pinned files and changes one field of a status', async () => {
	for (const [id, key] of [
		['contacts.listPinnedFiles', 'contact_id'],
		['companies.listPinnedFiles', 'company_id'],
	] as const) {
		mock
			.mockReset()
			.mockResolvedValueOnce(
				Response.json(wire.find((w) => w.id === id)!.response),
			);
		await call(id, { [key]: '1', page: 2, per_page: 50 });
		expect(new URL(String(mock.mock.calls[0]![0])).search).toBe(
			'?page=2&per_page=50',
		);
	}
	mock
		.mockReset()
		.mockResolvedValueOnce(
			Response.json(wire.find((w) => w.id === 'statuses.update')!.response),
		);
	await call('statuses.update', { status_id: '1', body: { text: 'Customer' } });
	expect(mock.mock.calls[0]![1]!.body).toBe('{"text":"Customer"}');
});
it('needs the user ID with a key, and not with a sign-in', async () => {
	await expect(
		onepagecrm({ key: 'k' }).keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow(/user_id/);
});
it('uses the address of the sign-in, and only on onepagecrm.com', async () => {
	const signedIn = (aud?: string) =>
		createCorsair({
			plugins: [
				{
					...onepagecrm({ permissions: { mode: 'open' } }),
					keyBuilder: async () => JSON.stringify({ token: 't', aud }),
				},
			],
		}).onepagecrm.api;
	const users = wire.find((w) => w.id === 'users.list')!.response;
	for (const [aud, host] of [
		[undefined, 'app'],
		['https://eu.onepagecrm.com', 'eu'],
		['https://eu.onepagecrm.com/', 'eu'],
	] as const) {
		mock.mockReset().mockResolvedValueOnce(Response.json(users));
		await signedIn(aud).users.list({});
		expect(String(mock.mock.calls[0]![0])).toBe(
			'https://' + host + '.onepagecrm.com/api/v3/users',
		);
	}
	mock.mockReset();
	for (const aud of [
		'http://eu.onepagecrm.com',
		'https://onepagecrm.com.example.org',
		'https://evilonepagecrm.com',
		'https://a@eu.onepagecrm.com',
		'https://eu.onepagecrm.com:8443',
		'eu',
	])
		await expect(signedIn(aud).users.list({})).rejects.toThrow(
			/not one of onepagecrm\.com/,
		);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(
		Response.json({
			status: 0,
			data: { url: 'https://example.org/', fields: {} },
		}),
	);
	await signedIn('https://eu.onepagecrm.com')
		.attachments.upload({
			contact_id: 'c1',
			reference_type: 'note',
			reference_id: 'n1',
			file: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
		})
		.catch(() => {});
	expect(String(mock.mock.calls[0]![0])).toMatch(
		/^https:\/\/eu\.onepagecrm\.com\/api\/v3\/attachments/,
	);
});
it('carries the saved address with the token', async () => {
	for (const authType of ['managed', 'oauth_2'] as const) {
		const keys = {
			get_aud: async () => 'https://eu.onepagecrm.com',
			get_access_token: async () => 'fresh',
			get_refresh_token: async () => null,
			get_expires_at: async () => null,
			get_integration_credentials: async () => ({
				client_id: 'c',
				client_secret: 's',
			}),
		};
		const ctx = {
			authType,
			tenantId: 'default',
			hasExplicitAccount: false,
			keys,
			hub: {
				apiUrl: 'https://hub.test',
				projectApiKey: 'fixture',
				signingSecret: 'fixture',
			},
		};
		expect(
			JSON.parse(
				await onepagecrm({ authType }).keyBuilder!(ctx as never, 'endpoint'),
			),
		).toEqual({ token: 'fresh', aud: 'https://eu.onepagecrm.com' });
	}
});
it('updates one field at a time', async () => {
	for (const [id, body] of [
		['predefinedActions.update', { position: 2 }],
		['predefinedActions.update', { days: 3 }],
		['contactFields.update', { name: 'Region' }],
		['companyFields.update', { name: 'Region' }],
		['dealFields.update', { name: 'Region' }],
		['leadSources.update', { text: 'Fair' }],
	] as const) {
		const c = wire.find((w) => w.id === id)!;
		mock.mockReset().mockResolvedValueOnce(Response.json(c.response));
		await call(id, { ...c.args, body });
		expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual(body);
		expect(String(mock.mock.calls[0]![0])).toMatch(/partial=true$/);
	}
});
it('gives each upload its own key, also in the same millisecond', async () => {
	jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000);
	const keys = [];
	for (const _ of [1, 2]) {
		mock
			.mockReset()
			.mockResolvedValueOnce(
				Response.json({
					status: 0,
					data: {
						url: 'https://s3-us-west-1.amazonaws.com/bucket/',
						fields: {},
					},
				}),
			)
			.mockResolvedValueOnce(new Response(null, { status: 201 }))
			.mockResolvedValueOnce(
				Response.json(
					{ status: 0, data: { attachment: { id: '9' } } },
					{ status: 201 },
				),
			);
		await call('attachments.upload', {
			contact_id: 'c1',
			reference_type: 'note',
			reference_id: 'n1',
			file: { url: 'data:text/plain;base64,aGVsbG8=', filename: 'a.txt' },
		});
		keys.push((mock.mock.calls[1]![1]!.body as FormData).get('key'));
	}
	jest.mocked(Date.now).mockRestore();
	expect(keys[0]).not.toBe(keys[1]);
});
it('pages through a filter, and reads an error inside a 200', async () => {
	const c = wire.find((w) => w.id === 'filters.run')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call('filters.run', { ...c.args, page: 3 });
	expect(new URL(String(mock.mock.calls[0]![0])).searchParams.get('page')).toBe(
		'3',
	);
	mock.mockResolvedValueOnce(
		Response.json({
			status: 400,
			message: 'private words',
			error_name: 'invalid_request',
		}),
	);
	await expect(
		call('contacts.update', wire.find((w) => w.id === 'contacts.update')!.args),
	).rejects.toMatchObject({ status: 400 });
});
it('takes a file link only over https', async () => {
	await expect(
		call('contacts.setPhoto', {
			contact_id: '1',
			file: 'http://example.com/a.png',
		}),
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
	const c = wire.find((w) => w.id === 'relationships.delete')!;
	for (const body of ['{"status":0,"message":"OK"}', '{}', 'true', ' ', '']) {
		mock.mockResolvedValueOnce(new Response(body));
		expect(await call(c.id, c.args)).toBeNull();
	}
	for (const body of ['<html></html>', '{"status":']) {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(call(c.id, c.args)).rejects.toThrow(/accepted the change/);
	}
});
