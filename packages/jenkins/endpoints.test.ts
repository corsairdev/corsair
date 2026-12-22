import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { jenkins } from './index';

type Id = keyof typeof endpointMeta;
// Fixtures span multiple operations and include malformed input. Each operation validates its own values.
type Case = {
	expectedXml?: string;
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
	username: 'builder',
	baseUrl: 'https://build.example/jenkins/',
};
const plugin = jenkins({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).jenkins.api;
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
		'https://build.example/jenkins' + c.path,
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
			: (c.expectedXml ?? c.args.body),
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic ' + Buffer.from(settings.username + ':' + key).toString('base64'),
	);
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
	if (['text', 'binary', 'textFile'].includes(c.reply)) {
		expect(await call(c.id, c.args)).toMatchObject({ byteLength: 0 });
	} else if (c.id === 'agents.launch')
		expect(await call(c.id, c.args)).toBeDefined();
	else await expect(call(c.id, c.args)).rejects.toThrow();
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_username: async () => null,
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
it('rejects anonymous access and removes only marked password values', async () => {
	mock.mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				name: 'anonymous',
				authenticated: true,
				anonymous: true,
			}),
		),
	);
	await expect(api.account.current({})).rejects.toThrow();
	mock.mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				number: 2,
				actions: [
					{
						parameters: [
							{ _class: 'hudson.model.PasswordParameterValue', value: key },
							{ name: 'branch', value: 'main' },
						],
					},
				],
			}),
		),
	);
	expect(await api.builds.get({ jobPath: 'build', number: 2 })).toEqual({
		number: 2,
		actions: [
			{
				parameters: [
					{ _class: 'hudson.model.PasswordParameterValue' },
					{ name: 'branch', value: 'main' },
				],
			},
		],
	});
});
it.each(['http://outside.example', 'https://name@host'])(
	'refuses %s before transport',
	async (baseUrl) => {
		const account = createCorsair({
			plugins: [jenkins({ key, ...settings, baseUrl })],
		}).jenkins;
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
		await createIntegrationAndAccount(db, 'jenkins');
		const account = createCorsair({
			plugins: [jenkins({ key: randomBytes(12).toString('hex'), ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).jenkins;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.account.current({})).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe(
			'Basic ' + Buffer.from(settings.username + ':' + key).toString('base64'),
		);
	} finally {
		cleanup();
	}
});

it('rejects a malformed key without echoing it', async () => {
	const malformed = key + 'é';
	const account = createCorsair({
		plugins: [jenkins({ ...settings, key: malformed })],
	}).jenkins;
	const error = await account.api.account.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of [
		'',
		'/job/test/',
		'/manage/',
		'/login',
		'/me/security/',
		'/me/my-views/view/all/',
	]) {
		const base = 'https://example.org/tools';
		const account = createCorsair({
			plugins: [
				jenkins({
					...settings,
					key,
					baseUrl: base + suffix + '?tab=1#/details',
				}),
			],
		}).jenkins;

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
it('keeps customer content and filters vendor secrets at the transport boundary', async () => {
	const c = cases[0]!;
	const sample = {
		link: 'https://example.org/file?X-Amz-Signature=customer-text',
		message: 'review',
		metadata: { secret: 'label' },
		description: 'notes',
		password: key,
	};
	const wire = Array.isArray(c.response)
		? [sample]
		: { ...(c.response as object), ...sample };

	mock.mockResolvedValueOnce(reply({ ...c, response: wire }));
	const value = await call(c.id, c.args);
	expect(Array.isArray(value) ? value[0] : value).toMatchObject({
		message: 'review',
		metadata: { secret: 'label' },
		description: 'notes',
	});
	expect(JSON.stringify(value)).not.toContain(key);
});
it('uses the escaped Jenkins branch name as one path segment', async () => {
	mock.mockResolvedValueOnce(Response.json({ name: 'feature%2Flogin' }));
	await api.jobs.get({ jobPath: 'main/feature%2Flogin' });
	expect(String(mock.mock.calls[0]![0])).toContain(
		'/job/main/job/feature%252Flogin/',
	);
});
it.each([201, 303])(
	'extracts the queue ID from a %i behind a proxy',
	async (status) => {
		mock.mockResolvedValueOnce(
			new Response(null, {
				status,
				headers: { Location: 'http://controller:8080/jenkins/queue/item/6/' },
			}),
		);
		expect(
			await api.jobs.buildWithParameters({ jobPath: 'main', body: {} }),
		).toEqual({ queueId: 6 });
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('refuses a redirect to login', async () => {
	mock.mockResolvedValueOnce(
		new Response(null, { status: 303, headers: { Location: '/login' } }),
	);
	await expect(
		api.jobs.buildWithParameters({ jobPath: 'main', body: {} }),
	).rejects.toThrow();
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

it('finds a job, queues a parameterized build, follows it and downloads its console', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ jobs: [{ name: 'Verify' }] }))
		.mockResolvedValueOnce(
			new Response(null, {
				status: 201,
				headers: { Location: '/queue/item/41/' },
			}),
		)
		.mockResolvedValueOnce(Response.json({ id: 41, executable: { number: 7 } }))
		.mockResolvedValueOnce(
			Response.json({ number: 7, building: false, result: 'SUCCESS' }),
		)
		.mockResolvedValueOnce(new Response('token=customer-text\nDone'));
	const jobs = await api.jobs.list({});
	const jobPath = ('jobs' in jobs ? jobs.jobs?.[0]?.name : undefined) ?? '';
	expect(jobPath).toBe('Verify');
	const queued = await api.jobs.buildWithParameters({
		jobPath,
		body: { BRANCH: 'main' },
	});
	if (!('queueId' in queued)) throw new Error('Expected queue location');
	const item = await api.queue.get({ id: queued.queueId });
	const number = item.executable!.number;
	expect(await api.builds.get({ jobPath, number })).toMatchObject({
		result: 'SUCCESS',
	});
	expect(await api.builds.console({ jobPath, number })).toMatchObject({
		text: 'token=customer-text\nDone',
	});
	expect(mock).toHaveBeenCalledTimes(5);
});
it('reports an accepted build even if a proxy omits Location', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 201 }));
	expect(await api.jobs.build({ jobPath: 'Verify' })).toEqual({
		status: 'accepted',
	});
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

it('preserves customer text and only masks the password in named callback URLs', async () => {
	const c = cases[0]!;
	const message =
		'your verification code is 123456 https://example.com/reset-password/{{token}}?token=abc';
	const fields = {
		description: message,
		link: 'https://example.org/?code=abc',
		remoteUrl: 'https://name:pass@example.org/hook',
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
	expect(item).toMatchObject({
		...fields,
		remoteUrl: 'https://name:***@example.org/hook',
	});

	const save = cases.find((x) => x.id === 'jobs.buildWithParameters')!;
	const body = { ...(save.args.body as object), NOTE: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('NOTE') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'jobs.get')!;
	const error = await call(c.id, {
		...c.args,
		jobPath: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('jobPath');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'jobs.list')!;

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

it('retains a rejected HTTP status even with an authentication error code', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ code: 'unauthorized' }, { status: 403 }),
	);
	await expect(api.account.current({})).rejects.toMatchObject({
		status: 403,
		code: 'unauthorized',
	});
});
it('drops numeric credentials and marked parameters while keeping ordinary numbers', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			number: 2,
			password: 3124,
			actions: [
				{
					parameters: [
						{ sensitive: true, value: 5 },
						{ name: 'Retries', value: 3 },
					],
				},
			],
		}),
	);
	expect(await api.builds.get({ jobPath: 'main', number: 2 })).toEqual({
		number: 2,
		actions: [
			{ parameters: [{ sensitive: true }, { name: 'Retries', value: 3 }] },
		],
	});
});
it('never exposes caller-defined parameter names in validation failures', async () => {
	const error = await call('jobs.buildWithParameters', {
		jobPath: 'main',
		body: { [key]: 123 },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('body.field');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('downloads once from a resource root without forwarding credentials', async () => {
	const c = cases.find((x) => x.id === 'builds.download')!;
	mock
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { location: 'https://resource.example/build' },
			}),
		)
		.mockResolvedValueOnce(new Response('file'));
	const args = { ...c.args, filePath: 'reports/junit.xml' };
	expect(await call(c.id, args)).toMatchObject({
		byteLength: 4,
		filename: 'junit.xml',
	});
	const init = mock.mock.calls[1]![1]!;
	expect(new Headers(init.headers).has('Authorization')).toBe(false);
	expect(init.redirect).toBe('manual');
});
it('accepts a scan redirect and a proxy receipt without following either', async () => {
	const receipt = () =>
		new Response(null, {
			status: 302,
			headers: { location: 'http://internal/job/build/' },
		});
	mock.mockResolvedValueOnce(receipt()).mockResolvedValueOnce(receipt());
	expect(await api.jobs.build({ jobPath: 'build' })).toEqual({
		status: 'accepted',
	});
	expect(await api.jobs.disable({ jobPath: 'build' })).toEqual({
		redirected: true,
	});
	expect(mock).toHaveBeenCalledTimes(2);
});

it('requests freestyle and Pipeline commit lists', async () => {
	const commit = { commitId: 'abc', msg: 'Test build', timestamp: 42 };
	mock.mockResolvedValueOnce(
		Response.json({ number: 1, changeSet: { items: [commit] } }),
	);
	expect(await api.builds.get({ number: 1, jobPath: 'test' })).toMatchObject({
		changeSet: { items: [commit] },
	});
	const tree = new URL(String(mock.mock.calls[0]![0])).searchParams.get('tree');
	expect(tree).toContain('changeSet[items[commitId,msg,timestamp]]');
	expect(tree).toContain('changeSets[items[commitId,msg,timestamp]]');
});
it.each([
	'/login?from=artifact',
	'/jenkins/login',
	'/securityRealm/commenceLogin',
])(
	'rejects login redirects to %s before fetching artifact bytes',
	async (location) => {
		mock.mockResolvedValueOnce(
			new Response(null, { status: 302, headers: { location } }),
		);
		const download = cases.find((c) => c.id === 'builds.download')!;
		await expect(call(download.id, download.args)).rejects.toMatchObject({
			status: 401,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
