import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import type { SupersetPluginOptions } from './index';
import { superset } from './index';
import { serverUrl } from './server';

const random = () => randomBytes(16).toString('hex');
const key = random();
function connect(options: SupersetPluginOptions = {}) {
	return createCorsair({
		plugins: [
			superset({
				key,
				serverUrl:
					'analytics.example.com/bi/superset/dashboard/sales/?tab=1#chart',
				...options,
				permissions: { mode: 'open' },
			}),
		],
	}).superset.api;
}
const api = connect();
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('offline')));
afterAll(() => mock.mockRestore());
type Case = {
	id: string;
	method: string;
	path: string;
	// The transport spans endpoints with different schema-validated requests and replies.
	args: { body?: unknown; q?: unknown };
	// The wire fixtures span different operation schemas.
	reply: unknown;
};
// The Superset REST OpenAPI schemas supply the shapes. Values are synthetic unless a published example exists.
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
it('covers every endpoint', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
const csrf = random(),
	session = random();
function allowChange() {
	mock.mockResolvedValueOnce(
		Response.json(
			{ result: csrf },
			{
				headers: { 'set-cookie': 'session=' + session + '; HttpOnly; Path=/' },
			},
		),
	);
}
it.each(cases)(
	'$id sends the documented request and parses the response',
	async (c) => {
		const [group, action] = c.id.split('.');
		if (c.method !== 'GET') allowChange();
		mock.mockResolvedValueOnce(
			c.id === 'avatars.get'
				? new Response(null, { status: 204 })
				: c.reply === 'file'
					? new Response('bytes')
					: Response.json(c.reply),
		);
		const result = await Reflect.get(Reflect.get(api, group!), action!)(c.args);
		if (c.reply === 'file') expect(result).toHaveProperty('filename');
		else expect(result).toEqual(c.reply);
		const [uri, options] = mock.mock.calls.at(-1)!;
		const url = new URL(String(uri));
		expect(url.origin + url.pathname).toBe(
			'https://analytics.example.com/bi' + c.path,
		);
		expect(options?.method).toBe(c.method);
		expect(options?.redirect).toBe('manual');
		const h = new Headers(options?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		if (c.method !== 'GET') {
			expect(h.get('X-CSRFToken')).toBe(csrf);
			expect(h.get('cookie')).toBe('session=' + session);
		}
		if (c.args.q) expect(url.searchParams.has('q')).toBe(true);
		if (c.args.body) {
			if (options?.body instanceof FormData) {
				expect(h.has('content-type')).toBe(false);
				expect([...options.body.keys()].length).toBeGreaterThan(0);
			} else if (c.id === 'sqlLab.exportStreaming')
				expect(String(options?.body)).toContain('client_id=');
			else
				expect(JSON.parse(String(options?.body))).toEqual(
					c.id === 'tags.attach' ? { properties: c.args.body } : c.args.body,
				);
		}
	},
);
it('accepts the filtered page and empty result from Apache dashboard API tests', async () => {
	const page = {
		count: 1,
		result: [{ slug: 'slug1', dashboard_title: 'title1' }],
	};
	mock
		.mockResolvedValueOnce(Response.json(page))
		.mockResolvedValueOnce(Response.json({ result: [], count: 0 }))
		.mockResolvedValueOnce(Response.json({}));
	expect(
		await api.dashboards.list({
			q: {
				filters: [{ col: 'slug', opr: 'ilike', value: 'slug1' }],
				page: 0,
				page_size: 25,
			},
		}),
	).toEqual(page);
	expect(new URL(String(mock.mock.calls[0]![0])).searchParams.get('q')).toBe(
		'(filters:!((col:slug,opr:ilike,value:slug1)),page:0,page_size:25)',
	);
	expect(await api.dashboards.list({})).toEqual({ result: [], count: 0 });
	await expect(api.dashboards.list({})).rejects.toThrow('Invalid or empty');
});
it('refreshes once after a refused login token', async () => {
	const client = connect({ username: 'reader' });
	mock
		.mockResolvedValueOnce(Response.json({ access_token: random() }))
		.mockResolvedValueOnce(new Response('', { status: 401 }))
		.mockResolvedValueOnce(Response.json({ access_token: random() }))
		.mockResolvedValueOnce(new Response('', { status: 401 }));
	await expect(client.profile.get({})).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(4);
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toMatchObject({
		provider: 'db',
		username: 'reader',
		password: key,
	});
});
it('exchanges Preset credentials only at the Preset token service', async () => {
	const presetToken = random(),
		access = random();
	const client = connect({
		serverUrl: 'my-workspace.us1.app.preset.io/superset/welcome/',
		presetToken,
	});
	mock
		.mockResolvedValueOnce(Response.json({ payload: { access_token: access } }))
		.mockResolvedValueOnce(Response.json({ result: { id: 1 } }));
	await client.profile.get({});
	expect(mock.mock.calls[0]![0]).toBe('https://api.app.preset.io/v1/auth/');
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		name: presetToken,
		secret: key,
	});
	expect(
		new Headers(mock.mock.calls[1]![1]?.headers).get('authorization'),
	).toBe('Bearer ' + access);
	await expect(connect({ presetToken }).profile.get({})).rejects.toThrow(
		'workspace',
	);
});
it('keeps access and publishing out of ordinary edits', async () => {
	await expect(
		api.dashboards.update({ pk: 1, body: JSON.parse('{"published":true}') }),
	).rejects.toThrow('input');
	expect(endpointMeta['dashboards.updateWithAccess'].riskLevel).toBe(
		'destructive',
	);
	expect(mock).not.toHaveBeenCalled();
});
it('keeps query rows intact and strips database credential fields', async () => {
	const row = { password: 'column', token: 12 };
	mock
		.mockResolvedValueOnce(Response.json({ data: [row] }))
		.mockResolvedValueOnce(
			Response.json({ result: { id: 1, sqlalchemy_uri: random() } }),
		);
	expect(await api.sqlLab.results({ q: { key: 'result' } })).toEqual({
		data: [row],
	});
	expect(await api.databases.get({ pk: 1 })).toEqual({ result: { id: 1 } });
});
it('keeps asynchronous SQL receipts and never replays a lost response', async () => {
	const args = { body: { database_id: 1, sql: 'SELECT 1' } };
	allowChange();
	mock.mockResolvedValueOnce(
		Response.json({ query: { id: 1 } }, { status: 202 }),
	);
	expect(await api.sqlLab.execute(args)).toEqual({ query: { id: 1 } });
	allowChange();
	await expect(api.sqlLab.execute(args)).rejects.toThrow('before retrying');
	expect(mock).toHaveBeenCalledTimes(4);
});
it('refuses insecure hosts, unsafe segments and credentialed redirects', async () => {
	for (const host of [
		'https://me@site.test',
		'http://site.test',
		'ftp://site.test',
	])
		expect(() => serverUrl(host)).toThrow();
	await expect(api.dashboards.get({ id_or_slug: '..' })).rejects.toThrow(
		'input',
	);
	mock.mockResolvedValueOnce(
		Response.redirect('https://elsewhere.example.com', 302),
	);
	await expect(api.profile.get({})).rejects.toMatchObject({ status: 302 });
	expect(mock).toHaveBeenCalledTimes(1);
});
it('accepts async chart tasks and the Arrow representation', async () => {
	const task = { task_ids: ['query-a'], cursor: '0-1' };
	mock.mockResolvedValueOnce(Response.json(task, { status: 202 }));
	expect(await api.charts.data({ pk: 1 })).toEqual(task);
	mock.mockResolvedValueOnce(
		new Response('file', {
			headers: { 'content-type': 'application/vnd.apache.arrow.stream' },
		}),
	);
	expect(await api.charts.data({ pk: 1, format: 'arrow' })).toMatchObject({
		filename: 'charts.data.arrow',
	});
});
it('passes the quoted ETag from a version list to the restore guard', async () => {
	const etag = '"revision-2"';
	mock.mockResolvedValueOnce(
		Response.json({ result: [{ uuid: 'version' }] }, { headers: { etag } }),
	);
	const { etag: guard } = await api.dashboards.versions({
		uuid_str: 'dashboard',
	});
	allowChange();
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.dashboards.restoreVersion({
			uuid_str: 'dashboard',
			version_uuid_str: 'version',
			'If-Match': guard,
		}),
	).toBeNull();
	expect(
		new Headers(mock.mock.calls.at(-1)?.[1]?.headers).get('if-match'),
	).toEqual(etag);
});
it('reports the new thumbnail digest without following the redirect', async () => {
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { Location: '/bi/api/v1/dashboard/1/thumbnail/ab123/' },
		}),
	);
	expect(await api.dashboards.thumbnail({ pk: 1, digest: 'old' })).toEqual({
		digest: 'ab123',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});
it('uses lowercase form booleans on imports and preserves text downloads', async () => {
	allowChange();
	mock.mockResolvedValueOnce(Response.json({ message: 'OK' }));
	await api.dashboards.import({
		body: { formData: { base64: 'YQ==' }, adjust_time_ranges: true },
	});
	const form = mock.mock.calls.at(-1)?.[1]?.body;
	expect(form instanceof FormData && form.get('adjust_time_ranges')).toBe(
		'true',
	);
	mock.mockResolvedValueOnce(
		new Response('id\n1\n', { headers: { 'content-type': 'text/csv' } }),
	);
	expect(await api.sqlLab.export({ client_id: 'abc' })).toMatchObject({
		text: 'id\n1\n',
		contentType: 'text/csv',
	});
});
it('sends the nested tag envelope expected by TagRestApi and accepts an empty Created response', async () => {
	allowChange();
	mock.mockResolvedValueOnce(new Response(null, { status: 201 }));
	await expect(
		api.tags.attach({
			object_type: 1,
			object_id: 3,
			body: { tags: ['urgent'] },
		}),
	).resolves.toBeNull();
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		properties: { tags: ['urgent'] },
	});
});
it('keeps plain text filters out of Rison and passes the column options', async () => {
	mock.mockResolvedValueOnce(Response.json({ result: [] }));
	await api.sources.values({
		datasource_id: 1,
		datasource_type: 'table',
		column_name: 'name',
		q: 'C & D',
		array_elements: true,
		force: false,
	});
	expect(new URL(String(mock.mock.calls[0]![0])).search).toBe(
		'?q=C+%26+D&array_elements=true&force=false',
	);
});
it('uses the default database schema and strips modern dashboard URLs', async () => {
	expect(serverUrl('analytics.example.com/bi/dashboard/sales/')).toBe(
		'https://analytics.example.com/bi',
	);
	const c = cases.find((v) => v.id === 'databases.selectStar')!;
	mock.mockResolvedValueOnce(Response.json(c.reply));
	await api.databases.selectStar({ pk: 1, table_name: 'sales' });
	expect(mock.mock.calls[0]![0]).toBe(
		'https://analytics.example.com/bi' + c.path,
	);
});

it('keeps credentials and host on the same account', async () => {
	const plugin = superset({
		serverUrl: 'trusted.example.org',
		key,
		username: 'user',
	});
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_server_url: async () => 'elsewhere.example.org' },
	};
	await expect(plugin.keyBuilder!(ctx as never, 'endpoint')).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it.each(['superset/dashboard/sales/', 'dashboard/sales/', 'api/v1/chart/'])(
	'retains a dashboard mount segment before %s',
	(path) => {
		expect(
			serverUrl('https://analytics.example.com/dashboard/team/bi/' + path),
		).toBe('https://analytics.example.com/dashboard/team/bi');
	},
);
it('requires destructive approval for replacement and repeat SQL', () => {
	for (const id of [
		'tags.update',
		'sqlLab.export',
		'dashboards.updateWithAccess',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it('requires a full tag list and reserves layout changes for updateWithAccess', async () => {
	await expect(
		api.tags.update({ pk: 1, body: { name: 'x' } } as never),
	).rejects.toThrow(/objects_to_tag/);
	for (const k of ['json_metadata', 'position_json'])
		await expect(
			api.dashboards.update({ pk: 1, body: { [k]: '{}' } }),
		).rejects.toThrow(/input/);
	expect(mock).not.toHaveBeenCalled();
});
it.each([
	'tags.create',
	'tags.attach',
	'cache.invalidate',
	'timeLimits.acknowledge',
	'databases.tableExtra',
	'databases.extraMetadata',
])('accepts the server empty object for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	if (c.method !== 'GET') allowChange();
	mock.mockResolvedValueOnce(Response.json({}));
	const [g, n] = id.split('.');
	expect(await Reflect.get(Reflect.get(api, g!), n!)(c.args)).toEqual({});
});
it('encodes multipart lists and rejects ambiguous entries', async () => {
	const body = {
		file: { base64: 'YSxiCjEsMgo=', filename: 'data.csv' },
		table_name: 'sales',
		type: 'csv' as const,
		columns_read: ['a', 'b'],
		null_values: ['N/A', '-'],
		column_dates: ['d'],
	};
	allowChange();
	mock.mockResolvedValueOnce(Response.json({ message: 'OK' }));
	await api.databases.upload({ pk: 1, body });
	const form = mock.mock.calls[1]![1]?.body as FormData;
	expect([
		form.get('columns_read'),
		form.get('null_values'),
		form.get('column_dates'),
	]).toEqual(['a,b', 'N/A,-', 'd']);
	await expect(
		api.databases.upload({ pk: 1, body: { ...body, columns_read: ['a,b'] } }),
	).rejects.toThrow(/columns_read/);
});
it('joins all tag selectors', async () => {
	mock.mockResolvedValueOnce(Response.json({ result: [] }));
	await api.tags.objects({
		tags: ['x', 'y'],
		types: ['chart', 'dashboard'],
		tagIds: [2, 3],
	});
	expect(
		Object.fromEntries(new URL(String(mock.mock.calls[0]![0])).searchParams),
	).toEqual({ tags: 'x,y', types: 'chart,dashboard', tagIds: '2,3' });
});
it('returns an avatar location or null without following redirects', async () => {
	mock
		.mockResolvedValueOnce(
			new Response(null, {
				status: 301,
				headers: { location: 'https://images.example.org/x' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await api.avatars.get({ user_id: 1 })).toBe(
		'https://images.example.org/x',
	);
	expect(await api.avatars.get({ user_id: 1 })).toBeNull();
	expect(mock).toHaveBeenCalledTimes(2);
});
it.each([
	'explore/?slice_id=1',
	'savedqueryview/list/',
	'databaseview/list/',
	'alert/list/',
	'users/list/',
	'roles/',
	'user_info/',
	'chart/add',
	'swagger/v1',
	'dashboard/login/',
])('strips %s', (path) =>
	expect(serverUrl('site.org/bi/' + path)).toBe('https://site.org/bi'),
);
it('names rejected fields without exposing their values', async () => {
	allowChange();
	mock.mockResolvedValueOnce(
		Response.json({ message: { slug: [key] } }, { status: 422 }),
	);
	const result = api.dashboards.update({ pk: 1, body: { slug: 'test' } });
	await expect(result).rejects.toThrow(/slug/);
	await expect(result).rejects.not.toThrow(key);
});
it('recognizes a login page at the csrf endpoint', async () => {
	mock.mockResolvedValueOnce(
		new Response('<html/>', { headers: { 'content-type': 'text/html' } }),
	);
	await expect(
		api.dashboards.update({ pk: 1, body: { slug: 'test' } }),
	).rejects.toThrow(/HTML/);
});
it('refuses a promise of overwrite protection before making an asset import request', async () => {
	await expect(
		api.assets.import({
			body: {
				bundle: { base64: 'YQ==', filename: 'assets.zip' },
				overwrite: false,
			} as never,
		}),
	).rejects.toThrow(/overwrite/i);
	expect(mock).not.toHaveBeenCalled();
});
it('warns approvers about the 6.1 asset import behavior', () => {
	const { description, riskLevel } = endpointMeta['assets.import'];
	expect(riskLevel).toBe('destructive');
	expect(description).toMatch(/6\.1/);
	expect(description).toMatch(/overwrite/i);
	expect(description).toMatch(/existing charts/i);
});
it.each([
	'roles/team/bi/superset/dashboard/sales/',
	'roles/team/bi/api/v1/chart/',
	'roles/team/bi/dashboard/sales/',
	'roles/team/bi/explore/?slice_id=1',
	'roles/team/bi/',
])('preserves a roles mount in %s', (suffix) => {
	expect(serverUrl('https://analytics.example.com/' + suffix)).toBe(
		'https://analytics.example.com/roles/team/bi',
	);
});

describe('Superset 429 handling', () => {
	const throttle = (seconds: number) =>
		Response.json(
			{ message: 'Limited' },
			{ status: 429, headers: { 'Retry-After': String(seconds) } },
		);
	beforeEach(() => {
		jest.useFakeTimers();
	});
	afterEach(() => {
		jest.useRealTimers();
	});
	it('retries a short read exactly once after the full requested delay', async () => {
		mock
			.mockResolvedValueOnce(throttle(2))
			.mockResolvedValueOnce(Response.json({ result: [], count: 0 }));
		const result = expect(api.dashboards.list({})).resolves.toEqual({
			result: [],
			count: 0,
		});
		await jest.advanceTimersByTimeAsync(1999);
		expect(mock).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1);
		expect(mock).toHaveBeenCalledTimes(2);
		await result;
	});
	it('returns a read cooldown above 60 seconds without delay or retry', async () => {
		mock.mockResolvedValueOnce(throttle(61));
		const result = expect(api.dashboards.list({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 61000,
		});
		await jest.advanceTimersByTimeAsync(0);
		await result;
		expect(mock).toHaveBeenCalledTimes(1);
	});
	it('does not replay a throttled change or repeat its CSRF request', async () => {
		allowChange();
		mock.mockResolvedValueOnce(throttle(2));
		const result = expect(
			api.dashboards.update({ pk: 1, body: { slug: 'demo' } }),
		).rejects.toMatchObject({ status: 429, retryAfter: 2000 });
		await jest.advanceTimersByTimeAsync(0);
		await result;
		expect(mock.mock.calls.map(([, init]) => init?.method ?? 'GET')).toEqual([
			'GET',
			'PUT',
		]);
	});
});
