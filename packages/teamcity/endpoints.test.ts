import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { teamcity } from './index';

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
	wireBody?: object;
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
const settings = { baseUrl: 'https://ci.example/teamcity/' };
const plugin = teamcity({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).teamcity.api;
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
	expect(url.origin + url.pathname).toBe(
		'https://ci.example/teamcity' + c.path,
	);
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
	if (c.encoding === 'multipart') {
		expect(init?.body).toBeInstanceOf(FormData);
		const file = (init?.body as FormData).get('avatar') as File;
		expect({
			filename: file.name,
			base64: Buffer.from(await file.arrayBuffer()).toString('base64'),
		}).toEqual(
			c.form
				? Object.fromEntries(
						Object.entries((c.wireBody ?? c.args.body) as object).map(
							([k, v]) => [k, String(v)],
						),
					)
				: (c.wireBody ?? c.args.body),
		);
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
						Object.entries((c.wireBody ?? c.args.body) as object).map(
							([k, v]) => [k, String(v)],
						),
					)
				: (c.wireBody ?? c.args.body),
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
	if (c.reply === 'text') expect(await call(c.id, c.args)).toBe('');
	else if (['binary', 'textFile'].includes(c.reply))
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
			plugins: [teamcity({ key, ...settings, baseUrl })],
		}).teamcity;
		await expect(account.api.account.current({})).rejects.toThrow();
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
		await createIntegrationAndAccount(db, 'teamcity');
		const account = createCorsair({
			plugins: [
				teamcity({ key: randomBytes(12).toString('hex'), ...settings }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).teamcity;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.account.current({})).toBeDefined();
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
		plugins: [teamcity({ ...settings, key: malformed })],
	}).teamcity;
	const error = await account.api.account.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of [
		'',
		'/overview.html',
		'/agents.html',
		'/viewLog.html',
		'/profile.html',
		'/project.html',
		'/favorite/projects',
		'/build/123',
	]) {
		const base = 'https://example.org/build';
		const account = createCorsair({
			plugins: [
				teamcity({
					...settings,
					key,
					baseUrl: base + suffix + '?tab=1#/details',
				}),
			],
		}).teamcity;

		mock.mockResolvedValueOnce(reply(c));
		await account.api.account.current({});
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
it.each(['builds.get', 'buildQueue.get'] as const)(
	'returns the build from %s',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json({
				id: 42,
				number: '42',
				buildTypeId: 'Checks',
				status: 'SUCCESS',
			}),
		);
		expect(await call(id, c.args)).toMatchObject({
			id: 42,
			number: '42',
			status: 'SUCCESS',
		});
	},
);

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

it('routes privileged settings away from buildTypes.create', () => {
	const c = cases.find((x) => x.id === 'buildTypes.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['paused']: true },
		}).success,
	).toBe(false);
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
		repositoryUrl: 'https://name:pass@example.org/hook',
	};
	const data = Array.isArray(c.response)
		? [fields]
		: { ...(c.response as object), ...fields };

	mock.mockResolvedValueOnce(reply({ ...c, response: data }));
	const result = await call(c.id, c.args);
	const item = (Array.isArray(result) ? result[0] : result) as Record<
		string,
		unknown
	>;
	expect(item).toMatchObject(fields);

	const save = cases.find((x) => x.id === 'builds.setComment')!;
	const body = item.description;

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(save.form ? new URLSearchParams(payload).get('') : payload).toContain(
		message,
	);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'agentPools.get')!;
	const error = await call(c.id, {
		...c.args,
		agentPoolLocator: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('agentPoolLocator');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'agents.list')!;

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

const requests: { id: Id; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requests)(
	'$id accepts the provider request example',
	({ id, body }) => {
		const sample = cases.find((c) => c.id === id)!;
		expect(
			endpointSchemas[id].input.parse({ ...sample.args, body }),
		).toBeDefined();
	},
);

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

it('queues typed secret parameters and dependencies without echoing secrets', async () => {
	const c = fixture('buildQueue.add');
	const body = {
		buildType: { id: 'Example' },
		properties: {
			property: [
				{ name: 'env.RELEASE', value: 'yes' },
				{ name: 'env.KEY', type: { rawValue: 'password' }, value: key },
			],
		},
		'snapshot-dependencies': { build: [{ id: 3 }] },
		tags: { tag: [{ name: 'test' }] },
	};
	const result = await receive(
		c.id,
		{ ...(c.response as object), properties: body.properties },
		{ body },
	);
	expect(JSON.stringify(result)).not.toContain(key);
	expect(JSON.stringify(result)).toContain('yes');
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(body);
});
it('allows project selection, an empty text reply and a build without cancellation info', async () => {
	const c = fixture('buildTypes.create');
	expect(
		await saveBody(c.id, {
			...(c.args.body as object),
			project: { id: 'Sample' },
			description: '',
		}),
	).toMatchObject({ project: { id: 'Sample' } });
	const info = fixture('builds.getCanceledInfo');
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(info.id, info.args)).toBeNull();
});

it.each([
	'projects.add',
	'projects.addBuildType',
	'projects.addTemplate',
] as const)('refuses source and copy settings for %s', async (id) => {
	const args = fixture(id).args;
	for (const [name, value] of Object.entries({
		sourceProject: { locator: 'Prod' },
		sourceProjectLocator: 'Prod',
		sourceBuildType: { id: 'Build' },
		sourceBuildTypeLocator: 'Build',
		copyAllAssociatedSettings: true,
		projectsIdsMap: {},
		buildTypesIdsMap: {},
		vcsRootsIdsMap: {},
	})) {
		await expect(
			call(id, { ...args, body: { ...(args.body as object), [name]: value } }),
		).rejects.toThrow();
	}
	expect(mock).not.toHaveBeenCalled();
});
it('names buildType in an invalid queue request', async () => {
	await expect(call('buildQueue.add', { body: {} })).rejects.toThrow(
		'body.buildType',
	);
});
it('explains both ways to use a branch with a slash', async () => {
	await expect(
		call('builds.get', {
			buildLocator: 'buildType:Example,branch:feature/login',
		}),
	).rejects.toThrow(/builds.list.*Base64url/);
	expect(mock).not.toHaveBeenCalled();
});
it('handles a streamed empty acceptance without retrying', async () => {
	mock.mockResolvedValueOnce(new Response('', { status: 202 }));
	expect(await call('buildQueue.add', fixture('buildQueue.add').args)).toEqual({
		status: 'accepted',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});
