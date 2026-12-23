import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { pulumi } from './index';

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
const settings = {};
const plugin = pulumi({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).pulumi.api;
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
	const uploads = Object.keys(c.args.artifacts ?? {});
	for (const _name of uploads)
		mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
	const [target, init] = mock.mock.calls.at(-1 - uploads.length)!;
	if (uploads.length) {
		expect(JSON.stringify(result)).not.toContain('Signature');
		for (const [address, put] of mock.mock.calls.slice(-uploads.length)) {
			expect(new URL(String(address)).host).toBe('storage.googleapis.com');
			expect(put).toMatchObject({ method: 'PUT', redirect: 'manual' });
			expect(new Headers(put?.headers).has('Authorization')).toBe(false);
			expect(await (put?.body as File).text()).toBe('file');
		}
	}
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.pulumi.com' + c.path);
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
			? ['xml', 'text', 'yaml'].includes(c.encoding)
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
	expect(new Headers(init?.headers).get('Authorization')).toBe('token ' + key);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	if (c.reply === 'binary')
		expect(result).toMatchObject({ byteLength: 4, contentBase64: 'ZmlsZQ==' });
	if (['textFile', 'logs'].includes(c.reply))
		expect(result).toHaveProperty('byteLength');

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
	const keys = { get_api_key: async () => saved };
	expect(JSON.parse(await resolve(scope, keys))).toMatchObject({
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
		await createIntegrationAndAccount(db, 'pulumi');
		const account = createCorsair({
			plugins: [pulumi({ key: randomBytes(12).toString('hex'), ...settings })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).pulumi;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.account.current({})).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('token ' + key);
	} finally {
		cleanup();
	}
});

it('rejects a malformed key without echoing it', async () => {
	const malformed = key + 'é';
	const account = createCorsair({
		plugins: [pulumi({ ...settings, key: malformed })],
	}).pulumi;
	const error = await account.api.account.current({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts a documented empty response on a different 2xx status', async () => {
	const c = cases.find((x) => x.reply === 'empty')!;

	mock.mockResolvedValueOnce(new Response(null, { status: 202 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('encodes URNs with slashes as one segment and preserves template maps', async () => {
	const c = cases.find((x) => x.id === 'stacks.getLatestStackResource')!;
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, {
		...c.args,
		urn: 'urn:pulumi:dev::app::aws:s3/bucket:Bucket::my-bucket',
	});
	expect(String(mock.mock.calls[0]![0])).toContain('s3%2Fbucket');
	const read = cases.find((x) => x.id === 'organizations.getOrgTemplates')!;
	const template = {
		name: 'sandbox',
		repoSlug: 'acme/templates',
		runtime: 'go',
		sourceName: 'origin',
		sourceURL: 'https://example.org/templates',
		vendor: 'github',
		metadata: { owner: 'engineering' },
	};
	mock.mockResolvedValueOnce(
		Response.json({
			templates: {
				origin: [
					{
						...template,
						config: { password: { secret: true, default: key } },
						downloadURL: 'https://example.org/artifact',
					},
				],
			},
		}),
	);
	expect(await call(read.id, read.args)).toEqual({
		templates: { origin: [template] },
	});
});
it('accepts the documented empty usage summary', async () => {
	const c = cases.find(
		(x) => x.id === 'organizations.getUsageSummaryDeployCompute',
	)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(c.id, c.args)).toBeNull();
});

it.each([
	'organizations.getUsageSummaryDeployCompute',
	'organizations.getUsageSummaryDiscoveredResourceHours',
	'organizations.getUsageSummaryResourceHours',
	'insightsScans.getUsageSummaryInsightsScans',
	'neo.getUsageCap',
	'user.getLatestPendingEmailChange',
] as Id[])('%s accepts documented empty success', async (id) => {
	const c = cases.find((x) => x.id === id)!;

	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await call(id, c.args)).toBeNull();
});
it('routes privileged settings away from stacks.create', () => {
	const c = cases.find((x) => x.id === 'stacks.create')!;
	expect(
		endpointSchemas[c.id].input.safeParse({
			...c.args,
			body: { ...(c.args.body as object), ['teams']: true },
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
		callbackUrl: 'https://name:pass@example.org/hook',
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

	const save = cases.find((x) => x.id === 'changeRequests.addComment')!;
	const body = { ...(save.args.body as object), comment: item.description };

	mock.mockResolvedValueOnce(reply(save));
	await call(save.id, { ...save.args, body });
	const payload = String(mock.mock.calls.at(-1)![1]?.body);
	expect(
		save.form ? new URLSearchParams(payload).get('comment') : payload,
	).toContain(message);
});

it('names an invalid input without echoing its contents', async () => {
	const c = cases.find((x) => x.id === 'changes.listRequests')!;
	const error = await call(c.id, {
		...c.args,
		orgName: { sensitive: key },
	}).catch((e: unknown) => e);
	expect(String(error)).toContain('orgName');
	expect(String(error)).not.toContain(key);
});

it('rejects a missing collection envelope', async () => {
	const c = cases.find((v) => v.id === 'stacks.list')!;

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

it('clears the default deployment role with an empty string', () => {
	const input = { orgName: 'acme', body: { setDefaultDeploymentRoleId: '' } };
	expect(
		endpointSchemas['orgs.updateOrganizationSettings'].input.parse(input),
	).toEqual(input);
});

it('sends the continuation value from the previous response unchanged', async () => {
	const c = cases.find((x) => x.id === 'stacks.list')!;
	const marker = 'page+A/B==';
	mock.mockResolvedValueOnce(
		Response.json({ stacks: [], continuationToken: marker }),
	);
	const previous = (await call(c.id, c.args)) as { continuationToken: string };
	mock.mockResolvedValueOnce(reply(c));
	await call(c.id, {
		...c.args,
		continuationToken: previous.continuationToken,
	});
	expect(
		new URL(String(mock.mock.calls.at(-1)![0])).searchParams.get(
			'continuationToken',
		),
	).toBe(marker);
});

it.each([
	'account.current',
	'stacks.list',
	'changes.listRequests',
	'organizations.get',
	'organizations.listOrgAgentPool',
	'organizations.getAgentPool',
	'organizations.listAgentPoolStacks',
	'organizations.listOrgDeployments',
	'organizations.getUsageSummaryDeployCompute',
	'organizations.getUsageSummaryDiscoveredResourceHours',
	'organizations.listOrgInvites',
	'organizations.listMembers',
	'organizations.listPolicyGroups',
	'organizations.getPolicyGroup',
	'organizations.listPolicyGroupAccounts',
	'organizations.listPolicyGroupStacks',
	'organizations.listPolicyPacksOrgs',
	'organizations.getPolicyPack',
	'organizations.getUsageSummaryResourceHours',
	'organizations.listRoles',
	'organizations.listTeamsWithRole',
	'organizations.listUsersWithRole',
	'organizations.listServices',
	'organizations.getService',
	'organizations.listTeams',
	'organizations.listTeamRoles',
	'organizations.getOrgTemplateCollections',
	'registry.listPackages',
	'registry.listTemplates',
	'registry.listTerraformModules',
	'stacks.getActivity',
	'stacks.listDeployments',
	'stacks.listScheduledDeployment',
	'stacks.listScheduledDeploymentHistory',
	'stacks.getUpdateStatusForDestroy',
	'stacks.listDownstreamStackReferences',
	'stacks.listDriftRuns',
	'stacks.getPolicyGroups',
	'stacks.getUpdateStatusForPreview',
	'stacks.getUpdateStatusForRefresh',
	'stacks.getLatestStackResources',
	'stacks.getResources',
	'stacks.listTeams',
	'stacks.getUpdateStatusForUpdate',
	'stacks.getLatestStackPreviews',
	'stacks.getLatestUpdateTimeline',
	'stacks.getPreviews',
	'stacks.getUpdateTimeline',
	'stacks.listUpstreamStackReferences',
	'capabilities.get',
	'changeGates.listGates',
	'esc.configureAwsSsoListAccounts',
	'esc.azureListAccounts',
	'esc.configureGcpListAccounts',
	'esc.listEnvironmentsEsc',
	'esc.listOrgEnvironmentsEsc',
	'esc.listEnvironmentScheduleHistory',
	'esc.listRevisionTagsRevision',
	'esc.listRevisionTagsRevisionByVersion',
	'esc.listProvidersEsc',
	'esc.listRotators',
	'insights.getGraphQuerySchema',
	'insights.graphQuery',
	'assignments.listEntityAssignments',
	'auditlogs.listAuditLogEvents',
	'auditlogs.listAuditLogEventTypes',
	'auditlogs.listAuditLogEventsByOrgName',
	'auth.getPolicy',
	'insightsScans.getUsageSummaryInsightsScans',
	'notifications.listDestinations',
	'oidc.listOrgsOidcIssuers',
	'policy.listExceptions',
	'policy.getException',
	'policy.listFindings',
	'policy.getFindingsCompliance',
	'policy.getFindingsFilters',
	'policy.listFindingsPolicies',
	'policygroups.previewAccountMatchRule',
	'policygroups.previewStackMatchRule',
	'restoreStack.listDeletedStacks',
	'saml.listSamlOrganizationAdmins',
	'servicePrincipals.listRoles',
	'registry.getPackageDocs',
	'registry.getPackageExamples',
	'registry.getPackageInstallation',
	'registry.getPackageNav',
	'registry.getPackageReadme',
	'registry.listPolicyPacksPost',
	'registry.listPolicyPackVersions',
	'registry.listTemplateVersions',
	'registry.getTemplateReadme',
	'registry.listTerraformModuleVersions',
	'user.listGitHubOrganizationTeams',
	'user.getDefaultOrganization',
	'user.listOrgInvites',
	'user.listIdentityProviderOrganizations',
	'automations.listAgentAutomations',
	'automations.getAgentAutomation',
	'automations.listAgentAutomationTasks',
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
	mock.mockResolvedValueOnce(Response.json(value));
	return call(id, args ?? fixture(id).args);
}
async function saveBody(id: Id, body: object) {
	const c = fixture(id);

	mock.mockResolvedValueOnce(reply(c));
	await call(id, { ...c.args, body });
	return JSON.parse(String(mock.mock.calls.at(-1)![1]?.body));
}

it('protects encrypted outputs and preserves user names in stack state', async () => {
	const outputs = {
		...customerFields,
		apiKey: {
			'4dabf18193072939515e22adb298388d': '1b47061264138c4ac30d75fd1eb44270',
			ciphertext: key,
		},
		kubeconfig: key,
	};
	const expected = { ...customerFields, apiKey: { secret: true } };
	expect(await receive('stacks.getOutputs', { outputs })).toEqual({
		outputs: expected,
	});
	expect(
		await receive('stacks.getLatestStackResources', {
			resources: [{ outputs }],
		}),
	).toMatchObject({ resources: [{ outputs: expected }] });
});
it('reads encrypted YAML and sends the same definition with a revision precondition', async () => {
	const get = fixture('esc.readEnvironment'),
		update = fixture('esc.updateEnvironment');
	const yaml = 'values:\\n  tag: example\\n';
	mock
		.mockResolvedValueOnce(new Response(yaml, { headers: { ETag: 'rev-1' } }))
		.mockResolvedValueOnce(reply(update));
	const definition = (await call(get.id, get.args)) as {
		yaml: string;
		etag: string;
	};
	expect(definition.etag).toBe('rev-1');
	await call(update.id, {
		...update.args,
		ifMatch: definition.etag,
		body: definition.yaml,
	});
	const init = mock.mock.calls.at(-1)![1]!;
	expect(new Headers(init.headers).get('If-Match')).toBe('rev-1');
	expect(init.body).toBe(yaml);
});
it('supports drift and explicit source settings on deployments', () => {
	const c = fixture('deployments.create');
	for (const operation of ['detect-drift', 'remediate-drift']) {
		const body = {
			operation,
			inheritSettings: false,
			sourceContext: {
				git: { repoUrl: 'https://example.org/project', branch: 'main' },
			},
		};
		expect(
			endpointSchemas[c.id].input.parse({ ...c.args, body }),
		).toMatchObject({ body });
	}
});

it('keeps customer-defined fields nested in an editable record', async () => {
	const c = fixture('hooks.getOrganizationWebhook');
	expect(
		await receive(c.id, {
			...(c.response as object),
			customerAttributes: customerFields,
		}),
	).toMatchObject({ customerAttributes: customerFields });
});

it('preserves the cursor without new deployment lines', async () => {
	expect(
		await receive('stacks.getDeploymentLogs', { nextToken: 'next' }),
	).toEqual({ nextToken: 'next' });
});
it('requires a deployment operation and accepts ordinary environment strings', () => {
	const c = fixture('deployments.create');
	const body = { operationContext: { environmentVariables: { REGION: 'eu' } } };
	expect(
		endpointSchemas['deployments.create'].input.safeParse({ ...c.args, body })
			.success,
	).toBe(false);
	expect(
		endpointSchemas['deployments.create'].input.parse({
			...c.args,
			body: { ...body, operation: 'preview' },
		}),
	).toMatchObject({ body });
});
it.each([
	'stacks.updateWebhook',
	'hooks.updateOrganizationWebhook',
	'esc.updateWebhook',
	'stacks.createWebhook',
	'hooks.createOrganizationWebhook',
	'esc.createWebhook',
] as const)('requires a real password before %s', async (id) => {
	const c = fixture(id);
	await expect(
		call(id, {
			...c.args,
			body: {
				...(c.args.body as object),
				payloadUrl: 'https://receiver:***@example.org/event',
			},
		}),
	).rejects.toThrow(/real address/);
	expect(mock).not.toHaveBeenCalled();
});
