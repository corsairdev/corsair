import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { airflow } from './index';

type Id = keyof typeof endpointMeta;
// Fixtures span multiple operations and include malformed input. Each operation validates its own values.
type Case = {
	accept: string;
	contentType: string | null;
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	reply: string;
	encoding: string;
	query: Record<string, string>;
	form: boolean;
	location: string | null;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const settings = { baseUrl: 'https://airflow.example/api/v2' };
const plugin = airflow({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).airflow.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());

function reply(c: Case) {
	return new Response(
		['empty', 'created'].includes(c.reply) || c.location
			? null
			: ['text', 'textFile'].includes(c.reply)
				? String(c.response)
				: c.reply === 'binary'
					? 'file'
					: JSON.stringify(c.response),
		{ status: c.status, headers: c.location ? { Location: c.location } : {} },
	);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)('$id checks wire format, risk and response', async (c) => {
	mock.mockResolvedValueOnce(reply(c));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://airflow.example' + c.path);
	expect([...new Set(url.searchParams.keys())].sort()).toEqual(
		Object.keys(c.query).sort(),
	);
	for (const [k, v] of Object.entries(c.query))
		expect(url.searchParams.getAll(k)).toEqual(Array.isArray(v) ? v : [v]);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(new Headers(init?.headers).get('Accept')).toBe(c.accept);
	expect(new Headers(init?.headers).get('Content-Type')).toBe(c.contentType);
	expect(
		init?.body
			? ['xml', 'text'].includes(c.encoding)
				? init.body
				: c.form
					? Object.fromEntries(new URLSearchParams(String(init.body)))
					: JSON.parse(String(init.body))
			: undefined,
	).toEqual(
		c.form
			? Object.fromEntries(
					Object.entries(c.args.body as object).map(([k, v]) => [k, String(v)]),
				)
			: c.args.body,
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	if (c.reply === 'binary')
		expect(result).toMatchObject({ byteLength: 4, contentBase64: 'ZmlsZQ==' });
	if (['textFile', 'logs'].includes(c.reply))
		expect(result).toHaveProperty('byteLength');

	mock.mockResolvedValueOnce(
		new Response(
			['textFile', 'binary'].includes(c.reply)
				? null
				: ['logs', 'text'].includes(c.reply)
					? null
					: 'broken',
		),
	);
	if (['binary', 'textFile'].includes(c.reply))
		expect(await call(c.id, c.args)).toMatchObject({ byteLength: 0 });
	else await expect(call(c.id, c.args)).rejects.toThrow();
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_base_url: async () => null,
	};
	expect(JSON.parse(await resolve(scope, keys))).toEqual({
		...settings,
		key: saved,
		scope: 'default',
	});
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i and hides the error body',
	async (status) => {
		const c = cases.find((c) => c.risk === 'destructive') ?? cases[0]!;

		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const err = await call(c.id, c.args).catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(err)).not.toContain(key);
		expect(
			mock.mock.calls.filter(([target]) => String(target).includes(c.path)),
		).toHaveLength(1);
	},
);

it.each(['http://outside.example', 'https://name@host'])(
	'refuses %s before transport',
	async (baseUrl) => {
		const account = createCorsair({
			plugins: [airflow({ key, ...settings, baseUrl })],
		}).airflow;
		await expect(
			account.api.dags.list({ limit: 1, offset: 0 }),
		).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
	},
);

const published: { id: Id; value: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
it.each(published)(
	'$id parses the published example',
	async ({ id, value }) => {
		expect(endpointSchemas[id].output.safeParse(value).success).toBe(true);
		const c = cases.find((x) => x.id === id)!;

		mock.mockResolvedValueOnce(reply({ ...c, response: value }));
		expect(await call(id, c.args)).toBeDefined();
	},
);

it('reads through a temporary stored account and fills missing default fields independently', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'airflow');
		const account = createCorsair({
			plugins: [airflow({ key: randomBytes(12).toString('hex'), ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).airflow;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.dags.list({ limit: 1, offset: 0 })).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + key);
	} finally {
		cleanup();
	}
});

it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of ['', '/api/v2', '/home', '/dags', '/auth/login']) {
		const base = 'https://example.org/tools';
		const account = createCorsair({
			plugins: [
				airflow({
					...settings,
					key,
					baseUrl: base + suffix + '?tab=1#/details',
				}),
			],
		}).airflow;

		mock.mockResolvedValueOnce(reply(c));
		await account.api.dags.list({ limit: 1, offset: 0 });
		const url = new URL(String(mock.mock.calls.at(-1)![0]));
		expect(url.origin + url.pathname).toBe(base + c.path);
		expect(url.searchParams.has('tab')).toBe(false);
		expect(url.hash).toBe('');
	}
});
it('accepts a documented empty response on a different 2xx status', async () => {
	const c = cases.find((x) => x.reply === 'empty')!;

	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('shares password exchanges, retries once after a 401 and then fails closed', async () => {
	const client = createCorsair({
		plugins: [airflow({ key, ...settings, username: 'scheduler' })],
	}).airflow;
	const c = cases[0]!;
	const issue = () =>
		Response.json({ access_token: randomBytes(30).toString('hex') });
	mock
		.mockResolvedValueOnce(issue())
		.mockResolvedValueOnce(reply(c))
		.mockResolvedValueOnce(reply(c));
	await Promise.all([client.api.dags.list({}), client.api.dags.list({})]);
	expect(mock.mock.calls).toHaveLength(3);
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://airflow.example/auth/token',
	);
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		username: 'scheduler',
		password: key,
	});
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(issue())
		.mockResolvedValueOnce(reply(c));
	await client.api.dags.list({});
	mock
		.mockResolvedValueOnce(new Response(null, { status: 401 }))
		.mockResolvedValueOnce(issue())
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	await expect(client.api.dags.list({})).rejects.toMatchObject({ status: 401 });
	expect(mock.mock.calls).toHaveLength(9);
});
it('appends repeated filters and sends DAG configuration', async () => {
	mock.mockResolvedValueOnce(reply(cases[0]!));
	await api.dags.list({ tags: ['one', 'two'] });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('tags'),
	).toEqual(['one', 'two']);
	mock.mockResolvedValueOnce(
		Response.json({
			dag_id: 'daily',
			dag_run_id: 'manual__daily',
			conf: { week: 2 },
		}),
	);
	expect(
		await api.runs.trigger({
			dag_id: 'daily',
			body: { logical_date: null, conf: { week: 2 } },
		}),
	).toMatchObject({ conf: { week: 2 } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toMatchObject({
		conf: { week: 2 },
	});
});

it('reports oversized files without reading the stream', async () => {
	const c = cases.find((v) =>
		['logs', 'binary', 'textFile'].includes(v.reply),
	)!;
	mock.mockResolvedValueOnce(
		new Response('file', {
			headers: { 'Content-Length': String(300 * 1024 * 1024) },
		}),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/i);
});

it('returns partial bulk successes with failure identifiers', async () => {
	const c = cases.find((x) => x.id === 'dags.bulk')!;
	mock.mockResolvedValueOnce(reply(c));
	expect(await call(c.id, c.args)).toMatchObject({
		delete: {
			success: ['daily_report'],
			errors: [{ id: 'missing', code: 'not_found' }],
		},
	});
	mock.mockResolvedValueOnce(
		Response.json({
			delete: { success: [], errors: [{ id: 'missing', code: 'not_found' }] },
		}),
	);
	await expect(call(c.id, c.args)).rejects.toThrow();
});

it('preserves structured log records', async () => {
	const c = cases.find((x) => x.id === 'tasks.downloadLog')!;
	const payload = {
		content: [
			{
				event: 'configured',
				password: 'private',
				metadata: { password: 'private', task_id: 'run' },
			},
			{ event: 'token=hidden' },
			{ event: 'Finished' },
			'token=hidden',
			{ custom: 'password=,example value' },
		],
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const file = (await call(c.id, c.args)) as { text: string };
	expect(JSON.parse(file.text)).toMatchObject({
		content: [
			{ event: 'configured' },
			{ event: 'token=hidden' },
			{ event: 'Finished' },
			'token=hidden',
			{ custom: 'password=,example value' },
		],
	});
	expect(JSON.parse(file.text)).toEqual(payload);
	expect(file.text).toContain('token=hidden');
});

it('keeps a provider error code and status without echoing its message', async () => {
	const c = cases[0]!;

	mock.mockResolvedValueOnce(
		Response.json({ code: 'INVALID_ARGUMENT', message: key }, { status: 400 }),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(error).toMatchObject({ status: 400, code: 'INVALID_ARGUMENT' });
	expect(String(error)).not.toContain(key);
	expect(String(error)).not.toContain('Check the outcome');
});
it('recognizes sign-in errors sent inside successful HTTP responses', async () => {
	const c = cases[0]!;

	mock.mockResolvedValueOnce(
		Response.json({
			ok: false,
			error: { code: 'invalid_token', message: key },
		}),
	);
	await expect(call(c.id, c.args)).rejects.toMatchObject({
		status: 401,
		code: 'invalid_token',
	});
});

it('preserves customer text and URLs outside connection settings', async () => {
	const c = cases[0]!;
	const message =
		'your verification code is 123456 https://example.com/reset-password/{{token}}?token=abc';
	const fields = {
		description: message,
		link: 'https://example.org/?code=abc',
		callback_url: 'https://name:pass@example.org/hook',
	};
	const secured = fields;
	const data = Array.isArray(c.response)
		? [secured]
		: { ...(c.response as object), ...secured };

	mock.mockResolvedValueOnce(reply({ ...c, response: data }));
	const result = await call(c.id, c.args);
	const item = (Array.isArray(result) ? result[0] : result) as Record<
		string,
		unknown
	>;

	expect(item).toMatchObject(fields);

	const save = cases.find((x) => x.id === 'runs.trigger')!;
	const body = { ...(save.args.body as object), note: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('note') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'assets.getQueuedEvents')!;
	const error = await call(c.id, {
		...c.args,
		asset_id: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('asset_id');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'dags.list')!;

	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('warns before retrying a disconnected write', async () => {
	const c = cases.find((v) => v.risk === 'destructive')!;

	mock.mockRejectedValueOnce(new Error('Socket disconnected'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
});

it('preserves plain log text and does not assume NDJSON', async () => {
	const c = cases.find((x) => x.id === 'tasks.downloadLog')!;
	const text = 'token=customer-text\nFinished\n';
	mock.mockResolvedValueOnce(new Response(text));
	expect(await call(c.id, c.args)).toMatchObject({ text });
});
it('validates nullable extra link targets', () => {
	const schema = endpointSchemas['dags.getExtraLinks'].output;
	expect(
		schema.safeParse({ extra_links: { Run: null }, total_entries: 1 }).success,
	).toBe(true);
	expect(
		schema.safeParse({ extra_links: { Run: 42 }, total_entries: 1 }).success,
	).toBe(false);
});

it.each([
	'dags.list',
	'assets.list',
	'assets.getAliases',
	'assets.getEvents',
	'assets.getQueuedEvents',
	'assets.get',
	'dags.getAssetQueuedEvents',
	'backfills.list',
	'backfills.listDagRuns',
	'dags.getRun',
	'dags.getRuns',
	'dags.getUpstreamAssetEvents',
	'dagBundles.list',
	'dagStats.list',
	'dagWarnings.list',
	'dags.get',
	'jobs.list',
	'pools.list',
	'assets.listStateStore',
	'dags.listTaskStateStore',
	'dags.getMappedTaskInstances',
	'dags.getTaskInstanceDependenciesByMapIndex',
	'dags.getTaskInstanceDependencies',
	'dags.getTaskInstanceTries',
	'dags.getMappedTaskInstanceTries',
	'dags.getTaskInstances',
	'dags.getTasks',
	'dags.getTask',
	'dagTags.list',
	'dags.getVersionDiff',
	'dags.getVersions',
	'dags.getHitlDetail',
	'dags.getHitlDetailTryDetail',
	'dags.getHitlDetails',
	'backfills.createDryRun',
	'dags.listRunsBatch',
	'dagBundles.getFiles',
	'dags.getDetails',
	'eventLogs.list',
	'importErrors.list',
	'plugins.list',
	'plugins.importErrors',
	'providers.list',
	'dags.listTaskInstancesBatch',
	'dags.patchTaskGroupInstancesDryRun',
	'dags.patchTaskInstanceDryRunByMapIndex',
	'dags.patchTaskInstanceDryRun',
	'connections.list',
	'variables.list',
	'xcom.list',
] as const)('%s rejects a reply missing required collections', (id) => {
	expect(endpointSchemas[id].output.safeParse({}).success).toBe(false);
});

const customerFields = {
	secret: 'secret-label',
	token: 'template',
	authorization: 'label',
	webhook_url: 'https://example.org/endpoint',
};
function fixture(id: Id) {
	return cases.find((c) => c.id === id)!;
}
async function receive(id: Id, value: unknown, args?: object) {
	mock.mockResolvedValueOnce(Response.json(value));
	return call(id, args ?? fixture(id).args);
}
async function saveBody(id: Id, body: object) {
	const c = fixture(id);

	mock.mockResolvedValueOnce(reply(c));
	await call(id, { ...c.args, body });
	return JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
}

it('round trips run configuration, state and parameters', async () => {
	const result = (await receive('dags.getRun', {
		...(fixture('dags.getRun').response as object),
		conf: customerFields,
		params: customerFields,
	})) as { conf: object };
	expect(result).toMatchObject({
		conf: customerFields,
		params: customerFields,
	});
	expect(
		await saveBody('runs.trigger', {
			logical_date: null,
			conf: result.conf,
			run_after: null,
			partition_key: null,
			note: null,
			dag_run_id: null,
		}),
	).toMatchObject({ conf: customerFields });
	expect(
		await receive('assets.getStateStore', {
			key: 'flag',
			value: customerFields,
		}),
	).toMatchObject({ value: customerFields });
	expect(endpointSchemas['runs.trigger'].output.safeParse({}).success).toBe(
		false,
	);
});
it('omits stored connection and variable values', async () => {
	expect(
		await receive('connections.get', {
			connection_id: 'db',
			password: key,
			extra: key,
			connection_uri: key,
		}),
	).toEqual({ connection_id: 'db' });
	expect(await receive('variables.get', { key: 'id', value: key })).toEqual({
		key: 'id',
	});
});
it.each([
	'dags.clearDagRun',
	'dags.clearDagRuns',
	'dags.clearDagRunPartitions',
	'dags.clearTaskInstances',
] as const)('requires an explicit dry run choice for %s', (id) => {
	const body = { ...(fixture(id).args.body as object), dry_run: undefined };
	expect(
		endpointSchemas[id].input.safeParse({ ...fixture(id).args, body }).success,
	).toBe(false);
});

it.each(['assets.getStateStore', 'dags.getTaskStateStore'] as const)(
	'requires the state key and keeps JSON values on %s',
	(id) => {
		const schema = endpointSchemas[id].output;
		expect(schema.safeParse({ key: 'result' }).success).toBe(false);
		expect(schema.safeParse({ key: 1, value: null }).success).toBe(false);
		expect(schema.parse({ key: 'result', value: null })).toEqual({
			key: 'result',
			value: null,
		});
	},
);

it.each([
	['3.0', {}],
	['3.1', { scheduled_dags: [], consuming_tasks: [] }],
	['3.2', { scheduled_dags: [], consuming_tasks: [], watchers: [] }],
] as const)('accepts an Airflow %s asset', async (_, extra) => {
	const asset = {
		id: 1,
		name: 'sample',
		uri: 's3://example/data',
		aliases: [],
		producing_tasks: [],
		...extra,
	};
	expect(await receive('assets.get', asset)).toEqual(asset);
	expect(
		endpointSchemas['assets.get'].output.safeParse({ id: 1 }).success,
	).toBe(true);
});
it.each([
	['variables.get', 'variable_key'],
	['xcom.get', 'xcom_key'],
] as const)('allows slashes in %s', async (id, field) => {
	const c = fixture(id);
	await receive(id, c.response, { ...c.args, [field]: 'region/a b' });
	expect(String(mock.mock.calls.at(-1)![0])).toContain('/region/a%20b');
});
it('reports the missing preview flag', async () => {
	await expect(
		call('dags.clearDagRunPartitions', { dag_id: 'test', body: {} }),
	).rejects.toThrow('body.dry_run');
});
