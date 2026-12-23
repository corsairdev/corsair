// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { semgrep } from './index';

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
const plugin = semgrep({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).semgrep.api;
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
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://semgrep.dev' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'ifMatch') continue;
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
			c.args.body,
		);
		const h = new Headers(init?.headers);
		if (c.args.ifMatch) expect(h.get('If-Match')).toBe(c.args.ifMatch);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'deployments.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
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
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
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

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(Response.json({ deployments: [] }));
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'semgrep');
		const { semgrep: account } = createCorsair({
			plugins: [semgrep()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.deployments.list({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it('keeps secret metadata while dropping matched values and snippets', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			findings: [
				{
					id: 120,
					status: 'open',
					secret_value: key,
					match: key,
					ref: 'main',
					snippet: key,
				},
			],
		}),
	);
	expect(await api.secrets.list({ deploymentId: 120 })).toEqual({
		findings: [{ id: 120, status: 'open', ref: 'main' }],
	});
});

it.each([
	'policies.applyDetectionPolicy',
	'policies.applyRemediationPolicies',
] as const)('refuses unversioned %s', async (id) => {
	const c = cases.find((c) => c.id === id)!;
	await expect(call(id, { ...c.args, ifMatch: undefined })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('keeps scanning controls out of project edits and supports provider tag arrays', () => {
	const args = { deploymentSlug: 'team', projectName: 'team/repo' };
	expect(
		endpointSchemas['projects.update'].input.safeParse({
			...args,
			body: { managed_scan_config: { full_scan: { enabled: false } } },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['projects.update'].input.safeParse({
			...args,
			body: { tags: ['tag'] },
		}).success,
	).toBe(true);
	for (const id of [
		'projects.get',
		'projects.update',
		'projects.addTags',
		'projects.deleteTags',
		'projects.toggleManagedScan',
		'projects.list',
	] as const) {
		const c = cases.find((x) => x.id === id)!;
		const wire = JSON.parse(JSON.stringify(c.response));
		const project = wire.project ?? wire.projects?.[0] ?? {};
		project.tags = ['tag'];
		if (id === 'projects.list') wire.projects = [project];
		else wire.project = project;
		expect(endpointSchemas[id].output.parse(wire)).toEqual(wire);
	}
});
it('requires a real triage selection and approval', async () => {
	expect(endpointMeta['triage.apply'].riskLevel).toBe('destructive');
	for (const issue_ids of [undefined, []])
		await expect(
			call('triage.apply', {
				deploymentSlug: 'team',
				body: { issue_type: 'sast', new_note: 'note', issue_ids },
			}),
		).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('accepts provider IDs and numerical scan measurements', () => {
	expect(
		endpointSchemas['teams.listRepos'].input.safeParse({
			teamId: '1234',
			deploymentId: '120',
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['teams.listRepos'].output.parse({
			repositoryIds: [1111, 2222],
		}),
	).toMatchObject({ repositoryIds: [1111, 2222] });
	expect(
		endpointSchemas['scans.get'].output.parse({
			scan: { exitCode: 0, duration: 501.4 },
		}),
	).toMatchObject({ scan: { exitCode: 0, duration: 501.4 } });
	expect(
		endpointSchemas['scans.search'].input.safeParse({
			deploymentId: '120',
			body: { statuses: ['SCAN_STATUS_COMPLETED'] },
		}).success,
	).toBe(true);
});

it('passes both string identifiers from a team to its repository list', async () => {
	const team = endpointSchemas['teams.get'].output.parse({
		team: { id: '1234', deploymentId: '120' },
	}).team!;
	mock.mockResolvedValueOnce(Response.json({ repositoryIds: [1111] }));
	expect(
		await call('teams.listRepos', {
			teamId: team.id,
			deploymentId: team.deploymentId,
		}),
	).toMatchObject({ repositoryIds: [1111] });
	expect(String(mock.mock.calls[0]?.[0])).toContain('1234');
});
// Successful list shapes follow https://docs.semgrep.dev/api-reference/v1/
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([
		'deployments.list',
		'scans.search',
		'teams.listUsers',
		'teams.listRepos',
		'findings.list',
		'secrets.list',
		'teams.list',
		'scans.list',
	]);
	for (const id of [
		'deployments.list',
		'projects.list',
		'scans.search',
		'supplyChain.listDependencies',
		'supplyChain.listLockfiles',
		'supplyChain.listRepositories',
		'teams.listUsers',
		'teams.listRepos',
		'findings.list',
		'secrets.list',
		'teams.list',
		'scans.list',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['triage.apply', 'deployments.list'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'triage.apply',
		);
	}
});
// https://docs.semgrep.dev/public_v1.openapi.yaml and https://semgrep.dev/api/v2/openapi.yaml
it('accepts result cursors and numeric issue, user and scan IDs', () => {
	const result = endpointSchemas['supplyChain.listRepositories'].output.parse({
		cursor: '31229',
	});
	for (const [id, values] of [
		['supplyChain.listRepositories', { cursor: result.cursor }],
		['ticketing.createTicket', { issue_ids: [111] }],
		['ticketing.linkTicket', { issue_ids: [111] }],
		['ticketing.unlinkTicket', { issue_ids: [111] }],
		['teams.update', { team: { users: [{ userId: 111 }] } }],
		['scans.retry', { scanIds: [111] }],
	] as const) {
		const c = cases.find((c) => c.id === id)!;
		expect(
			endpointSchemas[id].input.parse({
				...c.args,
				body: { ...(c.args.body as object), ...values },
			}),
		).toMatchObject({ body: values });
	}
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'deployments.list')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, api_key: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each(['123', '!!!'])(
	'keeps %s credentials out of errors',
	async (secret) => {
		const client = createCorsair({
			plugins: [semgrep({ key: secret })],
		}).semgrep;
		mock.mockResolvedValueOnce(new Response(secret, { status: 403 }));
		const e = await client.api.deployments
			.list({})
			.catch((failure: unknown) => failure);
		expect(e).toBeInstanceOf(ApiError);
		expect(String(e)).not.toContain(secret);
	},
);

it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'projects.get')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, deploymentSlug: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [semgrep({ key: invalid })],
	}).semgrep;
	const error = await client.api.deployments.list({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'deployments.list')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			api_key: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'deployments.list')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'projects.get')!;
	const error = await call(c.id, {
		...c.args,
		['deploymentSlug']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('deploymentSlug');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('gives an empty list as an optional field, and refuses other fields without the list', () => {
	const deployments = endpointSchemas['deployments.list'].output.parse({});
	const findings = endpointSchemas['findings.list'].output.parse({});
	const secrets = endpointSchemas['secrets.list'].output.parse({});
	// The old type said the list was always there, so this compiled and then crashed.
	// @ts-expect-error an account with no deployments gets no list
	expect(() => deployments.deployments.map(String)).toThrow(TypeError);
	expect(deployments.deployments?.[0]?.slug).toBeUndefined();
	expect(findings.findings?.[0]?.severity).toBeUndefined();
	expect(secrets.findings?.[0]?.validationState).toBeUndefined();
	for (const id of [
		'deployments.list',
		'findings.list',
		'secrets.list',
	] as const)
		expect(endpointSchemas[id].output.safeParse({ data: [] }).success).toBe(
			false,
		);
});
