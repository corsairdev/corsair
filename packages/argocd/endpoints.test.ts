import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { argocd } from './index';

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
const settings = {
	baseUrl: 'https://cd.example/argo/applications?showFavorites=false',
};
const plugin = argocd({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).argocd.api;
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
	expect(url.origin + url.pathname).toBe('https://cd.example/argo' + c.path);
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
	if (c.encoding === 'stream') {
		expect(
			String(init?.body)
				.trim()
				.split('\n')
				.map((line) => JSON.parse(line)),
		).toEqual([
			{ query: { name: 'guestbook' } },
			{ chunk: { chunk: 'ZmlsZQ==' } },
		]);
	} else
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
						Object.entries(c.args.body as object).map(([k, v]) => [
							k,
							String(v),
						]),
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
	if (['binary', 'textFile', 'logs'].includes(c.reply))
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
			plugins: [argocd({ key, ...settings, baseUrl })],
		}).argocd;
		await expect(account.api.session.current({})).rejects.toThrow();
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
		await createIntegrationAndAccount(db, 'argocd');
		const account = createCorsair({
			plugins: [argocd({ key: randomBytes(12).toString('hex'), ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).argocd;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.session.current({})).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + key);
	} finally {
		cleanup();
	}
});

it('rejects a malformed key without echoing it', async () => {
	const malformed = key + 'é';
	const account = createCorsair({
		plugins: [argocd({ ...settings, key: malformed })],
	}).argocd;
	const error = await account.api.session.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of [
		'',
		'/applications',
		'/applications/argocd/web',
		'/settings/accounts/team',
		'/user-info',
		'/login',
	]) {
		const base = 'https://example.org/applications/argocd';
		const account = createCorsair({
			plugins: [
				argocd({
					...settings,
					key,
					baseUrl: base + suffix + '?view=tiles&tab=1#/details',
				}),
			],
		}).argocd;

		mock.mockResolvedValueOnce(reply(c));
		await account.api.session.current({});
		const url = new URL(String(mock.mock.calls.at(-1)![0]));
		expect(url.origin + url.pathname).toBe(base + c.path);
		expect(url.searchParams.has('tab')).toBe(false);
		expect(url.hash).toBe('');
	}
});
it('preserves project and application segments and appends repeated filters', async () => {
	mock.mockResolvedValueOnce(Response.json({ value: 'yes' }));
	await api.accounts.canI({
		action: 'sync',
		resource: 'applications',
		subresource: 'default/guestbook',
	});
	expect(String(mock.mock.calls[0]![0])).toContain(
		'/applications/sync/default/guestbook',
	);
	mock.mockResolvedValueOnce(Response.json({ items: [] }));
	await api.applications.list({ projects: ['a', 'b'] });
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.getAll('projects'),
	).toEqual(['a', 'b']);
});

it('keeps Secret parent references without returning data', async () => {
	const c = cases.find((v) => v.id === 'applications.resources')!;
	const parentRefs = [{ kind: 'Certificate', namespace: 'prod', name: 'tls' }];
	mock.mockResolvedValueOnce(
		Response.json({
			nodes: [
				{
					kind: 'Secret',
					name: 'tls',
					namespace: 'prod',
					parentRefs,
					data: { key },
				},
			],
		}),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		nodes: [{ kind: 'Secret', name: 'tls', parentRefs }],
	});
	expect(JSON.stringify(result)).not.toContain(key);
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

it('keeps all log frames and drops nested Secret credentials', async () => {
	const c = cases.find((x) => x.id === 'applications.getLogs')!;
	mock.mockResolvedValueOnce(
		new Response(
			'{"result":{"content":"first"}}\n{"result":{"content":"second"}}',
		),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		text: expect.stringContaining('second'),
	});
	mock.mockResolvedValueOnce(
		Response.json({
			nodes: [
				{ kind: 'Secret', parentRefs: [{ name: 'parent', uid: 'resource' }] },
			],
		}),
	);
	expect(
		JSON.stringify(
			await call(
				'applications.resources',
				cases.find((x) => x.id === 'applications.resources')!.args,
			),
		),
	).not.toContain(key);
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
		repoURL: 'https://name:pass@example.org/hook',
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

	const save = cases.find((x) => x.id === 'applications.create')!;
	const body = { ...(save.args.body as object), note: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('note') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'applications.get')!;
	const error = await call(c.id, { ...c.args, name: { sensitive: key } }).catch(
		(e: unknown) => e,
	);
	expect(String(error)).toContain('name');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'applications.list')!;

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

it.each(['/api/v1'])('preserves the deployment root %s', async (prefix) => {
	const c = cases[0]!;
	const baseUrl = 'https://example.org' + prefix;
	const account = createCorsair({
		plugins: [argocd({ ...settings, key, baseUrl })],
	}).argocd;
	mock.mockResolvedValueOnce(reply(c));
	await account.api.session.current({});
	expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(
		prefix + c.path,
	);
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

it('preserves the full application specification when saving it', async () => {
	const spec = {
		project: 'apps',
		source: {
			plugin: { env: [{ name: 'TOKEN', value: 'ref' }] },
			helm: { valuesObject: customerFields },
		},
		ignoreDifferences: [{ kind: 'Secret', jsonPointers: ['/data'] }],
	};
	const value = (await receive('applications.get', {
		metadata: { name: 'demo' },
		spec,
		status: { message: 'error' },
	})) as object;
	expect(await saveBody('applications.update', value)).toMatchObject({
		spec,
		status: { message: 'error' },
	});
	const c = fixture('applications.getLogs');
	expect(
		endpointSchemas[c.id].input.safeParse({ ...c.args, follow: true }).success,
	).toBe(false);
	mock.mockResolvedValueOnce(Response.json({ error: { code: 3 } }));
	await expect(call(c.id, c.args)).rejects.toThrow();
});

it.each(['', '/applications', '/settings/accounts/admin'])(
	'connects using the example and browser path %s',
	async (suffix) => {
		const base = 'https://cd.example.com';
		const account = createCorsair({
			plugins: [argocd({ ...settings, key, baseUrl: base + suffix })],
		}).argocd;
		const c = cases[0]!;
		mock.mockResolvedValueOnce(reply(c));
		await account.api.session.current({});
		expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(c.path);
	},
);

it.each([
	'projects.create',
	'repositories.create',
	'certificates.create',
] as const)('refuses upsert on %s before transport', async (id) => {
	const { args } = fixture(id);
	const next =
		id === 'certificates.create'
			? 'certificates.delete'
			: id.replace('.create', '.update');
	for (const upsert of [true, false]) {
		for (const input of [
			{ ...args, upsert },
			{ ...args, body: { ...(args.body as object), upsert } },
		]) {
			expect(endpointSchemas[id].input.safeParse(input).success).toBe(false);
			await expect(call(id, input)).rejects.toThrow(next);
		}
	}
	expect(mock).not.toHaveBeenCalled();
});
it('applies the repository and cluster filters inside a detailed project', async () => {
	const project = {
		metadata: { name: 'prod' },
		spec: { sourceRepos: ['*'], description: 'test' },
	};
	const repo = { repo: 'https://example.org/app', type: 'git', name: 'app' };
	const cluster = {
		server: 'https://example.org',
		name: 'prod',
		namespaces: ['default'],
	};
	const result = await receive('projects.getDetailedProject', {
		project,
		globalProjects: [],
		repositories: [
			{
				...repo,
				password: key,
				sshPrivateKey: key,
				azureServicePrincipalClientSecret: key,
			},
		],
		clusters: [
			{
				...cluster,
				config: { bearerToken: key, tlsClientConfig: { keyData: key } },
			},
		],
	});
	expect(result).toEqual({
		project,
		globalProjects: [],
		repositories: [repo],
		clusters: [cluster],
	});
});
it('reports the Argo CD log stream error without returning a partial file', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ error: { message: 'Pod unavailable', grpc_code: 5 } }),
	);
	await expect(
		call('applications.getLogs', fixture('applications.getLogs').args),
	).rejects.toThrow('Pod unavailable');
});
it('names a missing nested application field', async () => {
	await expect(
		call('applications.create', { body: { metadata: {}, spec: {} } }),
	).rejects.toThrow('body.metadata.name');
});
