// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { coolify } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	// Each route has its own fields, validated by the corresponding input schema.
	args: Record<string, unknown>;
	// Fixtures span multiple response shapes and are validated by operation ID.
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = coolify({
	key,
	baseUrl: 'https://app.coolify.io/dashboard',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).coolify.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	// The fixture chooses the group at runtime, so check it before looking up a method.
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	// The method name comes from a fixture and must resolve to a callable.
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
// The session, build and release APIs return different unvalidated envelopes.
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://app.coolify.io/api/v1' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(
				routes[c.id].path.matchAll(/\{([\w-]+)\}/g),
				(match) => match[1],
			),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.id === 'applications.createFromDockerfile'
				? { ...(c.args.body as object), dockerfile: 'ZXhhbXBsZQ==' }
				: c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Accept')).toBe('application/json');
		expect(h.get('Content-Type')).toBe(
			c.args.body === undefined ? null : 'application/json',
		);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'projects.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toContain(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toContain(
		saved,
	);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});

it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		// A promise can reject with a non-Error value.
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'projects.list')!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const data = structuredClone(c.response);
	const item = Array.isArray(data) ? data[0] : data;
	const custom = {
		secret: 'red',
		token: 'label',
		authorization: 'approved',
		webhook_url: 'https://example.org/receiver',
	};
	if (!item || typeof item !== 'object')
		throw new Error('Expected a resource fixture');
	Object.assign(item, { custom });
	mock.mockResolvedValueOnce(reply(data, c.status));
	const result = await call(c.id, c.args);
	expect(Array.isArray(result) ? result[0] : result).toMatchObject({ custom });
});
it.each(['http://external.example', 'https://a:b@example.org'])(
	'rejects unsafe host %s',
	async (baseUrl) => {
		const client = createCorsair({ plugins: [coolify({ key, baseUrl })] });
		await expect(client.coolify.api.projects.list({})).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
	},
);
it('keeps commands, git source and logs while removing credentials', async () => {
	const c = cases.find((c) => c.id === 'servers.get')!;
	const data = {
		uuid: 'server-uuid',
		git_repository: 'https://example.org/app',
		build_command: 'npm run build',
		logs: ['ok'],
		labels: { env: 'prod' },
		postgres_conf: key,
		redis_conf: key,
		keydb_conf: key,
		logdrain_custom_config: key,
	};
	mock.mockResolvedValueOnce(Response.json(data));
	expect(await call(c.id, c.args)).toEqual({
		uuid: 'server-uuid',
		git_repository: data.git_repository,
		build_command: data.build_command,
		logs: data.logs,
		labels: data.labels,
	});
});
it.each([
	[
		'https://console.example.org/ops/project/abc?panel=one#two',
		'https://console.example.org/ops/api/v1/projects',
	],
	[
		'console.example.org/ops/',
		'https://console.example.org/ops/api/v1/projects',
	],
	['http://127.0.0.1:8000/dashboard', 'http://127.0.0.1:8000/api/v1/projects'],
])('keeps the context root for %s', async (baseUrl, expected) => {
	mock.mockResolvedValueOnce(Response.json([]));
	const client = createCorsair({ plugins: [coolify({ key, baseUrl })] });
	await client.coolify.api.projects.list({});
	expect(mock.mock.calls[0]![0]).toBe(expected);
});
it('combines the stored account key with individual default settings only when allowed', async () => {
	const saved = randomBytes(16).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_base_url: async () => null,
	};
	const connect = (selected: boolean) =>
		plugin.keyBuilder!(
			{ keys, tenantId: 'default', hasExplicitAccount: selected } as never,
			'endpoint',
		);
	expect(JSON.parse(await connect(false))).toEqual({
		key: saved,
		baseUrl: 'https://app.coolify.io/dashboard',
	});
	await expect(connect(true)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('rejects a malformed token without exposing its contents', async () => {
	const broken = key + '\ninvalid';
	const e = await Promise.resolve(
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => broken },
			} as never,
			'endpoint',
		),
		// A promise can reject with a non-Error value.
	).catch((error: unknown) => error);
	expect(e).toBeInstanceOf(Error);
	expect(String(e)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts encoded punctuation in identifiers and rejects traversal', async () => {
	for (const c of cases) {
		const id = routes[c.id].path.match(/\{([\w-]+)\}/)?.[1];
		if (!id || typeof c.args[id] !== 'string') continue;
		const args = { ...c.args, [id]: 'ref%?#' };
		if (!endpointSchemas[c.id].input.safeParse(args).success) continue;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		await call(c.id, args);
		expect(String(mock.mock.calls[0]![0])).toContain('ref%25%3F%23');
		for (const bad of ['.', '..', 'a\\b', 'a\nb'])
			await expect(call(c.id, { ...args, [id]: bad })).rejects.toThrow();
		expect(mock).toHaveBeenCalledTimes(1);
		return;
	}
	throw new Error('Expected an operation with a string identifier');
});

// Fixtures span multiple response shapes and are validated by operation ID.
const providerSamples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'provider-samples.json'), 'utf8'),
);
it.each(providerSamples)(
	'accepts a sanitized provider sample for $id',
	async (example) => {
		const c = cases.find((x) => x.id === example.id)!;
		mock.mockResolvedValueOnce(reply(example.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('accepts an empty backup schedule collection', async () => {
	mock.mockResolvedValueOnce(Response.json([]));
	await expect(
		call('databases.listBackups', { uuid: 'example' }),
	).resolves.toEqual([]);
});
it('removes the observability key and trims dashboard settings paths', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			uuid: 'server',
			settings: { logdrain_newrelic_license_key: key, region: 'eu' },
		}),
	);
	const instance = createCorsair({
		plugins: [
			coolify({ key, baseUrl: 'https://example.org/settings?pane=api' }),
		],
	});
	const item = await instance.coolify.api.servers.get({ uuid: 'server' });
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://example.org/api/v1/servers/server',
	);
	expect(JSON.stringify(item)).not.toContain(key);
	expect(item).toMatchObject({ settings: { region: 'eu' } });
});

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'NOT_ALLOWED', message: key }, { status: 400 }),
	);
	const failure = await call(change.id, change.args).catch(
		// A promise can reject with a non-Error value.
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('NOT_ALLOWED');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('before retrying');
});

it.each([
	'applications.listStorage',
	'applications.listRollbackImages',
	'databases.listBackupExecutions',
	'databases.listStorage',
	'deployments.listByApp',
	'resources.listSecretKeys',
	'services.listStorage',
	'applications.listStorageBackups',
	'databases.listStorageBackups',
	'services.listStorageBackups',
	'vulnerabilities.list',
	'applications.listVulnerabilities',
	'services.listVulnerabilities',
	'databases.listVulnerabilities',
] as const)('rejects a missing collection envelope for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(id, c.args)).rejects.toThrow('Invalid or empty');
});

it('round-trips customer text that contains a reset link and a verification code', async () => {
	const content = JSON.stringify({
		secret: 'secret label',
		token: 'token label',
		authorization: 'approved',
		webhook_url:
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
	});
	const source = cases.find((x) => x.id === 'projects.get')!;
	const save = cases.find((x) => x.id === 'projects.update')!;
	mock
		.mockResolvedValueOnce(
			reply(
				{ ...(source.response as object), description: content },
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		description: string;
	};
	const value = result.description!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { description: value } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).description).toBe(
		content,
	);
});

it('accepts the signed-in dashboard and keeps a deployment base path', async () => {
	const instance = createCorsair({
		plugins: [
			coolify({
				key,
				baseUrl: 'https://example.org/cloud/dashboard?project=1#recent',
			}),
		],
	});
	mock.mockResolvedValueOnce(Response.json([]));
	await instance.coolify.api.projects.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://example.org/cloud/api/v1/projects',
	);
});

it('rejects an empty object in place of a resource or collection', () => {
	const acknowledgements: string[] = [];
	for (const c of cases) {
		if (acknowledgements.includes(c.id)) continue;
		if (endpointSchemas[c.id].output.safeParse({}).success)
			throw new Error(c.id + ' accepted an empty object');
	}
});
it('warns about an uncertain write after a connection reset', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockRejectedValueOnce(new Error('ECONNRESET'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	['applications.listRollbackImages', 'images'],
	['databases.listBackupExecutions', 'executions'],
	['deployments.listByApp', 'deployments'],
	['resources.listSecretKeys', 'keys'],
	['applications.listStorageBackups', 'executions'],
	['databases.listStorageBackups', 'executions'],
	['services.listStorageBackups', 'executions'],
	['vulnerabilities.list', 'resources'],
] as const)(
	'requires the collection in %s but accepts an empty array',
	(id, field) => {
		const c = cases.find((x) => x.id === id)!;
		const schema = endpointSchemas[id].output;
		expect(schema.safeParse({ meta: {} }).success).toBe(false);
		expect(
			schema.safeParse({ ...(c.response as object), [field]: [] }).success,
		).toBe(true);
	},
);

it.each([
	[
		'applications.get',
		'applications.update',
		'',
		'custom_labels',
		'custom_labels',
	],
] as const)(
	'round-trips customer keys from %s through %s',
	async (read, edit, resource, field, argument) => {
		const load = cases.find((x) => x.id === read)!;
		const save = cases.find((x) => x.id === edit)!;
		const customer = {
			secret: 'one',
			token: 'two',
			authorization: 'three',
			webhook_url: 'four',
		};
		const payload = Object.entries(customer)
			.map(([name, value]) => name + '=' + value)
			.join('\n');
		const data = structuredClone(load.response) as Record<
			string,
			// The test inspects only selected fields across different operation shapes.
			Record<string, unknown>
		>;
		const target = resource ? data[resource]! : data;
		Object.assign(target, { [field]: payload });
		mock
			.mockResolvedValueOnce(Response.json(data))
			.mockResolvedValueOnce(reply(save.response, save.status));
		const result = (await call(read, load.args)) as Record<
			string,
			// The test inspects only selected fields across different operation shapes.
			Record<string, unknown>
		>;
		const value = (resource ? result[resource]! : result)[field];
		expect(value).toEqual(payload);
		await call(edit, {
			...save.args,
			body: { ...(save.args.body as object), [argument]: value },
		});
		expect(
			Buffer.from(
				JSON.parse(String(mock.mock.calls[1]![1]?.body))[argument],
				'base64',
			).toString(),
		).toEqual(payload);
	},
);

it.each([
	'https://app.coolify.io/dashboard',
	'https://app.coolify.io/security/api',
	'https://app.coolify.io/keys/tokens',
])('connects from the pasted Coolify address %s', async (baseUrl) => {
	const instance = createCorsair({ plugins: [coolify({ key, baseUrl })] });
	mock.mockResolvedValueOnce(Response.json([]));
	await instance.coolify.api.projects.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://app.coolify.io/api/v1/projects',
	);
});

it.each([
	'login',
	'security/api-tokens',
	'security/private-key',
	'sources',
	'destinations',
	'team',
	'profile',
	'onboarding',
	'settings/advanced',
	'notifications/email',
	'terminal',
	'tags',
	'storages',
	'shared-variables',
	'deployments',
	'subscription',
	'vulnerabilities',
	'api',
])('accepts the pasted %s page', async (page) => {
	const client = createCorsair({
		plugins: [
			coolify({
				key,
				baseUrl: 'https://example.org:8443/panel/' + page + '?tab=1',
			}),
		],
	});
	mock.mockResolvedValueOnce(Response.json([]));
	await client.coolify.api.projects.list({});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://example.org:8443/panel/api/v1/projects',
	);
});
it('returns compose source but omits credentials from resources, environments and nested destinations', async () => {
	const server = {
		uuid: 's',
		logdrain_axiom_api_key: key,
		settings: { sentinel_token: key, logdrain_custom_config: key },
		proxy: { last_saved_proxy_configuration: key },
	};
	const app = {
		uuid: 'a',
		name: 'web',
		manual_webhook_secret_github: key,
		http_basic_auth_password: key,
		destination: { server },
		docker_compose_raw: 'services: {}',
		docker_compose: 'PASSWORD=' + key,
	};
	const db = {
		uuid: 'db',
		postgres_password: key,
		internal_db_url: key,
		external_db_url: key,
		redis_password: key,
		destination: { server },
	};
	const service = {
		uuid: 'svc',
		applications: [app],
		databases: [db],
		destination: { server },
		docker_compose_raw: 'services: {}',
		docker_compose: 'PASSWORD=' + key,
	};
	const environment = {
		id: 1,
		applications: [app],
		postgresqls: [db],
		redis: [db],
		services: [service],
	};
	const records: Partial<Record<Id, object>> = {
		'servers.get': server,
		'servers.getProxy': { configuration: key },
		'servers.updateProxy': { configuration: key },
		'applications.list': [app],
		'services.list': [service],
		'servers.getSentinel': {
			geoip_maxmind_license_key: key,
			is_sentinel_enabled: true,
		},
		'applications.get': app,
		'services.get': service,
		'resources.list': [app, service, db],
		'projects.getEnvironment': environment,
		'databases.get': db,
	};
	for (const id of Object.keys(records) as Id[]) {
		const ex = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(
			Response.json(
				Array.isArray(records[id])
					? records[id]
					: { ...(ex.response as object), ...records[id] },
			),
		);
		const data = await call(id, ex.args);
		expect(JSON.stringify(data)).not.toContain(key);
		if (id === 'services.get' || id === 'applications.get')
			expect(data).toMatchObject({
				docker_compose_raw: app.docker_compose_raw,
			});
	}
});
it.each(
	cases.filter(
		(x) =>
			x.id.endsWith('Env') ||
			x.id.endsWith('EnvBulk') ||
			x.id === 'security.listKeys' ||
			x.id === 'cloudTokens.list' ||
			x.id.startsWith('sources.list'),
	),
)('does not return credentials from $id', async (ex) => {
	mock.mockResolvedValueOnce(Response.json(ex.response));
	expect(JSON.stringify(await call(ex.id, ex.args))).not.toMatch(
		/"value"|"real_value"|"private_key"|"token"/,
	);
});

// ApplicationsController stores encoded labels, while the Application model
// exposes nginx and Dockerfile text and ServicesController returns raw YAML.
it('decodes stored labels and sends each edited application field once as Base64', async () => {
	const labels = 'traefik.enable=true';
	const dockerfile = 'FROM alpine\nRUN echo café';
	const nginx = 'server { listen 80; }';
	mock
		.mockResolvedValueOnce(
			Response.json({
				uuid: 'app',
				status: 'running:healthy',
				custom_labels: Buffer.from(labels).toString('base64'),
				dockerfile,
				custom_nginx_configuration: nginx,
			}),
		)
		.mockResolvedValueOnce(Response.json({ uuid: 'app' }));
	const app = await api.applications.get({ uuid: 'app' });
	expect(app).toMatchObject({
		custom_labels: labels,
		dockerfile,
		custom_nginx_configuration: nginx,
	});
	await api.applications.update({
		uuid: 'app',
		body: {
			custom_labels: app.custom_labels! + '\napp=web',
			dockerfile: app.dockerfile!,
			custom_nginx_configuration: app.custom_nginx_configuration,
		},
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		custom_labels: Buffer.from(labels + '\napp=web').toString('base64'),
		dockerfile: Buffer.from(dockerfile).toString('base64'),
		custom_nginx_configuration: Buffer.from(nginx).toString('base64'),
	});
});
it('uses raw YAML on read and encodes exactly once on both service writes', async () => {
	const raw = 'services:\n  web:\n    image: nginx';
	mock.mockResolvedValueOnce(
		Response.json({
			uuid: 'svc',
			docker_compose_raw: raw,
			docker_compose: key,
		}),
	);
	const service = await api.services.get({ uuid: 'svc' });
	expect(service).not.toHaveProperty('docker_compose');
	for (const id of ['services.create', 'services.update'] as const) {
		const fixture = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(Response.json(fixture.response));
		const edited = service.docker_compose_raw + '\n    restart: always';
		await call(id, {
			...fixture.args,
			body: { ...(fixture.args.body as object), docker_compose_raw: edited },
		});
		const body = JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
		expect(Buffer.from(body.docker_compose_raw, 'base64').toString()).toBe(
			raw + '\n    restart: always',
		);
	}
});
it.each([
	['databases.createPostgreSQL', 'postgres_conf'],
	['databases.createRedis', 'redis_conf'],
	['databases.createMongoDB', 'mongo_conf'],
	['databases.createKeyDB', 'keydb_conf'],
	['databases.createMySQL', 'mysql_conf'],
	['databases.createMariaDB', 'mariadb_conf'],
] as const)(
	'encodes %s configuration and its update',
	async (create, field) => {
		for (const id of [create, 'databases.update'] as const) {
			const fixture = cases.find((x) => x.id === id)!;
			mock.mockResolvedValueOnce(Response.json(fixture.response));
			const extra =
				id === 'databases.update'
					? { description: null }
					: id === 'databases.createMongoDB'
						? { mongo_initdb_root_password: key, mongo_initdb_database: 'app' }
						: {};
			await call(id, {
				...fixture.args,
				body: {
					...(fixture.args.body as object),
					[field]: 'option=1',
					...extra,
				},
			});
			expect(
				JSON.parse(String(mock.mock.calls.at(-1)![1]?.body)),
			).toMatchObject({ [field]: 'b3B0aW9uPTE=', ...extra });
		}
	},
);
it('keeps application variable flags and comments without encoding values', async () => {
	const fixture = cases.find((x) => x.id === 'applications.updateEnv')!;
	mock.mockResolvedValueOnce(Response.json(fixture.response));
	const body = {
		key: 'ENV',
		value: 'plain',
		is_runtime: true,
		is_buildtime: false,
		comment: 'runtime only',
	};
	await call(fixture.id, { ...fixture.args, body });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual(body);
});
