// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { koyeb } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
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
const plugin = koyeb({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).koyeb.api;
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
		const partial = c.id === 'services.setEnv' || c.id === 'services.setImage';
		const definition = { docker: { image: 'original' } };
		if (partial)
			mock.mockResolvedValueOnce(Response.json({ service: { definition } }));
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[partial ? 1 : 0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://app.koyeb.com' + c.path);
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
			c.id === 'apps.create'
				? {
						...(c.args.body as object),
						life_cycle: { delete_when_empty: false },
					}
				: c.id === 'services.setImage'
					? { definition: { docker: { image: 'nginx:alpine' } } }
					: c.id === 'services.setEnv'
						? {
								definition: {
									...definition,
									env: [{ key: 'APP_KEY', secret: 'APP_KEY' }],
								},
							}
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
			if (partial)
				mock.mockResolvedValueOnce(Response.json({ service: { definition } }));
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'apps.list') =>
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
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'apps.list')!;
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

it('uses one current route for each update and omits private provisioning reports', () => {
	const paths = Object.values(routes).map((x) => x.path);
	expect(paths).not.toContain('/v1/quotas/capacity');
	expect(paths.some((path) => path.startsWith('/v1/provisioning/'))).toBe(
		false,
	);
	expect(routes['services.update'].method).toBe('PATCH');
	expect(routes['account.updateProfile'].path).toBe('/v2/account/profile');
});

it('isolates organizations.updateAdministration inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'organizations.updateAdministration',
	)!.args;
	expect(
		endpointSchemas['organizations.update'].input.safeParse(args).success,
	).toBe(false);
	expect(endpointMeta['organizations.updateAdministration'].riskLevel).toBe(
		'destructive',
	);
});

it('isolates apps.createWithLifecycle inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'apps.createWithLifecycle',
	)!.args;
	expect(endpointSchemas['apps.create'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['apps.createWithLifecycle'].riskLevel).toBe(
		'destructive',
	);
});

it('isolates apps.updateLifecycle inputs from ordinary edits', () => {
	const args = cases.find((item) => item.id === 'apps.updateLifecycle')!.args;
	expect(endpointSchemas['apps.update'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['apps.updateLifecycle'].riskLevel).toBe('destructive');
});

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

it('drops route API keys from deployment security policies', async () => {
	const c = cases.find((c) => c.id === 'deployments.get')!;
	const data = {
		...(c.response as object),
		definition: {
			routes: [{ security_policies: { api_keys: [key], mode: 'api' } }],
		},
	};
	mock.mockResolvedValueOnce(Response.json(data));
	const value = JSON.stringify(await call(c.id, c.args));
	expect(value).not.toContain(key);
	expect(value).toContain('security_policies');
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
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('NOT_ALLOWED');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('before retrying');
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
				{
					...(source.response as object),
					project: { id: 'project', name: 'site', description: content },
				},
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		project: { description: string };
	};
	const value = result.project!.description!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { description: value } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).description).toBe(
		content,
	);
});

it('leaves notification state unchanged when listing messages', async () => {
	for (const k of ['mark_seen', 'mark_read'])
		await expect(call('notifications.list', { [k]: 'true' })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('distinguishes a successful mutation with an unreadable receipt', async () => {
	mock.mockResolvedValueOnce(new Response('not-json', { status: 201 }));
	await expect(call('apps.create', { body: { name: 'demo' } })).rejects.toThrow(
		'HTTP 201. Check the outcome before retrying.',
	);
});

it('rejects an empty object in place of a resource or collection', () => {
	const acknowledgements: string[] = [
		'apps.list',
		'apps.delete',
		'apps.pause',
		'apps.resume',
		'coupons.redeem',
		'deployments.cancel',
		'domains.delete',
		'organizationInvitations.delete',
		'organizations.deleteBudget',
		'projects.delete',
		'servicePools.delete',
		'services.delete',
		'services.deleteScaling',
		'services.pause',
		'services.resume',
		'services.updateScaling',
	];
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
	['account.listActivities', 'activities'],
	['account.listUserOrganizations', 'organizations'],
	['organizationInvitations.list', 'invitations'],
	['organizationMembers.list', 'members'],
	['projects.list', 'projects'],
	['activities.list', 'activities'],
	['notifications.list', 'notifications'],
	['catalog.listDatacenters', 'datacenters'],
	['catalog.listInstances', 'instances'],
	['catalog.listRegions', 'regions'],
	['appEvents.list', 'events'],

	['deploymentEvents.list', 'events'],
	['deployments.list', 'deployments'],
	['domains.list', 'domains'],
	['instanceSnapshotEvents.list', 'events'],
	['instanceSnapshots.list', 'instance_snapshots'],
	['instanceEvents.list', 'events'],
	['instances.list', 'instances'],
	['volumeEvents.list', 'events'],
	['volumes.list', 'volumes'],
	['regionalDeploymentEvents.list', 'events'],
	['regionalDeployments.list', 'regional_deployments'],
	['servicePools.list', 'service_pools'],
	['serviceEvents.list', 'events'],
	['services.list', 'services'],
	['snapshots.list', 'snapshots'],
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

it('accepts a numeric offset from the previous page', async () => {
	const item = cases.find((x) => x.id === 'apps.list')!;
	mock.mockResolvedValueOnce(Response.json(item.response));
	await call(item.id, { limit: 2, offset: 2 });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.get('offset'),
	).toBe('2');
});

it.each([
	['services.get', 'services.update', 'service'],
	['servicePools.get', 'servicePools.update', 'service_pool'],
] as const)(
	'preserves custom HTTP health check headers from %s in %s',
	async (read, edit, resource) => {
		const load = cases.find((x) => x.id === read)!;
		const save = cases.find((x) => x.id === edit)!;
		const headers = {
			secret: 'one',
			token: 'two',
			authorization: 'three',
			webhook_url: 'four',
		};
		const data = structuredClone(load.response) as Record<
			string,
			Record<string, unknown>
		>;
		const definition = { health_checks: [{ http: { headers } }] };
		data[resource]!.definition = {
			...definition,
			env: [{ key: 'PASSWORD', value: key }],
		};
		mock
			.mockResolvedValueOnce(Response.json(data))
			.mockResolvedValueOnce(Response.json(save.response));
		const result = (await call(read, load.args)) as Record<
			string,
			{ definition: typeof definition }
		>;
		expect(result[resource]!.definition).toMatchObject(definition);
		expect(JSON.stringify(result)).not.toContain(key);
		mock
			.mockReset()
			.mockResolvedValueOnce(Response.json(data))
			.mockResolvedValueOnce(Response.json(save.response));
		await call(edit, {
			...save.args,
			body: { definition: result[resource]!.definition },
		});
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).definition).toEqual(
			data[resource]!.definition,
		);
	},
);

it('preserves env values and config files through a deployment read, image edit and save', async () => {
	const definition = {
		env: [
			{ key: 'APP', scopes: ['region:fra'], value: key },
			{ key: 'PORT', secret: 'PORT' },
		],
		config_files: [{ path: '/config', content: key }],
		docker: { image: 'old', image_registry_secret: 'registry' },
	};
	const deployment = { id: 'dep', service_id: 'svc', definition };
	mock
		.mockResolvedValueOnce(Response.json({ deployment }))
		.mockResolvedValueOnce(
			Response.json({ service: { latest_deployment_id: 'dep' } }),
		)
		.mockResolvedValueOnce(Response.json({ deployment }))
		.mockResolvedValueOnce(Response.json({ service: { id: 'svc' } }));
	const item = (await call('deployments.get', { id: 'dep' })) as {
		deployment: { definition: typeof definition };
	};
	expect(JSON.stringify(item)).not.toContain(key);
	expect(item.deployment.definition.env[1]!.secret).toBe('PORT');
	item.deployment.definition.docker.image = 'new';
	await call('services.update', {
		id: 'svc',
		body: { definition: item.deployment.definition },
	});
	expect(JSON.parse(String(mock.mock.calls[3]![1]?.body)).definition).toEqual({
		...definition,
		docker: { ...definition.docker, image: 'new' },
	});
});
it('refuses an unresolved private placeholder before a write', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ service: { definition: { env: [] } } }),
	);
	await expect(
		call('services.update', {
			id: 'svc',
			body: {
				definition: { env: [{ key: 'OLD', value: '[Koyeb value hidden]' }] },
			},
		}),
	).rejects.toThrow('restore');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('accepts an empty app account and omits secret values', async () => {
	mock
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			Response.json({ secrets: [{ id: 's', name: 'KEY', value: key }] }),
		);
	await expect(api.apps.list({ offset: 0 })).resolves.toEqual({});
	expect(JSON.stringify(await api.secrets.list({}))).not.toContain(key);
});
