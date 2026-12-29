// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { vanta } from './index';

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

const multipart = new Set<string>([
	'contracts.upload',
	'customerTrust.createFileQuestionnaire',
	'documents.uploadFile',
	'knowledgeBase.createDocumentResource',
	'knowledgeBase.replaceDocumentResourceFile',
	'people.importReportingManagers',
	'trustCenters.uploadComplianceFrameworkBadge',
	'trustCenters.uploadFavicon',
	'trustCenters.createResource',
	'vendors.uploadDocumentForAssessment',
	'vendors.uploadDocumentToVendor',
	'vendors.uploadDocumentForSecurityReview',
	'vendors.setStatus',
]);
const binaryDownloads = new Set<string>([
	'documents.getUploadedFileMedia',
	'trustCenters.getResourceMedia',
]);
const binaryUploads = new Set<string>([]);
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = vanta({
	key,
	clientId: 'vci_example',
	environment: 'commercial',
	scope: '',
	access: 'read',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).vanta.api;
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
const token = randomBytes(20).toString('hex');
const issuer = jest.fn(async (_url: string, _init?: RequestInit) =>
	Response.json({ access_token: token, expires_in: 3600 }),
);
const transport = jest
	.spyOn(globalThis, 'fetch')
	.mockImplementation((url, init) =>
		String(url).endsWith('/oauth/token')
			? issuer(String(url), init)
			: mock(url, init),
	);
const mock = jest
	.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>()
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => transport.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(
			binaryDownloads.has(c.id)
				? new Response('test', {
						headers: { 'Content-Type': 'application/octet-stream' },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.vanta.com/v1' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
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
		if (multipart.has(c.id)) {
			const form = init?.body;
			if (!(form instanceof FormData))
				throw new Error('Missing multipart body');
			const expected = c.args.body as Record<string, unknown>;
			for (const [name, input] of Object.entries(expected)) {
				const values = form.getAll(name);
				const items = Array.isArray(input) ? input : [input];
				expect(values).toHaveLength(items.length);
				for (const [idx, v] of values.entries()) {
					const item = items[idx];
					if (typeof v === 'string')
						expect(v).toBe(
							typeof item === 'object' ? JSON.stringify(item) : String(item),
						);
					else if (item && typeof item === 'object' && 'base64' in item)
						expect(Buffer.from(await v.arrayBuffer()).toString('base64')).toBe(
							item.base64,
						);
					else
						expect({
							fileName: v.name,
							contentType: v.type,
							contentBase64: Buffer.from(await v.arrayBuffer()).toString(
								'base64',
							),
						}).toEqual(item);
				}
			}
		} else if (binaryUploads.has(c.id)) {
			expect(Buffer.isBuffer(init?.body)).toBe(true);
			expect(String(init?.body)).toBe('test');
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				c.id === 'vendors.create'
					? { ...(c.args.body as object), isVisibleToAuditors: false }
					: c.args.body,
			);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + token);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(
			new Response(binaryDownloads.has(c.id) ? '' : 'invalid JSON'),
		);
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, async () => {
		for (const data of samples) {
			const c = cases.find((c) => c.id === id)!;
			mock.mockResolvedValueOnce(Response.json(data));

			const result = await call(c.id, c.args);
			expect(result).toBeDefined();
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
		}
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'organization.get') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(JSON.parse(await resolve(scope))).toMatchObject({ key });
	expect(
		JSON.parse(
			await resolve(scope, {
				get_api_key: async () => saved,
				get_client_id: async () => null,
				get_environment: async () => null,
				get_scope: async () => null,
				get_access: async () => null,
			}),
		),
	).toEqual({
		key: saved,
		clientId: 'vci_example',
		environment: 'commercial',
		scope: '',
		access: 'read',
	});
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
it.each([301, 403, 429, 500])(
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
	mock.mockResolvedValueOnce(
		Response.json({ id: 'example', displayName: 'example', region: 'example' }),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'vanta');
		const { vanta: account } = createCorsair({
			plugins: [vanta()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_client_id('vci_example');
		await account.keys.set_environment('commercial');
		await account.keys.set_scope('');
		await account.keys.set_access('read');
		const result = await account.api.organization.get({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it.each(['eu', 'aus'])(
	'maps the %s dashboard to the commercial API',
	async (region) => {
		const client = createCorsair({
			plugins: [
				vanta({
					key,
					clientId: 'test-' + region,
					environment: 'https://app.' + region + '.vanta.com/home?a=1#top',
					access: 'write',
				}),
			],
		}).vanta;
		issuer.mockClear();
		mock.mockResolvedValueOnce(
			Response.json({ id: '1', displayName: 'Example', region: 'us-east-1' }),
		);
		await client.api.organization.get({});
		expect(mock.mock.calls[0]![0]).toBe(
			'https://api.vanta.com/v1/organization',
		);
		expect(JSON.parse(String(issuer.mock.calls[0]![1]?.body)).scope).toBe(
			'vanta-api.all:read vanta-api.all:write',
		);
	},
);

it('accepts JSON Schema array examples on questionnaire responses', async () => {
	const c = cases.find(
		(x) => x.id === 'customerTrust.getQuestionnaireResponse',
	)!;
	const data = {
		...(c.response as object),
		answerPartsSchema: { examples: [{ explanation: 'Yes' }] },
	};
	mock.mockResolvedValueOnce(Response.json(data));
	expect(await call(c.id, c.args)).toEqual(data);
});
it('accepts nullable schema choices and preserves answer keys', async () => {
	const c = cases.find(
		(c) => c.id === 'customerTrust.getQuestionnaireResponse',
	)!;
	const data = {
		...(c.response as object),
		answerPartsSchema: { enum: [null, 'N/A'] },
		answerPartsValues: { token: 'customer answer' },
	};
	mock.mockResolvedValueOnce(Response.json(data));
	expect(await call(c.id, c.args)).toEqual(data);
});
it('accepts an empty risk custom field while requiring its label', () => {
	const c = cases.find((c) => c.id === 'riskScenarios.update')!;
	const withLabel = (label: string) =>
		endpointSchemas['riskScenarios.update'].input.safeParse({
			...c.args,
			body: {
				...(c.args.body as object),
				customFields: [{ label, value: '' }],
			},
		}).success;
	expect(withLabel('Notes')).toBe(true);
	expect(withLabel('')).toBe(false);
});

it('separates auditor visibility from routine vendor changes', async () => {
	for (const k of ['vendors.create', 'vendors.update'] as const) {
		const c = cases.find((c) => c.id === k)!;
		expect(endpointMeta[k].riskLevel).toBe('write');
		expect(
			endpointSchemas[k].input.safeParse({
				...c.args,
				body: { ...(c.args.body as object), isVisibleToAuditors: true },
			}).success,
		).toBe(false);
	}
	for (const k of [
		'vendors.setAuditorVisibility',
		'knowledgeBase.createDocumentResource',
		'knowledgeBase.updateDocumentResource',
		'taskRequirementSets.create',
		'frameworks.snoozeFramework',
	] as const)
		expect(endpointMeta[k].riskLevel).toBe('destructive');
});
it('accepts an unassigned group and a nullable subprocessor receipt', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api.groups.getTaskRequirementSet({ groupId: 'example' }),
	).toBeNull();
	const c = cases.find((c) => c.id === 'trustCenters.createSubprocessor')!;
	mock.mockResolvedValueOnce(Response.json(null, { status: 201 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('creates a vendor with a safe visibility value and leaves visibility alone on ordinary edits', async () => {
	for (const id of ['vendors.create', 'vendors.update'] as const) {
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(Response.json(c.response));
		await call(id, c.args);
		const sent = JSON.parse(String(mock.mock.calls.at(-1)?.[1]?.body));
		if (id === 'vendors.create') expect(sent.isVisibleToAuditors).toBe(false);
		else expect(sent).not.toHaveProperty('isVisibleToAuditors');
	}
});
it('preserves customer notes when reading and updating a vendor', async () => {
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const get = cases.find((c) => c.id === 'vendors.get')!;
	const update = cases.find((c) => c.id === 'vendors.update')!;
	mock.mockResolvedValueOnce(
		Response.json({ ...(get.response as object), additionalNotes: text }),
	);
	const vendor = await api.vendors.get({ vendorId: 'vendor' });
	expect(vendor.additionalNotes).toBe(text);
	mock.mockResolvedValueOnce(Response.json(update.response));
	await api.vendors.update({
		vendorId: 'vendor',
		body: { additionalNotes: vendor.additionalNotes },
	});
	expect(
		JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).additionalNotes,
	).toEqual(text);
});
// Successful list shapes follow https://developer.vanta.com/reference/manage-vanta/overview
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>([]);
	for (const id of [
		'businessUnits.list',
		'contracts.list',
		'controls.list',
		'controls.listDeactivatedControls',
		'controls.listDocuments',
		'controls.listTests',
		'customAssets.list',
		'customerTrust.listAccounts',
		'customerTrust.listQuestionnaires',
		'customerTrust.listAssignableUsers',
		'customerTrust.listQuestionnaireResponses',
		'customerTrust.listTagCategories',
		'discoveredVendors.list',
		'discoveredVendors.listAccounts',
		'documents.list',
		'documents.listControls',
		'documents.listLinks',
		'documents.listFiles',
		'fourthParties.list',
		'fourthParties.listVendors',
		'frameworks.list',
		'frameworks.listControls',
		'groups.list',
		'groups.listImportableIdpGroups',
		'integrations.list',
		'integrations.listResourceKindSummaries',
		'issues.list',
		'knowledgeBase.listAnswerLibraryEntries',
		'monitoredComputers.list',
		'people.list',
		'policies.list',
		'programScopes.list',
		'riskRegisters.list',
		'riskScenarios.list',
		'riskScenarios.listControls',
		'riskScenarios.listAccountMappings',
		'riskScenarios.listCustomAssetMappings',
		'riskScenarios.listEnterpriseRiskMappings',
		'riskScenarios.listIntegrationMappings',
		'riskScenarios.listIssueMappings',
		'riskSettings.list',
		'riskTasks.list',
		'slaSettings.list',
		'taskRequirementSets.list',
		'taskRequirementSets.listCustomRequirements',
		'tests.list',
		'trustCenters.listAccessRequests',
		'trustCenters.listActivityEvents',
		'trustCenters.listComplianceFrameworks',
		'trustCenters.listControls',
		'trustCenters.listDataCollected',
		'trustCenters.listFaqCategories',
		'trustCenters.listFaqs',
		'trustCenters.listHistoricalAccessRequests',
		'trustCenters.listResourceCategories',
		'trustCenters.listSubprocessors',
		'trustCenters.listSubscriberGroups',
		'trustCenters.listSubscribers',
		'trustCenters.listUpdates',
		'trustCenters.listVideos',
		'trustCenters.listViewers',
		'users.list',
		'vendorAlertSettings.list',
		'vendorAlerts.list',
		'vendorAssessmentTypes.list',
		'vendorCategories.list',
		'vendorCustomFields.list',
		'vendorDocumentTypes.list',
		'vendorQuestionnaires.list',
		'vendorRiskAttributes.list',
		'vendorSecurityIncidentAlerts.list',
		'vendors.list',
		'vendors.listAssessments',
		'vendors.listAssessmentQuestions',
		'vendors.listDocuments',
		'vendors.listFourthParties',
		'vendors.listSecurityReviews',
		'eventLogs.list',
		'integrations.listResources',
		'knowledgeBase.listResources',
		'riskScenarios.listVendorFindingMappings',
		'trustCenters.listChatbotConversations',
		'trustCenters.listResources',
		'vendors.listExternalFindings',
		'vendors.listFindings',
		'vulnerabilities.list',
		'vulnerabilityRemediations.list',
		'vulnerableAssets.list',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['vendors.create', 'organization.get'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'vendors.create',
		);
	}
});
it('preserves customer-defined names in JSON Schema maps', async () => {
	const c = cases.find((v) => v.id === 'vendors.get')!;
	const names = { token: { type: 'string' }, password: { type: 'number' } };
	const answerPartsSchema = {
		$defs: names,
		definitions: names,
		patternProperties: names,
	};
	mock.mockResolvedValueOnce(
		Response.json({ ...(c.response as object), answerPartsSchema }),
	);
	expect(await call(c.id, c.args)).toMatchObject({ answerPartsSchema });
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'businessUnits.list')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, api_key: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it('reuses one client credentials grant for the same connection', async () => {
	const account = createCorsair({
		plugins: [vanta({ key, clientId: 'second', environment: 'gov' })],
	}).vanta;
	issuer.mockClear();
	for (let i = 0; i < 2; i++) {
		mock.mockResolvedValueOnce(
			Response.json({ id: '1', displayName: 'Example', region: 'us-east-1' }),
		);
		await account.api.organization.get({});
	}
	expect(issuer).toHaveBeenCalledTimes(1);
	expect(issuer.mock.calls[0]![0]).toBe(
		'https://api.vanta-gov.com/oauth/token',
	);
	expect(JSON.parse(String(issuer.mock.calls[0]![1]?.body))).toEqual({
		client_id: 'second',
		client_secret: key,
		scope: 'vanta-api.all:read',
		grant_type: 'client_credentials',
	});
});

it('shares a pending grant, evicts a rejected token and renews the grant once', async () => {
	issuer.mockClear();
	const client = createCorsair({
		plugins: [
			vanta({
				clientId: 'concurrent',
				key,
				scope: 'vanta-api.all:read vanta-api.all:write',
			}),
		],
	}).vanta;
	const get = () => client.api.organization.get({});
	const response = () =>
		Response.json({ id: '1', displayName: 'Example', region: 'us-east-1' });
	mock.mockResolvedValueOnce(response()).mockResolvedValueOnce(response());
	await Promise.all([get(), get()]);
	expect(issuer).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(new Response(null, { status: 401 }));
	mock.mockResolvedValueOnce(response());
	await get();
	expect(issuer).toHaveBeenCalledTimes(2);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'contracts.delete')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'integrations.getResourceKindDetails')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, resourceKind: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [
			vanta({
				key: invalid,
				clientId: 'vci_example',
				environment: 'commercial',
				scope: '',
				access: 'read',
			}),
		],
	}).vanta;
	const error = await client.api.organization.get({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'organization.get')!;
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
it('retries a rejected grant once, then lets a second 401 through', async () => {
	const client = createCorsair({
		plugins: [vanta({ key, clientId: 'retry' })],
	}).vanta;
	const get = () => client.api.organization.get({});
	const ok = () =>
		Response.json({ id: 'example', displayName: 'example', region: 'example' });
	const refused = () => new Response(null, { status: 401 });
	issuer.mockClear();
	mock.mockResolvedValueOnce(ok()).mockResolvedValueOnce(ok());
	await Promise.all([get(), get()]);
	expect(issuer).toHaveBeenCalledTimes(1);
	mock.mockResolvedValueOnce(refused()).mockResolvedValueOnce(ok());
	await get();
	expect(issuer).toHaveBeenCalledTimes(2);
	mock.mockResolvedValueOnce(refused()).mockResolvedValueOnce(refused());
	await expect(get()).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(6);
	expect(issuer).toHaveBeenCalledTimes(3);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'organization.get')!;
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
	const c = cases.find((c) => c.id === 'businessUnits.get')!;
	const error = await call(c.id, {
		...c.args,
		['businessUnitId']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('businessUnitId');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
