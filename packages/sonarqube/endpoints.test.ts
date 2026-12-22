import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { sonarqube } from './index';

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
const settings = { baseUrl: 'https://sonarcloud.io/' };
const plugin = sonarqube({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).sonarqube.api;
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
	expect(url.origin + url.pathname).toBe('https://sonarcloud.io' + c.path);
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
			plugins: [sonarqube({ key, ...settings, baseUrl })],
		}).sonarqube;
		await expect(
			account.api.favorites.search({ p: 1, ps: 10 }),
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
		await createIntegrationAndAccount(db, 'sonarqube');
		const account = createCorsair({
			plugins: [
				sonarqube({ key: randomBytes(12).toString('hex'), ...settings }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).sonarqube;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.favorites.search({ p: 1, ps: 10 })).toBeDefined();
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
		plugins: [sonarqube({ ...settings, key: malformed })],
	}).sonarqube;
	const error = await account.api.favorites
		.search({ p: 1, ps: 10 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of ['', '/project/overview', '/account/security']) {
		const base = 'https://example.org/projects/sonar';
		const account = createCorsair({
			plugins: [
				sonarqube({
					...settings,
					key,
					baseUrl: base + suffix + '?tab=1#/details',
				}),
			],
		}).sonarqube;

		mock.mockResolvedValueOnce(reply(c));
		await account.api.favorites.search({ p: 1, ps: 10 });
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
it('defaults qualifiers only on Server and omits an undefined assignee', async () => {
	const server = createCorsair({
		plugins: [sonarqube({ key, baseUrl: 'https://sonar.example' })],
	}).sonarqube;
	mock.mockResolvedValueOnce(Response.json({ components: [] }));
	await server.api.components.search({ organization: 'example' });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.get('qualifiers'),
	).toBe('TRK');
	const c = cases.find((x) => x.id === 'issues.assign')!;
	mock.mockResolvedValueOnce(reply(c));
	await api.issues.assign({ body: { issue: 'a', assignee: undefined } });
	expect(String(mock.mock.calls[1]![1]?.body)).toBe('issue=a');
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

it.each([
	'qualityProfiles.activateRules',
	'qualityProfiles.deactivateRules',
] as Id[])('%s accepts documented empty success', async (id) => {
	const c = cases.find((x) => x.id === id)!;

	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(id, c.args)).toBeNull();
});
it('routes privileged settings away from applications.create', () => {
	const c = cases.find((x) => x.id === 'applications.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['visibility']: 'private' },
		}).success,
	).toBe(false);
});

it('routes privileged settings away from projects.create', () => {
	const c = cases.find((x) => x.id === 'projects.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['visibility']: 'private' },
		}).success,
	).toBe(false);
});

it('reports both successful and failed changes and rejects complete failure', async () => {
	const c = cases.find((x) => x.id === 'qualityProfiles.activateRules')!;
	mock.mockResolvedValueOnce(reply(c));
	expect(await call(c.id, c.args)).toMatchObject({ succeeded: 1, failed: 1 });
	mock.mockResolvedValueOnce(Response.json({ succeeded: 0, failed: 1 }));
	await expect(call(c.id, c.args)).rejects.toThrow();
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
		webhookUrl: 'https://name:pass@example.org/hook',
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

	const save = cases.find((x) => x.id === 'issues.addComment')!;
	const body = { ...(save.args.body as object), text: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('text') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'usersManagement.fetchUser')!;
	const error = await call(c.id, { ...c.args, id: { sensitive: key } }).catch(
		(e: unknown) => e,
	);
	expect(String(error)).toContain('id');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'languages.list')!;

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

it.each([
	'dashboards.list',
	'architecture.getSdks',
	'architecture.getProjectRelationships',
	'architecture.getProjectIntendedArchitectures',
	'architecture.getProjectDirectives',
	'architecture.getOrganizationPlaceholders',
	'architecture.getOrganizationModels',
	'architecture.getDirectives',
	'architecture.getBoundaryDescriptors',
	'architecture.getAssertions',
	'architecture.getSdksById',
	'remediationAgent.getBlockedRules',
	'onboarding.getStatistics',
	'onboarding.getProjects',
	'onboarding.getOrganizations',
	'history.getScaResolutionHistory',
	'history.getProjectScaResolution',
	'history.getProjectMeasures',
	'history.getProjectIssueResolution',
	'history.getProjectIssueCounts',
	'history.getIssueResolutionHistory',
	'dashboards.listBuiltInDashboards',
	'architecture.getUdgBundles',
	'architecture.getSnapshots',
	'architecture.getProjectSummaries',
	'architecture.getProjectFindings',
	'architecture.getOrganizationFindings',
	'architecture.getOrganizationComponents',
	'architecture.getOrganizationArchitectures',
	'architecture.getExternalInterfaces',
	'architecture.getCurrentArchitectures',
] as const)('%s rejects a reply missing required collections', (id) => {
	expect(endpointSchemas[id].output.safeParse({}).success).toBe(false);
});

it('accepts the Cloud gate identifier and the Server gate name', () => {
	expect(
		endpointSchemas['qualityGates.select'].input.safeParse({
			body: { organization: 'acme', gateId: '42', projectKey: 'web' },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['qualityGates.select'].input.safeParse({
			body: { gateName: 'Default', projectKey: 'web' },
		}).success,
	).toBe(true);
	expect(endpointSchemas['webhooks.create'].output.safeParse({}).success).toBe(
		false,
	);
});

it.each(['', '/projects', '/organizations/acme/projects', '/account/security'])(
	'connects using the example and browser path %s',
	async (suffix) => {
		const base = 'https://sonarcloud.io';
		const account = createCorsair({
			plugins: [sonarqube({ ...settings, key, baseUrl: base + suffix })],
		}).sonarqube;
		const c = cases[0]!;
		mock.mockResolvedValueOnce(reply(c));
		await account.api.favorites.search({ p: 1, ps: 10 });
		expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(c.path);
	},
);

it('masks only webhook credentials and refuses to save a placeholder', async () => {
	const url = 'https://operator:***@example.org/callback';
	mock.mockResolvedValueOnce(
		Response.json({
			webhooks: [
				{
					key: 'id',
					name: 'ci',
					secret: key,
					url: 'https://operator:private@example.org/callback',
				},
			],
		}),
	);
	expect(await call('webhooks.list', {})).toEqual({
		webhooks: [{ key: 'id', name: 'ci', url }],
	});
	await expect(
		call('webhooks.update', { body: { name: 'ci', webhook: 'id', url } }),
	).rejects.toThrow(/real password/i);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('downloads job logs as ZIP bytes', async () => {
	const bytes = Buffer.from([80, 75, 3, 4, 255, 0]);
	mock.mockResolvedValueOnce(
		new Response(bytes, { headers: { 'Content-Type': 'application/zip' } }),
	);
	expect(await call('agentic.downloadJobLogs', { jobId: 'job' })).toMatchObject(
		{
			contentBase64: bytes.toString('base64'),
			byteLength: bytes.length,
			contentType: 'application/zip',
		},
	);
	expect(new Headers(mock.mock.calls[0]![1]?.headers).get('Accept')).toBe(
		'application/zip',
	);
});
it('names the invalid project field', async () => {
	await expect(
		call('projects.create', { body: { name: 'example', project: 9 } }),
	).rejects.toThrow('body.project');
});
