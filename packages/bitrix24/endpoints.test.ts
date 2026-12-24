import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { bitrix24EndpointSchemas } from './index';
import { bitrix24 } from './index';

// The independent request snapshots cover heterogeneous JSON bodies and replies.
type Case = {
	id: keyof typeof bitrix24EndpointSchemas;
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
const options = { key: 'https://office.bitrix24.com/rest/1/fixture/' };
const plugin = bitrix24({ ...options, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has its own signature. The table invokes them by group and verb.
const api = app.bitrix24.api as unknown as Record<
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
	expect(init?.redirect).toBe('manual');
	expect(init?.method).toBe(c.method);
	const h = new Headers(init?.headers);
	for (const [k, v] of Object.entries(c.headers)) expect(h.get(k)).toBe(v);
	expect(h.get('content-type')).toBe(c.headers['Content-Type'] ?? null);
	expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(c.body);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});
it('covers every published operation', () =>
	expect([...wire.map((c) => c.id), 'files.download'].sort()).toEqual(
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
	const broken = bitrix24({ ...options, key: 'bad\nkey' });
	await expect(
		broken.keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
const tasks = wire.find((c) => c.id === 'tasks.create')!.args;
it.each([
	'https://example.org/rest/1/fixture/',
	'https://name.bitrix24.com.evil.org/rest/1/fixture/',
	'http://main.bitrix24.com/rest/1/fixture/',
	'https://a@main.bitrix24.com/rest/1/fixture/',
	'https://main.bitrix24.com/stream/',
])('rejects an invalid webhook address', async (key) => {
	await expect(
		bitrix24({ key }).keyBuilder!(
			{ tenantId: 'default', hasExplicitAccount: false } as never,
			'endpoint',
		),
	).rejects.toThrow();
});
it('uses the saved webhook and discards copied parameters', async () => {
	const saved = await plugin.keyBuilder!(
		{
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: {
				get_api_key: async () =>
					'https://office.bitrix24.de/rest/api/9/stored/profile.json?x=1#y',
			},
		} as never,
		'endpoint',
	);
	expect(JSON.parse(saved)).toEqual({
		origin: 'https://office.bitrix24.de',
		path: '9/stored/',
	});
});
it('redacts Drive download credentials', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			result: { ID: '3', NAME: 'Project', DOWNLOAD_URL: 'private' },
		}),
	);
	expect(await call('files.get', { id: 3 })).toEqual({
		result: { ID: '3', NAME: 'Project' },
	});
});
it('downloads a Drive file without sending credentials to the link', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({
				result: {
					ID: '3',
					NAME: 'offer.txt',
					DOWNLOAD_URL:
						'https://office.bitrix24.com/rest/download.json?token=x',
				},
			}),
		)
		.mockResolvedValueOnce(
			new Response('hello', { headers: { 'Content-Type': 'text/plain' } }),
		);
	expect(await call('files.download', { id: 3 })).toMatchObject({
		text: 'hello',
		filename: 'offer.txt',
		contentType: 'text/plain',
	});
	expect(JSON.stringify(mock.mock.calls[1]![1]?.headers)).not.toContain(
		'fixture',
	);
	mock.mockResolvedValueOnce(
		Response.json({
			result: {
				ID: '3',
				NAME: 'offer.txt',
				DOWNLOAD_URL: 'https://example.org/x',
			},
		}),
	);
	await expect(call('files.download', { id: 3 })).rejects.toThrow(
		/No download link/,
	);
	expect(mock).toHaveBeenCalledTimes(3);
});
it('opens nothing and invites nobody from a plain write', async () => {
	for (const [id, args] of [
		[
			'folders.create',
			{
				id: 1,
				data: { NAME: 'x' },
				rights: [{ TASK_ID: 71, ACCESS_CODE: 'U1271' }],
			},
		],
		['folders.createInStorage', { id: 1, data: { NAME: 'x' }, rights: [] }],
		['items.update', { entity: 'deal', id: 1, fields: { opened: true } }],
		[
			'items.create',
			{ entity: 'deal', fields: { title: 'x', observersId: [8] } },
		],
		['items.copy', { entity: 'deal', id: 1, fields: { opened: true } }],
		[
			'items.addFieldValue',
			{ entity: 'deal', id: 1, fieldName: 'observersId', value: 8 },
		],
		[
			'todos.create',
			{
				entity: 'deal',
				fields: {
					ownerId: 1,
					deadlineTime: '2026-05-04T15:00:00Z',
					calendar: { sectionId: 1, attendeesId: [2] },
				},
			},
		],
		[
			'todos.update',
			{ entity: 'deal', id: 1, fields: { calendar: { attendeesId: [2] } } },
		],
		[
			'smartProcesses.create',
			{ fields: { title: 'x', isSetOpenPermissions: true } },
		],
	] as const)
		await expect(call(id, args)).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
	for (const id of [
		'taskTemplates.copy',
		'calendarResources.update',
		'items.share',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	mock.mockResolvedValueOnce(
		Response.json(wire.find((c) => c.id === 'items.share')!.response),
	);
	await call('items.share', {
		entity: 'deal',
		id: 15,
		fields: { opened: true },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual({
		id: 15,
		fields: { opened: true },
	});
});
it('keeps the pipelines of a new process closed', async () => {
	mock.mockResolvedValueOnce(
		Response.json(wire.find((c) => c.id === 'smartProcesses.create')!.response),
	);
	await call('smartProcesses.create', {
		fields: { title: 'Private CRM', isCategoriesEnabled: true },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toEqual({
		fields: {
			title: 'Private CRM',
			isCategoriesEnabled: true,
			isSetOpenPermissions: false,
		},
	});
});
it('takes a file link only over https', async () => {
	await expect(
		call('files.upload', { id: 1, file: 'http://example.com/a.txt' }),
	).rejects.toThrow(/https/);
	expect(mock).not.toHaveBeenCalled();
});
it('says the address changed and does not send the credential on', async () => {
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 301,
			headers: { Location: 'https://crm.example.com/rest/' },
		}),
	);
	const e = await call('tasks.create', tasks).catch((x: Error) => x);
	expect(String(e)).toMatch(/address of this Bitrix24 account has changed/);
	expect(String(e)).not.toContain('crm.example.com');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('does not claim that nothing ran when a query was stopped halfway', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					code: 'BITRIX_REST_V3_EXCEPTION_LIMITER_QUERYTIMELIMITEXCEPTION',
					message: 'x',
				},
			},
			{ status: 503, headers: { 'Retry-After': '61' } },
		),
	);
	const e = await call('tasks.create', tasks).catch((x: Error) => x);
	expect(e).toMatchObject({ status: 429 });
	expect(String(e)).toMatch(/Check the outcome/);
	expect(String(e)).not.toMatch(/nothing ran/i);
});
it('follows a download redirect only to a public https address', async () => {
	for (const to of [
		'http://office.bitrix24.com/x',
		'https://127.0.0.1/x',
		'https://[::1]/x',
	]) {
		mock
			.mockReset()
			.mockResolvedValueOnce(
				Response.json({
					result: {
						ID: '3',
						NAME: 'offer.txt',
						DOWNLOAD_URL:
							'https://office.bitrix24.com/rest/download.json?token=x',
					},
				}),
			)
			.mockResolvedValueOnce(
				new Response(null, { status: 302, headers: { Location: to } }),
			);
		await expect(call('files.download', { id: 3 })).rejects.toThrow(
			/files.download/,
		);
		expect(mock).toHaveBeenCalledTimes(2);
		expect(mock.mock.calls[1]![1]!.redirect).toBe('manual');
	}
});
it('returns a file over 700 KB whole', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({
				result: {
					ID: '3',
					NAME: 'a.bin',
					DOWNLOAD_URL:
						'https://office.bitrix24.com/rest/download.json?token=x',
				},
			}),
		)
		.mockResolvedValueOnce(
			new Response(new Uint8Array(900_000), {
				headers: { 'Content-Type': 'application/octet-stream' },
			}),
		);
	const file = (await call('files.download', { id: 3 })) as {
		byteLength: number;
		contentOmitted?: string;
	};
	expect(file.byteLength).toBe(900_000);
	expect(file.contentOmitted).toBeUndefined();
});
it('creates an event from timestamps in the calendar Bitrix24 picks', async () => {
	const event = { type: 'user', ownerId: 1, name: 'Site visit' };
	for (const id of ['events.create', 'events.createWithAttendees']) {
		mock.mockReset().mockResolvedValueOnce(Response.json({ result: 7 }));
		await call(id, {
			...event,
			from_ts: 1770000000,
			to_ts: 1770003600,
			auto_detect_section: 'Y',
		});
		expect(JSON.parse(String(mock.mock.calls[0]![1]!.body))).toMatchObject({
			from_ts: 1770000000,
			to_ts: 1770003600,
		});
		for (const bad of [
			{ from_ts: 1 },
			{ to: '2026-05-04' },
			{ from: '2026-05-04', to: '2026-05-05', auto_detect_section: 'N' },
		])
			await expect(call(id, { ...event, ...bad })).rejects.toThrow(/Invalid/);
		expect(mock).toHaveBeenCalledTimes(1);
	}
});
it('says an event is gone with null', async () => {
	mock.mockResolvedValueOnce(Response.json({ result: null }));
	expect(await call('events.get', { id: 3 })).toEqual({ result: null });
});
it.each([
	[401, 'ACCESS_DENIED', 403, /Vibe\+ plan/],
	[503, 'QUERY_LIMIT_EXCEEDED', 429, /nothing ran/],
	[429, 'OPERATION_TIME_LIMIT', 429, /5 minutes/],
	[401, 'expired_token', 401, /Connect Bitrix24 again/],
	[200, '', 400, /refused/],
])('explains %s %s', async (status, error, mapped, text) => {
	mock.mockResolvedValueOnce(
		Response.json({ error, error_description: 'private' }, { status }),
	);
	const e = await call('tasks.create', tasks).catch((x: Error) => x);
	expect(e).toMatchObject({ status: mapped });
	expect(String(e)).toMatch(text);
	expect(String(e)).not.toContain('private');
});
it('keeps invitations out of the plain event call', async () => {
	const event = wire.find((c) => c.id === 'events.create')!.args;
	await expect(
		call('events.create', { ...event, attendees: [2] }),
	).rejects.toThrow(/Invalid/);
	expect(mock).not.toHaveBeenCalled();
});
it('surfaces error codes without the provider description', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ error: { code: 'ACCESS_DENIED', message: 'private' } }),
	);
	await expect(call('users.profile', {})).rejects.toThrow(/ACCESS_DENIED/);
});

it.each([
	[
		'events.update',
		{
			result: {
				originalDate: '12/24/2024 05:59:00 pm',
				originalDavXmlId:
					'20241205T124346Z-e3ccab8aebc16d0c5cccecb63fef2bc3@b24evo.lan',
				instanceTz: 'Europe/Riga',
				recEventId: 1261,
				id: 1260,
			},
		},
	],
	['dialogs.read', { result: false }],
	['notifications.sendPersonal', { result: false }],
	['notifications.sendSystem', { result: false }],
	[
		'chatProfiles.list',
		{
			result: [
				{
					id: 4,
					active: true,
					name: 'Emily Smith',
					first_name: 'Emily',
					last_name: 'Smith',
					work_position: 'Analyst',
					color: '#df532d',
					avatar: 'https://example.bitrix24.com/upload/main/avatar4.png',
					avatar_hr: 'https://example.bitrix24.com/upload/main/avatar4_hr.png',
					gender: 'F',
					birthday: '',
					extranet: false,
					network: false,
					bot: false,
					connector: false,
					external_auth_id: 'default',
					internal_account: true,
					intranet_user: true,
					status: 'online',
					idle: false,
					last_activity_date: '2026-03-02T09:30:00+01:00',
					mobile_last_date: false,
					desktop_last_date: false,
					absent: false,
					departments: [7, 5],
					phones: {
						work_phone: '+12123456789',
						personal_mobile: '+12123456789',
						inner_phone: '22',
					},
					website: 'example.com',
					email: 'emily.smith@example.com',
					bot_data: null,
					type: 'user',
				},
				{
					id: 5,
					active: true,
					name: 'John Johnson',
					first_name: 'John',
					last_name: 'Johnson',
					work_position: 'Manager',
					color: '#048bd0',
					avatar: 'https://example.bitrix24.com/upload/main/avatar.png',
					avatar_hr: 'https://example.bitrix24.com/upload/main/avatar_hr.png',
					gender: 'M',
					birthday: '',
					extranet: false,
					network: false,
					bot: false,
					connector: false,
					external_auth_id: 'default',
					internal_account: true,
					intranet_user: true,
					status: 'online',
					idle: false,
					last_activity_date: '2026-03-02T09:30:00+01:00',
					mobile_last_date: false,
					desktop_last_date: false,
					absent: false,
					departments: [10],
					phones: {
						work_phone: '+12123456788',
						personal_mobile: '+12123456788',
						inner_phone: '21',
					},
					website: 'example.com',
					email: 'user@example.com',
					bot_data: null,
					type: 'user',
				},
			],
		},
	],
] as const)('accepts the other documented reply of %s', async (id, reply) => {
	const c = wire.find((w) => w.id === id)!;
	mock.mockResolvedValueOnce(Response.json(reply));
	expect(await call(id, c.args)).toEqual(reply);
});
