import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { airbyte } from './index';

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
	baseUrl: 'https://api.airbyte.com/v1/',
	clientId: 'reports',
};
const plugin = airbyte({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).airbyte.api;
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
	grant();
	mock.mockResolvedValueOnce(reply(c));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.airbyte.com/v1' + c.path);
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
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer ' + access,
	);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	if (c.reply === 'binary')
		expect(result).toMatchObject({ byteLength: 4, contentBase64: 'ZmlsZQ==' });
	if (['textFile', 'logs'].includes(c.reply))
		expect(result).toHaveProperty('byteLength');

	grant();
	mock.mockResolvedValueOnce(
		new Response(
			c.reply === 'text'
				? '<html>login</html>'
				: ['textFile', 'binary'].includes(c.reply)
					? null
					: 'broken',
		),
	);
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_client_id: async () => null,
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
		grant();
		if (status === 401) {
			mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
			grant();
		}
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const err = await call(c.id, c.args).catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(err)).not.toContain(key);
		expect(
			mock.mock.calls.filter(([target]) => String(target).includes(c.path)),
		).toHaveLength(status === 401 ? 2 : 1);
	},
);
const access = randomBytes(30).toString('hex');
function grant(seconds = 1) {
	mock.mockResolvedValueOnce(
		new Response(
			JSON.stringify({
				access_token: access,
				expires_in: seconds,
				token_type: 'Bearer',
			}),
		),
	);
}
it('exchanges credentials once, reuses the grant and drops it after rejection', async () => {
	const c = cases[0]!;
	grant(180);
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, c.args);
	const [target, init] = mock.mock.calls[0]!;
	expect(String(target)).toBe('https://api.airbyte.com/v1/applications/token');
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		grant_type: 'client_credentials',
		client_id: settings.clientId,
		client_secret: key,
	});
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));

	grant();
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(5);
});

it.each(['http://outside.example', 'https://name@host'])(
	'refuses %s before transport',
	async (baseUrl) => {
		const account = createCorsair({
			plugins: [airbyte({ key, ...settings, baseUrl })],
		}).airbyte;
		await expect(
			account.api.workspaces.list({ limit: 1, offset: 0 }),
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
		grant();
		mock.mockResolvedValueOnce(reply({ ...c, response: value }));
		expect(await call(id, c.args)).toBeDefined();
	},
);

it('reads through a temporary stored account and fills missing default fields independently', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'airbyte');
		const account = createCorsair({
			plugins: [airbyte({ key: randomBytes(12).toString('hex'), ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).airbyte;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		grant();
		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(
			await account.api.workspaces.list({ limit: 1, offset: 0 }),
		).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('Bearer ' + access);
	} finally {
		cleanup();
	}
});

it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of [
		'',
		'/workspaces/demo',
		'/login',
		'/api',
		'/api/public',
		'/organization/sample/workspaces',
		'/settings/applications',
	]) {
		const base = 'https://example.org/tools';
		const account = createCorsair({
			plugins: [
				airbyte({
					...settings,
					key,
					baseUrl: base + suffix + '?tab=1#/details',
				}),
			],
		}).airbyte;
		grant();
		mock.mockResolvedValueOnce(reply(c));
		await account.api.workspaces.list({ limit: 1, offset: 0 });
		const url = new URL(String(mock.mock.calls.at(-1)![0]));
		expect(url.origin + url.pathname).toBe(base + '/api/public/v1' + c.path);
		expect(url.searchParams.has('tab')).toBe(false);
		expect(url.hash).toBe('');
	}
});
it('accepts a documented empty response on a different 2xx status', async () => {
	const c = cases.find((x) => x.reply === 'empty')!;
	grant();
	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await call(c.id, c.args)).toBeNull();
});

it('shares a single in-flight exchange across parallel calls', async () => {
	const c = cases[0]!;
	grant();
	mock.mockResolvedValueOnce(reply(c)).mockResolvedValueOnce(reply(c));
	await Promise.all([call(c.id, c.args), call(c.id, c.args)]);
	expect(mock).toHaveBeenCalledTimes(3);
});
it('rejects a malformed issued token before a bearer header is built', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ access_token: key + 'é', expires_in: 120 }),
	);
	const err = await call(cases[0]!.id, cases[0]!.args).catch((e: unknown) => e);
	expect(err).toBeInstanceOf(Error);
	expect(String(err)).not.toContain(key);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('routes privileged settings away from regions.update', () => {
	const c = cases.find((x) => x.id === 'regions.update')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['enabled']: true },
		}).success,
	).toBe(false);
});

it('routes privileged settings away from workspaces.create', () => {
	const c = cases.find((x) => x.id === 'workspaces.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['notifications']: {} },
		}).success,
	).toBe(false);
});

it('accepts the same notification object on the protected workspace operation', () => {
	const c = cases.find((x) => x.id === 'workspaces.createWithNotifications')!;
	expect(endpointSchemas[c.id].input.safeParse(c.args).success).toBe(true);
	expect(
		endpointSchemas['workspaces.create'].input.safeParse(c.args).success,
	).toBe(false);
});

it('keeps a provider error code and status without echoing its message', async () => {
	const c = cases[0]!;
	grant();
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
	grant();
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
		webhook: 'https://name:pass@example.org/hook',
	};
	const data = Array.isArray(c.response)
		? [fields]
		: { ...(c.response as object), ...fields };
	grant();
	mock.mockResolvedValueOnce(reply({ ...c, response: data }));
	const result = await call(c.id, c.args);
	const item = (Array.isArray(result) ? result[0] : result) as Record<
		string,
		unknown
	>;
	expect(item).toMatchObject(fields);

	const save = cases.find((x) => x.id === 'workspaces.create')!;
	const body = { ...(save.args.body as object), name: item.description };
	grant();
	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('name') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'jobs.get')!;
	const error = await call(c.id, {
		...c.args,
		jobId: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('jobId');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'workspaces.list')!;
	grant();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('warns before retrying a disconnected write', async () => {
	const c = cases.find((v) => v.risk === 'destructive')!;
	grant();
	mock.mockRejectedValueOnce(new Error('Socket disconnected'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
});

it('keeps the required permission type alongside exactly one documented scope', () => {
	const schema = endpointSchemas['groups.createPermission'].input;
	const id = '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826';
	const accepts = (body: object) =>
		schema.safeParse({ groupId: id, body }).success;
	expect(
		accepts({ organizationId: id, permissionType: 'organization_reader' }),
	).toBe(true);
	expect(accepts({ workspaceId: id, permissionType: 'workspace_reader' })).toBe(
		true,
	);
	expect(accepts({ permissionType: 'workspace_reader' })).toBe(false);
	expect(
		accepts({
			organizationId: id,
			workspaceId: id,
			permissionType: 'workspace_reader',
		}),
	).toBe(false);
	expect(accepts({ organizationId: id })).toBe(false);
});

it.each([
	'workspaces.list',
	'jobs.list',
	'regions.list',
	'dataplanes.list',
	'connectorDefinitions.list',
	'sources.list',
	'destinations.list',
	'connections.list',
	'permissions.list',
	'organizations.listForUser',
	'users.listWithinAnOrganization',
	'groups.list',
	'groups.listMembers',
	'groups.listPermissions',
	'tags.list',
	'workspaces.listDeclarativeSourceDefinitions',
	'workspaces.listSourceDefinitions',
	'workspaces.listDestinationDefinitions',
	'embedded.listOrganizationsByUser',
] as const)('%s rejects a reply missing required collections', (id) => {
	expect(endpointSchemas[id].output.safeParse({}).success).toBe(false);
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
	grant();
	mock.mockResolvedValueOnce(Response.json(value));
	return call(id, args ?? fixture(id).args);
}
async function saveBody(id: Id, body: object) {
	const c = fixture(id);
	grant();
	mock.mockResolvedValueOnce(reply(c));
	await call(id, { ...c.args, body });
	return JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
}

it('round trips a declarative connector without editing authentication templates', async () => {
	const manifest = {
		...customerFields,
		password: '{{ config.password }}',
		client_secret: '{{ config.client_secret }}',
		refresh_token: '{{ config.refresh_token }}',
	};
	const value = (await receive('workspaces.getDeclarativeSourceDefinition', {
		id: 'demo',
		manifest,
	})) as { manifest: object };
	expect(value.manifest).toEqual(manifest);
	expect(
		await saveBody('workspaces.updateDeclarativeSourceDefinition', {
			manifest: value.manifest,
		}),
	).toEqual({ manifest });
});
it.each(['sources.get', 'destinations.get'] as const)(
	'returns ordinary configuration fields on %s',
	async (id) => {
		const value = await receive(id, {
			...(fixture(id).response as object),
			configuration: {
				host: 'internal',
				database: 'reports',
				credentials: { password: key, region: 'us' },
			},
		});
		expect(value).toMatchObject({
			configuration: {
				host: 'internal',
				database: 'reports',
				credentials: { region: 'us' },
			},
		});
		expect(JSON.stringify(value)).not.toContain(key);
	},
);
it('requires a job id', () =>
	expect(endpointSchemas['jobs.create'].output.safeParse({}).success).toBe(
		false,
	));

it.each([
	['sources.get', 'sources.update'],
	['destinations.get', 'destinations.update'],
] as const)(
	'can edit %s settings without resending a mask',
	async (get, update) => {
		const config = {
			host: 'original',
			credentials: { ssh_key: '**********', region: 'us', password: key },
			other: [{ credentials_json: '**********', name: 'entry' }],
		};
		const saved = (await receive(get, {
			...(fixture(get).response as object),
			configuration: config,
		})) as { configuration: object };
		expect(saved.configuration).toEqual({
			host: 'original',
			credentials: { region: 'us' },
			other: [{ name: 'entry' }],
		});
		const body = await saveBody(update, {
			configuration: { ...saved.configuration, host: 'changed' },
		});
		expect(body.configuration).toEqual({
			...saved.configuration,
			host: 'changed',
		});
	},
);
it.each([
	'sources.create',
	'sources.update',
	'destinations.create',
	'destinations.update',
] as const)(
	'refuses a stored secret mask on %s before authentication',
	async (id) => {
		const c = fixture(id);
		const body = {
			...(c.args.body as object),
			configuration: { auth: [{ personal_access_token: '**********' }] },
		};
		await expect(call(id, { ...c.args, body })).rejects.toThrow(
			/leave the field out/i,
		);
		expect(mock).not.toHaveBeenCalled();
	},
);
it('keeps both published job identifier variants', async () => {
	expect(
		await receive('jobs.create', {
			id: 1234,
			status: 'running',
			jobType: 'sync',
		}),
	).toMatchObject({ id: 1234 });
});
it('masks a notification password and refuses to replay it', async () => {
	const notifications = {
		onSyncFailure: {
			webhook: { url: 'https://user:password@example.org/hook' },
		},
	};
	const result = (await receive('workspaces.get', { notifications })) as {
		notifications: object;
	};
	expect(result.notifications).toMatchObject({
		onSyncFailure: { webhook: { url: 'https://user:***@example.org/hook' } },
	});
	const c = fixture('workspaces.update');
	await expect(
		call(c.id, { ...c.args, body: { notifications: result.notifications } }),
	).rejects.toThrow(/real webhook password/i);
});

it('accepts the unmodified connection example without tags but rejects an empty record', () => {
	const sample = fixture('connections.get').response;
	expect(sample).not.toHaveProperty('tags');
	expect(endpointSchemas['connections.get'].output.parse(sample)).toEqual(
		sample,
	);
	expect(endpointSchemas['connections.get'].output.safeParse({}).success).toBe(
		false,
	);
});
