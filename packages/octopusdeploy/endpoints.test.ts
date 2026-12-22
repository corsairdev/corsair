import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { octopusdeploy } from './index';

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
const settings = {
	baseUrl: 'https://deploy.example/octopus/app#/Spaces-1/dashboard',
};
const plugin = octopusdeploy({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).octopusdeploy.api;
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
		'https://deploy.example/octopus' + c.path,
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
	if (c.encoding === 'raw') {
		expect(
			Buffer.from(await (init?.body as File).arrayBuffer()).toString('base64'),
		).toBe('ZmlsZQ==');
	} else if (c.encoding === 'multipart') {
		expect(init?.body).toBeInstanceOf(FormData);
		const file = (init?.body as FormData).get('file') as File;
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
	expect(new Headers(init?.headers).get('X-Octopus-ApiKey')).toBe(key);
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
	if (c.method === 'DELETE' && c.reply === 'empty')
		expect(await call(c.id, c.args)).toBeNull();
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
			plugins: [octopusdeploy({ key, ...settings, baseUrl })],
		}).octopusdeploy;
		await expect(account.api.users.current({})).rejects.toThrow();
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
		await createIntegrationAndAccount(db, 'octopusdeploy');
		const account = createCorsair({
			plugins: [
				octopusdeploy({ key: randomBytes(12).toString('hex'), ...settings }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).octopusdeploy;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.users.current({})).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('X-Octopus-ApiKey'),
		).toBe(key);
	} finally {
		cleanup();
	}
});

it('rejects a malformed key without echoing it', async () => {
	const malformed = key + 'é';
	const account = createCorsair({
		plugins: [octopusdeploy({ ...settings, key: malformed })],
	}).octopusdeploy;
	const error = await account.api.users.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('ignores browser query and hash while preserving a real context path', async () => {
	const c = cases[0]!;
	for (const suffix of ['', '/app']) {
		const base = 'https://example.org/app/octopus';
		const account = createCorsair({
			plugins: [
				octopusdeploy({
					...settings,
					key,
					baseUrl: base + suffix + '?tab=1#/details',
				}),
			],
		}).octopusdeploy;

		mock.mockResolvedValueOnce(reply(c));
		await account.api.users.current({});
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
it('appends each project ID separately', async () => {
	mock.mockResolvedValueOnce(Response.json({ Items: [] }));
	await api.projects.list({
		spaceId: 'Spaces-1',
		ids: ['Projects-1', 'Projects-2'],
	});
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('ids'),
	).toEqual(['Projects-1', 'Projects-2']);
});

it('keeps explicitly public variable values but drops marked secrets', async () => {
	const c = cases[0]!;
	const Variables = [
		{ Name: 'PasswordHint', IsSensitive: false, Value: '60' },
		{ Name: 'Test', IsSensitive: true, Value: 'distinct-sensitive-value' },
		{ Name: 'Password', IsSensitive: true, Value: key },
		{ Name: 'Retry', IsSensitive: true, Value: 42 },
	];
	mock.mockResolvedValueOnce(Response.json({ Id: 'Users-1', Variables }));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		Variables: [
			{ Value: '60' },
			{ Name: 'Test' },
			{ Name: 'Password' },
			{ Name: 'Retry' },
		],
	});
	const { Variables: returned } = result as { Variables: object[] };
	for (const item of returned.slice(1))
		expect(item).not.toHaveProperty('Value');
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

it('routes privileged settings away from buildInformation.create', () => {
	const c = cases.find((x) => x.id === 'buildInformation.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['Replace']: true },
		}).success,
	).toBe(false);
});

it('routes privileged settings away from projects.createChannel', () => {
	const c = cases.find((x) => x.id === 'projects.createChannel')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: {
				...(c.args.body as object),
				['AutomaticEphemeralEnvironmentDeployments']: true,
			},
		}).success,
	).toBe(false);
});

it('routes privileged settings away from projects.create', () => {
	const c = cases.find((x) => x.id === 'projects.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['AllowIgnoreChannelRules']: true },
		}).success,
	).toBe(false);
});

it('routes privileged settings away from projects.createRunbookSnapshot', () => {
	const c = cases.find((x) => x.id === 'projects.createRunbookSnapshot')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['Publish']: 'Publish' },
		}).success,
	).toBe(false);
});

it('drops marked primitive values and the exact API key even when unmarked', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			Id: 'Users-1',
			Variables: [
				{ Name: 'Password', Value: key, IsSensitive: false },
				{ Name: 'x', Value: false, IsSensitive: true },
			],
		}),
	);
	const result = (await call(cases[0]!.id, {})) as { Variables: object[] };
	for (const entry of result.Variables)
		expect(entry).not.toHaveProperty('Value');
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
		WebhookUrl: 'https://name:pass@example.org/hook',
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

	const save = cases.find((x) => x.id === 'projects.create')!;
	const body = { ...(save.args.body as object), Description: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('Description') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'actionTemplates.list')!;
	const error = await call(c.id, {
		...c.args,
		spaceId: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('spaceId');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'artifacts.list')!;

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

it.each(['/app', '/api'])(
	'preserves the deployment root %s',
	async (prefix) => {
		const c = cases[0]!;
		const baseUrl = 'https://example.org' + prefix;
		const account = createCorsair({
			plugins: [octopusdeploy({ ...settings, key, baseUrl })],
		}).octopusdeploy;
		mock.mockResolvedValueOnce(reply(c));
		await account.api.users.current({});
		expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(
			prefix + c.path,
		);
	},
);

it.each([
	'deploymentprocesses.get',
	'channels.testChannelVersionRules',
	'projects.getDeploymentProcess',
	'machines.getDeploymentTargetsSummary',
	'deploymenttargettags.getDeploymentTargetTags',
	'environments.getSummaryV',
	'github.getGitHubAppConnections',
	'github.getGitHubAppConnection',
	'github.getGitHubAppInstallationsForUser',
	'insights.getReport',
	'users.getInvitation',
	'libraryVariableSets.getUsage',
	'releases.getMissingPackages',
	'tenants.getCommonVariables',
	'tenants.getProjectVariables',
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

it('rejects private certificate options and strips invitation codes', async () => {
	const c = fixture('certificates.export');
	for (const body of [{ includePrivateKey: true }, { password: key }])
		expect(
			endpointSchemas[c.id].input.safeParse({ ...c.args, ...body }).success,
		).toBe(false);
	const invite = fixture('users.getInvitation');
	expect(
		await receive(invite.id, {
			...(invite.response as object),
			InvitationCode: key,
		}),
	).not.toHaveProperty('InvitationCode');
});
it('keeps step properties and the stored password placeholder', async () => {
	const c = fixture('projects.updateDeploymentProcess');
	const Properties = {
		...customerFields,
		ApiKey: 'variable reference',
		Password: { HasValue: true, NewValue: null },
	};
	const body = { ...(c.args.body as object), Steps: [{ Properties }] };
	const value = (await receive(
		'projects.getDeploymentProcess',
		body,
	)) as object;
	expect(await saveBody(c.id, value)).toMatchObject({
		Steps: [{ Properties }],
	});
});

it.each(['', '/app', '/app#/profile/apikeys'])(
	'connects using the example and browser path %s',
	async (suffix) => {
		const base = 'https://yourcompany.octopus.app';
		const account = createCorsair({
			plugins: [octopusdeploy({ ...settings, key, baseUrl: base + suffix })],
		}).octopusdeploy;
		const c = cases[0]!;
		mock.mockResolvedValueOnce(reply(c));
		await account.api.users.current({});
		expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(c.path);
	},
);

it('keeps customer-defined fields nested in an editable record', async () => {
	const c = fixture('actionTemplates.get');
	expect(
		await receive(c.id, {
			...(c.response as object),
			customerAttributes: customerFields,
		}),
	).toMatchObject({ customerAttributes: customerFields });
});

// Selected fields from SolarifyDev/Squid tests/Fixtures/OctopusServer2026.
// Omit scripts, credentials and links while retaining the original nulls.
it.each([
	[
		'projects.getDeploymentProcess',
		'projects.updateDeploymentProcess',
		null,
		{
			Id: 'deploymentprocess-Projects-1',
			SpaceId: 'Spaces-1',
			ProjectId: 'Projects-1',
			Version: 4,
			LastSnapshotId: null,
			Steps: [{ Name: 'Run migrations' }, { Name: 'Deploy web' }],
		},
	],
	[
		'projects.get',
		'projects.update',
		'ProjectId',
		{
			Id: 'Projects-1',
			SpaceId: 'Spaces-1',
			ClonedFromProjectId: null,
			ReleaseNotesTemplate: null,
			DeploymentChangesTemplate: null,
			Icon: null,
			ExecuteDeploymentsOnResilientPipeline: null,
			ProvisioningRunbookId: null,
			DeprovisioningRunbookId: null,
			DefaultPowerShellEdition: null,
			Name: 'Web App',
			Description: '',
			ProjectGroupId: 'ProjectGroups-1',
			ProjectTemplateDetails: null,
		},
	],
	[
		'projects.getDeploymentSettings',
		'projects.updateDeploymentSettings',
		null,
		{
			Id: 'deploymentsettings-Projects-1',
			ProjectId: 'Projects-1',
			SpaceId: 'Spaces-1',
			DeploymentChangesTemplate: null,
			ReleaseNotesTemplate: null,
		},
	],
	[
		'releases.get',
		'releases.update',
		null,
		{
			Id: 'Releases-1',
			SpaceId: 'Spaces-1',
			ProjectId: 'Projects-1',
			Version: '1.0.1',
			ChannelId: 'Channels-1',
			ReleaseNotes: null,
			VersionControlReference: null,
		},
	],
	[
		'actionTemplates.get',
		'actionTemplates.update',
		null,
		{
			Id: 'ActionTemplates-1',
			Name: 'Backup database',
			Description: null,
			Version: 2,
			CommunityActionTemplateId: null,
			SpaceId: 'Spaces-1',
		},
	],
	[
		'accounts.get',
		'accounts.update',
		'AccountId',
		{
			Id: 'Accounts-1',
			Name: 'Cluster Login',
			Description: null,
			EnvironmentIds: [],
			SpaceId: 'Spaces-1',
			AccountType: 'UsernamePassword',
		},
	],
	[
		'machines.get',
		'machines.updateDeploymentTarget',
		'MachineId',
		{
			Id: 'Machines-1',
			EnvironmentIds: ['Environments-1'],
			Roles: ['web'],
			SpaceId: 'Spaces-1',
			Name: 'dev-cluster',
			Thumbprint: null,
			Uri: null,
		},
	],
] as const)(
	'round trips nulls from %s through %s',
	async (get, save, field, record) => {
		const original = (await receive(get, record)) as Record<string, unknown>;
		const edited = {
			...original,
			...(field ? { [field]: record.Id } : {}),
			...(save === 'accounts.update'
				? { Details: { AccountType: 'UsernamePassword' } }
				: {}),
			...(save === 'projects.updateDeploymentProcess'
				? { ChangeDescription: 'Review' }
				: save === 'projects.updateDeploymentSettings'
					? { ForcePackageDownload: true }
					: save === 'releases.update'
						? { IgnoreChannelRules: false }
						: { Name: 'Updated' }),
		};
		expect(await saveBody(save, edited)).toEqual(edited);
		expect(Object.values(edited)).toContain(null);
	},
);
it('exposes only the AWS key identifier on AWS accounts', async () => {
	const aws = await receive('accounts.get', {
		AccountType: 'AmazonWebServicesAccount',
		AccessKey: 'id',
		SecretKey: key,
		SecretAccessKey: key,
	});
	expect(aws).toEqual({
		AccountType: 'AmazonWebServicesAccount',
		AccessKey: 'id',
	});
	expect(
		await receive('accounts.get', { AccountType: 'Token', AccessKey: key }),
	).not.toHaveProperty('AccessKey');
});
it('names the invalid deployment snapshot field', async () => {
	const c = fixture('projects.updateDeploymentProcess');
	await expect(
		call(c.id, {
			...c.args,
			body: { ...(c.args.body as object), LastSnapshotId: {} },
		}),
	).rejects.toThrow('body.LastSnapshotId');
});
it('rejects HTML instead of a certificate', async () => {
	const c = fixture('accounts.getCertificate');
	mock.mockResolvedValueOnce(new Response('<html>Login</html>'));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
